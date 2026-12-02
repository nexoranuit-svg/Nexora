import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Exhibit } from "./content";
import { supabase } from "./supabase";
import { useI18n } from "../i18n";

const PREFIX = "musee2046:";
export const local = {
  get<T>(k: string, d: T): T {
    try { const v = localStorage.getItem(PREFIX + k); return v == null ? d : (JSON.parse(v) as T); } catch { return d; }
  },
  set(k: string, v: unknown) { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch { /* quota / private mode */ } },
};

export interface Prefs { contrast: boolean; readable: boolean; calm: boolean; nofade: boolean; scale: number; sound: boolean }
const DEFAULT_PREFS: Prefs = {
  contrast: false, readable: false, nofade: false, scale: 1, sound: true,
  calm: typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches,
};

interface Progress { memory: number; visited: string[]; tour_done: boolean; challenges: number }

interface Store {
  prefs: Prefs;
  setPref: <K extends keyof Prefs>(k: K, v: Prefs[K]) => void;
  progress: Progress;
  restore: (amount: number, reason?: string) => void;
  decay: (amount: number) => void;
  visit: (e: Exhibit) => void;
  winChallenge: () => void;
  /** Favourites and ratings stay on this device (no account needed). */
  favorites: Set<string>;
  toggleFavorite: (e: Exhibit) => void;
  myRatings: Record<string, number>;
  rate: (e: Exhibit, score: number) => void;
  toast: string | null;
  notify: (msg: string) => void;
}

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("StoreProvider missing");
  return s;
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [prefs, setPrefs] = useState<Prefs>(() => ({ ...DEFAULT_PREFS, ...local.get("prefs", {}) }));
  const [progress, setProgress] = useState<Progress>(() => ({ memory: 100, visited: [], tour_done: false, challenges: 0, ...local.get("progress", {}) }));
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set(local.get<string[]>("favorites", [])));
  const [myRatings, setMyRatings] = useState<Record<string, number>>(() => local.get("ratings", {}));
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number>();

  // Accessibility prefs → <html> attributes.
  useEffect(() => {
    local.set("prefs", prefs);
    const h = document.documentElement;
    h.dataset.contrast = String(prefs.contrast);
    h.dataset.readable = String(prefs.readable);
    h.dataset.calm = String(prefs.calm);
    h.style.setProperty("--scale", String(prefs.scale));
  }, [prefs]);

  useEffect(() => { local.set("progress", progress); }, [progress]);

  // Sync progress to Supabase only when the visitor already has a session (debounced, RLS: own row only).
  useEffect(() => {
    const id = window.setTimeout(async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const uid = data.session?.user.id;
        if (!uid) return;
        await supabase.from("progress").upsert({
          user_id: uid, memory: Math.round(progress.memory), visited: progress.visited,
          tour_done: progress.tour_done, challenges: progress.challenges, updated_at: new Date().toISOString(),
        });
      } catch { /* offline: the local copy is enough */ }
    }, 4000);
    return () => clearTimeout(id);
  }, [progress.visited.length, progress.tour_done, progress.challenges, Math.round(progress.memory / 10)]); // eslint-disable-line react-hooks/exhaustive-deps

  const notify = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3800);
  }, []);

  const setPref = useCallback(<K extends keyof Prefs>(k: K, v: Prefs[K]) => setPrefs((p) => ({ ...p, [k]: v })), []);
  const clamp = (n: number) => Math.max(0, Math.min(100, n));
  const restore = useCallback((amount: number, reason?: string) => {
    setProgress((p) => ({ ...p, memory: clamp(p.memory + amount) }));
    if (reason) notify(t("memRestored", { r: reason, n: amount }));
  }, [notify, t]);
  const decay = useCallback((amount: number) => setProgress((p) => ({ ...p, memory: clamp(p.memory - amount) })), []);
  const visit = useCallback((e: Exhibit) => {
    setProgress((p) => {
      const visited = p.visited.includes(e.slug) ? p.visited : [...p.visited, e.slug];
      return e.world === "future" ? { ...p, visited, memory: clamp(p.memory + 8) } : visited === p.visited ? p : { ...p, visited };
    });
  }, []);
  const winChallenge = useCallback(() => setProgress((p) => ({ ...p, challenges: p.challenges + 1, memory: clamp(p.memory + 5) })), []);

  const toggleFavorite = useCallback((e: Exhibit) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      const adding = !next.has(e.slug);
      adding ? next.add(e.slug) : next.delete(e.slug);
      local.set("favorites", [...next]);
      notify(t(adding ? "favAdded" : "favRemoved"));
      return next;
    });
  }, [notify, t]);

  const rate = useCallback((e: Exhibit, score: number) => {
    setMyRatings((prev) => {
      const next = { ...prev, [e.slug]: score };
      local.set("ratings", next);
      return next;
    });
    notify(t("rated"));
  }, [notify, t]);

  const value: Store = { prefs, setPref, progress, restore, decay, visit, winChallenge, favorites, toggleFavorite, myRatings, rate, toast, notify };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

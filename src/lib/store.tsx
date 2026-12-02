import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { initialContent, loadContent, type Content, type Invention } from "./content";
import { ensureVisitorSession, supabase } from "./supabase";

const PREFIX = "musee2046:";
export const local = {
  get<T>(k: string, d: T): T {
    try { const v = localStorage.getItem(PREFIX + k); return v == null ? d : (JSON.parse(v) as T); } catch { return d; }
  },
  set(k: string, v: unknown) { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch { /* quota / private mode */ } },
};

export interface Prefs { contrast: boolean; readable: boolean; calm: boolean; nofade: boolean; scale: number; sound: boolean; voice: boolean }
const DEFAULT_PREFS: Prefs = {
  contrast: false, readable: false, nofade: false, scale: 1, sound: true, voice: false,
  calm: typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches,
};

interface Progress { memory: number; visited: string[]; tour_done: boolean; challenges: number }

interface Store {
  content: Content | null;
  bySlug: Map<string, Invention>;
  prefs: Prefs;
  setPref: <K extends keyof Prefs>(k: K, v: Prefs[K]) => void;
  progress: Progress;
  restore: (amount: number, reason?: string) => void;
  decay: (amount: number) => void;
  visit: (inv: Invention) => void;
  completeTour: () => void;
  winChallenge: () => void;
  favorites: Set<string>;
  toggleFavorite: (inv: Invention) => void;
  myRatings: Record<string, number>;
  rate: (inv: Invention, score: number) => Promise<void>;
  ratingStats: Record<string, { average: number; votes: number }>;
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
  const [content, setContent] = useState<Content | null>(() => initialContent());
  const [prefs, setPrefs] = useState<Prefs>(() => ({ ...DEFAULT_PREFS, ...local.get("prefs", {}) }));
  const [progress, setProgress] = useState<Progress>(() => ({ memory: 100, visited: [], tour_done: false, challenges: 0, ...local.get("progress", {}) }));
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set(local.get<string[]>("favorites", [])));
  const [myRatings, setMyRatings] = useState<Record<string, number>>(() => local.get("ratings", {}));
  const [ratingStats, setRatingStats] = useState<Record<string, { average: number; votes: number }>>({});
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number>();

  useEffect(() => { loadContent().then(setContent); }, []);

  const bySlug = useMemo(() => new Map((content?.inventions ?? []).map((i) => [i.slug, i])), [content]);

  // Rating averages (public RPC that exposes only aggregates).
  useEffect(() => {
    if (content?.origin !== "supabase") return;
    supabase.rpc("rating_stats").then(({ data }) => {
      if (!data) return;
      const out: Record<string, { average: number; votes: number }> = {};
      for (const r of data as any[]) out[r.invention_id] = { average: Number(r.average), votes: Number(r.votes) };
      setRatingStats(out);
    });
  }, [content?.origin]);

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

  // Sync progress to Supabase when the visitor already has a session (debounced).
  useEffect(() => {
    const t = window.setTimeout(async () => {
      const { data } = await supabase.auth.getSession();
      const uid = data.session?.user.id;
      if (!uid) return;
      await supabase.from("progress").upsert({
        user_id: uid, memory: Math.round(progress.memory), visited: progress.visited,
        tour_done: progress.tour_done, challenges: progress.challenges, updated_at: new Date().toISOString(),
      });
    }, 4000);
    return () => clearTimeout(t);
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
    if (reason) notify(`${reason} · mémoire du futur +${amount} %`);
  }, [notify]);
  const decay = useCallback((amount: number) => setProgress((p) => ({ ...p, memory: clamp(p.memory - amount) })), []);
  const visit = useCallback((inv: Invention) => {
    setProgress((p) => {
      if (inv.world !== "future") return p.visited.includes(inv.slug) ? p : { ...p, visited: [...p.visited, inv.slug] };
      return { ...p, visited: p.visited.includes(inv.slug) ? p.visited : [...p.visited, inv.slug], memory: clamp(p.memory + 8) };
    });
  }, []);
  const completeTour = useCallback(() => {
    setProgress((p) => ({ ...p, tour_done: true, memory: 100 }));
    notify("Visite terminée : la mémoire du futur est entièrement restaurée.");
  }, [notify]);
  const winChallenge = useCallback(() => setProgress((p) => ({ ...p, challenges: p.challenges + 1, memory: clamp(p.memory + 5) })), []);

  const toggleFavorite = useCallback(async (inv: Invention) => {
    const next = new Set(favorites);
    const adding = !next.has(inv.slug);
    adding ? next.add(inv.slug) : next.delete(inv.slug);
    setFavorites(next);
    local.set("favorites", [...next]);
    notify(adding ? "Ajouté à vos favoris" : "Retiré de vos favoris");
    if (content?.origin !== "supabase") return;
    const uid = await ensureVisitorSession();
    if (!uid) return;
    if (adding) await supabase.from("favorites").upsert({ user_id: uid, invention_id: inv.id });
    else await supabase.from("favorites").delete().eq("user_id", uid).eq("invention_id", inv.id);
  }, [favorites, content?.origin, notify]);

  const rate = useCallback(async (inv: Invention, score: number) => {
    const next = { ...myRatings, [inv.slug]: score };
    setMyRatings(next);
    local.set("ratings", next);
    if (content?.origin !== "supabase") { notify("Note enregistrée sur cet appareil"); return; }
    const uid = await ensureVisitorSession();
    if (!uid) { notify("Note enregistrée sur cet appareil"); return; }
    const { error } = await supabase.from("ratings").upsert({ user_id: uid, invention_id: inv.id, score });
    notify(error ? "Note enregistrée sur cet appareil" : "Merci pour votre note !");
    const { data } = await supabase.rpc("rating_stats");
    if (data) {
      const out: Record<string, { average: number; votes: number }> = {};
      for (const r of data as any[]) out[r.invention_id] = { average: Number(r.average), votes: Number(r.votes) };
      setRatingStats(out);
    }
  }, [myRatings, content?.origin, notify]);

  const value: Store = {
    content, bySlug, prefs, setPref, progress, restore, decay, visit, completeTour, winChallenge,
    favorites, toggleFavorite, myRatings, rate, ratingStats, toast, notify,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

// Visit state: location, settings and the Time Passport. Independent of the language,
// so switching language never moves the visitor.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { STOPS, STOP_INDEX, stopById, type Stop } from "./layout";

export type Quality = "auto" | "high" | "low";
export interface Settings { quality: Quality; reduceMotion: boolean; sound: boolean; voice: boolean; captions: boolean; textSize: 1 | 2 | 3; mode2d: boolean }
export interface Passport { visited: string[]; favs: string[]; favHistory: string | null; favFuture: string | null; idea: { title: string; at: string } | null }

interface Saved { stop: string; gateOpened: boolean; started: boolean; settings: Settings; passport: Passport }

const KEY = "nexora:visit-v1";
const prefersReduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function load(): Saved {
  const base: Saved = {
    stop: "entrance", gateOpened: false, started: false,
    settings: { quality: "auto", reduceMotion: prefersReduced(), sound: false, voice: false, captions: true, textSize: 1, mode2d: false },
    passport: { visited: [], favs: [], favHistory: null, favFuture: null, idea: null },
  };
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    if (v && typeof v === "object") {
      return {
        stop: STOP_INDEX.has(v.stop) ? v.stop : base.stop,
        gateOpened: !!v.gateOpened, started: !!v.started,
        settings: { ...base.settings, ...(v.settings || {}) },
        passport: { ...base.passport, ...(v.passport || {}) },
      };
    }
  } catch { /* ignore */ }
  return base;
}

interface Visit {
  stop: Stop;
  stopIndex: number;
  started: boolean;
  gateOpened: boolean;
  settings: Settings;
  passport: Passport;
  /** Panel showing the full label of the current exhibit. */
  reading: boolean;
  setReading: (b: boolean) => void;
  start: (fresh: boolean) => void;
  go: (id: string) => void;
  next: () => void;
  prev: () => void;
  openGate: () => void;
  setSettings: (p: Partial<Settings>) => void;
  toggleFav: (id: string) => void;
  setFavHistory: (id: string) => void;
  setFavFuture: (id: string) => void;
  setIdea: (title: string) => void;
  /** Effective 3D quality once "auto" is resolved. */
  lowQuality: boolean;
  degrade: () => void;
  degraded: boolean;
}

const Ctx = createContext<Visit | null>(null);
const isMobile = () => typeof matchMedia !== "undefined" && (matchMedia("(pointer: coarse)").matches || innerWidth < 760);

export function VisitProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<Saved>(load);
  const [reading, setReading] = useState(false);
  const [degraded, setDegraded] = useState(false);

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ } }, [s]);

  const stopIndex = STOP_INDEX.get(s.stop) ?? 0;
  const stop = STOPS[stopIndex];

  // Stamp the passport for every hall / gallery visited.
  useEffect(() => {
    const id = stop.hall ? `h:${stop.hall.id}` : stop.gallery ? `g:${stop.gallery.id}` : stop.kind === "final" ? "final" : stop.kind === "gate" ? "gate" : null;
    if (id && !s.passport.visited.includes(id)) setS((p) => ({ ...p, passport: { ...p.passport, visited: [...p.passport.visited, id] } }));
  }, [stop, s.passport.visited]);

  const go = useCallback((id: string) => {
    if (!STOP_INDEX.has(id)) return;
    setS((p) => {
      const target = stopById(id);
      // The museum of 2046 is reached through the Time Gate only.
      if ((target.zone === "future" || target.zone === "final" || target.zone === "corridor") && !p.gateOpened) return { ...p, stop: "gate" };
      return { ...p, stop: id };
    });
    setReading(false);
  }, []);

  const step = useCallback((d: 1 | -1) => {
    setS((p) => {
      const i = STOP_INDEX.get(p.stop) ?? 0;
      let j = i + d;
      if (j < 0 || j >= STOPS.length) return p;
      const cur = STOPS[i];
      if (d === 1 && cur.kind === "gate" && !p.gateOpened) return p; // the gate must be opened first
      if (STOPS[j].kind === "corridor") j += d; // the corridor is a journey, not a stop to step back into
      if (d === -1 && STOPS[j].kind === "gate") return { ...p, stop: "gate" };
      return { ...p, stop: STOPS[j].id };
    });
    setReading(false);
  }, []);

  const value = useMemo<Visit>(() => ({
    stop, stopIndex, started: s.started, gateOpened: s.gateOpened, settings: s.settings, passport: s.passport,
    reading, setReading,
    start: (fresh) => setS((p) => ({ ...p, started: true, stop: fresh ? "entrance" : p.stop })),
    go, next: () => step(1), prev: () => step(-1),
    openGate: () => setS((p) => ({ ...p, gateOpened: true, stop: "corridor" })),
    setSettings: (q) => setS((p) => ({ ...p, settings: { ...p.settings, ...q } })),
    toggleFav: (id) => setS((p) => ({ ...p, passport: { ...p.passport, favs: p.passport.favs.includes(id) ? p.passport.favs.filter((x) => x !== id) : [...p.passport.favs, id] } })),
    setFavHistory: (id) => setS((p) => ({ ...p, passport: { ...p.passport, favHistory: id } })),
    setFavFuture: (id) => setS((p) => ({ ...p, passport: { ...p.passport, favFuture: id } })),
    setIdea: (title) => setS((p) => ({ ...p, passport: { ...p.passport, idea: { title, at: new Date().toISOString() } } })),
    lowQuality: s.settings.quality === "low" || (s.settings.quality === "auto" && (degraded || isMobile())),
    degrade: () => setDegraded(true),
    degraded,
  }), [stop, stopIndex, s, reading, go, step, degraded]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useVisit() {
  const c = useContext(Ctx);
  if (!c) throw new Error("VisitProvider missing");
  return c;
}

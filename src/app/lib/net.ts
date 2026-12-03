/*
 * Network state for the whole site: real browser state (online/offline events) plus an optional
 * in-app simulation used by the NEXORA AI demo. While simulated, every fetch() made by the page fails
 * like a real network error, so the code paths are exactly those of airplane mode.
 */
import { useSyncExternalStore } from 'react';

interface NetState { online: boolean; simulated: boolean; sw: 'none' | 'installing' | 'active'; lastChange: number; events: { t: number; online: boolean }[] }

let state: NetState = {
  online: typeof navigator === 'undefined' ? true : navigator.onLine,
  simulated: false,
  sw: 'none',
  lastChange: Date.now(),
  events: [],
};
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

function set(p: Partial<NetState>) {
  const prevOnline = isOnline();
  state = { ...state, ...p };
  const now = isOnline();
  if (now !== prevOnline) { state = { ...state, lastChange: Date.now(), events: [...state.events, { t: Date.now(), online: now }].slice(-20) }; }
  emit();
}

export const isOnline = () => state.online && !state.simulated;

let installed = false;
export function installNet() {
  if (installed || typeof window === 'undefined') return;
  installed = true;
  state.events = [{ t: Date.now(), online: isOnline() }];
  window.addEventListener('online', () => set({ online: true }));
  window.addEventListener('offline', () => set({ online: false }));
  const real = window.fetch.bind(window);
  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    if (state.simulated) return Promise.reject(new TypeError('Failed to fetch (offline simulation)'));
    return real(input, init);
  };
  if ('serviceWorker' in navigator) {
    const upd = () => set({ sw: navigator.serviceWorker.controller ? 'active' : state.sw });
    navigator.serviceWorker.addEventListener('controllerchange', upd);
    navigator.serviceWorker.getRegistration().then((r) => set({ sw: navigator.serviceWorker.controller ? 'active' : r ? 'installing' : 'none' })).catch(() => {});
  }
}

export function setSimulated(on: boolean) { set({ simulated: on }); }
/** Called every time the effective state changes (real or simulated). */
export function subscribeNet(fn: (online: boolean) => void) { let last = isOnline(); const f = () => { const n = isOnline(); if (n !== last) { last = n; fn(n); } }; subs.add(f); return () => subs.delete(f); }
export function setSw(sw: NetState['sw']) { set({ sw }); }

export function useNet(): NetState & { up: boolean } {
  const s = useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => state, () => state);
  return { ...s, up: s.online && !s.simulated };
}

/** Is it a network failure (as opposed to an HTTP error answered by the server)? */
export const isNetworkError = (e: unknown) => e instanceof TypeError || (e instanceof Error && /network|fetch|offline/i.test(e.message));

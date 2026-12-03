import { useCallback, useEffect, useState } from 'react';

/** localStorage wrapper that never throws (private mode, blocked storage, previews…). */
const PREFIX = 'h46.';
export const storage = {
  get<T>(k: string, d: T): T {
    try {
      const v = localStorage.getItem(PREFIX + k);
      return v == null ? d : (JSON.parse(v) as T);
    } catch {
      return d;
    }
  },
  set(k: string, v: unknown) {
    try {
      localStorage.setItem(PREFIX + k, JSON.stringify(v));
    } catch { /* storage unavailable */ }
    window.dispatchEvent(new CustomEvent('h46-store', { detail: k }));
  },
};

/** React state persisted in localStorage and synchronised between components. */
export function usePersisted<T>(key: string, initial: T): [T, (v: T | ((p: T) => T)) => void] {
  const [val, setVal] = useState<T>(() => storage.get(key, initial));
  useEffect(() => {
    const on = (e: Event) => {
      if ((e as CustomEvent).detail === key) setVal(storage.get(key, initial));
    };
    window.addEventListener('h46-store', on);
    return () => window.removeEventListener('h46-store', on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const set = useCallback((v: T | ((p: T) => T)) => {
    const next = typeof v === 'function' ? (v as (p: T) => T)(storage.get(key, initial)) : v;
    storage.set(key, next);
    setVal(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return [val, set];
}

export interface Prefs {
  reduceMotion: boolean;
  lightFx: boolean;
  contrast: boolean;
  textScale: number;
  doorEveryVisit: boolean;
  captions: boolean;
}

const prefersReduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const DEFAULT_PREFS: Prefs = {
  reduceMotion: prefersReduced,
  lightFx: false,
  contrast: false,
  textScale: 1,
  doorEveryVisit: true,
  captions: true,
};
export const usePrefs = () => usePersisted<Prefs>('prefs', DEFAULT_PREFS);

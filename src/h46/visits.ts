import { useCallback } from 'react';
import { usePersisted } from './store';

/** Visitor data. Everything stays in this browser (localStorage); there is no server. */
export function useFavorites() {
  const [fav, setFav] = usePersisted<string[]>('fav', []);
  const toggle = useCallback((id: string) => setFav((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])), [setFav]);
  return { fav, toggle, has: (id: string) => fav.includes(id), clear: () => setFav([]) };
}

export interface HistItem { id: string; at: number }
export function useHistory() {
  const [hist, setHist] = usePersisted<HistItem[]>('history', []);
  const push = useCallback((id: string) =>
    setHist((h) => [{ id, at: Date.now() }, ...h.filter((x) => x.id !== id)].slice(0, 80)), [setHist]);
  return { hist, push, clear: () => setHist([]), seen: (id: string) => hist.some((x) => x.id === id) };
}

export function useYearsVisited() {
  const [years, setYears] = usePersisted<number[]>('years', []);
  const mark = useCallback((y: number) => setYears((a) => (a.includes(y) ? a : [...a, y])), [setYears]);
  return { years, mark, clear: () => setYears([]) };
}

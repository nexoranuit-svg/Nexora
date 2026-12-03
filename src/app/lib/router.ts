import { useEffect, useState } from 'react';
import { BY_ID } from '../data/exhibits';

/** Hash routing: works on any static host, deep links included. Three public zones + a hidden admin page. */
export type Route =
  | { page: 'home' }
  | { page: 'explore'; q: string; era: string; theme: string }
  | { page: 'exhibit'; id: string }
  | { page: 'method' }
  | { page: 'admin' }
  | { page: 'notfound' };

export function parseRoute(hash = location.hash): Route {
  const raw = hash.replace(/^#\/?/, '');
  const [path, query = ''] = raw.split('?');
  const [page = '', arg = ''] = path.split('/').map((s) => {
    try { return decodeURIComponent(s); } catch { return s; }
  });
  const p = new URLSearchParams(query);
  switch (page) {
    case '':
    case 'home':
      return { page: 'home' };
    case 'explore':
      return { page: 'explore', q: p.get('q') ?? '', era: p.get('era') ?? '', theme: p.get('theme') ?? '' };
    case 'exhibit':
    case 'work': // links from the previous version of the site
      return BY_ID[arg] ? { page: 'exhibit', id: arg } : { page: 'explore', q: '', era: '', theme: '' };
    case 'method':
    case 'sources':
    case 'about':
      return { page: 'method' };
    case 'admin':
      return { page: 'admin' };
    // previous version: years, rooms, timeline, 3D wing…
    case 'years': case 'year': case 'rooms': case 'room': case 'timeline': case 'future': case 'past': case '3d': case 'visitor':
      return { page: 'explore', q: '', era: page === 'future' ? 'future' : '', theme: '' };
    default:
      return { page: 'notfound' };
  }
}

export function exploreHref(f: { q?: string; era?: string; theme?: string } = {}) {
  const p = new URLSearchParams();
  if (f.q) p.set('q', f.q);
  if (f.era) p.set('era', f.era);
  if (f.theme) p.set('theme', f.theme);
  const s = p.toString();
  return '#/explore' + (s ? '?' + s : '');
}
export const exhibitHref = (id: string) => `#/exhibit/${encodeURIComponent(id)}`;

export function useRoute(): Route {
  const [r, setR] = useState(parseRoute);
  useEffect(() => {
    const on = () => setR(parseRoute());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return r;
}

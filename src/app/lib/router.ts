import { useEffect, useState } from 'react';
import { BY_ID } from '../data/exhibits';
import { ROOMS, COLLECTIONS, TOURS } from '../data/museum';

/** Hash routing: works on any static host, deep links included. public museum zones + a hidden admin page. */
const EXPLORE = (p: URLSearchParams = new URLSearchParams()): Route => ({
  page: 'explore', q: p.get('q') ?? '', era: p.get('era') ?? '', theme: p.get('theme') ?? '', strand: p.get('strand') ?? '',
  view: p.get('view') === 'thread' ? 'thread' : 'index',
});

export type AiSub = 'chat' | 'library' | 'modes' | 'demo';
const AI_SUBS: AiSub[] = ['chat', 'library', 'modes', 'demo'];

export type Route =
  | { page: 'home' }
  | { page: 'explore'; q: string; era: string; theme: string; strand: string; view: 'thread' | 'index' }
  | { page: 'exhibit'; id: string }
  | { page: 'method' }
  | { page: 'suggest' }
  | { page: 'build' }
  | { page: 'rooms'; id: string }
  | { page: 'collections'; id: string }
  | { page: 'tours'; minutes: number }
  | { page: 'future'; id: string }
  | { page: 'admin' }
  | { page: 'ai'; sub: AiSub }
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
      return EXPLORE(p);
    case 'exhibit':
    case 'work': // links from the previous version of the site
      return BY_ID[arg] ? { page: 'exhibit', id: arg } : EXPLORE();
    case 'method':
    case 'sources':
    case 'about':
      return { page: 'method' };
    case 'suggest':
    case 'ideas':
      return { page: 'suggest' };
    case 'admin':
      return { page: 'admin' };
    case 'ai':
    case 'nexora-ai':
    case 'assistant':
      return { page: 'ai', sub: AI_SUBS.includes(arg as AiSub) ? (arg as AiSub) : 'chat' };
    case 'build':
    case 'future-ideas':
      return { page: 'build' };
    case 'rooms':
    case 'room':
      return { page: 'rooms', id: ROOMS.some((r) => r.id === arg) ? arg : '' };
    case 'collections':
      return { page: 'collections', id: COLLECTIONS.some((c) => c.id === arg) ? arg : '' };
    case 'tours':
    case 'tour':
      return { page: 'tours', minutes: TOURS.some((x) => String(x.minutes) === arg) ? Number(arg) : 0 };
    case 'future':
    case 'future-gallery':
    case 'gallery':
      return { page: 'future', id: BY_ID[arg]?.era === 'future' ? arg : '' };
    // previous version: years, timeline, 3D wing…
    case 'years': case 'year': case 'timeline': case 'past': case '3d': case 'visitor':
      return EXPLORE();
    default:
      return { page: 'notfound' };
  }
}

export function exploreHref(f: { q?: string; era?: string; theme?: string; strand?: string; view?: string } = {}) {
  const p = new URLSearchParams();
  if (f.q) p.set('q', f.q);
  if (f.era) p.set('era', f.era);
  if (f.theme) p.set('theme', f.theme);
  if (f.strand) p.set('strand', f.strand);
  if (f.view === 'thread') p.set('view', 'thread');
  const s = p.toString();
  return '#/explore' + (s ? '?' + s : '');
}
export const exhibitHref = (id: string) => `#/exhibit/${encodeURIComponent(id)}`;
export const roomHref = (id = '') => `#/rooms${id ? '/' + id : ''}`;
export const collectionHref = (id = '') => `#/collections${id ? '/' + id : ''}`;
export const tourHref = (m = 0) => `#/tours${m ? '/' + m : ''}`;
export const aiHref = (sub: AiSub = 'chat') => `#/ai${sub === 'chat' ? '' : '/' + sub}`;
export const futureHref = (id = '') => `#/future${id ? '/' + id : ''}`;

export function useRoute(): Route {
  const [r, setR] = useState(parseRoute);
  useEffect(() => {
    const on = () => setR(parseRoute());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return r;
}

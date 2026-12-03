import { useEffect, useState } from 'react';

/** Hash routing (#/years/2012, #/work/crispr…): works on any static host, deep links included. */
export interface Route {
  page: string;
  arg?: string;
}

export function parseRoute(hash = location.hash): Route {
  const [page = '', arg] = hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  // The original 3D experience uses #/past/… and #/future/… — keep those links working.
  if (page === '3d' || page === 'past' || page === 'future') return { page: '3d', arg };
  return { page: page || 'home', arg };
}

export const href = (page: string, arg?: string | number) =>
  page === 'home' ? '#/' : `#/${page}${arg !== undefined ? '/' + encodeURIComponent(String(arg)) : ''}`;

export function go(page: string, arg?: string | number) {
  const h = href(page, arg);
  if (location.hash !== h) location.hash = h;
}

export function useRoute(): Route {
  const [r, setR] = useState(parseRoute);
  useEffect(() => {
    const on = () => setR(parseRoute());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return r;
}

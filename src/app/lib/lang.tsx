import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Lang } from '../data/types';
import { tr, type UIKey } from '../i18n';

const KEY = 'h46.lang';

function initial(): Lang {
  try {
    const s = localStorage.getItem(KEY);
    if (s === 'fr' || s === 'ar' || s === 'en') return s;
  } catch { /* storage blocked */ }
  const n = (navigator.language || 'fr').slice(0, 2);
  return n === 'ar' ? 'ar' : n === 'en' ? 'en' : 'fr';
}

interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (k: UIKey, v?: Record<string, string | number>) => string }
const LangCtx = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState<Lang>(initial);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);
  const setLang = useCallback((l: Lang) => {
    set(l);
    try { localStorage.setItem(KEY, l); } catch { /* ignore */ }
  }, []);
  const t = useCallback((k: UIKey, v?: Record<string, string | number>) => tr(lang, k, v), [lang]);
  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>;
}

export function useLang(): Ctx {
  const c = useContext(LangCtx);
  if (!c) throw new Error('LangProvider missing');
  return c;
}

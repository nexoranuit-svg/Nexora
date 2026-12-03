import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Lang } from '../data/types';
import { tr, type UIKey } from '../i18n';
import { UI_RTL, type UiLang } from '../i18n-rtl';

const KEY = 'h46.lang';
const ALL: UiLang[] = ['fr', 'en', 'ar', 'hsn'];

function initial(): UiLang {
  try {
    const s = localStorage.getItem(KEY) as UiLang | null;
    if (s && ALL.includes(s)) return s;
  } catch { /* storage blocked */ }
  const nav = (navigator.language || 'fr').toLowerCase();
  return nav.startsWith('ar') ? 'ar' : nav.startsWith('fr') ? 'fr' : 'en';
}

interface Ctx {
  /** language of the museum content (French or English: Arabic and Hassaniya read the French text) */
  lang: Lang;
  /** language chosen by the visitor for the interface and NEXORA AI */
  ui: UiLang;
  rtl: boolean;
  setLang: (l: UiLang) => void;
  t: (k: UIKey, v?: Record<string, string | number>) => string;
}
const LangCtx = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [ui, set] = useState<UiLang>(initial);
  const lang: Lang = ui === 'en' ? 'en' : 'fr';
  const rtl = ui === 'ar' || ui === 'hsn';
  useEffect(() => {
    document.documentElement.lang = rtl ? 'ar' : ui; // Hassaniya has no voice or spell-checker of its own: Arabic is the closest
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  }, [ui, rtl]);
  const setLang = useCallback((l: UiLang) => {
    set(l);
    try { localStorage.setItem(KEY, l); } catch { /* ignore */ }
  }, []);
  const t = useCallback((k: UIKey, v?: Record<string, string | number>) => {
    if (rtl) {
      const p = UI_RTL[k];
      let s = p ? (ui === 'hsn' ? p.hsn ?? p.ar : p.ar) : undefined;
      if (s) { if (v) for (const [a, b] of Object.entries(v)) s = s.split(`{${a}}`).join(String(b)); return s; }
    }
    return tr(lang, k, v);
  }, [lang, rtl, ui]);
  return <LangCtx.Provider value={{ lang, ui, rtl, setLang, t }}>{children}</LangCtx.Provider>;
}

export function useLang(): Ctx {
  const c = useContext(LangCtx);
  if (!c) throw new Error('LangProvider missing');
  return c;
}

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import fr, { type Dict, type Key } from './locales/fr';
import en from './locales/en';
import { DEFAULT_LANG, LANGUAGES, detectFromBrowser, langInfo, type ContentLang, type LangInfo } from './languages';
import { storage } from '../store';

/* Each locale is its own file, loaded on demand (fr + en are bundled as fallbacks). */
const loaders = import.meta.glob<{ default: Partial<Dict> }>(['./locales/*.ts', '!./locales/fr.ts', '!./locales/en.ts']);
const cache: Record<string, Partial<Dict>> = { fr, en };

async function loadLocale(code: string): Promise<Partial<Dict>> {
  if (cache[code]) return cache[code];
  const l = loaders[`./locales/${code}.ts`];
  if (!l) return (cache[code] = {});
  try {
    cache[code] = (await l()).default;
  } catch {
    cache[code] = {};
  }
  return cache[code];
}

export type TFn = (key: Key, vars?: Record<string, string | number>) => string;

interface I18n {
  lang: string;
  info: LangInfo;
  /** content language actually used for exhibit sheets */
  content: ContentLang;
  t: TFn;
  tl: (key: Key) => string[];
  setLang: (code: string) => void;
  ready: boolean;
  /** the language each key is really shown in (for honest notices) */
  uiLang: string;
  firstVisit: boolean;
  detectedTag: string;
  mauritania: boolean;
}

const Ctx = createContext<I18n | null>(null);
export const useI18n = () => useContext(Ctx)!;

function chainOf(code: string): string[] {
  const out: string[] = [];
  let c: string | undefined = code;
  while (c && !out.includes(c)) {
    out.push(c);
    const i: LangInfo = langInfo(c);
    c = i.code === c ? i.fallback : undefined;
  }
  for (const f of ['en', 'fr']) if (!out.includes(f)) out.push(f);
  return out;
}

const interpolate = (s: string, vars?: Record<string, string | number>) =>
  vars ? s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`)) : s;

export function I18nProvider({ children }: { children: ReactNode }) {
  const [boot] = useState(() => {
    const saved = storage.get<string | null>('lang', null);
    const det = detectFromBrowser();
    const ok = saved && LANGUAGES.some((l) => l.code === saved);
    return { lang: ok ? saved! : det.lang.code, first: !ok, tag: det.tag, mr: det.mauritania };
  });
  const [lang, setLangState] = useState(boot.lang);
  const [, force] = useState(0);
  const [ready, setReady] = useState(false);
  const info = langInfo(lang);
  const chain = useMemo(() => chainOf(lang), [lang]);

  useEffect(() => {
    let live = true;
    setReady(false);
    Promise.all(chain.map(loadLocale)).then(() => {
      if (!live) return;
      force((n) => n + 1);
      setReady(true);
    });
    return () => { live = false; };
  }, [chain]);

  useEffect(() => {
    const h = document.documentElement;
    h.lang = info.code;
    h.dir = info.dir;
    h.dataset.font = info.font ?? 'latin';
  }, [info]);

  const lookup = useCallback(
    (key: Key): string | string[] => {
      for (const c of chain) {
        const v = cache[c]?.[key];
        if (v !== undefined && v !== '') return v;
      }
      return fr[key] ?? key;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [chain, ready],
  );

  const t = useCallback<TFn>((key, vars) => {
    const v = lookup(key);
    return interpolate(Array.isArray(v) ? v.join(' ') : v, vars);
  }, [lookup]);

  const tl = useCallback((key: Key) => {
    const v = lookup(key);
    return Array.isArray(v) ? v : [v];
  }, [lookup]);

  const setLang = useCallback((code: string) => {
    setLangState(code);
    storage.set('lang', code);
  }, []);

  /** which language most of the UI is really shown in */
  const uiLang = useMemo(() => {
    for (const c of chain) {
      const d = cache[c];
      if (d && Object.keys(d).length > 200) return c;
    }
    return 'en';
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chain, ready]);

  const value = useMemo<I18n>(() => ({
    lang, info, content: info.content, t, tl, setLang, ready, uiLang,
    firstVisit: boot.first, detectedTag: boot.tag, mauritania: boot.mr,
  }), [lang, info, t, tl, setLang, ready, uiLang, boot]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const defaultLang = DEFAULT_LANG;
export { LANGUAGES, langInfo };
export type { Key };

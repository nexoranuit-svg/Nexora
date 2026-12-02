import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { STRINGS, type StringKey } from "./strings";

export type Lang = "fr" | "ar" | "en";
export type L = Record<Lang, string>;
export const LANGS: { id: Lang; code: string; native: string; speech: string }[] = [
  { id: "fr", code: "FR", native: "Français", speech: "fr-FR" },
  { id: "ar", code: "AR", native: "العربية", speech: "ar-SA" },
  { id: "en", code: "EN", native: "English", speech: "en-GB" },
];

const KEY = "nexora:lang";

interface I18n {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (l: Lang) => void;
  /** Interface string by key, with {placeholders}. */
  t: (k: StringKey, vars?: Record<string, string | number>) => string;
  /** Pick the current language from a content record. */
  tl: (v: L | undefined | null) => string;
}

const Ctx = createContext<I18n | null>(null);

function initial(): Lang {
  try {
    const v = localStorage.getItem(KEY);
    if (v === "fr" || v === "ar" || v === "en") return v;
  } catch { /* private mode */ }
  return "fr"; // French is the default language on a first visit.
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
  }, [lang, dir]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const t = useCallback((k: StringKey, vars?: Record<string, string | number>) => {
    let s = STRINGS[k]?.[lang] ?? STRINGS[k]?.fr ?? k;
    if (vars) for (const [n, v] of Object.entries(vars)) s = s.split(`{${n}}`).join(String(v));
    return s;
  }, [lang]);
  const tl = useCallback((v: L | undefined | null) => (v ? v[lang] || v.fr : ""), [lang]);

  const value = useMemo(() => ({ lang, dir, setLang, t, tl }), [lang, dir, setLang, t, tl]) as I18n;
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const c = useContext(Ctx);
  if (!c) throw new Error("I18nProvider missing");
  return c;
}

export function speechLang(l: Lang) {
  return LANGS.find((x) => x.id === l)!.speech;
}



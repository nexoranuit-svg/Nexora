import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { STRINGS, type StringKey } from "./strings";

export type Lang = "fr" | "ar";
/** A piece of museum content in every language (English is kept in the data for future use). */
export type L = { fr: string; ar: string; en?: string };
export const LANGS: { id: Lang; label: string; native: string; locale: string }[] = [
  { id: "fr", label: "FR", native: "Français", locale: "fr-FR" },
  { id: "ar", label: "ع", native: "العربية", locale: "ar" },
];

const KEY = "musee2046:lang";

interface I18n {
  lang: Lang;
  dir: "ltr" | "rtl";
  locale: string;
  setLang: (l: Lang) => void;
  /** Interface string by key, with {placeholders}. */
  t: (k: StringKey, vars?: Record<string, string | number>) => string;
  /** Pick the current language from a content record. */
  tl: (v: L | undefined | null) => string;
  /** Number in the current language's digits. */
  n: (v: number) => string;
}

const Ctx = createContext<I18n | null>(null);

function initial(): Lang {
  try {
    const v = localStorage.getItem(KEY);
    if (v === "fr" || v === "ar") return v;
  } catch { /* private mode */ }
  return typeof navigator !== "undefined" && navigator.language?.startsWith("ar") ? "ar" : "fr";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);
  const dir = lang === "ar" ? "rtl" : "ltr";
  const locale = LANGS.find((l) => l.id === lang)!.locale;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
  }, [lang, dir]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const t = useCallback((k: StringKey, vars?: Record<string, string | number>) => {
    let s: string = STRINGS[k]?.[lang] ?? STRINGS[k]?.fr ?? k;
    if (vars) for (const [name, v] of Object.entries(vars)) s = s.split(`{${name}}`).join(String(v));
    return s;
  }, [lang]);
  const tl = useCallback((v: L | undefined | null) => (v ? v[lang] || v.fr : ""), [lang]);
  // Years and counts keep Western digits in both languages (common usage in the Maghreb and on the web).
  const n = useCallback((v: number) => String(v), []);

  const value = useMemo<I18n>(() => ({ lang, dir, locale, setLang, t, tl, n }), [lang, dir, locale, setLang, t, tl, n]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const c = useContext(Ctx);
  if (!c) throw new Error("I18nProvider missing");
  return c;
}

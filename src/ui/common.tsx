import { useEffect, useRef, type ReactNode } from "react";
import { LANGS, useI18n } from "../i18n";

/** Accessible side drawer: focus moves in on open, Escape closes, focus returns on close. */
export function Drawer({ title, onClose, children, side = "end", wide, id }: { title: string; onClose: () => void; children: ReactNode; side?: "end" | "start"; wide?: boolean; id?: string }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("h2")?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopPropagation(); onClose(); } };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); prev?.focus?.(); };
  }, [onClose]);
  return (
    <aside ref={ref} id={id} className={`drawer drawer-${side}${wide ? " wide" : ""}`} role="dialog" aria-modal="false" aria-label={title}>
      <header className="drawer-head">
        <h2 tabIndex={-1}>{title}</h2>
        <button className="icon-btn" onClick={onClose} aria-label={t("close")}>✕</button>
      </header>
      <div className="drawer-body">{children}</div>
    </aside>
  );
}

export function LangSwitch({ compact }: { compact?: boolean }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div className={`langs${compact ? " compact" : ""}`} role="group" aria-label={t("language")}>
      {LANGS.map((l) => (
        <button key={l.id} lang={l.id} dir={l.id === "ar" ? "rtl" : "ltr"} aria-pressed={lang === l.id} className={lang === l.id ? "on" : ""} onClick={() => setLang(l.id)}>
          <b>{l.code}</b>{!compact && <span> | {l.native}</span>}
        </button>
      ))}
    </div>
  );
}

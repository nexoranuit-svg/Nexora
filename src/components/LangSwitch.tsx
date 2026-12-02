import { LANGS, useI18n } from "../i18n";

/** FR | ع segmented switch. Arabic switches the whole interface to right-to-left. */
export default function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={t("langSwitch")}>
      {LANGS.map((l) => (
        <button key={l.id} type="button" lang={l.id} aria-pressed={lang === l.id} title={l.native} onClick={() => setLang(l.id)}>
          <span aria-hidden="true">{l.label}</span><span className="sr">{l.native}</span>
        </button>
      ))}
    </div>
  );
}

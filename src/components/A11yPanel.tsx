import { useEffect, useRef } from "react";
import { useStore, type Prefs } from "../lib/store";
import { useI18n } from "../i18n";
import type { StringKey } from "../i18n/strings";

export default function A11yPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { prefs, setPref } = useStore();
  const { t } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const toggles: [keyof Prefs, StringKey, StringKey][] = [
    ["contrast", "a11yContrast", "a11yContrastHint"],
    ["readable", "a11yReadable", "a11yReadableHint"],
    ["calm", "a11yCalm", "a11yCalmHint"],
    ["nofade", "a11yNofade", "a11yNofadeHint"],
    ["sound", "a11ySound", "a11ySoundHint"],
  ];
  return (
    <dialog ref={ref} className="dialog a11y" onClose={onClose} aria-labelledby="a11y-title">
      <form method="dialog" className="dialog-inner">
        <h2 id="a11y-title">{t("a11yTitle")}</h2>
        {toggles.map(([k, label, hint]) => (
          <label key={k} className="switch">
            <input type="checkbox" checked={Boolean(prefs[k])} onChange={(e) => setPref(k, e.target.checked as never)} />
            <span><strong>{t(label)}</strong><small>{t(hint)}</small></span>
          </label>
        ))}
        <label className="range">
          <strong>{t("a11yScale", { n: Math.round(prefs.scale * 100) })}</strong>
          <input type="range" min={0.9} max={1.5} step={0.1} value={prefs.scale} onChange={(e) => setPref("scale", Number(e.target.value))} />
        </label>
        <button className="btn" value="close">{t("close")}</button>
      </form>
    </dialog>
  );
}

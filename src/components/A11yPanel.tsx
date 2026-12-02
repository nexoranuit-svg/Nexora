import { useEffect, useRef } from "react";
import { useStore } from "../lib/store";

export default function A11yPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { prefs, setPref } = useStore();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const toggles: [keyof typeof prefs, string, string][] = [
    ["contrast", "Contraste élevé", "Couleurs plus contrastées"],
    ["readable", "Police lisible", "Police sans empattement, espacement augmenté"],
    ["calm", "Réduire les animations", "Supprime animations, 3D en mouvement et transitions"],
    ["nofade", "Désactiver le brouillage", "La mémoire du futur ne floute plus l'affichage"],
    ["sound", "Sons du portail", "Ambiance sonore synthétisée"],
    ["voice", "Nyx lit ses réponses", "Synthèse vocale du navigateur"],
  ];
  return (
    <dialog ref={ref} className="dialog a11y" onClose={onClose} aria-labelledby="a11y-title">
      <form method="dialog" className="dialog-inner">
        <h2 id="a11y-title">Accessibilité et confort</h2>
        {toggles.map(([k, label, hint]) => (
          <label key={k} className="switch">
            <input type="checkbox" checked={Boolean(prefs[k])} onChange={(e) => setPref(k, e.target.checked as never)} />
            <span><strong>{label}</strong><small>{hint}</small></span>
          </label>
        ))}
        <label className="range">
          <strong>Taille du texte : {Math.round(prefs.scale * 100)} %</strong>
          <input type="range" min={0.9} max={1.5} step={0.1} value={prefs.scale} onChange={(e) => setPref("scale", Number(e.target.value))} />
        </label>
        <button className="btn" value="close">Fermer</button>
      </form>
    </dialog>
  );
}

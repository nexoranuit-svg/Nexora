import { useEffect, useRef, useState } from "react";
import { useStore } from "../lib/store";

function webglOk() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

/** 3D hologram (three.js, lazy-loaded). Falls back to a CSS hologram without WebGL. */
export default function Hologram({ model, icon, label, size = "md" }: { model: string | null; icon: string; label: string; size?: "sm" | "md" | "lg" }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { prefs } = useStore();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (!webglOk()) { setFallback(true); return; }
    let dispose: (() => void) | undefined;
    let alive = true;
    import("../lib/hologram3d")
      .then(({ mountHologram }) => {
        if (!alive || !ref.current) return;
        dispose = mountHologram(ref.current, model ?? "orb", { animate: !prefs.calm });
      })
      .catch(() => setFallback(true));
    return () => { alive = false; dispose?.(); };
  }, [model, prefs.calm]);

  return (
    <div className={`holo holo-${size}`}>
      {fallback ? (
        <div className="holo-css" role="img" aria-label={`Hologramme : ${label}`}><span aria-hidden="true">{icon}</span></div>
      ) : (
        <canvas ref={ref} tabIndex={0} role="img" aria-label={`Modèle 3D holographique : ${label}. Faites glisser ou utilisez les flèches pour le tourner.`} />
      )}
      <span className="holo-base" aria-hidden="true" />
    </div>
  );
}

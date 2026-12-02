// Gate opening and corridor journey timelines (gsap), shared by the buttons and ECHO's tour.
import gsap from "gsap";
import { portalSound } from "../lib/sound";
import { CORRIDOR_DURATION, CORRIDOR_DURATION_REDUCED, GATE_DURATION, GATE_DURATION_REDUCED, corridorFx, gateFx } from "./motion";

export const tourState = { active: false };

export function runGate(opts: { reduced: boolean; sound: boolean; onDone: () => void }) {
  if (gateFx.running) return;
  gateFx.running = true;
  gateFx.p = 0;
  const d = opts.reduced ? GATE_DURATION_REDUCED : GATE_DURATION;
  if (opts.sound) portalSound(d);
  gsap.to(gateFx, {
    p: 1, duration: d, ease: "none",
    onComplete: () => { gateFx.running = false; opts.onDone(); },
  });
}

export function runCorridor(opts: { reduced: boolean; sound: boolean; onUpdate: (p: number) => void; onDone: () => void }) {
  gsap.killTweensOf(corridorFx);
  corridorFx.p = 0;
  const d = opts.reduced ? CORRIDOR_DURATION_REDUCED : CORRIDOR_DURATION;
  const stop = opts.sound ? portalSound(d) : () => {};
  const tw = gsap.to(corridorFx, {
    p: 1, duration: d, ease: "power1.inOut",
    onUpdate: () => opts.onUpdate(corridorFx.p),
    onComplete: opts.onDone,
  });
  return {
    skip: () => { tw.kill(); stop(); corridorFx.p = 1; opts.onUpdate(1); opts.onDone(); },
    cancel: () => { tw.kill(); stop(); },
  };
}

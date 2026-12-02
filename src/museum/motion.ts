// Shared animation state between the HTML controls (source of truth) and the 3D scenes,
// so the gate and the corridor also work in the accessible 2D mode.
export const GATE_DURATION = 7.5;
export const GATE_DURATION_REDUCED = 1.2;
export const CORRIDOR_DURATION = 11;
export const CORRIDOR_DURATION_REDUCED = 2.5;

export const gateFx = { p: 0, running: false };
export const corridorFx = { p: 0 };

/** Smoothstep of x within [a, b]. */
export function phase(x: number, a: number, b: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export const CORRIDOR_YEARS = [2026, 2030, 2035, 2040, 2046];

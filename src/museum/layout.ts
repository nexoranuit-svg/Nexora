// Spatial layout of both museums and the ordered list of "stops" the visitor moves between.
import { HISTORY } from "./history";
import { FUTURE } from "./future";
import type { FutureExhibit, FutureGallery, HistoryExhibit, HistoryHall } from "./types";

export type Zone = "entrance" | "history" | "gate" | "corridor" | "future" | "final";
export type V3 = [number, number, number];

export interface Stop {
  id: string;
  zone: Zone;
  kind: "entrance" | "hall" | "exhibit" | "gate" | "corridor" | "welcome" | "gallery" | "fexhibit" | "final";
  hall?: HistoryHall;
  exhibit?: HistoryExhibit;
  gallery?: FutureGallery;
  fexhibit?: FutureExhibit;
  index?: number; // 1-based hall / gallery number
  cam: V3;
  look: V3;
}

// ───────── Historical museum: one long enfilade of halls along −z ─────────
export const HALL_LEN = 30;
export const HALL_W = 14;
export const HALL_H = 9;
export const HALL_START = -8;
export const hallZ0 = (i: number) => HALL_START - i * HALL_LEN; // hall entrance (arch)
export const GATE_Z = HALL_START - HISTORY.length * HALL_LEN - 10;

export interface Placed<T> { item: T; pos: V3; rotY: number }

/** Exhibits alternate left/right walls; each faces the central aisle. */
export function placeHistory(i: number): Placed<HistoryExhibit>[] {
  const ex = HISTORY[i].exhibits;
  const perSide = Math.ceil(ex.length / 2);
  const gap = (HALL_LEN - 8) / perSide;
  return ex.map((e, k) => {
    const side = k % 2 === 0 ? -1 : 1;
    const row = Math.floor(k / 2);
    const z = hallZ0(i) - 6 - row * gap - (side > 0 ? gap * 0.35 : 0);
    return { item: e, pos: [side * 4.1, 0, z], rotY: side < 0 ? Math.PI / 2 : -Math.PI / 2 };
  });
}

// ───────── Museum of 2046: a garden atrium with seven radial pavilions ─────────
export const RING_R = 19;
export const SLOTS = FUTURE.length + 1; // six galleries + the final room
export const slotAngle = (i: number) => (i / SLOTS) * Math.PI * 2 + Math.PI; // slot 0 faces the arrival
export const slotCenter = (i: number, r = RING_R): V3 => [Math.sin(slotAngle(i)) * r, 0, Math.cos(slotAngle(i)) * r];

export function placeFuture(i: number): Placed<FutureExhibit>[] {
  const ex = FUTURE[i].exhibits;
  const a = slotAngle(i);
  return ex.map((e, k) => {
    const spread = (k - (ex.length - 1) / 2) * 3.1;
    const r = RING_R + 2.2 - Math.abs(spread) * 0.12;
    // Positions on an arc, perpendicular offset along the tangent.
    const tx = Math.cos(a), tz = -Math.sin(a);
    return { item: e, pos: [Math.sin(a) * r + tx * spread, 0, Math.cos(a) * r + tz * spread], rotY: a + Math.PI };
  });
}

function toward(from: V3, to: V3, dist: number, y: number): V3 {
  const dx = to[0] - from[0], dz = to[2] - from[2];
  const len = Math.hypot(dx, dz) || 1;
  return [to[0] - (dx / len) * dist, y, to[2] - (dz / len) * dist];
}

export const STOPS: Stop[] = (() => {
  const s: Stop[] = [];
  s.push({ id: "entrance", zone: "entrance", kind: "entrance", cam: [0, 1.7, 6], look: [0, 2.2, -20] });
  HISTORY.forEach((hall, i) => {
    const z0 = hallZ0(i);
    s.push({ id: `hall-${hall.id}`, zone: "history", kind: "hall", hall, index: i + 1, cam: [0, 1.75, z0 + 4], look: [0, 2.4, z0 - HALL_LEN] });
    for (const p of placeHistory(i)) {
      const side = Math.sign(p.pos[0]);
      s.push({
        id: `ex-${p.item.id}`, zone: "history", kind: "exhibit", hall, exhibit: p.item, index: i + 1,
        // Stand across the aisle, a little back, so the whole exhibit and its plaque are framed.
        cam: p.item.size === "platform" ? [-side * 1.9, 2.0, p.pos[2] + 1.6] : [-side * 0.2, 1.8, p.pos[2] + 1.1],
        look: [p.pos[0], p.item.size === "platform" ? 0.75 : 0.95, p.pos[2]],
      });
    }
  });
  s.push({ id: "gate", zone: "gate", kind: "gate", cam: [0, 3.4, GATE_Z + 19], look: [0, 2.0, GATE_Z] });
  s.push({ id: "corridor", zone: "corridor", kind: "corridor", cam: [0, 0, 0], look: [0, 0, -1] });
  s.push({ id: "welcome", zone: "future", kind: "welcome", cam: [0, 3.2, -14], look: [0, 1.6, 2] });
  FUTURE.forEach((g, i) => {
    const c = slotCenter(i);
    s.push({ id: `gal-${g.id}`, zone: "future", kind: "gallery", gallery: g, index: i + 1, cam: toward([0, 0, 0], c, 9, 2.1), look: [c[0], 2.2, c[2]] });
    for (const p of placeFuture(i)) {
      s.push({
        id: `fx-${p.item.id}`, zone: "future", kind: "fexhibit", gallery: g, fexhibit: p.item, index: i + 1,
        cam: toward([0, 0, 0], p.pos, 4.9, 2.0), look: [p.pos[0], 0.95, p.pos[2]],
      });
    }
  });
  const f = slotCenter(FUTURE.length);
  s.push({ id: "final", zone: "final", kind: "final", cam: toward([0, 0, 0], f, 8, 2), look: [f[0], 2.6, f[2]] });
  return s;
})();

export const STOP_INDEX = new Map(STOPS.map((x, i) => [x.id, i]));
export const stopById = (id: string) => STOPS[STOP_INDEX.get(id) ?? 0];
export const isFutureSide = (z: Zone) => z === "corridor" || z === "future" || z === "final";

/** Which 3D world renders a zone. */
export const sceneOf = (z: Zone): "history" | "corridor" | "future" =>
  z === "corridor" ? "corridor" : z === "future" || z === "final" ? "future" : "history";

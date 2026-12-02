// Procedural textures drawn on canvas: no image downloads, and canvas text shapes Arabic correctly.
import * as THREE from "three";

const cache = new Map<string, THREE.Texture>();

function rng(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** Polished marble with soft veins; `tiles` draws the joints of square slabs. */
export function marbleTexture(base = "#e9e4da", vein = "rgba(90,80,70,", tiles = 0, seed = 7): THREE.Texture {
  const key = `marble:${base}:${vein}:${tiles}:${seed}`;
  if (cache.has(key)) return cache.get(key)!;
  const N = 1024;
  const c = document.createElement("canvas");
  c.width = c.height = N;
  const g = c.getContext("2d")!;
  const r = rng(seed);
  g.fillStyle = base;
  g.fillRect(0, 0, N, N);
  // Cloudy tone variation.
  for (let i = 0; i < 60; i++) {
    const x = r() * N, y = r() * N, rad = 80 + r() * 260;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, `rgba(255,255,255,${0.05 + r() * 0.08})`);
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, N, N);
  }
  // Veins: random walks with varying width.
  for (let v = 0; v < 26; v++) {
    let x = r() * N, y = r() * N, a = r() * Math.PI * 2;
    const w = 0.4 + r() * 2.2, alpha = 0.05 + r() * 0.22;
    g.strokeStyle = `${vein}${alpha})`;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(x, y);
    for (let k = 0; k < 140; k++) {
      a += (r() - 0.5) * 0.5;
      x += Math.cos(a) * 9; y += Math.sin(a) * 9;
      g.lineTo(x, y);
    }
    g.stroke();
  }
  if (tiles) {
    g.strokeStyle = "rgba(60,50,40,0.35)";
    g.lineWidth = 2;
    for (let i = 0; i <= tiles; i++) {
      const p = (i / tiles) * N;
      g.beginPath(); g.moveTo(p, 0); g.lineTo(p, N); g.stroke();
      g.beginPath(); g.moveTo(0, p); g.lineTo(N, p); g.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  cache.set(key, t);
  return t;
}

/** Warm wood grain (plinths, benches, wall panels). */
export function woodTexture(seed = 3): THREE.Texture {
  const key = `wood:${seed}`;
  if (cache.has(key)) return cache.get(key)!;
  const W = 512, H = 512;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  const r = rng(seed);
  g.fillStyle = "#5a3820";
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 180; i++) {
    const y = r() * H;
    g.strokeStyle = `rgba(${30 + r() * 40},${15 + r() * 20},${5},${0.15 + r() * 0.3})`;
    g.lineWidth = 0.5 + r() * 2.5;
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= W; x += 32) g.lineTo(x, y + Math.sin(x * 0.01 + i) * 4 + (r() - 0.5) * 2);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, t);
  return t;
}

/** Solar-cell grid. */
export function cellTexture(): THREE.Texture {
  const key = "cells";
  if (cache.has(key)) return cache.get(key)!;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#0d1b3d"; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "#9fb3d9"; g.lineWidth = 2;
  for (let i = 0; i <= 8; i++) { const p = i * 32; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 256); g.stroke(); g.beginPath(); g.moveTo(0, p); g.lineTo(256, p); g.stroke(); }
  g.strokeStyle = "rgba(200,210,230,.35)"; g.lineWidth = 1;
  for (let i = 0; i < 64; i++) { const p = i * 4; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 256); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, t);
  return t;
}

export interface TextLine { text: string; size: number; weight?: number; color?: string; font?: "serif" | "sans"; gap?: number }
export interface TextOpts {
  width: number; height: number; lines: TextLine[]; dir?: "ltr" | "rtl"; align?: "start" | "center";
  bg?: string | CanvasGradient | null; padding?: number; border?: string; valign?: "top" | "middle";
}

const FONTS = {
  serif: `"Cormorant Garamond", "Noto Naskh Arabic", "Amiri", Georgia, "Times New Roman", serif`,
  sans: `"Inter", "Noto Sans Arabic", "Segoe UI", Tahoma, Arial, sans-serif`,
};

function wrap(g: CanvasRenderingContext2D, text: string, max: number): string[] {
  const words = text.split(/\s+/);
  const out: string[] = [];
  let cur = "";
  for (const w of words) {
    const t = cur ? `${cur} ${w}` : w;
    if (g.measureText(t).width > max && cur) { out.push(cur); cur = w; } else cur = t;
  }
  if (cur) out.push(cur);
  return out;
}

/** Renders wrapped multi-line text (any script, LTR or RTL) into a texture. */
export function textTexture(o: TextOpts): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = o.width; c.height = o.height;
  const g = c.getContext("2d")!;
  const pad = o.padding ?? 40;
  if (o.bg) { g.fillStyle = o.bg; g.fillRect(0, 0, o.width, o.height); }
  if (o.border) { g.strokeStyle = o.border; g.lineWidth = 6; g.strokeRect(10, 10, o.width - 20, o.height - 20); }
  const rtl = o.dir === "rtl";
  g.direction = rtl ? "rtl" : "ltr";
  const center = o.align === "center";
  g.textAlign = center ? "center" : rtl ? "right" : "left";
  g.textBaseline = "top";
  const x = center ? o.width / 2 : rtl ? o.width - pad : pad;
  const laid: { l: TextLine; rows: string[] }[] = o.lines.map((l) => {
    g.font = `${l.weight ?? 400} ${l.size}px ${FONTS[l.font ?? "sans"]}`;
    return { l, rows: wrap(g, l.text, o.width - pad * 2) };
  });
  const total = laid.reduce((h, { l, rows }) => h + rows.length * l.size * 1.25 + (l.gap ?? l.size * 0.45), 0);
  let y = o.valign === "middle" ? Math.max(pad, (o.height - total) / 2) : pad;
  for (const { l, rows } of laid) {
    g.font = `${l.weight ?? 400} ${l.size}px ${FONTS[l.font ?? "sans"]}`;
    g.fillStyle = l.color ?? "#111";
    for (const row of rows) { if (y + l.size > o.height - pad / 2) break; g.fillText(row, x, y); y += l.size * 1.25; }
    y += l.gap ?? l.size * 0.45;
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

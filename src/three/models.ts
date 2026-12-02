// Procedural 3D exhibits, built from primitives so they load instantly and stay light.
// Past exhibits use realistic materials; 2046 concepts use the white-ceramic / silver language.
import * as THREE from "three";
import { cellTexture } from "./textures";

export type Style = "past" | "future";

type Mats = Record<"dark" | "alu" | "glass" | "white" | "gold" | "screen" | "accent" | "rubber" | "copper" | "green" | "orange" | "red" | "liquid" | "yellow" | "glow", THREE.Material>;
const matCache: Partial<Record<Style, Mats>> = {};

function mats(style: Style): Mats {
  if (matCache[style]) return matCache[style]!;
  const std = (color: number, metalness = 0, roughness = 0.5, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
  const fut = style === "future";
  const m: Mats = {
    dark: fut ? std(0xdfe3e8, 0.6, 0.25) : std(0x24262b, 0.6, 0.35),
    alu: std(fut ? 0xe8ecf0 : 0xb9bec6, 0.95, 0.28),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0.04, transmission: 0.92, thickness: 0.2, transparent: true, opacity: 0.35, ior: 1.45 }),
    white: std(fut ? 0xf6f5f2 : 0xe9e9e6, 0.05, fut ? 0.35 : 0.45),
    gold: std(0xd6a740, 1, 0.22),
    screen: new THREE.MeshStandardMaterial({ color: 0x0a1426, emissive: fut ? 0x5fd8ff : 0x2a6fd6, emissiveIntensity: fut ? 0.9 : 0.75, roughness: 0.2 }),
    accent: new THREE.MeshStandardMaterial({ color: fut ? 0x9ff0ff : 0xffb347, emissive: fut ? 0x46d7ff : 0xff8a2a, emissiveIntensity: 0.8, roughness: 0.3 }),
    rubber: std(fut ? 0xc9ced6 : 0x16171a, 0, 0.9),
    copper: std(fut ? 0xdde3ea : 0xb87333, 1, 0.3),
    green: std(fut ? 0x8fd694 : 0x1f6b3a, 0.1, 0.6),
    orange: std(fut ? 0xf2f2f2 : 0xe2662c, 0.2, 0.45),
    red: std(fut ? 0xff7aa8 : 0xb52a2a, 0.1, 0.4),
    liquid: new THREE.MeshPhysicalMaterial({ color: fut ? 0x7fe7ff : 0xf2c14e, roughness: 0.1, transmission: 0.5, transparent: true, opacity: 0.85 }),
    yellow: std(fut ? 0xf4f4f4 : 0xf2c230, 0.1, 0.45),
    glow: new THREE.MeshBasicMaterial({ color: fut ? 0x9ff6ff : 0xffd08a, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }),
  };
  matCache[style] = m;
  return m;
}

// ── Small builder helpers ──
type P = [number, number, number];
function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, pos: P = [0, 0, 0], rot: P = [0, 0, 0]) {
  const o = new THREE.Mesh(geo, mat);
  o.position.set(...pos);
  o.rotation.set(...rot);
  o.castShadow = true;
  o.receiveShadow = true;
  return o;
}
const B = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const C = (rt: number, rb: number, h: number, s = 24) => new THREE.CylinderGeometry(rt, rb, h, s);
const S = (r: number, s = 24) => new THREE.SphereGeometry(r, s, Math.max(8, s / 2));
const T = (R: number, r: number, rs = 12, ts = 48, arc = Math.PI * 2) => new THREE.TorusGeometry(R, r, rs, ts, arc);
function spin(o: THREE.Object3D, speed: P) { o.userData.spin = speed; return o; }
function rounded(w: number, h: number, d: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: d * 0.15, bevelSize: Math.min(r, d) * 0.3, bevelSegments: 3, curveSegments: 8 });
  g.center();
  return g;
}
function wheel(m: Mats, r: number, w: number, pos: P) {
  const g = new THREE.Group();
  g.add(mesh(C(r, r, w, 24), m.rubber, [0, 0, 0], [0, 0, Math.PI / 2]));
  g.add(mesh(C(r * 0.55, r * 0.55, w * 1.05, 16), m.alu, [0, 0, 0], [0, 0, Math.PI / 2]));
  g.position.set(...pos);
  return g;
}
function tube(points: P[], r: number, mat: THREE.Material) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  return mesh(new THREE.TubeGeometry(curve, 48, r, 8, false), mat);
}

// ── Builders ──
type Builder = (m: Mats, g: THREE.Group) => void;
const BUILD: Record<string, Builder> = {
  smartphone: (m, g) => {
    const body = mesh(rounded(0.62, 1.2, 0.07, 0.09), m.dark, [0, 0.75, 0], [-0.12, 0, 0]);
    const screen = mesh(B(0.52, 0.86, 0.005), m.screen, [0, 0.77, 0.055], [-0.12, 0, 0]);
    const btn = mesh(C(0.045, 0.045, 0.01, 20), m.alu, [0, 0.27, 0.11], [Math.PI / 2 - 0.12, 0, 0]);
    g.add(body, screen, btn);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) g.add(mesh(B(0.07, 0.07, 0.004), m.accent, [-0.17 + j * 0.115, 1.06 - i * 0.12 - i * 0.004, 0.06 + i * 0.015], [-0.12, 0, 0]));
    g.add(mesh(B(0.5, 0.05, 0.3), m.alu, [0, 0.025, 0.05]));
  },
  featurePhone: (m, g) => {
    g.add(mesh(rounded(0.5, 1.05, 0.14, 0.08), m.dark, [0, 0.6, 0], [-0.15, 0, 0]));
    g.add(mesh(B(0.36, 0.3, 0.01), m.screen, [0, 0.86, 0.06], [-0.15, 0, 0]));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) g.add(mesh(B(0.09, 0.06, 0.02), m.alu, [-0.11 + j * 0.11, 0.6 - i * 0.085, 0.1 + i * 0.013], [-0.15, 0, 0]));
    g.add(mesh(B(0.45, 0.05, 0.3), m.alu, [0, 0.025, 0.05]));
  },
  serverRack: (m, g) => {
    g.add(mesh(B(0.9, 2.1, 0.9), m.dark, [0, 1.05, 0]));
    for (let i = 0; i < 14; i++) {
      g.add(mesh(B(0.8, 0.1, 0.02), m.alu, [0, 0.2 + i * 0.13, 0.46]));
      g.add(mesh(B(0.03, 0.03, 0.02), i % 3 ? m.accent : m.screen, [0.32, 0.2 + i * 0.13, 0.475]));
    }
  },
  gpu: (m, g) => {
    g.add(mesh(B(1.2, 0.04, 0.5), m.green, [0, 0.3, 0]));
    g.add(mesh(B(1.15, 0.16, 0.48), m.dark, [0, 0.4, 0]));
    for (const x of [-0.3, 0.3]) {
      g.add(mesh(T(0.15, 0.015, 8, 32), m.alu, [x, 0.49, 0], [Math.PI / 2, 0, 0]));
      g.add(spin(mesh(C(0.14, 0.14, 0.02, 7), m.rubber, [x, 0.49, 0]), [0, 4, 0]));
    }
    g.add(mesh(B(0.7, 0.02, 0.06), m.gold, [0.05, 0.27, 0.27]));
    g.add(mesh(B(0.9, 0.3, 0.3), m.alu, [0, 0.15, 0]));
  },
  terminal: (m, g) => {
    g.add(mesh(B(1.3, 0.8, 0.06), m.dark, [0, 1.0, 0]));
    g.add(mesh(B(1.18, 0.68, 0.01), m.screen, [0, 1.0, 0.035]));
    [[-0.25, 1.22, 0.5], [0.2, 1.06, 0.6], [-0.22, 0.88, 0.55]].forEach(([x, y, w], i) =>
      g.add(mesh(B(w, 0.1, 0.01), i % 2 ? m.accent : m.white, [x, y, 0.045])));
    g.add(mesh(C(0.04, 0.06, 0.55, 12), m.alu, [0, 0.33, -0.05]));
    g.add(mesh(B(0.5, 0.03, 0.3), m.alu, [0, 0.015, -0.05]));
    g.add(mesh(B(0.9, 0.03, 0.3), m.dark, [0, 0.015, 0.45]));
  },
  robotDog: (m, g) => {
    g.add(mesh(rounded(1.1, 0.28, 0.36, 0.08), m.yellow, [0, 0.78, 0], [0, Math.PI / 2, 0]));
    g.add(mesh(B(0.3, 0.2, 0.36), m.dark, [0, 0.8, 0.62]));
    for (const [x, z] of [[-0.2, 0.42], [0.2, 0.42], [-0.2, -0.42], [0.2, -0.42]]) {
      g.add(mesh(C(0.05, 0.04, 0.42), m.dark, [x * 1.15, 0.52, z + 0.06], [0.45, 0, 0]));
      g.add(mesh(C(0.04, 0.03, 0.42), m.dark, [x * 1.15, 0.18, z - 0.02], [-0.4, 0, 0]));
      g.add(mesh(S(0.045), m.rubber, [x * 1.15, 0.02, z - 0.08]));
    }
  },
  antenna: (m, g) => {
    g.add(mesh(C(0.06, 0.09, 2.4), m.alu, [0, 1.2, 0]));
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      g.add(mesh(B(0.36, 0.7, 0.07), m.white, [Math.sin(a) * 0.18, 2.0, Math.cos(a) * 0.18], [0, a, 0]));
    }
    g.add(mesh(B(0.6, 0.2, 0.6), m.dark, [0, 0.1, 0]));
    g.add(spin(mesh(T(0.6, 0.008, 6, 64), m.glow, [0, 2.0, 0], [Math.PI / 2, 0, 0]), [0, 0, 1]));
  },
  vials: (m, g) => {
    g.add(mesh(B(1.1, 0.12, 0.35), m.white, [0, 0.06, 0]));
    for (let i = 0; i < 5; i++) {
      const x = -0.44 + i * 0.22;
      g.add(mesh(C(0.07, 0.07, 0.42), m.glass, [x, 0.33, 0]));
      g.add(mesh(C(0.062, 0.062, 0.22), m.liquid, [x, 0.24, 0]));
      g.add(mesh(C(0.075, 0.075, 0.07), i % 2 ? m.orange : m.alu, [x, 0.57, 0]));
    }
  },
  dna: (m, g) => {
    for (let i = 0; i < 28; i++) {
      const y = 0.15 + i * 0.065, a = i * 0.45;
      const p1: P = [Math.cos(a) * 0.32, y, Math.sin(a) * 0.32], p2: P = [-p1[0], y, -p1[2]];
      const cut = i === 14 || i === 15;
      g.add(mesh(S(0.045, 12), cut ? m.red : m.accent, p1), mesh(S(0.045, 12), cut ? m.red : m.white, p2));
      if (!cut) g.add(mesh(C(0.012, 0.012, 0.64, 6), m.alu, [0, y, 0], [0, -a, Math.PI / 2]));
    }
    g.userData.spinAll = [0, 0.4, 0];
  },
  surgicalRobot: (m, g) => {
    g.add(mesh(C(0.32, 0.4, 0.25), m.white, [0, 0.12, 0]));
    g.add(mesh(C(0.12, 0.12, 1.5), m.white, [0, 0.95, 0]));
    g.add(mesh(B(1.4, 0.12, 0.2), m.white, [0, 1.72, 0]));
    for (let i = 0; i < 4; i++) {
      const x = -0.6 + i * 0.4;
      g.add(mesh(C(0.04, 0.04, 0.6), m.alu, [x, 1.4, 0.15], [0.5, 0, 0]));
      g.add(mesh(C(0.03, 0.03, 0.5), m.white, [x, 1.0, 0.35], [-0.3, 0, 0]));
      g.add(mesh(C(0.008, 0.008, 0.4), m.alu, [x, 0.6, 0.38]));
    }
  },
  ctScanner: (m, g) => {
    g.add(mesh(new THREE.TorusGeometry(0.75, 0.28, 24, 64), m.white, [0, 1.05, -0.3]));
    g.add(mesh(new THREE.TorusGeometry(0.47, 0.015, 8, 64), m.accent, [0, 1.05, -0.02]));
    g.add(mesh(B(1.8, 0.35, 0.25), m.white, [0, 0.18, -0.3]));
    g.add(mesh(rounded(0.5, 1.9, 0.08, 0.2), m.white, [0, 0.78, 0.4], [Math.PI / 2, 0, 0]));
    g.add(mesh(B(0.3, 0.7, 0.4), m.dark, [0, 0.35, 0.6]));
  },
  ivBag: (m, g) => {
    g.add(mesh(C(0.02, 0.02, 2.0), m.alu, [0, 1.0, 0]));
    g.add(mesh(C(0.35, 0.35, 0.03, 5), m.alu, [0, 0.02, 0]));
    g.add(mesh(B(0.5, 0.03, 0.03), m.alu, [0, 1.98, 0]));
    const bag = mesh(S(0.2), m.liquid, [0.2, 1.62, 0]);
    bag.scale.set(0.9, 1.4, 0.35);
    g.add(bag, mesh(B(0.2, 0.08, 0.04), m.white, [0.2, 1.87, 0]));
    g.add(tube([[0.2, 1.33, 0], [0.3, 1.0, 0.05], [0.25, 0.6, 0.1], [0.4, 0.4, 0.2]], 0.008, m.glass));
  },
  retinaCamera: (m, g) => {
    g.add(mesh(B(0.9, 0.12, 0.6), m.white, [0, 0.06, 0]));
    g.add(mesh(B(0.35, 0.5, 0.35), m.white, [0, 0.37, -0.05]));
    g.add(mesh(C(0.14, 0.17, 0.55), m.dark, [0, 0.72, 0.1], [Math.PI / 2, 0, 0]));
    g.add(mesh(C(0.1, 0.1, 0.01), m.glass, [0, 0.72, 0.38], [Math.PI / 2, 0, 0]));
    g.add(mesh(new THREE.TorusGeometry(0.15, 0.02, 8, 24, Math.PI), m.white, [0, 0.62, 0.6]));
    g.add(mesh(C(0.02, 0.02, 0.5), m.alu, [0.15, 0.37, 0.6]), mesh(C(0.02, 0.02, 0.5), m.alu, [-0.15, 0.37, 0.6]));
  },
  jwst: (m, g) => {
    const hex = C(0.16, 0.16, 0.02, 6);
    const centers: [number, number][] = [];
    const w = 0.28;
    for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) {
      const s = -q - r;
      if (Math.max(Math.abs(q), Math.abs(r), Math.abs(s)) > 2 || (q === 0 && r === 0)) continue;
      centers.push([w * (q + r / 2), w * r * 0.866]);
    }
    const mirror = new THREE.Group();
    for (const [x, y] of centers.slice(0, 18)) mirror.add(mesh(hex, m.gold, [x, y, 0], [Math.PI / 2, 0, Math.PI / 6]));
    mirror.position.set(0, 1.5, 0); mirror.rotation.x = -0.25;
    g.add(mirror);
    g.add(mesh(C(0.01, 0.01, 0.9), m.alu, [0, 1.75, 0.38], [0.9, 0, 0]));
    g.add(mesh(S(0.05), m.gold, [0, 1.95, 0.7]));
    for (let i = 0; i < 5; i++) {
      const sh = mesh(new THREE.CircleGeometry(1.15 - i * 0.03, 4), new THREE.MeshStandardMaterial({ color: i ? 0xc7b9e8 : 0xd9cde8, metalness: 0.9, roughness: 0.25, side: THREE.DoubleSide }), [0, 0.6 + i * 0.05, 0], [-Math.PI / 2, 0, Math.PI / 4]);
      sh.scale.set(1.5, 0.75, 1);
      g.add(sh);
    }
    g.add(mesh(B(0.35, 0.3, 0.35), m.dark, [0, 0.35, 0]));
  },
  rocket: (m, g) => {
    g.add(mesh(C(0.16, 0.16, 2.6), m.white, [0, 1.6, 0]));
    g.add(mesh(C(0.161, 0.161, 0.25), m.dark, [0, 2.95, 0]));
    g.add(mesh(C(0.161, 0.161, 0.15), m.dark, [0, 0.38, 0]));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      g.add(mesh(C(0.02, 0.03, 0.75), m.dark, [Math.sin(a) * 0.34, 0.32, Math.cos(a) * 0.34], [Math.cos(a) * 0.5, 0, -Math.sin(a) * 0.5]));
      g.add(mesh(B(0.14, 0.02, 0.18), m.alu, [Math.sin(a) * 0.24, 2.9, Math.cos(a) * 0.24], [0, a, 0]));
    }
    for (let i = 0; i < 9; i++) {
      const a = (i / 8) * Math.PI * 2;
      const p: P = i === 8 ? [0, 0.22, 0] : [Math.sin(a) * 0.09, 0.22, Math.cos(a) * 0.09];
      g.add(mesh(C(0.02, 0.04, 0.08, 10), m.copper, p));
    }
  },
  rover: (m, g) => {
    g.add(mesh(B(1.0, 0.25, 0.7), m.white, [0, 0.55, 0]));
    for (const x of [-0.42, 0, 0.42]) for (const z of [-0.42, 0.42]) g.add(wheel(m, 0.13, 0.12, [x, 0.13, z]));
    g.add(mesh(B(1.0, 0.04, 0.04), m.alu, [0, 0.35, 0.42]), mesh(B(1.0, 0.04, 0.04), m.alu, [0, 0.35, -0.42]));
    g.add(mesh(C(0.03, 0.03, 0.7), m.alu, [0.32, 1.0, 0.2]));
    g.add(mesh(B(0.26, 0.12, 0.14), m.white, [0.32, 1.38, 0.2]));
    g.add(mesh(C(0.025, 0.025, 0.02), m.glass, [0.32, 1.38, 0.28], [Math.PI / 2, 0, 0]));
    g.add(mesh(C(0.025, 0.025, 0.6), m.alu, [-0.45, 0.6, 0.3], [0, 0, 1.2]));
    g.add(mesh(B(0.25, 0.08, 0.08), m.dark, [0.4, 0.72, -0.15], [0, 0, -0.4]));
    const heli = new THREE.Group();
    heli.add(mesh(B(0.12, 0.1, 0.12), m.dark, [0, 0, 0]), mesh(C(0.004, 0.004, 0.3), m.alu, [0, 0.15, 0]));
    heli.add(spin(mesh(B(0.8, 0.005, 0.05), m.dark, [0, 0.22, 0]), [0, 6, 0]), spin(mesh(B(0.8, 0.005, 0.05), m.dark, [0, 0.28, 0]), [0, -6, 0]));
    heli.position.set(-0.9, 0.15, 0.4);
    g.add(heli);
  },
  satellite: (m, g) => {
    g.add(mesh(B(0.9, 0.08, 0.5), m.alu, [0, 1.2, 0]));
    const panel = mesh(B(1.5, 0.02, 0.5), new THREE.MeshStandardMaterial({ map: cellTexture(), metalness: 0.4, roughness: 0.3 }), [1.2, 1.2, 0]);
    g.add(panel, mesh(C(0.02, 0.02, 0.4), m.alu, [0.55, 1.2, 0], [0, 0, Math.PI / 2]));
    for (let i = 0; i < 4; i++) g.add(mesh(B(0.12, 0.012, 0.12), m.dark, [-0.3 + i * 0.2, 1.25, 0]));
    g.add(mesh(C(0.03, 0.05, 1.15), m.alu, [0, 0.6, 0]));
    g.userData.spinAll = [0, 0.25, 0];
  },
  capsule: (m, g) => {
    g.add(mesh(C(0.32, 0.65, 0.75, 40), m.white, [0, 0.95, 0]));
    g.add(mesh(C(0.66, 0.66, 0.06, 40), m.dark, [0, 0.55, 0]));
    g.add(mesh(C(0.32, 0.25, 0.15, 40), m.white, [0, 1.38, 0]));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      g.add(mesh(B(0.12, 0.12, 0.02), m.glass, [Math.sin(a) * 0.48, 0.98, Math.cos(a) * 0.48], [0, a, 0]));
    }
    g.add(mesh(C(0.66, 0.66, 0.5, 40), m.white, [0, 0.27, 0]));
    g.add(mesh(B(0.6, 0.35, 0.02), new THREE.MeshStandardMaterial({ map: cellTexture() }), [0, 0.27, 0.67]));
  },
  solarPanel: (m, g) => {
    g.add(mesh(B(1.6, 0.04, 1.0), new THREE.MeshStandardMaterial({ map: cellTexture(), metalness: 0.5, roughness: 0.18 }), [0, 1.0, 0], [-0.6, 0, 0]));
    g.add(mesh(B(1.64, 0.05, 1.04), m.alu, [0, 0.99, -0.005], [-0.6, 0, 0]));
    g.add(mesh(C(0.04, 0.04, 1.0), m.alu, [-0.6, 0.5, -0.1]), mesh(C(0.04, 0.04, 1.0), m.alu, [0.6, 0.5, -0.1]));
    g.add(mesh(B(0.9, 0.012, 0.6), m.glow, [0, 1.06, 0.05], [-0.6, 0, 0]));
  },
  batteryBank: (m, g) => {
    for (let i = 0; i < 4; i++) {
      g.add(mesh(B(0.45, 1.1, 0.6), m.white, [-0.72 + i * 0.48, 0.55, 0]));
      for (let k = 0; k < 6; k++) g.add(mesh(B(0.32, 0.02, 0.01), m.dark, [-0.72 + i * 0.48, 0.65 + k * 0.05, 0.305]));
      g.add(mesh(B(0.04, 0.04, 0.01), m.accent, [-0.62 + i * 0.48, 0.2, 0.305]));
    }
  },
  windTurbine: (m, g) => {
    const water = mesh(new THREE.CircleGeometry(1.0, 48), new THREE.MeshStandardMaterial({ color: 0x1d4e6b, roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.65 }), [0, 0.5, 0], [-Math.PI / 2, 0, 0]);
    g.add(water);
    g.add(mesh(C(0.13, 0.13, 0.5), m.dark, [0, 0.25, 0]), mesh(C(0.06, 0.13, 0.2), m.yellow, [0, 0.6, 0]));
    g.add(mesh(C(0.03, 0.06, 2.0), m.white, [0, 1.7, 0]));
    g.add(mesh(B(0.12, 0.1, 0.3), m.white, [0, 2.72, 0.02]));
    const rotor = new THREE.Group();
    rotor.position.set(0, 2.72, 0.2);
    rotor.add(mesh(S(0.05), m.white));
    for (let i = 0; i < 3; i++) {
      const blade = mesh(B(0.06, 0.95, 0.015), m.white, [0, 0.5, 0]);
      const arm = new THREE.Group();
      arm.rotation.z = (i / 3) * Math.PI * 2;
      arm.add(blade);
      rotor.add(arm);
    }
    g.add(spin(rotor, [0, 0, 1.2]));
    for (const a of [0, 2.1, 4.2]) g.add(tube([[0, 0.1, 0], [Math.sin(a) * 0.5, 0.02, Math.cos(a) * 0.5], [Math.sin(a) * 0.95, 0, Math.cos(a) * 0.95]], 0.006, m.dark));
  },
  car: (m, g) => {
    g.add(mesh(rounded(1.7, 0.36, 0.75, 0.15), new THREE.MeshPhysicalMaterial({ color: 0xbfd4e6, metalness: 0.6, roughness: 0.25, clearcoat: 1 }), [0, 0.38, 0], [0, 0, 0]));
    const cabin = mesh(rounded(0.95, 0.3, 0.7, 0.12), m.glass, [-0.05, 0.68, 0]);
    g.add(cabin, mesh(B(0.94, 0.28, 0.68), m.dark, [-0.05, 0.66, 0]));
    for (const x of [-0.55, 0.55]) for (const z of [-0.38, 0.38]) g.add(wheel(m, 0.17, 0.1, [x, 0.17, z]));
    g.add(mesh(B(0.18, 0.6, 0.2), m.white, [1.25, 0.3, 0.4]), mesh(B(0.12, 0.08, 0.01), m.accent, [1.25, 0.48, 0.505]));
  },
  waterPlant: (m, g) => {
    g.add(mesh(B(1.6, 0.08, 0.9), m.white, [0, 0.04, 0]));
    g.add(mesh(C(0.25, 0.25, 0.9), m.alu, [-0.5, 0.53, 0]), mesh(C(0.25, 0.25, 0.9), m.alu, [0, 0.53, 0]));
    g.add(mesh(B(0.5, 0.6, 0.6), m.white, [0.55, 0.38, 0]));
    g.add(mesh(C(0.2, 0.2, 0.5), m.glass, [0.55, 0.95, 0]), mesh(C(0.18, 0.18, 0.35), m.liquid, [0.55, 0.88, 0]));
    g.add(tube([[-0.5, 0.98, 0], [-0.25, 1.15, 0], [0, 0.98, 0]], 0.03, m.copper));
    g.add(tube([[0, 0.9, 0.1], [0.3, 1.05, 0.1], [0.55, 0.7, 0.32]], 0.03, m.copper));
  },
  dacPlant: (m, g) => {
    g.add(mesh(B(1.7, 1.2, 0.8), m.white, [0, 0.6, 0]));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const p: P = [-0.55 + i * 0.55, 0.35 + j * 0.5, 0.41];
      g.add(mesh(T(0.2, 0.02, 8, 32), m.alu, p));
      g.add(spin(mesh(C(0.18, 0.18, 0.02, 5), m.dark, [p[0], p[1], p[2]], [Math.PI / 2, 0, 0]), [0, 3, 0]));
    }
    g.add(tube([[0.8, 0.3, -0.2], [1.05, 0.2, -0.2], [1.05, -0.2, -0.2]], 0.04, m.accent));
  },
  detector: (m, g) => {
    const layers: [number, THREE.Material][] = [[1.0, m.dark], [0.85, m.red], [0.65, m.alu], [0.45, m.copper], [0.25, m.accent]];
    for (const [r, mat] of layers) g.add(mesh(C(r, r, 1.4 - (1 - r) * 0.6, 8, ), mat, [0, 1.05, 0], [Math.PI / 2, 0, 0]));
    g.add(mesh(B(2.2, 0.12, 0.6), m.dark, [0, 0.06, 0]));
    g.add(mesh(C(0.03, 0.03, 3.4, 8), m.glow, [0, 1.05, 0], [Math.PI / 2, 0, 0]));
  },
  interferometer: (m, g) => {
    g.add(mesh(B(0.5, 0.35, 0.5), m.white, [0, 0.18, 0]));
    g.add(mesh(C(0.06, 0.06, 1.8), m.alu, [0.95, 0.18, 0], [0, 0, Math.PI / 2]));
    g.add(mesh(C(0.06, 0.06, 1.8), m.alu, [0, 0.18, -0.95], [Math.PI / 2, 0, 0]));
    g.add(mesh(B(0.25, 0.25, 0.25), m.white, [1.9, 0.13, 0]), mesh(B(0.25, 0.25, 0.25), m.white, [0, 0.13, -1.9]));
    g.add(mesh(C(0.012, 0.012, 1.8, 6), m.glow, [0.95, 0.42, 0], [0, 0, Math.PI / 2]), mesh(C(0.012, 0.012, 1.8, 6), m.glow, [0, 0.42, -0.95], [Math.PI / 2, 0, 0]));
    g.add(mesh(B(4.2, 0.02, 4.2), new THREE.MeshStandardMaterial({ color: 0x4f6b3a, roughness: 1 }), [0.9, 0, -0.9]));
  },
  blackHole: (m, g) => {
    g.add(mesh(S(0.35, 48), new THREE.MeshBasicMaterial({ color: 0x000000 }), [0, 1.2, 0]));
    const disk = new THREE.MeshBasicMaterial({ color: 0xff9b3d, transparent: true, opacity: 0.85, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
    g.add(spin(mesh(new THREE.RingGeometry(0.42, 0.95, 96), disk, [0, 1.2, 0], [-Math.PI / 2 + 0.25, 0, 0]), [0, 0, 0.3]));
    g.add(mesh(T(0.45, 0.04, 16, 96), new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }), [0, 1.2, 0.02]));
    g.add(mesh(C(0.04, 0.1, 0.6), m.dark, [0, 0.3, 0]), mesh(C(0.4, 0.45, 0.06), m.dark, [0, 0.03, 0]));
  },
  tbm: (m, g) => {
    g.add(mesh(C(0.6, 0.6, 1.7, 40), m.yellow, [0, 0.62, 0], [Math.PI / 2, 0, 0]));
    const head = new THREE.Group();
    head.position.set(0, 0.62, 0.88);
    head.add(mesh(C(0.62, 0.62, 0.1, 40), m.dark, [0, 0, 0], [Math.PI / 2, 0, 0]));
    for (let i = 0; i < 6; i++) head.add(mesh(B(1.15, 0.08, 0.06), m.alu, [0, 0, 0.06], [0, 0, (i / 6) * Math.PI]));
    for (let i = 0; i < 18; i++) { const a = i * 2.4, r = 0.12 + (i % 6) * 0.08; head.add(mesh(C(0.035, 0.035, 0.04, 12), m.alu, [Math.cos(a) * r, Math.sin(a) * r, 0.1], [Math.PI / 2, 0, 0])); }
    g.add(spin(head, [0, 0, 0.5]));
    g.add(mesh(B(1.0, 0.1, 1.9), m.dark, [0, 0.05, 0]));
  },
  // ───── 2046 concepts ─────
  organ: (m, g) => {
    const k = mesh(S(0.4, 32), m.white, [0, 1.2, 0]);
    k.scale.set(0.75, 1.15, 0.55);
    const notch = mesh(S(0.2, 24), m.white, [0.25, 1.2, 0]);
    g.add(k, notch);
    g.add(tube([[0.2, 1.25, 0], [0.55, 1.35, 0.05], [0.8, 1.65, 0]], 0.04, m.red));
    g.add(tube([[0.2, 1.12, 0], [0.55, 1.0, -0.05], [0.8, 0.7, 0]], 0.04, m.accent));
    g.add(tube([[0.15, 1.0, 0.1], [0.3, 0.6, 0.1], [0.3, 0.3, 0.15]], 0.025, m.alu));
    g.add(mesh(C(0.75, 0.75, 1.5, 40, ), m.glass, [0, 1.15, 0]));
    g.add(mesh(C(0.8, 0.85, 0.3, 40), m.alu, [0, 0.15, 0]), mesh(C(0.8, 0.8, 0.06, 40), m.alu, [0, 1.95, 0]));
  },
  bloodTest: (m, g) => {
    g.add(mesh(rounded(1.0, 0.8, 0.6, 0.12), m.white, [0, 0.45, 0]));
    g.add(mesh(B(0.45, 0.28, 0.01), m.screen, [0.15, 0.55, 0.37]));
    for (let i = 0; i < 4; i++) {
      g.add(mesh(C(0.04, 0.04, 0.3), m.glass, [-0.35 + i * 0.09, 0.98, 0]), mesh(C(0.036, 0.036, 0.16), m.red, [-0.35 + i * 0.09, 0.92, 0]));
    }
    g.add(mesh(T(0.3, 0.008, 6, 64), m.glow, [0.25, 1.05, 0], [Math.PI / 2, 0, 0]));
  },
  pylon: (m, g) => {
    const legs: P[] = [[-0.4, 0, -0.4], [0.4, 0, -0.4], [0.4, 0, 0.4], [-0.4, 0, 0.4]];
    for (const [x, , z] of legs) g.add(tube([[x, 0, z], [x * 0.5, 1.3, z * 0.5], [x * 0.2, 2.6, z * 0.2]], 0.025, m.alu));
    for (let i = 1; i < 6; i++) { const y = i * 0.45, s = 0.8 - i * 0.12; g.add(mesh(B(s, 0.02, 0.02), m.alu, [0, y, s / 2]), mesh(B(s, 0.02, 0.02), m.alu, [0, y, -s / 2])); }
    g.add(mesh(B(1.8, 0.05, 0.05), m.alu, [0, 2.2, 0]));
    for (const x of [-0.8, 0.8]) g.add(tube([[x, 2.15, 0], [x, 1.9, 1.4]], 0.012, m.accent), tube([[x, 2.15, 0], [x, 1.9, -1.4]], 0.012, m.accent));
  },
  batteryCell: (m, g) => {
    for (let i = 0; i < 6; i++) g.add(mesh(B(0.8, 0.05, 0.55), i % 2 ? m.copper : i === 3 ? m.accent : m.alu, [0, 0.4 + i * 0.16, 0]));
    g.add(mesh(B(0.9, 0.3, 0.6), m.white, [0, 0.15, 0]));
    g.add(mesh(B(0.1, 0.08, 0.06), m.alu, [-0.25, 1.32, 0]), mesh(B(0.1, 0.08, 0.06), m.alu, [0.25, 1.32, 0]));
    g.userData.spinAll = [0, 0.3, 0];
  },
  tokamak: (m, g) => {
    g.add(mesh(T(0.75, 0.32, 24, 64), m.white, [0, 0.95, 0], [Math.PI / 2, 0, 0]));
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      g.add(mesh(T(0.4, 0.04, 8, 24), m.alu, [Math.cos(a) * 0.75, 0.95, Math.sin(a) * 0.75], [0, -a, 0]));
    }
    g.add(spin(mesh(T(0.75, 0.12, 16, 64), new THREE.MeshBasicMaterial({ color: 0xff7ad9, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }), [0, 0.95, 0], [Math.PI / 2, 0, 0]), [0, 0, 1]));
    g.add(mesh(C(0.25, 0.25, 1.4), m.alu, [0, 0.95, 0]), mesh(C(1.2, 1.25, 0.2, 48), m.white, [0, 0.1, 0]));
  },
  shuttle: (m, g) => {
    g.add(mesh(rounded(1.6, 0.85, 0.9, 0.35), m.white, [0, 0.72, 0], [0, Math.PI / 2, 0]));
    g.add(mesh(rounded(1.62, 0.32, 0.92, 0.14), m.glass, [0, 0.9, 0], [0, Math.PI / 2, 0]));
    g.add(mesh(B(0.94, 0.3, 1.5), m.dark, [0, 0.9, 0]));
    g.add(mesh(B(0.7, 0.04, 0.02), m.accent, [0, 0.55, 0.81]), mesh(B(0.7, 0.04, 0.02), m.accent, [0, 0.55, -0.81]));
    for (const x of [-0.35, 0.35]) for (const z of [-0.55, 0.55]) g.add(wheel(m, 0.15, 0.1, [x * 1.4, 0.15, z]));
  },
  verticalFarm: (m, g) => {
    for (let i = 0; i < 4; i++) {
      const y = 0.2 + i * 0.5;
      g.add(mesh(B(1.4, 0.04, 0.5), m.white, [0, y, 0]));
      g.add(mesh(B(1.3, 0.015, 0.05), new THREE.MeshBasicMaterial({ color: 0xf6a5ff }), [0, y + 0.44, 0]));
      for (let k = 0; k < 7; k++) {
        const p = mesh(new THREE.IcosahedronGeometry(0.075, 0), m.green, [-0.6 + k * 0.2, y + 0.1, 0]);
        p.scale.y = 1.3;
        g.add(p);
      }
    }
    for (const x of [-0.72, 0.72]) g.add(mesh(B(0.04, 2.1, 0.5), m.alu, [x, 1.05, 0]));
  },
  moonBase: (m, g) => {
    g.add(mesh(new THREE.CircleGeometry(1.3, 48), new THREE.MeshStandardMaterial({ color: 0x9a9a98, roughness: 1 }), [0, 0.01, 0], [-Math.PI / 2, 0, 0]));
    g.add(mesh(new THREE.SphereGeometry(0.55, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xb8b5ad, roughness: 0.95 }), [0, 0, 0]));
    g.add(mesh(C(0.22, 0.22, 0.9), m.white, [0.85, 0.22, 0], [0, 0, Math.PI / 2]), mesh(C(0.22, 0.22, 0.9), m.white, [-0.4, 0.22, 0.75], [Math.PI / 2, 0, 0.5]));
    g.add(mesh(B(0.5, 0.02, 0.3), new THREE.MeshStandardMaterial({ map: cellTexture() }), [-0.7, 0.6, -0.5], [-0.8, 0.4, 0]), mesh(C(0.015, 0.015, 0.6), m.alu, [-0.7, 0.3, -0.5]));
    g.add(mesh(S(0.04), m.accent, [0.3, 0.5, 0.25]));
  },
  habitat: (m, g) => {
    const body = new THREE.CapsuleGeometry(0.5, 0.9, 12, 32);
    g.add(mesh(body, m.white, [0, 1.15, 0], [0, 0, Math.PI / 2]));
    for (const x of [-0.45, -0.15, 0.15, 0.45]) g.add(mesh(T(0.505, 0.02, 8, 48), m.alu, [x, 1.15, 0], [0, Math.PI / 2, 0]));
    g.add(mesh(C(0.25, 0.25, 0.3), m.alu, [-1.05, 1.15, 0], [0, 0, Math.PI / 2]));
    g.add(mesh(C(0.08, 0.08, 0.02), m.glass, [0.2, 1.15, 0.5], [Math.PI / 2, 0, 0]));
    g.add(mesh(C(0.04, 0.06, 0.6), m.alu, [0, 0.35, 0]), mesh(C(0.4, 0.45, 0.06), m.alu, [0, 0.03, 0]));
  },
  marsRobot: (m, g) => {
    g.add(mesh(new THREE.CircleGeometry(1.2, 40), new THREE.MeshStandardMaterial({ color: 0xb4623a, roughness: 1 }), [0, 0.01, 0], [-Math.PI / 2, 0, 0]));
    g.add(mesh(rounded(0.8, 0.25, 0.55, 0.1), m.white, [0, 0.4, 0], [Math.PI / 2, 0, 0]));
    for (const x of [-0.3, 0.3]) for (const z of [-0.3, 0.3]) g.add(wheel(m, 0.12, 0.1, [x, 0.12, z]));
    g.add(mesh(C(0.025, 0.025, 0.5), m.alu, [0.25, 0.75, 0]), mesh(S(0.08), m.accent, [0.25, 1.02, 0]));
    const drone = new THREE.Group();
    drone.position.set(-0.6, 1.3, 0.2);
    drone.add(mesh(rounded(0.3, 0.08, 0.3, 0.05), m.white));
    for (const [x, z] of [[-0.2, -0.2], [0.2, -0.2], [0.2, 0.2], [-0.2, 0.2]]) drone.add(spin(mesh(B(0.22, 0.005, 0.03), m.alu, [x, 0.05, z]), [0, 9, 0]));
    g.add(drone);
    g.add(mesh(new THREE.DodecahedronGeometry(0.14, 0), new THREE.MeshStandardMaterial({ color: 0x7a4a30, roughness: 1 }), [0.6, 0.1, 0.4]));
  },
  tablet: (m, g) => {
    g.add(mesh(rounded(1.1, 0.75, 0.04, 0.06), m.white, [0, 0.62, 0], [-0.35, 0, 0]));
    g.add(mesh(B(0.98, 0.62, 0.005), m.screen, [0, 0.63, 0.03], [-0.35, 0, 0]));
    g.add(mesh(B(0.6, 0.42, 0.02), new THREE.MeshStandardMaterial({ map: cellTexture() }), [0, 0.42, -0.35], [0.6, 0, 0]));
    g.add(mesh(new THREE.TorusGeometry(0.12, 0.012, 8, 32), m.accent, [0, 0.75, 0.06], [-0.35, 0, 0]));
  },
  xrHeadset: (m, g) => {
    const visor = new THREE.CylinderGeometry(0.42, 0.42, 0.22, 48, 1, true, -0.9, 1.8);
    g.add(mesh(visor, m.glass, [0, 1.1, 0]), mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.06, 48, 1, true, -0.9, 1.8), m.white, [0, 1.23, 0]));
    g.add(mesh(T(0.42, 0.03, 8, 64), m.white, [0, 1.1, 0], [Math.PI / 2, 0, 0]));
    g.add(mesh(C(0.04, 0.07, 0.75), m.alu, [0, 0.4, 0]), mesh(C(0.3, 0.35, 0.05), m.alu, [0, 0.03, 0]));
    g.add(spin(mesh(new THREE.OctahedronGeometry(0.12, 0), m.accent, [0, 1.65, 0]), [0, 1.5, 0]));
  },
  earbud: (m, g) => {
    g.add(mesh(rounded(0.6, 0.35, 0.4, 0.15), m.white, [0, 0.25, 0]));
    for (const x of [-0.18, 0.18]) {
      g.add(mesh(S(0.09), m.white, [x, 0.62, 0]), mesh(C(0.025, 0.025, 0.16), m.white, [x, 0.5, 0.03]));
      g.add(mesh(S(0.04), m.accent, [x, 0.66, 0.07]));
    }
    for (let i = 0; i < 3; i++) g.add(mesh(T(0.25 + i * 0.12, 0.004, 6, 48, Math.PI), m.glow, [0, 0.9, 0], [0, 0, 0]));
  },
  concreteBlock: (m, g) => {
    const conc = new THREE.MeshStandardMaterial({ color: 0xa9a7a2, roughness: 0.95 });
    g.add(mesh(B(0.9, 0.4, 0.5), conc, [0, 0.2, 0]), mesh(B(0.9, 0.4, 0.5), conc, [0.2, 0.6, 0]), mesh(B(0.5, 0.4, 0.5), conc, [-0.2, 1.0, 0]));
    const mol = new THREE.Group();
    mol.position.set(0.5, 1.5, 0);
    mol.add(mesh(S(0.1), m.dark), mesh(S(0.08), m.red, [0.2, 0, 0]), mesh(S(0.08), m.red, [-0.2, 0, 0]));
    mol.add(mesh(C(0.015, 0.015, 0.4, 6), m.alu, [0, 0, 0], [0, 0, Math.PI / 2]));
    g.add(spin(mol, [0, 1.2, 0]));
  },
  airWater: (m, g) => {
    g.add(mesh(B(1.0, 0.08, 0.7), m.alu, [0, 0.04, 0]));
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) g.add(mesh(B(0.12, 0.12, 0.12), m.white, [-0.38 + i * 0.15, 0.85 + j * 0.15, 0]));
    g.add(mesh(B(1.05, 0.03, 0.4), m.glass, [0, 0.72, 0]));
    const drop = mesh(S(0.09), m.liquid, [0, 0.45, 0]);
    drop.scale.y = 1.4;
    g.add(drop, mesh(C(0.18, 0.15, 0.25), m.glass, [0, 0.2, 0]), mesh(C(0.16, 0.14, 0.12), m.liquid, [0, 0.14, 0]));
    for (const x of [-0.48, 0.48]) g.add(mesh(B(0.04, 1.5, 0.04), m.alu, [x, 0.8, 0]));
  },
  neuralBand: (m, g) => {
    const head = mesh(S(0.36, 32), new THREE.MeshStandardMaterial({ color: 0xe9e6e0, roughness: 0.6, transparent: true, opacity: 0.55 }), [0, 1.15, 0]);
    head.scale.set(0.85, 1.1, 1);
    g.add(head);
    g.add(mesh(T(0.33, 0.035, 10, 64), m.white, [0, 1.3, 0], [Math.PI / 2 + 0.25, 0, 0]));
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; g.add(mesh(S(0.035), m.accent, [Math.cos(a) * 0.33, 1.3 + Math.sin(a) * 0.08, Math.sin(a) * 0.33])); }
    g.add(mesh(C(0.08, 0.12, 0.7), m.alu, [0, 0.4, 0]), mesh(C(0.3, 0.35, 0.05), m.alu, [0, 0.03, 0]));
  },
  bioPlastic: (m, g) => {
    const pts = [[0, 0], [0.22, 0], [0.24, 0.05], [0.24, 0.55], [0.12, 0.75], [0.08, 0.85], [0.08, 0.95]].map(([x, y]) => new THREE.Vector2(x, y));
    g.add(mesh(new THREE.LatheGeometry(pts, 32), new THREE.MeshPhysicalMaterial({ color: 0xd9f7ee, roughness: 0.2, transmission: 0.6, transparent: true, opacity: 0.75 }), [0, 0.2, 0]));
    g.add(mesh(C(0.09, 0.09, 0.08), m.green, [0, 1.19, 0]));
    for (let i = 0; i < 16; i++) { const a = i * 1.7, r = 0.35 + (i % 4) * 0.1; g.add(mesh(new THREE.IcosahedronGeometry(0.025 + (i % 3) * 0.01, 0), m.accent, [Math.cos(a) * r, 0.3 + (i % 5) * 0.18, Math.sin(a) * r])); }
    g.add(mesh(new THREE.CircleGeometry(0.8, 40), new THREE.MeshStandardMaterial({ color: 0x6fc7d9, transparent: true, opacity: 0.4, roughness: 0.1 }), [0, 0.02, 0], [-Math.PI / 2, 0, 0]));
  },
};

const modelCache = new Map<string, THREE.Group>();

/** Builds (once) and returns a model normalised to `size` and resting on y = 0. */
export function buildModel(name: string, style: Style, size: number, key: string): THREE.Group {
  const k = `${key}:${style}:${size}`;
  if (modelCache.has(k)) return modelCache.get(k)!;
  const m = mats(style);
  const inner = new THREE.Group();
  (BUILD[name] ?? ((mm, g) => g.add(mesh(new THREE.IcosahedronGeometry(0.5, 1), mm.accent, [0, 0.6, 0]))))(m, inner);
  const box = new THREE.Box3().setFromObject(inner);
  const dim = box.getSize(new THREE.Vector3());
  const s = size / Math.max(dim.x, dim.y, dim.z, 0.001);
  inner.scale.setScalar(s);
  const c = box.getCenter(new THREE.Vector3());
  inner.position.set(-c.x * s, -box.min.y * s, -c.z * s);
  const outer = new THREE.Group();
  outer.add(inner);
  outer.userData.spinAll = inner.userData.spinAll;
  const spinners: THREE.Object3D[] = [];
  inner.traverse((o) => { if (o.userData.spin) spinners.push(o); });
  outer.userData.spinners = spinners;
  modelCache.set(k, outer);
  return outer;
}

/** Animates rotating parts; call from useFrame. */
export function animateModel(o: THREE.Object3D, dt: number) {
  for (const p of (o.userData.spinners as THREE.Object3D[]) ?? []) {
    const [x, y, z] = p.userData.spin as P;
    p.rotation.x += x * dt; p.rotation.y += y * dt; p.rotation.z += z * dt;
  }
  const all = o.userData.spinAll as P | undefined;
  if (all) o.rotation.y += all[1] * dt;
}

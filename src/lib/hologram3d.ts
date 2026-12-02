// Procedural holographic models (loaded on demand: three.js is only downloaded in the Future wing).
import * as THREE from "three";

const CYAN = 0x7df9ff, VIOLET = 0x9b7bff, WHITE = 0xe8f6ff;

function mat(color = CYAN, opacity = 0.55) {
  return new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
}
function solid(color = CYAN, opacity = 0.16) {
  return new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
}
function mesh(g: THREE.BufferGeometry, color = CYAN, wire = true) {
  const grp = new THREE.Group();
  grp.add(new THREE.Mesh(g, solid(color)));
  if (wire) grp.add(new THREE.Mesh(g, mat(color)));
  return grp;
}

function build(model: string): THREE.Object3D {
  const g = new THREE.Group();
  switch (model) {
    case "helix": {
      for (let i = 0; i < 28; i++) {
        const t = i / 27, a = t * Math.PI * 4, y = (t - 0.5) * 2.6;
        const s1 = mesh(new THREE.SphereGeometry(0.07, 8, 8), CYAN, false); s1.position.set(Math.cos(a) * 0.6, y, Math.sin(a) * 0.6);
        const s2 = mesh(new THREE.SphereGeometry(0.07, 8, 8), VIOLET, false); s2.position.set(-Math.cos(a) * 0.6, y, -Math.sin(a) * 0.6);
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.2, 4), mat(WHITE, 0.4));
        bar.position.set(0, y, 0); bar.rotation.z = Math.PI / 2; bar.rotation.y = -a;
        g.add(s1, s2, bar);
      }
      break;
    }
    case "robot": {
      const base = mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.25, 16)); base.position.y = -1.1;
      const a1 = mesh(new THREE.BoxGeometry(0.22, 1.1, 0.22)); a1.position.set(0, -0.45, 0); a1.rotation.z = 0.3;
      const j = mesh(new THREE.SphereGeometry(0.18, 12, 12), VIOLET); j.position.set(-0.17, 0.12, 0);
      const a2 = mesh(new THREE.BoxGeometry(0.16, 0.9, 0.16)); a2.position.set(0.18, 0.4, 0); a2.rotation.z = -0.9;
      const tool = mesh(new THREE.ConeGeometry(0.1, 0.35, 12), WHITE); tool.position.set(0.6, 0.62, 0); tool.rotation.z = -2.2;
      g.add(base, a1, j, a2, tool);
      break;
    }
    case "ring": {
      g.add(mesh(new THREE.TorusGeometry(1, 0.08, 12, 64)));
      const r2 = mesh(new THREE.TorusGeometry(0.72, 0.05, 10, 48), VIOLET); r2.rotation.x = Math.PI / 2; g.add(r2);
      g.add(mesh(new THREE.SphereGeometry(0.28, 16, 16), WHITE));
      break;
    }
    case "prism":
      g.add(mesh(new THREE.OctahedronGeometry(1, 0)));
      g.add(mesh(new THREE.IcosahedronGeometry(0.55, 0), VIOLET));
      break;
    case "tower": {
      for (let i = 0; i < 5; i++) {
        const b = mesh(new THREE.BoxGeometry(0.9 - i * 0.12, 0.42, 0.9 - i * 0.12), i % 2 ? VIOLET : CYAN);
        b.position.y = -1 + i * 0.46; b.rotation.y = i * 0.25; g.add(b);
      }
      break;
    }
    case "reef": {
      for (let i = 0; i < 9; i++) {
        const c = mesh(new THREE.ConeGeometry(0.12, 0.6 + Math.random() * 0.9, 6), i % 3 ? CYAN : VIOLET);
        const a = (i / 9) * Math.PI * 2; c.position.set(Math.cos(a) * 0.6, -0.6, Math.sin(a) * 0.6); c.rotation.z = Math.cos(a) * 0.4;
        g.add(c);
      }
      g.add(mesh(new THREE.DodecahedronGeometry(0.45, 0), WHITE));
      break;
    }
    case "drop": {
      const pts = Array.from({ length: 20 }, (_, i) => { const t = i / 19; return new THREE.Vector2(Math.sin(t * Math.PI) * 0.8 * Math.pow(t, 0.6), (1 - t) * 2 - 1); });
      g.add(mesh(new THREE.LatheGeometry(pts, 24)));
      break;
    }
    case "house": {
      const b = mesh(new THREE.BoxGeometry(1.4, 0.9, 1.1)); b.position.y = -0.4;
      const r = mesh(new THREE.ConeGeometry(1.1, 0.7, 4), VIOLET); r.position.y = 0.4; r.rotation.y = Math.PI / 4;
      const p = mesh(new THREE.PlaneGeometry(0.6, 0.35), WHITE); p.position.set(0.25, 0.5, 0.35); p.rotation.x = -0.6;
      g.add(b, r, p);
      break;
    }
    case "drone": {
      g.add(mesh(new THREE.SphereGeometry(0.35, 16, 12)));
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.06), mat(WHITE, 0.5)); arm.position.set(Math.cos(a) * 0.45, 0, Math.sin(a) * 0.45); arm.rotation.y = -a;
        const rot = mesh(new THREE.TorusGeometry(0.28, 0.02, 6, 32), VIOLET); rot.position.set(Math.cos(a) * 0.9, 0.08, Math.sin(a) * 0.9); rot.rotation.x = Math.PI / 2;
        g.add(arm, rot);
      }
      break;
    }
    case "station": {
      const moon = mesh(new THREE.SphereGeometry(1.4, 24, 16), WHITE); moon.position.y = -1.9; g.add(moon);
      for (let i = 0; i < 3; i++) {
        const d = mesh(new THREE.SphereGeometry(0.32, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), i ? CYAN : VIOLET);
        d.position.set((i - 1) * 0.75, -0.52, 0); g.add(d);
      }
      const ant = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.9, 4)); ant.position.set(0.9, -0.1, 0); g.add(ant);
      break;
    }
    case "planet": {
      g.add(mesh(new THREE.SphereGeometry(0.9, 24, 16), 0xff7a7a));
      const orbit = mesh(new THREE.TorusGeometry(1.35, 0.015, 6, 80), CYAN); orbit.rotation.x = 1.2; g.add(orbit);
      const ship = mesh(new THREE.ConeGeometry(0.08, 0.25, 8), WHITE); ship.position.set(1.35, 0, 0); g.add(ship);
      break;
    }
    case "city": {
      for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) {
        if (Math.random() < 0.25) continue;
        const h = 0.2 + Math.random() * 1.2;
        const b = mesh(new THREE.BoxGeometry(0.28, h, 0.28), (x + z) % 2 ? CYAN : VIOLET);
        b.position.set(x * 0.38, -0.9 + h / 2, z * 0.38); g.add(b);
      }
      break;
    }
    default: // orb
      g.add(mesh(new THREE.IcosahedronGeometry(1, 2)));
      g.add(mesh(new THREE.TorusGeometry(1.25, 0.02, 6, 80), VIOLET));
  }
  return g;
}

export function mountHologram(canvas: HTMLCanvasElement, model: string, opts: { animate: boolean }) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
  camera.position.set(0, 0.5, 5);
  camera.lookAt(0, 0, 0);
  const obj = build(model);
  scene.add(obj);
  // Hologram pedestal: projector disc and scanning beam.
  const disc = new THREE.Mesh(new THREE.RingGeometry(0.4, 1.3, 48), solid(CYAN, 0.12));
  disc.rotation.x = -Math.PI / 2; disc.position.y = -1.45; scene.add(disc);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 0.4, 0.02, 48, 1, true), solid(CYAN, 0.2));
  scene.add(beam);

  let raf = 0, running = false, dragging = false, lastX = 0, vel = 0.006;
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  const frame = (t: number) => {
    if (!dragging) obj.rotation.y += vel;
    obj.position.y = Math.sin(t / 900) * 0.06;
    beam.position.y = -1.4 + ((t / 2400) % 1) * 2.8;
    (beam.material as THREE.MeshBasicMaterial).opacity = 0.18 * (1 - ((t / 2400) % 1));
    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  };
  const start = () => { if (!running && opts.animate) { running = true; raf = requestAnimationFrame(frame); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => { if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; obj.rotation.y += dx * 0.01; if (!running) renderer.render(scene, camera); };
  const up = () => { dragging = false; };
  const key = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") obj.rotation.y -= 0.2;
    else if (e.key === "ArrowRight") obj.rotation.y += 0.2;
    else return;
    e.preventDefault();
    if (!running) renderer.render(scene, camera);
  };
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("keydown", key);
  const ro = new ResizeObserver(() => { resize(); if (!running) renderer.render(scene, camera); });
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
  io.observe(canvas);
  resize();
  obj.rotation.y = 0.6;
  renderer.render(scene, camera);

  return () => {
    stop(); ro.disconnect(); io.disconnect();
    canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerup", up); canvas.removeEventListener("keydown", key);
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      const mt = m.material as THREE.Material | undefined;
      mt?.dispose?.();
    });
    renderer.dispose();
  };
}

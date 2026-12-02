// The time corridor: rings, particles, light streaks and fragments of history rushing past,
// years 2026 → 2046, colour shifting from bronze-amber to the cyan-white of 2046, then an iris door.
import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useVisit } from "../museum/state";
import { CORRIDOR_YEARS, corridorFx, phase } from "../museum/motion";
import { TextPlane } from "./common";

const L = 200; // travel length
const amber = new THREE.Color(0xffa94d), cyan = new THREE.Color(0x7fe9ff), white = new THREE.Color(0xf2fbff);

export default function CorridorScene() {
  const { lowQuality, settings } = useVisit();
  const { camera, scene } = useThree();
  const world = useRef<THREE.Group>(null);
  const ringMat = useMemo(() => new THREE.MeshBasicMaterial({ color: amber.clone(), toneMapped: false, transparent: true, opacity: 0.9 }), []);
  const ringMat2 = useMemo(() => new THREE.MeshBasicMaterial({ color: amber.clone(), toneMapped: false, transparent: true, opacity: 0.35 }), []);
  const fragMat = useMemo(() => new THREE.MeshStandardMaterial({ color: 0x9a7448, metalness: 0.9, roughness: 0.35, emissive: 0x2a1a08 }), []);
  const ptsMat = useMemo(() => new THREE.PointsMaterial({ size: 0.06, color: amber.clone(), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), []);
  const lineMat = useMemo(() => new THREE.LineBasicMaterial({ color: amber.clone(), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, toneMapped: false }), []);
  const fog = useRef<THREE.Fog>(null);
  const bg = useMemo(() => new THREE.Color(), []);
  const iris = useRef<THREE.Group>(null);
  const flash = useRef<THREE.MeshBasicMaterial>(null);
  const fragments = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);

  const n = lowQuality ? 500 : 1600;
  const points = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 1.2 + Math.random() * 4, t = Math.random() * Math.PI * 2;
      a[i * 3] = Math.cos(t) * r; a[i * 3 + 1] = Math.sin(t) * r; a[i * 3 + 2] = -Math.random() * (L + 20);
    }
    g.setAttribute("position", new THREE.BufferAttribute(a, 3));
    return g;
  }, [n]);
  const streaks = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const m = lowQuality ? 60 : 180;
    const a = new Float32Array(m * 6);
    for (let i = 0; i < m; i++) {
      const r = 2 + Math.random() * 3, t = Math.random() * Math.PI * 2, z = -Math.random() * L, len = 1.5 + Math.random() * 4;
      a.set([Math.cos(t) * r, Math.sin(t) * r, z, Math.cos(t) * r, Math.sin(t) * r, z - len], i * 6);
    }
    g.setAttribute("position", new THREE.BufferAttribute(a, 3));
    return g;
  }, [lowQuality]);
  const frags = useMemo(() => Array.from({ length: lowQuality ? 14 : 34 }, (_, i) => ({
    geo: i % 3 === 0 ? new THREE.BoxGeometry(0.35, 0.22, 0.05) : i % 3 === 1 ? new THREE.TetrahedronGeometry(0.2) : new THREE.OctahedronGeometry(0.16),
    pos: [Math.cos(i * 2.4) * (2 + (i % 4) * 0.6), Math.sin(i * 2.4) * (1.6 + (i % 3) * 0.5), -6 - (i / 34) * (L - 30)] as [number, number, number],
  })), [lowQuality]);

  useFrame((_, dt) => {
    const p = corridorFx.p;
    camera.position.set(0, 0, 0);
    if (world.current) world.current.position.z = p * L;
    const c1 = phase(p, 0.15, 0.75), c2 = phase(p, 0.8, 1);
    const col = amber.clone().lerp(cyan, c1).lerp(white, c2);
    ringMat.color.copy(col); ringMat2.color.copy(col); ptsMat.color.copy(col); lineMat.color.copy(col);
    lineMat.opacity = settings.reduceMotion ? 0.15 : 0.25 + 0.4 * Math.sin(Math.PI * Math.min(1, p * 1.2));
    fragMat.color.set(0x9a7448).lerp(white, c1); fragMat.emissive.set(0x2a1a08).lerp(new THREE.Color(0x0a3040), c1);
    bg.set(0x120a05).lerp(new THREE.Color(0x041824), c1).lerp(new THREE.Color(0xdff6ff), c2);
    if (fog.current) fog.current.color.copy(bg);
    if (!settings.reduceMotion) {
      rings.current?.children.forEach((r, i) => { r.rotation.z += dt * (i % 2 ? 0.25 : -0.18); });
      fragments.current?.children.forEach((f, i) => { f.rotation.x += dt * (0.4 + (i % 5) * 0.1); f.rotation.y += dt * 0.3; });
    }
    const open = phase(p, 0.86, 0.97);
    iris.current?.children.forEach((b) => {
      const a = b.userData.a as number;
      b.position.set(Math.cos(a) * open * 3.8, Math.sin(a) * open * 3.8, 0);
      b.rotation.z = a + open * 0.6;
    });
    if (!(scene.background instanceof THREE.Color)) scene.background = new THREE.Color();
    (scene.background as THREE.Color).copy(bg);
    if (flash.current) flash.current.opacity = phase(p, 0.9, 1);
  });

  return (
    <>
      <fog ref={fog} attach="fog" args={[0x120a05, 8, 70]} />
      <ambientLight intensity={0.8} />
      <pointLight position={[0, 0, -4]} intensity={20} distance={20} color={0xffffff} />
      <group ref={world}>
        <group ref={rings}>
          {Array.from({ length: Math.floor(L / 6) }, (_, i) => (
            <group key={i} position={[0, 0, -6 - i * 6]}>
              <mesh material={i % 4 === 0 ? ringMat : ringMat2}><torusGeometry args={[5.2, i % 4 === 0 ? 0.05 : 0.02, 8, 96]} /></mesh>
              {i % 4 === 0 && Array.from({ length: 12 }, (_, k) => (
                <mesh key={k} position={[Math.cos((k / 12) * Math.PI * 2) * 5.2, Math.sin((k / 12) * Math.PI * 2) * 5.2, 0]} rotation={[0, 0, (k / 12) * Math.PI * 2]} material={ringMat}><boxGeometry args={[0.35, 0.08, 0.3]} /></mesh>
              ))}
            </group>
          ))}
        </group>
        <points geometry={points} material={ptsMat} />
        <lineSegments geometry={streaks} material={lineMat} />
        <group ref={fragments}>
          {frags.map((f, i) => <mesh key={i} geometry={f.geo} material={fragMat} position={f.pos} />)}
        </group>
        {CORRIDOR_YEARS.map((y, k) => (
          <TextPlane
            key={y} size={[4.4, 1.4]} position={[0, 0.4, -12 - (k / (CORRIDOR_YEARS.length - 1)) * (L - 40)]} emissive transparent
            opts={{ width: 1024, height: 320, align: "center", valign: "middle", padding: 10, lines: [{ text: String(y), size: 230, weight: 700, color: k < 2 ? "#ffcf8a" : k < 4 ? "#9ff0ff" : "#ffffff", font: "serif" }] }}
          />
        ))}
        {/* Second door: an iris that opens on 2046. */}
        <group position={[0, 0, -L + 4]}>
          <mesh><torusGeometry args={[3.4, 0.35, 16, 96]} /><meshStandardMaterial color={0xe9eef2} metalness={0.9} roughness={0.2} /></mesh>
          <group ref={iris}>
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return (
                <group key={i} rotation={[0, 0, a]} userData={{ a }}>
                  <mesh position={[1.6, 0.8, 0.05 * (i % 2)]}><boxGeometry args={[3.4, 1.7, 0.05]} /><meshStandardMaterial color={0xdfe6ec} metalness={0.8} roughness={0.25} /></mesh>
                </group>
              );
            })}
          </group>
          <mesh position={[0, 0, -1]}><circleGeometry args={[3.3, 64]} /><meshBasicMaterial ref={flash} color={0xffffff} transparent opacity={0} toneMapped={false} /></mesh>
        </group>
      </group>
    </>
  );
}

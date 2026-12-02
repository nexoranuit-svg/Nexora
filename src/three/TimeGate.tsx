// The monumental Time Gate: heavy bronze frame, riveted leaves on hinges, gears, lock bars,
// 2026 / 2046 engravings and frame lighting. Driven by gateFx.p (0 → 1).
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useI18n } from "../i18n";
import { useVisit } from "../museum/state";
import { GATE_Z } from "../museum/layout";
import { gateFx, phase } from "../museum/motion";
import { TextPlane } from "./common";

const W = 6, H = 8, LEAF = W / 2;
const bronze = new THREE.MeshStandardMaterial({ color: 0x5a4330, metalness: 1, roughness: 0.38 });
const steel = new THREE.MeshStandardMaterial({ color: 0x3b3f45, metalness: 0.95, roughness: 0.32 });
const brass = new THREE.MeshStandardMaterial({ color: 0xc19a5b, metalness: 1, roughness: 0.25 });
const amber = new THREE.Color(0xffa94d), cyan = new THREE.Color(0x5fe0ff);

function Gear({ r, teeth, pos, depth = 0.18, speed = 1, gear }: { r: number; teeth: number; pos: [number, number, number]; depth?: number; speed?: number; gear: React.MutableRefObject<THREE.Group[]> }) {
  return (
    <group position={pos} ref={(g) => { if (g && !gear.current.includes(g)) { g.userData.speed = speed; gear.current.push(g); } }}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={brass} castShadow><cylinderGeometry args={[r, r, depth, 40]} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={steel}><cylinderGeometry args={[r * 0.3, r * 0.3, depth * 1.4, 20]} /></mesh>
      {Array.from({ length: teeth }, (_, i) => {
        const a = (i / teeth) * Math.PI * 2;
        return <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r, 0]} rotation={[0, 0, a]} material={brass}><boxGeometry args={[r * 0.22, r * 0.16, depth]} /></mesh>;
      })}
      {[0, 1, 2, 3].map((i) => <mesh key={`s${i}`} rotation={[0, 0, (i / 4) * Math.PI]} material={brass}><boxGeometry args={[r * 1.7, r * 0.08, depth * 0.6]} /></mesh>)}
    </group>
  );
}

function Leaf({ side, label }: { side: -1 | 1; label: string }) {
  const { dir } = useI18n();
  // Leaf geometry extends from the hinge (local x = 0) toward the centre of the opening.
  const sx = -side; // left leaf (side -1) extends to +x
  const rivets = useMemo(() => {
    const out: [number, number][] = [];
    for (let i = 0; i < 9; i++) for (const x of [0.15, LEAF - 0.15]) out.push([x, 0.3 + i * 0.92]);
    return out;
  }, []);
  return (
    <>
      <mesh position={[(sx * LEAF) / 2, H / 2, 0]} material={steel} castShadow receiveShadow><boxGeometry args={[LEAF, H, 0.32]} /></mesh>
      {[1.4, 4, 6.6].map((y) => <mesh key={y} position={[(sx * LEAF) / 2, y, 0.2]} material={bronze}><boxGeometry args={[LEAF - 0.5, 1.9, 0.1]} /></mesh>)}
      {rivets.map(([x, y], i) => <mesh key={i} position={[sx * x, y, 0.19]} material={brass}><sphereGeometry args={[0.05, 10, 8]} /></mesh>)}
      <TextPlane
        size={[1.8, 0.9]} position={[(sx * LEAF) / 2, 5.3, 0.26]}
        opts={{ width: 512, height: 256, dir, align: "center", valign: "middle", padding: 10, bg: "#2b2016", border: "#c19a5b", lines: [{ text: label, size: 150, weight: 700, color: "#e7c98f", font: "serif" }] }}
      />
    </>
  );
}

export function TimeGate() {
  const { t } = useI18n();
  const { gateOpened, settings } = useVisit();
  const left = useRef<THREE.Group>(null), right = useRef<THREE.Group>(null);
  const gears = useRef<THREE.Group[]>([]);
  const bars = useRef<THREE.Group>(null);
  const strips = useRef<THREE.MeshBasicMaterial>(null);
  const glow = useRef<THREE.MeshBasicMaterial>(null);
  const light = useRef<THREE.PointLight>(null);
  const rings = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    const p = gateFx.running ? gateFx.p : gateOpened ? 1 : 0;
    const locks = phase(p, 0.08, 0.3), doors = phase(p, 0.3, 0.85), lightUp = phase(p, 0.45, 1);
    if (left.current) left.current.rotation.y = doors * 1.42;
    if (right.current) right.current.rotation.y = -doors * 1.42;
    if (bars.current) bars.current.children.forEach((b, i) => { b.position.x = (i % 2 ? 1 : -1) * (0.8 + locks * 1.3); });
    const turning = gateFx.running && p < 0.9 ? 1 : 0;
    const idle = settings.reduceMotion ? 0 : 0.05;
    for (const g of gears.current) g.rotation.z += dt * (g.userData.speed as number) * (turning * 1.6 + idle);
    if (strips.current) {
      strips.current.color.copy(amber).lerp(cyan, phase(p, 0.2, 0.9));
      strips.current.opacity = 0.55 + 0.45 * Math.max(phase(p, 0, 0.15), 0.4 + 0.2 * Math.sin(performance.now() / 700));
    }
    if (glow.current) glow.current.opacity = lightUp;
    if (light.current) light.current.intensity = lightUp * 60;
    if (rings.current) {
      rings.current.visible = doors > 0.02;
      if (!settings.reduceMotion) rings.current.children.forEach((r, i) => { r.rotation.z += dt * (i % 2 ? 0.4 : -0.3); });
    }
  });

  return (
    <group position={[0, 0, GATE_Z]}>
      {/* Surrounding wall and the heavy frame. */}
      <mesh position={[-8, H / 2 + 1, 0.1]} receiveShadow><boxGeometry args={[10, H + 2, 0.6]} /><meshStandardMaterial color={0x2a2220} roughness={0.8} /></mesh>
      <mesh position={[8, H / 2 + 1, 0.1]} receiveShadow><boxGeometry args={[10, H + 2, 0.6]} /><meshStandardMaterial color={0x2a2220} roughness={0.8} /></mesh>
      <mesh position={[0, H + 1.5, 0.1]}><boxGeometry args={[6.2, 3, 0.6]} /><meshStandardMaterial color={0x2a2220} roughness={0.8} /></mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * (W / 2 + 0.6), H / 2, 0.5]} material={bronze} castShadow><boxGeometry args={[1.2, H + 0.4, 0.9]} /></mesh>
          {/* Hinges */}
          {[1.2, 4, 6.8].map((y) => <mesh key={y} position={[s * (W / 2 + 0.05), y, 0.35]} material={brass}><cylinderGeometry args={[0.14, 0.14, 0.9, 16]} /></mesh>)}
          <mesh position={[s * (W / 2 + 0.05), H / 2, 0.96]}><boxGeometry args={[0.08, H, 0.04]} /><meshBasicMaterial ref={s === -1 ? strips : undefined} color={amber} transparent toneMapped={false} /></mesh>
        </group>
      ))}
      <mesh position={[0, H + 0.75, 0.5]} material={bronze} castShadow><boxGeometry args={[W + 2.4, 1.5, 0.9]} /></mesh>
      <mesh position={[0, H + 0.05, 0.96]}><boxGeometry args={[W + 1.2, 0.08, 0.04]} /><meshBasicMaterial color={0xffc06b} toneMapped={false} /></mesh>
      <TextPlane
        size={[4.4, 0.9]} position={[0, H + 0.78, 0.96]}
        opts={{ width: 1600, height: 330, align: "center", valign: "middle", padding: 10, bg: "#3a2a1c", lines: [{ text: "2026  ⟷  2046", size: 170, weight: 700, color: "#f1d39b", font: "serif" }] }}
      />
      <TextPlane
        size={[6, 0.6]} position={[0, H + 2.4, 0.42]}
        opts={{ width: 2000, height: 200, align: "center", valign: "middle", padding: 10, lines: [{ text: t("gateTitle"), size: 110, weight: 600, color: "#e9cf9c", font: "serif" }] }}
      />
      {/* Gear train on the lintel and the frame. */}
      <Gear gear={gears} r={0.75} teeth={16} pos={[0, H + 0.8, 1.1]} speed={1} />
      <Gear gear={gears} r={0.45} teeth={10} pos={[-1.3, H + 0.7, 1.08]} speed={-1.7} />
      <Gear gear={gears} r={0.45} teeth={10} pos={[1.3, H + 0.7, 1.08]} speed={-1.7} />
      <Gear gear={gears} r={0.55} teeth={12} pos={[-(W / 2 + 0.6), 2, 1.0]} speed={1.3} />
      <Gear gear={gears} r={0.55} teeth={12} pos={[W / 2 + 0.6, 2, 1.0]} speed={-1.3} />

      {/* The two leaves, hinged at the frame. */}
      <group ref={left} position={[-W / 2, 0, 0.3]}><Leaf side={-1} label="2026" /></group>
      <group ref={right} position={[W / 2, 0, 0.3]}><Leaf side={1} label="2046" /></group>

      {/* Lock bars across the seam (they retract before the doors move). */}
      <group ref={bars} position={[0, 0, 0.62]}>
        {[2, 4, 6].flatMap((y) => [-1, 1].map((s) => (
          <mesh key={`${y}${s}`} position={[s * 0.8, y, 0]} material={steel} castShadow><boxGeometry args={[1.6, 0.22, 0.16]} /></mesh>
        )))}
      </group>

      {/* What lies beyond: light and the first rings of the corridor. */}
      <mesh position={[0, H / 2, -7]}><planeGeometry args={[W + 2, H + 2]} /><meshBasicMaterial ref={glow} color={0xdff8ff} transparent opacity={0} toneMapped={false} /></mesh>
      <pointLight ref={light} position={[0, 4, -2]} color={0xbfeeff} intensity={0} distance={30} />
      <group ref={rings} position={[0, H / 2, -3.5]} visible={false}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[0, 0, -i * 1.1]}><torusGeometry args={[2.6 - i * 0.15, 0.04, 8, 64]} /><meshBasicMaterial color={i % 2 ? 0x5fe0ff : 0xffc06b} toneMapped={false} /></mesh>
        ))}
      </group>
    </group>
  );
}

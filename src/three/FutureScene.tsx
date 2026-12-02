// The museum of 2046: white stone, silver, glass ribs, natural light, a living garden atrium
// and seven pavilions (six galleries + the final room) with holographic displays.
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useI18n } from "../i18n";
import { useVisit } from "../museum/state";
import { useIdeas } from "../museum/ideas";
import { FUTURE } from "../museum/future";
import { RING_R, SLOTS, placeFuture, slotAngle } from "../museum/layout";
import { Exhibit } from "./Exhibit";
import { Env, TextPlane } from "./common";
import { marbleTexture } from "./textures";

const glassRib = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transmission: 0.9, transparent: true, opacity: 0.35, metalness: 0.1 });
const silver = new THREE.MeshStandardMaterial({ color: 0xe6ebf0, metalness: 1, roughness: 0.2 });
const stone = new THREE.MeshStandardMaterial({ color: 0xf3f1ec, roughness: 0.55 });
const leaf = new THREE.MeshStandardMaterial({ color: 0x5f9e5a, roughness: 0.8, flatShading: true });
const leaf2 = new THREE.MeshStandardMaterial({ color: 0x7fb86a, roughness: 0.8, flatShading: true });
const bark = new THREE.MeshStandardMaterial({ color: 0x8a6e55, roughness: 0.9 });
const holoMat = new THREE.MeshBasicMaterial({ color: 0x6fe3ff, transparent: true, opacity: 0.5, toneMapped: false });

function Tree({ x, z, s = 1, alt = false }: { x: number; z: number; s?: number; alt?: boolean }) {
  return (
    <group position={[x, 0, z]} scale={s}>
      <mesh position={[0, 1.1, 0]} material={bark} castShadow><cylinderGeometry args={[0.1, 0.18, 2.2, 8]} /></mesh>
      <mesh position={[0, 2.6, 0]} material={alt ? leaf2 : leaf} castShadow><icosahedronGeometry args={[1.1, 1]} /></mesh>
      <mesh position={[0.6, 2.2, 0.2]} material={leaf} castShadow><icosahedronGeometry args={[0.7, 1]} /></mesh>
      <mesh position={[-0.5, 2.3, -0.3]} material={leaf2} castShadow><icosahedronGeometry args={[0.75, 1]} /></mesh>
    </group>
  );
}

function Pavilion({ i, title, sub, near, children }: { i: number; title: string; sub: string; near: boolean; children?: React.ReactNode }) {
  const { dir } = useI18n();
  const a = slotAngle(i);
  const R = RING_R + 6;
  return (
    <group>
      {/* Curved white wall behind the gallery */}
      <mesh position={[0, 3, 0]} material={stone} receiveShadow castShadow>
        <cylinderGeometry args={[R, R, 6, 48, 1, true, a - 0.36, 0.72]} />
      </mesh>
      <mesh position={[0, 6.05, 0]} material={silver}><cylinderGeometry args={[R + 0.05, R + 0.05, 0.12, 48, 1, true, a - 0.36, 0.72]} /></mesh>
      {/* Raised floor of the gallery */}
      <mesh position={[Math.sin(a) * (RING_R + 2.6), 0.04, Math.cos(a) * (RING_R + 2.6)]} rotation={[-Math.PI / 2, 0, -a]} receiveShadow>
        <circleGeometry args={[6.2, 48]} /><meshStandardMaterial color={0xfbfaf7} roughness={0.3} />
      </mesh>
      {/* Holographic title floating above the gallery */}
      <group position={[Math.sin(a) * (R - 0.4), 4.6, Math.cos(a) * (R - 0.4)]} rotation={[0, a + Math.PI, 0]}>
        <TextPlane
          size={[6, 1.5]} emissive transparent
          opts={{ width: 2048, height: 512, dir, align: "center", valign: "middle", padding: 30, lines: [
            { text: sub, size: 80, weight: 600, color: "#7fe9ff", gap: 16 },
            { text: title, size: 150, weight: 700, color: "#e9fbff" },
          ] }}
        />
        <mesh position={[0, -0.85, 0]} material={holoMat}><boxGeometry args={[5.6, 0.02, 0.02]} /></mesh>
      </group>
      {/* Planters */}
      {[-1, 1].map((s) => {
        const b = a + s * 0.3, r = RING_R + 4.5;
        return (
          <group key={s} position={[Math.sin(b) * r, 0, Math.cos(b) * r]}>
            <mesh position={[0, 0.3, 0]} material={stone}><cylinderGeometry args={[0.7, 0.6, 0.6, 24]} /></mesh>
            <mesh position={[0, 0.9, 0]} material={leaf2} castShadow><icosahedronGeometry args={[0.6, 1]} /></mesh>
          </group>
        );
      })}
      {near && children}
    </group>
  );
}

function IdeaWall() {
  const { t, dir } = useI18n();
  const { wall } = useIdeas();
  const a = slotAngle(FUTURE.length);
  const R = RING_R + 5.6;
  const cards = wall.slice(0, 12);
  return (
    <group position={[Math.sin(a) * R, 0, Math.cos(a) * R]} rotation={[0, a + Math.PI, 0]}>
      <mesh position={[0, 3, -0.15]} material={stone}><boxGeometry args={[10, 6, 0.2]} /></mesh>
      <TextPlane
        size={[9, 1]} position={[0, 5.2, 0]}
        opts={{ width: 2400, height: 260, dir, align: "center", valign: "middle", padding: 10, bg: "#f7f6f2", lines: [{ text: t("finalTitle"), size: 120, weight: 700, color: "#0b2a3a", font: "serif" }] }}
      />
      {cards.length === 0 && (
        <TextPlane size={[6, 1]} position={[0, 2.8, 0]} opts={{ width: 1600, height: 260, dir, align: "center", valign: "middle", padding: 20, bg: "#ffffff", lines: [{ text: t("wallEmpty"), size: 60, color: "#34586a" }] }} />
      )}
      {cards.map((c, k) => {
        const col = k % 4, row = Math.floor(k / 4);
        return (
          <TextPlane
            key={c.id + k} size={[2.1, 1.15]} position={[-3.45 + col * 2.3, 3.9 - row * 1.3, 0.01]} rotation={[0, 0, ((k * 37) % 7 - 3) * 0.008]}
            opts={{ width: 760, height: 416, dir, padding: 34, bg: c.mine ? "#e6fbff" : "#fffdf5", border: c.mine ? "#46d7ff" : "#d8cfb8", lines: [
              { text: c.title, size: 54, weight: 700, color: "#0b2a3a", gap: 12 },
              { text: c.mine ? t("pendingTag") : c.author_name || t("anonymous"), size: 34, color: "#5a7684" },
            ] }}
          />
        );
      })}
    </group>
  );
}

export default function FutureScene() {
  const { tl, t } = useI18n();
  const { stop, lowQuality } = useVisit();
  const ground = useMemo(() => {
    const tx = marbleTexture("#f4f2ee", "rgba(160,170,180,", 6, 41).clone();
    tx.repeat.set(6, 6);
    tx.needsUpdate = true;
    return tx;
  }, []);
  const water = useRef<THREE.MeshPhysicalMaterial>(null);
  const current = stop.kind === "welcome" ? -1 : stop.kind === "final" ? FUTURE.length : (stop.index ?? 0) - 1;
  useFrame(() => { if (water.current) water.current.clearcoatRoughness = 0.05 + Math.sin(performance.now() / 1500) * 0.03; });

  // Trees ring the pond, leaving the arrival axis (angle π) open as a view corridor.
  const trees = useMemo(() => Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 + 0.31, r = 7.6 + (i % 3) * 0.6;
    return { a, x: Math.sin(a) * r, z: Math.cos(a) * r, s: 0.8 + (i % 4) * 0.12, alt: i % 2 === 0 };
  }).filter((t) => Math.abs(t.a - Math.PI) > 0.55).map(({ a: _a, ...t }) => t), []);

  return (
    <>
      <color attach="background" args={[0xdcecf5]} />
      <fog attach="fog" args={[0xdcecf5, 30, 90]} />
      <Env intensity={0.9} />
      <hemisphereLight args={[0xeaf6ff, 0xd9d2c4, lowQuality ? 1.6 : 1.1]} />
      <ambientLight intensity={lowQuality ? 0.7 : 0.35} />
      <directionalLight
        position={[18, 30, 10]} intensity={2.4} color={0xfff7ea} castShadow={!lowQuality}
        shadow-mapSize={[2048, 2048]} shadow-camera-left={-32} shadow-camera-right={32} shadow-camera-top={32} shadow-camera-bottom={-32} shadow-bias={-0.0004}
      />
      {/* Ground, pond and garden */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[42, 96]} /><meshStandardMaterial map={ground} roughness={0.3} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow><ringGeometry args={[5.6, 9.6, 64]} /><meshStandardMaterial color={0x8fbf7a} roughness={0.95} /></mesh>
      <mesh position={[0, 0.12, 0]} material={stone}><cylinderGeometry args={[5.6, 5.7, 0.24, 64, 1, true]} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]}>
        <circleGeometry args={[5.5, 64]} />
        <meshPhysicalMaterial ref={water} color={0x6fb7c9} roughness={0.05} metalness={0.1} clearcoat={1} clearcoatRoughness={0.05} />
      </mesh>
      {trees.map((tr, i) => <Tree key={i} {...tr} />)}
      {/* Central holographic sculpture: the year */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.6, 0]} material={silver}><cylinderGeometry args={[0.5, 0.7, 1.2, 32]} /></mesh>
        <TextPlane size={[4, 1.2]} position={[0, 2.6, 0]} emissive transparent opts={{ width: 1024, height: 300, align: "center", valign: "middle", padding: 4, lines: [{ text: "2046", size: 240, weight: 700, color: "#bff6ff", font: "serif" }] }} />
        <TextPlane size={[4, 1.2]} position={[0, 2.6, 0]} rotation={[0, Math.PI, 0]} emissive transparent opts={{ width: 1024, height: 300, align: "center", valign: "middle", padding: 4, lines: [{ text: "2046", size: 240, weight: 700, color: "#bff6ff", font: "serif" }] }} />
      </group>
      {/* Glass ribs of the atrium */}
      {Array.from({ length: 8 }, (_, i) => (
        <mesh key={i} position={[0, 0, 0]} rotation={[0, (i / 8) * Math.PI, 0]} material={glassRib}><torusGeometry args={[15, 0.12, 8, 64, Math.PI]} /></mesh>
      ))}
      <mesh position={[0, 15, 0]} rotation={[Math.PI / 2, 0, 0]} material={silver}><torusGeometry args={[2.2, 0.15, 12, 48]} /></mesh>

      {FUTURE.map((g, i) => (
        <Pavilion key={g.id} i={i} title={tl(g.name)} sub={t("galleryN", { n: i + 1 })} near={current < 0 || Math.abs(i - current) <= 1 || (i === 0 && current === FUTURE.length - 1)}>
          {placeFuture(i).map((p) => (
            <Exhibit
              key={p.item.id} stopId={`fx-${p.item.id}`} model={p.item.model} modelKey={`f-${p.item.id}`} style="future" size="pedestal"
              pos={p.pos} rotY={p.rotY} title={tl(p.item.title)} lines={[`${t("futureBadge")} · ${p.item.year}`]} label={tl(p.item.title)}
            />
          ))}
        </Pavilion>
      ))}
      <Pavilion i={SLOTS - 1} title={t("finalTitle")} sub={t("zoneFinal")} near>
        <IdeaWall />
      </Pavilion>
    </>
  );
}

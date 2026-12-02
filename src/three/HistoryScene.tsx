// The historical museum (2006–2026): marble, wood, brushed metal, coffered ceilings, warm light.
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useI18n } from "../i18n";
import { useVisit } from "../museum/state";
import { HISTORY } from "../museum/history";
import { GATE_Z, HALL_H, HALL_LEN, HALL_W, hallZ0, placeHistory } from "../museum/layout";
import { gateFx, phase } from "../museum/motion";
import { Exhibit } from "./Exhibit";
import { TimeGate } from "./TimeGate";
import { Env, TextPlane } from "./common";
import { marbleTexture, woodTexture } from "./textures";

const HALL_TINT = [0x2f3b4d, 0x3c4a3f, 0x232a44, 0x5a3b2c, 0x4a2430];
const FRONT = 16; // entrance hall extends to z = +16
const BACK = GATE_Z - 4;
const LEN = FRONT - BACK;

function Column({ x, z, h = HALL_H, mat }: { x: number; z: number; h?: number; mat: THREE.Material }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.25, 0]} material={mat} castShadow receiveShadow><boxGeometry args={[1.1, 0.5, 1.1]} /></mesh>
      <mesh position={[0, h / 2, 0]} material={mat} castShadow receiveShadow><cylinderGeometry args={[0.38, 0.42, h - 1, 24]} /></mesh>
      <mesh position={[0, h - 0.35, 0]} material={mat} castShadow><boxGeometry args={[1.05, 0.5, 1.05]} /></mesh>
    </group>
  );
}

function Hall({ i, near }: { i: number; near: boolean }) {
  const { tl, t, dir } = useI18n();
  const hall = HISTORY[i];
  const z0 = hallZ0(i);
  const zc = z0 - HALL_LEN / 2;
  const wall = useMemo(() => new THREE.MeshStandardMaterial({ color: HALL_TINT[i % HALL_TINT.length], roughness: 0.85 }), [i]);
  const marble = useMemo(() => new THREE.MeshStandardMaterial({ map: marbleTexture("#efe9df", "rgba(110,95,80,", 0, 21 + i), roughness: 0.25 }), [i]);
  const wood = useMemo(() => { const tx = woodTexture(9).clone(); tx.repeat.set(8, 1); tx.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5 }); }, []);
  const gold = useMemo(() => new THREE.MeshStandardMaterial({ color: 0xb8925a, metalness: 1, roughness: 0.3 }), []);
  const placed = useMemo(() => placeHistory(i), [i]);

  return (
    <group>
      {/* Walls, wainscot, cornice */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * HALL_W / 2, HALL_H / 2, zc]} rotation={[0, -s * Math.PI / 2, 0]} material={wall} receiveShadow><planeGeometry args={[HALL_LEN, HALL_H]} /></mesh>
          <mesh position={[s * (HALL_W / 2 - 0.05), 0.6, zc]} material={wood} receiveShadow><boxGeometry args={[0.1, 1.2, HALL_LEN]} /></mesh>
          <mesh position={[s * (HALL_W / 2 - 0.08), 1.22, zc]} material={gold}><boxGeometry args={[0.06, 0.05, HALL_LEN]} /></mesh>
          <mesh position={[s * (HALL_W / 2 - 0.15), HALL_H - 0.3, zc]} material={marble}><boxGeometry args={[0.3, 0.6, HALL_LEN]} /></mesh>
          {[0.25, 0.5, 0.75].map((f) => <mesh key={f} position={[s * (HALL_W / 2 - 0.2), HALL_H / 2, z0 - HALL_LEN * f]} material={marble} castShadow receiveShadow><boxGeometry args={[0.4, HALL_H, 0.7]} /></mesh>)}
        </group>
      ))}
      {/* Coffered ceiling with skylights */}
      <mesh position={[0, HALL_H, zc]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[HALL_W, HALL_LEN]} /><meshStandardMaterial color={0xe8e1d4} roughness={0.9} /></mesh>
      {Array.from({ length: 7 }, (_, k) => (
        <mesh key={`b${k}`} position={[0, HALL_H - 0.2, z0 - (k + 0.5) * (HALL_LEN / 7)]} material={marble}><boxGeometry args={[HALL_W, 0.4, 0.3]} /></mesh>
      ))}
      {[-3, 3].map((x) => <mesh key={x} position={[x, HALL_H - 0.2, zc]} material={marble}><boxGeometry args={[0.3, 0.4, HALL_LEN]} /></mesh>)}
      {Array.from({ length: 6 }, (_, k) => (
        <mesh key={`l${k}`} position={[0, HALL_H - 0.02, z0 - (k + 1) * (HALL_LEN / 7)]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[5.4, 3.4]} /><meshBasicMaterial color={0xfff1d6} toneMapped={false} />
        </mesh>
      ))}
      {/* Entrance arch with the hall's name */}
      {[-1, 1].map((s) => <mesh key={`p${s}`} position={[s * 5.6, HALL_H / 2, z0]} material={marble} castShadow receiveShadow><boxGeometry args={[2.8, HALL_H, 1.2]} /></mesh>)}
      <mesh position={[0, HALL_H - 1, z0]} material={marble} castShadow><boxGeometry args={[8.4, 2, 1.2]} /></mesh>
      <mesh position={[0, HALL_H - 2.05, z0 + 0.61]} material={gold}><boxGeometry args={[8.4, 0.08, 0.04]} /></mesh>
      <TextPlane
        size={[7.4, 1.4]} position={[0, HALL_H - 1, z0 + 0.62]}
        opts={{ width: 2048, height: 388, dir, align: "center", valign: "middle", padding: 20, bg: "#231c17", lines: [
          { text: t("hallN", { n: i + 1 }).toUpperCase(), size: 64, weight: 600, color: "#c9a56a", gap: 18 },
          { text: tl(hall.name), size: 128, weight: 700, color: "#f3e2bf", font: "serif" },
        ] }}
      />
      {/* Bench */}
      <mesh position={[0, 0.45, zc - 2]} material={wood} castShadow receiveShadow><boxGeometry args={[0.8, 0.12, 3]} /></mesh>
      {[-1.2, 1.2].map((dz) => <mesh key={dz} position={[0, 0.2, zc - 2 + dz]} material={gold}><boxGeometry args={[0.7, 0.4, 0.08]} /></mesh>)}
      {near && placed.map((p) => (
        <Exhibit
          key={p.item.id} stopId={`ex-${p.item.id}`} model={p.item.model} modelKey={`h-${p.item.id}`} style="past" size={p.item.size}
          pos={p.pos} rotY={p.rotY} title={tl(p.item.title)} lines={[tl(p.item.date), tl(p.item.by)]} label={tl(p.item.title)}
        />
      ))}
      {near && <pointLight position={[0, HALL_H - 1.2, zc]} intensity={22} distance={26} decay={1.6} color={0xffe3b8} />}
    </group>
  );
}

function Entrance() {
  const { t, dir } = useI18n();
  const marble = useMemo(() => new THREE.MeshStandardMaterial({ map: marbleTexture("#f1ece3", "rgba(100,90,80,", 0, 31), roughness: 0.2 }), []);
  const zc = (FRONT + hallZ0(0)) / 2;
  const len = FRONT - hallZ0(0);
  return (
    <group>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * HALL_W / 2, HALL_H / 2, zc]} rotation={[0, -s * Math.PI / 2, 0]} receiveShadow><planeGeometry args={[len, HALL_H]} /><meshStandardMaterial color={0x6e5a48} roughness={0.85} /></mesh>
      ))}
      <mesh position={[0, HALL_H / 2, FRONT]} rotation={[0, Math.PI, 0]}><planeGeometry args={[HALL_W, HALL_H]} /><meshStandardMaterial color={0x5b4a3c} roughness={0.85} /></mesh>
      <mesh position={[0, HALL_H, zc]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[HALL_W, len]} /><meshStandardMaterial color={0xeae3d6} roughness={0.9} /></mesh>
      <mesh position={[0, HALL_H - 0.03, zc]} rotation={[Math.PI / 2, 0, 0]}><circleGeometry args={[3.2, 48]} /><meshBasicMaterial color={0xfff3dc} toneMapped={false} /></mesh>
      {[10, 4, -2].map((z) => [-1, 1].map((s) => <Column key={`${z}${s}`} x={s * 4.6} z={z} mat={marble} />))}
      {/* Title stele */}
      <group position={[0, 0, -2]}>
        <mesh position={[0, 0.5, 0]} material={marble} castShadow receiveShadow><boxGeometry args={[3.6, 1, 0.9]} /></mesh>
        <TextPlane
          size={[3.4, 0.9]} position={[0, 0.5, 0.46]}
          opts={{ width: 1600, height: 424, dir, align: "center", valign: "middle", padding: 16, bg: "#2a2119", lines: [
            { text: t("brand"), size: 150, weight: 700, color: "#f1d39b", font: "serif", gap: 6 },
            { text: `${t("museumName")} · ${t("span")}`, size: 66, color: "#d8c29b" },
          ] }}
        />
      </group>
    </group>
  );
}

export default function HistoryScene() {
  const { stop, lowQuality } = useVisit();
  const floorTex = useMemo(() => {
    const tx = marbleTexture("#e6ded0", "rgba(95,85,70,", 4, 2).clone();
    tx.repeat.set(HALL_W / 4, LEN / 4);
    tx.needsUpdate = true;
    return tx;
  }, []);
  const current = stop.kind === "entrance" ? 0 : stop.kind === "gate" ? HISTORY.length - 1 : (stop.index ?? 1) - 1;
  const amb = useRef<THREE.AmbientLight>(null);
  const spot = useRef<THREE.SpotLight>(null);
  const target = useMemo(() => new THREE.Object3D(), []);
  const want = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, dt) => {
    // Museum lights dim and cool down while the gate opens.
    const g = stop.kind === "gate" ? phase(gateFx.p, 0, 0.3) : 0;
    if (amb.current) amb.current.intensity = (lowQuality ? 0.9 : 0.45) * (1 - g * 0.6);
    if (spot.current) {
      want.set(stop.look[0], 0.8, stop.look[2]);
      target.position.lerp(want, Math.min(1, dt * 3));
      spot.current.position.set(target.position.x * 0.4, HALL_H - 0.6, target.position.z + 1.2);
    }
  });

  return (
    <>
      <color attach="background" args={[0x14100d]} />
      <fog attach="fog" args={[0x14100d, 26, 70]} />
      <Env intensity={0.45} />
      <ambientLight ref={amb} intensity={0.45} color={0xfff0dc} />
      <hemisphereLight args={[0xfff3e0, 0x3a2a1f, lowQuality ? 0.9 : 0.5]} />
      <primitive object={target} />
      <spotLight ref={spot} target={target} intensity={lowQuality ? 30 : 60} angle={0.42} penumbra={0.6} distance={20} decay={1.5} color={0xffe7c2} castShadow={!lowQuality} shadow-mapSize={[1024, 1024]} shadow-bias={-0.0005} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, (FRONT + BACK) / 2]} receiveShadow>
        <planeGeometry args={[HALL_W + 14, LEN]} />
        <meshStandardMaterial map={floorTex} roughness={0.14} metalness={0.05} envMapIntensity={0.9} />
      </mesh>
      <Entrance />
      {HISTORY.map((_, i) => <Hall key={i} i={i} near={Math.abs(i - current) <= 1} />)}
      {/* Rotunda before the gate */}
      <group>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 12, HALL_H / 2 + 1, GATE_Z + 6]} rotation={[0, -s * Math.PI / 2, 0]}><planeGeometry args={[14, HALL_H + 2]} /><meshStandardMaterial color={0x2d2420} roughness={0.85} /></mesh>
        ))}
        {[-1, 1].map((s) => <mesh key={`c${s}`} position={[s * 9.5, HALL_H / 2 + 1, hallZ0(HISTORY.length) - 0.3]}><boxGeometry args={[5, HALL_H + 2, 0.6]} /><meshStandardMaterial color={0x2d2420} roughness={0.85} /></mesh>)}
        <mesh position={[0, HALL_H + 2, GATE_Z + 6]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[24, 14]} /><meshStandardMaterial color={0x1d1714} roughness={0.9} /></mesh>
      </group>
      {current >= HISTORY.length - 2 && <TimeGate />}
    </>
  );
}

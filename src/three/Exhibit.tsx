import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useI18n } from "../i18n";
import { useVisit } from "../museum/state";
import type { V3 } from "../museum/layout";
import { animateModel, buildModel, type Style } from "./models";
import { TextPlane } from "./common";
import { marbleTexture, woodTexture } from "./textures";

interface Props {
  stopId: string;
  model: string;
  modelKey: string;
  style: Style;
  size: "case" | "platform" | "pedestal";
  pos: V3;
  rotY: number;
  title: string;
  lines: string[];
  label: string;
}

const brass = new THREE.MeshStandardMaterial({ color: 0xb08d57, metalness: 1, roughness: 0.3 });
const silver = new THREE.MeshStandardMaterial({ color: 0xe9edf2, metalness: 1, roughness: 0.18 });
const ceramic = new THREE.MeshStandardMaterial({ color: 0xf7f6f3, roughness: 0.4 });
const caseGlass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, metalness: 0, transmission: 0.95, thickness: 0.05, transparent: true, opacity: 0.18, ior: 1.5, depthWrite: false });
const cone = new THREE.MeshBasicMaterial({ color: 0xffe2b0, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
const rope = new THREE.MeshStandardMaterial({ color: 0x6b1e24, roughness: 0.8 });
const holo = new THREE.MeshBasicMaterial({ color: 0x6fe3ff, transparent: true, opacity: 0.045, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });

/** One physical exhibit: plinth or platform, optional glass case, the model and its plaque. */
export function Exhibit({ stopId, model, modelKey, style, size, pos, rotY, title, lines, label }: Props) {
  const { dir } = useI18n();
  const { go, setReading, stop, settings } = useVisit();
  const [hover, setHover] = useState(false);
  const active = stop.id === stopId;
  const modelSize = size === "case" ? 0.78 : size === "platform" ? 1.9 : 1.25;
  const obj = useMemo(() => buildModel(model, style, modelSize, modelKey), [model, style, modelSize, modelKey]);
  const holder = useRef<THREE.Group>(null);
  const marble = useMemo(() => {
    const t = marbleTexture("#ece7de", "rgba(90,80,70,", 0, 11).clone();
    t.needsUpdate = true;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.18, metalness: 0.05 });
  }, []);
  const wood = useMemo(() => new THREE.MeshStandardMaterial({ map: woodTexture(5), roughness: 0.55 }), []);

  const baseY = size === "case" ? 1.02 : size === "platform" ? 0.32 : 1.0;
  useFrame((_, dt) => {
    if (settings.reduceMotion) return;
    animateModel(obj, dt);
    if (style === "future" && holder.current) holder.current.position.y = baseY + Math.sin(performance.now() / 900) * 0.03;
  });

  const plaqueZ = size === "case" ? 1.05 : size === "platform" ? 1.75 : 1.0;
  const open = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (active) setReading(true); else go(stopId);
  };

  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <group
        onClick={open}
        onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { setHover(false); document.body.style.cursor = ""; }}
        name={label}
      >
        {size === "case" && (
          <>
            <mesh position={[0, 0.48, 0]} material={wood} castShadow receiveShadow><boxGeometry args={[1.1, 0.96, 1.1]} /></mesh>
            <mesh position={[0, 0.98, 0]} material={marble} castShadow receiveShadow><boxGeometry args={[1.18, 0.06, 1.18]} /></mesh>
            <mesh position={[0, 1.6, 0]} material={caseGlass}><boxGeometry args={[1.06, 1.18, 1.06]} /></mesh>
            <mesh position={[0, 2.2, 0]} material={brass}><boxGeometry args={[1.1, 0.03, 1.1]} /></mesh>
          </>
        )}
        {size === "platform" && (
          <>
            <mesh position={[0, 0.15, 0]} material={marble} castShadow receiveShadow><cylinderGeometry args={[1.45, 1.5, 0.3, 48]} /></mesh>
            {Array.from({ length: 6 }, (_, i) => {
              const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
              return <mesh key={i} position={[Math.sin(a) * 1.75, 0.45, Math.cos(a) * 1.75]} material={brass}><cylinderGeometry args={[0.025, 0.04, 0.9, 10]} /></mesh>;
            })}
            <mesh position={[0, 0.82, 0]} rotation={[Math.PI / 2, 0, 0]} material={rope}><torusGeometry args={[1.75, 0.018, 6, 64]} /></mesh>
          </>
        )}
        {size === "pedestal" && (
          <>
            <mesh position={[0, 0.48, 0]} material={ceramic} castShadow receiveShadow><cylinderGeometry args={[0.62, 0.7, 0.96, 48]} /></mesh>
            <mesh position={[0, 0.98, 0]} material={silver}><cylinderGeometry args={[0.66, 0.66, 0.04, 48]} /></mesh>
            <mesh position={[0, 0.93, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.665, 0.012, 6, 64]} /><meshBasicMaterial color={0x6fe3ff} toneMapped={false} /></mesh>
            <mesh position={[0, 1.9, 0]} material={holo}><cylinderGeometry args={[0.55, 0.62, 1.8, 40, 1, true]} /></mesh>
          </>
        )}
        <group ref={holder} position={[0, baseY, 0]}><primitive object={obj} /></group>
        {/* Invisible hit box so the whole exhibit is easy to select, even on touch screens. */}
        <mesh position={[0, 1.2, 0]} visible={false}><boxGeometry args={[size === "platform" ? 3 : 1.4, 2.4, size === "platform" ? 3 : 1.4]} /></mesh>
      </group>

      {/* Plaque on a slanted stand facing the aisle. */}
      <group position={[0, 0, plaqueZ]}>
        <mesh position={[0, 0.45, 0]} material={style === "future" ? silver : brass}><cylinderGeometry args={[0.03, 0.05, 0.9, 10]} /></mesh>
        <group position={[0, 0.95, 0.02]} rotation={[-0.55, 0, 0]}>
          <mesh position={[0, 0, -0.012]} material={style === "future" ? silver : brass}><boxGeometry args={[0.74, 0.4, 0.02]} /></mesh>
          <TextPlane
            size={[0.7, 0.36]}
            position={[0, 0, 0.001]}
            emissive={style === "future"}
            opts={{
              width: 1024, height: 520, dir, padding: 46,
              bg: style === "future" ? "#f4f8fb" : "#2a2119",
              border: style === "future" ? "#7fdcff" : "#b08d57",
              lines: [
                { text: title, size: 58, weight: 700, color: style === "future" ? "#0b2a3a" : "#f3e3c3", font: "serif" },
                ...lines.map((t) => ({ text: t, size: 34, color: style === "future" ? "#24495a" : "#d9c7a5" })),
              ],
            }}
          />
        </group>
      </group>

      {/* Light cone from the ceiling and a highlight ring when selected / hovered. */}
      {style === "past" && (
        <mesh position={[0, 5.2, 0]} material={cone}><cylinderGeometry args={[0.12, size === "platform" ? 1.6 : 0.9, 6.4, 32, 1, true]} /></mesh>
      )}
      {(active || hover) && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[size === "platform" ? 1.9 : 0.95, size === "platform" ? 2.0 : 1.02, 64]} />
          <meshBasicMaterial color={style === "future" ? 0x46d7ff : 0xffc46b} transparent opacity={0.85} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
}

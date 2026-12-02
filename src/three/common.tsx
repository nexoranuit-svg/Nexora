import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import { useVisit } from "../museum/state";
import { GATE_Z, sceneOf, type V3 } from "../museum/layout";
import { gateFx, phase } from "../museum/motion";
import { textTexture, type TextOpts } from "./textures";

/** Image-based lighting from a procedural studio room: reflections on metal and glass. */
export function Env({ intensity = 0.6 }: { intensity?: number }) {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const rt = pm.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = rt.texture;
    scene.environmentIntensity = intensity;
    return () => { scene.environment = null; rt.dispose(); pm.dispose(); };
  }, [gl, scene, intensity]);
  return null;
}

/** A plane showing canvas-rendered text; regenerated when its content changes (e.g. language). */
export function TextPlane({ opts, size, position, rotation, emissive, transparent }: {
  opts: TextOpts; size: [number, number]; position?: V3; rotation?: V3; emissive?: boolean; transparent?: boolean;
}) {
  const key = JSON.stringify(opts);
  const tex = useMemo(() => textTexture(opts), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={size} />
      {emissive
        ? <meshBasicMaterial map={tex} transparent={transparent} toneMapped={false} blending={transparent ? THREE.AdditiveBlending : THREE.NormalBlending} depthWrite={!transparent} />
        : <meshStandardMaterial map={tex} roughness={0.35} metalness={0.2} transparent={transparent} />}
    </mesh>
  );
}

const ease = "power2.inOut";

/** Moves the camera between stops (gsap), plus drag / touch to look around. */
export function CameraRig() {
  const { camera, gl } = useThree();
  const { stop, settings } = useVisit();
  const pos = useRef(new THREE.Vector3(...stop.cam));
  const look = useRef(new THREE.Vector3(...stop.look));
  const off = useRef({ yaw: 0, pitch: 0 });
  const prevScene = useRef(sceneOf(stop.zone));
  const first = useRef(true);

  useEffect(() => {
    const sc = sceneOf(stop.zone);
    const instant = first.current || sc !== prevScene.current || settings.reduceMotion;
    first.current = false;
    prevScene.current = sc;
    const d = instant ? 0 : 2.2;
    gsap.killTweensOf([pos.current, look.current, off.current]);
    if (d === 0) {
      pos.current.set(...stop.cam); look.current.set(...stop.look); off.current.yaw = 0; off.current.pitch = 0;
    } else {
      gsap.to(pos.current, { x: stop.cam[0], y: stop.cam[1], z: stop.cam[2], duration: d, ease });
      gsap.to(look.current, { x: stop.look[0], y: stop.look[1], z: stop.look[2], duration: d * 0.9, ease });
      gsap.to(off.current, { yaw: 0, pitch: 0, duration: d * 0.6 });
    }
  }, [stop, settings.reduceMotion]);

  // Drag-to-look (mouse and touch). A short tap still reaches exhibits through onClick.
  useEffect(() => {
    const el = gl.domElement;
    let down: { x: number; y: number; yaw: number; pitch: number } | null = null;
    const onDown = (e: PointerEvent) => { down = { x: e.clientX, y: e.clientY, yaw: off.current.yaw, pitch: off.current.pitch }; };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      off.current.yaw = THREE.MathUtils.clamp(down.yaw + (e.clientX - down.x) * 0.0035, -1.1, 1.1);
      off.current.pitch = THREE.MathUtils.clamp(down.pitch + (e.clientY - down.y) * 0.0025, -0.45, 0.45);
    };
    const onUp = () => { down = null; };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.style.touchAction = "none";
    return () => { el.removeEventListener("pointerdown", onDown); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); };
  }, [gl]);

  const dir = useMemo(() => new THREE.Vector3(), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    camera.position.copy(pos.current);
    // The Time Gate's opening carries the camera through the doorway.
    if (stop.kind === "gate" && (gateFx.running || gateFx.p > 0)) {
      const k = phase(gateFx.p, 0.62, 1);
      camera.position.lerp(tmp.set(0, 2.3, GATE_Z - 3), k);
    }
    dir.copy(look.current).sub(pos.current).normalize();
    const yaw = Math.atan2(dir.x, -dir.z) - off.current.yaw;
    const pitch = Math.asin(THREE.MathUtils.clamp(dir.y, -1, 1)) - off.current.pitch;
    tmp.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
    camera.lookAt(tmp.add(camera.position));
  });
  return null;
}

/** Lowers quality automatically when the frame rate stays low (quality "auto" only). */
export function PerfWatch() {
  const { settings, lowQuality, degrade } = useVisit();
  const acc = useRef({ t: 0, n: 0, bad: 0 });
  useFrame((_, dt) => {
    if (settings.quality !== "auto" || lowQuality) return;
    const a = acc.current;
    a.t += dt; a.n++;
    if (a.t >= 2) {
      const fps = a.n / a.t;
      a.bad = fps < 30 ? a.bad + 1 : 0;
      a.t = 0; a.n = 0;
      if (a.bad >= 2) degrade();
    }
  });
  return null;
}

// The 3D layer. Only the world the visitor is in is mounted (history, corridor or 2046),
// which keeps memory and draw calls low; quality adapts to the device.
import { Suspense, lazy } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { useI18n } from "../i18n";
import { useVisit } from "../museum/state";
import { sceneOf } from "../museum/layout";
import { CameraRig, PerfWatch } from "./common";

const HistoryScene = lazy(() => import("./HistoryScene"));
const CorridorScene = lazy(() => import("./CorridorScene"));
const FutureScene = lazy(() => import("./FutureScene"));

export default function Experience() {
  const { t } = useI18n();
  const { stop, lowQuality } = useVisit();
  const sc = sceneOf(stop.zone);
  const portrait = typeof innerWidth !== "undefined" && innerWidth < innerHeight;
  return (
    <div className="stage" role="img" aria-label={t("canvasLabel")}>
      <Canvas
        key={lowQuality ? "low" : "high"}
        shadows={!lowQuality}
        dpr={lowQuality ? 1 : [1, 1.75]}
        gl={{ antialias: !lowQuality, powerPreference: "high-performance", stencil: false }}
        camera={{ fov: portrait ? 70 : 56, near: 0.1, far: 320, position: stop.cam }}
        onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.05; }}
      >
        <Suspense fallback={null}>
          {sc === "history" ? <HistoryScene /> : sc === "corridor" ? <CorridorScene /> : <FutureScene />}
        </Suspense>
        <CameraRig />
        <PerfWatch />
      </Canvas>
    </div>
  );
}


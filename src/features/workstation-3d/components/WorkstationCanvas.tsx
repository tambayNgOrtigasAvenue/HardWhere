"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { useWorkstation } from "../context/WorkstationContext";
import {
  createWorkstationMaterials,
  disposeWorkstationMaterials,
} from "../scene/materials";
import { CpuCoolerMesh } from "../scene/parts/CpuCoolerMesh";
import { EnvironmentRig } from "../scene/parts/EnvironmentRig";
import { ExpansionAndStorageMesh } from "../scene/parts/ExpansionAndStorageMesh";
import { GpuMesh } from "../scene/parts/GpuMesh";
import { MonitorAssembly } from "../scene/parts/MonitorAssembly";
import { MotherboardMesh } from "../scene/parts/MotherboardMesh";
import { PeripheralsAssembly } from "../scene/parts/PeripheralsAssembly";
import {
  PowerSupplyAndCablesMesh,
  UpsUnitMesh,
} from "../scene/parts/PowerAndUpsMesh";
import { RamModulesMesh } from "../scene/parts/RamModulesMesh";
import { TowerChassis } from "../scene/parts/TowerChassis";
import {
  createWorkstationTextures,
  disposeWorkstationTextures,
} from "../scene/textures";
import { CalloutOverlay, type CalloutOverlayHandle } from "./CalloutOverlay";
import { DEFAULT_CAMERA_POS, SceneController } from "./SceneController";

/** Interactive React Three Fiber v9 WebGL workstation stage with projected callouts. */
export function WorkstationCanvas() {
  const { theme } = useWorkstation();
  const calloutRef = useRef<CalloutOverlayHandle>(null);

  const textures = useMemo(() => createWorkstationTextures(), []);
  const materials = useMemo(
    () => createWorkstationMaterials(textures),
    [textures]
  );

  useEffect(() => {
    return () => {
      disposeWorkstationMaterials(materials);
      disposeWorkstationTextures(textures);
    };
  }, [materials, textures]);

  return (
    <section
      aria-label="3D Hardware Viewport"
      className="absolute inset-0 w-full min-h-screen z-0"
    >
      <div className="w-full h-screen cursor-grab active:cursor-grabbing">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{
            fov: 38,
            position: DEFAULT_CAMERA_POS,
            near: 0.1,
            far: 100,
          }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
          }}
        >
          <SceneController calloutRef={calloutRef} />
          <EnvironmentRig theme={theme} />

          <MonitorAssembly materials={materials} textures={textures} />
          <PeripheralsAssembly materials={materials} />

          {/* Open-Case ATX Mid-Tower Assembly */}
          <group position={[1.3, 0, -0.15]} rotation={[0, -Math.PI / 2, 0]}>
            <TowerChassis materials={materials} />
            <MotherboardMesh materials={materials} />
            <CpuCoolerMesh materials={materials} />
            <RamModulesMesh materials={materials} />
            <GpuMesh materials={materials} />
            <ExpansionAndStorageMesh materials={materials} />
            <PowerSupplyAndCablesMesh
              materials={materials}
              textures={textures}
            />
          </group>

          <UpsUnitMesh materials={materials} textures={textures} />
        </Canvas>
      </div>

      <CalloutOverlay ref={calloutRef} />
    </section>
  );
}

"use client";

import { InteractivePartGroup } from "../../components/InteractivePartGroup";
import type { WorkstationMaterials } from "../materials";
import type { WorkstationTextures } from "../textures";

interface MonitorAssemblyProps {
  materials: WorkstationMaterials;
  textures: WorkstationTextures;
}

/** 27" Telemetry Monitor with brushed aluminum stand and slim bezel. */
export function MonitorAssembly({ materials, textures }: MonitorAssemblyProps) {
  return (
    <InteractivePartGroup
      partId="monitor"
      basePosition={[-2.65, 0, -0.35]}
      explodeOffset={[-0.3, 0.2, 0]}
    >
      <mesh
        position={[0, 0.03, 0.1]}
        material={materials.brushedAluminum}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[1.45, 0.04, 0.85]} />
      </mesh>

      <mesh
        position={[0, 0.68, -0.2]}
        rotation={[-0.06, 0, 0]}
        material={materials.brushedAluminum}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.18, 1.32, 0.1]} />
      </mesh>

      <mesh
        position={[0, 2.02, -0.02]}
        material={materials.mattePolymer}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[3.56, 2.08, 0.06]} />
      </mesh>

      <mesh
        position={[0, 2.02, 0.02]}
        material={materials.anodizedSteel}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[3.6, 2.12, 0.04]} />
      </mesh>

      <mesh position={[0, 2.02, 0.045]} castShadow receiveShadow>
        <planeGeometry args={[3.48, 2.0]} />
        <meshBasicMaterial map={textures.monitorTelemetry} />
      </mesh>
    </InteractivePartGroup>
  );
}

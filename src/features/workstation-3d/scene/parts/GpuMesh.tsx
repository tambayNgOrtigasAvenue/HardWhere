"use client";

import { InteractivePartGroup } from "../../components/InteractivePartGroup";
import type { WorkstationMaterials } from "../materials";

interface GpuMeshProps {
  materials: WorkstationMaterials;
}

/** Discrete PCIe 5.0 GPU with machined shroud, backplate, copper pipe, and 8-pin power. */
export function GpuMesh({ materials }: GpuMeshProps) {
  return (
    <InteractivePartGroup
      partId="gpu"
      basePosition={[-0.18, 1.52, -0.2]}
      explodeOffset={[1.3, -0.05, 0]}
    >
      <mesh material={materials.gunmetal} castShadow receiveShadow>
        <boxGeometry args={[0.76, 0.24, 1.56]} />
      </mesh>
      <mesh
        position={[0, 0.135, 0]}
        material={materials.anodizedSteel}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.77, 0.025, 1.56]} />
      </mesh>
      <mesh
        position={[0.37, 0.02, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        material={materials.copper}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[0.022, 0.022, 1.38, 12]} />
      </mesh>
      <mesh
        position={[0.385, 0.09, -0.1]}
        material={materials.thinCyanLed}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.02, 0.018, 0.95]} />
      </mesh>
      <mesh
        position={[0.28, 0.15, 0.48]}
        material={materials.mattePolymer}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.12, 0.08, 0.16]} />
      </mesh>
      <mesh
        position={[-0.02, 0, -0.8]}
        material={materials.brushedAluminum}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.7, 0.24, 0.04]} />
      </mesh>
    </InteractivePartGroup>
  );
}

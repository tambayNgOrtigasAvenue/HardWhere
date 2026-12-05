"use client";

import { InteractivePartGroup } from "../../components/InteractivePartGroup";
import type { WorkstationMaterials } from "../materials";

interface ExpansionAndStorageMeshProps {
  materials: WorkstationMaterials;
}

/** 10GbE PCIe NIC and NVMe M.2 + 3.5" SATA storage assemblies. */
export function ExpansionAndStorageMesh({
  materials,
}: ExpansionAndStorageMeshProps) {
  return (
    <>
      <InteractivePartGroup
        partId="nic"
        basePosition={[-0.34, 1.05, -0.52]}
        explodeOffset={[1.2, -0.2, -0.25]}
      >
        <mesh material={materials.pcb} castShadow receiveShadow>
          <boxGeometry args={[0.46, 0.04, 0.85]} />
        </mesh>
        <mesh
          position={[0, -0.05, 0.05]}
          material={materials.brushedAluminum}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.32, 0.09, 0.36]} />
        </mesh>
        <mesh
          position={[0.12, 0.02, -0.45]}
          material={materials.thinCyanLed}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[0.02, 8, 8]} />
        </mesh>
      </InteractivePartGroup>

      <InteractivePartGroup
        partId="storage"
        basePosition={[-0.35, 1.9, 0.95]}
        explodeOffset={[1.05, 0.05, 0.45]}
      >
        <mesh material={materials.gunmetal} castShadow receiveShadow>
          <boxGeometry args={[0.24, 0.92, 0.65]} />
        </mesh>
        <mesh
          position={[-0.22, 0.05, -1.15]}
          material={materials.brushedAluminum}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.05, 0.16, 0.56]} />
        </mesh>
      </InteractivePartGroup>
    </>
  );
}

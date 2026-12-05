"use client";

import { InteractivePartGroup } from "../../components/InteractivePartGroup";
import type { WorkstationMaterials } from "../materials";

interface MotherboardMeshProps {
  materials: WorkstationMaterials;
}

const REAR_IO_COLORS = [
  "#0ea5e9",
  "#0ea5e9",
  "#f97316",
  "#334155",
  "#fbbf24",
] as const;

/** Z790 ATX motherboard with VRM heatsinks, ferrite chokes, CMOS, and rear I/O. */
export function MotherboardMesh({ materials }: MotherboardMeshProps) {
  return (
    <InteractivePartGroup
      partId="motherboard"
      basePosition={[-0.68, 1.98, -0.15]}
      explodeOffset={[0.4, 0.1, 0]}
    >
      <mesh material={materials.pcb} castShadow receiveShadow>
        <boxGeometry args={[0.06, 2.12, 1.96]} />
      </mesh>

      <mesh
        position={[0.1, 0.86, -0.32]}
        material={materials.gunmetal}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.18, 0.2, 0.88]} />
      </mesh>

      <mesh
        position={[0.12, 0.4, -0.78]}
        material={materials.gunmetal}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.22, 0.78, 0.22]} />
      </mesh>

      {Array.from({ length: 6 }, (_, idx) => (
        <mesh
          key={`choke-${idx}`}
          position={[0.06, 0.7, -0.58 + idx * 0.12]}
          material={materials.mattePolymer}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.08, 0.08, 0.08]} />
        </mesh>
      ))}

      <mesh
        position={[0.09, 0.36, -0.98]}
        material={materials.brushedAluminum}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.14, 1.08, 0.12]} />
      </mesh>

      {REAR_IO_COLORS.map((color, idx) => (
        <mesh
          key={`io-port-${idx}`}
          position={[0.1, 0.74 - idx * 0.17, -1.03]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.06, 0.1, 0.06]} />
          <meshStandardMaterial color={color} metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      <mesh
        position={[0.05, -0.45, -0.15]}
        rotation={[0, 0, Math.PI / 2]}
        material={materials.brushedAluminum}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[0.085, 0.085, 0.03, 24]} />
      </mesh>

      <mesh
        position={[0.07, -0.62, 0.56]}
        material={materials.gunmetal}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.12, 0.42, 0.46]} />
      </mesh>

      <mesh
        position={[0.06, -0.46, -0.2]}
        material={materials.brushedAluminum}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.09, 0.06, 0.92]} />
      </mesh>
    </InteractivePartGroup>
  );
}

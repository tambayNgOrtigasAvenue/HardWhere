"use client";

import { InteractivePartGroup } from "../../components/InteractivePartGroup";
import type { WorkstationMaterials } from "../materials";

interface RamModulesMeshProps {
  materials: WorkstationMaterials;
}

const DIMM_SLOTS = [0, 1, 2, 3] as const;
const POPULATED_SLOTS = [1, 3] as const;

/** 4 DDR5 DIMM slots with 2 populated dual-channel modules and cyan lightbars. */
export function RamModulesMesh({ materials }: RamModulesMeshProps) {
  return (
    <InteractivePartGroup
      partId="ram"
      basePosition={[-0.42, 2.34, 0.32]}
      explodeOffset={[1.25, 0.3, 0.35]}
    >
      {DIMM_SLOTS.map((slot) => (
        <mesh
          key={`dimm-slot-${slot}`}
          position={[-0.14, 0, -0.06 + slot * 0.08]}
          material={materials.mattePolymer}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.06, 0.74, 0.03]} />
        </mesh>
      ))}

      {POPULATED_SLOTS.map((slot) => {
        const z = -0.06 + slot * 0.08;
        return (
          <group key={`ram-stick-${slot}`}>
            <mesh
              position={[0, 0, z]}
              material={materials.gunmetal}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[0.24, 0.72, 0.042]} />
            </mesh>
            <mesh
              position={[0.125, 0, z]}
              material={materials.thinCyanLed}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[0.018, 0.7, 0.036]} />
            </mesh>
            <mesh
              position={[-0.12, 0, z]}
              material={materials.goldContact}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[0.05, 0.68, 0.02]} />
            </mesh>
          </group>
        );
      })}
    </InteractivePartGroup>
  );
}

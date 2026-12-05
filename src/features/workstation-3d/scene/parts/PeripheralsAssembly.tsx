"use client";

import { useMemo } from "react";
import type { WorkstationMaterials } from "../materials";

interface PeripheralsAssemblyProps {
  materials: WorkstationMaterials;
}

/** Machined mechanical keyboard and ergonomic optical mouse on the desk mat. */
export function PeripheralsAssembly({ materials }: PeripheralsAssemblyProps) {
  const keyCaps = useMemo(() => {
    const items: Array<{
      key: string;
      position: [number, number, number];
      accent: "amber" | "cyan" | "base";
    }> = [];

    for (let r = 0; r < 4; r += 1) {
      for (let c = 0; c < 13; c += 1) {
        const accent =
          r === 1 && c === 12
            ? "amber"
            : r === 0 && c === 12
              ? "cyan"
              : "base";
        items.push({
          key: `${r}-${c}`,
          position: [
            -0.98 + c * 0.16,
            0.065 + (3 - r) * 0.008,
            -0.25 + r * 0.17,
          ],
          accent,
        });
      }
    }
    return items;
  }, []);

  return (
    <>
      <group position={[-2.85, 0.06, 1.05]}>
        <mesh
          rotation={[0.07, 0, 0]}
          material={materials.gunmetal}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.38, 0.09, 0.86]} />
        </mesh>

        {keyCaps.map((cap) => {
          const mat =
            cap.accent === "amber"
              ? materials.thinAmberLed
              : cap.accent === "cyan"
                ? materials.thinCyanLed
                : materials.mattePolymer;
          return (
            <mesh
              key={cap.key}
              position={cap.position}
              material={mat}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[0.135, 0.045, 0.135]} />
            </mesh>
          );
        })}
      </group>

      <group position={[-1.1, 0.02, 1.08]}>
        <mesh
          position={[0, 0.08, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1, 1, 0.45]}
          material={materials.mattePolymer}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[0.22, 0.24, 0.68, 20]} />
        </mesh>
        <mesh
          position={[0, 0.15, -0.16]}
          rotation={[0, 0, Math.PI / 2]}
          material={materials.brushedAluminum}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[0.04, 0.04, 0.04, 16]} />
        </mesh>
      </group>
    </>
  );
}

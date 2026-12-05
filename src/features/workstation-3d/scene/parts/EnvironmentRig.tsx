"use client";

import { Environment, Lightformer } from "@react-three/drei";
import type { StudioTheme } from "@/hooks/useStudioTheme";

interface EnvironmentRigProps {
  theme: StudioTheme;
}

/** Studio softbox IBL, three-point lighting, desk surface, and calibrated grids. */
export function EnvironmentRig({ theme }: EnvironmentRigProps) {
  const isLight = theme === "light";

  return (
    <>
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#060b16"]} />
        <Lightformer
          form="rect"
          intensity={1}
          color="#e2e8f0"
          scale={[14, 6, 1]}
          position={[0, 8, 4]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1}
          color="#38bdf8"
          scale={[8, 10, 1]}
          position={[-10, 4, 0]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1}
          color="#f97316"
          scale={[8, 10, 1]}
          position={[10, 3, -2]}
          rotation={[0, -Math.PI / 2, 0]}
        />
      </Environment>

      <hemisphereLight
        color={isLight ? "#ffffff" : "#cbd5e1"}
        groundColor={isLight ? "#cbd5e1" : "#020617"}
        intensity={isLight ? 1.15 : 0.55}
      />

      <directionalLight
        color="#f8fafc"
        intensity={isLight ? 1.75 : 1.45}
        position={[5.5, 11, 8.5]}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0004}
      />

      <directionalLight color="#38bdf8" intensity={0.55} position={[-7, 5, -5]} />

      <pointLight
        color="#e2e8f0"
        intensity={isLight ? 0.95 : 0.65}
        distance={8}
        position={[1.3, 2.2, 1.8]}
      />

      {/* Studio Desk */}
      <mesh position={[0.3, -0.11, 0]} receiveShadow>
        <boxGeometry args={[15.5, 0.22, 5.6]} />
        <meshStandardMaterial
          color={isLight ? "#e2e8f0" : "#0b1120"}
          roughness={0.55}
          metalness={0.25}
        />
      </mesh>

      {/* Desk Mat */}
      <mesh position={[-2.35, 0.01, 0.95]} receiveShadow>
        <boxGeometry args={[4.4, 0.02, 2.0]} />
        <meshStandardMaterial
          color={isLight ? "#cbd5e1" : "#0f172a"}
          roughness={0.88}
          metalness={0.05}
        />
      </mesh>

      <gridHelper
        args={[24, 36, 0x1e293b, 0x0b1120]}
        position={[0, -0.225, 0]}
        visible={!isLight}
      />
      <gridHelper
        args={[24, 36, 0xcbd5e1, 0xe2e8f0]}
        position={[0, -0.224, 0]}
        visible={isLight}
      />
    </>
  );
}

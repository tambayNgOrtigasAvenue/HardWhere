"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { useWorkstation } from "../../context/WorkstationContext";
import type { WorkstationMaterials } from "../materials";

interface TowerChassisProps {
  materials: WorkstationMaterials;
}

/** ATX mid-tower chassis enclosure with animated tempered glass side panel. */
export function TowerChassis({ materials }: TowerChassisProps) {
  const { viewMode, zoomPercent } = useWorkstation();
  const glassMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const glassMeshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    const mat = glassMatRef.current;
    const mesh = glassMeshRef.current;
    if (!mat || !mesh) return;

    const targetOpacity =
      viewMode === "assembled" && zoomPercent < 135 ? 0.28 : 0.0;
    mat.opacity += (targetOpacity - mat.opacity) * 0.12;
    mesh.visible = mat.opacity > 0.01;
  });

  return (
    <>
      <group position={[0, 1.65, 0]}>
        <mesh
          position={[0, -1.6, 0]}
          material={materials.anodizedSteel}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[1.7, 0.08, 3.2]} />
        </mesh>
        <mesh
          position={[0, 1.6, 0]}
          material={materials.anodizedSteel}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[1.7, 0.08, 3.2]} />
        </mesh>
        <mesh
          position={[0, 0, -1.55]}
          material={materials.anodizedSteel}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[1.7, 3.12, 0.1]} />
        </mesh>
        <mesh
          position={[-0.81, 0, 0]}
          material={materials.mattePolymer}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.08, 3.12, 3.2]} />
        </mesh>
        <mesh
          position={[0, 0, 1.55]}
          material={materials.anodizedSteel}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[1.7, 3.12, 0.1]} />
        </mesh>
        <mesh
          position={[-0.05, -0.82, -0.82]}
          material={materials.mattePolymer}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[1.5, 0.04, 1.4]} />
        </mesh>
      </group>

      <mesh ref={glassMeshRef} position={[0.87, 1.65, 0]} visible={false}>
        <boxGeometry args={[0.03, 3.04, 3.04]} />
        <meshPhysicalMaterial
          ref={glassMatRef}
          color="#94a3b8"
          transparent
          opacity={0}
          roughness={0.05}
          metalness={0.15}
        />
      </mesh>
    </>
  );
}

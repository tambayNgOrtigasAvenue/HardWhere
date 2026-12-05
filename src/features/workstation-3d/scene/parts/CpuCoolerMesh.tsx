"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { InteractivePartGroup } from "../../components/InteractivePartGroup";
import type { WorkstationMaterials } from "../materials";

interface CpuCoolerMeshProps {
  materials: WorkstationMaterials;
}

const FIN_COUNT = 26;
const HEATPIPE_OFFSETS = [-0.16, -0.05, 0.05, 0.16] as const;

/** CPU Tower Cooler with InstancedMesh aluminum fin stack, copper heatpipes, and 9-blade PWM fan. */
export function CpuCoolerMesh({ materials }: CpuCoolerMeshProps) {
  const finInstRef = useRef<THREE.InstancedMesh>(null);
  const rotorRef = useRef<THREE.Group>(null);

  const finGeo = useMemo(() => new THREE.BoxGeometry(0.56, 0.012, 0.54), []);

  useEffect(() => {
    const inst = finInstRef.current;
    if (inst) {
      const dummy = new THREE.Object3D();
      for (let i = 0; i < FIN_COUNT; i += 1) {
        dummy.position.set(0, -0.3 + i * 0.024, 0);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
    }
    return () => finGeo.dispose();
  }, [finGeo]);

  useFrame((_, delta) => {
    if (rotorRef.current) {
      rotorRef.current.rotation.z -= delta * 4.8;
    }
  });

  return (
    <InteractivePartGroup
      partId="cpu"
      basePosition={[-0.28, 2.34, -0.35]}
      explodeOffset={[1.1, 0.35, 0]}
    >
      <instancedMesh
        ref={finInstRef}
        args={[finGeo, materials.brushedAluminum, FIN_COUNT]}
        castShadow
        receiveShadow
      />

      {HEATPIPE_OFFSETS.map((hz) => (
        <mesh
          key={`heatpipe-${hz}`}
          position={[0.12, 0, hz]}
          material={materials.copper}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[0.022, 0.022, 0.72, 12]} />
        </mesh>
      ))}

      <mesh
        position={[0, 0, 0.31]}
        material={materials.mattePolymer}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.08, 0.58, 0.56]} />
      </mesh>

      <group ref={rotorRef} position={[0, 0, 0.33]}>
        <mesh
          rotation={[Math.PI / 2, 0, 0]}
          material={materials.gunmetal}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[0.075, 0.075, 0.05, 20]} />
        </mesh>
        <mesh material={materials.thinCyanLed} castShadow receiveShadow>
          <torusGeometry args={[0.078, 0.008, 8, 24]} />
        </mesh>

        {Array.from({ length: 9 }, (_, bladeIdx) => {
          const angle = (bladeIdx / 9) * Math.PI * 2;
          return (
            <mesh
              key={`blade-${bladeIdx}`}
              position={[Math.cos(angle) * 0.145, Math.sin(angle) * 0.145, 0]}
              rotation={[0, 0, angle + 0.45]}
              material={materials.anodizedSteel}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[0.055, 0.21, 0.014]} />
            </mesh>
          );
        })}
      </group>
    </InteractivePartGroup>
  );
}

"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { InteractivePartGroup } from "../../components/InteractivePartGroup";
import type { WorkstationMaterials } from "../materials";
import type { WorkstationTextures } from "../textures";

interface PowerAndUpsMeshProps {
  materials: WorkstationMaterials;
  textures: WorkstationTextures;
}

/** Modular 850W PSU + braided ATX/PCIe power cables inside the tower. */
export function PowerSupplyAndCablesMesh({
  materials,
  textures,
}: PowerAndUpsMeshProps) {
  const { atxGeo, pcieGeo } = useMemo(() => {
    const atxCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.22, 0.72, -0.1),
      new THREE.Vector3(-0.35, 1.35, 0.75),
      new THREE.Vector3(-0.56, 2.05, 0.72),
    ]);
    const pcieCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.1, 0.72, 0.05),
      new THREE.Vector3(0.22, 1.12, 0.32),
      new THREE.Vector3(0.1, 1.62, 0.28),
    ]);
    return {
      atxGeo: new THREE.TubeGeometry(atxCurve, 24, 0.038, 10, false),
      pcieGeo: new THREE.TubeGeometry(pcieCurve, 20, 0.026, 8, false),
    };
  }, []);

  useEffect(() => {
    return () => {
      atxGeo.dispose();
      pcieGeo.dispose();
    };
  }, [atxGeo, pcieGeo]);

  return (
    <>
      <InteractivePartGroup
        partId="psu"
        basePosition={[-0.22, 0.44, -0.68]}
        explodeOffset={[1.05, -0.25, -0.2]}
      >
        <mesh material={materials.mattePolymer} castShadow receiveShadow>
          <boxGeometry args={[0.95, 0.6, 1.15]} />
        </mesh>
        <mesh
          position={[0.48, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          castShadow
          receiveShadow
        >
          <planeGeometry args={[0.68, 0.34]} />
          <meshBasicMaterial map={textures.psuBadge} />
        </mesh>
      </InteractivePartGroup>

      <mesh
        geometry={atxGeo}
        material={materials.braidedCable}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={pcieGeo}
        material={materials.braidedCable}
        castShadow
        receiveShadow
      />
    </>
  );
}

/** External 1500VA Desktop UPS with recessed live LCD telemetry bezel. */
export function UpsUnitMesh({ materials, textures }: PowerAndUpsMeshProps) {
  return (
    <InteractivePartGroup
      partId="ups"
      basePosition={[3.55, 1.05, 0]}
      explodeOffset={[0.4, 0.1, 0]}
    >
      <mesh material={materials.mattePolymer} castShadow receiveShadow>
        <boxGeometry args={[0.95, 2.1, 1.95]} />
      </mesh>
      <mesh
        position={[0, 0.58, 0.96]}
        material={materials.anodizedSteel}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.74, 0.5, 0.04]} />
      </mesh>
      <mesh position={[0, 0.58, 0.985]} castShadow receiveShadow>
        <planeGeometry args={[0.66, 0.42]} />
        <meshBasicMaterial map={textures.upsLcd} />
      </mesh>
    </InteractivePartGroup>
  );
}

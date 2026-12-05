import * as THREE from "three";
import type { WorkstationTextures } from "./textures";

export interface WorkstationMaterials {
  anodizedSteel: THREE.MeshStandardMaterial;
  gunmetal: THREE.MeshStandardMaterial;
  mattePolymer: THREE.MeshStandardMaterial;
  pcb: THREE.MeshStandardMaterial;
  brushedAluminum: THREE.MeshStandardMaterial;
  copper: THREE.MeshStandardMaterial;
  goldContact: THREE.MeshStandardMaterial;
  thinCyanLed: THREE.MeshStandardMaterial;
  thinAmberLed: THREE.MeshStandardMaterial;
  braidedCable: THREE.MeshStandardMaterial;
}

export function createWorkstationMaterials(
  textures: WorkstationTextures
): WorkstationMaterials {
  return {
    anodizedSteel: new THREE.MeshStandardMaterial({
      color: 0x18202c,
      roughness: 0.38,
      metalness: 0.78,
    }),
    gunmetal: new THREE.MeshStandardMaterial({
      color: 0x263142,
      roughness: 0.32,
      metalness: 0.82,
      map: textures.brushedMetal,
    }),
    mattePolymer: new THREE.MeshStandardMaterial({
      color: 0x0b111a,
      roughness: 0.72,
      metalness: 0.12,
    }),
    pcb: new THREE.MeshStandardMaterial({
      map: textures.pcb,
      roughness: 0.42,
      metalness: 0.35,
    }),
    brushedAluminum: new THREE.MeshStandardMaterial({
      color: 0xb8c4d4,
      map: textures.brushedMetal,
      roughness: 0.22,
      metalness: 0.92,
    }),
    copper: new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.22,
      metalness: 0.95,
    }),
    goldContact: new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.18,
      metalness: 0.96,
    }),
    thinCyanLed: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.7,
      roughness: 0.2,
    }),
    thinAmberLed: new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xf97316,
      emissiveIntensity: 0.7,
      roughness: 0.2,
    }),
    braidedCable: new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.75,
      metalness: 0.15,
    }),
  };
}

export function disposeWorkstationMaterials(
  materials: WorkstationMaterials
): void {
  Object.values(materials).forEach((mat) => mat.dispose());
}

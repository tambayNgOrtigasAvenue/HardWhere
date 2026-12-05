"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useWorkstation } from "../context/WorkstationContext";
import type { CalloutOverlayHandle } from "./CalloutOverlay";

export const DEFAULT_CAMERA_POS: [number, number, number] = [2.2, 3.3, 9.2];
export const DEFAULT_TARGET_POS: [number, number, number] = [1.15, 1.45, 0];

const MIN_DISTANCE = 2.6;
const MAX_DISTANCE = 16.5;

interface SceneControllerProps {
  calloutRef: RefObject<CalloutOverlayHandle | null>;
}

/** Manages OrbitControls, camera zoom/reset actions, exposure, and 2D pin projection. */
export function SceneController({ calloutRef }: SceneControllerProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const lastZoomRef = useRef<number>(100);
  const { camera, size } = useThree();
  const { theme, setZoomPercent, registerCameraControls } = useWorkstation();

  const defaultCamVec = useMemo(
    () => new THREE.Vector3(...DEFAULT_CAMERA_POS),
    []
  );
  const defaultTargetVec = useMemo(
    () => new THREE.Vector3(...DEFAULT_TARGET_POS),
    []
  );
  const baseDist = useMemo(
    () => defaultCamVec.distanceTo(defaultTargetVec),
    [defaultCamVec, defaultTargetVec]
  );

  useEffect(() => {
    const zoomBy = (factor: number) => {
      const controls = controlsRef.current;
      if (!controls) return;
      const dir = new THREE.Vector3().subVectors(
        camera.position,
        controls.target
      );
      const clamped = Math.min(
        MAX_DISTANCE,
        Math.max(MIN_DISTANCE, dir.length() * factor)
      );
      dir.setLength(clamped);
      camera.position.copy(controls.target).add(dir);
      controls.update();
    };

    registerCameraControls({
      zoomIn: () => zoomBy(0.82),
      zoomOut: () => zoomBy(1.22),
      resetCamera: () => {
        const controls = controlsRef.current;
        camera.position.copy(defaultCamVec);
        if (controls) {
          controls.target.copy(defaultTargetVec);
          controls.update();
        }
      },
    });

    return () => registerCameraControls(null);
  }, [camera, defaultCamVec, defaultTargetVec, registerCameraControls]);

  useFrame((state) => {
    const targetExposure = theme === "light" ? 1.28 : 1.18;
    if (state.gl.toneMappingExposure !== targetExposure) {
      state.gl.toneMappingExposure = targetExposure;
    }

    const controls = controlsRef.current;
    if (!controls) return;

    const dist = camera.position.distanceTo(controls.target);
    const nextZoom = Math.round((baseDist / dist) * 100);
    if (nextZoom !== lastZoomRef.current) {
      lastZoomRef.current = nextZoom;
      setZoomPercent(nextZoom);
    }

    calloutRef.current?.project(camera, size.width, size.height);
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={DEFAULT_TARGET_POS}
      enableDamping
      dampingFactor={0.08}
      minDistance={MIN_DISTANCE}
      maxDistance={MAX_DISTANCE}
      maxPolarAngle={Math.PI / 2 - 0.03}
    />
  );
}

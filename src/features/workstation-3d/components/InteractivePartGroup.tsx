"use client";

import { useMemo, useRef, type ReactNode } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import type { HardwarePartId } from "@/features/diagnostics/types";
import { useWorkstation } from "../context/WorkstationContext";

interface InteractivePartGroupProps {
  partId: HardwarePartId;
  basePosition: [number, number, number];
  explodeOffset: [number, number, number];
  children: ReactNode;
}

/**
 * Wraps a 3D hardware assembly with exploded-view lerp, hover/selection scaling,
 * and raycasted pointer interaction synced to WorkstationContext.
 */
export function InteractivePartGroup({
  partId,
  basePosition,
  explodeOffset,
  children,
}: InteractivePartGroupProps) {
  const groupRef = useRef<THREE.Group>(null);
  const currentScaleRef = useRef(1);

  const {
    viewMode,
    selectedPartId,
    selectPart,
    hoveredPart,
    setHoveredPart,
  } = useWorkstation();

  const baseVec = useMemo(() => new THREE.Vector3(...basePosition), [basePosition]);
  const explodeVec = useMemo(
    () =>
      new THREE.Vector3(
        basePosition[0] + explodeOffset[0],
        basePosition[1] + explodeOffset[1],
        basePosition[2] + explodeOffset[2]
      ),
    [basePosition, explodeOffset]
  );

  const isHovered = hoveredPart?.partId === partId;
  const isSelected = selectedPartId === partId;

  useFrame(() => {
    const group = groupRef.current;
    if (!group) return;

    const targetPos = viewMode === "exploded" ? explodeVec : baseVec;
    group.position.lerp(targetPos, 0.12);

    const targetScale = isHovered ? 1.09 : isSelected ? 1.04 : 1.0;
    currentScaleRef.current += (targetScale - currentScaleRef.current) * 0.16;
    group.scale.setScalar(currentScaleRef.current);
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "pointer";
    setHoveredPart({
      partId,
      clientX: e.nativeEvent.clientX,
      clientY: e.nativeEvent.clientY,
    });
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHoveredPart({
      partId,
      clientX: e.nativeEvent.clientX,
      clientY: e.nativeEvent.clientY,
    });
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "auto";
    setHoveredPart(null);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    // Ignore orbit drag releases; select only intentional clicks.
    if (e.delta <= 5) {
      selectPart(partId);
    }
  };

  return (
    <group
      ref={groupRef}
      position={basePosition}
      onPointerOver={handlePointerOver}
      onPointerMove={handlePointerMove}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {children}
    </group>
  );
}

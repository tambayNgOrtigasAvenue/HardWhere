"use client";

import { useCallback, useState } from "react";
import type { HardwarePartId } from "../types";

type CheckedMap = Partial<Record<HardwarePartId, Record<number, boolean>>>;

/** Tracks per-part IT diagnostic checklist verification steps. */
export function useChecklistProgress() {
  const [checkedByPart, setCheckedByPart] = useState<CheckedMap>({
    motherboard: { 0: true },
  });

  const isStepChecked = useCallback(
    (partId: HardwarePartId, stepIndex: number): boolean => {
      const partState = checkedByPart[partId];
      if (!partState) return stepIndex === 0;
      return Boolean(partState[stepIndex]);
    },
    [checkedByPart]
  );

  const toggleStep = useCallback(
    (partId: HardwarePartId, stepIndex: number) => {
      setCheckedByPart((prev) => {
        const current = prev[partId] ?? { 0: true };
        return {
          ...prev,
          [partId]: {
            ...current,
            [stepIndex]: !current[stepIndex],
          },
        };
      });
    },
    []
  );

  const getProgress = useCallback(
    (partId: HardwarePartId, totalSteps: number) => {
      let verified = 0;
      for (let i = 0; i < totalSteps; i += 1) {
        if (isStepChecked(partId, i)) verified += 1;
      }
      const safeTotal = Math.max(totalSteps, 1);
      return {
        verified,
        total: totalSteps,
        percent: Math.round((verified / safeTotal) * 100),
      };
    },
    [isStepChecked]
  );

  return { isStepChecked, toggleStep, getProgress };
}

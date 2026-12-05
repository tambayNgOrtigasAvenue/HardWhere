"use client";

import { Box, Crosshair } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { useWorkstation } from "@/features/workstation-3d/context/WorkstationContext";
import type { ViewMode } from "@/features/workstation-3d/types";

const VIEW_MODES: Array<{ id: ViewMode; label: string; shortLabel: string }> = [
  { id: "assembled", label: "Assembled", shortLabel: "Assembled" },
  { id: "open", label: "Open Case", shortLabel: "Open" },
  { id: "exploded", label: "Exploded", shortLabel: "Exploded" },
];

/** Sub-header floating toolbar with workstation title, view modes, and reset camera. */
export function SubHeaderToolbar() {
  const { viewMode, setViewMode, resetCamera } = useWorkstation();

  return (
    <div className="relative z-30 w-full px-3 sm:px-6 pt-2 sm:pt-3 flex flex-wrap items-center justify-between gap-2 sm:gap-4 pointer-events-none">
      {/* Workstation Info Card */}
      <GlassPanel
        rounded="xl"
        className="hidden md:flex pointer-events-auto px-4 py-2.5 items-center gap-3"
      >
        <Box className="w-5 h-5 text-accent-cyan shrink-0" aria-hidden="true" />
        <div>
          <h1 className="text-sm font-semibold text-hud-text leading-tight">
            HardWhere 3D Workstation
          </h1>
          <p className="font-mono text-[10px] tracking-wide text-hud-muted">
            DRAG TO ORBIT · SCROLL TO ZOOM · HOVER TO ENLARGE · CLICK TO TROUBLESHOOT
          </p>
        </div>
      </GlassPanel>

      {/* View Mode Pills + Reset Camera */}
      <div className="pointer-events-auto flex flex-wrap items-center gap-2 sm:gap-2.5 ml-auto md:ml-0 w-full md:w-auto justify-between md:justify-end">
        <GlassPanel
          rounded="full"
          role="group"
          aria-label="Hardware View Mode"
          className="p-0.5 sm:p-1 flex items-center gap-0.5 sm:gap-1"
        >
          {VIEW_MODES.map((mode) => (
            <PillButton
              key={mode.id}
              active={viewMode === mode.id}
              onClick={() => setViewMode(mode.id)}
              className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-xs"
            >
              <span className="hidden sm:inline">{mode.label}</span>
              <span className="sm:hidden">{mode.shortLabel}</span>
            </PillButton>
          ))}
        </GlassPanel>

        <button
          type="button"
          onClick={resetCamera}
          aria-label="Reset 3D Camera"
          className="hud-glass rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs font-medium text-hud-text hover:border-accent-cyan/50 hover:text-accent-cyan inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Crosshair className="w-4 h-4 text-accent-cyan" aria-hidden="true" />
          <span className="hidden sm:inline">Reset 3D Camera</span>
        </button>
      </div>
    </div>
  );
}

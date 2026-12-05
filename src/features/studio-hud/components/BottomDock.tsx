"use client";

import { Minus, Plus } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { HARDWARE_PART_ORDER } from "@/features/diagnostics/data/hardware-catalog";
import { useWorkstation } from "@/features/workstation-3d/context/WorkstationContext";

/** Bottom floating dock containing zoom controls and quick-select hardware parts bar. */
export function BottomDock() {
  const {
    catalog,
    selectedPartId,
    selectPart,
    zoomPercent,
    zoomIn,
    zoomOut,
  } = useWorkstation();

  return (
    <footer className="relative z-30 mt-auto w-full px-3 sm:px-6 pb-3 sm:pb-4 flex items-center justify-between gap-2 sm:gap-4 pointer-events-none">
      {/* Zoom Pill */}
      <GlassPanel
        rounded="full"
        className="pointer-events-auto px-1.5 sm:px-2 py-0.5 sm:py-1 flex items-center gap-0.5 sm:gap-1 shrink-0"
      >
        <button
          type="button"
          onClick={zoomOut}
          aria-label="Zoom out"
          className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-hud-secondary hover:text-hud-text hover:bg-hud-card-hover transition-colors cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
        </button>
        <span className="px-1 sm:px-2.5 font-mono text-[11px] sm:text-xs text-accent-cyan tabular-nums min-w-[38px] sm:min-w-[52px] text-center">
          {zoomPercent}%
        </span>
        <button
          type="button"
          onClick={zoomIn}
          aria-label="Zoom in"
          className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-hud-secondary hover:text-hud-text hover:bg-hud-card-hover transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
        </button>
      </GlassPanel>

      {/* Quick-Select Component Bar */}
      <GlassPanel
        rounded="full"
        className="pointer-events-auto px-2 sm:px-3 py-0.5 sm:py-1.5 flex-1 md:flex-initial min-w-0 flex items-center gap-1 overflow-x-auto no-scrollbar"
      >
        <span className="px-1 sm:px-2 font-mono text-[9px] sm:text-[11px] font-semibold text-hud-muted shrink-0">
          PARTS:
        </span>
        {HARDWARE_PART_ORDER.map((partId) => {
          const part = catalog[partId];
          return (
            <PillButton
              key={partId}
              variant="subtle"
              active={selectedPartId === partId}
              onClick={() => selectPart(partId)}
              className="px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs shrink-0"
            >
              {part.shortLabel}
            </PillButton>
          );
        })}
      </GlassPanel>
    </footer>
  );
}

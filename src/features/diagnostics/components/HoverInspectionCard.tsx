"use client";

import { Wrench } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { useWorkstation } from "@/features/workstation-3d/context/WorkstationContext";

/** Pointer-following inspection preview card when hovering a 3D hardware mesh. */
export function HoverInspectionCard() {
  const { catalog, hoveredPart } = useWorkstation();

  if (!hoveredPart) return null;

  const part = catalog[hoveredPart.partId];
  if (!part) return null;

  const maxX = typeof window !== "undefined" ? window.innerWidth - 340 : 800;
  const maxY = typeof window !== "undefined" ? window.innerHeight - 220 : 600;
  const left = Math.max(12, Math.min(maxX, hoveredPart.clientX + 16));
  const top = Math.max(12, Math.min(maxY, hoveredPart.clientY + 16));

  return (
    <GlassPanel
      rounded="xl"
      style={{ left: `${left}px`, top: `${top}px` }}
      className="fixed z-40 pointer-events-none w-64 sm:w-80 p-3 sm:p-4 flex flex-col gap-2"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-hud-text">
            {part.title}
          </h3>
          <p className="font-mono text-[10px] sm:text-[11px] text-accent-cyan">
            {part.bus}
          </p>
        </div>
        <span className="px-2 py-0.5 rounded bg-hud-card-hover border border-hud-border font-mono text-[9px] sm:text-[10px] text-hud-secondary shrink-0">
          {part.badge}
        </span>
      </div>

      <p className="text-[11px] sm:text-xs text-hud-secondary leading-relaxed">
        {part.desc}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {part.ports.slice(0, 3).map((port) => (
          <span
            key={port.name}
            className="px-1.5 py-0.5 rounded bg-hud-card-hover border border-hud-border font-mono text-[10px] text-accent-cyan"
          >
            {port.name}
          </span>
        ))}
      </div>

      <div className="pt-2 border-t border-hud-border flex items-center justify-between text-[10px] sm:text-[11px] text-accent-amber font-medium">
        <span>Click to open IT Diagnostic Drawer</span>
        <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
      </div>
    </GlassPanel>
  );
}

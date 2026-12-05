"use client";

import { X } from "lucide-react";
import { useWorkstation } from "@/features/workstation-3d/context/WorkstationContext";
import { cn } from "@/lib/cn";
import { DiagnosticChecklist } from "./DiagnosticChecklist";
import { PortPinoutGrid } from "./PortPinoutGrid";

/**
 * Responsive IT Diagnostic Drawer:
 * - Desktop/Tablet (`md:`+): right slide-over panel
 * - Mobile (`<md`): collapsible bottom sheet
 */
export function DiagnosticDrawer() {
  const { catalog, selectedPartId, isDrawerOpen, closeDrawer } =
    useWorkstation();
  const part = catalog[selectedPartId];

  return (
    <aside
      aria-labelledby="drawer-title"
      aria-hidden={!isDrawerOpen}
      className={cn(
        "fixed z-40 hud-glass rounded-2xl flex flex-col overflow-hidden transition-all duration-200 ease-out",
        "max-md:left-3 max-md:right-3 max-md:bottom-14 max-md:max-h-[330px]",
        "md:top-32 md:right-6 md:bottom-16 md:w-[410px] md:max-w-[calc(100vw-32px)]",
        !isDrawerOpen &&
          "max-md:translate-y-[110%] md:translate-x-[108%] opacity-0 pointer-events-none"
      )}
    >
      {/* Header */}
      <header className="px-3.5 sm:px-5 py-2.5 sm:py-4 border-b border-hud-border bg-hud-header flex items-start justify-between gap-3 shrink-0">
        <div className="flex flex-col gap-0.5 sm:gap-1 min-w-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="px-1.5 sm:px-2 py-0.5 rounded bg-accent-cyan/15 border border-accent-cyan/30 font-mono text-[9px] sm:text-[10px] font-semibold text-accent-cyan shrink-0">
              {part.badge}
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] text-hud-muted truncate">
              {part.bus}
            </span>
          </div>
          <h2
            id="drawer-title"
            className="text-sm sm:text-base font-semibold text-hud-text truncate"
          >
            {part.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={closeDrawer}
          aria-label="Close diagnostic drawer"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-hud-card-hover border border-hud-border text-hud-secondary hover:text-hud-text flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-3.5 sm:p-5 flex flex-col gap-3.5 sm:gap-5">
        <section>
          <h3 className="font-mono text-[9px] sm:text-[10px] font-semibold tracking-wider text-hud-muted uppercase mb-1 sm:mb-1.5">
            Component Architecture
          </h3>
          <p className="text-xs text-hud-secondary leading-relaxed">
            {part.desc}
          </p>
        </section>

        <PortPinoutGrid ports={part.ports} />
        <DiagnosticChecklist partId={part.id} steps={part.steps} />
      </div>
    </aside>
  );
}

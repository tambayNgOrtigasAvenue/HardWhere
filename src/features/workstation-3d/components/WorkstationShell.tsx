"use client";

import { DiagnosticDrawer } from "@/features/diagnostics/components/DiagnosticDrawer";
import { HoverInspectionCard } from "@/features/diagnostics/components/HoverInspectionCard";
import type { HardwareCatalog } from "@/features/diagnostics/types";
import { BottomDock } from "@/features/studio-hud/components/BottomDock";
import { SubHeaderToolbar } from "@/features/studio-hud/components/SubHeaderToolbar";
import { TopNavBar } from "@/features/studio-hud/components/TopNavBar";
import {
  useWorkstation,
  WorkstationProvider,
} from "../context/WorkstationContext";
import { WorkstationCanvasLoader } from "./WorkstationCanvasLoader";

interface WorkstationShellProps {
  catalog: HardwareCatalog;
}

function WorkstationLayout() {
  const { theme, toggleTheme, viewMode, selectedPartId, zoomPercent } =
    useWorkstation();

  return (
    <div
      data-view-mode={viewMode}
      data-part-id={selectedPartId}
      data-zoom-level={zoomPercent}
      data-theme={theme}
      className="relative min-h-screen w-full overflow-hidden studio-sweep flex flex-col"
    >
      <WorkstationCanvasLoader />
      <TopNavBar theme={theme} onToggleTheme={toggleTheme} />
      <SubHeaderToolbar />
      <HoverInspectionCard />
      <BottomDock />
      <DiagnosticDrawer />
    </div>
  );
}

/** Top-level Client shell bridging SSR hardware data with R3F 3D viewport & HUD. */
export function WorkstationShell({ catalog }: WorkstationShellProps) {
  return (
    <WorkstationProvider catalog={catalog}>
      <WorkstationLayout />
    </WorkstationProvider>
  );
}

import { Suspense } from "react";
import { HARDWARE_CATALOG } from "@/features/diagnostics/data/hardware-catalog";
import { WorkstationShell } from "@/features/workstation-3d/components/WorkstationShell";

export default function ComputerHardwarePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full studio-sweep flex items-center justify-center">
          <div className="hud-glass rounded-full px-4 py-2 font-mono text-xs text-accent-cyan">
            LOADING HARDWHERE WORKSTATION…
          </div>
        </div>
      }
    >
      <WorkstationShell catalog={HARDWARE_CATALOG} />
    </Suspense>
  );
}

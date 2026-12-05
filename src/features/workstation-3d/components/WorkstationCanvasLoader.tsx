"use client";

import dynamic from "next/dynamic";

const WorkstationCanvas = dynamic(
  () => import("./WorkstationCanvas").then((mod) => mod.WorkstationCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <div className="hud-glass rounded-full px-4 py-2 font-mono text-xs text-accent-cyan tracking-wide">
          INITIALIZING 3D WORKSTATION…
        </div>
      </div>
    ),
  }
);

/** Client-only loader required by Next.js 16 when disabling SSR for WebGL. */
export function WorkstationCanvasLoader() {
  return <WorkstationCanvas />;
}

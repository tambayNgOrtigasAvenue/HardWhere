"use client";

import type { HardwarePortSpec } from "../types";

interface PortPinoutGridProps {
  ports: HardwarePortSpec[];
}

/** 2-column grid of physical port interfaces and pinout specs. */
export function PortPinoutGrid({ ports }: PortPinoutGridProps) {
  return (
    <section>
      <h3 className="font-mono text-[9px] sm:text-[10px] font-semibold tracking-wider text-hud-muted uppercase mb-2">
        Port &amp; Pinout Spec Grid
      </h3>
      <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
        {ports.map((port) => (
          <div
            key={port.name}
            className="p-2 sm:p-2.5 rounded-lg bg-hud-card border border-hud-border flex flex-col gap-0.5"
          >
            <div className="flex items-center gap-1.5">
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  port.color === "amber" ? "bg-accent-amber" : "bg-accent-cyan"
                }`}
              />
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-hud-text truncate">
                {port.name}
              </span>
            </div>
            <span className="font-mono text-[9px] sm:text-[10px] text-hud-muted">
              {port.pinout}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

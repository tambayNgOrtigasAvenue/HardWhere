"use client";

import { forwardRef, useImperativeHandle, useMemo, useRef } from "react";
import * as THREE from "three";
import { WORKSTATION_CALLOUT_ANCHORS } from "../constants/callout-anchors";

export interface CalloutOverlayHandle {
  project: (camera: THREE.Camera, width: number, height: number) => void;
}

/**
 * Renders 3D-to-2D projected callout pins and SVG leader lines using imperative
 * DOM updates so pin tracking stays at 60fps without React re-render overhead.
 */
export const CalloutOverlay = forwardRef<CalloutOverlayHandle>(
  function CalloutOverlay(_, ref) {
    const pinElsRef = useRef<Array<HTMLDivElement | null>>([]);
    const lineElsRef = useRef<Array<SVGLineElement | null>>([]);
    const dotElsRef = useRef<Array<SVGCircleElement | null>>([]);

    const anchorVectors = useMemo(
      () =>
        WORKSTATION_CALLOUT_ANCHORS.map(
          (cfg) => new THREE.Vector3(...cfg.world)
        ),
      []
    );
    const scratchVec = useMemo(() => new THREE.Vector3(), []);

    useImperativeHandle(
      ref,
      () => ({
        project(camera, width, height) {
          if (width === 0 || height === 0) return;

          WORKSTATION_CALLOUT_ANCHORS.forEach((cfg, idx) => {
            scratchVec.copy(anchorVectors[idx]).project(camera);
            const sx = (scratchVec.x * 0.5 + 0.5) * width;
            const sy = (-scratchVec.y * 0.5 + 0.5) * height;
            const lx = sx + cfg.dx;
            const ly = sy + cfg.dy;

            const pinEl = pinElsRef.current[idx];
            if (pinEl) {
              pinEl.style.left = `${lx}px`;
              pinEl.style.top = `${ly}px`;
            }

            const dotEl = dotElsRef.current[idx];
            if (dotEl) {
              dotEl.setAttribute("cx", String(sx));
              dotEl.setAttribute("cy", String(sy));
            }

            const lineEl = lineElsRef.current[idx];
            if (lineEl) {
              lineEl.setAttribute("x1", String(sx));
              lineEl.setAttribute("y1", String(sy));
              lineEl.setAttribute("x2", String(lx));
              lineEl.setAttribute("y2", String(ly));
            }
          });
        },
      }),
      [anchorVectors, scratchVec]
    );

    return (
      <>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full z-10"
        >
          {WORKSTATION_CALLOUT_ANCHORS.map((cfg, idx) => {
            const stroke = cfg.color === "amber" ? "#f97316" : "#38bdf8";
            return (
              <g key={cfg.id}>
                <line
                  ref={(el) => {
                    lineElsRef.current[idx] = el;
                  }}
                  stroke={stroke}
                  strokeWidth="1.2"
                  strokeOpacity="0.75"
                />
                <circle
                  ref={(el) => {
                    dotElsRef.current[idx] = el;
                  }}
                  r="3"
                  fill={stroke}
                />
              </g>
            );
          })}
        </svg>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {WORKSTATION_CALLOUT_ANCHORS.map((cfg, idx) => {
            const accentClass =
              cfg.color === "amber"
                ? "border-accent-amber/60 text-accent-amber"
                : "border-accent-cyan/60 text-accent-cyan";
            return (
              <div
                key={cfg.id}
                ref={(el) => {
                  pinElsRef.current[idx] = el;
                }}
                style={{ transform: "translate(-50%, -50%)" }}
                className={`hud-callout-pin absolute px-2 py-0.5 rounded border font-mono text-[10px] font-semibold tracking-wide whitespace-nowrap ${accentClass}`}
              >
                {cfg.label}
              </div>
            );
          })}
        </div>
      </>
    );
  }
);

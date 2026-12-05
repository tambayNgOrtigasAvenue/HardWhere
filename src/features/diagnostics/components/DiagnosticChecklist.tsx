"use client";

import { useChecklistProgress } from "../hooks/useChecklistProgress";
import type { DiagnosticStep, HardwarePartId } from "../types";

interface DiagnosticChecklistProps {
  partId: HardwarePartId;
  steps: DiagnosticStep[];
}

/** Step-by-step IT specialist diagnostic verification checklist with live progress bar. */
export function DiagnosticChecklist({
  partId,
  steps,
}: DiagnosticChecklistProps) {
  const { isStepChecked, toggleStep, getProgress } = useChecklistProgress();
  const progress = getProgress(partId, steps.length);

  return (
    <section>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-mono text-[9px] sm:text-[10px] font-semibold tracking-wider text-hud-muted uppercase">
          IT Diagnostic Checklist
        </h3>
        <span className="font-mono text-[10px] sm:text-[11px] text-accent-cyan tabular-nums">
          {progress.verified} / {progress.total} VERIFIED
        </span>
      </div>

      <div className="w-full h-1.5 rounded-full bg-hud-card-hover overflow-hidden mb-3">
        <div
          className="h-full bg-accent-cyan transition-all duration-200"
          style={{ width: `${progress.percent}%` }}
        />
      </div>

      <div className="flex flex-col gap-2 sm:gap-2.5">
        {steps.map((step, index) => {
          const checked = isStepChecked(partId, index);
          return (
            <label
              key={`${partId}-${step.tag}-${index}`}
              className="p-2.5 sm:p-3 rounded-xl bg-hud-card border border-hud-border hover:border-accent-cyan/40 flex items-start gap-2.5 sm:gap-3 cursor-pointer transition-colors"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleStep(partId, index)}
                className="mt-0.5 rounded border-hud-border accent-cyan-400 cursor-pointer"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <span className="font-mono text-[10px] font-semibold text-accent-amber">
                    {step.tag}
                  </span>
                  <span className="font-mono text-[10px] text-hud-muted">
                    STEP {index + 1}
                  </span>
                </div>
                <p className="text-xs font-semibold text-hud-text">
                  {step.title}
                </p>
                <p className="text-[11px] text-hud-muted leading-relaxed mt-0.5">
                  {step.detail}
                </p>
              </div>
            </label>
          );
        })}
      </div>
    </section>
  );
}

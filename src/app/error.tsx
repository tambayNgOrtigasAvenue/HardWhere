"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen w-full studio-sweep flex items-center justify-center p-6">
      <div className="hud-glass rounded-2xl p-6 max-w-md w-full flex flex-col gap-3">
        <span className="font-mono text-[11px] font-semibold text-accent-amber uppercase">
          Studio Render Fault
        </span>
        <h2 className="text-base font-semibold text-hud-text">
          Unable to initialize HardWhere viewport
        </h2>
        <p className="text-xs text-hud-secondary leading-relaxed">
          {error.message || "An unexpected error occurred in the studio view."}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-2 self-start rounded-full bg-accent-cyan text-accent-cyan-contrast px-4 py-1.5 text-xs font-medium cursor-pointer"
        >
          Retry Studio
        </button>
      </div>
    </div>
  );
}

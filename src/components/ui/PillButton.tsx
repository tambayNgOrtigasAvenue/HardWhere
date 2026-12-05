import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  variant?: "solid" | "subtle";
}

/** Shared rounded pill button for view mode toggles and quick-select hardware bars. */
export function PillButton({
  active = false,
  variant = "solid",
  className,
  type = "button",
  children,
  ...rest
}: PillButtonProps) {
  const stateClasses = active
    ? variant === "solid"
      ? "bg-accent-cyan text-accent-cyan-contrast"
      : "bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/40"
    : "text-hud-secondary hover:text-hud-text hover:bg-hud-card-hover border border-transparent";

  return (
    <button
      type={type}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center justify-center rounded-full text-xs font-medium transition-colors cursor-pointer",
        stateClasses,
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

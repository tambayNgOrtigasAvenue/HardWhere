import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  rounded?: "md" | "xl" | "2xl" | "full";
}

const ROUNDED_MAP: Record<NonNullable<GlassPanelProps["rounded"]>, string> = {
  md: "rounded-md",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  full: "rounded-full",
};

/** Shared floating glassmorphic HUD container matching the HardWhere studio design. */
export function GlassPanel({
  rounded = "xl",
  className,
  children,
  ...rest
}: GlassPanelProps) {
  return (
    <div
      className={cn("hud-glass", ROUNDED_MAP[rounded], className)}
      {...rest}
    >
      {children}
    </div>
  );
}

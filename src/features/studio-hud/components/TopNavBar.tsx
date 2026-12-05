"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, Monitor, Moon, Network, Sun } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import type { StudioTheme } from "@/hooks/useStudioTheme";
import { cn } from "@/lib/cn";
import { DOMAIN_NAV_ITEMS } from "@/types/navigation";

interface TopNavBarProps {
  theme: StudioTheme;
  onToggleTheme: () => void;
  qualityLabel?: string;
}

/** Shared top navigation bar with brand mark, domain switcher, and theme toggle. */
export function TopNavBar({
  theme,
  onToggleTheme,
  qualityLabel = "PBR + IBL",
}: TopNavBarProps) {
  const pathname = usePathname();
  const isLight = theme === "light";

  return (
    <header className="relative z-30 w-full px-3 sm:px-6 pt-3 sm:pt-4 flex flex-wrap items-center justify-between gap-2 sm:gap-4 pointer-events-none">
      {/* Brand */}
      <GlassPanel
        rounded="xl"
        className="pointer-events-auto px-2.5 sm:px-4 py-1.5 sm:py-2 flex items-center gap-2 sm:gap-3"
      >
        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-accent-cyan/15 border border-accent-cyan/40 text-accent-cyan flex items-center justify-center">
          <Box className="w-3.5 h-3.5 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
        </div>
        <span className="text-xs sm:text-base font-semibold tracking-tight text-hud-text">
          HardWhere
        </span>
      </GlassPanel>

      {/* Primary Domain Navigation */}
      <GlassPanel
        rounded="full"
        className="pointer-events-auto p-0.5 sm:p-1 flex items-center gap-0.5 sm:gap-1"
      >
        <nav aria-label="Primary Domain Navigation" className="flex items-center gap-0.5 sm:gap-1">
          {DOMAIN_NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.id === "hardware" ? Monitor : Network;

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full font-medium text-[11px] sm:text-xs transition-colors",
                  active
                    ? "bg-accent-cyan text-accent-cyan-contrast"
                    : "text-hud-secondary hover:text-hud-text hover:bg-hud-card-hover"
                )}
              >
                <Icon
                  className={cn(
                    "w-3.5 h-3.5 sm:w-4 sm:h-4",
                    !active && "text-accent-cyan"
                  )}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.shortLabel}</span>
              </Link>
            );
          })}
        </nav>
      </GlassPanel>

      {/* Theme Toggle & Render Badge */}
      <div className="pointer-events-auto flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-pressed={isLight}
          title="Switch between Dark Studio and Light Studio"
          className="hud-glass rounded-full px-2.5 sm:px-3.5 py-1.5 font-mono text-[11px] font-medium text-hud-secondary hover:border-accent-cyan/50 hover:text-accent-cyan flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          {isLight ? (
            <Moon className="w-3.5 h-3.5 text-accent-amber" aria-hidden="true" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-accent-amber" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">
            {isLight ? "DARK MODE" : "LIGHT MODE"}
          </span>
        </button>

        <GlassPanel
          rounded="full"
          className="hidden md:flex px-3 py-1.5 font-mono text-[11px] font-semibold text-accent-cyan items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
          <span>{qualityLabel}</span>
        </GlassPanel>
      </div>
    </header>
  );
}

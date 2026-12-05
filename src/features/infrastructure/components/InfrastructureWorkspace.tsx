"use client";

import Link from "next/link";
import { ArrowLeft, Cpu, HardDrive, Network, Server, ShieldCheck } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { TopNavBar } from "@/features/studio-hud/components/TopNavBar";
import { useStudioTheme } from "@/hooks/useStudioTheme";

const INFRASTRUCTURE_NODES = [
  {
    id: "core-switch",
    title: "L3 Managed Core Switch",
    spec: "24x 10GbE RJ45 · 4x 25G SFP28",
    status: "SCAFFOLD READY",
    icon: Network,
  },
  {
    id: "gateway-fw",
    title: "Edge Firewall & Router",
    spec: "Dual WAN · WireGuard VPN · IDS/IPS",
    status: "SCAFFOLD READY",
    icon: ShieldCheck,
  },
  {
    id: "rack-compute",
    title: "2U Virtualization Host",
    spec: "Dual EPYC · 256GB ECC · IPMI BMC",
    status: "SCAFFOLD READY",
    icon: Server,
  },
  {
    id: "rack-nas",
    title: "All-Flash iSCSI / NFS NAS",
    spec: "8x NVMe U.2 · 10GbE LACP Bond",
    status: "SCAFFOLD READY",
    icon: HardDrive,
  },
] as const;

/** Scaffolded IT & Network Infrastructure domain workspace sharing the HardWhere studio HUD. */
export function InfrastructureWorkspace() {
  const { theme, toggleTheme } = useStudioTheme("dark");

  return (
    <div className="relative min-h-screen w-full overflow-hidden studio-sweep flex flex-col">
      <TopNavBar
        theme={theme}
        onToggleTheme={toggleTheme}
        qualityLabel="TOPOLOGY"
      />

      <main className="relative z-20 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-10 flex flex-col justify-center gap-6">
        <GlassPanel rounded="2xl" className="p-6 sm:p-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent-cyan/15 border border-accent-cyan/40 text-accent-cyan flex items-center justify-center">
                <Network className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-semibold text-hud-text">
                  IT &amp; Network Infrastructure
                </h1>
                <p className="font-mono text-[11px] text-hud-muted">
                  RACK TOPOLOGY · VLAN DIAGNOSTICS · PATCH PANEL TRACING
                </p>
              </div>
            </div>

            <Link
              href="/"
              className="hud-glass rounded-full px-4 py-2 text-xs font-medium text-hud-text hover:border-accent-cyan/50 hover:text-accent-cyan inline-flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-accent-cyan" aria-hidden="true" />
              <span>Back to 3D Workstation</span>
            </Link>
          </div>

          <p className="text-sm text-hud-secondary leading-relaxed max-w-2xl">
            This domain route is scaffolded in the{" "}
            <code className="font-mono text-xs text-accent-cyan">
              src/features/infrastructure
            </code>{" "}
            feature slice and shares the studio theme and navigation shell. Add
            your R3F rack scene and link-diagnostic catalog here without
            modifying the Computer Hardware slice.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {INFRASTRUCTURE_NODES.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.id}
                  className="p-4 rounded-xl bg-hud-card border border-hud-border flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-sm font-semibold text-hud-text truncate">
                        {node.title}
                      </h2>
                      <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-accent-amber/15 text-accent-amber border border-accent-amber/30 shrink-0">
                        {node.status}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-hud-muted mt-1">
                      {node.spec}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 flex items-center gap-2 font-mono text-[11px] text-hud-muted">
            <Cpu className="w-3.5 h-3.5 text-accent-cyan" aria-hidden="true" />
            <span>Route: /infrastructure · Next.js App Router</span>
          </div>
        </GlassPanel>
      </main>
    </div>
  );
}

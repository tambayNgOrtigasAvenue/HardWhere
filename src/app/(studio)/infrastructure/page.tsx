import type { Metadata } from "next";
import { InfrastructureWorkspace } from "@/features/infrastructure/components/InfrastructureWorkspace";

export const metadata: Metadata = {
  title: "IT & Network Infrastructure — HardWhere",
  description:
    "Interactive rack topology, switch link diagnostics, and network infrastructure visualizer.",
};

export default function InfrastructurePage() {
  return <InfrastructureWorkspace />;
}

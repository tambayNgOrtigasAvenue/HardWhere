export type HardwarePartId =
  | "motherboard"
  | "cpu"
  | "ram"
  | "gpu"
  | "nic"
  | "storage"
  | "psu"
  | "ups"
  | "monitor";

export type PortIndicatorColor = "cyan" | "amber";

export interface HardwarePortSpec {
  name: string;
  pinout: string;
  color: PortIndicatorColor;
}

export interface DiagnosticStep {
  tag: string;
  title: string;
  detail: string;
}

export interface HardwarePartSpec {
  id: HardwarePartId;
  shortLabel: string;
  title: string;
  badge: string;
  bus: string;
  desc: string;
  ports: HardwarePortSpec[];
  steps: DiagnosticStep[];
}

export type HardwareCatalog = Record<HardwarePartId, HardwarePartSpec>;

import type { HardwarePartId } from "@/features/diagnostics/types";

export type ViewMode = "assembled" | "open" | "exploded";

export interface HoveredPartState {
  partId: HardwarePartId;
  clientX: number;
  clientY: number;
}

export interface CameraControlsHandle {
  zoomIn: () => void;
  zoomOut: () => void;
  resetCamera: () => void;
}

export interface CalloutPinConfig {
  id: string;
  label: string;
  world: [number, number, number];
  dx: number;
  dy: number;
  color: "cyan" | "amber";
}

export interface ProjectedPin {
  id: string;
  label: string;
  color: "cyan" | "amber";
  sx: number;
  sy: number;
  lx: number;
  ly: number;
  visible: boolean;
}

export function isValidViewMode(value: string | null): value is ViewMode {
  return value === "assembled" || value === "open" || value === "exploded";
}

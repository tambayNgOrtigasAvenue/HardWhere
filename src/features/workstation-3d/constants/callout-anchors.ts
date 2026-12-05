import type { CalloutPinConfig } from "../types";

/** 3D world-space anchor coordinates projected onto the 2D HUD overlay. */
export const WORKSTATION_CALLOUT_ANCHORS: CalloutPinConfig[] = [
  {
    id: "pcie-gen5",
    label: "PCIEX16_1 GEN5",
    world: [1.1, 1.55, 0.25],
    dx: -75,
    dy: -32,
    color: "cyan",
  },
  {
    id: "ddr5-slots",
    label: "DDR5_A1–B2",
    world: [1.65, 2.35, 0.35],
    dx: 70,
    dy: -46,
    color: "cyan",
  },
  {
    id: "hdmi-21",
    label: "HDMI 2.1",
    world: [-2.4, 1.05, -0.35],
    dx: -70,
    dy: 34,
    color: "amber",
  },
  {
    id: "rj45-lan",
    label: "RJ45 2.5G",
    world: [0.35, 1.1, 0.55],
    dx: -80,
    dy: 28,
    color: "cyan",
  },
  {
    id: "usb-32",
    label: "USB 3.2 Gen2",
    world: [0.35, 2.1, 0.55],
    dx: -85,
    dy: -22,
    color: "cyan",
  },
  {
    id: "iec-c14",
    label: "IEC C14",
    world: [3.15, 0.55, 0.3],
    dx: 68,
    dy: 34,
    color: "amber",
  },
];

import type { HardwareCatalog, HardwarePartId } from "../types";

export const HARDWARE_PART_ORDER: HardwarePartId[] = [
  "motherboard",
  "cpu",
  "ram",
  "gpu",
  "nic",
  "storage",
  "psu",
  "ups",
  "monitor",
];

export const HARDWARE_CATALOG: HardwareCatalog = {
  motherboard: {
    id: "motherboard",
    shortLabel: "Motherboard",
    title: "Motherboard — ATX Z790",
    badge: "INTERNAL PCB",
    bus: "PCIe 5.0 · LGA1700 · DDR5",
    desc: "Multi-layer copper-trace ATX PCB coordinating CPU VRM power delivery, PCIe Gen5 x16 graphics lanes, dual-channel DDR5 memory, M.2 NVMe storage, and rear I/O.",
    ports: [
      { name: "PCIEX16_1 GEN5", pinout: "164-Pin · 128 GB/s", color: "cyan" },
      { name: "DDR5_A1–B2", pinout: "288-Pin · 6000 MT/s", color: "cyan" },
      { name: "USB 3.2 Gen2", pinout: "Type-C 20Gbps + Type-A", color: "amber" },
      { name: "RJ45 2.5G LAN", pinout: "T568B · 2500BASE-T", color: "cyan" },
    ],
    steps: [
      {
        tag: "POWER RAIL",
        title: "Verify 24-Pin ATX & 8-Pin EPS Latches",
        detail:
          "Confirm both motherboard power plugs are seated flush with PSU off.",
      },
      {
        tag: "FIRMWARE",
        title: "Clear CMOS via CR2032 / JBAT1",
        detail:
          "Remove 3V coin cell for 60s if EZ-Debug stalls during POST.",
      },
      {
        tag: "I/O SHIELD",
        title: "Inspect Rear I/O Grounding Tabs",
        detail:
          "Ensure no metallic shield prong is shorting USB 3.2 or RJ45 pins.",
      },
      {
        tag: "STANDOFFS",
        title: "Confirm ATX Brass Standoff Alignment",
        detail:
          "Verify zero stray standoffs contact bare PCB traces underneath.",
      },
    ],
  },
  cpu: {
    id: "cpu",
    shortLabel: "CPU",
    title: "CPU & Tower Cooler",
    badge: "PROCESSOR",
    bus: "LGA1700 · 16-Core · 4-Pin PWM",
    desc: "High-frequency processor seated in LGA1700 socket beneath brushed aluminum fin arrays, copper heatpipes, and a 120mm PWM fan.",
    ports: [
      { name: "LGA1700 Socket", pinout: "1,700 Gold Pads", color: "amber" },
      { name: "CPU_FAN Header", pinout: "4-Pin 12V PWM", color: "cyan" },
    ],
    steps: [
      {
        tag: "THERMAL",
        title: "Inspect Thermal Paste & Mounting Torque",
        detail:
          "Clean with 99% IPA and tighten cooler screws in an alternating X-pattern.",
      },
      {
        tag: "COOLING",
        title: "Verify CPU_FAN 4-Pin PWM Header",
        detail:
          "Confirm tachometer signal on CPU_FAN rather than SYS_FAN.",
      },
      {
        tag: "SOCKET",
        title: "Inspect LGA1700 Pins Under Light",
        detail:
          "Check for bent contact pads if CPU EZ-Debug LED stays red.",
      },
    ],
  },
  ram: {
    id: "ram",
    shortLabel: "RAM",
    title: "DDR5 Memory Modules",
    badge: "VOLATILE RAM",
    bus: "288-Pin DIMM · Dual Channel",
    desc: "Removable DDR5-6000 memory sticks populated in slots A2 and B2 with anodized heatspreaders and cyan telemetry lightbars.",
    ports: [
      { name: "DDR5_A2 / B2", pinout: "288-Pin Keyed Edge", color: "cyan" },
      { name: "PMIC Rail", pinout: "1.1V–1.35V On-DIMM", color: "amber" },
    ],
    steps: [
      {
        tag: "NO POST",
        title: "Reseat Both DIMM Latches",
        detail:
          "Press evenly on both ends until top and bottom retention clips click.",
      },
      {
        tag: "ISOLATION",
        title: "Test Single Stick in Slot A2",
        detail:
          "Boot one module at a time to isolate faulty stick vs channel.",
      },
      {
        tag: "STABILITY",
        title: "Disable XMP & Run MemTest86",
        detail:
          "Test at JEDEC 4800 MT/s to rule out unstable memory overclock.",
      },
    ],
  },
  gpu: {
    id: "gpu",
    shortLabel: "GPU",
    title: "Discrete Graphics Card",
    badge: "PCIe DISPLAY",
    bus: "PCIe 5.0 x16 · 12GB GDDR6X",
    desc: "Dual-fan discrete GPU seated in PCIEX16_1 with copper heatpipes, 8-pin auxiliary power, and multi-display outputs.",
    ports: [
      { name: "HDMI 2.1", pinout: "48Gbps FRL · Pin 1-19", color: "amber" },
      { name: "3x DisplayPort 1.4a", pinout: "32.4Gbps HBR3", color: "cyan" },
      { name: "8-Pin PCIe PWR", pinout: "150W +12V Rail", color: "amber" },
    ],
    steps: [
      {
        tag: "NO VIDEO",
        title: "Connect Monitor to GPU, Not Motherboard",
        detail:
          "Plug HDMI 2.1 or DP 1.4 into the lower horizontal GPU bracket.",
      },
      {
        tag: "POWER",
        title: "Check 8-Pin PCIe Power Latch",
        detail:
          "Verify dedicated PSU cable is fully seated without daisy-chaining.",
      },
      {
        tag: "DRIVER",
        title: "Clean-Install Drivers via DDU",
        detail: "Remove corrupt display driver remnants in Safe Mode.",
      },
    ],
  },
  nic: {
    id: "nic",
    shortLabel: "NIC",
    title: "10GbE Network Card (NIC)",
    badge: "NETWORKING",
    bus: "PCIe 3.0 x4 · Dual RJ45 + SFP+",
    desc: "Dedicated PCIe expansion NIC providing high-throughput copper and fiber connectivity with hardware checksum offload.",
    ports: [
      { name: "RJ45 2.5G / 10G", pinout: "T568B · 8P8C", color: "cyan" },
      { name: "SFP+ 10G Cage", pinout: "LC Optical / DAC", color: "cyan" },
    ],
    steps: [
      {
        tag: "LINK DOWN",
        title: "Check RJ45 Link/Activity LEDs",
        detail:
          "Swap in a certified Cat6A patch cord and test another switch port.",
      },
      {
        tag: "ENUMERATION",
        title: "Verify PCIe Lane Sharing in BIOS",
        detail:
          "Ensure M.2 slots aren't disabling the lower PCIe x4 slot.",
      },
    ],
  },
  storage: {
    id: "storage",
    shortLabel: "Storage",
    title: "NVMe M.2 & SATA Storage",
    badge: "STORAGE",
    bus: "PCIe 4.0 x4 NVMe + SATA 6Gb/s",
    desc: "Primary M.2 2280 NVMe SSD mounted on the motherboard paired with a 3.5-inch SATA drive.",
    ports: [
      { name: "M.2 Key-M", pinout: "PCIe 4.0 x4 · 7.0 GB/s", color: "amber" },
      { name: "SATA 7P + 15P", pinout: "Data + 3.3V/5V/12V", color: "cyan" },
    ],
    steps: [
      {
        tag: "NOT FOUND",
        title: "Check SATA 7-Pin Data & 15-Pin Power",
        detail:
          "Confirm both cables are seated firmly at drive and PSU/board.",
      },
      {
        tag: "HEALTH",
        title: "Inspect S.M.A.R.T. Wear & Temps",
        detail:
          "Check controller temperature and reallocated sector counts.",
      },
    ],
  },
  psu: {
    id: "psu",
    shortLabel: "PSU",
    title: "850W Modular Power Supply",
    badge: "POWER RAIL",
    bus: "ATX 3.0 · 80+ Gold · IEC C14",
    desc: "Fully modular 850W power supply delivering regulated +12V, +5V, and +3.3V rails with braided cables.",
    ports: [
      { name: "IEC C14 Inlet", pinout: "100-240V AC Mains", color: "amber" },
      { name: "24-Pin / EPS / PCIe", pinout: "Modular DC Rails", color: "cyan" },
    ],
    steps: [
      {
        tag: "NO POWER",
        title: "Verify Rear Rocker & Paperclip Test",
        detail:
          "Check rear 'I' switch and test PS_ON green pin to GND.",
      },
      {
        tag: "SAFETY",
        title: "Never Mix Modular Cables",
        detail:
          "Use only cables pin-matched to this exact PSU model.",
      },
    ],
  },
  ups: {
    id: "ups",
    shortLabel: "UPS",
    title: "1500VA Desktop UPS",
    badge: "BACKUP POWER",
    bus: "1500VA / 900W · Sine Wave AVR",
    desc: "Uninterruptible power supply protecting the workstation and monitor with live LCD load telemetry (ONLINE 100%, 240W / 42m, AVR ACTIVE).",
    ports: [
      { name: "4x NEMA 5-15R", pinout: "Battery + Surge", color: "amber" },
      { name: "USB-B Telemetry", pinout: "HID UPS Shutdown", color: "cyan" },
    ],
    steps: [
      {
        tag: "OVERLOAD",
        title: "Keep Load Under 80% Rated Watts",
        detail:
          "Remove high-draw peripherals from battery-backed outlets.",
      },
      {
        tag: "BATTERY",
        title: "Test SLA Cartridge Health",
        detail:
          "Replace 12V sealed lead-acid battery every 3–5 years.",
      },
    ],
  },
  monitor: {
    id: "monitor",
    shortLabel: "Monitor",
    title: '27" Telemetry Monitor',
    badge: "DISPLAY",
    bus: "2560x1440 · 144Hz · IPS",
    desc: "27-inch calibrated studio display showing live CPU TEMP 42°C and DDR5 6000 MT/s telemetry curves.",
    ports: [
      { name: "HDMI 2.1", pinout: "48Gbps Digital Video", color: "amber" },
      { name: "DisplayPort 1.4", pinout: "144Hz Adaptive Sync", color: "cyan" },
    ],
    steps: [
      {
        tag: "NO SIGNAL",
        title: "Cycle OSD Input Source",
        detail:
          "Switch manually between DP 1 and HDMI 1 and reseat cable.",
      },
      {
        tag: "FLICKER",
        title: "Use VESA-Certified DP 1.4 Cable",
        detail:
          "Verify high-bandwidth cable rating for 144Hz refresh.",
      },
    ],
  },
};

export function isValidPartId(value: string | null): value is HardwarePartId {
  return value !== null && value in HARDWARE_CATALOG;
}

import * as THREE from "three";

export interface WorkstationTextures {
  brushedMetal: THREE.CanvasTexture;
  pcb: THREE.CanvasTexture;
  psuBadge: THREE.CanvasTexture;
  monitorTelemetry: THREE.CanvasTexture;
  upsLcd: THREE.CanvasTexture;
}

function makeBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#8a94a6";
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 1800; i += 1) {
      const y = Math.random() * 512;
      const alpha = 0.03 + Math.random() * 0.07;
      ctx.fillStyle =
        Math.random() > 0.5
          ? `rgba(255,255,255,${alpha})`
          : `rgba(15,23,42,${alpha})`;
      ctx.fillRect(0, y, 512, 1);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makePcbTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#0a0f14";
    ctx.fillRect(0, 0, 1024, 1024);

    ctx.strokeStyle = "rgba(56, 189, 248, 0.16)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 42; i += 1) {
      const y = 80 + i * 21;
      ctx.beginPath();
      ctx.moveTo(90, y);
      ctx.lineTo(360 + (i % 5) * 45, y);
      ctx.lineTo(440 + (i % 5) * 45, y + 32);
      ctx.lineTo(860, y + 32);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(217, 119, 6, 0.25)";
    ctx.lineWidth = 3;
    for (let i = 0; i < 14; i += 1) {
      ctx.beginPath();
      ctx.moveTo(140 + i * 24, 120);
      ctx.lineTo(140 + i * 24, 900);
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(148, 163, 184, 0.55)";
    ctx.font = "bold 22px monospace";
    ctx.fillText("HARDWHERE Z790-PRO", 640, 820);
    ctx.font = "14px monospace";
    ctx.fillText("PCIEX16_1 GEN5", 160, 620);
    ctx.fillText("DDR5_A1 A2 B1 B2", 620, 260);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePsuBadgeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#0b1120";
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 248, 120);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 32px monospace";
    ctx.fillText("850W", 24, 56);
    ctx.fillStyle = "#f97316";
    ctx.font = "bold 16px monospace";
    ctx.fillText("80+ GOLD · ATX 3.0", 24, 92);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMonitorTelemetryTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#050b14";
    ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(22, 22, 222, 82);
    ctx.strokeRect(266, 22, 224, 82);
    ctx.fillStyle = "#38bdf8";
    ctx.font = "600 15px monospace";
    ctx.fillText("CPU TEMP 42°C", 36, 48);
    ctx.fillText("DDR5 6000 MT/s", 280, 48);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "13px monospace";
    ctx.fillText("LOAD 24% · 4.8 GHz", 36, 78);
    ctx.fillText("32.0 GB DUAL-CH", 280, 78);
    ctx.strokeStyle = "#1e293b";
    ctx.strokeRect(22, 122, 468, 174);
    ctx.beginPath();
    ctx.moveTo(35, 250);
    ctx.lineTo(110, 215);
    ctx.lineTo(180, 232);
    ctx.lineTo(250, 178);
    ctx.lineTo(330, 198);
    ctx.lineTo(400, 158);
    ctx.lineTo(475, 172);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#f97316";
    ctx.beginPath();
    ctx.arc(475, 172, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeUpsLcdTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#050b14";
    ctx.fillRect(0, 0, 256, 160);
    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 18px monospace";
    ctx.fillText("ONLINE 100%", 52, 46);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 24px monospace";
    ctx.fillText("240W / 42m", 44, 92);
    ctx.fillStyle = "#f97316";
    ctx.font = "bold 16px monospace";
    ctx.fillText("AVR ACTIVE", 68, 128);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWorkstationTextures(): WorkstationTextures {
  return {
    brushedMetal: makeBrushedMetalTexture(),
    pcb: makePcbTexture(),
    psuBadge: makePsuBadgeTexture(),
    monitorTelemetry: makeMonitorTelemetryTexture(),
    upsLcd: makeUpsLcdTexture(),
  };
}

export function disposeWorkstationTextures(textures: WorkstationTextures): void {
  Object.values(textures).forEach((tex) => tex.dispose());
}

import * as THREE from "three";

/**
 * Generates a soft radial glow texture for data packets and ambient particles
 * so points render as smooth luminous orbs rather than hard squares.
 */
export function createGlowParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.25, "rgba(0, 240, 255, 0.85)");
    grad.addColorStop(0.55, "rgba(37, 99, 235, 0.25)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a minimal, futuristic translucent terminal/code HUD panel texture.
 */
export function createTerminalPanelTexture(): THREE.CanvasTexture {
  const width = 320;
  const height = 200;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Dark translucent glass background
    ctx.fillStyle = "rgba(4, 12, 32, 0.82)";
    ctx.fillRect(0, 0, width, height);

    // Subtle border
    ctx.strokeStyle = "rgba(0, 240, 255, 0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, width - 4, height - 4);

    // Header bar
    ctx.fillStyle = "rgba(29, 78, 216, 0.28)";
    ctx.fillRect(2, 2, width - 4, 28);

    // Window status dots
    const dotColors = ["#00f0ff", "#3b82f6", "#1d4ed8"];
    dotColors.forEach((color, idx) => {
      ctx.beginPath();
      ctx.arc(18 + idx * 14, 16, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });

    // Minimal terminal lines (abstracted code + key status)
    ctx.font = "600 13px monospace";
    ctx.fillStyle = "rgba(0, 240, 255, 0.92)";
    ctx.fillText("$ kubectl get pods -A", 16, 54);

    const bars = [
      { y: 74, w: 180, c: "rgba(56, 189, 248, 0.65)", dot: "#00f0ff" },
      { y: 96, w: 230, c: "rgba(59, 130, 246, 0.55)", dot: "#00f0ff" },
      { y: 118, w: 150, c: "rgba(0, 240, 255, 0.5)", dot: "#38bdf8" },
      { y: 140, w: 210, c: "rgba(37, 99, 235, 0.6)", dot: "#00f0ff" },
    ];

    bars.forEach((b) => {
      ctx.beginPath();
      ctx.arc(20, b.y - 4, 3, 0, Math.PI * 2);
      ctx.fillStyle = b.dot;
      ctx.fill();

      ctx.fillStyle = b.c;
      ctx.fillRect(32, b.y - 8, b.w, 7);
    });

    ctx.font = "500 12px monospace";
    ctx.fillStyle = "rgba(148, 163, 184, 0.85)";
    ctx.fillText("DEPLOY: SYNCED  [99.99%]", 16, 174);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a minimal, futuristic telemetry/monitoring HUD panel texture
 * with a clean sparkline and resource utilization bars.
 */
export function createMonitoringPanelTexture(): THREE.CanvasTexture {
  const width = 320;
  const height = 190;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "rgba(4, 12, 32, 0.82)";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(59, 130, 246, 0.48)";
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, width - 4, height - 4);

    // Subtle grid lines
    ctx.strokeStyle = "rgba(59, 130, 246, 0.14)";
    ctx.lineWidth = 1;
    for (let y = 40; y < 140; y += 24) {
      ctx.beginPath();
      ctx.moveTo(16, y);
      ctx.lineTo(width - 16, y);
      ctx.stroke();
    }

    // Header label
    ctx.font = "600 12px monospace";
    ctx.fillStyle = "rgba(0, 240, 255, 0.9)";
    ctx.fillText("CLUSTER TELEMETRY", 16, 24);

    // Sparkline waveform
    const pts = [110, 96, 102, 78, 86, 60, 68, 52, 64, 48, 58, 44];
    ctx.beginPath();
    pts.forEach((py, idx) => {
      const px = 18 + (idx * (width - 36)) / (pts.length - 1);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = "#00f0ff";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Fill under waveform
    ctx.lineTo(width - 18, 134);
    ctx.lineTo(18, 134);
    ctx.closePath();
    const areaGrad = ctx.createLinearGradient(0, 44, 0, 134);
    areaGrad.addColorStop(0, "rgba(0, 240, 255, 0.28)");
    areaGrad.addColorStop(1, "rgba(0, 240, 255, 0)");
    ctx.fillStyle = areaGrad;
    ctx.fill();

    // Bottom resource utilization bars
    const metrics = [
      { x: 18, w: 80, pct: 0.72 },
      { x: 118, w: 80, pct: 0.54 },
      { x: 218, w: 80, pct: 0.86 },
    ];
    metrics.forEach((m) => {
      ctx.fillStyle = "rgba(30, 58, 138, 0.5)";
      ctx.fillRect(m.x, 154, m.w, 8);
      ctx.fillStyle = "#00f0ff";
      ctx.fillRect(m.x, 154, m.w * m.pct, 8);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

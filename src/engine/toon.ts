import * as THREE from "three";

let cachedGradientMap: THREE.DataTexture | null = null;

export function getToonGradientMap(): THREE.DataTexture {
  if (cachedGradientMap) return cachedGradientMap;
  const colors = new Uint8Array([95, 165, 225, 255]);
  const tex = new THREE.DataTexture(colors, 4, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  cachedGradientMap = tex;
  return tex;
}

export type ExpressionKind = "neutral" | "happy" | "shocked" | "scared" | "relief" | "determined" | "angry" | "proud";

export function createFaceTexture(
  expression: ExpressionKind,
  sweat = false
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 256, 256);

  ctx.strokeStyle = "#111111";
  ctx.fillStyle = "#111111";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Eyes
  if (expression === "happy" || expression === "relief") {
    ctx.lineWidth = 10;
    for (const cx of [90, 166]) {
      ctx.beginPath();
      if (expression === "relief") {
        ctx.arc(cx, 114, 16, 0.1 * Math.PI, 0.9 * Math.PI);
      } else {
        ctx.arc(cx, 118, 16, Math.PI, 0);
      }
      ctx.stroke();
    }
  } else if (expression === "shocked" || expression === "scared") {
    for (const cx of [90, 166]) {
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(cx, 112, expression === "scared" ? 25 : 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.arc(cx, 112, expression === "scared" ? 5.5 : 7, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    for (const cx of [90, 166]) {
      ctx.beginPath();
      ctx.ellipse(cx, 112, 11, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(cx - 3, 106, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#111111";
    }
  }

  // Eyebrows
  ctx.lineWidth = 8;
  if (expression === "determined" || expression === "angry") {
    ctx.beginPath();
    ctx.moveTo(68, 82);
    ctx.lineTo(106, 94);
    ctx.moveTo(188, 82);
    ctx.lineTo(150, 94);
    ctx.stroke();
  } else if (expression === "proud") {
    ctx.beginPath();
    ctx.arc(90, 86, 18, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(166, 86, 18, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  } else if (expression === "shocked" || expression === "scared") {
    ctx.beginPath();
    ctx.arc(90, 78, 18, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(166, 78, 18, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (expression === "relief") {
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(90, 90, 15, Math.PI * 1.2, Math.PI * 1.8);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(166, 90, 15, Math.PI * 1.2, Math.PI * 1.8);
    ctx.stroke();
  }

  // Mouth
  ctx.lineWidth = 8;
  if (expression === "happy" || expression === "proud") {
    ctx.fillStyle = "#B91C1C";
    ctx.beginPath();
    ctx.arc(128, 152, expression === "proud" ? 28 : 26, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (expression === "relief") {
    ctx.fillStyle = "#F87171";
    ctx.beginPath();
    ctx.ellipse(128, 160, 22, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (expression === "shocked") {
    ctx.fillStyle = "#111111";
    ctx.beginPath();
    ctx.ellipse(128, 166, 16, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expression === "scared") {
    ctx.fillStyle = "#111111";
    ctx.beginPath();
    ctx.ellipse(128, 168, 26, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(108, 150, 40, 8);
  } else if (expression === "determined" || expression === "angry") {
    ctx.beginPath();
    ctx.moveTo(102, 164);
    ctx.lineTo(154, 160);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(128, 156, 16, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  // Sweat drop(s)
  if (sweat || expression === "scared" || expression === "relief") {
    const drops = expression === "scared" ? [208, 48] : [208];
    for (const dx of drops) {
      ctx.fillStyle = "#60A5FA";
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(dx, 70);
      ctx.quadraticCurveTo(dx + 16, 96, dx, 106);
      ctx.quadraticCurveTo(dx - 16, 96, dx, 70);
      ctx.fill();
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function createSignTexture(
  title: string,
  subtitle = "",
  bg = "#F8FAFC",
  fg = "#0F172A",
  border = "#1E293B"
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = border;
  ctx.lineWidth = 18;
  ctx.strokeRect(9, 9, 494, 238);

  ctx.fillStyle = fg;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "900 54px sans-serif";
  ctx.fillText(title, 256, subtitle ? 102 : 128);

  if (subtitle) {
    ctx.font = "700 32px sans-serif";
    ctx.fillText(subtitle, 256, 168);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

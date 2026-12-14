import * as THREE from "three";

export type FaceMood =
  | "neutral"
  | "happy"
  | "smug"
  | "shocked"
  | "angry"
  | "sweat"
  | "glare";

const texCache = new Map<string, THREE.CanvasTexture>();

const makeCanvasTex = (key: string, w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void): THREE.CanvasTexture => {
  const existing = texCache.get(key);
  if (existing) return existing;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  draw(ctx);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  texCache.set(key, tex);
  return tex;
};

export const getFaceTexture = (mood: FaceMood): THREE.CanvasTexture =>
  makeCanvasTex(`face:${mood}`, 256, 256, (ctx) => {
    ctx.clearRect(0, 0, 256, 256);
    ctx.strokeStyle = "#111827";
    ctx.fillStyle = "#111827";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Eyes
    if (mood === "shocked") {
      for (const x of [86, 170]) {
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(x, 112, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.fillStyle = "#111827";
        ctx.beginPath();
        ctx.arc(x, 112, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      // Open O mouth
      ctx.fillStyle = "#991B1B";
      ctx.beginPath();
      ctx.ellipse(128, 176, 20, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 7;
      ctx.stroke();
      // Raised brows
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(86, 74, 18, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(170, 74, 18, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    } else if (mood === "angry" || mood === "glare") {
      // Narrow glaring eyes
      for (const x of [86, 170]) {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(x - 20, 102, 40, 18);
        ctx.lineWidth = 6;
        ctx.strokeRect(x - 20, 102, 40, 18);
        ctx.fillStyle = "#111827";
        ctx.beginPath();
        ctx.arc(x, 112, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      // Slanted brows
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(60, 82);
      ctx.lineTo(110, 98);
      ctx.moveTo(196, 82);
      ctx.lineTo(146, 98);
      ctx.stroke();
      // Flat disappointed / stern mouth
      ctx.lineWidth = 8;
      ctx.beginPath();
      if (mood === "glare") {
        ctx.moveTo(96, 174);
        ctx.lineTo(160, 174);
      } else {
        ctx.moveTo(94, 182);
        ctx.quadraticCurveTo(128, 160, 162, 182);
      }
      ctx.stroke();
    } else if (mood === "sweat") {
      // Wide nervous eyes
      for (const x of [86, 170]) {
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(x, 116, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.fillStyle = "#111827";
        ctx.beginPath();
        ctx.arc(x, 118, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      // Wavy nervous mouth
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(92, 176);
      ctx.bezierCurveTo(106, 164, 120, 188, 128, 176);
      ctx.bezierCurveTo(136, 164, 150, 188, 164, 176);
      ctx.stroke();
      // Sweat drop
      ctx.fillStyle = "#38BDF8";
      ctx.beginPath();
      ctx.moveTo(212, 62);
      ctx.quadraticCurveTo(228, 92, 212, 102);
      ctx.quadraticCurveTo(196, 92, 212, 62);
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.stroke();
    } else if (mood === "happy" || mood === "smug") {
      // Friendly dot eyes
      for (const x of [86, 170]) {
        ctx.beginPath();
        ctx.arc(x, 114, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(x - 4, 110, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#111827";
      }
      ctx.lineWidth = 8;
      ctx.beginPath();
      if (mood === "happy") {
        ctx.arc(128, 154, 34, 0.15 * Math.PI, 0.85 * Math.PI);
      } else {
        ctx.moveTo(98, 168);
        ctx.quadraticCurveTo(138, 182, 166, 154);
      }
      ctx.stroke();
    } else {
      // Neutral
      for (const x of [86, 170]) {
        ctx.beginPath();
        ctx.arc(x, 116, 11, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(104, 170);
      ctx.lineTo(152, 170);
      ctx.stroke();
    }
  });

export const getSignTexture = (
  text: string,
  opts: { bg: string; fg: string; border?: string; sub?: string }
): THREE.CanvasTexture =>
  makeCanvasTex(`sign:${text}:${opts.bg}:${opts.fg}:${opts.sub ?? ""}`, 512, 256, (ctx) => {
    ctx.fillStyle = opts.bg;
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = opts.border ?? "#111827";
    ctx.lineWidth = 18;
    ctx.strokeRect(9, 9, 494, 238);

    ctx.fillStyle = opts.fg;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "900 68px sans-serif";
    ctx.fillText(text, 256, opts.sub ? 105 : 128, 450);

    if (opts.sub) {
      ctx.font = "800 38px sans-serif";
      ctx.fillText(opts.sub, 256, 180, 440);
    }
  });

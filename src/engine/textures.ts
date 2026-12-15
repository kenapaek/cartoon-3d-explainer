import * as THREE from "three";

export type FaceMood =
  | "neutral"
  | "happy"
  | "smug"
  | "shocked"
  | "angry"
  | "sweat"
  | "glare"
  | "blink"
  | "talk";

const texCache = new Map<string, THREE.CanvasTexture>();

const makeCanvasTex = (
  key: string,
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
  repeat?: [number, number]
): THREE.CanvasTexture => {
  const existing = texCache.get(key);
  if (existing) return existing;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  draw(ctx);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  tex.needsUpdate = true;
  texCache.set(key, tex);
  return tex;
};

export const getFaceTexture = (mood: FaceMood): THREE.CanvasTexture =>
  makeCanvasTex(`face_v2:${mood}`, 256, 256, (ctx) => {
    ctx.clearRect(0, 0, 256, 256);
    ctx.strokeStyle = "#111827";
    ctx.fillStyle = "#111827";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (mood === "blink") {
      ctx.lineWidth = 8;
      for (const x of [86, 170]) {
        ctx.beginPath();
        ctx.moveTo(x - 16, 114);
        ctx.quadraticCurveTo(x, 124, x + 16, 114);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(104, 170);
      ctx.quadraticCurveTo(128, 178, 152, 170);
      ctx.stroke();
      return;
    }

    if (mood === "shocked") {
      for (const x of [86, 170]) {
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(x, 110, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.fillStyle = "#111827";
        ctx.beginPath();
        ctx.arc(x, 110, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#991B1B";
      ctx.beginPath();
      ctx.ellipse(128, 176, 19, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(86, 72, 18, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(170, 72, 18, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    } else if (mood === "angry" || mood === "glare") {
      for (const x of [86, 170]) {
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.ellipse(x, 112, 20, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = "#111827";
        ctx.beginPath();
        ctx.arc(x, 113, 6.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(62, 84);
      ctx.lineTo(108, 98);
      ctx.moveTo(194, 84);
      ctx.lineTo(148, 98);
      ctx.stroke();
      ctx.lineWidth = 8;
      ctx.beginPath();
      if (mood === "glare") {
        ctx.moveTo(98, 174);
        ctx.lineTo(158, 174);
      } else {
        ctx.moveTo(94, 182);
        ctx.quadraticCurveTo(128, 160, 162, 182);
      }
      ctx.stroke();
    } else if (mood === "sweat") {
      for (const x of [86, 170]) {
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(x, 116, 19, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 6.5;
        ctx.stroke();
        ctx.fillStyle = "#111827";
        ctx.beginPath();
        ctx.arc(x, 118, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      // Worried brows
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(64, 92);
      ctx.lineTo(104, 82);
      ctx.moveTo(192, 92);
      ctx.lineTo(152, 82);
      ctx.stroke();
      // Wavy mouth
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(94, 176);
      ctx.bezierCurveTo(108, 164, 120, 186, 128, 176);
      ctx.bezierCurveTo(136, 164, 150, 186, 162, 176);
      ctx.stroke();
      // Sweat drop
      ctx.fillStyle = "#38BDF8";
      ctx.beginPath();
      ctx.moveTo(212, 62);
      ctx.quadraticCurveTo(228, 92, 212, 104);
      ctx.quadraticCurveTo(196, 92, 212, 62);
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.stroke();
    } else if (mood === "smug") {
      // Half-lidded confident smug eyes (Brad style!)
      for (const x of [86, 170]) {
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(x, 114, 15, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = "#111827";
        ctx.beginPath();
        ctx.arc(x + 2, 119, 5.5, 0, Math.PI * 2);
        ctx.fill();
        // Flat top lid
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(x - 19, 108);
        ctx.lineTo(x + 19, 108);
        ctx.stroke();
      }
      // Asymmetric raised brow + smirk
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(68, 90);
      ctx.quadraticCurveTo(86, 84, 104, 90);
      ctx.moveTo(152, 84);
      ctx.quadraticCurveTo(170, 74, 190, 84);
      ctx.stroke();
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(98, 168);
      ctx.quadraticCurveTo(138, 184, 166, 154);
      ctx.stroke();
    } else if (mood === "happy" || mood === "talk") {
      for (const x of [86, 170]) {
        ctx.fillStyle = "#111827";
        ctx.beginPath();
        ctx.ellipse(x, 112, 9, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(x - 3, 107, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      // Friendly arched brows
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(86, 86, 16, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(170, 86, 16, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();

      if (mood === "talk") {
        ctx.fillStyle = "#991B1B";
        ctx.beginPath();
        ctx.ellipse(128, 168, 22, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 7;
        ctx.stroke();
      } else {
        // Big cheerful open D-smile
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.moveTo(94, 156);
        ctx.lineTo(162, 156);
        ctx.quadraticCurveTo(162, 192, 128, 192);
        ctx.quadraticCurveTo(94, 192, 94, 156);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 7;
        ctx.stroke();
      }
    } else {
      // Neutral
      for (const x of [86, 170]) {
        ctx.fillStyle = "#111827";
        ctx.beginPath();
        ctx.ellipse(x, 114, 8.5, 11.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(x - 2.5, 110, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(104, 170);
      ctx.quadraticCurveTo(128, 174, 152, 170);
      ctx.stroke();
    }
  });

export const getSignTexture = (
  text: string,
  opts: { bg: string; fg: string; border?: string; sub?: string }
): THREE.CanvasTexture =>
  makeCanvasTex(`sign:${text}:${opts.bg}:${opts.fg}:${opts.border ?? ""}:${opts.sub ?? ""}`, 512, 256, (ctx) => {
    ctx.fillStyle = opts.bg;
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = opts.border ?? "#111827";
    ctx.lineWidth = 18;
    ctx.strokeRect(9, 9, 494, 238);

    ctx.fillStyle = opts.fg;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "900 66px sans-serif";
    ctx.fillText(text, 256, opts.sub ? 102 : 128, 450);

    if (opts.sub) {
      ctx.font = "800 36px sans-serif";
      ctx.fillText(opts.sub, 256, 180, 440);
    }
  });

export const getShirtTexture = (
  style: "striped_polo" | "suit_tie" | "solid",
  primary: string,
  stripeColor = "#FACC15"
): THREE.CanvasTexture =>
  makeCanvasTex(`shirt:${style}:${primary}:${stripeColor}`, 256, 256, (ctx) => {
    ctx.fillStyle = primary;
    ctx.fillRect(0, 0, 256, 256);

    if (style === "striped_polo") {
      ctx.fillStyle = stripeColor;
      for (let y = 16; y < 256; y += 44) {
        ctx.fillRect(0, y, 256, 18);
      }
    } else if (style === "suit_tie") {
      // White dress shirt V on front center (u ~ 0.25..0.5 and around front)
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.moveTo(96, 0);
      ctx.lineTo(160, 0);
      ctx.lineTo(128, 128);
      ctx.closePath();
      ctx.fill();
      // Red necktie
      ctx.fillStyle = "#DC2626";
      ctx.beginPath();
      ctx.moveTo(120, 8);
      ctx.lineTo(136, 8);
      ctx.lineTo(140, 108);
      ctx.lineTo(128, 134);
      ctx.lineTo(116, 108);
      ctx.closePath();
      ctx.fill();
      // Suit lapels
      ctx.strokeStyle = "#0F172A";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(96, 0);
      ctx.lineTo(128, 130);
      ctx.lineTo(160, 0);
      ctx.stroke();
    }
  });

export const getPlazaTileTexture = (repeat: [number, number] = [12, 12]): THREE.CanvasTexture =>
  makeCanvasTex(`plaza:${repeat.join("x")}`, 256, 256, (ctx) => {
    ctx.fillStyle = "#CBD5E1";
    ctx.fillRect(0, 0, 256, 256);
    const colors = ["#CBD5E1", "#DCE3EC", "#B8C4D4", "#D4DCE6"];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        ctx.fillStyle = colors[(r * 3 + c) % colors.length];
        ctx.fillRect(c * 64 + 3, r * 64 + 3, 58, 58);
      }
    }
  }, repeat);

export const getAsphaltTexture = (repeat: [number, number] = [10, 10]): THREE.CanvasTexture =>
  makeCanvasTex(`asphalt:${repeat.join("x")}`, 256, 256, (ctx) => {
    ctx.fillStyle = "#334155";
    ctx.fillRect(0, 0, 256, 256);
    // Subtle deterministic asphalt speckles
    for (let i = 0; i < 600; i++) {
      const x = (i * 73) % 256;
      const y = (i * 137) % 256;
      ctx.fillStyle = i % 2 === 0 ? "#475569" : "#1E293B";
      ctx.fillRect(x, y, 3, 3);
    }
  }, repeat);

export const getWoodTexture = (base = "#B45309"): THREE.CanvasTexture =>
  makeCanvasTex(`wood:${base}`, 256, 256, (ctx) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "rgba(0,0,0,0.16)";
    for (let y = 0; y < 256; y += 32) {
      ctx.fillRect(0, y, 256, 4);
    }
    ctx.strokeStyle = "rgba(0,0,0,0.1)";
    ctx.lineWidth = 2;
    for (let y = 12; y < 256; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(80, y + 6, 170, y - 6, 256, y);
      ctx.stroke();
    }
  });

export const getBrickFacadeTexture = (brickColor = "#C2410C"): THREE.CanvasTexture =>
  makeCanvasTex(`facade:${brickColor}`, 512, 512, (ctx) => {
    ctx.fillStyle = brickColor;
    ctx.fillRect(0, 0, 512, 512);
    // Subtle brick courses
    ctx.fillStyle = "rgba(0,0,0,0.12)";
    for (let y = 0; y < 512; y += 24) {
      ctx.fillRect(0, y, 512, 3);
    }
    // Framed glass windows (3 cols x 2 rows)
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        const wx = 44 + col * 152;
        const wy = 56 + row * 210;
        ctx.fillStyle = "#1E293B";
        ctx.fillRect(wx - 8, wy - 8, 120, 148);
        ctx.fillStyle = "#7DD3FC";
        ctx.fillRect(wx, wy, 104, 132);
        // Window reflection sheen
        ctx.fillStyle = "rgba(255,255,255,0.4)";
        ctx.beginPath();
        ctx.moveTo(wx + 8, wy + 8);
        ctx.lineTo(wx + 48, wy + 8);
        ctx.lineTo(wx + 8, wy + 76);
        ctx.closePath();
        ctx.fill();
        // Mullion cross
        ctx.fillStyle = "#1E293B";
        ctx.fillRect(wx + 49, wy, 6, 132);
        ctx.fillRect(wx, wy + 62, 104, 6);
      }
    }
  });

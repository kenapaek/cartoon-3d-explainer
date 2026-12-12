import * as THREE from "three";

const cache = new Map<string, THREE.CanvasTexture>();

export function getWoodTexture(baseHex = "#78350F", grainHex = "#451A03"): THREE.CanvasTexture {
  const key = `wood-${baseHex}-${grainHex}`;
  if (cache.has(key)) return cache.get(key)!;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = grainHex;
  for (let y = 0; y < 256; y += 16) {
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, y + (y % 32 === 0 ? 2 : -2));
    ctx.bezierCurveTo(85, y + 5, 170, y - 5, 256, y);
    ctx.stroke();
  }
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  cache.set(key, tex);
  return tex;
}

export function getGrassTexture(): THREE.CanvasTexture {
  const key = "grass";
  if (cache.has(key)) return cache.get(key)!;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#4D7C0F";
  ctx.fillRect(0, 0, 256, 256);
  const shades = ["#65A30D", "#84CC16", "#3F6212"];
  for (let i = 0; i < 450; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    ctx.fillStyle = shades[i % shades.length];
    ctx.fillRect(x, y, 3, 10);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 20);
  cache.set(key, tex);
  return tex;
}

export function getBallastTexture(): THREE.CanvasTexture {
  const key = "ballast-pebble-v2";
  if (cache.has(key)) return cache.get(key)!;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#78716C";
  ctx.fillRect(0, 0, 256, 256);
  const tones = ["#A8A29E", "#D6D3D1", "#57534E", "#8B857E", "#E7E5E4"];
  for (let i = 0; i < 280; i++) {
    const x = (i * 53 + (i % 7) * 11) % 256;
    const y = (i * 97 + (i % 5) * 13) % 256;
    const rx = 5 + (i % 5);
    const ry = 4 + ((i * 3) % 4);
    const rot = ((i * 19) % 314) / 100;
    // Shadow rim
    ctx.fillStyle = "#292524";
    ctx.beginPath();
    ctx.ellipse(x + 1, y + 1.5, rx + 0.8, ry + 0.8, rot, 0, Math.PI * 2);
    ctx.fill();
    // Pebble body
    ctx.fillStyle = tones[i % tones.length];
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    ctx.fill();
    // Top highlight dot
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.beginPath();
    ctx.ellipse(x - 1.2, y - 1.2, rx * 0.4, ry * 0.35, rot, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 36);
  cache.set(key, tex);
  return tex;
}

export function getRivetedIronTexture(): THREE.CanvasTexture {
  const key = "iron";
  if (cache.has(key)) return cache.get(key)!;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#94A3B8";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "#1E293B";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 252, 252);
  ctx.fillStyle = "#94A3B8";
  for (let x = 16; x < 256; x += 32) {
    for (const y of [14, 242]) {
      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  cache.set(key, tex);
  return tex;
}

export function getElephantSkinTexture(): THREE.CanvasTexture {
  const key = "elephant-skin";
  if (cache.has(key)) return cache.get(key)!;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#CBD5E1";
  ctx.fillRect(0, 0, 256, 256);
  // Very subtle tonal hide variation (no high-contrast spots)
  ctx.fillStyle = "rgba(148, 163, 184, 0.25)";
  for (let i = 0; i < 14; i++) {
    const x = (i * 67) % 256;
    const y = (i * 113) % 256;
    ctx.beginPath();
    ctx.ellipse(x, y, 24, 14, (i % 3) * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Subtle curved skin crease lines
  ctx.strokeStyle = "rgba(71, 85, 105, 0.28)";
  ctx.lineWidth = 2;
  for (let y = 24; y < 256; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(85, y + 6, 170, y - 6, 256, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  cache.set(key, tex);
  return tex;
}

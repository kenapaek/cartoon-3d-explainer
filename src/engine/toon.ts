import * as THREE from "three";

let cachedGradient: THREE.DataTexture | null = null;

/** 3-band crisp cel-shading gradient map for MeshToonMaterial. */
export const getToonGradientMap = (): THREE.DataTexture => {
  if (cachedGradient) return cachedGradient;
  const data = new Uint8Array([
    115, 115, 115, 255,
    195, 195, 195, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  cachedGradient = tex;
  return tex;
};

export const OUTLINE_COLOR = "#111827";
export const OUTLINE_SCALE = 1.045;

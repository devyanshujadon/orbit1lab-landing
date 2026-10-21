"use client";

import { useEffect, useRef } from "react";

type Variant = "day" | "dusk" | "haze";

type RGB = [number, number, number];

interface Scene {
  skyTop: string;
  skyBottom: string;
  cloud: string;
  cloudShade: string;
  groundNear: string;
  groundFar: string;
  tree: string;
  horizon: number;
  cloudY: number;
  cloudSpread: number;
  trees: number;
}

const SCENES: Record<Variant, Scene> = {
  day: {
    skyTop: "#5a87bb",
    skyBottom: "#c3d3df",
    cloud: "#f1f2ee",
    cloudShade: "#c4cfd8",
    groundNear: "#4c6d32",
    groundFar: "#88a35a",
    tree: "#2d4a2a",
    horizon: 0.72,
    cloudY: 0.3,
    cloudSpread: 0.32,
    trees: 3,
  },
  dusk: {
    skyTop: "#0b2440",
    skyBottom: "#2d5f80",
    cloud: "#d9a070",
    cloudShade: "#7c6a62",
    groundNear: "#121f14",
    groundFar: "#324e2c",
    tree: "#0d1912",
    horizon: 0.74,
    cloudY: 0.48,
    cloudSpread: 0.22,
    trees: 3,
  },
  haze: {
    skyTop: "#c6d0cf",
    skyBottom: "#e7e6dc",
    cloud: "#f4f2e8",
    cloudShade: "#d5dacd",
    groundNear: "#97a98c",
    groundFar: "#bdc8ad",
    tree: "#aab9a5",
    horizon: 0.82,
    cloudY: 0.4,
    cloudSpread: 0.3,
    trees: 0,
  },
};

const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36,
  14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23,
  61, 29, 53, 21,
];

const hex = (h: string): RGB => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16),
];
const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const smooth = (a: number, b: number, t: number) => {
  const x = clamp01((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};

function hash(i: number, j: number, seed: number) {
  const s = Math.sin(i * 127.1 + j * 311.7 + seed * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

function noise(x: number, y: number, seed: number) {
  const i = Math.floor(x);
  const j = Math.floor(y);
  const fx = x - i;
  const fy = y - j;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const a = hash(i, j, seed);
  const b = hash(i + 1, j, seed);
  const c = hash(i, j + 1, seed);
  const d = hash(i + 1, j + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number, seed: number) {
  let sum = 0;
  let amp = 0.5;
  for (let o = 0; o < 5; o++) {
    sum += amp * noise(x, y, seed + o * 13);
    x *= 2.03;
    y *= 2.03;
    amp *= 0.5;
  }
  return sum;
}

function render(canvas: HTMLCanvasElement, scene: Scene, seed: number) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext("2d");
  if (!ctx || !w || !h) return;

  const skyTop = hex(scene.skyTop);
  const skyBottom = hex(scene.skyBottom);
  const cloud = hex(scene.cloud);
  const cloudShade = hex(scene.cloudShade);
  const near = hex(scene.groundNear);
  const far = hex(scene.groundFar);
  const tree = hex(scene.tree);

  // Limited palette: the scene colours plus their midpoints.
  const base = [skyTop, skyBottom, cloud, cloudShade, near, far, tree];
  const palette: RGB[] = [...base];
  for (let i = 0; i < base.length; i++)
    for (let j = i + 1; j < base.length; j++) palette.push(mix(base[i], base[j], 0.5));

  const aspect = w / h;
  // Slim cypresses clustered at the edges, leaving the middle open.
  const trees = Array.from({ length: scene.trees }, (_, k) => ({
    x: k % 2 ? 0.9 + hash(k, 1, seed) * 0.08 : 0.02 + hash(k, 2, seed) * 0.08,
    width: (0.01 + hash(k, 3, seed) * 0.012) / Math.max(1, aspect * 0.8),
    top: 0.3 + hash(k, 4, seed) * 0.25,
  }));

  const img = ctx.createImageData(w, h);
  const data = img.data;

  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      let c: RGB = mix(skyTop, skyBottom, Math.pow(v, 0.85));

      const n = fbm(u * 3.2 * aspect * 0.6 + seed, v * 6, seed);
      const band = 1 - Math.abs(v - scene.cloudY) / scene.cloudSpread;
      const mask = smooth(0.5, 0.72, n * clamp01(band + 0.35));
      if (mask > 0) {
        const lit = smooth(0.2, 0.9, 1 - (v - scene.cloudY + scene.cloudSpread) / (scene.cloudSpread * 2));
        c = mix(c, mix(cloudShade, cloud, lit), mask);
      }

      const hz =
        scene.horizon + 0.035 * Math.sin(u * 5 + seed) + 0.06 * (fbm(u * 2.5, seed, seed + 7) - 0.5);
      if (v > hz) {
        const t = (v - hz) / (1 - hz);
        const grass = fbm(u * 40, v * 14, seed + 3);
        c = mix(far, near, clamp01(t * 1.3 + (grass - 0.5) * 0.5));
      }

      for (const tr of trees) {
        if (v < tr.top || v > hz + 0.02) continue;
        const k = (v - tr.top) / (hz - tr.top);
        const half = tr.width * Math.sqrt(clamp01(k)) * (0.75 + 0.25 * fbm(u * 60, v * 60, seed));
        if (Math.abs(u - tr.x) < half) c = mix(tree, near, fbm(u * 50, v * 30, seed + 9) * 0.5);
      }

      const threshold = (BAYER[(y & 7) * 8 + (x & 7)] / 64 - 0.5) * 30;
      const r = c[0] + threshold;
      const g = c[1] + threshold;
      const b = c[2] + threshold;
      let best = palette[0];
      let bestD = Infinity;
      for (const p of palette) {
        const d = (p[0] - r) ** 2 + (p[1] - g) ** 2 + (p[2] - b) ** 2;
        if (d < bestD) {
          bestD = d;
          best = p;
        }
      }
      const i = (y * w + x) * 4;
      data[i] = best[0];
      data[i + 1] = best[1];
      data[i + 2] = best[2];
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

/** Procedural dithered landscape, drawn at low resolution and scaled up. */
export default function DitherScene({
  variant = "day",
  seed = 1,
  pixel = 2,
  className = "",
}: {
  variant?: Variant;
  seed?: number;
  pixel?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let frame = 0;
    let lastW = 0;
    let lastH = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.ceil(rect.width / pixel));
      const h = Math.max(1, Math.ceil(rect.height / pixel));
      if (w === lastW && h === lastH) return;
      lastW = w;
      lastH = h;
      canvas.width = w;
      canvas.height = h;
      render(canvas, SCENES[variant], seed);
    };

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    });
    ro.observe(canvas);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [variant, seed, pixel]);

  return <canvas ref={ref} aria-hidden className={`pixelated block h-full w-full ${className}`} />;
}

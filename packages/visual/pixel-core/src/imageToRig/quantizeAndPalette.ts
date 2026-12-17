import { hexToRGBA } from "../cqPixelEngine.js";
import { clamp } from "../palettes.js";
import type { CqPaletteEntry } from "../types.js";
import { colorDistSq, KEY_POOL, type RgbTriple, rgbToHex } from "./types.js";

/**
 * 2) Deterministic color quantization (5-bit histogram bucketing + farthest-point K-Means++ + 6 weighted iterations).
 */
export function quantizeColors(pixels: readonly RgbTriple[], maxColors = 16): RgbTriple[] {
  if (!pixels.length) return [];
  const kMax = clamp(Math.round(maxColors || 16), 4, KEY_POOL.length);

  const buckets = new Map<number, { r: number; g: number; b: number; count: number }>();
  for (let i = 0; i < pixels.length; i++) {
    const p = pixels[i];
    if (!p) continue;
    const key = ((p[0] >> 3) << 10) | ((p[1] >> 3) << 5) | (p[2] >> 3);
    let entry = buckets.get(key);
    if (!entry) {
      entry = { r: 0, g: 0, b: 0, count: 0 };
      buckets.set(key, entry);
    }
    entry.r += p[0];
    entry.g += p[1];
    entry.b += p[2];
    entry.count++;
  }

  const samples: Array<[number, number, number, number]> = Array.from(buckets.values()).map((e) => [
    e.r / e.count,
    e.g / e.count,
    e.b / e.count,
    e.count,
  ]);
  samples.sort((a, b) => b[3] - a[3]);

  if (samples.length <= kMax) {
    return samples.map((s) => [Math.round(s[0]), Math.round(s[1]), Math.round(s[2])]);
  }

  const firstSample = samples[0];
  if (!firstSample) return [];
  const centers: Array<[number, number, number]> = [
    [firstSample[0], firstSample[1], firstSample[2]],
  ];
  while (centers.length < kMax) {
    let bestIdx = -1;
    let bestScore = -1;
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      if (!s) continue;
      let minD = Infinity;
      for (let c = 0; c < centers.length; c++) {
        const ctr = centers[c];
        if (!ctr) continue;
        const d = colorDistSq(s[0], s[1], s[2], ctr[0], ctr[1], ctr[2]);
        if (d < minD) minD = d;
      }
      const score = minD * Math.sqrt(s[3]);
      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }
    if (bestIdx < 0) break;
    const chosen = samples[bestIdx];
    if (!chosen) break;
    centers.push([chosen[0], chosen[1], chosen[2]]);
  }

  for (let iter = 0; iter < 6; iter++) {
    const sums: Array<[number, number, number, number]> = centers.map(() => [0, 0, 0, 0]);
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      if (!s) continue;
      let bestC = 0;
      let minD = Infinity;
      for (let c = 0; c < centers.length; c++) {
        const ctr = centers[c];
        if (!ctr) continue;
        const d = colorDistSq(s[0], s[1], s[2], ctr[0], ctr[1], ctr[2]);
        if (d < minD) {
          minD = d;
          bestC = c;
        }
      }
      const acc = sums[bestC];
      if (acc) {
        acc[0] += s[0] * s[3];
        acc[1] += s[1] * s[3];
        acc[2] += s[2] * s[3];
        acc[3] += s[3];
      }
    }
    for (let c = 0; c < centers.length; c++) {
      const acc = sums[c];
      const ctr = centers[c];
      if (acc && ctr && acc[3] > 0) {
        ctr[0] = acc[0] / acc[3];
        ctr[1] = acc[1] / acc[3];
        ctr[2] = acc[2] / acc[3];
      }
    }
  }

  return centers.map((c) => [Math.round(c[0]), Math.round(c[1]), Math.round(c[2])]);
}

/**
 * Derive matching MVU print-style palette from RGB palette entries.
 */
export function buildMvuPaletteFromColors(
  palette: Record<string, CqPaletteEntry>,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, info] of Object.entries(palette)) {
    const [r, g, b] = hexToRGBA(info.hex);
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const sat = maxC > 0 ? (maxC - minC) / maxC : 0;
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    if (sat > 0.36) {
      if (r > g + 40 && r > b + 40) out[k] = lum > 0.45 ? "#d93848" : "#7a1c28";
      else if (b > r + 35) out[k] = lum > 0.5 ? "#3ab4d6" : "#174e66";
      else out[k] = lum > 0.55 ? "#e0aa45" : "#734c18";
    } else {
      const v = clamp(Math.round(lum * 225 + 16), 16, 238);
      out[k] = rgbToHex(v, v, clamp(v + 4, 0, 245));
    }
  }
  return out;
}

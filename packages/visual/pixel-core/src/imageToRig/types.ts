import { clamp } from "../palettes.js";
import type { CqRig, OutlineMode } from "../types.js";

export const CONVERTER_VER = "2.6.0-semantic-6slot";
export const KEY_POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export type RgbaBuffer = Uint8Array | Uint8ClampedArray;
export type RgbTriple = [number, number, number];
export type BgMode = "auto" | "alpha" | "none";
export type SplitMode = "semantic_cq" | "skeletal_3" | "single";

export interface PixelGridDetectionOptions {
  scales?: readonly number[];
  minScore?: number;
}

export interface PixelGridDetectionResult {
  scale: number;
  phaseX: number;
  phaseY: number;
  score: number;
  logicalW: number;
  logicalH: number;
}

export interface CroppedSubGrid {
  grid: string[];
  worldX: number;
  worldY: number;
}

export interface SemanticAssignedColor {
  channel: string;
  h: number;
  s: number;
  l: number;
}

export interface SpatialSemanticsResult {
  faceBox?: { minX: number; maxX: number; minY: number; maxY: number } | null;
  assigned: Map<string, SemanticAssignedColor>;
  colors?: { hair?: string | null };
}

export interface ImageToRigSemanticCodec {
  analyzeRigSpatialSemantics(rig: CqRig): SpatialSemanticsResult | null;
}

export interface QuantizeAndSplitOptions {
  gridSize?: number | "auto" | null;
  maxColors?: number | "auto" | null;
  bgMode?: BgMode;
  bgTolerance?: number;
  splitMode?: SplitMode;
  outlineMode?: OutlineMode;
  name?: string;
  pixelSnap?: boolean;
  codec?: ImageToRigSemanticCodec | null;
  now?: () => number;
}

export interface ImageToRigStats {
  srcW: number;
  srcH: number;
  gridSize: number;
  logicalW: number;
  logicalH: number;
  detectedScale: number;
  gridScore: number;
  samplingMode: string;
  exactPalettePreserved: boolean;
  colorCount: number;
  layerCount: number;
  splitMode: SplitMode;
}

export interface QuantizeAndSplitResult {
  rig: CqRig;
  stats: ImageToRigStats;
}

export function rgbToHex(r: number, g: number, b: number): string {
  const h = (n: number): string => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
  return `#${h(r)}${h(g)}${h(b)}`;
}

export function colorDistSq(
  r1: number,
  g1: number,
  b1: number,
  r2: number,
  g2: number,
  b2: number,
): number {
  const dr = r1 - r2;
  const dg = g1 - g2;
  const db = b1 - b2;
  return 0.3 * dr * dr + 0.59 * dg * dg + 0.11 * db * db;
}

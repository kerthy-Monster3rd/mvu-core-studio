import { clamp } from "../palettes.js";
import type {
  BoneRole,
  CqColorRamp,
  CqLayer,
  CqPaletteMap,
  OutlineMode,
  PixelGrid,
  RgbaTuple,
} from "../types.js";

export const CQ_ENGINE_VERSION = "2.8.1";

export const VALID_OUTLINES: readonly OutlineMode[] = ["none", "cq02", "px1", "selout", "rim"];

export const VALID_BONE_ROLES: readonly BoneRole[] = [
  "head",
  "body",
  "wing_l",
  "wing_r",
  "arm",
  "weapon",
  "leg",
  "prop",
  "cape",
  "hair",
  "accessory",
  "static",
];

export const VALID_BONE_ROLE_SET = new Set<string>(VALID_BONE_ROLES);

export const VALID_OUTLINE_SET = new Set<string>(VALID_OUTLINES);

export const VALID_AUTO_ANIMS = new Set<string>([
  "sheen_sweep",
  "flicker",
  "pulse_expand",
  "jitter_arc",
  "spin_slash",
]);

export const VALID_BLEND_SET = new Set<string>(["normal", "add", "screen"]);

export function finiteNum(val: unknown, fallback: number): number {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

export function cloneData<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T;
}

export function isEmptyToken(tok: string | null | undefined): boolean {
  return tok === undefined || tok === null || tok === "" || tok === ".";
}

export function isDirectHexToken(tok: string): boolean {
  return tok.length >= 4 && tok.charCodeAt(0) === 35;
}

export function getGridDims(grid: PixelGrid | undefined | null): { gw: number; gh: number } {
  if (!Array.isArray(grid) || grid.length === 0) return { gw: 0, gh: 0 };
  let gw = 0;
  for (let r = 0; r < grid.length; r++) {
    const row = grid[r];
    if (typeof row === "string" || Array.isArray(row)) {
      if (row.length > gw) gw = row.length;
    }
  }
  return { gw, gh: grid.length };
}

export function readGridCell(grid: PixelGrid, r: number, c: number): string {
  const row = grid[r];
  if (typeof row === "string") return c >= 0 && c < row.length ? row.charAt(c) : ".";
  if (Array.isArray(row)) return c >= 0 && c < row.length ? (row[c] ?? ".") : ".";
  return ".";
}

export function getMatrixCell(mat: readonly (readonly string[])[], r: number, c: number): string {
  const row = mat[r];
  if (!row || c < 0 || c >= row.length) return ".";
  return row[c] ?? ".";
}

export function setMatrixCell(mat: string[][], r: number, c: number, val: string): void {
  const row = mat[r];
  if (row && c >= 0 && c < row.length) {
    row[c] = val;
  }
}

export function getLayerFrameGrid(
  layer: Pick<CqLayer, "grid" | "frames">,
  frameIndex?: number,
): PixelGrid {
  if (frameIndex !== undefined && Array.isArray(layer.frames)) {
    const frame = layer.frames[frameIndex];
    if (frame) return frame;
  }
  return layer.grid;
}

export function cloneGrid(grid: PixelGrid): PixelGrid {
  if (!Array.isArray(grid)) return [];
  if (grid.length === 0) return [];
  if (Array.isArray(grid[0])) {
    return (grid as string[][]).map((row) => (Array.isArray(row) ? [...row] : []));
  }
  return [...(grid as string[])];
}

export function normalizeSingleGrid(rawGrid: PixelGrid | undefined | null): PixelGrid {
  if (!Array.isArray(rawGrid) || rawGrid.length === 0) return [];
  const { gw, gh } = getGridDims(rawGrid);
  const matrixMode = Array.isArray(rawGrid[0]);
  if (matrixMode) {
    const out: string[][] = [];
    for (let r = 0; r < gh; r++) {
      const row = rawGrid[r];
      const arr = new Array<string>(gw);
      for (let c = 0; c < gw; c++) {
        const v = Array.isArray(row) ? row[c] : ".";
        arr[c] = isEmptyToken(v) ? "." : String(v);
      }
      out.push(arr);
    }
    return out;
  }
  const out: string[] = [];
  for (let r = 0; r < gh; r++) {
    const row = rawGrid[r];
    const str = typeof row === "string" ? row : "";
    out.push(str.length >= gw ? str.slice(0, gw) : str + ".".repeat(gw - str.length));
  }
  return out;
}

export function hexToRGBA(hex: string): RgbaTuple {
  if (typeof hex !== "string") return [0, 0, 0, 255];
  const s = hex.trim().replace(/^#/, "");
  if (s.length === 3 || s.length === 4) {
    const r = parseInt(s.charAt(0) + s.charAt(0), 16);
    const g = parseInt(s.charAt(1) + s.charAt(1), 16);
    const b = parseInt(s.charAt(2) + s.charAt(2), 16);
    const a = s.length === 4 ? parseInt(s.charAt(3) + s.charAt(3), 16) : 255;
    return [
      Number.isFinite(r) ? r : 0,
      Number.isFinite(g) ? g : 0,
      Number.isFinite(b) ? b : 0,
      Number.isFinite(a) ? a : 255,
    ];
  }
  if (s.length === 6 || s.length === 8) {
    const r = parseInt(s.slice(0, 2), 16);
    const g = parseInt(s.slice(2, 4), 16);
    const b = parseInt(s.slice(4, 6), 16);
    const a = s.length === 8 ? parseInt(s.slice(6, 8), 16) : 255;
    return [
      Number.isFinite(r) ? r : 0,
      Number.isFinite(g) ? g : 0,
      Number.isFinite(b) ? b : 0,
      Number.isFinite(a) ? a : 255,
    ];
  }
  return [0, 0, 0, 255];
}

export function rgbaToHex(r: number, g: number, b: number, a?: number): string {
  const h2 = (n: number): string => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
  const alpha = a === undefined ? 255 : clamp(Math.round(a), 0, 255);
  return alpha >= 255 ? `#${h2(r)}${h2(g)}${h2(b)}` : `#${h2(r)}${h2(g)}${h2(b)}${h2(alpha)}`;
}

export function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = clamp(r, 0, 255) / 255;
  const gn = clamp(g, 0, 255) / 255;
  const bn = clamp(b, 0, 255) / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) * 0.5;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
  }
  return [h, s, l];
}

export function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = clamp(s, 0, 1);
  const ln = clamp(l, 0, 1);
  if (sn <= 1e-6) {
    const v = Math.round(ln * 255);
    return [v, v, v];
  }
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  const hue2rgb = (tIn: number): number => {
    let t = tIn;
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return [
    Math.round(hue2rgb(hn + 1 / 3) * 255),
    Math.round(hue2rgb(hn) * 255),
    Math.round(hue2rgb(hn - 1 / 3) * 255),
  ];
}

export function shiftHueToward(h: number, targetH: number, deg: number): number {
  const diff = ((targetH - h + 540) % 360) - 180;
  const step = clamp(diff, -deg, deg);
  return (h + step + 360) % 360;
}

export interface DeriveRampOptions {
  warmHue?: number;
  coolHue?: number;
  hueShiftHi?: number;
  hueShiftLo?: number;
}

export function deriveCQRamp(baseHex: string, opts?: DeriveRampOptions): CqColorRamp {
  const [r, g, b, a] = hexToRGBA(baseHex || "#888888");
  const [h, s, l] = rgbToHsl(r, g, b);
  const hueShiftHi = finiteNum(opts?.hueShiftHi, 14);
  const hueShiftLo = finiteNum(opts?.hueShiftLo, 18);
  const warmTarget = finiteNum(opts?.warmHue, 52);
  const coolTarget = finiteNum(opts?.coolHue, 265);

  const makeStep = (nh: number, ns: number, nl: number): string => {
    const [rr, gg, bb] = hslToRgb(nh, clamp(ns, 0, 1), clamp(nl, 0.05, 0.97));
    return rgbaToHex(rr, gg, bb, a);
  };

  const isPaleNeutral = l >= 0.72 && s <= 0.32;
  const hiH = s > 0.06 ? shiftHueToward(h, warmTarget, hueShiftHi) : h;
  const dkH = isPaleNeutral ? 238 : s > 0.06 ? shiftHueToward(h, coolTarget, hueShiftLo) : 246;
  const dpH = isPaleNeutral
    ? 245
    : s > 0.06
      ? shiftHueToward(h, coolTarget, hueShiftLo * 1.4)
      : 252;

  const hi = makeStep(
    hiH,
    isPaleNeutral ? s * 0.55 : s * 0.88,
    Math.min(0.96, l + 0.15 + (1 - l) * 0.14),
  );
  const mid = rgbaToHex(r, g, b, a);
  const dark = makeStep(
    dkH,
    isPaleNeutral
      ? clamp(s * 0.45 + 0.07, 0.07, 0.22)
      : clamp(s * 1.02, 0, Math.min(0.85, s + 0.06)),
    isPaleNeutral ? clamp(l - 0.16, 0.46, 0.78) : Math.max(0.15, l - 0.14),
  );
  const deep = makeStep(
    dpH,
    isPaleNeutral
      ? clamp(s * 0.48 + 0.09, 0.09, 0.26)
      : clamp(s * 0.92, 0, Math.min(0.75, s + 0.04)),
    isPaleNeutral ? clamp(l - 0.3, 0.3, 0.62) : Math.max(0.09, l - 0.26),
  );
  const selout = makeStep(
    dpH,
    isPaleNeutral ? clamp(s * 0.42 + 0.1, 0.1, 0.24) : clamp(s * 0.55 + 0.08, 0.08, 0.4),
    isPaleNeutral ? clamp(l * 0.42, 0.24, 0.36) : clamp(l * 0.34, 0.09, 0.22),
  );

  return { hi, mid, dark, deep, selout };
}

export interface PaletteSemanticEntry {
  key: string;
  hex: string;
  channel:
    | "outline"
    | "highlight"
    | "blush"
    | "skin"
    | "metal"
    | "eye"
    | "hair"
    | "garb"
    | "accent";
  step: number;
  lum: number;
  h: number;
  s: number;
  l: number;
}

export function classifyPaletteSemantics(
  paletteOrHexList: CqPaletteMap | readonly string[],
  opts?: { slot?: "head" | "torso" | "back" | "hand" | "legs" | "" },
): Record<string, PaletteSemanticEntry> {
  const slotHint = String(opts?.slot ?? "").toLowerCase();
  const entries: Array<{ key: string; hex: string }> = [];
  if (Array.isArray(paletteOrHexList)) {
    const seen = new Set<string>();
    for (const hx of paletteOrHexList) {
      if (typeof hx !== "string" || !hx.startsWith("#")) continue;
      const k = hx.toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      entries.push({ key: hx, hex: hx });
    }
  } else if (paletteOrHexList && typeof paletteOrHexList === "object") {
    for (const [k, v] of Object.entries(paletteOrHexList)) {
      const hex = typeof v === "string" ? v : v && typeof v.hex === "string" ? v.hex : null;
      if (hex) entries.push({ key: k, hex });
    }
  }

  const buckets = new Map<PaletteSemanticEntry["channel"], PaletteSemanticEntry[]>();
  const result: Record<string, PaletteSemanticEntry> = {};

  for (const { key, hex } of entries) {
    const [r, g, b] = hexToRGBA(hex);
    const [h, s, l] = rgbToHsl(r, g, b);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    let channel: PaletteSemanticEntry["channel"] = "garb";
    const isWarmSkin =
      r >= 210 &&
      g >= 155 &&
      b >= Math.round(r * 0.59) &&
      r - b >= 24 &&
      r - g <= 65 &&
      g - b <= 55;
    const isSkinMidShadow =
      slotHint === "head" &&
      r >= 195 &&
      g >= 110 &&
      g <= 155 &&
      b >= 105 &&
      b <= 155 &&
      Math.abs(g - b) <= 22;
    const isBlushOrLip =
      r >= 200 &&
      g <= 155 &&
      b >= 55 &&
      r - g >= 55 &&
      g - b <= 12 &&
      (b > g || r - g >= 120) &&
      lum >= 0.34;
    const isPureSparkle = l >= 0.93 && s < 0.12;

    if (lum < 0.24) {
      channel = "outline";
    } else if (isPureSparkle) {
      channel = "highlight";
    } else if (slotHint === "head" && isBlushOrLip) {
      channel = "blush";
    } else if (isWarmSkin || isSkinMidShadow) {
      channel = "skin";
    } else if (s < 0.14) {
      channel =
        slotHint === "hand" || slotHint === "torso"
          ? "metal"
          : slotHint === "head"
            ? "hair"
            : "garb";
    } else if (slotHint === "head") {
      if (s > 0.36 && l >= 0.26 && l <= 0.74 && h >= 135 && h <= 265) channel = "eye";
      else if (s > 0.22 && h >= 75 && h < 135 && l < 0.65) channel = "garb";
      else channel = "hair";
    } else if (slotHint === "back") {
      channel = "accent";
    } else if (slotHint === "hand") {
      channel = s > 0.35 ? "accent" : "metal";
    } else {
      channel = s > 0.48 ? "accent" : "garb";
    }

    const item: PaletteSemanticEntry = { key, hex, channel, step: 1, lum, h, s, l };
    result[key] = item;
    const list = buckets.get(channel) ?? [];
    list.push(item);
    buckets.set(channel, list);
  }

  for (const list of buckets.values()) {
    list.sort((a, b) => b.lum - a.lum);
    const n = list.length;
    for (let i = 0; i < n; i++) {
      const item = list[i];
      if (!item) continue;
      item.step = n === 1 ? 1 : Math.min(3, Math.round((i / (n - 1)) * 3));
    }
  }
  return result;
}

export function buildColorLUT(
  palette: CqPaletteMap,
  override?: CqPaletteMap | null,
): Map<string, RgbaTuple> {
  const lut = new Map<string, RgbaTuple>();
  if (palette && typeof palette === "object") {
    for (const [k, v] of Object.entries(palette)) {
      if (isEmptyToken(k)) continue;
      const baseHex = typeof v === "string" ? v : v && typeof v.hex === "string" ? v.hex : null;
      if (!baseHex) continue;
      const ov = override?.[k];
      const ovHex = typeof ov === "string" ? ov : ov && typeof ov.hex === "string" ? ov.hex : null;
      lut.set(k, hexToRGBA(ovHex ?? baseHex));
    }
  }
  if (override && typeof override === "object") {
    for (const [k, v] of Object.entries(override)) {
      if (isEmptyToken(k) || lut.has(k)) continue;
      const hex = typeof v === "string" ? v : v && typeof v.hex === "string" ? v.hex : null;
      if (!hex) continue;
      const rgba = hexToRGBA(hex);
      lut.set(k, rgba);
      if (k.charCodeAt(0) === 35) lut.set(k.toLowerCase(), rgba);
    }
  }
  return lut;
}

import { clamp, isRecord } from "./palettes.js";
import type {
  AffineMatrix,
  AutoAnimPreset,
  BlendMode,
  BoneRole,
  ClipKeyframe,
  CqClip,
  CqColorRamp,
  CqLayer,
  CqPaletteEntry,
  CqPaletteMap,
  CqPrimitive,
  CqRig,
  EaseName,
  OutlineMode,
  PixelGrid,
  RenderBBox,
  RenderBufferResult,
  RgbaTuple,
  RigValidationResult,
  SocketCoord,
  SpringConfig,
  SpringState,
  WorldTransformEntry,
} from "./types.js";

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
const VALID_BONE_ROLE_SET = new Set<string>(VALID_BONE_ROLES);
const VALID_OUTLINE_SET = new Set<string>(VALID_OUTLINES);
const VALID_AUTO_ANIMS = new Set<string>([
  "sheen_sweep",
  "flicker",
  "pulse_expand",
  "jitter_arc",
  "spin_slash",
]);

const VALID_BLEND_SET = new Set<string>(["normal", "add", "screen"]);

function finiteNum(val: unknown, fallback: number): number {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

export const BUILTIN_CLIPS: Readonly<Record<string, CqClip>> = Object.freeze({
  attack: {
    duration: 0.48,
    loop: false,
    tracks: {
      body: [
        { t: 0, dx: 0, dAngle: 0 },
        { t: 0.25, dx: -1.2, dAngle: -6, ease: "easeOutQuad" },
        { t: 0.55, dx: 2.2, dAngle: 8, ease: "easeOutExpo" },
        { t: 1, dx: 0, dAngle: 0, ease: "easeOutQuad" },
      ],
      head: [
        { t: 0, dAngle: 0 },
        { t: 0.25, dAngle: -5 },
        { t: 0.55, dAngle: 6, ease: "easeOutExpo" },
        { t: 1, dAngle: 0 },
      ],
      arm: [
        { t: 0, dAngle: 0 },
        { t: 0.25, dAngle: -32, dy: -0.6 },
        { t: 0.55, dAngle: 38, dx: 1.2, ease: "easeOutExpo" },
        { t: 1, dAngle: 0, dx: 0, dy: 0 },
      ],
      weapon: [
        { t: 0, dAngle: 0 },
        { t: 0.25, dAngle: -48, dy: -1.0 },
        { t: 0.55, dAngle: 62, dx: 1.5, ease: "easeOutExpo" },
        { t: 1, dAngle: 0, dx: 0, dy: 0 },
      ],
      cape: [
        { t: 0, dAngle: 0 },
        { t: 0.3, dAngle: 8 },
        { t: 0.65, dAngle: -16, ease: "easeOutCubic" },
        { t: 1, dAngle: 0 },
      ],
    },
  },
  hit: {
    duration: 0.36,
    loop: false,
    tracks: {
      body: [
        { t: 0, dx: 0, dAngle: 0 },
        { t: 0.22, dx: -2.0, dy: -0.5, dAngle: -14, ease: "easeOutExpo" },
        { t: 1, dx: 0, dy: 0, dAngle: 0, ease: "easeOutQuad" },
      ],
      head: [
        { t: 0, dAngle: 0 },
        { t: 0.25, dAngle: -18, dy: -0.4, ease: "easeOutExpo" },
        { t: 1, dAngle: 0, dy: 0 },
      ],
      arm: [
        { t: 0, dAngle: 0 },
        { t: 0.25, dAngle: -22 },
        { t: 1, dAngle: 0 },
      ],
      weapon: [
        { t: 0, dAngle: 0 },
        { t: 0.25, dAngle: -25 },
        { t: 1, dAngle: 0 },
      ],
    },
  },
  dash: {
    duration: 0.35,
    loop: false,
    tracks: {
      body: [
        { t: 0, dx: 0, dAngle: 0, scaleX: 1, scaleY: 1 },
        { t: 0.3, dx: 2.0, dAngle: 12, scaleX: 1.08, scaleY: 0.94, ease: "easeOutExpo" },
        { t: 1, dx: 0, dAngle: 0, scaleX: 1, scaleY: 1, ease: "easeOutQuad" },
      ],
      wing_l: [
        { t: 0, dAngle: 0 },
        { t: 0.35, dAngle: -20 },
        { t: 1, dAngle: 0 },
      ],
      wing_r: [
        { t: 0, dAngle: 0 },
        { t: 0.35, dAngle: 20 },
        { t: 1, dAngle: 0 },
      ],
      cape: [
        { t: 0, dAngle: 0 },
        { t: 0.4, dAngle: -22 },
        { t: 1, dAngle: 0 },
      ],
    },
  },
  downed: {
    duration: 0.5,
    loop: false,
    tracks: {
      body: [
        { t: 0, dy: 0, dAngle: 0 },
        { t: 0.7, dy: 3.5, dAngle: -78, ease: "easeOutCubic" },
        { t: 1, dy: 3.5, dAngle: -82 },
      ],
      head: [
        { t: 0, dAngle: 0 },
        { t: 1, dAngle: -10 },
      ],
      arm: [
        { t: 0, dAngle: 0 },
        { t: 1, dAngle: 24 },
      ],
    },
  },
});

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

function getMatrixCell(mat: readonly (readonly string[])[], r: number, c: number): string {
  const row = mat[r];
  if (!row || c < 0 || c >= row.length) return ".";
  return row[c] ?? ".";
}

function setMatrixCell(mat: string[][], r: number, c: number, val: string): void {
  const row = mat[r];
  if (row && c >= 0 && c < row.length) {
    row[c] = val;
  }
}

function getLayerFrameGrid(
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

function normalizeSingleGrid(rawGrid: PixelGrid | undefined | null): PixelGrid {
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

function shiftHueToward(h: number, targetH: number, deg: number): number {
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

export function resolveLayerGrid(
  layer: CqLayer,
  opts?: { frameIndex?: number; progress?: number; timeSec?: number },
): PixelGrid {
  const frames = layer.frames;
  if (!Array.isArray(frames) || frames.length === 0) return layer.grid;
  const n = frames.length;
  const loop = layer.loop !== false;
  let idx = 0;
  if (opts && typeof opts.frameIndex === "number" && Number.isFinite(opts.frameIndex)) {
    const raw = Math.floor(opts.frameIndex);
    idx = loop ? ((raw % n) + n) % n : clamp(raw, 0, n - 1);
  } else if (opts && typeof opts.progress === "number" && Number.isFinite(opts.progress)) {
    const p = clamp(opts.progress, 0, 0.999999);
    idx = Math.floor(p * n);
  } else if (opts && typeof opts.timeSec === "number" && Number.isFinite(opts.timeSec)) {
    const fps = clamp(Number(layer.fps) || 8, 1, 60);
    const raw = Math.floor(opts.timeSec * fps);
    idx = loop ? ((raw % n) + n) % n : clamp(raw, 0, n - 1);
  }
  return frames[idx] ?? layer.grid;
}

export function resolveBoneRole(layer: Pick<CqLayer, "id" | "boneRole">): BoneRole {
  if (layer.boneRole && VALID_BONE_ROLE_SET.has(layer.boneRole)) return layer.boneRole;
  const id = String(layer.id || "").toLowerCase();
  if (id.includes("head")) return "head";
  if (id.includes("left_wing") || id.includes("wing_l")) return "wing_l";
  if (id.includes("right_wing") || id.includes("wing_r")) return "wing_r";
  if (id.includes("weapon") || id.includes("blade") || id.includes("staff")) return "weapon";
  if (id.includes("arm")) return "arm";
  if (id.includes("leg") || id.includes("thigh")) return "leg";
  if (id.includes("cape") || id.includes("cloak")) return "cape";
  if (id.includes("hair") || id.includes("ponytail")) return "hair";
  if (id.includes("acc") || id.includes("hat") || id.includes("crown") || id.includes("ornament"))
    return "accessory";
  return "body";
}

export function synthesizeFrames(
  layer: Pick<CqLayer, "grid" | "baseGrid">,
  preset: AutoAnimPreset = "flicker",
  opts?: { frameCount?: number; highlightKey?: string; palette?: CqPaletteMap },
): PixelGrid[] {
  if (!layer || !Array.isArray(layer.grid) || layer.grid.length === 0) return [];
  const base = normalizeSingleGrid(layer.baseGrid ?? layer.grid);
  const { gw, gh } = getGridDims(base);
  if (gw === 0 || gh === 0) return [];
  const matrixMode = Array.isArray(base[0]);
  const count = clamp(Math.round(finiteNum(opts?.frameCount, 4)), 2, 8);

  let hiKey: string | null = opts?.highlightKey || null;
  if (!hiKey && opts?.palette) {
    let bestLum = -1;
    for (const [k, v] of Object.entries(opts.palette)) {
      const hex = typeof v === "string" ? v : v && typeof v.hex === "string" ? v.hex : null;
      if (!hex) continue;
      const [r, g, b] = hexToRGBA(hex);
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      if (lum > bestLum) {
        bestLum = lum;
        hiKey = k;
      }
    }
  }
  if (!hiKey && matrixMode) hiKey = "#ffffff";

  const makeEmpty = (): string[][] =>
    Array.from({ length: gh }, () => new Array<string>(gw).fill("."));
  const finalize = (mat: string[][]): PixelGrid => (matrixMode ? mat : mat.map((r) => r.join("")));
  const getTok = (r: number, c: number): string =>
    r >= 0 && r < gh && c >= 0 && c < gw ? readGridCell(base, r, c) : ".";

  const frames: PixelGrid[] = [];
  for (let f = 0; f < count; f++) {
    if (f === 0) {
      frames.push(cloneGrid(base));
      continue;
    }
    const out = makeEmpty();
    if (preset === "sheen_sweep") {
      const diagSpan = gw + gh;
      const bandPos = Math.round(((f - 1) / Math.max(1, count - 2)) * (diagSpan - 1));
      for (let r = 0; r < gh; r++) {
        for (let c = 0; c < gw; c++) {
          const tok = getTok(r, c);
          if (tok === ".") continue;
          const d = c + (gh - 1 - r) - bandPos;
          setMatrixCell(out, r, c, hiKey && Math.abs(d) <= 1 ? hiKey : tok);
        }
      }
    } else if (preset === "flicker") {
      for (let r = 0; r < gh; r++) {
        for (let c = 0; c < gw; c++) {
          const tok = getTok(r, c);
          if (tok === ".") continue;
          const isTopHalf = r < Math.ceil(gh * 0.55);
          const wave = Math.round(Math.sin(c * 1.45 + f * 1.85));
          const lift = isTopHalf && wave > 0 ? 1 : 0;
          const nr = clamp(r - lift, 0, gh - 1);
          setMatrixCell(
            out,
            nr,
            c,
            f % 2 === 1 && isTopHalf && hiKey && (c + f) % 4 === 0 ? hiKey : tok,
          );
        }
      }
    } else if (preset === "pulse_expand") {
      const scales =
        count === 4
          ? [1.0, 1.08, 1.15, 1.05]
          : Array.from(
              { length: count },
              (_, i) => 1.0 + 0.16 * Math.sin((i / Math.max(1, count - 1)) * Math.PI),
            );
      const sc = scales[f] ?? 1;
      const cx = (gw - 1) * 0.5;
      const cy = (gh - 1) * 0.5;
      for (let r = 0; r < gh; r++) {
        for (let c = 0; c < gw; c++) {
          const sr = Math.round(cy + (r - cy) / sc);
          const scCol = Math.round(cx + (c - cx) / sc);
          const tok = getTok(sr, scCol);
          if (tok === ".") continue;
          setMatrixCell(
            out,
            r,
            c,
            f === 2 && hiKey && Math.abs(r - cy) <= 1 && Math.abs(c - cx) <= 1 ? hiKey : tok,
          );
        }
      }
    } else if (preset === "jitter_arc") {
      for (let r = 0; r < gh; r++) {
        const shift = (r + f) % 3 === 0 ? (f % 2 === 0 ? 1 : -1) : 0;
        for (let c = 0; c < gw; c++) {
          const tok = getTok(r, c);
          if (tok === ".") continue;
          const nc = clamp(c + shift, 0, gw - 1);
          setMatrixCell(out, r, nc, f === 2 && hiKey && (r + c) % 4 === 0 ? hiKey : tok);
        }
      }
    } else if (preset === "spin_slash") {
      const ang = (f / count) * Math.PI * 2;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      const cx = (gw - 1) * 0.5;
      const cy = (gh - 1) * 0.5;
      for (let r = 0; r < gh; r++) {
        for (let c = 0; c < gw; c++) {
          const dx = c - cx;
          const dy = r - cy;
          const scCol = Math.round(cx + dx * cosA + dy * sinA);
          const sr = Math.round(cy - dx * sinA + dy * cosA);
          const tok = getTok(sr, scCol);
          if (tok !== ".") setMatrixCell(out, r, c, tok);
        }
      }
    } else {
      for (let r = 0; r < gh; r++) {
        for (let c = 0; c < gw; c++) {
          setMatrixCell(out, r, c, getTok(r, c));
        }
      }
    }
    frames.push(finalize(out));
  }
  return frames;
}

export function restoreBaseGrid(layer: CqLayer): CqLayer {
  const orig =
    Array.isArray(layer.baseGrid) && layer.baseGrid.length > 0
      ? layer.baseGrid
      : Array.isArray(layer.frames) && layer.frames.length > 0
        ? layer.frames[0]
        : layer.grid;
  if (Array.isArray(orig) && orig.length > 0) {
    layer.grid = cloneGrid(orig);
  }
  delete layer.frames;
  delete layer.autoAnim;
  delete layer.baseGrid;
  return layer;
}

export function validateRig(rig: unknown): RigValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (!isRecord(rig)) {
    return { ok: false, errors: ["rig must be a non-null object"], warnings };
  }
  if (!Number.isFinite(Number(rig.stageW)) || Number(rig.stageW) <= 0) {
    errors.push("stageW must be a positive number");
  }
  if (!Number.isFinite(Number(rig.stageH)) || Number(rig.stageH) <= 0) {
    errors.push("stageH must be a positive number");
  }
  if (!Array.isArray(rig.layers)) {
    errors.push("layers must be an array");
  } else {
    const ids = new Set<string>();
    const byId = new Map<string, Record<string, unknown>>();
    for (let i = 0; i < rig.layers.length; i++) {
      const L = rig.layers[i];
      if (!isRecord(L)) {
        errors.push(`layers[${i}] must be an object`);
        continue;
      }
      const id = typeof L.id === "string" && L.id ? L.id : "";
      if (!id) warnings.push(`layers[${i}] missing id`);
      else if (ids.has(id)) warnings.push(`duplicate layer id: ${id}`);
      else {
        ids.add(id);
        byId.set(id, L);
      }

      const hasGrid = Array.isArray(L.grid);
      const hasFrames = Array.isArray(L.frames) && L.frames.length > 0;
      if (!hasGrid && !hasFrames) {
        errors.push(`layers[${i}] (${id || i}) missing grid or frames array`);
      } else {
        if (hasGrid && Array.isArray(L.grid) && L.grid.length > 0) {
          const row0 = L.grid[0];
          const w0 = typeof row0 === "string" || Array.isArray(row0) ? row0.length : 0;
          for (let r = 1; r < L.grid.length; r++) {
            const row = L.grid[r];
            const len = typeof row === "string" || Array.isArray(row) ? row.length : -1;
            if (len !== w0) {
              warnings.push(`layers[${i}] (${id || i}) has jagged row length at row ${r}`);
              break;
            }
          }
        }
        if (hasFrames && Array.isArray(L.frames)) {
          for (let fi = 0; fi < L.frames.length; fi++) {
            if (!Array.isArray(L.frames[fi])) {
              errors.push(`layers[${i}] (${id || i}) frames[${fi}] must be a grid array`);
              break;
            }
          }
        }
      }
      if (typeof L.blendMode === "string" && L.blendMode && !VALID_BLEND_SET.has(L.blendMode)) {
        warnings.push(`layers[${i}] (${id || i}) has unknown blendMode: ${L.blendMode}`);
      }
      if (typeof L.boneRole === "string" && L.boneRole && !VALID_BONE_ROLE_SET.has(L.boneRole)) {
        warnings.push(`layers[${i}] (${id || i}) has unknown boneRole: ${L.boneRole}`);
      }
    }
    for (const L of rig.layers) {
      if (!isRecord(L) || typeof L.parentId !== "string" || !L.parentId) continue;
      const lid = typeof L.id === "string" ? L.id : "";
      const parent = byId.get(L.parentId);
      if (!parent) {
        warnings.push(`layer ${lid} references missing parentId: ${L.parentId}`);
        continue;
      }
      if (
        typeof L.attachSocket === "string" &&
        L.attachSocket &&
        (!isRecord(parent.sockets) || !parent.sockets[L.attachSocket])
      ) {
        warnings.push(
          `layer ${lid} references missing socket "${L.attachSocket}" on parent ${L.parentId}`,
        );
      }
      const seen = new Set<string>([lid]);
      let cur: Record<string, unknown> | undefined = parent;
      while (cur && typeof cur.parentId === "string" && cur.parentId) {
        const curId = typeof cur.id === "string" ? cur.id : "";
        if (seen.has(curId)) {
          errors.push(`cyclic parentId chain detected involving ${lid}`);
          break;
        }
        seen.add(curId);
        cur = byId.get(cur.parentId);
      }
    }
  }
  return { ok: errors.length === 0, errors, warnings };
}

export function normalizeRig(raw: Partial<CqRig> | Record<string, unknown>): CqRig {
  const src = isRecord(raw) ? raw : {};
  const stageW = clamp(finiteNum(src.stageW, 32), 1, 256);
  const stageH = clamp(finiteNum(src.stageH, 32), 1, 256);
  const rawOutline = String(src.outlineMode ?? "none");
  const outlineMode: OutlineMode = VALID_OUTLINE_SET.has(rawOutline)
    ? (rawOutline as OutlineMode)
    : "none";
  const outlineRatio = clamp(finiteNum(src.outlineRatio, 0.2), 0.02, 1.0);

  const palette: Record<string, CqPaletteEntry> = {};
  if (isRecord(src.palette)) {
    for (const [k, v] of Object.entries(src.palette)) {
      if (isEmptyToken(k)) continue;
      if (typeof v === "string") palette[k] = { hex: v, name: k };
      else if (isRecord(v) && typeof v.hex === "string") {
        palette[k] = {
          hex: v.hex,
          ...(typeof v.name === "string" ? { name: v.name } : {}),
          ...(typeof v.group === "string" ? { group: v.group } : {}),
        };
      }
    }
  }

  const rawLayers = Array.isArray(src.layers) ? src.layers : [];
  const layers: CqLayer[] = [];
  const seenIds = new Set<string>();

  for (let i = 0; i < rawLayers.length; i++) {
    const rl = rawLayers[i];
    if (!isRecord(rl)) continue;
    let id = String(rl.id || `layer_${i}`).trim();
    if (seenIds.has(id)) id = `${id}_${i}`;
    seenIds.add(id);

    const blendRaw = String(rl.blendMode ?? "normal");
    const blendMode: BlendMode = blendRaw === "add" || blendRaw === "screen" ? blendRaw : "normal";
    const skipOutline =
      rl.skipOutline !== undefined ? Boolean(rl.skipOutline) : blendMode === "add";

    let grid: PixelGrid = [];
    if (Array.isArray(rl.grid)) {
      grid = cloneGrid(rl.grid as PixelGrid);
    } else if (Array.isArray(rl.frames) && rl.frames.length > 0 && Array.isArray(rl.frames[0])) {
      grid = cloneGrid(rl.frames[0] as PixelGrid);
    }

    const rawAuto = String(rl.autoAnim ?? "");
    const autoAnim: AutoAnimPreset = VALID_AUTO_ANIMS.has(rawAuto)
      ? (rawAuto as AutoAnimPreset)
      : "";

    const sockets: Record<string, SocketCoord> | undefined = isRecord(rl.sockets)
      ? Object.fromEntries(
          Object.entries(rl.sockets)
            .map(([sk, sv]): [string, SocketCoord] | null => {
              if (Array.isArray(sv) && sv.length >= 2) {
                return [sk, { x: Number(sv[0]) || 0, y: Number(sv[1]) || 0 }];
              }
              if (isRecord(sv)) {
                return [sk, { x: Number(sv.x) || 0, y: Number(sv.y) || 0 }];
              }
              return null;
            })
            .filter((x): x is [string, SocketCoord] => x !== null),
        )
      : undefined;

    const layer: CqLayer = {
      id,
      name: String(rl.name || id),
      parentId: typeof rl.parentId === "string" && rl.parentId.trim() ? rl.parentId.trim() : null,
      x: Number.isFinite(Number(rl.x)) ? Number(rl.x) : 0,
      y: Number.isFinite(Number(rl.y)) ? Number(rl.y) : 0,
      angle: Number.isFinite(Number(rl.angle)) ? Number(rl.angle) : 0,
      scaleX: Number.isFinite(Number(rl.scaleX)) && Number(rl.scaleX) !== 0 ? Number(rl.scaleX) : 1,
      scaleY: Number.isFinite(Number(rl.scaleY)) && Number(rl.scaleY) !== 0 ? Number(rl.scaleY) : 1,
      pivotX: clamp(Number(rl.pivotX ?? 0.5), 0, 1),
      pivotY: clamp(Number(rl.pivotY ?? 0.5), 0, 1),
      flipX: Boolean(rl.flipX),
      flipY: Boolean(rl.flipY),
      opacity: clamp(Number(rl.opacity ?? 1), 0, 1),
      visible: rl.visible !== false,
      locked: Boolean(rl.locked),
      blendMode,
      skipOutline,
      grid,
      ...(typeof rl.zIndex === "number" && Number.isFinite(rl.zIndex) ? { zIndex: rl.zIndex } : {}),
      ...(typeof rl.boneRole === "string" && VALID_BONE_ROLE_SET.has(rl.boneRole)
        ? { boneRole: rl.boneRole as BoneRole }
        : {}),
      ...(typeof rl.attachSocket === "string" && rl.attachSocket
        ? { attachSocket: rl.attachSocket }
        : {}),
      ...(sockets ? { sockets } : {}),
      ...(rl.spring === true || isRecord(rl.spring)
        ? { spring: rl.spring as boolean | SpringConfig }
        : {}),
      ...(isRecord(rl.rigAnim) ? { rigAnim: rl.rigAnim as CqLayer["rigAnim"] } : {}),
      ...(autoAnim ? { autoAnim } : {}),
      ...(typeof rl.fps === "number" && Number.isFinite(rl.fps)
        ? { fps: clamp(rl.fps, 1, 60) }
        : {}),
      ...(typeof rl.loop === "boolean" ? { loop: rl.loop } : {}),
      ...(isRecord(rl.anim) ? { anim: rl.anim as CqLayer["anim"] } : {}),
      ...(isRecord(rl.paletteOverride)
        ? { paletteOverride: rl.paletteOverride as CqLayer["paletteOverride"] }
        : {}),
      ...(typeof rl.coverFace === "boolean" ? { coverFace: rl.coverFace } : {}),
      ...(typeof rl.rimStyle === "string" ? { rimStyle: rl.rimStyle } : {}),
    };

    if (Array.isArray(rl.frames) && rl.frames.length > 0) {
      layer.frames = (rl.frames as PixelGrid[]).map((f) => cloneGrid(f));
    } else if (autoAnim) {
      layer.baseGrid = cloneGrid(grid);
      layer.frames = synthesizeFrames(layer, autoAnim, { palette });
    }
    layers.push(layer);
  }

  // Strip missing or cyclic parentIds
  const byId = new Map<string, CqLayer>(layers.map((l) => [l.id, l]));
  for (const l of layers) {
    if (!l.parentId || !byId.has(l.parentId) || l.parentId === l.id) {
      l.parentId = null;
      continue;
    }
    const visited = new Set<string>([l.id]);
    let cur: CqLayer | undefined = byId.get(l.parentId);
    while (cur?.parentId) {
      if (visited.has(cur.id)) {
        l.parentId = null;
        break;
      }
      visited.add(cur.id);
      cur = byId.get(cur.parentId);
    }
  }

  return {
    id: String(src.id || "rig_unnamed"),
    name: String(src.name || src.id || "未命名"),
    stageW,
    stageH,
    outlineMode,
    outlineRatio,
    palette,
    ...(isRecord(src.mvuPalette)
      ? { mvuPalette: { ...(src.mvuPalette as Record<string, string>) } }
      : {}),
    ...(isRecord(src.anim) ? { anim: src.anim as CqRig["anim"] } : {}),
    ...(isRecord(src.clips) ? { clips: src.clips as CqRig["clips"] } : {}),
    layers,
  };
}

function mulMat(m1: AffineMatrix, m2: AffineMatrix): AffineMatrix {
  return [
    m1[0] * m2[0] + m1[2] * m2[1],
    m1[1] * m2[0] + m1[3] * m2[1],
    m1[0] * m2[2] + m1[2] * m2[3],
    m1[1] * m2[2] + m1[3] * m2[3],
    m1[0] * m2[4] + m1[2] * m2[5] + m1[4],
    m1[1] * m2[4] + m1[3] * m2[5] + m1[5],
  ];
}

function invertMat(m: AffineMatrix): AffineMatrix | null {
  const det = m[0] * m[3] - m[1] * m[2];
  if (Math.abs(det) < 1e-10) return null;
  const invD = 1 / det;
  return [
    m[3] * invD,
    -m[1] * invD,
    -m[2] * invD,
    m[0] * invD,
    (m[2] * m[5] - m[3] * m[4]) * invD,
    (m[1] * m[4] - m[0] * m[5]) * invD,
  ];
}

function computeLocalMatrix(
  layer: CqLayer,
  gridOverride?: PixelGrid,
  socketAnchor?: SocketCoord | null,
): AffineMatrix {
  const { gw, gh } = getGridDims(gridOverride ?? layer.grid);
  const px = gw * layer.pivotX;
  const py = gh * layer.pivotY;
  const tx = socketAnchor ? socketAnchor.x + layer.x : layer.x + px;
  const ty = socketAnchor ? socketAnchor.y + layer.y : layer.y + py;
  const rad = (layer.angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const a = cos * layer.scaleX;
  const b = sin * layer.scaleX;
  const c = -sin * layer.scaleY;
  const d = cos * layer.scaleY;
  return [a, b, c, d, tx - (a * px + c * py), ty - (b * px + d * py)];
}

export function resolveWorldTransforms(
  rig: CqRig,
  opts?: { frameIndex?: number; progress?: number; timeSec?: number; snapToPixelGrid?: boolean },
): Map<string, WorldTransformEntry> {
  const byId = new Map<string, CqLayer>(rig.layers.map((l) => [l.id, l]));
  const result = new Map<string, WorldTransformEntry>();
  const visiting = new Set<string>();
  const snap = Boolean(opts?.snapToPixelGrid);

  const resolveOne = (layer: CqLayer): WorldTransformEntry => {
    const cached = result.get(layer.id);
    if (cached) return cached;
    if (visiting.has(layer.id)) {
      const idMat: AffineMatrix = [1, 0, 0, 1, 0, 0];
      return { mat: idMat, inv: idMat, opacity: clamp(layer.opacity, 0, 1) };
    }
    visiting.add(layer.id);
    const grid = resolveLayerGrid(layer, opts);
    let mat: AffineMatrix;
    let opacity = clamp(layer.opacity, 0, 1);

    const parent = layer.parentId ? byId.get(layer.parentId) : undefined;
    if (parent) {
      const pEntry = resolveOne(parent);
      const sock =
        layer.attachSocket && parent.sockets ? (parent.sockets[layer.attachSocket] ?? null) : null;
      const local = computeLocalMatrix(layer, grid, sock);
      mat = mulMat(pEntry.mat, local);
      opacity *= pEntry.opacity;
    } else {
      mat = computeLocalMatrix(layer, grid, null);
    }

    if (snap) {
      mat = [mat[0], mat[1], mat[2], mat[3], Math.round(mat[4]), Math.round(mat[5])];
    }
    const entry: WorldTransformEntry = { mat, inv: invertMat(mat), opacity };
    visiting.delete(layer.id);
    result.set(layer.id, entry);
    return entry;
  };

  for (const l of rig.layers) resolveOne(l);
  return result;
}

export function getOrderedLayers(layers: readonly CqLayer[], limit?: number): CqLayer[] {
  const slice = limit !== undefined ? layers.slice(0, limit) : [...layers];
  let hasZ = false;
  for (const l of slice) {
    if (typeof l.zIndex === "number" && Number.isFinite(l.zIndex)) {
      hasZ = true;
      break;
    }
  }
  if (!hasZ) return slice;
  return slice
    .map((l, idx) => ({
      l,
      idx,
      z: typeof l.zIndex === "number" && Number.isFinite(l.zIndex) ? l.zIndex : idx,
    }))
    .sort((a, b) => (a.z !== b.z ? a.z - b.z : a.idx - b.idx))
    .map((x) => x.l);
}

function blendPixel(
  buf: Uint8ClampedArray,
  idx: number,
  sr: number,
  sg: number,
  sb: number,
  sa: number,
  blendMode: BlendMode,
): void {
  if (sa <= 0) return;
  const a = sa / 255;
  const dr = buf[idx] ?? 0;
  const dg = buf[idx + 1] ?? 0;
  const db = buf[idx + 2] ?? 0;
  const da = (buf[idx + 3] ?? 0) / 255;

  if (blendMode === "add") {
    buf[idx] = clamp(Math.round(dr + sr * a), 0, 255);
    buf[idx + 1] = clamp(Math.round(dg + sg * a), 0, 255);
    buf[idx + 2] = clamp(Math.round(db + sb * a), 0, 255);
    buf[idx + 3] = clamp(Math.round((da + a * (1 - da)) * 255), 0, 255);
    return;
  }
  if (blendMode === "screen") {
    const tr = 255 - ((255 - dr) * (255 - sr)) / 255;
    const tg = 255 - ((255 - dg) * (255 - sg)) / 255;
    const tb = 255 - ((255 - db) * (255 - sb)) / 255;
    buf[idx] = clamp(Math.round(dr + (tr - dr) * a), 0, 255);
    buf[idx + 1] = clamp(Math.round(dg + (tg - dg) * a), 0, 255);
    buf[idx + 2] = clamp(Math.round(db + (tb - db) * a), 0, 255);
    buf[idx + 3] = clamp(Math.round((da + a * (1 - da)) * 255), 0, 255);
    return;
  }
  // Porter-Duff source-over
  if (a >= 0.999) {
    buf[idx] = sr;
    buf[idx + 1] = sg;
    buf[idx + 2] = sb;
    buf[idx + 3] = 255;
    return;
  }
  const outA = a + da * (1 - a);
  if (outA <= 1e-6) return;
  buf[idx] = Math.round((sr * a + dr * da * (1 - a)) / outA);
  buf[idx + 1] = Math.round((sg * a + dg * da * (1 - a)) / outA);
  buf[idx + 2] = Math.round((sb * a + db * da * (1 - a)) / outA);
  buf[idx + 3] = Math.round(outA * 255);
}

function lookupColor(
  tok: string,
  lut: Map<string, RgbaTuple>,
  directCache: Map<string, RgbaTuple>,
): RgbaTuple | null {
  if (isEmptyToken(tok)) return null;
  const hit = lut.get(tok);
  if (hit) return hit;
  if (isDirectHexToken(tok)) {
    const lowerHit = lut.get(tok.toLowerCase());
    if (lowerHit) return lowerHit;
    let c = directCache.get(tok);
    if (!c) {
      c = hexToRGBA(tok);
      directCache.set(tok, c);
    }
    return c;
  }
  return null;
}

export interface RasterizeLayerOptions {
  pixelScale: number;
  padPx: number;
  rotQuality?: "nearest" | "smooth2x";
  frameIndex?: number;
  progress?: number;
  timeSec?: number;
}

export function rasterizeLayer(
  buf: Uint8ClampedArray,
  cw: number,
  ch: number,
  layer: CqLayer,
  entry: WorldTransformEntry,
  lut: Map<string, RgbaTuple>,
  bbox: RenderBBox,
  opts: RasterizeLayerOptions,
): void {
  if (!layer.visible || entry.opacity <= 0.001) return;
  const grid = resolveLayerGrid(layer, opts);
  const { gw, gh } = getGridDims(grid);
  if (gw === 0 || gh === 0) return;

  const P = opts.pixelScale;
  const padPx = opts.padPx;
  const mat = entry.mat;
  const directCache = new Map<string, RgbaTuple>();
  const opMul = entry.opacity;

  const isPureTranslate =
    Math.abs(mat[0] - 1) < 1e-5 &&
    Math.abs(mat[1]) < 1e-5 &&
    Math.abs(mat[2]) < 1e-5 &&
    Math.abs(mat[3] - 1) < 1e-5;

  if (isPureTranslate) {
    const txPx = padPx + mat[4] * P;
    const tyPx = padPx + mat[5] * P;
    for (let r = 0; r < gh; r++) {
      const sr = layer.flipY ? gh - 1 - r : r;
      const y0 = Math.max(0, Math.ceil(tyPx + r * P - 0.5));
      const y1 = Math.min(ch, Math.ceil(tyPx + (r + 1) * P - 0.5));
      if (y0 >= y1) continue;
      for (let c = 0; c < gw; c++) {
        const sc = layer.flipX ? gw - 1 - c : c;
        const rgba = lookupColor(readGridCell(grid, sr, sc), lut, directCache);
        if (!rgba || rgba[3] === 0) continue;
        const x0 = Math.max(0, Math.ceil(txPx + c * P - 0.5));
        const x1 = Math.min(cw, Math.ceil(txPx + (c + 1) * P - 0.5));
        if (x0 >= x1) continue;
        const effA = Math.round(rgba[3] * opMul);
        if (effA <= 0) continue;
        if (x0 < bbox.minX) bbox.minX = x0;
        if (x1 - 1 > bbox.maxX) bbox.maxX = x1 - 1;
        if (y0 < bbox.minY) bbox.minY = y0;
        if (y1 - 1 > bbox.maxY) bbox.maxY = y1 - 1;
        bbox.empty = false;
        for (let py = y0; py < y1; py++) {
          let idx = (py * cw + x0) * 4;
          for (let px = x0; px < x1; px++) {
            blendPixel(buf, idx, rgba[0], rgba[1], rgba[2], effA, layer.blendMode);
            idx += 4;
          }
        }
      }
    }
    return;
  }

  const inv = entry.inv;
  if (!inv) return;

  // Clip AABB from 4 transformed corners
  const corners: readonly [number, number][] = [
    [0, 0],
    [gw, 0],
    [0, gh],
    [gw, gh],
  ];
  let minPx = cw;
  let maxPx = -1;
  let minPy = ch;
  let maxPy = -1;
  for (const [cx, cy] of corners) {
    const wx = mat[0] * cx + mat[2] * cy + mat[4];
    const wy = mat[1] * cx + mat[3] * cy + mat[5];
    const sx = padPx + wx * P;
    const sy = padPx + wy * P;
    if (sx < minPx) minPx = sx;
    if (sx > maxPx) maxPx = sx;
    if (sy < minPy) minPy = sy;
    if (sy > maxPy) maxPy = sy;
  }
  const x0 = clamp(Math.floor(minPx) - 1, 0, cw - 1);
  const x1 = clamp(Math.ceil(maxPx) + 1, 0, cw - 1);
  const y0 = clamp(Math.floor(minPy) - 1, 0, ch - 1);
  const y1 = clamp(Math.ceil(maxPy) + 1, 0, ch - 1);
  if (x0 > x1 || y0 > y1) return;

  const sampleAt = (px: number, py: number): string => {
    const wx = (px - padPx) / P;
    const wy = (py - padPx) / P;
    const lx = inv[0] * wx + inv[2] * wy + inv[4];
    const ly = inv[1] * wx + inv[3] * wy + inv[5];
    if (lx < 0 || lx >= gw || ly < 0 || ly >= gh) return ".";
    const c = layer.flipX ? gw - 1 - Math.floor(lx) : Math.floor(lx);
    const r = layer.flipY ? gh - 1 - Math.floor(ly) : Math.floor(ly);
    return readGridCell(grid, r, c);
  };

  const smooth2x = opts.rotQuality === "smooth2x";
  for (let py = y0; py <= y1; py++) {
    for (let px = x0; px <= x1; px++) {
      let chosenTok = ".";
      if (smooth2x) {
        const s0 = sampleAt(px + 0.25, py + 0.25);
        const s1 = sampleAt(px + 0.75, py + 0.25);
        const s2 = sampleAt(px + 0.25, py + 0.75);
        const s3 = sampleAt(px + 0.75, py + 0.75);
        const samples = [s0, s1, s2, s3];
        let hits = 0;
        let bestCount = 0;
        for (let i = 0; i < samples.length; i++) {
          const st = samples[i];
          if (!st || isEmptyToken(st)) continue;
          hits++;
          let cnt = 1;
          for (let j = i + 1; j < 4; j++) {
            if (samples[j] === st) cnt++;
          }
          if (cnt > bestCount) {
            bestCount = cnt;
            chosenTok = st;
          }
        }
        if (hits < 2) chosenTok = ".";
      } else {
        chosenTok = sampleAt(px + 0.5, py + 0.5);
      }

      const rgba = lookupColor(chosenTok, lut, directCache);
      if (!rgba || rgba[3] === 0) continue;
      const effA = Math.round(rgba[3] * opMul);
      if (effA <= 0) continue;
      if (px < bbox.minX) bbox.minX = px;
      if (px > bbox.maxX) bbox.maxX = px;
      if (py < bbox.minY) bbox.minY = py;
      if (py > bbox.maxY) bbox.maxY = py;
      bbox.empty = false;
      blendPixel(buf, (py * cw + px) * 4, rgba[0], rgba[1], rgba[2], effA, layer.blendMode);
    }
  }
}

export interface OutlineOptions {
  mode: OutlineMode;
  ratio?: number;
  outlineColor?: RgbaTuple | string;
  seloutHueShift?: number;
  bbox?: RenderBBox;
}

export interface OutlineScratch {
  alpha: Uint8Array;
  tmp: Uint8Array;
  dil: Uint8Array;
}

function computeOutlineRadius(P: number, mode: OutlineMode, ratio = 0.2): number {
  if (mode === "none") return 0;
  const r = clamp(finiteNum(ratio, 0.2), 0.02, 1.0);
  if (mode === "cq02" || mode === "selout") return Math.max(1, Math.round(P * r));
  if (mode === "px1") return Math.max(1, Math.round(P));
  if (mode === "rim") return Math.max(1, Math.round(P * 0.35));
  return 1;
}

export function applyOutline(
  buf: Uint8ClampedArray,
  cw: number,
  ch: number,
  P: number,
  opts: OutlineOptions,
  scratch?: OutlineScratch,
): void {
  if (opts.mode === "none") return;
  const radius = computeOutlineRadius(P, opts.mode, opts.ratio ?? 0.2);
  if (radius <= 0) return;

  const bbox = opts.bbox;
  if (bbox && (bbox.empty || bbox.minX > bbox.maxX)) return;

  const total = cw * ch;
  const alpha = scratch && scratch.alpha.length >= total ? scratch.alpha : new Uint8Array(total);
  const tmp = scratch && scratch.tmp.length >= total ? scratch.tmp : new Uint8Array(total);
  const dil = scratch && scratch.dil.length >= total ? scratch.dil : new Uint8Array(total);

  const x0 = bbox ? Math.max(0, bbox.minX - radius) : 0;
  const x1 = bbox ? Math.min(cw - 1, bbox.maxX + radius) : cw - 1;
  const y0 = bbox ? Math.max(0, bbox.minY - radius) : 0;
  const y1 = bbox ? Math.min(ch - 1, bbox.maxY + radius) : ch - 1;

  const ax0 = Math.max(0, x0 - radius);
  const ax1 = Math.min(cw - 1, x1 + radius);
  const ay0 = Math.max(0, y0 - radius);
  const ay1 = Math.min(ch - 1, y1 + radius);

  for (let y = ay0; y <= ay1; y++) {
    const rowOff = y * cw;
    for (let x = ax0; x <= ax1; x++) {
      const p = rowOff + x;
      alpha[p] = (buf[p * 4 + 3] ?? 0) > 128 ? 1 : 0;
      tmp[p] = 0;
      dil[p] = 0;
    }
  }

  // Horizontal sliding window dilation
  for (let y = y0; y <= y1; y++) {
    const rowOff = y * cw;
    let count = 0;
    const startScan = Math.max(0, x0 - radius);
    const endInit = Math.min(cw - 1, x0 + radius);
    for (let x = startScan; x <= endInit; x++) count += alpha[rowOff + x] ?? 0;
    for (let x = x0; x <= x1; x++) {
      tmp[rowOff + x] = count > 0 ? 1 : 0;
      const addX = x + radius + 1;
      const remX = x - radius;
      if (addX < cw) count += alpha[rowOff + addX] ?? 0;
      if (remX >= 0) count -= alpha[rowOff + remX] ?? 0;
    }
  }

  // Vertical sliding window dilation
  for (let x = x0; x <= x1; x++) {
    let count = 0;
    const startScan = Math.max(0, y0 - radius);
    const endInit = Math.min(ch - 1, y0 + radius);
    for (let y = startScan; y <= endInit; y++) count += tmp[y * cw + x] ?? 0;
    for (let y = y0; y <= y1; y++) {
      dil[y * cw + x] = count > 0 ? 1 : 0;
      const addY = y + radius + 1;
      const remY = y - radius;
      if (addY < ch) count += tmp[addY * cw + x] ?? 0;
      if (remY >= 0) count -= tmp[remY * cw + x] ?? 0;
    }
  }

  const solidCol: RgbaTuple =
    typeof opts.outlineColor === "string"
      ? hexToRGBA(opts.outlineColor)
      : (opts.outlineColor ?? (opts.mode === "rim" ? [236, 239, 233, 255] : [10, 10, 14, 255]));

  let outMinX = cw;
  let outMaxX = -1;
  let outMinY = ch;
  let outMaxY = -1;

  if (opts.mode === "selout") {
    const hueShift = clamp(finiteNum(opts.seloutHueShift, 0), 0, 1);
    const rMul = 0.42 - hueShift * 0.1;
    const gMul = 0.42 - hueShift * 0.05;
    const bMul = 0.45 + hueShift * 0.14;
    const bLift = Math.round(hueShift * 14);
    const dirs: readonly [number, number][] = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
    ];
    for (let y = y0; y <= y1; y++) {
      const rowOff = y * cw;
      for (let x = x0; x <= x1; x++) {
        const p = rowOff + x;
        if (!dil[p] || alpha[p]) continue;
        let sr = 0;
        let sg = 0;
        let sb = 0;
        let found = 0;
        for (const [dx, dy] of dirs) {
          const nx = x + dx * radius;
          const ny = y + dy * radius;
          if (nx >= 0 && nx < cw && ny >= 0 && ny < ch) {
            const np = ny * cw + nx;
            if (alpha[np]) {
              sr += buf[np * 4] ?? 0;
              sg += buf[np * 4 + 1] ?? 0;
              sb += buf[np * 4 + 2] ?? 0;
              found++;
            }
          }
        }
        if (found === 0) {
          const halfR = Math.max(1, radius >> 1);
          for (const [dx, dy] of dirs) {
            const nx = x + dx * halfR;
            const ny = y + dy * halfR;
            if (nx >= 0 && nx < cw && ny >= 0 && ny < ch) {
              const np = ny * cw + nx;
              if (alpha[np]) {
                sr += buf[np * 4] ?? 0;
                sg += buf[np * 4 + 1] ?? 0;
                sb += buf[np * 4 + 2] ?? 0;
                found++;
              }
            }
          }
        }
        const idx = p * 4;
        if (found > 0) {
          buf[idx] = clamp(Math.round((sr / found) * rMul), 0, 255);
          buf[idx + 1] = clamp(Math.round((sg / found) * gMul), 0, 255);
          buf[idx + 2] = clamp(Math.round((sb / found) * bMul) + bLift, 0, 255);
          buf[idx + 3] = 255;
        } else {
          buf[idx] = 16;
          buf[idx + 1] = 16;
          buf[idx + 2] = 22;
          buf[idx + 3] = 255;
        }
        if (x < outMinX) outMinX = x;
        if (x > outMaxX) outMaxX = x;
        if (y < outMinY) outMinY = y;
        if (y > outMaxY) outMaxY = y;
      }
    }
  } else {
    for (let y = y0; y <= y1; y++) {
      const rowOff = y * cw;
      for (let x = x0; x <= x1; x++) {
        const p = rowOff + x;
        if (dil[p] && !alpha[p]) {
          const idx = p * 4;
          buf[idx] = solidCol[0];
          buf[idx + 1] = solidCol[1];
          buf[idx + 2] = solidCol[2];
          buf[idx + 3] = solidCol[3];
          if (x < outMinX) outMinX = x;
          if (x > outMaxX) outMaxX = x;
          if (y < outMinY) outMinY = y;
          if (y > outMaxY) outMaxY = y;
        }
      }
    }
  }

  if (bbox && outMinX <= outMaxX) {
    if (outMinX < bbox.minX) bbox.minX = outMinX;
    if (outMaxX > bbox.maxX) bbox.maxX = outMaxX;
    if (outMinY < bbox.minY) bbox.minY = outMinY;
    if (outMaxY > bbox.maxY) bbox.maxY = outMaxY;
    bbox.empty = false;
  }
}

export function applyInternalSelout(
  rawGrid: PixelGrid,
  opts?: { palette?: CqPaletteMap; pad?: boolean; hueShift?: number; darken?: number },
): string[][] {
  const grid = normalizeSingleGrid(rawGrid);
  const { gw, gh } = getGridDims(grid);
  if (gw === 0 || gh === 0) return [];
  const pad = opts?.pad !== false ? 1 : 0;
  const outW = gw + pad * 2;
  const outH = gh + pad * 2;
  const out: string[][] = Array.from({ length: outH }, () => new Array<string>(outW).fill("."));
  const pal = opts?.palette ?? {};
  const resolveHex = (tok: string): string | null => {
    if (!tok || tok === ".") return null;
    if (tok.startsWith("#")) return tok;
    const e = pal[tok];
    return typeof e === "string" ? e : e && typeof e.hex === "string" ? e.hex : null;
  };
  for (let r = 0; r < gh; r++) {
    for (let c = 0; c < gw; c++) {
      const tok = readGridCell(grid, r, c);
      if (tok !== ".") setMatrixCell(out, r + pad, c + pad, resolveHex(tok) ?? tok);
    }
  }
  const dirs: readonly [number, number][] = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  const hueShift = clamp(finiteNum(opts?.hueShift, 0.35), 0, 1);
  const darken = clamp(finiteNum(opts?.darken, 0.4), 0.15, 0.72);
  const borderCells: Array<[number, number, string]> = [];
  for (let r = 0; r < outH; r++) {
    for (let c = 0; c < outW; c++) {
      if (getMatrixCell(out, r, c) !== ".") continue;
      let sr = 0;
      let sg = 0;
      let sb = 0;
      let cnt = 0;
      for (const [dc, dr] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        const nbr = getMatrixCell(out, nr, nc);
        if (nr >= 0 && nr < outH && nc >= 0 && nc < outW && nbr !== ".") {
          const hx = resolveHex(nbr);
          if (hx) {
            const rgba = hexToRGBA(hx);
            sr += rgba[0];
            sg += rgba[1];
            sb += rgba[2];
            cnt++;
          }
        }
      }
      if (cnt > 0) {
        const [h, s, l] = rgbToHsl(sr / cnt, sg / cnt, sb / cnt);
        const nh = s > 0.06 ? shiftHueToward(h, 265, 22 * hueShift) : 252;
        const ns = clamp(s * 0.72 + 0.1, 0.08, 0.52);
        const nl = clamp(l * darken, 0.11, 0.28);
        const [rr, gg, bb] = hslToRgb(nh, ns, nl);
        borderCells.push([r, c, rgbaToHex(rr, gg, bb, 255)]);
      }
    }
  }
  for (const [br, bc, bhex] of borderCells) {
    setMatrixCell(out, br, bc, bhex);
  }
  return out;
}

export function evalEase(t: number, ease?: EaseName): number {
  const x = clamp(t, 0, 1);
  switch (ease) {
    case "easeInQuad":
      return x * x;
    case "easeOutQuad":
      return 1 - (1 - x) * (1 - x);
    case "easeInOutQuad":
      return x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
    case "easeOutCubic":
      return 1 - (1 - x) ** 3;
    case "easeOutExpo":
      return x >= 1 ? 1 : 1 - 2 ** (-10 * x);
    case "sinPulse":
      return Math.sin(x * Math.PI);
    default:
      return x;
  }
}

export function samplePose(
  rig: CqRig,
  timeSec: number,
  animPreset: "idle" | "float" | "none" = "idle",
): CqRig {
  if (!animPreset || animPreset === "none") return rig;
  const t = Number.isFinite(timeSec) ? timeSec : 0;
  const bob = Math.sin(t * 3.4);
  const sway = Math.sin(t * 1.7);
  const layers = rig.layers.map((L) => {
    const copy = { ...L };
    if (L.rigAnim && typeof L.rigAnim === "object") {
      const ra = L.rigAnim;
      const phase = finiteNum(ra.phase, 0);
      if (ra.bobY)
        copy.y =
          finiteNum(L.y, 0) +
          Math.sin(t * finiteNum(ra.bobFreq, 3.4) + phase) * finiteNum(ra.bobY, 0);
      if (ra.bobX)
        copy.x =
          finiteNum(L.x, 0) +
          Math.sin(t * finiteNum(ra.bobXFreq, 1.7) + phase) * finiteNum(ra.bobX, 0);
      if (ra.swayAngle)
        copy.angle =
          finiteNum(L.angle, 0) +
          Math.sin(t * finiteNum(ra.swayFreq, 1.7) + phase) * finiteNum(ra.swayAngle, 0);
      if (ra.scalePulse) {
        const s =
          1 + Math.sin(t * finiteNum(ra.pulseFreq, 3.4) + phase) * finiteNum(ra.scalePulse, 0);
        copy.scaleX = finiteNum(L.scaleX, 1) * s;
        copy.scaleY = finiteNum(L.scaleY, 1) * s;
      }
      return copy;
    }

    const role = resolveBoneRole(L);
    if (role === "static") return copy;

    if (animPreset === "idle") {
      if (role === "head") {
        copy.y = finiteNum(L.y, 0) + bob * 0.14;
        copy.angle = finiteNum(L.angle, 0) + sway * 1.6;
      } else if (role === "wing_l") {
        copy.angle = finiteNum(L.angle, 0) + bob * 2.4;
        copy.y = finiteNum(L.y, 0) + bob * 0.1;
      } else if (role === "wing_r") {
        copy.angle = finiteNum(L.angle, 0) - bob * 2.4;
        copy.y = finiteNum(L.y, 0) + bob * 0.1;
      } else if (role === "arm" || role === "weapon") {
        copy.y = finiteNum(L.y, 0) + bob * 0.12;
        copy.angle = finiteNum(L.angle, 0) + sway * 2.2;
      } else if (role === "cape" || role === "hair" || role === "accessory") {
        copy.angle = finiteNum(L.angle, 0) + Math.sin(t * 2.4 - 0.6) * 2.8;
        copy.y = finiteNum(L.y, 0) + bob * 0.1;
      } else if (role === "prop") {
        copy.y = finiteNum(L.y, 0) + bob * 0.16;
      } else if (role !== "leg") {
        copy.y = finiteNum(L.y, 0) + bob * 0.08;
      }
    } else if (animPreset === "float") {
      copy.y = finiteNum(L.y, 0) + bob * 0.45;
      if (role === "head") copy.angle = finiteNum(L.angle, 0) + sway * 2.0;
      else if (role === "cape" || role === "hair")
        copy.angle = finiteNum(L.angle, 0) + Math.sin(t * 3.4 - 0.8) * 4.0;
    }
    return copy;
  });
  return { ...rig, layers };
}

export function sampleAnimation(
  rig: CqRig,
  clipOrName: string | CqClip,
  progressOrTime: number,
  opts?: { weight?: number; useTimeSec?: boolean },
): CqRig {
  if (!clipOrName || clipOrName === "none") return rig;
  if (typeof clipOrName === "string" && (clipOrName === "idle" || clipOrName === "float")) {
    return samplePose(rig, finiteNum(progressOrTime, 0), clipOrName);
  }
  const clip: CqClip | undefined =
    typeof clipOrName === "string"
      ? (rig.clips?.[clipOrName] ?? BUILTIN_CLIPS[clipOrName])
      : clipOrName;
  if (!clip) return rig;

  const weight = clamp(finiteNum(opts?.weight, 1), 0, 1);
  if (weight <= 0) return rig;

  let p: number;
  if (opts?.useTimeSec) {
    const dur = Math.max(0.01, finiteNum(clip.duration, 0.5));
    const rawP = finiteNum(progressOrTime, 0) / dur;
    p = clip.loop ? ((rawP % 1) + 1) % 1 : clamp(rawP, 0, 1);
  } else {
    const rawP = finiteNum(progressOrTime, 0);
    p = clip.loop ? ((rawP % 1) + 1) % 1 : clamp(rawP, 0, 1);
  }

  const layers = rig.layers.map((l) => {
    const role = resolveBoneRole(l);
    const track = clip.tracks[l.id] ?? clip.tracks[role];
    if (!track || track.length === 0) return l;

    let k0: ClipKeyframe;
    let k1: ClipKeyframe;
    let u = 0;
    const first = track[0];
    const last = track[track.length - 1];
    if (!first || !last) return l;
    if (track.length === 1 || p <= finiteNum(first.t, 0)) {
      k0 = first;
      k1 = first;
    } else if (p >= finiteNum(last.t, 1)) {
      k0 = last;
      k1 = last;
    } else {
      k0 = first;
      k1 = last;
      for (let i = 0; i < track.length - 1; i++) {
        const a = track[i];
        const b = track[i + 1];
        if (!a || !b) continue;
        const t0 = finiteNum(a.t, 0);
        const t1 = finiteNum(b.t, 1);
        if (p >= t0 && p <= t1) {
          k0 = a;
          k1 = b;
          const span = Math.max(1e-6, t1 - t0);
          u = evalEase((p - t0) / span, k1.ease ?? k0.ease);
          break;
        }
      }
    }

    const copy = { ...l };
    if (k0.dx !== undefined || k1.dx !== undefined) {
      const dx = finiteNum(k0.dx, 0) + (finiteNum(k1.dx, 0) - finiteNum(k0.dx, 0)) * u;
      copy.x += dx * weight;
    }
    if (k0.dy !== undefined || k1.dy !== undefined) {
      const dy = finiteNum(k0.dy, 0) + (finiteNum(k1.dy, 0) - finiteNum(k0.dy, 0)) * u;
      copy.y += dy * weight;
    }
    if (k0.dAngle !== undefined || k1.dAngle !== undefined) {
      const dAngle =
        finiteNum(k0.dAngle, 0) + (finiteNum(k1.dAngle, 0) - finiteNum(k0.dAngle, 0)) * u;
      copy.angle += dAngle * weight;
    }
    if (k0.scaleX !== undefined || k1.scaleX !== undefined) {
      const sx = finiteNum(k0.scaleX, 1) + (finiteNum(k1.scaleX, 1) - finiteNum(k0.scaleX, 1)) * u;
      copy.scaleX *= 1 + (sx - 1) * weight;
    }
    if (k0.scaleY !== undefined || k1.scaleY !== undefined) {
      const sy = finiteNum(k0.scaleY, 1) + (finiteNum(k1.scaleY, 1) - finiteNum(k0.scaleY, 1)) * u;
      copy.scaleY *= 1 + (sy - 1) * weight;
    }
    if (k0.opacity !== undefined || k1.opacity !== undefined) {
      const op =
        finiteNum(k0.opacity, 1) + (finiteNum(k1.opacity, 1) - finiteNum(k0.opacity, 1)) * u;
      copy.opacity = clamp(copy.opacity * (1 + (op - 1) * weight), 0, 1);
    }
    if (weight >= 0.5 && (k0.zIndex !== undefined || k1.zIndex !== undefined)) {
      const chosen = u < 0.5 && k0.zIndex !== undefined ? k0.zIndex : (k1.zIndex ?? k0.zIndex);
      if (chosen !== undefined) copy.zIndex = chosen;
    }
    return copy;
  });
  return { ...rig, layers };
}

export function createSpringState(): SpringState {
  return new Map();
}

export function stepSpringPose(
  rig: CqRig,
  springState: SpringState,
  dtSec: number,
  opts?: { vx?: number; vy?: number },
): CqRig {
  const dt = clamp(Number(dtSec) || 0.016, 0.001, 0.1);
  const extVx = Number(opts?.vx) || 0;
  const extVy = Number(opts?.vy) || 0;
  const world = resolveWorldTransforms(rig);

  const layers = rig.layers.map((l) => {
    if (!l.spring) return l;
    const cfg: SpringConfig = l.spring === true ? {} : l.spring;
    const stiffness = clamp(cfg.stiffness ?? 18, 1, 120);
    const damping = clamp(cfg.damping ?? 0.78, 0.1, 0.98);
    const maxAngle = clamp(cfg.maxAngle ?? 18, 0, 90);
    const maxOffset = clamp(cfg.maxOffset ?? 1.5, 0, 12);
    const gainAngle = cfg.gainAngle ?? 4.5;
    const gainOffset = cfg.gainOffset ?? 0.25;

    const wEntry = world.get(l.id);
    const wx = wEntry ? wEntry.mat[4] : l.x;
    const wy = wEntry ? wEntry.mat[5] : l.y;

    let st = springState.get(l.id);
    if (!st) {
      st = { prevX: wx, prevY: wy, ang: 0, angVel: 0, offX: 0, offY: 0, velX: 0, velY: 0 };
      springState.set(l.id, st);
      return l;
    }

    const vx = (wx - st.prevX) / dt + extVx;
    const vy = (wy - st.prevY) / dt + extVy;
    st.prevX = wx;
    st.prevY = wy;

    const targetAng = clamp(-vx * gainAngle, -maxAngle, maxAngle);
    const targetOx = clamp(-vx * gainOffset, -maxOffset, maxOffset);
    const targetOy = clamp(-vy * gainOffset, -maxOffset, maxOffset);

    const dampMul = damping ** (dt * 60);
    st.angVel = (st.angVel + (targetAng - st.ang) * stiffness * dt) * dampMul;
    st.ang = clamp(st.ang + st.angVel * dt, -maxAngle, maxAngle);
    st.velX = (st.velX + (targetOx - st.offX) * stiffness * dt) * dampMul;
    st.offX = clamp(st.offX + st.velX * dt, -maxOffset, maxOffset);
    st.velY = (st.velY + (targetOy - st.offY) * stiffness * dt) * dampMul;
    st.offY = clamp(st.offY + st.velY * dt, -maxOffset, maxOffset);

    return {
      ...l,
      x: l.x + st.offX,
      y: l.y + st.offY,
      angle: l.angle + st.ang,
    };
  });
  return { ...rig, layers };
}

export function sampleEffectTracks(rig: CqRig, progress: number): CqRig {
  const p = clamp(finiteNum(progress, 0), 0, 1);
  const layers = rig.layers.map((l) => {
    const anim = l.anim ?? (!l.parentId ? rig.anim : undefined);
    if (!anim) return l;
    const u = evalEase(p, anim.ease ?? "easeOutCubic");
    const copy = { ...l };
    if (anim.dx !== undefined) copy.x = finiteNum(l.x, 0) + finiteNum(anim.dx, 0) * u;
    if (anim.dy !== undefined) copy.y = finiteNum(l.y, 0) + finiteNum(anim.dy, 0) * u;
    if (anim.angleFrom !== undefined || anim.angleTo !== undefined) {
      const a0 = finiteNum(anim.angleFrom, finiteNum(l.angle, 0));
      const a1 = finiteNum(anim.angleTo, a0);
      copy.angle = a0 + (a1 - a0) * u;
    }
    if (anim.scaleFrom !== undefined || anim.scaleTo !== undefined) {
      const s0 = finiteNum(anim.scaleFrom, 1);
      const s1 = finiteNum(anim.scaleTo, s0);
      const sc = s0 + (s1 - s0) * u;
      copy.scaleX = finiteNum(l.scaleX, 1) * sc;
      copy.scaleY = finiteNum(l.scaleY, 1) * sc;
    }
    let alpha = finiteNum(l.opacity, 1);
    if (anim.alphaFrom !== undefined || anim.alphaTo !== undefined) {
      const al0 = finiteNum(anim.alphaFrom, 1);
      const al1 = finiteNum(anim.alphaTo, al0);
      alpha *= al0 + (al1 - al0) * u;
    }
    if (anim.fadeOutAfter !== undefined && p > anim.fadeOutAfter && anim.fadeOutAfter < 1) {
      alpha *= clamp(1 - (p - anim.fadeOutAfter) / (1 - anim.fadeOutAfter), 0, 1);
    }
    copy.opacity = clamp(alpha, 0, 1);
    return copy;
  });
  return { ...rig, layers };
}

export interface RenderBufferOptions {
  pixelScale?: number;
  padPx?: number;
  outlineMode?: OutlineMode;
  outlineRatio?: number;
  outlineColor?: RgbaTuple | string;
  seloutHueShift?: number;
  paletteOverride?: CqPaletteMap | null;
  rotQuality?: "nearest" | "smooth2x";
  snapToPixelGrid?: boolean;
  frameIndex?: number;
  progress?: number;
  timeSec?: number;
  cacheKey?: string;
  isolatedLayerId?: string;
}

export interface CqPixelRenderer {
  renderToBuffer(rig: CqRig, opts?: RenderBufferOptions): RenderBufferResult;
  clearCache(): void;
  dispose(): void;
}

function paletteFingerprint(pal: CqPaletteMap, ov?: CqPaletteMap | null): string {
  const parts: string[] = [];
  for (const [k, v] of Object.entries(pal)) {
    parts.push(`${k}:${typeof v === "string" ? v : v.hex}`);
  }
  if (ov) {
    parts.push("|");
    for (const [k, v] of Object.entries(ov)) {
      parts.push(`${k}:${typeof v === "string" ? v : v.hex}`);
    }
  }
  return parts.join(",");
}

export function computeFrameCacheKey(rig: CqRig, opts?: RenderBufferOptions): string {
  const o = opts ?? {};
  const P = Math.max(1, Math.round(finiteNum(o.pixelScale, 4)));
  const om = o.outlineMode ?? rig.outlineMode ?? "none";
  const orat = Number(finiteNum(o.outlineRatio ?? rig.outlineRatio, 0.2)).toFixed(2);
  const fKey =
    o.frameIndex !== undefined
      ? `fi:${Math.floor(o.frameIndex)}`
      : o.progress !== undefined
        ? `p:${Math.round(clamp(o.progress, 0, 1) * 16)}`
        : o.timeSec !== undefined
          ? `t:${Math.floor(o.timeSec * 12)}`
          : "s";
  const palFp = o.paletteOverride ? paletteFingerprint({}, o.paletteOverride) : "";
  let poseFp = "";
  for (const L of rig.layers) {
    if (!L || L.visible === false) continue;
    poseFp += `${L.id}:${Math.round(finiteNum(L.x, 0) * 4)},${Math.round(finiteNum(L.y, 0) * 4)},${Math.round(finiteNum(L.angle, 0) * 2)};`;
  }
  return `${rig.id || "rig"}|${P}|${om}|${orat}|${fKey}|${palFp}|${poseFp}`;
}

export function createRenderer(rendererOpts?: {
  lutCacheSize?: number;
  frameCacheSize?: number;
}): CqPixelRenderer {
  const maxLut = rendererOpts?.lutCacheSize ?? 32;
  const maxFrame = rendererOpts?.frameCacheSize ?? 24;
  const lutCache = new Map<string, Map<string, RgbaTuple>>();
  const frameCache = new Map<string, RenderBufferResult>();

  let bufPool = new Uint8ClampedArray(0);
  let alphaPool = new Uint8Array(0);
  let tmpPool = new Uint8Array(0);
  let dilPool = new Uint8Array(0);

  const getLut = (pal: CqPaletteMap, ov?: CqPaletteMap | null): Map<string, RgbaTuple> => {
    const key = paletteFingerprint(pal, ov);
    const hit = lutCache.get(key);
    if (hit) {
      lutCache.delete(key);
      lutCache.set(key, hit);
      return hit;
    }
    const lut = buildColorLUT(pal, ov);
    lutCache.set(key, lut);
    if (lutCache.size > maxLut) {
      const oldest = lutCache.keys().next().value;
      if (oldest !== undefined) lutCache.delete(oldest);
    }
    return lut;
  };

  return {
    renderToBuffer(rig, opts) {
      const o = opts ?? {};
      if (o.cacheKey) {
        const cached = frameCache.get(o.cacheKey);
        if (cached) {
          frameCache.delete(o.cacheKey);
          frameCache.set(o.cacheKey, cached);
          return { ...cached, cacheHit: true };
        }
      }

      const P = Math.max(1, Number(o.pixelScale) || 30);
      const padPx = Math.max(0, Math.round(Number(o.padPx) || 0));
      const outlineMode = o.outlineMode ?? rig.outlineMode;
      const outlineRatio = o.outlineRatio ?? rig.outlineRatio;
      const effSnap =
        o.snapToPixelGrid !== undefined ? Boolean(o.snapToPixelGrid) : outlineMode === "none";

      let cw: number;
      let ch: number;
      let targetLayers: CqLayer[];
      let transforms: Map<string, WorldTransformEntry>;

      if (o.isolatedLayerId) {
        const iso = rig.layers.find((l) => l.id === o.isolatedLayerId);
        const grid = iso ? resolveLayerGrid(iso, o) : [];
        const { gw, gh } = getGridDims(grid);
        cw = Math.max(1, (gw + 2) * P + padPx * 2);
        ch = Math.max(1, (gh + 2) * P + padPx * 2);
        targetLayers = iso ? [iso] : [];
        transforms = new Map();
        if (iso) {
          const mat: AffineMatrix = [1, 0, 0, 1, 1, 1];
          transforms.set(iso.id, {
            mat,
            inv: [1, 0, 0, 1, -1, -1],
            opacity: clamp(iso.opacity, 0, 1),
          });
        }
      } else {
        cw = Math.max(1, Math.round(rig.stageW * P) + padPx * 2);
        ch = Math.max(1, Math.round(rig.stageH * P) + padPx * 2);
        targetLayers = getOrderedLayers(rig.layers);
        transforms = resolveWorldTransforms(rig, {
          ...(o.frameIndex !== undefined ? { frameIndex: o.frameIndex } : {}),
          ...(o.progress !== undefined ? { progress: o.progress } : {}),
          ...(o.timeSec !== undefined ? { timeSec: o.timeSec } : {}),
          snapToPixelGrid: effSnap,
        });
      }

      const byteLen = cw * ch * 4;
      const pxLen = cw * ch;
      if (bufPool.length < byteLen) bufPool = new Uint8ClampedArray(byteLen);
      if (alphaPool.length < pxLen) alphaPool = new Uint8Array(pxLen);
      if (tmpPool.length < pxLen) tmpPool = new Uint8Array(pxLen);
      if (dilPool.length < pxLen) dilPool = new Uint8Array(pxLen);

      const view = bufPool.subarray(0, byteLen);
      view.fill(0);

      const bbox: RenderBBox = { minX: cw, minY: ch, maxX: -1, maxY: -1, empty: true };
      const deferred: CqLayer[] = [];

      const drawLayer = (l: CqLayer): void => {
        const entry = transforms.get(l.id);
        if (!entry) return;
        const mergedOv =
          l.paletteOverride || o.paletteOverride
            ? { ...(l.paletteOverride ?? {}), ...(o.paletteOverride ?? {}) }
            : null;
        const lut = getLut(rig.palette, mergedOv);
        rasterizeLayer(view, cw, ch, l, entry, lut, bbox, {
          pixelScale: P,
          padPx,
          rotQuality: o.rotQuality ?? "nearest",
          ...(o.frameIndex !== undefined ? { frameIndex: o.frameIndex } : {}),
          ...(o.progress !== undefined ? { progress: o.progress } : {}),
          ...(o.timeSec !== undefined ? { timeSec: o.timeSec } : {}),
        });
      };

      for (const l of targetLayers) {
        if (l.skipOutline) deferred.push(l);
        else drawLayer(l);
      }

      if (outlineMode !== "none" && !bbox.empty) {
        applyOutline(
          view,
          cw,
          ch,
          P,
          {
            mode: outlineMode,
            ratio: outlineRatio,
            ...(o.outlineColor ? { outlineColor: o.outlineColor } : {}),
            ...(o.seloutHueShift !== undefined ? { seloutHueShift: o.seloutHueShift } : {}),
            bbox,
          },
          { alpha: alphaPool, tmp: tmpPool, dil: dilPool },
        );
      }

      for (const l of deferred) drawLayer(l);

      const out: RenderBufferResult = {
        width: cw,
        height: ch,
        data: o.cacheKey ? new Uint8ClampedArray(view) : view,
        bbox,
        cacheHit: false,
      };
      if (o.cacheKey) {
        frameCache.set(o.cacheKey, out);
        if (frameCache.size > maxFrame) {
          const oldest = frameCache.keys().next().value;
          if (oldest !== undefined) frameCache.delete(oldest);
        }
      }
      return out;
    },

    clearCache() {
      lutCache.clear();
      frameCache.clear();
    },

    dispose() {
      lutCache.clear();
      frameCache.clear();
      bufPool = new Uint8ClampedArray(0);
      alphaPool = new Uint8Array(0);
      tmpPool = new Uint8Array(0);
      dilPool = new Uint8Array(0);
    },
  };
}

let defaultRenderer: CqPixelRenderer | null = null;

export function renderToBuffer(rig: CqRig, opts?: RenderBufferOptions): RenderBufferResult {
  if (!defaultRenderer) defaultRenderer = createRenderer();
  const res = defaultRenderer.renderToBuffer(rig, opts);
  return { ...res, data: new Uint8ClampedArray(res.data) };
}

export function mapToCell(
  rig: CqRig,
  layerId: string,
  canvasX: number,
  canvasY: number,
  opts?: { pixelScale?: number; padPx?: number; snapToPixelGrid?: boolean },
): { col: number; row: number; inside: boolean } | null {
  const layer = rig.layers.find((l) => l.id === layerId);
  if (!layer) return null;
  const P = Math.max(1, Number(opts?.pixelScale) || 30);
  const padPx = Math.max(0, Math.round(Number(opts?.padPx) || 0));
  const snap =
    opts?.snapToPixelGrid !== undefined
      ? Boolean(opts.snapToPixelGrid)
      : rig.outlineMode === "none";
  const entry = resolveWorldTransforms(rig, { snapToPixelGrid: snap }).get(layerId);
  if (!entry?.inv) return null;
  const { gw, gh } = getGridDims(layer.grid);
  const wx = (canvasX - padPx) / P;
  const wy = (canvasY - padPx) / P;
  const lx = entry.inv[0] * wx + entry.inv[2] * wy + entry.inv[4];
  const ly = entry.inv[1] * wx + entry.inv[3] * wy + entry.inv[5];
  let col = Math.floor(lx);
  let row = Math.floor(ly);
  if (layer.flipX) col = gw - 1 - col;
  if (layer.flipY) row = gh - 1 - row;
  return { col, row, inside: col >= 0 && col < gw && row >= 0 && row < gh };
}

export function hitTest(
  rig: CqRig,
  canvasX: number,
  canvasY: number,
  opts?: { pixelScale?: number; padPx?: number; snapToPixelGrid?: boolean },
): { layerId: string; col: number; row: number; token: string } | null {
  const ordered = getOrderedLayers(rig.layers);
  for (let i = ordered.length - 1; i >= 0; i--) {
    const l = ordered[i];
    if (!l?.visible) continue;
    const hit = mapToCell(rig, l.id, canvasX, canvasY, opts);
    if (!hit?.inside) continue;
    const tok = readGridCell(l.grid, hit.row, hit.col);
    if (!isEmptyToken(tok)) return { layerId: l.id, col: hit.col, row: hit.row, token: tok };
  }
  return null;
}

export function convertLayerGridToMatrix(layer: CqLayer): CqLayer {
  const toMat = (g: PixelGrid): string[][] =>
    g.map((row) => (typeof row === "string" ? row.split("") : [...row]));
  layer.grid = toMat(layer.grid);
  if (Array.isArray(layer.frames)) {
    layer.frames = layer.frames.map((f) => toMat(f));
  }
  return layer;
}

export function setPixel(
  layer: CqLayer,
  c: number,
  r: number,
  token: string,
  frameIndex?: number,
  opts?: { autoUpgrade?: boolean },
): boolean {
  const target = getLayerFrameGrid(layer, frameIndex);
  const { gw, gh } = getGridDims(target);
  if (r < 0 || r >= gh || c < 0 || c >= gw) return false;
  const tok = isEmptyToken(token) ? "." : token;
  if (tok.length > 1 && typeof target[0] === "string" && opts?.autoUpgrade !== false) {
    convertLayerGridToMatrix(layer);
    return setPixel(layer, c, r, tok, frameIndex, { autoUpgrade: false });
  }
  const row = target[r];
  if (typeof row === "string") {
    const padded = row.length < gw ? row.padEnd(gw, ".") : row;
    (target as string[])[r] = padded.slice(0, c) + tok.charAt(0) + padded.slice(c + 1);
  } else if (Array.isArray(row)) {
    while (row.length < gw) row.push(".");
    row[c] = tok;
  }
  if (frameIndex === 0 && Array.isArray(layer.frames) && layer.frames[0]) {
    layer.grid = layer.frames[0];
  }
  return true;
}

export function drawLine(
  layer: CqLayer,
  c0: number,
  r0: number,
  c1: number,
  r1: number,
  token: string,
  frameIndex?: number,
): void {
  let x0 = Math.round(c0);
  let y0 = Math.round(r0);
  const x1 = Math.round(c1);
  const y1 = Math.round(r1);
  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx - dy;
  for (let steps = 0; steps < 4096; steps++) {
    setPixel(layer, x0, y0, token, frameIndex);
    if (x0 === x1 && y0 === y1) break;
    const e2 = err * 2;
    if (e2 > -dy) {
      err -= dy;
      x0 += sx;
    }
    if (e2 < dx) {
      err += dx;
      y0 += sy;
    }
  }
}

export function drawRect(
  layer: CqLayer,
  c0: number,
  r0: number,
  c1: number,
  r1: number,
  token: string,
  opts?: { filled?: boolean; frameIndex?: number },
): void {
  const x0 = Math.min(Math.round(c0), Math.round(c1));
  const x1 = Math.max(Math.round(c0), Math.round(c1));
  const y0 = Math.min(Math.round(r0), Math.round(r1));
  const y1 = Math.max(Math.round(r0), Math.round(r1));
  const filled = opts?.filled !== false;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      if (filled || x === x0 || x === x1 || y === y0 || y === y1) {
        setPixel(layer, x, y, token, opts?.frameIndex);
      }
    }
  }
}

export function drawEllipse(
  layer: CqLayer,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  token: string,
  opts?: { filled?: boolean; frameIndex?: number; autoUpgrade?: boolean },
): void {
  const frameIndex = opts?.frameIndex;
  const grid = getLayerFrameGrid(layer, frameIndex);
  const { gw, gh } = getGridDims(grid);
  if (gw === 0 || gh === 0) return;
  const filled = opts?.filled !== false;
  const maxDim = Math.max(gw, gh) * 2;
  const arx = clamp(Math.abs(finiteNum(rx, 1)), 0.5, maxDim);
  const ary = clamp(Math.abs(finiteNum(ry, 1)), 0.5, maxDim);
  const minC = Math.max(0, Math.floor(cx - arx));
  const maxC = Math.min(gw - 1, Math.ceil(cx + arx));
  const minR = Math.max(0, Math.floor(cy - ary));
  const maxR = Math.min(gh - 1, Math.ceil(cy + ary));
  if (minC > maxC || minR > maxR) return;
  const invRx2 = 1 / (arx * arx);
  const invRy2 = 1 / (ary * ary);
  const innerRx = Math.max(0, arx - 1);
  const innerRy = Math.max(0, ary - 1);
  const invIRx2 = innerRx > 0 ? 1 / (innerRx * innerRx) : 0;
  const invIRy2 = innerRy > 0 ? 1 / (innerRy * innerRy) : 0;
  for (let r = minR; r <= maxR; r++) {
    const dy = r - cy;
    for (let c = minC; c <= maxC; c++) {
      const dx = c - cx;
      const dOut = dx * dx * invRx2 + dy * dy * invRy2;
      if (dOut > 1.0 + 1e-6) continue;
      if (!filled && innerRx > 0 && innerRy > 0) {
        const dIn = dx * dx * invIRx2 + dy * dy * invIRy2;
        if (dIn < 1.0 - 1e-6) continue;
      }
      setPixel(layer, c, r, token, frameIndex, opts);
    }
  }
}

export function floodFill(
  layer: CqLayer,
  sc: number,
  sr: number,
  newToken: string,
  frameIndex?: number,
): number {
  const target = getLayerFrameGrid(layer, frameIndex);
  const { gw, gh } = getGridDims(target);
  if (sr < 0 || sr >= gh || sc < 0 || sc >= gw) return 0;
  const oldTok = readGridCell(target, sr, sc);
  const repTok = isEmptyToken(newToken) ? "." : newToken;
  if (oldTok === repTok) return 0;
  const stack: Array<[number, number]> = [[sc, sr]];
  const seen = new Uint8Array(gw * gh);
  let filled = 0;
  while (stack.length > 0) {
    const pair = stack.pop();
    if (!pair) break;
    const c = pair[0];
    const r = pair[1];
    if (c < 0 || c >= gw || r < 0 || r >= gh) continue;
    const idx = r * gw + c;
    if (seen[idx]) continue;
    if (readGridCell(target, r, c) !== oldTok) continue;
    seen[idx] = 1;
    setPixel(layer, c, r, repTok, frameIndex);
    filled++;
    stack.push([c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]);
  }
  return filled;
}

export interface TrimGridResult {
  grid: PixelGrid;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
  empty: boolean;
}

export function trimGrid(rawGrid: PixelGrid, opts?: { pad?: number }): TrimGridResult {
  const pad = Math.max(0, Math.round(finiteNum(opts?.pad, 0)));
  const grid = normalizeSingleGrid(rawGrid);
  const { gw, gh } = getGridDims(grid);
  const isMat = Array.isArray(grid[0]);
  let minX = gw;
  let minY = gh;
  let maxX = -1;
  let maxY = -1;
  for (let r = 0; r < gh; r++) {
    for (let c = 0; c < gw; c++) {
      if (!isEmptyToken(readGridCell(grid, r, c))) {
        if (c < minX) minX = c;
        if (c > maxX) maxX = c;
        if (r < minY) minY = r;
        if (r > maxY) maxY = r;
      }
    }
  }
  if (maxX < minX || maxY < minY) {
    return {
      grid: isMat ? [["."]] : ["."],
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1,
      empty: true,
    };
  }
  const outW = maxX - minX + 1 + pad * 2;
  const outH = maxY - minY + 1 + pad * 2;
  if (isMat) {
    const out: string[][] = [];
    for (let r = 0; r < outH; r++) {
      const sr = minY + (r - pad);
      const row = new Array<string>(outW);
      for (let c = 0; c < outW; c++) {
        const sc = minX + (c - pad);
        row[c] =
          sr >= minY && sr <= maxY && sc >= minX && sc <= maxX ? readGridCell(grid, sr, sc) : ".";
      }
      out.push(row);
    }
    return {
      grid: out,
      offsetX: minX - pad,
      offsetY: minY - pad,
      width: outW,
      height: outH,
      empty: false,
    };
  }
  const out: string[] = [];
  for (let r = 0; r < outH; r++) {
    const sr = minY + (r - pad);
    let row = "";
    for (let c = 0; c < outW; c++) {
      const sc = minX + (c - pad);
      row +=
        sr >= minY && sr <= maxY && sc >= minX && sc <= maxX
          ? readGridCell(grid, sr, sc).charAt(0) || "."
          : ".";
    }
    out.push(row);
  }
  return {
    grid: out,
    offsetX: minX - pad,
    offsetY: minY - pad,
    width: outW,
    height: outH,
    empty: false,
  };
}

export interface ConnectedComponentResult {
  coords: Array<[number, number]>;
  mask: Uint8Array;
  width: number;
  height: number;
  bounds: { minX: number; minY: number; maxX: number; maxY: number };
}

export function extractConnectedComponent(
  layer: Pick<CqLayer, "grid" | "frames">,
  startC: number,
  startR: number,
  opts?: { mode?: "nonEmpty" | "sameToken"; connectivity?: 4 | 8; frameIndex?: number },
): ConnectedComponentResult {
  const grid = getLayerFrameGrid(layer, opts?.frameIndex);
  const { gw, gh } = getGridDims(grid);
  const mask = new Uint8Array(gw * gh);
  const coords: Array<[number, number]> = [];
  const bounds = { minX: gw, minY: gh, maxX: -1, maxY: -1 };
  if (startC < 0 || startC >= gw || startR < 0 || startR >= gh) {
    return { coords, mask, width: gw, height: gh, bounds };
  }
  const startTok = readGridCell(grid, startR, startC);
  if (isEmptyToken(startTok)) return { coords, mask, width: gw, height: gh, bounds };

  const mode = opts?.mode ?? "nonEmpty";
  const dirs: readonly [number, number][] =
    opts?.connectivity === 8
      ? [
          [-1, 0],
          [1, 0],
          [0, -1],
          [0, 1],
          [-1, -1],
          [1, -1],
          [-1, 1],
          [1, 1],
        ]
      : [
          [-1, 0],
          [1, 0],
          [0, -1],
          [0, 1],
        ];

  const stack: Array<[number, number]> = [[startC, startR]];
  while (stack.length > 0) {
    const pair = stack.pop();
    if (!pair) break;
    const c = pair[0];
    const r = pair[1];
    if (c < 0 || c >= gw || r < 0 || r >= gh) continue;
    const idx = r * gw + c;
    if (mask[idx]) continue;
    const tok = readGridCell(grid, r, c);
    if (isEmptyToken(tok)) continue;
    if (mode === "sameToken" && tok !== startTok) continue;
    mask[idx] = 1;
    coords.push([c, r]);
    if (c < bounds.minX) bounds.minX = c;
    if (c > bounds.maxX) bounds.maxX = c;
    if (r < bounds.minY) bounds.minY = r;
    if (r > bounds.maxY) bounds.maxY = r;
    for (const [dc, dr] of dirs) stack.push([c + dc, r + dr]);
  }
  return { coords, mask, width: gw, height: gh, bounds };
}

export function extractMaskToLayer(
  layer: CqLayer,
  maskOrCoords: Uint8Array | readonly [number, number][],
  opts?: {
    id?: string;
    name?: string;
    parentId?: string | null;
    pivotX?: number;
    pivotY?: number;
    boneRole?: BoneRole;
    spring?: boolean | SpringConfig;
    blendMode?: BlendMode;
    skipOutline?: boolean;
    eraseFromSource?: boolean;
    frameIndex?: number;
  },
): CqLayer | null {
  const srcGrid = getLayerFrameGrid(layer, opts?.frameIndex);
  const grid = normalizeSingleGrid(srcGrid);
  const { gw, gh } = getGridDims(grid);
  if (gw === 0 || gh === 0) return null;
  const isMat = Array.isArray(grid[0]);
  const sel = new Uint8Array(gw * gh);
  if (maskOrCoords instanceof Uint8Array) {
    const len = Math.min(sel.length, maskOrCoords.length);
    for (let i = 0; i < len; i++) sel[i] = maskOrCoords[i] ? 1 : 0;
  } else {
    for (const pt of maskOrCoords) {
      const c = pt[0];
      const r = pt[1];
      if (c >= 0 && c < gw && r >= 0 && r < gh) sel[r * gw + c] = 1;
    }
  }

  let minX = gw;
  let maxX = -1;
  let minY = gh;
  let maxY = -1;
  for (let r = 0; r < gh; r++) {
    for (let c = 0; c < gw; c++) {
      if (sel[r * gw + c] && readGridCell(grid, r, c) !== ".") {
        if (c < minX) minX = c;
        if (c > maxX) maxX = c;
        if (r < minY) minY = r;
        if (r > maxY) maxY = r;
      }
    }
  }
  if (maxX < minX || maxY < minY) return null;

  const outW = maxX - minX + 1;
  const outH = maxY - minY + 1;
  const eraseFromSource = opts?.eraseFromSource === true;
  if (eraseFromSource) {
    for (let r = 0; r < gh; r++) {
      for (let c = 0; c < gw; c++) {
        if (sel[r * gw + c]) setPixel(layer, c, r, ".", opts?.frameIndex);
      }
    }
  }

  let extGrid: PixelGrid;
  if (isMat) {
    const mat: string[][] = [];
    for (let r = minY; r <= maxY; r++) {
      const row = new Array<string>(outW);
      for (let c = minX; c <= maxX; c++) {
        row[c - minX] = sel[r * gw + c] ? readGridCell(grid, r, c) : ".";
      }
      mat.push(row);
    }
    extGrid = mat;
  } else {
    const rows: string[] = [];
    for (let r = minY; r <= maxY; r++) {
      let row = "";
      for (let c = minX; c <= maxX; c++) {
        row += sel[r * gw + c] ? readGridCell(grid, r, c).charAt(0) || "." : ".";
      }
      rows.push(row);
    }
    extGrid = rows;
  }

  const parentId = opts?.parentId !== undefined ? opts.parentId : layer.id || null;
  const isChildOfSource = Boolean(parentId && parentId === layer.id);
  const effX = layer.flipX ? gw - minX - outW : minX;
  const effY = layer.flipY ? gh - minY - outH : minY;

  return {
    id: opts?.id || `${layer.id || "layer"}_part`,
    name: opts?.name || "提取部件",
    parentId: parentId || null,
    x: isChildOfSource ? effX : finiteNum(layer.x, 0) + effX,
    y: isChildOfSource ? effY : finiteNum(layer.y, 0) + effY,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: clamp(finiteNum(opts?.pivotX, 0.5), 0, 1),
    pivotY: clamp(finiteNum(opts?.pivotY, 0.5), 0, 1),
    flipX: layer.flipX,
    flipY: layer.flipY,
    opacity: 1,
    visible: true,
    locked: false,
    blendMode: opts?.blendMode ?? layer.blendMode ?? "normal",
    skipOutline: opts?.skipOutline !== undefined ? Boolean(opts.skipOutline) : false,
    grid: extGrid,
    ...(opts?.boneRole && VALID_BONE_ROLE_SET.has(opts.boneRole)
      ? { boneRole: opts.boneRole }
      : {}),
    ...(opts?.spring !== undefined ? { spring: opts.spring } : {}),
  };
}

export function splitByComponents(
  layer: CqLayer,
  opts?: {
    connectivity?: 4 | 8;
    minPixels?: number;
    parentId?: string | null;
    frameIndex?: number;
  },
): CqLayer[] {
  const srcGrid = getLayerFrameGrid(layer, opts?.frameIndex);
  const grid = normalizeSingleGrid(srcGrid);
  const { gw, gh } = getGridDims(grid);
  if (gw === 0 || gh === 0) return [];
  const minPixels = Math.max(1, Math.round(finiteNum(opts?.minPixels, 1)));
  const conn: 4 | 8 = opts?.connectivity ?? 4;
  const visited = new Uint8Array(gw * gh);
  const parts: CqLayer[] = [];
  let idxCounter = 0;

  for (let r = 0; r < gh; r++) {
    for (let c = 0; c < gw; c++) {
      const idx = r * gw + c;
      if (visited[idx] || readGridCell(grid, r, c) === ".") continue;
      const comp = extractConnectedComponent({ grid }, c, r, {
        mode: "nonEmpty",
        connectivity: conn,
      });
      for (const [cx, cy] of comp.coords) visited[cy * gw + cx] = 1;
      if (comp.coords.length < minPixels) continue;
      const partId = `${layer.id || "part"}_${idxCounter++}`;
      const partName = `${layer.name || layer.id || "部件"} #${idxCounter}`;
      const extracted = extractMaskToLayer(layer, comp.coords, {
        id: partId,
        name: partName,
        parentId: opts?.parentId !== undefined ? opts.parentId : (layer.parentId ?? null),
        eraseFromSource: false,
        ...(opts?.frameIndex !== undefined ? { frameIndex: opts.frameIndex } : {}),
      });
      if (extracted) parts.push(extracted);
    }
  }
  return parts;
}

export function computeRigBounds(
  rig: CqRig,
  opts?: { frameIndex?: number; progress?: number; timeSec?: number; includeTransparent?: boolean },
): {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
  empty: boolean;
} {
  const transforms = resolveWorldTransforms(rig, opts);
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const L of rig.layers) {
    if (!L || L.visible === false) continue;
    const grid = resolveLayerGrid(L, opts);
    const { gw, gh } = getGridDims(grid);
    if (gw === 0 || gh === 0) continue;
    const entry = transforms.get(L.id);
    if (!entry) continue;

    let c0 = 0;
    let c1 = gw - 1;
    let r0 = 0;
    let r1 = gh - 1;
    if (!opts?.includeTransparent) {
      c0 = gw;
      c1 = -1;
      r0 = gh;
      r1 = -1;
      for (let r = 0; r < gh; r++) {
        for (let c = 0; c < gw; c++) {
          if (!isEmptyToken(readGridCell(grid, r, c))) {
            const rc = L.flipX ? gw - 1 - c : c;
            const rr = L.flipY ? gh - 1 - r : r;
            if (rc < c0) c0 = rc;
            if (rc > c1) c1 = rc;
            if (rr < r0) r0 = rr;
            if (rr > r1) r1 = rr;
          }
        }
      }
      if (c1 < c0 || r1 < r0) continue;
    }

    const m = entry.mat;
    const corners: readonly [number, number][] = [
      [c0, r0],
      [c1 + 1, r0],
      [c0, r1 + 1],
      [c1 + 1, r1 + 1],
    ];
    for (const [cx, cy] of corners) {
      const wx = m[0] * cx + m[2] * cy + m[4];
      const wy = m[1] * cx + m[3] * cy + m[5];
      if (wx < minX) minX = wx;
      if (wx > maxX) maxX = wx;
      if (wy < minY) minY = wy;
      if (wy > maxY) maxY = wy;
    }
  }
  if (!Number.isFinite(minX) || !Number.isFinite(maxX)) {
    return { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0, empty: true };
  }
  return { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY, empty: false };
}

export function autoFitRigStage(
  rig: CqRig,
  opts?: {
    minW?: number;
    minH?: number;
    padX?: number;
    padTop?: number;
    padBottom?: number;
    alignY?: "bottom" | "center";
    mutate?: boolean;
  },
): CqRig {
  const out = opts?.mutate ? rig : cloneData(rig);
  const bounds = computeRigBounds(out);
  if (bounds.empty) return out;
  const minW = Math.max(1, Math.round(finiteNum(opts?.minW, 32)));
  const minH = Math.max(1, Math.round(finiteNum(opts?.minH, 32)));
  const padX = Math.max(0, Math.round(finiteNum(opts?.padX, 2)));
  const padTop = Math.max(0, Math.round(finiteNum(opts?.padTop, 2)));
  const padBottom = Math.max(0, Math.round(finiteNum(opts?.padBottom, 2)));

  out.stageW = Math.max(minW, Math.ceil(bounds.width) + padX * 2);
  out.stageH = Math.max(minH, Math.ceil(bounds.height) + padTop + padBottom);

  const alignY = opts?.alignY ?? "bottom";
  const shiftX = Math.round((out.stageW - bounds.width) * 0.5 - bounds.minX);
  const shiftY =
    alignY === "center"
      ? Math.round((out.stageH - bounds.height) * 0.5 - bounds.minY)
      : Math.round(out.stageH - padBottom - bounds.maxY);

  for (const L of out.layers) {
    if (L && !L.parentId) {
      L.x = Number((finiteNum(L.x, 0) + shiftX).toFixed(3));
      L.y = Number((finiteNum(L.y, 0) + shiftY).toFixed(3));
    }
  }
  return out;
}

export function rasterizePrimitivesToGrid(
  w: number,
  h: number,
  primitives: readonly CqPrimitive[],
  opts?: { matrix?: boolean; mirrorX?: boolean },
): PixelGrid {
  const gw = clamp(Math.round(finiteNum(w, 16)), 1, 128);
  const gh = clamp(Math.round(finiteNum(h, 16)), 1, 128);
  const mirrorX = Boolean(opts?.mirrorX);
  const useMatrix = Boolean(opts?.matrix);
  const mat: string[][] = Array.from({ length: gh }, () => new Array<string>(gw).fill("."));

  const setCell = (c: number, r: number, tok: string): void => {
    if (r < 0 || r >= gh || c < 0 || c >= gw) return;
    setMatrixCell(mat, r, c, isEmptyToken(tok) ? "." : tok);
  };

  const putOne = (x: number, y: number, tok: string, useMir: boolean): void => {
    const ix = Math.round(x);
    const iy = Math.round(y);
    setCell(ix, iy, tok);
    if (useMir) setCell(gw - 1 - ix, iy, tok);
  };

  const stampBrush = (
    x: number,
    y: number,
    thickness: number,
    tok: string,
    useMir: boolean,
  ): void => {
    const th = clamp(Math.round(finiteNum(thickness, 1)), 1, 6);
    if (th <= 1) {
      putOne(x, y, tok, useMir);
      return;
    }
    const ix = Math.round(x);
    const iy = Math.round(y);
    const r0 = -Math.floor((th - 1) / 2);
    const r1 = Math.ceil((th - 1) / 2);
    const maxAbs = Math.max(Math.abs(r0), Math.abs(r1));
    for (let dy = r0; dy <= r1; dy++) {
      for (let dx = r0; dx <= r1; dx++) {
        if (th >= 3 && Math.abs(dx) === maxAbs && Math.abs(dy) === maxAbs) continue;
        putOne(ix + dx, iy + dy, tok, useMir);
      }
    }
  };

  const bresenhamLine = (c0: number, r0: number, c1: number, r1: number, tok: string): void => {
    let x0 = Math.round(c0);
    let y0 = Math.round(r0);
    const x1 = Math.round(c1);
    const y1 = Math.round(r1);
    const dx = Math.abs(x1 - x0);
    const sx = x0 < x1 ? 1 : -1;
    const dy = -Math.abs(y1 - y0);
    const sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    let guard = 0;
    while (guard++ < 4096) {
      setCell(x0, y0, tok);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y0 += sy;
      }
    }
  };

  const drawStrokeLine = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    thickness: number,
    tok: string,
    useMir: boolean,
  ): void => {
    const th = clamp(Math.round(finiteNum(thickness, 1)), 1, 6);
    if (th <= 1) {
      bresenhamLine(x0, y0, x1, y1, tok);
      if (useMir) bresenhamLine(gw - 1 - x0, y0, gw - 1 - x1, y1, tok);
      return;
    }
    const steps = clamp(Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5), 1, 256);
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      stampBrush(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, th, tok, useMir);
    }
  };

  const rasterRect = (
    c0: number,
    r0: number,
    c1: number,
    r1: number,
    tok: string,
    filled: boolean,
  ): void => {
    const rawMinC = Math.round(Math.min(c0, c1));
    const rawMaxC = Math.round(Math.max(c0, c1));
    const rawMinR = Math.round(Math.min(r0, r1));
    const rawMaxR = Math.round(Math.max(r0, r1));
    const minC = Math.max(0, rawMinC);
    const maxC = Math.min(gw - 1, rawMaxC);
    const minR = Math.max(0, rawMinR);
    const maxR = Math.min(gh - 1, rawMaxR);
    if (minC > maxC || minR > maxR) return;
    for (let r = minR; r <= maxR; r++) {
      for (let c = minC; c <= maxC; c++) {
        if (!filled && r > rawMinR && r < rawMaxR && c > rawMinC && c < rawMaxC) continue;
        setCell(c, r, tok);
      }
    }
  };

  const rasterEllipse = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    tok: string,
    filled: boolean,
  ): void => {
    const maxDim = Math.max(gw, gh) * 2;
    const arx = clamp(Math.abs(finiteNum(rx, 1)), 0.5, maxDim);
    const ary = clamp(Math.abs(finiteNum(ry, 1)), 0.5, maxDim);
    const minC = Math.max(0, Math.floor(cx - arx));
    const maxC = Math.min(gw - 1, Math.ceil(cx + arx));
    const minR = Math.max(0, Math.floor(cy - ary));
    const maxR = Math.min(gh - 1, Math.ceil(cy + ary));
    if (minC > maxC || minR > maxR) return;
    const invRx2 = 1 / (arx * arx);
    const invRy2 = 1 / (ary * ary);
    const innerRx = Math.max(0, arx - 1);
    const innerRy = Math.max(0, ary - 1);
    const invIRx2 = innerRx > 0 ? 1 / (innerRx * innerRx) : 0;
    const invIRy2 = innerRy > 0 ? 1 / (innerRy * innerRy) : 0;
    for (let r = minR; r <= maxR; r++) {
      const dy = r - cy;
      for (let c = minC; c <= maxC; c++) {
        const dx = c - cx;
        const dOut = dx * dx * invRx2 + dy * dy * invRy2;
        if (dOut > 1.0 + 1e-6) continue;
        if (!filled && innerRx > 0 && innerRy > 0) {
          const dIn = dx * dx * invIRx2 + dy * dy * invIRy2;
          if (dIn < 1.0 - 1e-6) continue;
        }
        setCell(c, r, tok);
      }
    }
  };

  const parsePts = (
    rawPts:
      | ReadonlyArray<readonly [number, number] | { readonly x: number; readonly y: number }>
      | undefined,
  ): Array<[number, number]> => {
    if (!Array.isArray(rawPts)) return [];
    const out: Array<[number, number]> = [];
    const cap = Math.min(rawPts.length, 64);
    for (let i = 0; i < cap; i++) {
      const pt = rawPts[i];
      if (!pt) continue;
      if ("x" in pt) {
        out.push([finiteNum(pt.x, 0), finiteNum(pt.y, 0)]);
      } else {
        out.push([finiteNum(pt[0], 0), finiteNum(pt[1], 0)]);
      }
    }
    return out;
  };

  const rasterPoly = (
    pts: ReadonlyArray<[number, number]>,
    filled: boolean,
    tok: string,
    useMir: boolean,
  ): void => {
    if (pts.length < 2) return;
    let filledCnt = 0;
    if (filled && pts.length >= 3) {
      let minY = gh;
      let maxY = -1;
      for (const [, y] of pts) {
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
      const y0 = Math.max(0, Math.floor(minY));
      const y1 = Math.min(gh - 1, Math.ceil(maxY));
      for (let r = y0; r <= y1; r++) {
        const sy = r + 0.5;
        const xs: number[] = [];
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
          const pi = pts[i];
          const pj = pts[j];
          if (!pi || !pj) continue;
          const [xi, yi] = pi;
          const [xj, yj] = pj;
          if (yi > sy !== yj > sy) {
            xs.push(xi + ((sy - yi) * (xj - xi)) / (yj - yi));
          }
        }
        xs.sort((a, b) => a - b);
        for (let k = 0; k + 1 < xs.length; k += 2) {
          const xLeft = xs[k];
          const xRight = xs[k + 1];
          if (xLeft === undefined || xRight === undefined) continue;
          const c0 = Math.max(0, Math.ceil(xLeft - 0.5));
          const c1 = Math.min(gw - 1, Math.floor(xRight - 0.5));
          for (let c = c0; c <= c1; c++) {
            putOne(c, r, tok, useMir);
            filledCnt++;
          }
        }
      }
    }
    if (!filled || pts.length < 3 || filledCnt === 0) {
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        if (!a || !b) continue;
        if (!filled && i === pts.length - 1 && pts.length === 2) break;
        drawStrokeLine(a[0], a[1], b[0], b[1], 1, tok, useMir);
      }
    }
  };

  const list = Array.isArray(primitives) ? primitives.slice(0, 128) : [];
  for (const p of list) {
    if (!p || typeof p !== "object") continue;
    let op = String(p.op || "")
      .toLowerCase()
      .trim();
    let tok = p.color !== undefined ? String(p.color) : p.c !== undefined ? String(p.c) : "A";
    if (p.erase === true || tok === "erase" || op === "cut" || op === "carve") {
      tok = ".";
      if (op === "cut" || op === "carve") {
        if (Array.isArray(p.pts) || Array.isArray(p.points)) op = "poly";
        else if (
          (p.angle !== undefined || p.deg !== undefined) &&
          (p.rx !== undefined || p.ry !== undefined || p.r !== undefined)
        )
          op = "rotellipse";
        else if (p.rx !== undefined || p.ry !== undefined || p.r !== undefined) op = "ellipse";
        else if (p.x1 !== undefined || p.x2 !== undefined) op = "line";
        else op = "rect";
      }
    }
    if (!useMatrix && tok.length > 1) tok = tok.trim().charAt(0) || ".";
    const localMirror = p.mirrorX !== undefined ? Boolean(p.mirrorX) : mirrorX;
    const strokeW =
      p.thickness !== undefined
        ? p.thickness
        : p.width !== undefined
          ? p.width
          : op === "thickline"
            ? 2
            : 1;

    if (op === "pixel" || op === "dot") {
      putOne(finiteNum(p.x, 0), finiteNum(p.y, 0), tok, localMirror);
    } else if (op === "line" || op === "thickline") {
      const hasX2 = p.x2 !== undefined || p.y2 !== undefined;
      const x0 = finiteNum(hasX2 ? p.x1 : (p.x0 ?? p.x), 0);
      const y0 = finiteNum(hasX2 ? p.y1 : (p.y0 ?? p.y), 0);
      const x1 = finiteNum(hasX2 ? p.x2 : p.x1, 0);
      const y1 = finiteNum(hasX2 ? p.y2 : p.y1, 0);
      drawStrokeLine(x0, y0, x1, y1, strokeW, tok, localMirror);
    } else if (op === "rect") {
      const x = finiteNum(p.x ?? p.x0, 0);
      const y = finiteNum(p.y ?? p.y0, 0);
      const rw = clamp(finiteNum(p.w, 1), 1, gw * 2);
      const rh = clamp(finiteNum(p.h, 1), 1, gh * 2);
      const filled = p.filled !== false;
      rasterRect(x, y, x + rw - 1, y + rh - 1, tok, filled);
      if (localMirror) rasterRect(gw - (x + rw), y, gw - 1 - x, y + rh - 1, tok, filled);
    } else if (op === "ellipse" || op === "circle") {
      const cx = finiteNum(p.cx ?? p.x, gw * 0.5);
      const cy = finiteNum(p.cy ?? p.y, gh * 0.5);
      const rx = finiteNum(p.rx ?? p.r, 2);
      const ry = finiteNum(p.ry ?? p.r, 2);
      const filled = p.filled !== false;
      rasterEllipse(cx, cy, rx, ry, tok, filled);
      if (localMirror) rasterEllipse(gw - 1 - cx, cy, rx, ry, tok, filled);
    } else if (op === "rotellipse" || op === "rotated_ellipse") {
      const cx = finiteNum(p.cx ?? p.x, gw * 0.5);
      const cy = finiteNum(p.cy ?? p.y, gh * 0.5);
      const rx = Math.max(0.5, Math.abs(finiteNum(p.rx ?? p.r, 2)));
      const ry = Math.max(0.5, Math.abs(finiteNum(p.ry ?? p.r, 2)));
      const rad = (-finiteNum(p.angle ?? p.deg, 0) * Math.PI) / 180;
      const cosA = Math.cos(rad);
      const sinA = Math.sin(rad);
      const filled = p.filled !== false;
      const maxR = Math.ceil(Math.max(rx, ry)) + 1;
      const rMin = Math.max(0, Math.floor(cy - maxR));
      const rMax = Math.min(gh - 1, Math.ceil(cy + maxR));
      const cMin = Math.max(0, Math.floor(cx - maxR));
      const cMax = Math.min(gw - 1, Math.ceil(cx + maxR));
      const invRx2 = 1 / (rx * rx);
      const invRy2 = 1 / (ry * ry);
      const iRx = Math.max(0, rx - 1);
      const iRy = Math.max(0, ry - 1);
      const invIRx2 = iRx > 0 ? 1 / (iRx * iRx) : 0;
      const invIRy2 = iRy > 0 ? 1 / (iRy * iRy) : 0;
      for (let r = rMin; r <= rMax; r++) {
        for (let c = cMin; c <= cMax; c++) {
          const dx = c - cx;
          const dy = r - cy;
          const u = dx * cosA - dy * sinA;
          const v = dx * sinA + dy * cosA;
          const dOut = u * u * invRx2 + v * v * invRy2;
          if (dOut > 1.0 + 1e-6) continue;
          if (!filled && iRx > 0 && iRy > 0 && u * u * invIRx2 + v * v * invIRy2 < 1.0 - 1e-6)
            continue;
          putOne(c, r, tok, localMirror);
        }
      }
    } else if (op === "poly" || op === "polygon") {
      const pts = parsePts(p.pts ?? p.points);
      rasterPoly(pts, p.filled !== false, tok, localMirror);
    } else if (op === "curve" || op === "bezier") {
      const pts = parsePts(p.pts ?? p.points);
      const sampled: Array<[number, number]> = [];
      const [cp0, cp1, cp2, cp3] = pts;
      if (cp0 && cp1 && cp2 && cp3) {
        const p0 = cp0;
        const p1 = cp1;
        const p2 = cp2;
        const p3 = cp3;
        const steps = clamp(
          Math.ceil(
            (Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) +
              Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) +
              Math.hypot(p3[0] - p2[0], p3[1] - p2[1])) *
              2,
          ),
          12,
          256,
        );
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const mt = 1 - t;
          sampled.push([
            mt * mt * mt * p0[0] +
              3 * mt * mt * t * p1[0] +
              3 * mt * t * t * p2[0] +
              t * t * t * p3[0],
            mt * mt * mt * p0[1] +
              3 * mt * mt * t * p1[1] +
              3 * mt * t * t * p2[1] +
              t * t * t * p3[1],
          ]);
        }
      } else if (pts.length === 0 && p.x3 !== undefined && p.y3 !== undefined) {
        const p0: [number, number] = [finiteNum(p.x0, 0), finiteNum(p.y0, 0)];
        const p1: [number, number] = [finiteNum(p.x1, 0), finiteNum(p.y1, 0)];
        const p2: [number, number] = [finiteNum(p.x2, 0), finiteNum(p.y2, 0)];
        const p3: [number, number] = [finiteNum(p.x3, 0), finiteNum(p.y3, 0)];
        const steps = clamp(
          Math.ceil(
            (Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) +
              Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) +
              Math.hypot(p3[0] - p2[0], p3[1] - p2[1])) *
              2,
          ),
          12,
          256,
        );
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const mt = 1 - t;
          sampled.push([
            mt * mt * mt * p0[0] +
              3 * mt * mt * t * p1[0] +
              3 * mt * t * t * p2[0] +
              t * t * t * p3[0],
            mt * mt * mt * p0[1] +
              3 * mt * mt * t * p1[1] +
              3 * mt * t * t * p2[1] +
              t * t * t * p3[1],
          ]);
        }
      } else {
        const [q0, q1, q2] = pts;
        const hasQuad = q0 !== undefined && q1 !== undefined && q2 !== undefined;
        const x0 = hasQuad ? q0[0] : finiteNum(p.x0, 0);
        const y0 = hasQuad ? q0[1] : finiteNum(p.y0, 0);
        const cx = hasQuad
          ? q1[0]
          : p.cx !== undefined
            ? finiteNum(p.cx, 0)
            : p.x2 !== undefined
              ? finiteNum(p.x1, 0)
              : (x0 + finiteNum(p.x1, gw - 1)) * 0.5;
        const cy = hasQuad
          ? q1[1]
          : p.cy !== undefined
            ? finiteNum(p.cy, 0)
            : p.y2 !== undefined
              ? finiteNum(p.y1, 0)
              : (y0 + finiteNum(p.y1, gh - 1)) * 0.5;
        const x1 = hasQuad ? q2[0] : finiteNum(p.x2 ?? p.x1, gw - 1);
        const y1 = hasQuad ? q2[1] : finiteNum(p.y2 ?? p.y1, gh - 1);
        const steps = clamp(
          Math.ceil((Math.hypot(cx - x0, cy - y0) + Math.hypot(x1 - cx, y1 - cy)) * 2),
          10,
          256,
        );
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const mt = 1 - t;
          sampled.push([
            mt * mt * x0 + 2 * mt * t * cx + t * t * x1,
            mt * mt * y0 + 2 * mt * t * cy + t * t * y1,
          ]);
        }
      }
      if (p.filled === true && sampled.length >= 3) {
        rasterPoly(sampled, true, tok, localMirror);
      } else {
        for (let s = 0; s + 1 < sampled.length; s++) {
          const a = sampled[s];
          const b = sampled[s + 1];
          if (!a || !b) continue;
          drawStrokeLine(a[0], a[1], b[0], b[1], strokeW, tok, localMirror);
        }
      }
    } else if (op === "diamond") {
      const cx = Math.round(finiteNum(p.cx ?? p.x, gw * 0.5));
      const cy = Math.round(finiteNum(p.cy ?? p.y, gh * 0.5));
      const r = clamp(Math.round(finiteNum(p.r, 2)), 1, 64);
      const filled = p.filled !== false;
      for (let dy = -r; dy <= r; dy++) {
        const sp = r - Math.abs(dy);
        if (filled) {
          for (let dx = -sp; dx <= sp; dx++) putOne(cx + dx, cy + dy, tok, localMirror);
        } else {
          putOne(cx - sp, cy + dy, tok, localMirror);
          putOne(cx + sp, cy + dy, tok, localMirror);
        }
      }
    } else if (op === "arc") {
      const cx = finiteNum(p.cx ?? p.x, gw * 0.5);
      const cy = finiteNum(p.cy ?? p.y, gh * 0.5);
      const rx = Math.max(1, finiteNum(p.rx ?? p.r, 3));
      const ry = Math.max(1, finiteNum(p.ry ?? p.r, 3));
      const a0 = (finiteNum(p.startAngle, 0) * Math.PI) / 180;
      const a1 = (finiteNum(p.endAngle, 180) * Math.PI) / 180;
      const steps = clamp(Math.ceil(Math.max(rx, ry) * Math.abs(a1 - a0) * 2.5), 8, 256);
      for (let s = 0; s <= steps; s++) {
        const a = a0 + (a1 - a0) * (s / steps);
        stampBrush(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, strokeW, tok, localMirror);
      }
    }
  }

  return useMatrix ? mat : mat.map((row) => row.map((c) => c.charAt(0) || ".").join(""));
}

export function cleanupVectorGrid(
  rawGrid: PixelGrid,
  opts?: { fillPinholes?: boolean; pruneSpurs?: boolean; removeOrphans?: boolean },
): PixelGrid {
  const grid = normalizeSingleGrid(rawGrid);
  const { gw, gh } = getGridDims(grid);
  if (gw < 3 || gh < 3) return grid;
  const matrixMode = Array.isArray(grid[0]);
  const mat: string[][] = Array.from({ length: gh }, (_, r) =>
    Array.from({ length: gw }, (_, c) => readGridCell(grid, r, c)),
  );
  const isSolid = (r: number, c: number): boolean =>
    r >= 0 && r < gh && c >= 0 && c < gw && getMatrixCell(mat, r, c) !== ".";

  if (opts?.fillPinholes !== false) {
    const fills: Array<[number, number, string]> = [];
    for (let r = 1; r < gh - 1; r++) {
      for (let c = 1; c < gw - 1; c++) {
        if (getMatrixCell(mat, r, c) !== ".") continue;
        const u = getMatrixCell(mat, r - 1, c);
        const d = getMatrixCell(mat, r + 1, c);
        const l = getMatrixCell(mat, r, c - 1);
        const ri = getMatrixCell(mat, r, c + 1);
        if (u !== "." && u === d && u === l && u === ri) fills.push([r, c, u]);
      }
    }
    for (const [fr, fc, ftok] of fills) setMatrixCell(mat, fr, fc, ftok);
  }

  if (opts?.pruneSpurs === true) {
    const spurClears: Array<[number, number]> = [];
    for (let r = 0; r < gh; r++) {
      for (let c = 0; c < gw; c++) {
        if (getMatrixCell(mat, r, c) === ".") continue;
        const u = isSolid(r - 1, c);
        const d = isSolid(r + 1, c);
        const l = isSolid(r, c - 1);
        const ri = isSolid(r, c + 1);
        const orth = (u ? 1 : 0) + (d ? 1 : 0) + (l ? 1 : 0) + (ri ? 1 : 0);
        if (orth !== 1) continue;
        if (
          d &&
          !isSolid(r - 1, c - 1) &&
          !isSolid(r - 1, c + 1) &&
          isSolid(r + 1, c - 1) &&
          isSolid(r + 1, c + 1)
        ) {
          let run = 0;
          for (let dc = -2; dc <= 2; dc++) if (isSolid(r + 1, c + dc)) run++;
          if (run >= 5) spurClears.push([r, c]);
        } else if (
          u &&
          !isSolid(r + 1, c - 1) &&
          !isSolid(r + 1, c + 1) &&
          isSolid(r - 1, c - 1) &&
          isSolid(r - 1, c + 1)
        ) {
          let run = 0;
          for (let dc = -2; dc <= 2; dc++) if (isSolid(r - 1, c + dc)) run++;
          if (run >= 5) spurClears.push([r, c]);
        } else if (
          ri &&
          !isSolid(r - 1, c - 1) &&
          !isSolid(r + 1, c - 1) &&
          isSolid(r - 1, c + 1) &&
          isSolid(r + 1, c + 1)
        ) {
          let run = 0;
          for (let dr = -2; dr <= 2; dr++) if (isSolid(r + dr, c + 1)) run++;
          if (run >= 5) spurClears.push([r, c]);
        } else if (
          l &&
          !isSolid(r - 1, c + 1) &&
          !isSolid(r + 1, c + 1) &&
          isSolid(r - 1, c - 1) &&
          isSolid(r + 1, c - 1)
        ) {
          let run = 0;
          for (let dr = -2; dr <= 2; dr++) if (isSolid(r + dr, c - 1)) run++;
          if (run >= 5) spurClears.push([r, c]);
        }
      }
    }
    if (spurClears.length > 0 && spurClears.length <= 8) {
      for (const [sr, sc] of spurClears) setMatrixCell(mat, sr, sc, ".");
    }
  }

  if (opts?.removeOrphans !== false) {
    const dirs8: readonly [number, number][] = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
    ];
    const clears: Array<[number, number]> = [];
    for (let r = 0; r < gh; r++) {
      for (let c = 0; c < gw; c++) {
        if (getMatrixCell(mat, r, c) === ".") continue;
        let hasNbr = false;
        for (const [dc, dr] of dirs8) {
          if (isSolid(r + dr, c + dc)) {
            hasNbr = true;
            break;
          }
        }
        if (!hasNbr) clears.push([r, c]);
      }
    }
    if (clears.length > 0 && clears.length <= 6) {
      for (const [cr, cc] of clears) setMatrixCell(mat, cr, cc, ".");
    }
  }

  return matrixMode ? mat : mat.map((row) => row.join(""));
}

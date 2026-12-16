import { deriveCQRamp, hexToRGBA } from "../cqPixelEngine.js";
import { BUILTIN_PALETTES, mixHex } from "../palettes.js";
import type {
  ColorThemeKey,
  CqPaletteEntry,
  CqPaletteMap,
  Hd2dPalette,
  ToneRamp,
} from "../types.js";

/* ==================== L2 · 语义色彩主题与调色板派生引擎 ==================== */

export interface CqColorTheme {
  readonly hair: string;
  readonly eye: string;
  readonly skin: string;
  readonly garb: string;
  readonly trim: string;
  readonly accent: string;
  readonly metal: string;
}

export const NEUTRAL_THEME: CqColorTheme = Object.freeze({
  hair: "#94a3b8",
  eye: "#5c7cfa",
  skin: "#f8d8ba",
  garb: "#6c757d",
  trim: "#cbd5e1",
  accent: "#4dabf7",
  metal: "#adb5bd",
});

// 阵营/色阶语义兜底主题（柔和版画高对比配色，无题材职业偏见）
export const TONE_PALETTE_PROFILES: Readonly<Record<ColorThemeKey, CqColorTheme>> = Object.freeze({
  NEUTRAL: NEUTRAL_THEME,
  GOLD: Object.freeze({
    hair: "#d8b46a",
    eye: "#4f7de8",
    skin: "#f7d8b8",
    garb: "#4b5568",
    trim: "#d9a441",
    accent: "#f3cf7a",
    metal: "#d2d8e0",
  }),
  RED: Object.freeze({
    hair: "#4a3a42",
    eye: "#d94854",
    skin: "#f4d3b8",
    garb: "#5b3038",
    trim: "#c94c54",
    accent: "#f28b82",
    metal: "#b8bec8",
  }),
  CYAN: Object.freeze({
    hair: "#8fb4c9",
    eye: "#3ab4d6",
    skin: "#f8dcc4",
    garb: "#394f63",
    trim: "#5ec3dc",
    accent: "#9ae6f5",
    metal: "#cbd5e1",
  }),
  GREEN: Object.freeze({
    hair: "#6b8568",
    eye: "#3fb378",
    skin: "#f5d6b6",
    garb: "#375447",
    trim: "#6bc48e",
    accent: "#b7f0c8",
    metal: "#c2cac4",
  }),
  VIOLET: Object.freeze({
    hair: "#7c6b9c",
    eye: "#a67ae8",
    skin: "#f2d5c4",
    garb: "#42365c",
    trim: "#9b74d6",
    accent: "#d8b8ff",
    metal: "#c4bed4",
  }),
});

export const SEED_HAIR_SWATCHES: readonly string[] = Object.freeze([
  "#474252",
  "#7c624c",
  "#a89682",
  "#52627a",
  "#8c5652",
  "#647568",
  "#c8b68e",
  "#6f5c82",
]);

export const SEED_SKIN_SWATCHES: readonly string[] = Object.freeze([
  "#f8d8ba",
  "#f3cfa8",
  "#fae0c8",
  "#e8be96",
]);

export const CQ_COLOR_THEMES: Readonly<Record<ColorThemeKey, CqColorTheme>> = Object.freeze({
  NEUTRAL: NEUTRAL_THEME,
  GOLD: TONE_PALETTE_PROFILES.GOLD,
  RED: TONE_PALETTE_PROFILES.RED,
  CYAN: TONE_PALETTE_PROFILES.CYAN,
  GREEN: TONE_PALETTE_PROFILES.GREEN,
  VIOLET: TONE_PALETTE_PROFILES.VIOLET,
});

export interface RigCustomColors {
  hair?: string | null;
  garbMain?: string | null;
  garbTrim?: string | null;
  accent?: string | null;
  metal?: string | null;
  eye?: string | null;
  skin?: string | null;
  blush?: string | null;
}

export interface ProceduralPalettesResult {
  cqPalette: Record<string, CqPaletteEntry>;
  mvuPalette: Record<string, string>;
}

export function isColorThemeKey(key: string): key is ColorThemeKey {
  return (
    key === "NEUTRAL" ||
    key === "GOLD" ||
    key === "RED" ||
    key === "CYAN" ||
    key === "GREEN" ||
    key === "VIOLET"
  );
}

export function getDefaultPalette(): Hd2dPalette {
  return BUILTIN_PALETTES.octopath_hd2d;
}

// 全语义 4 阶调色板派生器（浅色/白发自动走冷灰蓝柔边，绝不脏褐或死黑）
export function buildProceduralPalettes(
  pal?: Hd2dPalette | null,
  tone?: ToneRamp | null,
  themeKey?: string | null,
  isDowned = false,
  customColors: RigCustomColors | null = null,
  seed = 0,
): ProceduralPalettesResult {
  const activePal = pal || getDefaultPalette();
  const t: ToneRamp = tone || activePal.GOLD || { hi: "#fff3c4", mid: "#d9a441", dark: "#734c18" };
  const normTheme = String(themeKey || "NEUTRAL").toUpperCase();
  const base: CqColorTheme = isColorThemeKey(normTheme)
    ? TONE_PALETTE_PROFILES[normTheme]
    : NEUTRAL_THEME;
  const cc: RigCustomColors = customColors || {};
  const hSeed = (Number(seed) || 0) >>> 0;
  const hasSeed = hSeed > 0;
  const dim = (hex: string): string => (isDowned ? mixHex(hex, "#18141c", 0.45) : hex);

  const seedHair = hasSeed
    ? (SEED_HAIR_SWATCHES[hSeed % SEED_HAIR_SWATCHES.length] ?? base.hair)
    : base.hair;
  const seedSkin = hasSeed
    ? (SEED_SKIN_SWATCHES[(hSeed >>> 4) % SEED_SKIN_SWATCHES.length] ?? base.skin)
    : base.skin;
  const toneTrim = normTheme !== "NEUTRAL" && t.mid ? mixHex(base.trim, t.mid, 0.45) : base.trim;
  const toneAcc = normTheme !== "NEUTRAL" && t.hi ? mixHex(base.accent, t.hi, 0.35) : base.accent;
  const toneGarb = normTheme !== "NEUTRAL" && t.dark ? mixHex(base.garb, t.dark, 0.32) : base.garb;

  const hairR = deriveCQRamp(
    cc.hair ||
      (normTheme === "NEUTRAL" && !hasSeed
        ? base.hair
        : mixHex(base.hair, seedHair, hasSeed ? 0.55 : 0)),
    { hueShiftHi: 12, hueShiftLo: 16 },
  );
  const garbR = deriveCQRamp(cc.garbMain || toneGarb, { hueShiftHi: 10, hueShiftLo: 14 });
  const trimR = deriveCQRamp(cc.garbTrim || toneTrim, { hueShiftHi: 8, hueShiftLo: 14 });
  const accR = deriveCQRamp(cc.accent || toneAcc, { hueShiftHi: 10, hueShiftLo: 16 });
  const metR = deriveCQRamp(cc.metal || base.metal, { hueShiftHi: 6, hueShiftLo: 12 });
  const eyeR = deriveCQRamp(cc.eye || base.eye, { hueShiftHi: 8, hueShiftLo: 14 });

  const skinBase = cc.skin || seedSkin || base.skin || "#f8d8ba";
  const skinMid = mixHex(skinBase, "#ff9955", 0.4);
  const skinOut = mixHex(skinBase, "#cc5555", 0.48);
  const skinDeep = mixHex(skinBase, "#4c3244", 0.7);
  const noBlush = cc.blush === "none" || cc.blush === "off";
  const blushHex = noBlush ? skinBase : cc.blush && cc.blush !== "auto" ? cc.blush : "#ff8899";
  const lipMain = noBlush ? "#c25c58" : "#ee4444";

  const cqPalette: Record<string, CqPaletteEntry> = {
    K: { hex: "#332233", name: "暖深墨", group: "结构" },
    W: { hex: dim("#f6fbf8"), name: "极亮高光", group: "高光" },
    Y: { hex: dim("#ccccbb"), name: "上眼白柔灰", group: "面容" },
    I: { hex: dim("#f8f6ee"), name: "象牙亮白", group: "服饰" },
    S: { hex: dim(metR.hi), name: "亮金属", group: "金属" },
    M: { hex: dim(metR.mid), name: "中调金属", group: "金属" },
    D: { hex: dim(metR.dark), name: "暗金属", group: "金属" },
    O: { hex: dim(metR.selout), name: "金属柔边", group: "金属" },
    F: { hex: dim(skinBase), name: "亮肤", group: "面容" },
    f: { hex: dim(skinMid), name: "暖肤影", group: "面容" },
    s: { hex: dim(skinOut), name: "柔颌影", group: "面容" },
    k: { hex: dim(skinDeep), name: "深颌影", group: "面容" },
    P: { hex: dim(blushHex), name: "腮红", group: "面容" },
    L: { hex: dim(lipMain), name: "嘴唇主色", group: "面容" },
    l: { hex: dim("#aa3355"), name: "口角", group: "面容" },
    E: { hex: "#554444", name: "暖棕眼线", group: "面容" },
    e: { hex: dim(eyeR.mid), name: "眼瞳亮色", group: "面容" },
    q: { hex: dim(eyeR.dark), name: "眼瞳深色", group: "面容" },
    H: { hex: dim(hairR.hi), name: "发丝高光", group: "发饰" },
    h: { hex: dim(hairR.mid), name: "发丝主色", group: "发饰" },
    d: { hex: dim(hairR.dark), name: "发丝阴影", group: "发饰" },
    u: { hex: dim(hairR.selout), name: "发丝柔边", group: "发饰" },
    G: { hex: dim(garbR.hi), name: "主材质亮部", group: "服饰" },
    g: { hex: dim(garbR.mid), name: "主材质主色", group: "服饰" },
    c: { hex: dim(garbR.dark), name: "主材质暗面", group: "服饰" },
    b: { hex: dim(garbR.selout), name: "主材质柔边", group: "服饰" },
    T: { hex: dim(trimR.hi), name: "滚边亮部", group: "点缀" },
    t: { hex: dim(trimR.mid), name: "滚边主色", group: "点缀" },
    r: { hex: dim(trimR.dark), name: "滚边暗面", group: "点缀" },
    x: { hex: dim(trimR.selout), name: "滚边柔边", group: "点缀" },
    A: { hex: dim(accR.hi), name: "点缀亮部", group: "特效" },
    a: { hex: dim(accR.mid), name: "点缀主色", group: "特效" },
    v: { hex: dim(accR.dark), name: "点缀暗部", group: "特效" },
    z: { hex: dim(accR.selout), name: "点缀柔边", group: "特效" },
  };

  const mDim = (hex: string): string => (isDowned ? mixHex(hex, activePal.K0, 0.45) : hex);
  const mvuPalette: Record<string, string> = {
    K: activePal.K0,
    W: mDim(activePal.K3),
    Y: mDim(mixHex(activePal.K2, activePal.K3, 0.65)),
    I: mDim(activePal.K3),
    S: mDim(mixHex(activePal.K2, activePal.K3, 0.72)),
    M: mDim(activePal.K2),
    D: mDim(activePal.K1),
    O: activePal.K0,
    F: mDim(activePal.K3),
    f: mDim(mixHex(activePal.K2, activePal.K3, 0.52)),
    s: mDim(activePal.K2),
    k: mDim(activePal.K1),
    P: mDim(noBlush ? activePal.K3 : t.mid),
    L: mDim(t.mid),
    l: mDim(t.dark),
    E: activePal.K0,
    e: mDim(t.mid),
    q: mDim(t.dark),
    H: mDim(mixHex(activePal.K2, activePal.K3, 0.68)),
    h: mDim(activePal.K2),
    d: mDim(mixHex(activePal.K1, activePal.K2, 0.45)),
    u: activePal.K0,
    G: mDim(mixHex(activePal.K2, activePal.K3, 0.52)),
    g: mDim(activePal.K2),
    c: mDim(activePal.K1),
    b: activePal.K0,
    T: mDim(t.hi),
    t: mDim(t.mid),
    r: mDim(t.dark),
    x: activePal.K0,
    A: mDim(t.hi),
    a: mDim(t.mid),
    v: mDim(t.dark),
    z: activePal.K0,
  };
  return { cqPalette, mvuPalette };
}

export function adaptMvuPalette(
  rawMvu: CqPaletteMap | null | undefined,
  pal: Hd2dPalette,
  tone?: ToneRamp | null,
  isDowned = false,
): Record<string, string> | null {
  if (!rawMvu || typeof rawMvu !== "object") return null;
  const t = tone || pal.GOLD;
  const out: Record<string, string> = {};
  for (const [k, hex] of Object.entries(rawMvu)) {
    const hStr = typeof hex === "string" ? hex : hex?.hex ? hex.hex : "#888888";
    const [r, g, b] = hexToRGBA(hStr);
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const sat = maxC > 0 ? (maxC - minC) / maxC : 0;
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    let mapped: string;
    if (sat > 0.28) {
      if (r > g + 45 && r > b + 45) mapped = lum > 0.42 ? pal.RED.mid : pal.RED.dark;
      else if (b > r + 35 && g > r + 25) mapped = lum > 0.55 ? pal.CYAN.hi : pal.CYAN.mid;
      else mapped = lum > 0.62 ? t.hi : lum > 0.34 ? t.mid : t.dark;
    } else {
      if (lum > 0.82) mapped = pal.K3;
      else if (lum > 0.55) mapped = mixHex(pal.K2, pal.K3, (lum - 0.55) / 0.27);
      else if (lum > 0.25) mapped = mixHex(pal.K1, pal.K2, (lum - 0.25) / 0.3);
      else mapped = mixHex(pal.K0, pal.K1, lum / 0.25);
    }
    out[k] = isDowned ? mixHex(mapped, pal.K0, 0.45) : mapped;
  }
  return out;
}

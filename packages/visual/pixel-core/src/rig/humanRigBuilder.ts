import { autoFitRigStage, normalizeRig } from "../cqPixelEngine.js";
import { hash32, mixHex } from "../palettes.js";
import type {
  ColorThemeKey,
  CqLayer,
  CqRig,
  Hd2dPalette,
  PartRecord,
  PartSlot,
  PixelGrid,
  SocketCoord,
  ToneRamp,
} from "../types.js";
import {
  adaptMvuPalette,
  buildProceduralPalettes,
  getDefaultPalette,
  isColorThemeKey,
  type RigCustomColors,
} from "./colorThemes.js";
import type { PartLib } from "./partLibStore.js";

/* ==================== L2 · MVU_CHARACTER_RIG_LIB (v7.0.0-pure-neutral-chassis) ==================== */
/* 纯中性解剖底模与角色骨架装配引擎（零预设服饰/发型/头饰/背饰，100% 通用化）
 * 仅保留：
 *   - 12×8 中性 3/4 基础脸模 head_base (Z30)
 *   - 极简中性素体躯干 torso (Z20，仅作为未提供 1D 躯干或自定义部件时的几何锚点兜底)
 *   - 完整自定义部件库 (MVU_PART_LIB `cpart:`) 挂载支持与语义 4 阶调色板派生
 */

export const RIG_LIB_VER = "7.0.0-pure-neutral-chassis";

export interface GridPlacement {
  ox: number;
  oy: number;
  grid: string[];
}

export interface ProceduralFallbackParts {
  variantTag: string;
  bodyVariant: number;
  hairFront: GridPlacement;
  hairBack: GridPlacement;
  mantleBack: GridPlacement | null;
}

export interface CharacterRigMeta {
  isProceduralFallback?: boolean;
  silhouetteVariant?: string;
  toneKey?: string;
}

export interface CharacterRig extends CqRig {
  meta?: CharacterRigMeta;
}

export interface HumanRigDna {
  headBase?: string;
  blushMode?: string;
  faceSlot?: string;
  garbSlot?: string;
  headSlot?: string;
  backSlot?: string;
  poseState?: string;
  seed?: number;
  arch?: string;
  archetype?: string;
  colorTheme?: string;
}

export interface BuildHumanRigOptions {
  seed?: number;
  customColors?: RigCustomColors | null;
  fallbackSilhouette?: boolean;
  blinking?: boolean;
  scanStep?: number;
  partLib?: PartLib | null;
}

export interface ResolveRigOptions extends BuildHumanRigOptions {
  cqColorMode?: "cq_orig" | "mvu" | string;
  customRig?: CharacterRig | null;
}

export interface ResolvedRigAndPalette {
  rig: CharacterRig;
  paletteOverride: Record<string, string> | null;
  source: "custom" | "procedural";
  isProceduralFallback: boolean;
}

export interface TheaterFrameState {
  tSec?: number;
  animPreset?: string;
  landSquash?: number;
  strikeKick?: number;
}

interface GridCanvas {
  put(x: number, y: number, ch: string): void;
  fill(x: number, y: number, rw: number, rh: number, ch: string): void;
  stamp(ox: number, oy: number, art: readonly string[]): void;
  toStrings(): string[];
  rows: string[][];
}

function createGridCanvas(w: number, h: number): GridCanvas {
  const rows: string[][] = Array.from({ length: h }, () => new Array<string>(w).fill("."));
  const put = (x: number, y: number, ch: string): void => {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix >= 0 && ix < w && iy >= 0 && iy < h) {
      const row = rows[iy];
      if (row) row[ix] = ch;
    }
  };
  const fill = (x: number, y: number, rw: number, rh: number, ch: string): void => {
    for (let dy = 0; dy < rh; dy++) {
      for (let dx = 0; dx < rw; dx++) put(x + dx, y + dy, ch);
    }
  };
  const stamp = (ox: number, oy: number, art: readonly string[]): void => {
    for (let r = 0; r < art.length; r++) {
      const row = art[r];
      if (!row) continue;
      for (let c = 0; c < row.length; c++) {
        const ch = row.charAt(c);
        if (ch !== "." && ch !== " ") put(ox + c, oy + r, ch);
      }
    }
  };
  return { put, fill, stamp, toStrings: () => rows.map((r) => r.join("")), rows };
}

/* 中性 3/4 通用基础脸模 (ox=32, oy=34, 12x8) */
export function buildUniversalCQHeadBase(
  headBase = "female",
  faceSlot = "smile",
  blinking = false,
  scanStep = 0,
): string[] {
  const g = createGridCanvas(12, 8);
  g.stamp(0, 0, [
    ".fFFFFFFFFf.",
    ".fFFFFFFFFf.",
    ".fFFFFFFFFf.",
    ".fFFFFFFFFf.",
    ".fFFFFFFFFf.",
    ".fFFFFFFFFf.",
    "..fFFFFFFs..",
    "..ssffffsk..",
  ]);
  if (headBase === "female") {
    g.put(1, 5, "P");
    g.put(2, 5, "P");
    g.put(9, 5, "P");
    g.put(10, 5, "P");
  } else if (headBase === "universal") {
    g.put(2, 5, "P");
    g.put(9, 5, "P");
  }
  if (faceSlot === "cold" || faceSlot === "scarred") {
    g.put(5, 6, "s");
    g.put(6, 6, "l");
    g.put(7, 6, "s");
  } else if (headBase === "male" && faceSlot !== "smile") {
    g.put(5, 6, "l");
    g.put(6, 6, "l");
    g.put(7, 6, "F");
  } else {
    g.put(5, 6, "l");
    g.put(6, 6, "L");
    g.put(7, 6, "L");
  }
  if (blinking) {
    g.put(1, 3, "E");
    g.put(2, 3, "E");
    g.put(3, 3, "E");
    g.put(9, 3, "E");
    g.put(10, 3, "E");
  } else if (faceSlot === "visor_scan") {
    g.fill(1, 2, 10, 3, "K");
    g.fill(2, 3, 8, 1, "a");
    g.put(2 + (Math.abs(scanStep | 0) % 7), 3, "W");
  } else if (faceSlot === "glow") {
    g.put(1, 2, "E");
    g.put(2, 2, "E");
    g.put(3, 2, "E");
    g.put(1, 3, "E");
    g.put(2, 3, "a");
    g.put(3, 3, "W");
    g.put(1, 4, "f");
    g.put(2, 4, "W");
    g.put(3, 4, "A");
    g.put(9, 2, "E");
    g.put(10, 2, "E");
    g.put(9, 3, "W");
    g.put(10, 3, "f");
    g.put(9, 4, "A");
    g.put(10, 4, "f");
  } else if (faceSlot === "cold") {
    g.put(1, 2, "E");
    g.put(2, 2, "E");
    g.put(3, 2, "E");
    g.put(1, 3, "E");
    g.put(2, 3, "E");
    g.put(3, 3, "q");
    g.put(1, 4, "f");
    g.put(2, 4, "Y");
    g.put(3, 4, "e");
    g.put(9, 2, "E");
    g.put(10, 2, "E");
    g.put(9, 3, "E");
    g.put(10, 3, "f");
    g.put(9, 4, "e");
    g.put(10, 4, "f");
  } else if (faceSlot === "scarred") {
    g.fill(1, 2, 3, 3, "K");
    g.put(2, 3, "D");
    g.put(9, 2, "E");
    g.put(10, 2, "E");
    g.put(9, 3, "q");
    g.put(10, 3, "f");
    g.put(9, 4, "e");
    g.put(10, 4, "f");
  } else {
    g.put(1, 2, "E");
    g.put(2, 2, "E");
    g.put(3, 2, "E");
    g.put(1, 3, "E");
    g.put(2, 3, "Y");
    g.put(3, 3, "q");
    g.put(1, 4, "f");
    g.put(2, 4, "W");
    g.put(3, 4, "e");
    g.put(9, 2, "E");
    g.put(10, 2, "E");
    g.put(9, 3, "q");
    g.put(10, 3, "f");
    g.put(9, 4, "e");
    g.put(10, 4, "f");
  }
  return g.toStrings();
}

/* 极简中性解剖素体躯干 (ox=31, oy=42, 14x11，无题材/职业偏见，仅作为默认兜底锚点载体) */
export function buildNeutralMannequinBody(isDowned = false, bodyVariant = -1): GridPlacement {
  const g = createGridCanvas(14, 11);
  const v = Number(bodyVariant);
  if (v === 0) {
    // 翻领修身短装 + 阵营腰扣
    g.stamp(1, 0, [
      "..bGIWWIGb..",
      ".bGGgIIgGGb.",
      ".bGggTTggGb.",
      ".bggcAAcggb.",
      ".bgccSSccgb.",
      ".bGgccccgGb.",
      "..bGcTTcGb..",
      "..bccccccb..",
      "...fF..fF...",
      "...KK..KK...",
      "...KK..KK...",
    ]);
  } else if (v === 1) {
    // 披肩短斗篷 + 对称胸扣
    g.stamp(1, 0, [
      ".xtTIWWITtx.",
      "xtTTtAAtTTtx",
      "xrttGGGGttrx",
      ".xbGggggGbx.",
      ".bGggccggGb.",
      ".bggccccggb.",
      "..bGcTTcGb..",
      "..bccccccb..",
      "...fF..fF...",
      "...KK..KK...",
      "...KK..KK...",
    ]);
  } else if (v === 2) {
    // 厚实护肩战服 + 斜跨带
    g.stamp(1, 0, [
      "bSSGIWWIGSSb",
      "bMMggTTggMMb",
      ".bGGgTTgGGb.",
      ".bggcAAcggb.",
      ".bgccTTccgb.",
      ".bGgcMMcgGb.",
      "..bccccccb..",
      "..bGc..cGb..",
      "...fF..fF...",
      "...KK..KK...",
      "...KK..KK...",
    ]);
  } else if (v === 3) {
    // 长摆风衣/长袍轮廓 + 亮边滚条
    g.stamp(1, 0, [
      "..bTIWWITb..",
      ".bTGgAAgGTb.",
      ".bGggTTggGb.",
      ".bggcTTcggb.",
      ".bgccTTccgb.",
      ".bGgcTTcgGb.",
      "bGGccTTccGGb",
      "bGcccTTcccGb",
      "..bfF..fFb..",
      "...KK..KK...",
      "...KK..KK...",
    ]);
  } else {
    g.stamp(2, 0, [
      ".bGIIWIGb.",
      "bGGgIIgGGb",
      "bGggTTggGb",
      "bggcTTcggb",
      "bgccTTccgb",
      "bGgccccgGb",
      "bGccccccGb",
      ".bccccccb.",
      "..fF..fF..",
      "..KK..KK..",
      "..KK..KK..",
    ]);
  }
  if (isDowned) {
    g.fill(0, 9, 14, 2, ".");
    g.stamp(3, 8, ["KKK..KKK", "KKK..KKK"]);
  }
  return { ox: 31, oy: 42, grid: g.toStrings() };
}

/* 无副API资产时的中性程序化 3/4 像素剪影部件（零题材服饰偏见，严格避让 12×8 眼部区域 y:36..38） */
export function buildProceduralFallbackParts(
  headBase = "female",
  seed = 0,
  arch = "human",
): ProceduralFallbackParts {
  const h = (Number(seed) || 1) >>> 0;
  const hairPool: readonly number[] =
    headBase === "male" ? [0, 3, 0, 1] : headBase === "universal" ? [0, 1, 2, 3] : [1, 2, 3, 1];
  const hairIdx = hairPool[h % hairPool.length] ?? 0;
  const bodyVariant =
    arch === "armored" || arch === "boss" ? 2 : arch === "agile" ? 1 : (h >>> 3) % 4;
  const hasMantle =
    arch === "boss" || arch === "armored" || arch === "agile" || (h >>> 6) % 3 === 0;

  // 1) 前发冠与偏分刘海（严格位于 y=30..35 及左耳鬓 x=30..32，绝不遮挡眼部 x=33..35 / 41..42, y=36..38）
  const hf = createGridCanvas(15, 11);
  if (hairIdx === 0) {
    // 利落短发
    hf.stamp(0, 0, [
      "....uHHHHHu....",
      "..uHHhhhhhHHu..",
      ".uhhHhhhhhhHhu.",
      ".uhhhdhhhhdhhu.",
      ".uhh..hhhh..du.",
      ".uhd........du.",
      ".udd.........u.",
      "..u............",
      "...............",
      "...............",
      "...............",
    ]);
  } else if (hairIdx === 1) {
    // 柔顺齐耳波波
    hf.stamp(0, 0, [
      "...uHHHHHHu....",
      ".uHHhhhhhhHHu..",
      "uhhHhhhhhhhHhu.",
      "uhhhdhhhhhdhhu.",
      "uhh...hhhh..hu.",
      "uhh.........du.",
      "uhd..........u.",
      "uhd............",
      ".ud............",
      "...............",
      "...............",
    ]);
  } else if (hairIdx === 2) {
    // 3/4 长偏分护颊刘海
    hf.stamp(0, 0, [
      "...uHHHHHHu....",
      ".uHHhhhhhhHHu..",
      "uhhHhhhhhhhHhu.",
      "uhhdhhhhhhdhhu.",
      "uhh..hhhhh..hu.",
      "uhh.........du.",
      "uhd..........u.",
      "uhd............",
      "udd............",
      ".ud............",
      "...............",
    ]);
  } else {
    // 束发顶冠 + 偏分刘海
    hf.stamp(0, 0, [
      ".....uHHHu.....",
      "...uHHhhhHHu...",
      ".uHHhhhhhhhHHu.",
      ".uhhHhhhhhhHhu.",
      ".uhhd..hhhh.du.",
      ".uhd........du.",
      ".udd.........u.",
      "..ud...........",
      "...............",
      "...............",
      "...............",
    ]);
  }

  // 2) 后发体积层（Z15，位于头与躯干之后，构成饱满 3/4 头部剪影）
  const hb = createGridCanvas(16, 15);
  if (hairIdx === 0) {
    hb.stamp(0, 0, [
      "....uddddddu....",
      "..udhhhhhhhhdu..",
      ".udhhhhhhhhhhdu.",
      ".udhhhhhhhhhhdu.",
      ".uddhhhhhhhhddu.",
      ".udddhhhhhhdddu.",
      "..uddddddddddu..",
      "...uudddddduu...",
      "................",
      "................",
      "................",
      "................",
      "................",
      "................",
      "................",
    ]);
  } else if (hairIdx === 1) {
    hb.stamp(0, 0, [
      "...uddddddddu...",
      ".udhhhhhhhhhhdu.",
      "udhhhhhhhhhhhhdu",
      "udhhhhhhhhhhhhdu",
      "uddhhhhhhhhhhddu",
      "udddhhhhhhhhdddu",
      "uddddhhhhhhddddu",
      ".udddhhhhhhdddu.",
      "..udddhhhhdddu..",
      "...uudddddduu...",
      "................",
      "................",
      "................",
      "................",
      "................",
    ]);
  } else if (hairIdx === 2) {
    hb.stamp(0, 0, [
      "...uddddddddu...",
      ".udhhhhhhhhhhdu.",
      "udhhhhhhhhhhhhdu",
      "udhhhhhhhhhhhhdu",
      "uddhhhhhhhhhhddu",
      "udddhhhhhhhhdddu",
      "udddhhhhhhhhdddu",
      "udddhhhhhhhddddu",
      "udddhhhhhhdddddu",
      "uddddhhhhddddddu",
      ".udddhhhhdddddu.",
      "..uddddddddddu..",
      "...uudddddduu...",
      "................",
      "................",
    ]);
  } else {
    hb.stamp(0, 0, [
      "....uddddddu....",
      "..udhhhhhhhhdu..",
      ".udhhhhhhhhhhdu.",
      "uudhhhhhhhhhhdu.",
      "udddhhhhhhhhddu.",
      "udddhhhhhhhdddu.",
      "uddd.uddddddu...",
      "udd.............",
      ".ud.............",
      "................",
      "................",
      "................",
      "................",
      "................",
      "................",
    ]);
  }

  // 3) 可选斜后披肩/围巾剪影（Z12，挂躯干后方，随呼吸律动增强层次）
  let backGrid: string[] | null = null;
  if (hasMantle) {
    const mb = createGridCanvas(10, 9);
    mb.stamp(0, 0, [
      "....xTTtx.",
      "...xtTTtrx",
      "..xttTtrrx",
      ".xtttrrrrx",
      "xtttrrrrx.",
      "xtrrrrrx..",
      ".xrrrrx...",
      "..xxxx....",
      "..........",
    ]);
    backGrid = mb.toStrings();
  }

  return {
    variantTag: `sil_h${hairIdx}_b${bodyVariant}${hasMantle ? "_m" : ""}`,
    bodyVariant,
    hairFront: { ox: 30, oy: 30, grid: hf.toStrings() },
    hairBack: { ox: 28, oy: 31, grid: hb.toStrings() },
    mantleBack: backGrid ? { ox: 26, oy: 42, grid: backGrid } : null,
  };
}

export function buildHumanRig(
  dna?: HumanRigDna | null,
  pal?: Hd2dPalette | null,
  tone?: ToneRamp | null,
  toneKey?: string | null,
  opts: BuildHumanRigOptions = {},
): CharacterRig {
  const d: HumanRigDna = dna || {};
  const headBase = d.headBase || (d.blushMode === "none" ? "male" : "female");
  const faceSlot = d.faceSlot || "smile";
  const garbSlot = d.garbSlot || "neutral";
  const headwearSlot = d.headSlot || "none";
  const backSlot = d.backSlot || "none";
  const poseState = d.poseState || "stand";
  const isDowned = poseState === "downed";
  const seed = Number(d.seed || opts.seed || 0) >>> 0;
  const arch = String(d.arch || d.archetype || "human");

  const upperToneKey = toneKey ? String(toneKey).toUpperCase() : "";
  const upperDnaTheme = d.colorTheme ? String(d.colorTheme).toUpperCase() : "";
  const resolvedThemeKey: ColorThemeKey = isColorThemeKey(upperToneKey)
    ? upperToneKey
    : isColorThemeKey(upperDnaTheme)
      ? upperDnaTheme
      : "NEUTRAL";

  const effColors: RigCustomColors = Object.assign({}, opts.customColors || {});
  if (headBase === "male" || d.blushMode === "none") effColors.blush = "none";
  const { cqPalette, mvuPalette } = buildProceduralPalettes(
    pal,
    tone,
    resolvedThemeKey,
    isDowned,
    effColors,
    seed,
  );

  const partLib = opts.partLib ?? null;
  const builtinOff = partLib?.isBuiltinDisabled();
  const resolveCustom = (slotType: PartSlot, key: string): PartRecord | null => {
    if (!partLib) return null;
    if (key && String(key).startsWith("cpart:")) return partLib.getPart(key);
    if (builtinOff && key !== "none") {
      const list = partLib.listParts(slotType);
      if (list.length > 0) return list[0] ?? null;
    }
    return null;
  };

  const customTorso = resolveCustom("torso", garbSlot);
  const customHead = resolveCustom("head", headwearSlot);
  const customBack = resolveCustom("back", backSlot);

  const useFallbackSilhouette = opts.fallbackSilhouette !== false && !builtinOff;
  const silParts = useFallbackSilhouette
    ? buildProceduralFallbackParts(
        headBase,
        seed || hash32(`${headBase}|${faceSlot}|${resolvedThemeKey}|${arch}`),
        arch,
      )
    : null;

  const bodyPart =
    !builtinOff && !customTorso
      ? buildNeutralMannequinBody(isDowned, silParts ? silParts.bodyVariant : -1)
      : null;
  const bodyOX = bodyPart ? bodyPart.ox : 31;
  const bodyOY = bodyPart ? bodyPart.oy : 42;
  const bodyGrid: PixelGrid = customTorso ? customTorso.grid : bodyPart ? bodyPart.grid : [["."]];

  const layers: CqLayer[] = [];
  const bodyRowW = bodyGrid[0]?.length || 12;
  const bodyRowH = bodyGrid.length || 10;
  const torsoSockets: Record<string, SocketCoord> = customTorso?.sockets
    ? {
        origin70: {
          x: (customTorso.sockets.neck ? customTorso.sockets.neck.x : bodyRowW * 0.5) - 38,
          y: (customTorso.sockets.neck ? customTorso.sockets.neck.y : 0) - 42,
        },
        neck: customTorso.sockets.neck || { x: bodyRowW * 0.5, y: 0 },
        back: customTorso.sockets.back || { x: bodyRowW * 0.5, y: bodyRowH * 0.42 },
      }
    : {
        origin70: { x: -bodyOX, y: -bodyOY },
        neck: { x: 38 - bodyOX, y: 42 - bodyOY },
        back: { x: 38 - bodyOX, y: 46 - bodyOY },
      };

  // 躯干层 (Root, Z20)
  layers.push({
    id: "torso",
    name: customTorso
      ? customTorso.name || "躯干·自定"
      : silParts
        ? "中性程序剪影躯干"
        : "中性素体躯干",
    boneRole: "body",
    parentId: null,
    zIndex: 20,
    x: 0,
    y: 0,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: customTorso ? (customTorso.pivotX ?? 0.5) : 0,
    pivotY: customTorso ? (customTorso.pivotY ?? 0.9) : 0,
    sockets: torsoSockets,
    blendMode: customTorso?.blendMode || "normal",
    skipOutline: Boolean(customTorso?.skipOutline),
    flipX: false,
    flipY: false,
    opacity: 1,
    visible: true,
    locked: false,
    grid: bodyGrid,
  });

  // 自定义背饰 (优先 cpart:) 或 中性程序化后披肩剪影 (Z12)
  if (customBack) {
    layers.push({
      id: "acc_back",
      name: customBack.name || "背饰·自定",
      boneRole: "cape",
      parentId: "torso",
      attachSocket: "back",
      zIndex: 10,
      x: Number(customBack.attachOffsetX) || 0,
      y: Number(customBack.attachOffsetY) || 0,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: customBack.pivotX ?? 0.72,
      pivotY: customBack.pivotY ?? 0.4,
      blendMode: customBack.blendMode || "normal",
      skipOutline: Boolean(customBack.skipOutline),
      flipX: false,
      flipY: false,
      opacity: 1,
      visible: true,
      locked: false,
      grid: customBack.grid,
    });
  } else if (silParts?.mantleBack) {
    layers.push({
      id: "acc_back",
      name: "程序剪影·披肩",
      boneRole: "cape",
      parentId: "torso",
      attachSocket: "origin70",
      zIndex: 12,
      x: silParts.mantleBack.ox,
      y: silParts.mantleBack.oy,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0,
      pivotY: 0,
      blendMode: "normal",
      skipOutline: false,
      flipX: false,
      flipY: false,
      opacity: 1,
      visible: true,
      locked: false,
      grid: silParts.mantleBack.grid,
    });
  }

  // 中性通用脸底模 (Z30) 或自定义头部 (cpart:)
  if (customHead) {
    layers.push({
      id: "head",
      name: customHead.name || "头部·自定",
      boneRole: "head",
      parentId: "torso",
      attachSocket: "neck",
      zIndex: 30,
      x: Number(customHead.attachOffsetX) || 0,
      y: Number(customHead.attachOffsetY) || 0,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: customHead.pivotX ?? 0.5,
      pivotY: customHead.pivotY ?? 1.0,
      blendMode: customHead.blendMode || "normal",
      skipOutline: Boolean(customHead.skipOutline),
      flipX: false,
      flipY: false,
      opacity: 1,
      visible: true,
      locked: false,
      grid: customHead.grid,
    });
  } else if (!builtinOff) {
    const headGrid = buildUniversalCQHeadBase(
      headBase,
      faceSlot,
      Boolean(opts.blinking),
      opts.scanStep || 0,
    );
    layers.push({
      id: "head_base",
      name: `中性裸脸底模·${headBase}`,
      boneRole: "head",
      parentId: "torso",
      attachSocket: "origin70",
      zIndex: 30,
      x: 32,
      y: 34,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0,
      pivotY: 0,
      sockets: { origin70: { x: -32, y: -34 } },
      blendMode: "normal",
      skipOutline: false,
      flipX: false,
      flipY: false,
      opacity: 1,
      visible: true,
      locked: false,
      grid: headGrid,
    });
    if (silParts) {
      layers.push({
        id: "hair_back",
        name: "程序剪影·后发",
        boneRole: "hair",
        parentId: "head_base",
        attachSocket: "origin70",
        zIndex: 15,
        x: silParts.hairBack.ox,
        y: silParts.hairBack.oy,
        angle: 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: 0,
        pivotY: 0,
        blendMode: "normal",
        skipOutline: false,
        flipX: false,
        flipY: false,
        opacity: 1,
        visible: true,
        locked: false,
        grid: silParts.hairBack.grid,
      });
      layers.push({
        id: "hair_front",
        name: "程序剪影·前发",
        boneRole: "hair",
        parentId: "head_base",
        attachSocket: "origin70",
        zIndex: 35,
        x: silParts.hairFront.ox,
        y: silParts.hairFront.oy,
        angle: 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: 0,
        pivotY: 0,
        blendMode: "normal",
        skipOutline: false,
        flipX: false,
        flipY: false,
        opacity: 1,
        visible: true,
        locked: false,
        grid: silParts.hairFront.grid,
      });
    }
  }

  layers.sort((a, b) => (a.zIndex || 0) - (b.zIndex || 0));
  const draft: CqRig = {
    id: `${silParts ? `sil_chassis_${silParts.variantTag}_` : "neutral_chassis_"}${headBase}_${faceSlot}`,
    name: silParts ? "程序化中性剪影" : "中性通用素体",
    stageW: 32,
    stageH: 32,
    outlineMode: silParts ? "cq02" : "none",
    outlineRatio: 0.2,
    palette: cqPalette,
    mvuPalette,
    layers,
  };
  const fitted = autoFitRigStage(draft, { minW: 32, minH: 32, padX: 2, padTop: 2, padBottom: 2 });
  for (const L of fitted.layers) {
    L.x = Math.round(Number(L.x) || 0);
    L.y = Math.round(Number(L.y) || 0);
  }
  const normRig: CharacterRig = normalizeRig(fitted);
  if (silParts) {
    normRig.meta = Object.assign({}, normRig.meta || {}, {
      isProceduralFallback: true,
      silhouetteVariant: silParts.variantTag,
      toneKey: resolvedThemeKey,
    });
  }
  return normRig;
}

export function assemblePartsToRig(partLib?: PartLib | null): CharacterRig {
  const defaultPal = getDefaultPalette();
  return buildHumanRig({}, defaultPal, defaultPal.GOLD, "NEUTRAL", partLib ? { partLib } : {});
}

export function resolveRigAndPalette(
  dna?: HumanRigDna | null,
  pal?: Hd2dPalette | null,
  tone?: ToneRamp | null,
  toneKey?: string | null,
  opts: ResolveRigOptions = {},
): ResolvedRigAndPalette {
  const activePal = pal || getDefaultPalette();
  const isDowned = dna?.poseState === "downed";
  const cqColorMode = opts.cqColorMode || "cq_orig";
  if (opts.customRig && Array.isArray(opts.customRig.layers) && opts.customRig.layers.length > 0) {
    const rig = opts.customRig;
    let paletteOverride: Record<string, string> | null = null;
    if (cqColorMode === "mvu") {
      paletteOverride = adaptMvuPalette(rig.mvuPalette || rig.palette, activePal, tone, isDowned);
    } else if (isDowned) {
      paletteOverride = Object.fromEntries(
        Object.entries(rig.palette || {}).map(([k, v]) => [
          k,
          mixHex(typeof v === "string" ? v : v.hex, "#14161c", 0.45),
        ]),
      );
    }
    return { rig, paletteOverride, source: "custom", isProceduralFallback: false };
  }
  const rig = buildHumanRig(dna || {}, activePal, tone, toneKey || "NEUTRAL", opts);
  return {
    rig,
    paletteOverride: cqColorMode === "mvu" ? (rig.mvuPalette ?? null) : null,
    source: "procedural",
    isProceduralFallback: Boolean(rig?.meta?.isProceduralFallback),
  };
}

/* 刚体头部组零分裂呼吸：head_base + hair_back + hair_front + headwear 相对位移恒为 0，仅 +1px 向下沉肩 */
export function sampleTheaterRigPose(
  rig: CharacterRig,
  frameState: TheaterFrameState | null = {},
  dna: Pick<HumanRigDna, "poseState"> | null = {},
): CharacterRig {
  if (!rig || !Array.isArray(rig.layers)) return rig;
  const fs = frameState || {};
  const t = fs.tSec || 0;
  const poseState = dna?.poseState || "stand";
  const animPreset = fs.animPreset || "theater";
  if (animPreset === "none") return rig;
  const breathDip = Math.sin(t * 3.8) > 0.55 ? 1 : 0;
  const isFloat = poseState === "float" || animPreset === "float";
  const floatY = isFloat ? Math.round(Math.sin(t * 3.2) * 1.2) - 1 : 0;
  const squashY = (fs.landSquash || 0) > 0.35 ? 1 : 0;
  const kickLift = (fs.strikeKick || 0) > 0.45 ? -1 : 0;
  const kickForward = (fs.strikeKick || 0) > 0.55 ? 1 : 0;
  const posedLayers = rig.layers.map((L) => {
    const copy: CqLayer = Object.assign({}, L);
    const id = String(L.id || "").toLowerCase();
    const baseX = Number(L.x) || 0;
    const baseY = Number(L.y) || 0;
    copy.angle = 0;
    if (!L.parentId) {
      copy.x = baseX + kickForward;
      copy.y = baseY + floatY + squashY;
    } else if (id === "head_base" || id === "head") {
      copy.y = baseY + breathDip + kickLift;
    } else if (id === "hair_back" || id === "hair_front" || id === "headwear") {
      copy.y = baseY;
    } else if (id === "acc_back" || id === "prop_front" || id === "companion") {
      copy.y = baseY + breathDip + kickLift;
    }
    return copy;
  });
  return Object.assign({}, rig, { layers: posedLayers });
}

/**
 * MVU_SEMANTIC_CODEC v3.5.1 — Strictly Decoupled Zero-DOM Pixel Semantic Ruleset, Forward Translator & Reverse Decompiler
 * - Zero dependency on DOM, Node, UI, or SillyTavern globals; depends ONLY on L1.5 cqPixelEngine (+ optional rigLib injection).
 * - Aligned with Studio v6.2 6-layer Universal Kit (head_base Z30, hair_back Z15, hair_front Z40, headwear Z45, torso Z20, acc_back Z10, origin70 socket).
 */

import {
  autoFitRigStage,
  cleanupVectorGrid,
  computeRigBounds,
  deriveCQRamp,
  hexToRGBA,
  normalizeRig,
  rasterizePrimitivesToGrid,
  trimGrid,
} from "./cqPixelEngine.js";
import { isRecord } from "./palettes.js";
import type { BoneRole, CqLayer, CqPaletteMap, CqPrimitive, CqRig } from "./types.js";
import {
  compileYDeltaSlot,
  extractSlotRows,
  normalizeSemanticGridChars,
  parseIsolatedText,
  parseLlmJsonSafe,
  RE_THINK,
  toBlendMode,
  toStringRows,
} from "./codec/gridHelpers.js";
import {
  applyCrossLayerAO,
  applyDirectionalAutoShade,
  applySmartCqRim,
  autoFixCqAssembly,
} from "./codec/postProcess.js";
import type {
  DecompileOptions,
  DecompileResult,
  IsolatedPartEntry,
  IsolatedRefBundle,
  SemanticCustomColors,
  SemanticPrimitiveSpec,
  SemanticRuleProfile,
  SemanticRuleProfileOverrides,
  SemanticSlotConfig,
  SemanticSlotSpec,
} from "./codec/types.js";
import { buildPaletteFromColors } from "./codec/spatialAnalysis.js";
import {
  createRuleProfile,
  getSlotCfg,
  resolveAnchorOrigin,
  SEMANTIC_WORD_TO_TOKEN,
  UNIFIED_32_ORIGIN,
} from "./codec/vocabTables.js";

export type {
  AnchorAlignX,
  AnchorAlignY,
  AnchorOriginResult,
  AsciiViewportLayerStat,
  AsciiViewportResult,
  AssignedColorInfo,
  ColorStatEntry,
  DecompileOptions,
  DecompileResult,
  FaceBoxBounds,
  IsolatedPartEntry,
  IsolatedRefBundle,
  LintCqRigResult,
  SemanticAlphabet,
  SemanticAnchorDef,
  SemanticCustomColors,
  SemanticPrimitiveSpec,
  SemanticRigLibDeps,
  SemanticRuleProfile,
  SemanticRuleProfileOverrides,
  SemanticSlotConfig,
  SemanticSlotSpec,
  SpatialSemanticsResult,
  TranslateRigResult,
} from "./codec/types.js";
export {
  ANCHOR_ALIASES,
  CODEC_VER,
  createRuleProfile,
  DEFAULT_RULE_PROFILE,
  exportVisibleRulesText,
  formatIsolatedRefForPrompt,
  inferAnchorForSlot,
  resolveAnchorOrigin,
  SEMANTIC_ANCHORS,
  SLOT_DEFAULT_ANCHOR,
  UNIFIED_32_ORIGIN,
} from "./codec/vocabTables.js";
export {
  applyYDeltaRow,
  compileYDeltaSlot,
  compressRowRle,
  encodeGridToYDelta,
  expandMirrorIFrame,
  expandRowRle,
  parseIsolatedText,
  parseLlmJsonSafe,
} from "./codec/gridHelpers.js";
export {
  analyzeRigSpatialSemantics,
  translateRigToIsolatedText,
} from "./codec/spatialAnalysis.js";
export {
  applyCrossLayerAO,
  applyDirectionalAutoShade,
  applySmartCqRim,
  autoFixCqAssembly,
} from "./codec/postProcess.js";
export {
  buildHybridDecompilePrompt,
  buildMockHybridResponse,
  buildSlotRepairPrompt,
  humanizeLintIssue,
  lintCqRig,
  mergeSlotRepair,
  renderRigToAsciiViewport,
} from "./codec/lintAndPrompt.js";

function sanitizePrimitiveToken(
  rawTok: unknown,
  palette: CqPaletteMap | null = null,
  fallback = "g",
): string {
  const s = String(rawTok ?? "").trim();
  if (!s || s === "." || s === " ") return ".";
  if (s.length === 1) return s === "m" ? "M" : s;
  const low = s.toLowerCase();
  const mappedWord = SEMANTIC_WORD_TO_TOKEN[low];
  if (mappedWord) return mappedWord;
  if (s.startsWith("#") && palette && typeof palette === "object") {
    const [r1, g1, b1] = hexToRGBA(s);
    let bestK = fallback;
    let bestD = Infinity;
    for (const [k, v] of Object.entries(palette)) {
      if (k.length !== 1 || k === ".") continue;
      const hx = typeof v === "string" ? v : v?.hex;
      if (!hx) continue;
      const [r2, g2, b2] = hexToRGBA(hx);
      const d = 0.3 * (r1 - r2) ** 2 + 0.59 * (g1 - g2) ** 2 + 0.11 * (b1 - b2) ** 2;
      if (d < bestD) {
        bestD = d;
        bestK = k;
      }
    }
    return bestK;
  }
  return fallback;
}

function sanitizePrimitivesList(
  primitives: readonly SemanticPrimitiveSpec[],
  palette: CqPaletteMap | null,
  slotKey: string,
): CqPrimitive[] {
  if (!Array.isArray(primitives)) return [];
  const slotFallback =
    slotKey === "hair_front" || slotKey === "hair_back"
      ? "h"
      : slotKey === "face_mask" || slotKey === "prop_front"
        ? "M"
        : slotKey === "companion"
          ? "a"
          : "g";
  return primitives.map((p) => {
    if (!p || typeof p !== "object") return p;
    const opLow = String(p.op || "").toLowerCase();
    if (p.erase === true || opLow === "cut" || opLow === "carve") return p;
    const raw = p.color != null ? p.color : p.token;
    if (raw == null) return p;
    const clean = sanitizePrimitiveToken(raw, palette, slotFallback);
    return clean === raw ? p : Object.assign({}, p, { color: clean });
  });
}

/**
 * 通用槽位栅格合成器（带原点偏移保留，防 subShapes 负 dx/dy 漂移）
 */
export function compileSlotGridWithOrigin(
  spec: SemanticSlotSpec,
  slotCfg: Partial<SemanticSlotConfig>,
  emptyChar = ".",
  opts: {
    defaultW?: number;
    defaultH?: number;
    palette?: CqPaletteMap | null;
    slotKey?: string;
  } = {},
): { grid: string[]; offX: number; offY: number } {
  const defW = Number(opts.defaultW) || slotCfg.maxW || 24;
  const defH = Number(opts.defaultH) || slotCfg.maxH || 24;
  const pal = opts.palette ?? null;
  const slotKey = opts.slotKey || "";

  const overlayGrids = (
    items: ReadonlyArray<{ grid: string[]; dx: number; dy: number }>,
    emp: string,
  ): { grid: string[]; offX: number; offY: number } => {
    const valid = items.filter((it) => it.grid?.length && it.grid[0]?.length);
    if (!valid.length) return { grid: [], offX: 0, offY: 0 };
    if (valid.length === 1) {
      const only = valid[0];
      if (only) return { grid: only.grid, offX: only.dx || 0, offY: only.dy || 0 };
    }
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const it of valid) {
      const gh = it.grid.length;
      const gw = it.grid[0]?.length ?? 0;
      if (it.dx < minX) minX = it.dx;
      if (it.dy < minY) minY = it.dy;
      if (it.dx + gw > maxX) maxX = it.dx + gw;
      if (it.dy + gh > maxY) maxY = it.dy + gh;
    }
    const outW = Math.max(1, maxX - minX);
    const outH = Math.max(1, maxY - minY);
    const mat = Array.from({ length: outH }, () => new Array<string>(outW).fill(emp));
    for (const it of valid) {
      for (let r = 0; r < it.grid.length; r++) {
        const row = it.grid[r] ?? "";
        const targetRow = mat[r + it.dy - minY];
        if (!targetRow) continue;
        for (let c = 0; c < row.length; c++) {
          const ch = row[c];
          if (ch && ch !== emp && ch !== " ") targetRow[c + it.dx - minX] = ch;
        }
      }
    }
    return { grid: mat.map((r) => r.join("")), offX: minX, offY: minY };
  };

  const rasterOne = (sub: SemanticSlotSpec): { grid: string[]; offX: number; offY: number } => {
    if (!sub || typeof sub !== "object") return { grid: [], offX: 0, offY: 0 };
    let baseG: string[] = [];
    if (Array.isArray(sub.primitives) && sub.primitives.length) {
      const pw = Number(sub.w) || Number(spec.w) || defW;
      const ph = Number(sub.h) || Number(spec.h) || defH;
      const safePrims = sanitizePrimitivesList(sub.primitives, pal, slotKey);
      baseG = toStringRows(
        rasterizePrimitivesToGrid(pw, ph, safePrims, {
          matrix: false,
          mirrorX: Boolean(sub.mirrorX),
        }),
      );
      const hasCutout = safePrims.some(
        (pr) =>
          pr && (pr.color === "." || pr.erase === true || pr.op === "cut" || pr.op === "carve"),
      );
      const hasBulkShape = safePrims.some(
        (pr) =>
          pr &&
          /^(poly|polygon|rotellipse|rotated_ellipse|ellipse|circle)$/i.test(String(pr.op || "")),
      );
      const isAiry = spec.rimStyle === "none" || spec.blendMode === "add";
      if (sub.cleanup !== false) {
        baseG = toStringRows(
          cleanupVectorGrid(baseG, {
            fillPinholes: !hasCutout,
            removeOrphans: !isAiry,
            pruneSpurs: hasBulkShape && !hasCutout && !isAiry,
          }),
        );
      }
    }
    const rawY = extractSlotRows(sub);
    const yG = rawY.length ? compileYDeltaSlot(rawY, emptyChar, Number(sub.w) || 0) : [];
    if (baseG.length && yG.length) {
      return overlayGrids(
        [
          { grid: baseG, dx: 0, dy: 0 },
          { grid: yG, dx: Math.round(Number(sub.yDx) || 0), dy: Math.round(Number(sub.yDy) || 0) },
        ],
        emptyChar,
      );
    }
    return { grid: baseG.length ? baseG : yG, offX: 0, offY: 0 };
  };

  if (Array.isArray(spec.subShapes) && spec.subShapes.length) {
    const layers: Array<{ grid: string[]; dx: number; dy: number }> = [];
    const selfRes = rasterOne(spec);
    if (selfRes.grid.length)
      layers.push({ grid: selfRes.grid, dx: selfRes.offX, dy: selfRes.offY });
    for (const sub of spec.subShapes) {
      const res = rasterOne(sub);
      if (res.grid.length) {
        layers.push({
          grid: res.grid,
          dx: Math.round(Number(sub.dx) || 0) + res.offX,
          dy: Math.round(Number(sub.dy) || 0) + res.offY,
        });
      }
    }
    const merged = overlayGrids(layers, emptyChar);
    return {
      grid: normalizeSemanticGridChars(merged.grid, emptyChar),
      offX: merged.offX,
      offY: merged.offY,
    };
  }
  const one = rasterOne(spec);
  return { grid: normalizeSemanticGridChars(one.grid, emptyChar), offX: one.offX, offY: one.offY };
}

export function compileSlotGridComposite(
  spec: SemanticSlotSpec,
  slotCfg: Partial<SemanticSlotConfig>,
  emptyChar = ".",
  opts: {
    defaultW?: number;
    defaultH?: number;
    palette?: CqPaletteMap | null;
    slotKey?: string;
  } = {},
): string[] {
  return compileSlotGridWithOrigin(spec, slotCfg, emptyChar, opts).grid;
}

/**
 * 通用 CQ 方向光自动 4 阶着色器（纯几何拓扑，零题材绑定）
 * - 仅对未手写明暗阶的平涂材质通道自动注入顶部迎光高光(hi)与底部/左侧背光暗面(dark)
 * - 100% 保留画师手动点绘的 H/G/T/S/A/W/K 高光与纹饰
 */

function readCustomColors(raw: unknown): SemanticCustomColors {
  if (!isRecord(raw)) return {};
  const getStr = (k: string): string | undefined =>
    typeof raw[k] === "string" ? raw[k] : undefined;
  return {
    hair: getStr("hair"),
    eye: getStr("eye"),
    skin: getStr("skin"),
    blush: getStr("blush"),
    garb: getStr("garb"),
    garbMain: getStr("garbMain"),
    trim: getStr("trim"),
    garbTrim: getStr("garbTrim"),
    accent: getStr("accent"),
    metal: getStr("metal"),
  };
}

function readPrimitiveSpec(raw: Record<string, unknown>): SemanticPrimitiveSpec {
  const getStr = (k: string): string | undefined =>
    typeof raw[k] === "string" ? raw[k] : undefined;
  const getNum = (k: string): number | undefined =>
    typeof raw[k] === "number" ? raw[k] : undefined;
  const getBool = (k: string): boolean | undefined =>
    typeof raw[k] === "boolean" ? raw[k] : undefined;
  const readPts = (
    val: unknown,
  ): Array<[number, number] | { x: number; y: number }> | undefined => {
    if (!Array.isArray(val)) return undefined;
    const out: Array<[number, number] | { x: number; y: number }> = [];
    for (const pt of val) {
      if (Array.isArray(pt) && pt.length >= 2) {
        out.push([Number(pt[0]) || 0, Number(pt[1]) || 0]);
      } else if (isRecord(pt)) {
        out.push({ x: Number(pt.x) || 0, y: Number(pt.y) || 0 });
      }
    }
    return out;
  };
  return {
    op: String(raw.op ?? ""),
    color: getStr("color"),
    c: getStr("c"),
    token: getStr("token"),
    erase: getBool("erase"),
    mirrorX: getBool("mirrorX"),
    filled: getBool("filled"),
    thickness: getNum("thickness"),
    width: getNum("width"),
    x: getNum("x"),
    y: getNum("y"),
    x0: getNum("x0"),
    y0: getNum("y0"),
    x1: getNum("x1"),
    y1: getNum("y1"),
    x2: getNum("x2"),
    y2: getNum("y2"),
    x3: getNum("x3"),
    y3: getNum("y3"),
    w: getNum("w"),
    h: getNum("h"),
    cx: getNum("cx"),
    cy: getNum("cy"),
    rx: getNum("rx"),
    ry: getNum("ry"),
    r: getNum("r"),
    angle: getNum("angle"),
    deg: getNum("deg"),
    startAngle: getNum("startAngle"),
    endAngle: getNum("endAngle"),
    points: readPts(raw.points),
    pts: readPts(raw.pts),
  };
}

function readRowField(val: unknown): string[] | string | undefined {
  if (typeof val === "string") return val;
  if (Array.isArray(val)) return val.map((r) => String(r ?? ""));
  return undefined;
}

function readSlotSpec(raw: Record<string, unknown>): SemanticSlotSpec {
  const getStr = (k: string): string | undefined =>
    typeof raw[k] === "string" ? raw[k] : undefined;
  const getNum = (k: string): number | undefined =>
    typeof raw[k] === "number" ? raw[k] : undefined;
  const getBool = (k: string): boolean | undefined =>
    typeof raw[k] === "boolean" ? raw[k] : undefined;
  const alignXRaw = getStr("alignX");
  const alignYRaw = getStr("alignY");
  const autoShadeRaw = raw.autoShade;
  const autoRimRaw = raw.autoRim;

  const spec: SemanticSlotSpec = {
    id: getStr("id"),
    name: getStr("name"),
    anchor: getStr("anchor"),
    alignX:
      alignXRaw === "left" || alignXRaw === "center" || alignXRaw === "right"
        ? alignXRaw
        : undefined,
    alignY:
      alignYRaw === "top" || alignYRaw === "center" || alignYRaw === "bottom"
        ? alignYRaw
        : undefined,
    ox: getNum("ox"),
    oy: getNum("oy"),
    x: getNum("x"),
    y: getNum("y"),
    dx: getNum("dx"),
    dy: getNum("dy"),
    w: getNum("w"),
    h: getNum("h"),
    yDx: getNum("yDx"),
    yDy: getNum("yDy"),
    zIndex: getNum("zIndex"),
    angle: getNum("angle"),
    socket: getStr("socket"),
    coordSpace: getStr("coordSpace"),
    coverFace: getBool("coverFace"),
    eyeSafe: getBool("eyeSafe"),
    autoShade:
      typeof autoShadeRaw === "boolean" || autoShadeRaw === "auto" || autoShadeRaw === "force"
        ? autoShadeRaw
        : undefined,
    rimStyle: getStr("rimStyle"),
    autoRim:
      typeof autoRimRaw === "boolean" || typeof autoRimRaw === "string" ? autoRimRaw : undefined,
    blendMode: typeof raw.blendMode === "string" ? toBlendMode(raw.blendMode) : undefined,
    skipOutline: getBool("skipOutline"),
    flipX: getBool("flipX"),
    flipY: getBool("flipY"),
    mirrorX: getBool("mirrorX"),
    cleanup: getBool("cleanup"),
    yRows: readRowField(raw.yRows),
    rows: readRowField(raw.rows),
    lines: readRowField(raw.lines),
    grid: readRowField(raw.grid),
    pixels: readRowField(raw.pixels),
    colors: isRecord(raw.colors) ? readCustomColors(raw.colors) : undefined,
    colorsOverride: isRecord(raw.colorsOverride) ? readCustomColors(raw.colorsOverride) : undefined,
  };

  if (Array.isArray(raw.primitives)) {
    const prims: SemanticPrimitiveSpec[] = [];
    for (const item of raw.primitives) {
      if (isRecord(item) && typeof item.op === "string") {
        prims.push(readPrimitiveSpec(item));
      }
    }
    spec.primitives = prims;
  }
  if (Array.isArray(raw.subShapes)) {
    const subs: SemanticSlotSpec[] = [];
    for (const sub of raw.subShapes) {
      if (isRecord(sub)) subs.push(readSlotSpec(sub));
    }
    spec.subShapes = subs;
  }
  return spec;
}

function readIsolatedPart(raw: unknown, idx: number): IsolatedPartEntry | null {
  if (!isRecord(raw)) return null;
  const slot = typeof raw.slot === "string" ? raw.slot : "accessory";
  const id = typeof raw.id === "string" ? raw.id : `${slot}_${idx}`;
  const pivotRaw = raw.pivot;
  const pivot: [number, number] =
    Array.isArray(pivotRaw) && pivotRaw.length >= 2
      ? [Number(pivotRaw[0]), Number(pivotRaw[1])]
      : [0.5, 0.5];
  const yRows = Array.isArray(raw.yRows) ? raw.yRows.map((r) => String(r ?? "")) : undefined;
  const grid = Array.isArray(raw.grid) ? raw.grid.map((r) => String(r ?? "")) : [];
  return {
    slot,
    id,
    name: typeof raw.name === "string" ? raw.name : undefined,
    desc: typeof raw.desc === "string" ? raw.desc : undefined,
    parentId: typeof raw.parentId === "string" ? raw.parentId : null,
    attachSocket: typeof raw.attachSocket === "string" ? raw.attachSocket : null,
    x: Number(raw.x) || 0,
    y: Number(raw.y) || 0,
    pivot,
    zIndex: typeof raw.zIndex === "number" ? raw.zIndex : idx * 10,
    width: Number(raw.width) || 0,
    flipX: Boolean(raw.flipX),
    flipY: Boolean(raw.flipY),
    yRows,
    grid,
  };
}

export function decompileIsolatedTextToRig(
  input: string | Record<string, unknown> | IsolatedRefBundle,
  ruleProfile?: SemanticRuleProfileOverrides | SemanticRuleProfile | null,
  opts: DecompileOptions = {},
): DecompileResult {
  const rp = createRuleProfile(ruleProfile);
  const warnings: string[] = [];
  let parsed: Record<string, unknown>;

  if (typeof input === "string") {
    const clean = input
      .replace(RE_THINK, "")
      .replace(/^```(?:json|javascript|js|text)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    if (
      clean.includes("{") &&
      !clean.startsWith("@MVU_ISOLATED_REF_V1") &&
      !clean.startsWith("=== [SLOT:")
    ) {
      parsed = parseLlmJsonSafe(clean);
    } else {
      const bundle = parseIsolatedText(clean);
      parsed = {
        schema: bundle.schema,
        ruleId: bundle.ruleId,
        name: bundle.name,
        stageW: bundle.stageW,
        stageH: bundle.stageH,
        colors: bundle.colors,
        parts: bundle.parts,
      };
    }
  } else if (isRecord(input)) {
    parsed = input;
  } else {
    throw new Error("不支持的反编译输入类型");
  }

  // Branch A: MVU_ISOLATED_REF_V1 (round-trip from forward translator)
  if (parsed.schema === "MVU_ISOLATED_REF_V1" || Array.isArray(parsed.parts)) {
    const rawParts = Array.isArray(parsed.parts) ? parsed.parts : [];
    const parts: IsolatedPartEntry[] = [];
    for (let i = 0; i < rawParts.length; i++) {
      const pt = readIsolatedPart(rawParts[i], i);
      if (pt) parts.push(pt);
    }
    const { palette, mvuPalette } = buildPaletteFromColors(
      readCustomColors(parsed.colors),
      rp,
      opts,
    );
    const idSet = new Set(parts.map((p) => p.id));
    const roleMap: Record<string, BoneRole> = {
      head_base: "head",
      headwear: "accessory",
      hair_front: "hair",
      hair_back: "hair",
      torso: "body",
      legs: "leg",
      acc_back: "cape",
      accessory: "accessory",
    };
    const layers: CqLayer[] = parts.map((pt, idx) => {
      const slotCfg = getSlotCfg(rp, pt.slot);
      const grid =
        Array.isArray(pt.yRows) && pt.yRows.length
          ? compileYDeltaSlot(pt.yRows, rp.alphabet.empty, pt.width || 0)
          : compileYDeltaSlot(pt.grid || [], rp.alphabet.empty, pt.width || 0);
      const validParent = pt.parentId && idSet.has(pt.parentId) ? pt.parentId : null;
      const layerObj: CqLayer = {
        id: pt.id || `${pt.slot}_${idx}`,
        name: pt.name || `${slotCfg.label}·反编译`,
        boneRole: roleMap[pt.slot] || "accessory",
        parentId: validParent,
        x: Number(pt.x) || 0,
        y: Number(pt.y) || 0,
        angle: 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: Array.isArray(pt.pivot) ? Number(pt.pivot[0]) : 0.5,
        pivotY: Array.isArray(pt.pivot) ? Number(pt.pivot[1]) : 0.5,
        zIndex: typeof pt.zIndex === "number" ? pt.zIndex : slotCfg.zIndex || idx * 10,
        flipX: Boolean(pt.flipX),
        flipY: Boolean(pt.flipY),
        opacity: 1,
        visible: true,
        locked: false,
        blendMode: "normal",
        skipOutline: false,
        grid,
      };
      if (
        validParent &&
        pt.attachSocket &&
        pt.attachSocket !== "root" &&
        !String(pt.attachSocket).includes(".")
      ) {
        layerObj.attachSocket = pt.attachSocket;
      }
      return layerObj;
    });
    const draft: CqRig = {
      id: `dec_${Date.now().toString(36)}`,
      name: typeof parsed.name === "string" && parsed.name ? parsed.name : "反编译角色",
      stageW: Number(parsed.stageW) || 32,
      stageH: Number(parsed.stageH) || 32,
      outlineMode: "none",
      outlineRatio: 0.2,
      palette,
      mvuPalette: mvuPalette || undefined,
      layers,
    };
    const bounds = computeRigBounds(draft);
    const outOfBounds =
      !bounds.empty &&
      (bounds.minX < 0 ||
        bounds.minY < 0 ||
        bounds.maxX > draft.stageW ||
        bounds.maxY > draft.stageH);
    const finalDraft =
      opts.autoFit === true || outOfBounds
        ? autoFitRigStage(draft, {
            minW: draft.stageW,
            minH: draft.stageH,
            padX: 2,
            padTop: 2,
            padBottom: 1,
          })
        : draft;
    const rig = normalizeRig(finalDraft);
    return {
      rig,
      schema: "MVU_ISOLATED_REF_V1",
      warnings,
      stats: { layerCount: rig.layers.length, stageW: rig.stageW, stageH: rig.stageH },
    };
  }

  // Branch B: Pure Universal 1D Blueprint (仅基于中性裸脸底模装配 customParts，零预设服装/发型污染)
  if (
    parsed.schema === "MVU_CHAR_BLUEPRINT_V6_HYBRID" ||
    parsed.schema === "MVU_UNIVERSAL_1D_V3" ||
    parsed.customParts ||
    parsed.slots
  ) {
    const lib = opts.rigLib ?? null;
    if (!lib || typeof lib.buildHumanRig !== "function") {
      throw new Error("编译 1D 蓝图需要 MVU_CHARACTER_RIG_LIB");
    }
    const sl = isRecord(parsed.slots) ? parsed.slots : {};
    const col = readCustomColors(parsed.colors);
    const slStr = (k: string, fb: string): string =>
      typeof sl[k] === "string" && sl[k] ? sl[k] : fb;
    const hwSlotRaw = typeof sl.headwear === "string" ? sl.headwear : "";
    const backSlotRaw = typeof sl.back === "string" ? sl.back : "";

    const baseRig = lib.buildHumanRig(
      {
        headBase: slStr("headBase", "female"),
        faceSlot: slStr("face", "smile"),
        garbSlot: slStr("body", slStr("garb", "neutral")),
        hairSlot: "none",
        headSlot: hwSlotRaw.startsWith("cpart:") ? hwSlotRaw : "none",
        backSlot: backSlotRaw.startsWith("cpart:") ? backSlotRaw : "none",
        handSlot: "none",
        poseState: slStr("pose", "stand"),
        blushMode: col.blush === "none" ? "none" : "auto",
      },
      null,
      null,
      "NEUTRAL",
      {
        fallbackSilhouette: false,
        customColors: {
          hair: col.hair,
          eye: col.eye,
          skin: col.skin,
          blush: col.blush,
          garbMain: col.garb || col.garbMain,
          garbTrim: col.trim || col.garbTrim,
          accent: col.accent,
          metal: col.metal,
        },
      },
    );

    const BLOCKED_KEYS = new Set(["__proto__", "constructor", "prototype"]);
    const rootUnified32 = String(parsed.coordSpace || "").toLowerCase() === "unified32";
    const customParts = isRecord(parsed.customParts) ? parsed.customParts : {};
    const roleMap: Record<string, BoneRole> = {
      headwear: "accessory",
      face_mask: "accessory",
      hair_front: "hair",
      hair_back: "hair",
      acc_back: "cape",
      prop_front: "weapon",
      companion: "prop",
      accessory: "accessory",
      torso: "body",
      legs: "leg",
    };

    for (const [slotKey, rawSpec] of Object.entries(customParts)) {
      if (!slotKey || slotKey.startsWith("_") || BLOCKED_KEYS.has(slotKey) || !isRecord(rawSpec))
        continue;
      const spec = readSlotSpec(rawSpec);
      const slotCfg = getSlotCfg(rp, slotKey);

      const hasPrimitives = Boolean(
        (Array.isArray(spec.primitives) && spec.primitives.length) ||
          (Array.isArray(spec.subShapes) &&
            spec.subShapes.some((s) => Array.isArray(s?.primitives) && s.primitives.length)),
      );
      const hasRows =
        extractSlotRows(spec).length > 0 ||
        Boolean(
          Array.isArray(spec.subShapes) &&
            spec.subShapes.some((s) => extractSlotRows(s).length > 0),
        );
      if (!hasPrimitives && !hasRows) continue;

      const rawRows = extractSlotRows(spec);
      const isFullCanvasYRows = !spec.anchor && !hasPrimitives && rawRows.length >= 20;
      const useUnified32 =
        String(spec.coordSpace || "").toLowerCase() === "unified32" ||
        (rootUnified32 && (hasPrimitives || isFullCanvasYRows));
      const comp = compileSlotGridWithOrigin(spec, slotCfg, rp.alphabet.empty, {
        defaultW: useUnified32 ? UNIFIED_32_ORIGIN.w : undefined,
        defaultH: useUnified32 ? UNIFIED_32_ORIGIN.h : undefined,
        palette: baseRig.palette,
        slotKey,
      });
      let grid = comp.grid;
      if (!grid.length) {
        warnings.push(`槽位 ${slotKey} 像素为空，已跳过`);
        continue;
      }

      let trimOffX = 0;
      let trimOffY = 0;
      const hasExplicitCoord =
        spec.ox !== undefined ||
        spec.oy !== undefined ||
        spec.x !== undefined ||
        spec.y !== undefined;
      if (useUnified32 || !hasExplicitCoord) {
        const tr0 = trimGrid(grid);
        if (tr0.empty) continue;
        const trimmedRows = toStringRows(tr0.grid);
        if (trimmedRows.length) {
          grid = trimmedRows;
          trimOffX = tr0.offsetX;
          trimOffY = tr0.offsetY;
        }
      }

      grid = applyDirectionalAutoShade(grid, {
        emptyChar: rp.alphabet.empty,
        mode: spec.autoShade === false ? false : spec.autoShade === "force" ? "force" : "auto",
      });

      const gridW = grid[0] ? grid[0].length : 0;
      const gridH = grid.length;

      let oxVal: number;
      let oyVal: number;
      let anchorUsed: string | null = null;
      if (useUnified32 && !hasExplicitCoord) {
        oxVal = UNIFIED_32_ORIGIN.ox + comp.offX + trimOffX + (Number(spec.dx) || 0);
        oyVal = UNIFIED_32_ORIGIN.oy + comp.offY + trimOffY + (Number(spec.dy) || 0);
        anchorUsed =
          String(spec.anchor || "")
            .trim()
            .toLowerCase() || "unified32";
      } else {
        const resolvedPos = resolveAnchorOrigin(
          slotKey,
          spec,
          gridW,
          gridH,
          slotCfg,
          grid,
          rp.alphabet.empty,
        );
        oxVal = resolvedPos.oxVal;
        oyVal = resolvedPos.oyVal;
        anchorUsed = resolvedPos.anchorUsed;
      }

      const isCoverFace = Boolean(
        spec.coverFace === true ||
          spec.eyeSafe === false ||
          slotKey === "face_mask" ||
          anchorUsed === "head_full" ||
          anchorUsed === "face_mask",
      );

      // v3.2 智能描边（支持 rimStyle: 'cq_selout'|'hard'|'none'，兼容旧 autoRim，自动补偿 -1,-1 坐标零漂移）
      const rimRes = applySmartCqRim(grid, slotKey, spec, rp.alphabet.empty);
      if (rimRes.padShift > 0) {
        grid = rimRes.grid;
        oxVal -= rimRes.padShift;
        oyVal -= rimRes.padShift;
      }

      // v3.3 眼区保护：仅对非蒙面/非全盔的 hair_front 与 headwear 保护真实眼瞳区 (y=37..38)，允许帽檐紧贴眉线 y=35..36
      if (!isCoverFace && (slotKey === "hair_front" || slotKey === "headwear")) {
        grid = grid.map((rowStr, r) => {
          const wy = oyVal + r;
          if (wy < 37 || wy > 38) return rowStr;
          const arr = rowStr.split("");
          for (let c = 0; c < arr.length; c++) {
            const wx = oxVal + c;
            if ((wx >= 33 && wx <= 35) || (wx >= 41 && wx <= 42)) arr[c] = rp.alphabet.empty;
          }
          return arr.join("");
        });
      }

      if (slotKey === "torso") {
        const oldTorso = baseRig.layers.find((l) => l.id === "torso");
        const torsoSocks = {
          origin70: { x: -oxVal, y: -oyVal },
          neck: { x: 38 - oxVal, y: 42 - oyVal },
          back: { x: 38 - oxVal, y: 46 - oyVal },
        };
        if (oldTorso) {
          oldTorso.name = spec.name || `${slotCfg.label}·1D`;
          oldTorso.grid = grid;
          oldTorso.sockets = torsoSocks;
          if (spec.blendMode) oldTorso.blendMode = spec.blendMode;
          if (spec.skipOutline !== undefined) oldTorso.skipOutline = Boolean(spec.skipOutline);
          if (spec.rimStyle) oldTorso.rimStyle = String(spec.rimStyle);
        } else {
          baseRig.layers.push({
            id: "torso",
            name: spec.name || `${slotCfg.label}·1D`,
            boneRole: "body",
            parentId: null,
            x: 0,
            y: 0,
            angle: 0,
            scaleX: 1,
            scaleY: 1,
            pivotX: 0,
            pivotY: 0,
            zIndex: typeof spec.zIndex === "number" ? spec.zIndex : slotCfg.zIndex || 20,
            sockets: torsoSocks,
            blendMode: spec.blendMode || "normal",
            skipOutline: Boolean(spec.skipOutline),
            rimStyle: spec.rimStyle ? String(spec.rimStyle) : undefined,
            flipX: false,
            flipY: false,
            opacity: 1,
            visible: true,
            locked: false,
            grid,
          });
        }
        continue;
      }

      const replaceableSlots = new Set([
        "headwear",
        "face_mask",
        "acc_back",
        "prop_front",
        "companion",
        "accessory",
        "hair_front",
        "hair_back",
        "head_base",
        "legs",
      ]);
      if (replaceableSlots.has(slotKey)) {
        baseRig.layers = baseRig.layers.filter((l) => l.id !== slotKey);
      }

      const socketSpec = String(spec.socket || slotCfg.socket || "torso.origin70");
      const sockParts = socketSpec.includes(".") ? socketSpec.split(".") : ["torso", socketSpec];
      const parentId = sockParts[0] ?? "torso";
      const sockName = sockParts[1] ?? "";
      const hasParent = parentId !== "root" && baseRig.layers.some((l) => l.id === parentId);

      const layerObj: CqLayer = {
        id: spec.id || slotKey,
        name: spec.name || `${slotCfg.label}·1D编译`,
        boneRole: roleMap[slotKey] || "accessory",
        parentId: hasParent ? parentId : null,
        x: oxVal,
        y: oyVal,
        angle: Number(spec.angle) || 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: 0,
        pivotY: 0,
        zIndex: typeof spec.zIndex === "number" ? spec.zIndex : slotCfg.zIndex || 45,
        blendMode: spec.blendMode || "normal",
        skipOutline: Boolean(spec.skipOutline || rimRes.style === "none"),
        rimStyle: rimRes.style,
        coverFace: isCoverFace,
        flipX: Boolean(spec.flipX),
        flipY: Boolean(spec.flipY),
        opacity: 1,
        visible: true,
        locked: false,
        grid,
      };
      if (hasParent && sockName && sockName !== "root") layerObj.attachSocket = sockName;
      if (slotKey === "head_base") {
        layerObj.sockets = { origin70: { x: -oxVal, y: -oyVal } };
      }

      // v2.4 全独立单槽调色板覆写：任意槽位可独立声明 colors / colorsOverride，零跨槽撞色
      const slotCols = spec.colors ?? spec.colorsOverride ?? null;
      if (slotCols) {
        const ov: Record<string, string> = {};
        const mapChan = (
          hex: string | undefined,
          keys: readonly [string, string, string, string],
        ): void => {
          if (!hex || typeof hex !== "string" || !hex.startsWith("#")) return;
          const r = deriveCQRamp(hex, { hueShiftHi: 10, hueShiftLo: 15 });
          ov[keys[0]] = r.hi;
          ov[keys[1]] = r.mid;
          ov[keys[2]] = r.dark;
          ov[keys[3]] = r.selout;
        };
        mapChan(slotCols.hair, ["H", "h", "d", "u"]);
        mapChan(slotCols.garb || slotCols.garbMain, ["G", "g", "c", "b"]);
        mapChan(slotCols.trim || slotCols.garbTrim, ["T", "t", "r", "x"]);
        mapChan(slotCols.metal, ["S", "M", "D", "O"]);
        mapChan(slotCols.accent, ["A", "a", "v", "z"]);
        if (slotCols.eye && typeof slotCols.eye === "string" && slotCols.eye.startsWith("#")) {
          const er = deriveCQRamp(slotCols.eye);
          ov.e = er.mid;
          ov.q = er.dark;
        }
        if (Object.keys(ov).length > 0) layerObj.paletteOverride = ov;
      }

      baseRig.layers.push(layerObj);
    }

    baseRig.name = typeof parsed.name === "string" && parsed.name ? parsed.name : baseRig.name;
    baseRig.id = `v6h_${Date.now().toString(36)}`;
    baseRig.layers.sort((a, b) => (a.zIndex || 0) - (b.zIndex || 0));
    autoFixCqAssembly(baseRig, rp.alphabet.empty);
    baseRig.layers.sort((a, b) => (a.zIndex || 0) - (b.zIndex || 0));
    if (parsed.enableAO !== false) applyCrossLayerAO(baseRig, rp.alphabet.empty);
    const rig = normalizeRig(
      autoFitRigStage(baseRig, { minW: 32, minH: 32, padX: 2, padTop: 2, padBottom: 2 }),
    );
    return {
      rig,
      schema: "MVU_CHAR_BLUEPRINT_V6_HYBRID",
      warnings,
      stats: { layerCount: rig.layers.length, stageW: rig.stageW, stageH: rig.stageH },
    };
  }

  throw new Error("未识别的反编译格式：需为 MVU_ISOLATED_REF_V1 或 MVU_CHAR_BLUEPRINT_V6_HYBRID");
}

/**
 * 纯函数 CQ 美学 Linter & 可选确定性自动修复器 (Zero-DOM):
 * 检测 1) 死黑 #000000 2) 孤立 1x1 噪点 3) headwear 遮挡眼区 4) 槽位尺寸红线/空层
 */

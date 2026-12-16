import { trimGrid as engineTrimGrid, resolveWorldTransforms } from "../cqPixelEngine.js";
import type { CqLayer, CqPaletteMap, CqRig, PartSlot, PixelGrid, SocketCoord } from "../types.js";

/* ==================== L2+ · 部件解剖、哈希、烘焙与拆分分析 ==================== */

export const VALID_PART_SLOTS: readonly PartSlot[] = Object.freeze([
  "head",
  "torso",
  "legs",
  "hand",
  "back",
]);

export const PART_SLOT_LABELS: Readonly<Record<PartSlot, string>> = Object.freeze({
  head: "头部/头饰",
  torso: "躯干/服饰",
  legs: "下肢/战靴",
  hand: "主手武器",
  back: "披风/背饰",
});

export interface BakedLayerResult {
  grid: string[][];
  offsetX: number;
  offsetY: number;
}

export interface ContiguousSpan {
  l: number;
  r: number;
  w: number;
}

export interface ChildAnchorResult {
  pivotX: number;
  pivotY: number;
  attachOffsetX: number;
  attachOffsetY: number;
}

export interface DefaultPartAnchors {
  sockets: Record<string, SocketCoord> | null;
  pivotX: number;
  pivotY: number;
  attachOffsetX: number;
  attachOffsetY: number;
  hasIntegratedLegs: boolean;
}

export interface RigAnatomyItem {
  slot: PartSlot;
  baked: string[][];
  origWorldX: number;
  origWorldY: number;
}

export interface RigAnatomyResult {
  neckX: number;
  neckY: number;
  waistX: number;
  waistY: number;
  backX: number;
  backY: number;
  handX: number;
  handY: number;
  hasLegsLayer: boolean;
}

export interface SplitLayerItem extends RigAnatomyItem {
  layer: CqLayer;
  hash: string;
  label: string;
  originGroup: string;
  origStageW: number;
  origStageH: number;
  origZIndex: number;
  sockets: Record<string, SocketCoord> | null;
  pivotX: number;
  pivotY: number;
  attachOffsetX: number;
  attachOffsetY: number;
  hasIntegratedLegs: boolean;
}

export interface SplitRigReport {
  splittable: boolean;
  code: "empty" | "all_duplicate" | "ok";
  reason: string;
  validCount: number;
  newLayers: SplitLayerItem[];
  duplicateLayers: SplitLayerItem[];
  isSingleLayer: boolean;
}

export function clamp01(v: number): number {
  return v < 0 ? 0 : Math.min(v, 1);
}

function readRowToken(row: string | readonly string[] | undefined | null, c: number): string {
  if (typeof row === "string") return c >= 0 && c < row.length ? row.charAt(c) : "";
  if (Array.isArray(row)) return c >= 0 && c < row.length ? String(row[c] ?? "") : "";
  return "";
}

function toStringMatrix(grid: PixelGrid): string[][] {
  const out: string[][] = [];
  for (let r = 0; r < grid.length; r++) {
    const row = grid[r];
    if (typeof row === "string") {
      out.push(row.split(""));
    } else if (Array.isArray(row)) {
      out.push(row.map((cell) => String(cell ?? ".")));
    }
  }
  return out;
}

export function countOpaquePixels(grid: PixelGrid | null | undefined): number {
  if (!Array.isArray(grid)) return 0;
  let cnt = 0;
  for (let r = 0; r < grid.length; r++) {
    const row = grid[r];
    if (!row) continue;
    for (let c = 0; c < row.length; c++) {
      const tok = readRowToken(row, c);
      if (tok && tok !== "." && tok !== " ") cnt++;
    }
  }
  return cnt;
}

export function computeGridHash(slot: string, bakedGrid: PixelGrid | null | undefined): string {
  let h = 2166136261 >>> 0;
  const feed = (str: string): void => {
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
  };
  feed(`${String(slot || "head")}|`);
  if (Array.isArray(bakedGrid)) {
    for (let r = 0; r < bakedGrid.length; r++) {
      const row = bakedGrid[r];
      feed(Array.isArray(row) ? row.join(",") : String(row || ""));
      feed(";");
    }
  }
  return `${String(slot || "head")}_${h.toString(36)}`;
}

export function inferSlotForLayer(
  layer: Pick<CqLayer, "id" | "name"> | null | undefined,
): PartSlot {
  const txt = `${String(layer?.id || "")} ${String(layer?.name || "")}`.toLowerCase();
  if (/back|cloak|wing|tail|cape|scarf|banner|披风|后摆|翼|背|旗|披巾/.test(txt)) return "back";
  if (/torso|body|outfit|躯干|服饰|礼服|甲|袍|衣/.test(txt)) return "torso";
  if (/leg|boot|thigh|下肢|腿|靴/.test(txt)) return "legs";
  if (
    /weapon|blade|sword|staff|gun|bow|axe|spear|gauntlet|arm|gear_|武器|主手|剑|刀|杖|弓|拳套/.test(
      txt,
    )
  )
    return "hand";
  return "head";
}

export function trimPartGrid(grid: PixelGrid | null | undefined): string[][] {
  if (!Array.isArray(grid) || !grid.length) return [];
  let minR = grid.length;
  let maxR = -1;
  let minC = Infinity;
  let maxC = -1;
  for (let r = 0; r < grid.length; r++) {
    const row = grid[r];
    if (!row) continue;
    for (let c = 0; c < row.length; c++) {
      const tok = readRowToken(row, c);
      if (tok && tok !== "." && tok !== " ") {
        if (r < minR) minR = r;
        if (r > maxR) maxR = r;
        if (c < minC) minC = c;
        if (c > maxC) maxC = c;
      }
    }
  }
  if (maxR < minR || maxC < minC) return [];
  const out: string[][] = [];
  for (let r = minR; r <= maxR; r++) {
    const row = grid[r];
    const arr = new Array<string>(maxC - minC + 1);
    for (let c = minC; c <= maxC; c++) {
      const tok = readRowToken(row, c);
      arr[c - minC] = tok && tok !== " " ? tok : ".";
    }
    out.push(arr);
  }
  return out;
}

export function bakeLayerToDirectHexWithOffset(
  layer: Pick<CqLayer, "grid" | "baseGrid">,
  sourcePalette?: CqPaletteMap | null,
): BakedLayerResult {
  const rawGrid: PixelGrid =
    Array.isArray(layer.baseGrid) && layer.baseGrid.length > 0 ? layer.baseGrid : layer.grid || [];
  const pal: CqPaletteMap = sourcePalette || {};
  const out: string[][] = [];
  for (let r = 0; r < rawGrid.length; r++) {
    const row = rawGrid[r];
    const len = row ? row.length : 0;
    const arr = new Array<string>(len);
    for (let c = 0; c < len; c++) {
      const tok = readRowToken(row, c);
      if (!tok || tok === ".") {
        arr[c] = ".";
        continue;
      }
      if (tok.startsWith("#")) {
        arr[c] = tok;
        continue;
      }
      const entry = pal[tok];
      const hex = typeof entry === "string" ? entry : entry?.hex ? entry.hex : null;
      arr[c] = hex || ".";
    }
    out.push(arr);
  }
  const tr = engineTrimGrid(out);
  return tr.empty
    ? { grid: [], offsetX: 0, offsetY: 0 }
    : { grid: toStringMatrix(tr.grid), offsetX: tr.offsetX, offsetY: tr.offsetY };
}

export function widestContiguousSpan(
  row: string | readonly string[] | null | undefined,
): ContiguousSpan {
  if (!row) return { l: -1, r: -1, w: 0 };
  let bestL = -1;
  let bestR = -1;
  let curL = -1;
  for (let c = 0; c < row.length; c++) {
    const tok = readRowToken(row, c);
    if (tok && tok !== "." && tok !== " ") {
      if (curL < 0) curL = c;
      if (c - curL > bestR - bestL) {
        bestL = curL;
        bestR = c;
      }
    } else {
      curL = -1;
    }
  }
  return { l: bestL, r: bestR, w: bestL >= 0 ? bestR - bestL + 1 : 0 };
}

export function encodeChildAnchor(
  anchorLocalX: number,
  anchorLocalY: number,
  gw: number,
  gh: number,
): ChildAnchorResult {
  const w = Math.max(1, gw);
  const h = Math.max(1, gh);
  const pivotX = clamp01(anchorLocalX / w);
  const pivotY = clamp01(anchorLocalY / h);
  return {
    pivotX: Number(pivotX.toFixed(4)),
    pivotY: Number(pivotY.toFixed(4)),
    attachOffsetX: Number((w * pivotX - anchorLocalX).toFixed(3)),
    attachOffsetY: Number((h * pivotY - anchorLocalY).toFixed(3)),
  };
}

export function buildDefaultPartAnchors(
  slot: PartSlot,
  grid: PixelGrid | null | undefined,
): DefaultPartAnchors {
  const gh = Math.max(1, Array.isArray(grid) ? grid.length : 1);
  const firstRow = Array.isArray(grid) ? grid[0] : undefined;
  const gw = Math.max(1, firstRow ? firstRow.length : 1);
  if (slot === "torso") {
    const topSpan = widestContiguousSpan(firstRow);
    const neckX = topSpan.w > 0 ? (topSpan.l + topSpan.r + 1) * 0.5 : gw * 0.5;
    return {
      sockets: {
        neck: { x: neckX, y: 0 },
        back: { x: neckX, y: gh * 0.42 },
        hand: { x: Math.min(gw - 1, Math.round(neckX + 4)), y: gh * 0.52 },
      },
      pivotX: 0.5,
      pivotY: 0.9,
      attachOffsetX: 0,
      attachOffsetY: 0,
      hasIntegratedLegs: gh >= 9,
    };
  }
  if (slot === "legs") {
    const topSpan = widestContiguousSpan(firstRow);
    const waistX = topSpan.w > 0 ? (topSpan.l + topSpan.r + 1) * 0.5 : gw * 0.5;
    return {
      sockets: { waist: { x: waistX, y: 0 } },
      pivotX: 0.5,
      pivotY: 0.9,
      attachOffsetX: 0,
      attachOffsetY: 0,
      hasIntegratedLegs: false,
    };
  }
  if (slot === "head") {
    const lastRow = Array.isArray(grid) ? grid[gh - 1] : undefined;
    const botSpan = widestContiguousSpan(lastRow);
    const cx = botSpan.w > 0 ? (botSpan.l + botSpan.r + 1) * 0.5 : gw * 0.5;
    return { sockets: null, ...encodeChildAnchor(cx, gh, gw, gh), hasIntegratedLegs: false };
  }
  if (slot === "hand") {
    return {
      sockets: null,
      pivotX: 0.16,
      pivotY: 0.8,
      attachOffsetX: 0,
      attachOffsetY: 0,
      hasIntegratedLegs: false,
    };
  }
  return {
    sockets: null,
    pivotX: 0.72,
    pivotY: 0.4,
    attachOffsetX: 0,
    attachOffsetY: 0,
    hasIntegratedLegs: false,
  };
}

export function analyzeRigAnatomy(validItems: readonly RigAnatomyItem[]): RigAnatomyResult {
  const torsoItem = validItems.find((x) => x.slot === "torso") ?? null;
  const headItem = validItems.find((x) => x.slot === "head") ?? null;
  const legsItem = validItems.find((x) => x.slot === "legs") ?? null;
  let torsoTopY = 0;
  let torsoBotY = 0;
  let torsoCoreL = 0;
  let torsoCoreR = 0;
  if (torsoItem) {
    const tg = torsoItem.baked;
    const th = tg.length;
    const tw = tg[0]?.length ?? 1;
    torsoTopY = torsoItem.origWorldY;
    torsoBotY = torsoItem.origWorldY + th - 1;
    let bestSpan: ContiguousSpan = { l: 0, r: tw - 1, w: 0 };
    for (let dr = 0; dr < Math.min(3, th); dr++) {
      const sp = widestContiguousSpan(tg[dr]);
      if (sp.w > bestSpan.w) bestSpan = sp;
    }
    torsoCoreL = torsoItem.origWorldX + (bestSpan.w > 0 ? bestSpan.l : 0);
    torsoCoreR = torsoItem.origWorldX + (bestSpan.w > 0 ? bestSpan.r : tw - 1);
  } else if (headItem) {
    torsoTopY = headItem.origWorldY + headItem.baked.length;
    torsoBotY = torsoTopY + 8;
    torsoCoreL = headItem.origWorldX;
    torsoCoreR = headItem.origWorldX + (headItem.baked[0]?.length ?? 1) - 1;
  }
  const neckX = Math.round((torsoCoreL + torsoCoreR + 1) * 0.5 * 2) / 2;
  const neckY = torsoTopY;
  const torsoH = Math.max(4, torsoBotY - torsoTopY + 1);
  const handX = Math.min(
    torsoCoreR,
    Math.round(neckX + Math.min(4.5, Math.max(3, (torsoCoreR - torsoCoreL) * 0.34))),
  );
  return {
    neckX,
    neckY,
    waistX: neckX,
    waistY: legsItem ? legsItem.origWorldY : torsoBotY,
    backX: neckX,
    backY: Number((torsoTopY + torsoH * 0.42).toFixed(2)),
    handX,
    handY: Number((torsoTopY + torsoH * 0.52).toFixed(2)),
    hasLegsLayer: Boolean(legsItem),
  };
}

export function inspectSplittableRig(
  rig: CqRig | null | undefined,
  namePrefix = "",
  isDuplicate?: (slot: PartSlot, hash: string) => boolean,
): SplitRigReport {
  if (!rig || !Array.isArray(rig.layers) || !rig.layers.length) {
    return {
      splittable: false,
      code: "empty",
      reason: "当前角色没有可拆分的图层。",
      validCount: 0,
      newLayers: [],
      duplicateLayers: [],
      isSingleLayer: false,
    };
  }
  const validLayers: SplitLayerItem[] = [];
  const newLayers: SplitLayerItem[] = [];
  const duplicateLayers: SplitLayerItem[] = [];
  const batchSeen = new Set<string>();
  const worldMap = resolveWorldTransforms(rig);
  const originGroup = String(rig.id || namePrefix || `rig_${Date.now().toString(36)}`);
  const origStageW = Number(rig.stageW) || 32;
  const origStageH = Number(rig.stageH) || 32;

  for (let li = 0; li < rig.layers.length; li++) {
    const L = rig.layers[li];
    if (!L?.grid?.length || String(L.name || "").startsWith("空锚点")) continue;
    const bakedInfo = bakeLayerToDirectHexWithOffset(L, rig.palette);
    if (countOpaquePixels(bakedInfo.grid) < 2) continue;
    const slot = inferSlotForLayer(L);
    const hash = computeGridHash(slot, bakedInfo.grid);
    const label =
      (namePrefix ? `${namePrefix.slice(0, 6)}·` : "") + (L.name || PART_SLOT_LABELS[slot]);
    const wm = worldMap.get(L.id);
    const origWorldX = Number(((wm ? wm.mat[4] : Number(L.x) || 0) + bakedInfo.offsetX).toFixed(3));
    const origWorldY = Number(((wm ? wm.mat[5] : Number(L.y) || 0) + bakedInfo.offsetY).toFixed(3));
    validLayers.push({
      layer: L,
      slot,
      hash,
      baked: bakedInfo.grid,
      label,
      originGroup,
      origWorldX,
      origWorldY,
      origStageW,
      origStageH,
      origZIndex: li,
      sockets: null,
      pivotX: 0.5,
      pivotY: 0.5,
      attachOffsetX: 0,
      attachOffsetY: 0,
      hasIntegratedLegs: false,
    });
  }

  if (validLayers.length > 0) {
    const anat = analyzeRigAnatomy(validLayers);
    for (const item of validLayers) {
      const gh = item.baked.length;
      const gw = item.baked[0]?.length ?? 1;
      const wx = item.origWorldX;
      const wy = item.origWorldY;
      if (item.slot === "torso") {
        item.sockets = {
          neck: {
            x: Number((anat.neckX - wx).toFixed(3)),
            y: Number((anat.neckY - wy).toFixed(3)),
          },
          back: {
            x: Number((anat.backX - wx).toFixed(3)),
            y: Number((anat.backY - wy).toFixed(3)),
          },
          hand: {
            x: Number((anat.handX - wx).toFixed(3)),
            y: Number((anat.handY - wy).toFixed(3)),
          },
        };
        item.hasIntegratedLegs = !anat.hasLegsLayer;
        const enc = anat.hasLegsLayer
          ? encodeChildAnchor(anat.waistX - wx, anat.waistY - wy, gw, gh)
          : {
              pivotX: clamp01((anat.neckX - wx) / gw),
              pivotY: 0.9,
              attachOffsetX: 0,
              attachOffsetY: 0,
            };
        item.pivotX = enc.pivotX;
        item.pivotY = enc.pivotY;
        item.attachOffsetX = enc.attachOffsetX;
        item.attachOffsetY = enc.attachOffsetY;
      } else if (item.slot === "legs") {
        item.sockets = {
          waist: {
            x: Number((anat.waistX - wx).toFixed(3)),
            y: Number((anat.waistY - wy).toFixed(3)),
          },
        };
        item.pivotX = clamp01((anat.waistX - wx) / gw);
        item.pivotY = 0.9;
        item.attachOffsetX = 0;
        item.attachOffsetY = 0;
        item.hasIntegratedLegs = false;
      } else if (item.slot === "head") {
        const enc = encodeChildAnchor(anat.neckX - wx, anat.neckY - wy, gw, gh);
        item.pivotX = enc.pivotX;
        item.pivotY = enc.pivotY;
        item.attachOffsetX = enc.attachOffsetX;
        item.attachOffsetY = enc.attachOffsetY;
        item.sockets = null;
        item.hasIntegratedLegs = false;
      } else if (item.slot === "back") {
        const ax = Math.min(gw, Math.max(gw * 0.72, anat.backX - wx));
        const ay = Math.min(gh * 0.75, Math.max(gh * 0.3, anat.backY - wy));
        const enc = encodeChildAnchor(ax, ay, gw, gh);
        item.pivotX = enc.pivotX;
        item.pivotY = enc.pivotY;
        item.attachOffsetX = Number((wx + ax - anat.backX + enc.attachOffsetX).toFixed(3));
        item.attachOffsetY = Number((wy + ay - anat.backY + enc.attachOffsetY).toFixed(3));
        item.sockets = null;
        item.hasIntegratedLegs = false;
      } else {
        const enc = encodeChildAnchor(anat.handX - wx, anat.handY - wy, gw, gh);
        item.pivotX = enc.pivotX;
        item.pivotY = enc.pivotY;
        item.attachOffsetX = enc.attachOffsetX;
        item.attachOffsetY = enc.attachOffsetY;
        item.sockets = null;
        item.hasIntegratedLegs = false;
      }
    }
  }

  for (const item of validLayers) {
    if (isDuplicate?.(item.slot, item.hash) || batchSeen.has(item.hash)) {
      duplicateLayers.push(item);
    } else {
      batchSeen.add(item.hash);
      newLayers.push(item);
    }
  }

  if (!validLayers.length) {
    return {
      splittable: false,
      code: "empty",
      reason: "当前角色不包含有效像素图层。",
      validCount: 0,
      newLayers: [],
      duplicateLayers: [],
      isSingleLayer: false,
    };
  }
  if (!newLayers.length) {
    return {
      splittable: false,
      code: "all_duplicate",
      reason: "该角色的图层已全部存在于骨骼部件库中。",
      validCount: validLayers.length,
      newLayers: [],
      duplicateLayers,
      isSingleLayer: validLayers.length === 1,
    };
  }
  return {
    splittable: true,
    code: "ok",
    reason: "",
    validCount: validLayers.length,
    newLayers,
    duplicateLayers,
    isSingleLayer: validLayers.length === 1,
  };
}

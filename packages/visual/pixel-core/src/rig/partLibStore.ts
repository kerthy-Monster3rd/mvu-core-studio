import { isRecord } from "../palettes.js";
import type {
  BlendMode,
  CqLayer,
  CqPaletteMap,
  CqRig,
  PartRecord,
  PartSlot,
  PartStorageAdapter,
  PixelGrid,
  SocketCoord,
} from "../types.js";
import {
  analyzeRigAnatomy,
  bakeLayerToDirectHexWithOffset,
  buildDefaultPartAnchors,
  type ChildAnchorResult,
  clamp01,
  computeGridHash,
  countOpaquePixels,
  type DefaultPartAnchors,
  encodeChildAnchor,
  inferSlotForLayer,
  inspectSplittableRig,
  PART_SLOT_LABELS,
  type RigAnatomyItem,
  type RigAnatomyResult,
  type SplitRigReport,
  trimPartGrid,
  VALID_PART_SLOTS,
} from "./partAnatomy.js";

/* ==================== L2+ · MVU_PART_LIB (v2.1.0-socket-contract · 纯净自定义部件协议) ==================== */

export const PART_LIB_VER = "2.1.0-socket-contract";
export const PART_STORAGE_KEY = "MVU_CUSTOM_PROC_PARTS_V2";
export const PART_DISABLE_BUILTIN_KEY = "MVU_CUSTOM_PROC_DISABLE_BUILTIN_V2";

export interface AddPartInput {
  id?: string;
  slot?: string;
  name?: string;
  layer?: Pick<CqLayer, "name" | "grid" | "baseGrid" | "blendMode" | "skipOutline"> | null;
  palette?: CqPaletteMap | null;
  grid?: PixelGrid | null;
  originGroup?: string;
  origWorldX?: number | null;
  origWorldY?: number | null;
  origStageW?: number | null;
  origStageH?: number | null;
  origZIndex?: number | null;
  sockets?: Record<string, SocketCoord> | null;
  pivotX?: number;
  pivotY?: number;
  attachOffsetX?: number;
  attachOffsetY?: number;
  hasIntegratedLegs?: boolean;
  allowDuplicate?: boolean;
}

export interface DuplicatePartResult {
  duplicate: true;
  existing: PartRecord;
}

export type AddPartResult = PartRecord | DuplicatePartResult | null;

export interface PartLib {
  readonly LIB_VER: string;
  readonly STORAGE_KEY: string;
  readonly DISABLE_BUILTIN_KEY: string;
  readonly VALID_SLOTS: readonly PartSlot[];
  readonly SLOT_LABELS: Readonly<Record<PartSlot, string>>;
  setStorage(adapter: PartStorageAdapter | null): void;
  isBuiltinDisabled(): boolean;
  setBuiltinDisabled(flag: boolean): boolean;
  countOpaquePixels(grid: PixelGrid | null | undefined): number;
  computeGridHash(slot: string, bakedGrid: PixelGrid | null | undefined): string;
  inferSlotForLayer(layer: Pick<CqLayer, "id" | "name"> | null | undefined): PartSlot;
  encodeChildAnchor(
    anchorLocalX: number,
    anchorLocalY: number,
    gw: number,
    gh: number,
  ): ChildAnchorResult;
  buildDefaultPartAnchors(slot: PartSlot, grid: PixelGrid | null | undefined): DefaultPartAnchors;
  analyzeRigAnatomy(validItems: readonly RigAnatomyItem[]): RigAnatomyResult;
  trimPartGrid(grid: PixelGrid | null | undefined): string[][];
  inspectSplittableRig(rig: CqRig | null | undefined, namePrefix?: string): SplitRigReport;
  addPart(input: AddPartInput): AddPartResult;
  importRigLayersAsParts(rig: CqRig | null | undefined, namePrefix?: string): PartRecord[];
  removePart(id: string): boolean;
  resetToDefault(): boolean;
  getPart(keyOrId: string): PartRecord | null;
  listParts(slot?: PartSlot | null): PartRecord[];
  hydrate(): number;
  destroy(): void;
}

function isPartSlot(v: unknown): v is PartSlot {
  return v === "head" || v === "torso" || v === "legs" || v === "hand" || v === "back";
}

function isBlendMode(v: unknown): v is BlendMode {
  return v === "normal" || v === "add" || v === "screen";
}

function parseSockets(raw: unknown): Record<string, SocketCoord> | null {
  if (!isRecord(raw)) return null;
  const out: Record<string, SocketCoord> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (isRecord(v) && typeof v.x === "number" && typeof v.y === "number") {
      out[k] = { x: v.x, y: v.y };
    }
  }
  return Object.keys(out).length > 0 ? out : null;
}

function parsePartRecord(raw: unknown): PartRecord | null {
  if (!isRecord(raw)) return null;
  if (typeof raw.id !== "string" || !raw.id || !Array.isArray(raw.grid)) return null;
  const grid: string[][] = [];
  for (const row of raw.grid) {
    if (Array.isArray(row)) {
      grid.push(row.map((c) => String(c ?? ".")));
    } else if (typeof row === "string") {
      grid.push(row.split(""));
    }
  }
  const slot: PartSlot = isPartSlot(raw.slot) ? raw.slot : "head";
  const defaults = buildDefaultPartAnchors(slot, grid);
  const blendMode: BlendMode = isBlendMode(raw.blendMode) ? raw.blendMode : "normal";
  return {
    schema: "MVU_RIG_PART_V2",
    id: raw.id,
    slot,
    name: typeof raw.name === "string" ? raw.name : `自定${PART_SLOT_LABELS[slot]}`,
    hash: typeof raw.hash === "string" ? raw.hash : computeGridHash(slot, grid),
    grid,
    originGroup: typeof raw.originGroup === "string" ? raw.originGroup : "",
    origWorldX:
      typeof raw.origWorldX === "number" && Number.isFinite(raw.origWorldX) ? raw.origWorldX : 0,
    origWorldY:
      typeof raw.origWorldY === "number" && Number.isFinite(raw.origWorldY) ? raw.origWorldY : 0,
    origStageW:
      typeof raw.origStageW === "number" && Number.isFinite(raw.origStageW) ? raw.origStageW : 32,
    origStageH:
      typeof raw.origStageH === "number" && Number.isFinite(raw.origStageH) ? raw.origStageH : 32,
    origZIndex:
      typeof raw.origZIndex === "number" && Number.isFinite(raw.origZIndex) ? raw.origZIndex : 0,
    sockets: parseSockets(raw.sockets) ?? defaults.sockets,
    pivotX:
      typeof raw.pivotX === "number" && Number.isFinite(raw.pivotX)
        ? clamp01(raw.pivotX)
        : defaults.pivotX,
    pivotY:
      typeof raw.pivotY === "number" && Number.isFinite(raw.pivotY)
        ? clamp01(raw.pivotY)
        : defaults.pivotY,
    attachOffsetX:
      typeof raw.attachOffsetX === "number" && Number.isFinite(raw.attachOffsetX)
        ? raw.attachOffsetX
        : defaults.attachOffsetX,
    attachOffsetY:
      typeof raw.attachOffsetY === "number" && Number.isFinite(raw.attachOffsetY)
        ? raw.attachOffsetY
        : defaults.attachOffsetY,
    hasIntegratedLegs:
      typeof raw.hasIntegratedLegs === "boolean"
        ? raw.hasIntegratedLegs
        : defaults.hasIntegratedLegs,
    blendMode,
    skipOutline: Boolean(raw.skipOutline),
    createdAt:
      typeof raw.createdAt === "number" && Number.isFinite(raw.createdAt)
        ? raw.createdAt
        : Date.now(),
  };
}

export function createPartLib(storage?: PartStorageAdapter): PartLib {
  const parts = new Map<string, PartRecord>();
  const memStore = new Map<string, string>();
  let disableBuiltin = false;
  let storageAdapter: PartStorageAdapter | null = storage ?? null;

  function setStorage(adapter: PartStorageAdapter | null): void {
    storageAdapter =
      adapter && typeof adapter.read === "function" && typeof adapter.write === "function"
        ? adapter
        : null;
  }

  function readStore(key: string): string | null {
    if (storageAdapter) {
      try {
        return storageAdapter.read(key);
      } catch {
        return null;
      }
    }
    return memStore.has(key) ? (memStore.get(key) ?? null) : null;
  }

  function writeStore(key: string, val: string): void {
    const str = String(val);
    memStore.set(key, str);
    if (storageAdapter) {
      try {
        storageAdapter.write(key, str);
      } catch {
        // Ignore storage quota/availability failures; in-memory mirror already updated.
      }
    }
  }

  function persist(): void {
    try {
      writeStore(PART_STORAGE_KEY, JSON.stringify(Array.from(parts.values())));
      writeStore(PART_DISABLE_BUILTIN_KEY, disableBuiltin ? "1" : "0");
    } catch {
      // Ignore serialization/persistence failures.
    }
  }

  function isBuiltinDisabled(): boolean {
    return disableBuiltin;
  }

  function setBuiltinDisabled(flag: boolean): boolean {
    disableBuiltin = Boolean(flag);
    persist();
    return disableBuiltin;
  }

  function findDuplicate(slot: PartSlot, hash: string): PartRecord | null {
    for (const p of parts.values()) {
      if (p.slot === slot && p.hash === hash) return p;
    }
    return null;
  }

  function addPart(input: AddPartInput): AddPartResult {
    const {
      id,
      slot,
      name,
      layer,
      palette,
      grid,
      originGroup,
      origWorldX,
      origWorldY,
      origStageW,
      origStageH,
      origZIndex,
      sockets,
      pivotX,
      pivotY,
      attachOffsetX,
      attachOffsetY,
      hasIntegratedLegs,
      allowDuplicate = false,
    } = input;
    const s: PartSlot = isPartSlot(slot) ? slot : "head";
    const bakedGrid = Array.isArray(grid)
      ? trimPartGrid(grid)
      : layer
        ? bakeLayerToDirectHexWithOffset(layer, palette).grid
        : [];
    if (!bakedGrid.length || countOpaquePixels(bakedGrid) < 2) return null;
    const hash = computeGridHash(s, bakedGrid);
    if (!allowDuplicate) {
      const dup = findDuplicate(s, hash);
      if (dup) return { duplicate: true, existing: dup };
    }
    const defaults = buildDefaultPartAnchors(s, bakedGrid);
    const pid = String(
      id || `cpart_${s}_${Date.now().toString(36)}_${Math.floor(Math.random() * 999)}`,
    ).replace(/^cpart:/, "");
    const numWorldX = Number(origWorldX);
    const numWorldY = Number(origWorldY);
    const numStageW = Number(origStageW);
    const numStageH = Number(origStageH);
    const numZIndex = Number(origZIndex);
    const rec: PartRecord = {
      schema: "MVU_RIG_PART_V2",
      id: pid,
      slot: s,
      name: String(name || layer?.name || `自定${PART_SLOT_LABELS[s]}`)
        .trim()
        .slice(0, 14),
      hash,
      grid: bakedGrid,
      originGroup: originGroup ? String(originGroup) : "",
      origWorldX:
        origWorldX !== null && origWorldX !== undefined && Number.isFinite(numWorldX)
          ? numWorldX
          : 0,
      origWorldY:
        origWorldY !== null && origWorldY !== undefined && Number.isFinite(numWorldY)
          ? numWorldY
          : 0,
      origStageW:
        origStageW !== null && origStageW !== undefined && Number.isFinite(numStageW)
          ? numStageW
          : 32,
      origStageH:
        origStageH !== null && origStageH !== undefined && Number.isFinite(numStageH)
          ? numStageH
          : 32,
      origZIndex:
        origZIndex !== null && origZIndex !== undefined && Number.isFinite(numZIndex)
          ? numZIndex
          : 0,
      sockets: sockets || defaults.sockets,
      pivotX:
        typeof pivotX === "number" && Number.isFinite(pivotX) ? clamp01(pivotX) : defaults.pivotX,
      pivotY:
        typeof pivotY === "number" && Number.isFinite(pivotY) ? clamp01(pivotY) : defaults.pivotY,
      attachOffsetX:
        typeof attachOffsetX === "number" && Number.isFinite(attachOffsetX)
          ? attachOffsetX
          : defaults.attachOffsetX,
      attachOffsetY:
        typeof attachOffsetY === "number" && Number.isFinite(attachOffsetY)
          ? attachOffsetY
          : defaults.attachOffsetY,
      hasIntegratedLegs:
        typeof hasIntegratedLegs === "boolean" ? hasIntegratedLegs : defaults.hasIntegratedLegs,
      blendMode: layer && isBlendMode(layer.blendMode) ? layer.blendMode : "normal",
      skipOutline: Boolean(layer?.skipOutline),
      createdAt: Date.now(),
    };
    parts.set(pid, rec);
    persist();
    return rec;
  }

  function inspectRig(rig: CqRig | null | undefined, namePrefix = ""): SplitRigReport {
    return inspectSplittableRig(rig, namePrefix, (s, h) => findDuplicate(s, h) !== null);
  }

  function importRigLayersAsParts(rig: CqRig | null | undefined, namePrefix = ""): PartRecord[] {
    const report = inspectRig(rig, namePrefix);
    if (!report.splittable) return [];
    const added: PartRecord[] = [];
    for (const item of report.newLayers) {
      const rec = addPart({
        slot: item.slot,
        name: item.label,
        layer: item.layer,
        grid: item.baked,
        originGroup: item.originGroup,
        origWorldX: item.origWorldX,
        origWorldY: item.origWorldY,
        origStageW: item.origStageW,
        origStageH: item.origStageH,
        origZIndex: item.origZIndex,
        sockets: item.sockets,
        pivotX: item.pivotX,
        pivotY: item.pivotY,
        attachOffsetX: item.attachOffsetX,
        attachOffsetY: item.attachOffsetY,
        hasIntegratedLegs: item.hasIntegratedLegs,
      });
      if (rec && !("duplicate" in rec)) added.push(rec);
    }
    return added;
  }

  function removePart(id: string): boolean {
    const ok = parts.delete(String(id || "").replace(/^cpart:/, ""));
    if (ok) persist();
    return ok;
  }

  function resetToDefault(): boolean {
    parts.clear();
    disableBuiltin = false;
    persist();
    return true;
  }

  function getPart(keyOrId: string): PartRecord | null {
    return parts.get(String(keyOrId || "").replace(/^cpart:/, "")) ?? null;
  }

  function listParts(slot: PartSlot | null = null): PartRecord[] {
    const all = Array.from(parts.values());
    return slot ? all.filter((p) => p.slot === slot) : all;
  }

  function hydrate(): number {
    try {
      disableBuiltin = readStore(PART_DISABLE_BUILTIN_KEY) === "1";
      const raw = readStore(PART_STORAGE_KEY) || "[]";
      const parsed: unknown = JSON.parse(raw);
      parts.clear();
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          const rec = parsePartRecord(item);
          if (rec) parts.set(rec.id, rec);
        }
      }
    } catch {
      // Ignore corrupt storage payload.
    }
    return parts.size;
  }

  function destroy(): void {
    // Pure in-memory/adapter implementation; no DOM listeners to detach.
  }

  hydrate();

  return {
    LIB_VER: PART_LIB_VER,
    STORAGE_KEY: PART_STORAGE_KEY,
    DISABLE_BUILTIN_KEY: PART_DISABLE_BUILTIN_KEY,
    VALID_SLOTS: VALID_PART_SLOTS,
    SLOT_LABELS: PART_SLOT_LABELS,
    setStorage,
    isBuiltinDisabled,
    setBuiltinDisabled,
    countOpaquePixels,
    computeGridHash,
    inferSlotForLayer,
    encodeChildAnchor,
    buildDefaultPartAnchors,
    analyzeRigAnatomy,
    trimPartGrid,
    inspectSplittableRig: inspectRig,
    addPart,
    importRigLayersAsParts,
    removePart,
    resetToDefault,
    getPart,
    listParts,
    hydrate,
    destroy,
  };
}

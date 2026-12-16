import { clamp, isRecord } from "../palettes.js";
import type {
  AffineMatrix,
  AutoAnimPreset,
  BlendMode,
  BoneRole,
  CqLayer,
  CqPaletteEntry,
  CqPaletteMap,
  CqRig,
  OutlineMode,
  PixelGrid,
  RigValidationResult,
  SocketCoord,
  SpringConfig,
  WorldTransformEntry,
} from "../types.js";
import {
  cloneGrid,
  finiteNum,
  getGridDims,
  hexToRGBA,
  isEmptyToken,
  normalizeSingleGrid,
  readGridCell,
  setMatrixCell,
  VALID_AUTO_ANIMS,
  VALID_BLEND_SET,
  VALID_BONE_ROLE_SET,
  VALID_OUTLINE_SET,
} from "./gridAndColor.js";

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

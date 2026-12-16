import { resolveWorldTransforms } from "../cqPixelEngine.js";
import type { CqLayer, CqRig } from "../types.js";
import { isMatrixGrid } from "./gridHelpers.js";
import type { SemanticSlotSpec, ShadeChannelDef } from "./types.js";
import {
  AO_STEP_DOWN,
  SHADE_CHANNELS,
  TOKEN_TO_RIM,
  TOKEN_TO_TOP_SOFT_RIM,
} from "./vocabTables.js";

export function applyDirectionalAutoShade(
  grid: string[],
  opts: { emptyChar?: string; mode?: boolean | "auto" | "force" } = {},
): string[] {
  if (!Array.isArray(grid) || !grid.length) return grid;
  const emp = opts.emptyChar || ".";
  const mode = opts.mode;
  if (mode === false) return grid;

  const gh = grid.length;
  const gw = grid[0] ? grid[0].length : 0;
  if (gw < 2 || gh < 2) return grid;

  const chanStats = new Map<
    string,
    { cfg: ShadeChannelDef; minR: number; maxR: number; spanR: number }
  >();
  for (const chCfg of SHADE_CHANNELS) {
    let midCnt = 0;
    let detailCnt = 0;
    let minR = gh;
    let maxR = -1;
    for (let r = 0; r < gh; r++) {
      const row = grid[r] ?? "";
      for (let c = 0; c < gw; c++) {
        const ch = row[c];
        if (ch === chCfg.mid) {
          midCnt++;
          if (r < minR) minR = r;
          if (r > maxR) maxR = r;
        } else if (ch === chCfg.hi || ch === chCfg.dark) {
          detailCnt++;
          if (r < minR) minR = r;
          if (r > maxR) maxR = r;
        }
      }
    }
    const shouldShade = (mode === "force" && midCnt >= 4) || (midCnt >= 4 && detailCnt <= 1);
    if (shouldShade) {
      chanStats.set(chCfg.mid, { cfg: chCfg, minR, maxR, spanR: Math.max(1, maxR - minR + 1) });
    }
  }
  if (!chanStats.size) return grid;

  const out = grid.map((r) => r.split(""));
  const get = (r: number, c: number): string =>
    r >= 0 && r < gh && c >= 0 && c < gw ? (grid[r]?.[c] ?? emp) : emp;

  for (let r = 0; r < gh; r++) {
    const outRow = out[r];
    if (!outRow) continue;
    for (let c = 0; c < gw; c++) {
      const ch = grid[r]?.[c] ?? emp;
      const st = chanStats.get(ch);
      if (!st) continue;
      const { cfg, minR, spanR } = st;
      const relY = (r - minR) / spanR;
      const isSame = (tok: string): boolean =>
        tok === cfg.mid || tok === cfg.hi || tok === cfg.dark;

      const upEmpty = !isSame(get(r - 1, c));
      const downEmpty = !isSame(get(r + 1, c));
      const leftEmpty = !isSame(get(r, c - 1));
      const rightSame = isSame(get(r, c + 1));
      const downSame = isSame(get(r + 1, c));

      // 1) 顶部迎光弧（CQ 招牌顶光：偏右上照亮，避开最左背光角）
      if (
        relY <= 0.42 &&
        downSame &&
        (upEmpty || (!isSame(get(r - 2, c)) && rightSame)) &&
        !(leftEmpty && !rightSame)
      ) {
        outRow[c] = cfg.hi;
      }
      // 2) 底部厚度阴影 & 左侧 3/4 背光转折面
      else if ((downEmpty && relY >= 0.45) || (leftEmpty && relY >= 0.3 && !upEmpty)) {
        outRow[c] = cfg.dark;
      }
    }
  }
  return out.map((r) => r.join(""));
}

/**
 * CQ 智能描边器（支持 rimStyle: 'cq_selout' | 'hard' | 'none'，100% 兼容旧 autoRim）
 * - cq_selout: 4 邻域材质感知柔边；顶部迎光亮沿自动降暗为柔和过渡色，绝不勒死金发/亮冠高光
 */
export function applySmartCqRim(
  grid: string[],
  slotKey: string,
  spec: Pick<SemanticSlotSpec, "rimStyle" | "autoRim"> | null | undefined,
  emptyChar = ".",
): { grid: string[]; padShift: number; style: string } {
  if (!Array.isArray(grid) || !grid.length) return { grid, padShift: 0, style: "none" };
  const rawStyle = spec?.rimStyle ? String(spec.rimStyle).trim().toLowerCase() : "";
  const legacyRim = spec?.autoRim;

  let style = rawStyle;
  if (!style) {
    if (legacyRim === true) style = "cq_selout";
    else if (typeof legacyRim === "string" && legacyRim.length === 1 && legacyRim !== emptyChar)
      style = "fixed:" + legacyRim;
    else return { grid, padShift: 0, style: "none" };
  }
  if (style === "none" || style === "off") return { grid, padShift: 0, style: "none" };

  const gh0 = grid.length;
  const gw0 = grid[0] ? grid[0].length : 0;
  const padH = gh0 + 2;
  const padW = gw0 + 2;
  const mat = Array.from({ length: padH }, () => new Array<string>(padW).fill(emptyChar));
  for (let r = 0; r < gh0; r++) {
    const srcRow = grid[r] ?? "";
    const dstRow = mat[r + 1];
    if (!dstRow) continue;
    for (let c = 0; c < gw0; c++) dstRow[c + 1] = srcRow[c] || emptyChar;
  }

  const fixedCh = style.startsWith("fixed:") ? style.slice(6) : style === "hard" ? "K" : null;
  const rimOps: Array<[number, number, string]> = [];
  const isLightAirySlot =
    slotKey === "hair_front" || slotKey === "hair_back" || slotKey === "headwear";

  for (let r = 0; r < padH; r++) {
    for (let c = 0; c < padW; c++) {
      if (mat[r]?.[c] !== emptyChar) continue;
      const down = (r + 1 < padH ? mat[r + 1]?.[c] : undefined) ?? emptyChar;
      const up = (r - 1 >= 0 ? mat[r - 1]?.[c] : undefined) ?? emptyChar;
      const left = (c - 1 >= 0 ? mat[r]?.[c - 1] : undefined) ?? emptyChar;
      const right = (c + 1 < padW ? mat[r]?.[c + 1] : undefined) ?? emptyChar;
      const nbrs = [down, up, left, right].filter((ch) => ch !== emptyChar);
      if (!nbrs.length) continue;

      if (fixedCh) {
        rimOps.push([r, c, fixedCh]);
        continue;
      }
      const refCh = down !== emptyChar ? down : up !== emptyChar ? up : (nbrs[0] ?? emptyChar);
      const isPureTopEdge =
        down !== emptyChar && up === emptyChar && left === emptyChar && right === emptyChar;
      const isPureBotEdge =
        up !== emptyChar && down === emptyChar && left === emptyChar && right === emptyChar;
      const relY = r / Math.max(1, padH - 1);

      const topSoft = TOKEN_TO_TOP_SOFT_RIM[refCh];
      if (isPureTopEdge && relY <= 0.3 && isLightAirySlot && topSoft) {
        rimOps.push([r, c, topSoft]);
      } else if (
        slotKey === "hair_front" &&
        isPureBotEdge &&
        relY >= 0.42 &&
        relY <= 0.85 &&
        (up === "h" || up === "H" || up === "d")
      ) {
        rimOps.push([r, c, "d"]);
      } else {
        rimOps.push([r, c, TOKEN_TO_RIM[refCh] || "K"]);
      }
    }
  }
  for (const [r, c, ch] of rimOps) {
    const row = mat[r];
    if (row) row[c] = ch;
  }
  return { grid: mat.map((row) => row.join("")), padShift: 1, style };
}

/**
 * v3.5 确定性零 Token 装配兜底器（单轮直出护航）：
 * 1) 非全盔 headwear 防悬空吸附（严格锁死不超过额线 hy0+2，绝不压眼）
 * 2) 露脸防秃鬓角兜底（脸颊两侧全空时自动补齐 3/4 柔和鬓角）
 */
export function autoFixCqAssembly(rig: CqRig, emptyChar = "."): string[] {
  if (!rig || !Array.isArray(rig.layers)) return [];
  const fixes: string[] = [];
  const wm = resolveWorldTransforms(rig);
  const byId = new Map<string, CqLayer>(
    rig.layers.filter((l) => l && l.visible !== false).map((l) => [l.id, l]),
  );
  const headL = byId.get("head_base");
  if (!headL) return fixes;
  const wHead = wm.get(headL.id);
  if (!wHead) return fixes;
  const hx0 = Math.round(wHead.mat[4]);
  const hy0 = Math.round(wHead.mat[5]);

  const hwL = byId.get("headwear");
  const hfL = byId.get("hair_front");
  if (hwL && !hwL.coverFace && Array.isArray(hwL.grid) && hwL.grid.length) {
    const wHw = wm.get(hwL.id);
    if (wHw) {
      const hwY0 = Math.round(wHw.mat[5]);
      let hwMaxY = -Infinity;
      for (let r = hwL.grid.length - 1; r >= 0; r--) {
        const row = hwL.grid[r];
        const rowText = Array.isArray(row) ? row.join("") : String(row || "");
        if (rowText.replaceAll(emptyChar, "").trim().length > 0) {
          hwMaxY = hwY0 + r;
          break;
        }
      }
      let crownTopY = hy0;
      if (hfL && Array.isArray(hfL.grid) && hfL.grid.length) {
        const wHf = wm.get(hfL.id);
        if (wHf) crownTopY = Math.min(crownTopY, Math.round(wHf.mat[5]));
      }
      const gap = crownTopY - hwMaxY;
      const maxSafeDrop = Math.max(0, hy0 + 2 - hwMaxY);
      const dropPx = Math.min(gap - 1, maxSafeDrop);
      if (Number.isFinite(gap) && gap > 1 && gap <= 6 && dropPx > 0) {
        hwL.y = (Number(hwL.y) || 0) + dropPx;
        fixes.push(`headwear 自动下拉 ${dropPx}px 贴合头顶`);
      }
    }
  }

  const hasMask = Boolean(byId.get("face_mask"));
  const hasFullHelm = Boolean(hwL?.coverFace);
  if (!hasMask && !hasFullHelm) {
    const wm2 = resolveWorldTransforms(rig);
    const countZone = (wxMin: number, wxMax: number, wyMin: number, wyMax: number): number => {
      let cnt = 0;
      for (const lid of ["hair_front", "hair_back", "headwear"]) {
        const L = byId.get(lid);
        if (!L || !Array.isArray(L.grid) || !L.grid.length) continue;
        const wt = wm2.get(L.id);
        if (!wt) continue;
        const lx0 = Math.round(wt.mat[4]);
        const ly0 = Math.round(wt.mat[5]);
        for (let r = 0; r < L.grid.length; r++) {
          const wy = ly0 + r;
          if (wy < wyMin || wy > wyMax) continue;
          const row = L.grid[r];
          if (!row) continue;
          for (let c = 0; c < row.length; c++) {
            const wx = lx0 + c;
            const ch = row[c];
            if (wx >= wxMin && wx <= wxMax && ch && ch !== emptyChar && ch !== " ") cnt++;
          }
        }
      }
      return cnt;
    };
    const leftPx = countZone(hx0 - 1, hx0, hy0 + 1, hy0 + 5);
    const rightPx = countZone(hx0 + 11, hx0 + 12, hy0 + 1, hy0 + 4);
    if (leftPx === 0 && rightPx === 0) {
      const sideburnPts: ReadonlyArray<readonly [number, number, string]> = [
        [31, 34, "h"],
        [32, 34, "h"],
        [31, 35, "h"],
        [32, 35, "d"],
        [31, 36, "d"],
        [32, 36, "d"],
        [31, 37, "d"],
        [32, 37, "u"],
        [31, 38, "u"],
        [43, 34, "h"],
        [44, 34, "h"],
        [43, 35, "h"],
        [44, 35, "d"],
        [43, 36, "d"],
        [44, 36, "u"],
        [43, 37, "u"],
      ];
      const canMergeIntoHf = Boolean(
        hfL &&
          hfL.attachSocket === "origin70" &&
          (Number(hfL.pivotX) || 0) === 0 &&
          (Number(hfL.pivotY) || 0) === 0,
      );
      if (!canMergeIntoHf || !hfL) {
        const g = Array.from({ length: 6 }, () => new Array<string>(14).fill(emptyChar));
        for (const [x70, y70, ch] of sideburnPts) {
          const r = y70 - 34;
          const c = x70 - 31;
          if (r >= 0 && r < 6 && c >= 0 && c < 14) {
            const gRow = g[r];
            if (gRow) gRow[c] = ch;
          }
        }
        rig.layers.push({
          id: hfL ? "hair_sideburns" : "hair_front",
          name: "头部前层·自动鬓角",
          boneRole: "hair",
          parentId: "head_base",
          attachSocket: "origin70",
          x: 31,
          y: 34,
          angle: 0,
          scaleX: 1,
          scaleY: 1,
          pivotX: 0,
          pivotY: 0,
          zIndex: 40,
          blendMode: "normal",
          skipOutline: false,
          rimStyle: "cq_selout",
          flipX: false,
          flipY: false,
          opacity: 1,
          visible: true,
          locked: false,
          grid: g.map((row) => row.join("")),
        });
      } else {
        const ox = Math.round(Number(hfL.x) || 0);
        const oy = Math.round(Number(hfL.y) || 0);
        const gw = hfL.grid[0]?.length || 0;
        const gh = hfL.grid.length;
        const minX = Math.min(ox, 31);
        const minY = Math.min(oy, 34);
        const maxX = Math.max(ox + gw - 1, 44);
        const maxY = Math.max(oy + gh - 1, 39);
        const mat = Array.from({ length: maxY - minY + 1 }, () =>
          new Array<string>(maxX - minX + 1).fill(emptyChar),
        );
        for (let r = 0; r < gh; r++) {
          const srcRow = hfL.grid[r];
          const dstRow = mat[oy - minY + r];
          if (!srcRow || !dstRow) continue;
          for (let c = 0; c < gw; c++) {
            const ch = srcRow[c];
            if (ch && ch !== emptyChar) dstRow[ox - minX + c] = ch;
          }
        }
        for (const [x70, y70, ch] of sideburnPts) {
          const rr = y70 - minY;
          const cc = x70 - minX;
          const rowRef = mat[rr];
          if (rowRef && rowRef[cc] === emptyChar) rowRef[cc] = ch;
        }
        hfL.x = minX;
        hfL.y = minY;
        hfL.grid = mat.map((row) => row.join(""));
      }
      fixes.push("露脸角色脸颊两侧无发丝，已自动补齐 3/4 鬓角包裹");
    }
  }
  return fixes;
}

/**
 * 跨层接触阴影（Cross-Layer AO · 100% 几何物理通用，零题材耦合）
 * 1) headwear 下缘 -> 投射 1px 暗影至 hair_front 与 head_base（严格避开眼区）
 * 2) head_base 下颌 -> 投射 1px 暗影至 torso 领口顶部
 */
export function applyCrossLayerAO(rig: CqRig, emptyChar = "."): number {
  if (!rig || !Array.isArray(rig.layers)) return 0;
  const wm = resolveWorldTransforms(rig);
  const byId = new Map<string, CqLayer>(
    rig.layers.filter((l) => l && l.visible !== false).map((l) => [l.id, l]),
  );

  const headL = byId.get("head_base");
  const wHead = headL ? wm.get(headL.id) : null;
  const hx0 = wHead ? Math.round(wHead.mat[4]) : 32;
  const hy0 = wHead ? Math.round(wHead.mat[5]) : 34;
  const isEyeWorld = (wx: number, wy: number): boolean =>
    wy >= hy0 + 2 &&
    wy <= hy0 + 4 &&
    ((wx >= hx0 + 1 && wx <= hx0 + 3) || (wx >= hx0 + 9 && wx <= hx0 + 10));

  let shadedCount = 0;
  const castDownwardShadow = (casterId: string, receiverIds: readonly string[]): void => {
    const caster = byId.get(casterId);
    if (!caster || !Array.isArray(caster.grid) || !caster.grid.length) return;
    const wCast = wm.get(caster.id);
    if (!wCast) return;
    const cx0 = Math.round(wCast.mat[4]);
    const cy0 = Math.round(wCast.mat[5]);

    const shadowPts: Array<[number, number]> = [];
    for (let r = 0; r < caster.grid.length; r++) {
      const row = caster.grid[r];
      if (!row) continue;
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (!ch || ch === emptyChar || ch === " ") continue;
        const belowRow = r + 1 < caster.grid.length ? caster.grid[r + 1] : undefined;
        const belowCell = belowRow ? belowRow[c] : undefined;
        const belowSame = Boolean(belowCell && belowCell !== emptyChar);
        if (!belowSame) shadowPts.push([cx0 + c, cy0 + r + 1]);
      }
    }
    if (!shadowPts.length) return;

    for (const rid of receiverIds) {
      const recv = byId.get(rid);
      if (!recv || !Array.isArray(recv.grid) || !recv.grid.length) continue;
      const wRecv = wm.get(recv.id);
      if (!wRecv) continue;
      const rx0 = Math.round(wRecv.mat[4]);
      const ry0 = Math.round(wRecv.mat[5]);
      const isMat = isMatrixGrid(recv.grid);
      const mat: string[][] = recv.grid.map((s) =>
        typeof s === "string" ? s.split("") : s.slice(),
      );
      let touched = false;
      for (const [wx, wy] of shadowPts) {
        if (rid === "head_base" && isEyeWorld(wx, wy)) continue;
        const rr = wy - ry0;
        const rc = wx - rx0;
        const targetRow = mat[rr];
        if (!targetRow || rc < 0 || rc >= targetRow.length) continue;
        const cur = targetRow[rc];
        const next = cur ? AO_STEP_DOWN[cur] : undefined;
        if (next && next !== cur) {
          targetRow[rc] = next;
          touched = true;
          shadedCount++;
        }
      }
      if (touched) {
        recv.grid = isMat ? mat : mat.map((row) => row.join(""));
      }
    }
  };

  if (!byId.get("headwear")?.coverFace) castDownwardShadow("headwear", ["hair_front", "head_base"]);
  castDownwardShadow("head_base", ["torso"]);
  return shadedCount;
}

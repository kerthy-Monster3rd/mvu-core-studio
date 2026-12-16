import {
  cloneData,
  deriveCQRamp,
  hexToRGBA,
  hslToRgb,
  resolveWorldTransforms,
  rgbaToHex,
  rgbToHsl,
  validateRig,
} from "../cqPixelEngine.js";
import { isRecord } from "../palettes.js";
import type { ChatPromptMessage, CqLayer, CqRig } from "../types.js";
import { isMatrixGrid, isStringGrid, parseIsolatedText, parseLlmJsonSafe } from "./gridHelpers.js";
import { inferSemanticSlot } from "./spatialAnalysis.js";
import type {
  AsciiViewportLayerStat,
  AsciiViewportResult,
  LintCqRigResult,
  SemanticRuleProfile,
  SemanticRuleProfileOverrides,
} from "./types.js";
import { createRuleProfile, formatIsolatedRefForPrompt } from "./vocabTables.js";

export function lintCqRig(
  rig: CqRig | null | undefined,
  opts: {
    autoFix?: boolean;
    ruleProfile?: SemanticRuleProfileOverrides | SemanticRuleProfile | null;
  } = {},
): LintCqRigResult {
  const o = opts && typeof opts === "object" ? opts : {};
  const autoFix = o.autoFix !== false;
  const rp = createRuleProfile(o.ruleProfile);
  const errors: string[] = [];
  const warnings: string[] = [];
  const fixes: string[] = [];
  if (!rig || !Array.isArray(rig.layers)) {
    return {
      ok: false,
      score: 0,
      errors: ["无效的 Rig 对象"],
      warnings,
      fixes,
      summary: "校验失败",
    };
  }

  const isNearPureBlack = (hex: unknown): boolean => {
    if (typeof hex !== "string" || !hex.startsWith("#")) return false;
    const [r, g, b] = hexToRGBA(hex);
    return r <= 12 && g <= 12 && b <= 12;
  };

  // 1) 死黑拦截（全局 palette + 单层 paletteOverride）
  if (rig.palette && typeof rig.palette === "object") {
    for (const [k, v] of Object.entries(rig.palette)) {
      const hx = typeof v === "string" ? v : v?.hex;
      if (isNearPureBlack(hx)) {
        if (autoFix) {
          if (typeof v === "string") {
            rig.palette[k] = { hex: "#332233" };
          } else if (v) {
            v.hex = "#332233";
          }
          fixes.push(`色板 [${k}] 死黑 ${String(hx)} 已自动替换为 CQ 暖深墨 #332233`);
        } else {
          warnings.push(`色板 [${k}] 使用了禁用的死黑 ${String(hx)}`);
        }
      }
    }
  }
  for (const L of rig.layers) {
    if (!L?.paletteOverride || typeof L.paletteOverride !== "object") continue;
    for (const [k, rawVal] of Object.entries(L.paletteOverride)) {
      const hx = typeof rawVal === "string" ? rawVal : rawVal?.hex;
      if (isNearPureBlack(hx)) {
        if (autoFix) {
          if (typeof rawVal === "string") {
            L.paletteOverride[k] = "#332233";
          } else if (rawVal) {
            rawVal.hex = "#332233";
          }
          fixes.push(`图层 ${L.id} 覆写色 [${k}] 死黑 ${String(hx)} 已替换为 CQ 暖深墨 #332233`);
        } else {
          warnings.push(`图层 ${L.id} 覆写色 [${k}] 使用了禁用的死黑 ${String(hx)}`);
        }
      }
    }
  }

  // 2) 逐层检查：空层、尺寸红线、孤立 1x1 噪点
  const protectNoiseSlots = new Set(["head_base", "head"]);
  for (const L of rig.layers) {
    if (!L || L.visible === false || !Array.isArray(L.grid) || !L.grid.length) {
      warnings.push(`图层 ${L ? L.id : "?"} 为空`);
      continue;
    }
    const slot = inferSemanticSlot(L);
    const slotCfg = rp.slots[slot];
    const gh = L.grid.length;
    const gw = L.grid[0] ? L.grid[0].length : 0;
    if (slotCfg && (gw > slotCfg.maxW + 6 || gh > slotCfg.maxH + 6)) {
      warnings.push(
        `槽位 ${slot} (${gw}×${gh}) 超出协议建议红线 (${slotCfg.maxW}×${slotCfg.maxH})`,
      );
    }

    // 8-邻域孤立 1x1 噪点检测（跳过裸脸与水泡类刻意浮空光点）
    const skipNoise =
      protectNoiseSlots.has(L.id) ||
      L.blendMode === "add" ||
      L.rimStyle === "none" ||
      /bubble|spark|halo|mote|star|banner|flag|wing|星|旗|光|焰/i.test(
        String(L.name || L.id || ""),
      );
    if (!skipNoise && gw >= 3 && gh >= 3) {
      const isOpaque = (r: number, c: number): boolean => {
        if (r < 0 || r >= gh || c < 0 || c >= gw) return false;
        const row = L.grid[r];
        const v = row ? row[c] : undefined;
        return Boolean(v && v !== "." && v !== " ");
      };
      let removed = 0;
      const dirs8: ReadonlyArray<readonly [number, number]> = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1],
      ];
      const toClear: Array<[number, number]> = [];
      for (let r = 0; r < gh; r++) {
        for (let c = 0; c < gw; c++) {
          if (!isOpaque(r, c)) continue;
          let nbrs = 0;
          for (const [dx, dy] of dirs8) {
            if (isOpaque(r + dy, c + dx)) {
              nbrs++;
              break;
            }
          }
          if (nbrs === 0) toClear.push([r, c]);
        }
      }
      if (toClear.length > 0 && toClear.length <= 6) {
        if (autoFix) {
          if (isMatrixGrid(L.grid)) {
            for (const [r, c] of toClear) {
              const row = L.grid[r];
              if (row) {
                row[c] = ".";
                removed++;
              }
            }
          } else if (isStringGrid(L.grid)) {
            for (const [r, c] of toClear) {
              const row = L.grid[r];
              if (row !== undefined) {
                L.grid[r] = row.slice(0, c) + "." + row.slice(c + 1);
                removed++;
              }
            }
          }
          fixes.push(`图层 ${L.id} 自动清理 ${removed} 个孤立 1×1 噪点`);
        } else {
          warnings.push(`图层 ${L.id} 存在 ${toClear.length} 个孤立 1×1 噪点`);
        }
      }
    }
  }

  // 3) headwear 遮挡眼区检测 + autoFix 自动上移避让（对照 head_base 的 CQ 3/4 左右眼像素）
  const headLayer = rig.layers.find((l) => l && l.id === "head_base" && l.visible !== false);
  const hwLayer = rig.layers.find((l) => l && l.id === "headwear" && l.visible !== false);
  if (
    headLayer &&
    hwLayer &&
    !hwLayer.coverFace &&
    Array.isArray(hwLayer.grid) &&
    hwLayer.grid.length
  ) {
    const countEyeOcclusion = (): number => {
      const wm = resolveWorldTransforms(rig);
      const wHead = wm.get(headLayer.id);
      const wHw = wm.get(hwLayer.id);
      if (!wHead || !wHw) return 0;
      const hx0 = Math.round(wHead.mat[4]);
      const hy0 = Math.round(wHead.mat[5]);
      const eyeWorldSet = new Set<string>();
      for (let r = 3; r <= 4; r++) {
        for (const c of [1, 2, 3, 9, 10]) eyeWorldSet.add(`${hx0 + c},${hy0 + r}`);
      }
      const hwx0 = Math.round(wHw.mat[4]);
      const hwy0 = Math.round(wHw.mat[5]);
      let occ = 0;
      for (let r = 0; r < hwLayer.grid.length; r++) {
        const row = hwLayer.grid[r];
        if (!row) continue;
        for (let c = 0; c < row.length; c++) {
          const ch = row[c];
          if (ch && ch !== "." && eyeWorldSet.has(`${hwx0 + c},${hwy0 + r}`)) occ++;
        }
      }
      return occ;
    };
    let occluded = countEyeOcclusion();
    if (occluded >= 2 && autoFix) {
      const origY = Number(hwLayer.y) || 0;
      let nudged = 0;
      for (let step = 1; step <= 4; step++) {
        hwLayer.y = origY - step;
        const nextOcc = countEyeOcclusion();
        if (nextOcc < occluded) {
          occluded = nextOcc;
          nudged = step;
          if (occluded < 2) break;
        } else {
          hwLayer.y = origY - nudged;
          break;
        }
      }
      if (nudged > 0) fixes.push(`headwear 遮挡眼区，已自动上移 ${nudged}px 避让`);
    }
    if (occluded >= 2) {
      warnings.push(`headwear 仍遮挡 ${occluded} 个眼部像素（建议削薄帽檐或调小高度）`);
    }
  }
  const hfLayer = rig.layers.find((l) => l && l.id === "hair_front" && l.visible !== false);
  if (headLayer && hfLayer && Array.isArray(hfLayer.grid) && hfLayer.grid.length) {
    const wmHf = resolveWorldTransforms(rig);
    const wHead = wmHf.get(headLayer.id);
    const wHf = wmHf.get(hfLayer.id);
    if (wHead && wHf) {
      const hx0 = Math.round(wHead.mat[4]);
      const hy0 = Math.round(wHead.mat[5]);
      const eyePts = new Set<string>();
      for (let r = 3; r <= 4; r++) {
        for (const c of [2, 3, 9]) eyePts.add(`${hx0 + c},${hy0 + r}`);
      }
      const hfx0 = Math.round(wHf.mat[4]);
      const hfy0 = Math.round(wHf.mat[5]);
      let hfOcc = 0;
      for (let r = 0; r < hfLayer.grid.length; r++) {
        const row = hfLayer.grid[r];
        if (!row) continue;
        for (let c = 0; c < row.length; c++) {
          const ch = row[c];
          if (ch && ch !== "." && eyePts.has(`${hfx0 + c},${hfy0 + r}`)) hfOcc++;
        }
      }
      if (hfOcc >= 2) warnings.push(`槽位 hair_front 刘海遮挡 ${hfOcc} 个眼瞳像素`);
    }
  }

  // 4) 主色对比度护栏：检查发色(h)与服饰主色(g)是否过于接近导致糊成一团
  if (rig.palette?.h && rig.palette.g) {
    const ph = rig.palette.h;
    const pg = rig.palette.g;
    const hh = typeof ph === "string" ? ph : ph.hex;
    const ghHex = typeof pg === "string" ? pg : pg.hex;
    if (hh && ghHex) {
      const [r1, g1, b1] = hexToRGBA(hh);
      const [r2, g2, b2] = hexToRGBA(ghHex);
      const dist = Math.sqrt(0.3 * (r1 - r2) ** 2 + 0.59 * (g1 - g2) ** 2 + 0.11 * (b1 - b2) ** 2);
      if (dist < 28) {
        if (autoFix) {
          const [, , lh] = rgbToHsl(r1, g1, b1);
          const [hg, sg, lg] = rgbToHsl(r2, g2, b2);
          const nextL =
            lh <= 0.45
              ? Math.min(0.82, Math.max(lg + 0.22, 0.56))
              : Math.max(0.18, Math.min(lg - 0.22, 0.34));
          const [nr, ng, nb] = hslToRgb(hg, Math.min(0.85, sg + 0.06), nextL);
          const nextHex = rgbaToHex(nr, ng, nb, 255);
          const ramp = deriveCQRamp(nextHex, { hueShiftHi: 10, hueShiftLo: 14 });
          const setPalHex = (k: string, hx: string): void => {
            const entry = rig.palette[k];
            if (!entry) return;
            if (typeof entry === "string") rig.palette[k] = { hex: hx };
            else entry.hex = hx;
          };
          setPalHex("G", ramp.hi);
          setPalHex("g", ramp.mid);
          setPalHex("c", ramp.dark);
          setPalHex("b", ramp.selout);
          fixes.push(`发色与服饰色距过近，已自动拉开服饰明度至 ${nextHex}`);
        } else {
          warnings.push(`发色(${hh})与服饰主色(${ghHex})对比度偏低，轮廓易黏连`);
        }
      }
    }
  }

  // 5) 拓扑与比例护栏
  const countLayerPx = (L: CqLayer | undefined): number => {
    if (!L || !Array.isArray(L.grid)) return 0;
    let c = 0;
    for (const row of L.grid) {
      if (!row) continue;
      for (let i = 0; i < row.length; i++) {
        const ch = row[i];
        if (ch && ch !== "." && ch !== " ") c++;
      }
    }
    return c;
  };
  const wmTopo = resolveWorldTransforms(rig);
  const layerBounds = (
    L: CqLayer,
    wm: ReturnType<typeof resolveWorldTransforms>,
  ): { minX: number; maxX: number; minY: number; maxY: number } | null => {
    const wt = wm.get(L.id);
    if (!wt || !Array.isArray(L.grid) || !L.grid.length) return null;
    const x0 = Math.round(wt.mat[4]);
    const y0 = Math.round(wt.mat[5]);
    return {
      minX: x0,
      maxX: x0 + (L.grid[0]?.length || 0) - 1,
      minY: y0,
      maxY: y0 + L.grid.length - 1,
    };
  };
  const lHead = rig.layers.find((l) => l && l.id === "head_base" && l.visible !== false);
  const lHairF = rig.layers.find((l) => l && l.id === "hair_front" && l.visible !== false);
  const lHairB = rig.layers.find((l) => l && l.id === "hair_back" && l.visible !== false);
  const lTorso = rig.layers.find((l) => l && l.id === "torso" && l.visible !== false);
  const lHw = rig.layers.find((l) => l && l.id === "headwear" && l.visible !== false);
  if (lHead) {
    const hb = layerBounds(lHead, wmTopo);
    if (countLayerPx(lHead) < 20) warnings.push("槽位 head_base 有效像素过少，裸脸不完整");
    if (lHairF) {
      const hfb = layerBounds(lHairF, wmTopo);
      if (countLayerPx(lHairF) < 16) warnings.push("槽位 hair_front 像素过少，疑似贴头皮或串槽");
      if (hb && hfb && (hfb.maxY < hb.minY - 1 || hfb.minY > hb.maxY))
        warnings.push("槽位 hair_front 与 head_base 脱节悬空");
    }
    if (lHairB && countLayerPx(lHairB) > 0 && countLayerPx(lHairB) < 10) {
      warnings.push("槽位 hair_back 仅剩微小残片，疑似被其他槽位吞并");
    }
    if (lHw && hb) {
      const hwb = layerBounds(lHw, wmTopo);
      const topAnchor = lHairF
        ? Math.min(hb.minY, layerBounds(lHairF, wmTopo)?.minY ?? hb.minY)
        : hb.minY;
      if (hwb && hwb.maxY < topAnchor - 3) warnings.push("槽位 headwear 悬空脱离头顶");
    }
    if (lTorso && hb) {
      const tb = layerBounds(lTorso, wmTopo);
      if (tb && Math.abs(tb.minY - (hb.maxY + 1)) > 3)
        warnings.push("槽位 torso 与 head_base 颈部衔接错位");
    }
  }

  // 6) v2.4 跨层遮挡可见率与中轴平衡校验（闭合构图盲区）
  {
    const visLayers = rig.layers
      .map((L, idx) => ({ L, z: typeof L.zIndex === "number" ? L.zIndex : idx * 10 }))
      .filter((x) => x.L && x.L.visible !== false && Array.isArray(x.L.grid) && x.L.grid.length);
    const getOpaqueWorldSet = (L: CqLayer): Set<string> => {
      const wt = wmTopo.get(L.id);
      const set = new Set<string>();
      if (!wt) return set;
      const x0 = Math.round(wt.mat[4]);
      const y0 = Math.round(wt.mat[5]);
      for (let r = 0; r < L.grid.length; r++) {
        const row = L.grid[r];
        if (!row) continue;
        for (let c = 0; c < row.length; c++) {
          const ch = row[c];
          if (ch && ch !== "." && ch !== " ") set.add(`${x0 + c},${y0 + r}`);
        }
      }
      return set;
    };
    const worldSets = new Map<string, Set<string>>(
      visLayers.map((x) => [x.L.id, getOpaqueWorldSet(x.L)]),
    );
    const checkVisibility = (slotId: string, minRatio: number): void => {
      const entry = visLayers.find((x) => x.L.id === slotId);
      if (!entry) return;
      const mySet = worldSets.get(slotId);
      if (!mySet || mySet.size < 16) return;
      let visibleCnt = 0;
      for (const key of mySet) {
        let covered = false;
        for (const other of visLayers) {
          const otherSet = worldSets.get(other.L.id);
          if (other.z > entry.z && otherSet && otherSet.has(key)) {
            covered = true;
            break;
          }
        }
        if (!covered) visibleCnt++;
      }
      const ratio = visibleCnt / mySet.size;
      if (ratio < minRatio) {
        warnings.push(
          `槽位 ${slotId} 被上层遮挡过多（可见率 ${Math.round(ratio * 100)}%），建议调整位置或拆分至 companion 槽`,
        );
      }
    };
    checkVisibility("acc_back", 0.35);

    const compSet = worldSets.get("companion");
    if (compSet && compSet.size >= 8) {
      const headSet = worldSets.get("head_base") || new Set<string>();
      const hwSet = worldSets.get("headwear") || new Set<string>();
      let ov = 0;
      for (const k of compSet) if (headSet.has(k) || hwSet.has(k)) ov++;
      if (ov / compSet.size > 0.35) {
        warnings.push(
          `槽位 companion 与头部/头饰重叠过多（重叠率 ${Math.round((ov / compSet.size) * 100)}%），建议向侧边挪开`,
        );
      }
    }

    if (lHead && lHw) {
      const hb = layerBounds(lHead, wmTopo);
      const hwb = layerBounds(lHw, wmTopo);
      if (hb && hwb) {
        const headCx = (hb.minX + hb.maxX) * 0.5;
        const hwCx = (hwb.minX + hwb.maxX) * 0.5;
        if (Math.abs(hwCx - headCx) > 7) {
          warnings.push(
            `槽位 headwear 质心偏离角色中轴 ${Math.round(Math.abs(hwCx - headCx))}px，建议微调 dx 贴合 3/4 头顶重心`,
          );
        }
      }
    }
  }

  const failedSlots: string[] = [];
  for (const w of warnings) {
    const sm =
      w.match(/槽位\s+([a-z_]+)/) ||
      w.match(
        /^(headwear|face_mask|hair_front|hair_back|torso|acc_back|prop_front|companion|accessory)/,
      );
    if (sm?.[1] && !failedSlots.includes(sm[1])) failedSlots.push(sm[1]);
    if (w.includes("对比度偏低") && !failedSlots.includes("colors")) failedSlots.push("colors");
  }
  const vRes = validateRig(rig);
  if (!vRes.ok) errors.push(...vRes.errors);
  if (vRes.warnings.length) warnings.push(...vRes.warnings);

  const score = Math.max(0, 100 - errors.length * 40 - warnings.length * 10);
  const summary = errors.length
    ? `错误 ${errors.length} · 告警 ${warnings.length}`
    : warnings.length
      ? `评分 ${score} · 告警 ${warnings.length} · 自动修复 ${fixes.length}`
      : `评分 ${score} · 美学校验通过${fixes.length ? " (自动修复 " + fixes.length + ")" : ""}`;
  return { ok: errors.length === 0, score, errors, warnings, fixes, failedSlots, summary };
}

/**
 * 构造语义反编译与创作 Prompt（默认 mode='full_slot' 全槽隔离自绘，仅冻结 12x8 裸脸坐标锚点）
 */
export function buildHybridDecompilePrompt(
  userPrompt: string,
  opts: {
    ruleProfile?: SemanticRuleProfileOverrides | SemanticRuleProfile | null;
    aestheticRuleText?: string;
    isolatedRefText?: string;
    extraPrompt?: string;
  } = {},
): ChatPromptMessage[] {
  const o = opts && typeof opts === "object" ? opts : {};
  const rp = createRuleProfile(o.ruleProfile);
  const aestheticBlock =
    String(o.aestheticRuleText || "").trim() ||
    rp.aesthetics.map((a, i) => `${i + 1}. ${a}`).join("\n");
  const refText = String(o.isolatedRefText || "").trim();
  const extraBlock = String(o.extraPrompt || "").trim();

  const sys = [
    "你是《克鲁塞德战记》(Crusaders Quest) 资深主美级像素画师，在「统一 32×32 矢量转像素单轮直出引擎 v3.5」上工作（无任何预设模板，所有造型均由你一次原创完成）。",
    '【全局统一坐标系 coordSpace: "unified32"（0..31 × 0..31，3/4 朝右视角）】',
    "- 所有槽位共享同一张 32×32 画布，直接按像素坐标绘图，绝不脱节、绝不歪帽：",
    "  · 裸脸底模 head_base（已冻结自动渲染）：x=10..21, y=14..21（中心 x=15.5）",
    "  · 眼睛位置：左眼 x=11..13, y=16..18；右眼 x=19..20, y=16..18（非全盔自动保护）",
    "  · 发顶与帽饰空间：x=5..26, y=1..15（帽檐底边紧贴 y=14..15，帽冠向左后略鼓出 3/4 立体感）",
    "  · 脸颊鬓角区：左侧 x=8..10, y=14..20；右侧 x=21..23, y=14..19（露脸角色必须在 hair_front 画出刘海与左右鬓角）",
    "  · 颈肩与躯干双足：x=9..23, y=22..31（领口中心 x=16, y=22；双靴底 y=30..31）",
    "  · 背饰/武器/伴生区：后景 acc_back 可用 x=1..30, y=2..30；手持 prop_front 用 x=18..31 或 x=0..12, y=14..30",
    "【Mini-SVG 矢量原语（全部槽位优先使用 primitives[]）】",
    '- {"op":"poly","pts":[[x,y],...],"color":"g"} 实心多边形（帽冠/头盔/斗篷/裙摆/刀刃）',
    '- {"op":"rotEllipse","cx":15,"cy":10,"rx":8,"ry":4,"angle":-14,"color":"g"} 倾角椭圆（3/4 帽顶/护肩/护目镜）',
    '- {"op":"curve","x0":...,"y0":...,"cx":...,"cy":...,"x1":...,"y1":...,"width":2,"color":"h"} 二次贝塞尔曲线（飘发/羽饰/长角/战旗）',
    '- {"op":"line","x0":...,"y0":...,"x1":...,"y1":...,"width":1..3,"color":"M"} 直线/粗斜杆；以及 rect / ellipse / diamond / arc / pixel',
    '- 布尔镂空（CSG 减法）：任意原语填 "color":"."（或 "op":"cut"）直接挖出头盔眼缝、刘海缺口或中空环',
    "【语义单字母材质表（高光/主色/暗部/柔边）】",
    '- 透明="." | 高光="W" | 象牙白="I" | 深墨/靴="K"',
    "- 发色: H/h/d/u | 主衣帽: G/g/c/b | 金边/滚边: T/t/r/x | 金属/白布: S/M/D/O | 强调/光效: A/a/v/z",
    '- 填主色 h/g/t/M/a 时，引擎自动补 4 阶顶光（"autoShade":"auto"）；若你手动点绘了高光 H/G/T/S/A 或暗部 d/c/r/D/v，引擎 100% 保留不覆盖！',
    '- 描边 rimStyle："cq_selout"（发/衣推荐，顶光通透）| "hard"（金属盔甲/武器）| "none"（白旗/羽翼/光效无暗框）',
    '- 全覆头盔请给 headwear 加 "coverFace": true（自动允许覆盖 y=14..21 并用 color:"." 挖护目镜缝）；下半脸面罩/呼吸阀请用 face_mask 槽（建议 y=19..22，避免硬描边上扩压到眼瞳 y=16..18）。',
    "【美学硬约束】",
    aestheticBlock.slice(0, 800),
    "",
    "严禁输出解释或 Markdown 围栏，严格只输出唯一一个合法 JSON 对象：",
    "{",
    '  "schema": "MVU_UNIVERSAL_1D_V3",',
    '  "coordSpace": "unified32",',
    '  "name": "短名(2-6字)",',
    '  "colors": { "hair": "#RRGGBB", "eye": "#RRGGBB", "skin": "#f8d8ba", "blush": "auto|none", "garb": "#RRGGBB", "trim": "#RRGGBB", "accent": "#RRGGBB", "metal": "#RRGGBB" },',
    '  "slots": { "headBase": "female|universal|male", "face": "smile|determined|cold|glow|scarred|visor_scan", "pose": "stand|float|downed" },',
    '  "customParts": {',
    '    "torso": { "_plan": "3/4身躯与领口滚边", "autoShade": "auto", "rimStyle": "cq_selout", "primitives": [ {"op":"poly","pts":[[11,22],[21,22],[22,29],[10,29]],"color":"g"}, {"op":"rect","x":14,"y":22,"w":4,"h":2,"color":"I"}, {"op":"line","x0":16,"y0":24,"x1":16,"y1":28,"width":2,"color":"t"}, {"op":"rect","x":12,"y":30,"w":2,"h":2,"color":"K"}, {"op":"rect","x":18,"y":30,"w":2,"h":2,"color":"K"} ] },',
    '    "hair_back": { "_plan": "可选：后发垂落体积", "autoShade": "auto", "rimStyle": "cq_selout", "primitives": [] },',
    '    "hair_front": { "_plan": "露脸必画：3/4发冠+刘海与左右护颊鬓角", "autoShade": "auto", "rimStyle": "cq_selout", "primitives": [ {"op":"rotEllipse","cx":15,"cy":13,"rx":7,"ry":4,"angle":-8,"color":"h"}, {"op":"poly","pts":[[8,13],[11,13],[10,20],[8,19]],"color":"h"}, {"op":"poly","pts":[[20,13],[23,14],[22,19],[21,18]],"color":"h"}, {"op":"rect","x":11,"y":15,"w":10,"h":4,"color":"."}, {"op":"line","x0":12,"y0":11,"x1":18,"y1":11,"width":1,"color":"H"} ] },',
    '    "face_mask": { "_plan": "可选：下半脸面罩/呼吸阀(y=19..22护眼)或全眼护目镜", "autoShade": "auto", "rimStyle": "cq_selout", "primitives": [] },',
    '    "headwear": { "_plan": "可选：斜顶帽/皇冠/全覆骑士盔(全盔设coverFace:true)", "coverFace": false, "autoShade": "auto", "rimStyle": "cq_selout", "primitives": [] },',
    '    "acc_back": { "_plan": "可选：披风/斜背大剑/羽翼/战旗", "autoShade": "auto", "rimStyle": "none", "primitives": [] },',
    '    "prop_front": { "_plan": "可选：前景手持武器/法器", "autoShade": "auto", "rimStyle": "hard", "primitives": [] },',
    '    "companion": { "_plan": "可选：侧向独立悬浮物/小兽", "colors": { "accent": "#独立色" }, "rimStyle": "cq_selout", "primitives": [] }',
    "  }",
    "}",
  ].join("\n");

  const userParts: string[] = [];
  if (refText) {
    userParts.push(
      "【参考图风格与配色线索（仅参考比例层次与色阶密度）】\n" +
        formatIsolatedRefForPrompt(refText).slice(0, 4200),
    );
  }
  userParts.push(
    "【本次角色创作需求】\n" +
      (String(userPrompt || "").trim() ||
        "创作一位具有鲜明发型、服饰层次与辨识度配饰的二头身像素角色。"),
  );
  if (extraBlock) userParts.push("【额外画风/配色补充】\n" + extraBlock);
  userParts.push("请在 unified32 坐标系内一次性输出完整的单个合法 MVU_UNIVERSAL_1D_V3 JSON 对象。");

  return [
    { role: "system", content: sys },
    { role: "user", content: userParts.join("\n\n") },
  ];
}

export function humanizeLintIssue(rawMsg: string): string {
  const s = String(rawMsg || "");
  if (s.includes("遮挡") && (s.includes("眼") || s.includes("瞳")))
    return "头饰或前发底部略偏低，请将底部减薄 1~2 行或将 dy 调小（上移），让眼睛完全清晰露出";
  if (s.includes("质心偏离"))
    return '头饰整体偏移过远，请改用 "anchor": "head_upper" 或 "head_top" 且将 dx 保持在 -3..+3 内（可保留 3/4 非对称斜顶张力，不必强行左右对称）';
  if (s.includes("悬空脱离头顶"))
    return '头饰位置偏高显得悬空，请使用 "anchor": "head_top"（dy=0）让底边自然贴合发顶';
  if (s.includes("颈部衔接错位"))
    return '躯干位置偏离颈部，请改用 "anchor": "neck_top"（dy=0）自动贴合下巴';
  if (s.includes("脱节悬空"))
    return '前发位置偏离头部，请改用 "anchor": "hair_crown"（dy=0）自然覆于额头与脸颊';
  if (s.includes("对比度偏低"))
    return "发色与服饰主色明度/色相过于接近，请拉大两者明度或冷暖色相差";
  if (s.includes("超出协议建议红线")) return "该部件整体尺寸偏大，请适当缩减总行数或每行宽度";
  if (s.includes("被上层遮挡过多"))
    return '背饰主体被身体或头发遮住太多，请向外扩展轮廓，或把侧边小物件独立拆分到 companion 槽（anchor:"side_left"）';
  if (s.includes("与头部/头饰重叠过多"))
    return '伴生体与头部重叠过多，请使用 "anchor": "side_left" 并适当向左微调 dx';
  if (s.includes("像素过少")) return "该部件像素过于单薄，请补充发量或装饰轮廓厚度";
  return s;
}

/**
 * 按槽局部回炉修复 Prompt：定性化翻译校验报告，绝不向模型丢裸像素差，仅重绘未通过的 1~2 个槽位
 */
export function buildSlotRepairPrompt(
  failedSlots: readonly string[] | null | undefined,
  lintReport: Pick<LintCqRigResult, "errors" | "warnings"> | null | undefined,
  prevJsonText: string,
): ChatPromptMessage[] {
  const slots = Array.isArray(failedSlots) && failedSlots.length ? failedSlots : ["headwear"];
  const rawIssues: string[] = [...(lintReport?.errors || []), ...(lintReport?.warnings || [])];
  const issues =
    Array.from(new Set(rawIssues.map(humanizeLintIssue))).join("；") || "局部比例或配色未达标";
  return [
    {
      role: "system",
      content: [
        "你是《克鲁塞德战记》(Crusaders Quest) 资深像素精修主美，不容许作品残留任何僵硬、粗糙或穿帮。只需重写需要精修的槽位，绝不改动其他已通过的槽位。",
        '请调动像素画 Cluster 色块、SVG 2D 构图与 CQ 柔边直觉，仅输出一个合法 JSON 补丁：{ "colors": { 可选 }, "customParts": { "<槽位>": { "_plan": "3/4精修思路 | 材质与高光 | rimStyle", "anchor": "head_upper|head_top|head_brow|head_full|face_mask|hair_crown|hair_nape|neck_top|back_center|back_diag|hand_left|hand_right|side_left|side_right", "coverFace": false, "dx": 0, "dy": 0, "autoShade": true, "rimStyle": "cq_selout|hard|none", "primitives": [可选poly/rotEllipse/curve/line/rect/cut], "yRows": ["..."] } } }。',
        "行宽对齐、眼区保护(eyeSafe)与跨层阴影(AO)由引擎自动兜底；严禁拒答或输出任何解释文字。",
      ].join("\n"),
    },
    {
      role: "user",
      content: `【需要微调的槽位】${slots.join(", ")}\n【视觉调整建议】${issues}\n【上一版 JSON】\n${String(prevJsonText || "").slice(0, 2800)}\n请仅输出需要替换的 colors / customParts 补丁 JSON。`,
    },
  ];
}

export function mergeSlotRepair(
  prevJsonText: string | Record<string, unknown>,
  repairRawText: string | Record<string, unknown>,
): string {
  const base: Record<string, unknown> =
    typeof prevJsonText === "string" ? parseLlmJsonSafe(prevJsonText) : cloneData(prevJsonText);
  const patch: Record<string, unknown> =
    typeof repairRawText === "string" ? parseLlmJsonSafe(repairRawText) : cloneData(repairRawText);
  if (isRecord(patch.colors)) {
    base.colors = Object.assign({}, isRecord(base.colors) ? base.colors : {}, patch.colors);
  }
  if (isRecord(patch.customParts)) {
    base.customParts = Object.assign(
      {},
      isRecord(base.customParts) ? base.customParts : {},
      patch.customParts,
    );
  }
  return JSON.stringify(base);
}

/**
 * 纯文本 2D 总装字符透视图渲染器（Zero-DOM · 供无图片接口的多模态模型“亲眼”审视总装成果）
 */
export function renderRigToAsciiViewport(
  rig: CqRig | null | undefined,
  _opts: Record<string, unknown> = {},
): AsciiViewportResult {
  if (!rig || !Array.isArray(rig.layers)) return { text: "", width: 0, height: 0, layerStats: [] };
  const wm = resolveWorldTransforms(rig);
  const ordered = rig.layers
    .map((L, idx) => ({ L, z: typeof L?.zIndex === "number" ? L.zIndex : idx * 10, idx }))
    .filter((x) => x.L && x.L.visible !== false && Array.isArray(x.L.grid) && x.L.grid.length)
    .sort((a, b) => (a.z !== b.z ? a.z - b.z : a.idx - b.idx));

  const cellMap = new Map<string, string>();
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  const layerStats: AsciiViewportLayerStat[] = [];

  for (const { L } of ordered) {
    const wt = wm.get(L.id);
    const x0 = Math.round(wt ? wt.mat[4] : Number(L.x) || 0);
    const y0 = Math.round(wt ? wt.mat[5] : Number(L.y) || 0);
    let lMinX = Infinity;
    let lMaxX = -Infinity;
    let lMinY = Infinity;
    let lMaxY = -Infinity;
    let pxCnt = 0;
    for (let r = 0; r < L.grid.length; r++) {
      const row = L.grid[r];
      if (!row) continue;
      for (let c = 0; c < row.length; c++) {
        const tok = row[c];
        if (!tok || tok === "." || tok === " ") continue;
        const wx = x0 + c;
        const wy = y0 + r;
        const ch = typeof tok === "string" && tok.length === 1 ? tok : "#";
        cellMap.set(`${wx},${wy}`, ch);
        pxCnt++;
        if (wx < minX) minX = wx;
        if (wx > maxX) maxX = wx;
        if (wy < minY) minY = wy;
        if (wy > maxY) maxY = wy;
        if (wx < lMinX) lMinX = wx;
        if (wx > lMaxX) lMaxX = wx;
        if (wy < lMinY) lMinY = wy;
        if (wy > lMaxY) lMaxY = wy;
      }
    }
    if (pxCnt > 0) {
      layerStats.push({
        id: L.id,
        minX: lMinX,
        maxX: lMaxX,
        minY: lMinY,
        maxY: lMaxY,
        cx: Math.round((lMinX + lMaxX) * 0.5),
        pxCnt,
      });
    }
  }

  if (!Number.isFinite(minX) || !Number.isFinite(minY))
    return { text: "(空画布)", width: 0, height: 0, layerStats };

  const xLo = minX - 1;
  const xHi = maxX + 1;
  const yLo = minY - 1;
  const yHi = maxY + 1;
  const vw = xHi - xLo + 1;
  const vh = yHi - yLo + 1;

  let ruler = "    ";
  for (let c = 0; c < vw; c++) {
    if (c % 5 === 0) {
      const lbl = String(c);
      ruler += lbl;
      c += lbl.length - 1;
    } else {
      ruler += " ";
    }
  }
  const lines = [ruler];
  for (let r = 0; r < vh; r++) {
    let rowStr = String(r).padStart(2, "0") + " |";
    for (let c = 0; c < vw; c++) {
      rowStr += cellMap.get(`${xLo + c},${yLo + r}`) || ".";
    }
    lines.push(rowStr);
  }

  const headSt = layerStats.find((s) => s.id === "head_base");
  const summaryParts = layerStats.map((s) => {
    const rx0 = s.minX - xLo;
    const rx1 = s.maxX - xLo;
    const ry0 = s.minY - yLo;
    const ry1 = s.maxY - yLo;
    const dxHead = headSt ? s.cx - headSt.cx : 0;
    const dxTxt =
      headSt && s.id !== "head_base" ? `, 相对脸中轴dx=${dxHead >= 0 ? "+" : ""}${dxHead}` : "";
    return `${s.id}[x:${rx0}..${rx1}, y:${ry0}..${ry1}${dxTxt}]`;
  });

  return {
    text: lines.join("\n") + "\n[层位透视摘要] " + summaryParts.join(" | "),
    width: vw,
    height: vh,
    layerStats,
  };
}

/**
 * 离线演练用全槽自绘样本生成器（零内置套装依赖，直接演示全 5 槽隔离反编译）
 */
export function buildMockHybridResponse(userPrompt: string, isolatedRefText = ""): string {
  const raw = String(userPrompt || "").trim();
  let refColors: Record<string, string> = {};
  if (isolatedRefText) {
    try {
      refColors = parseIsolatedText(isolatedRefText).colors || {};
    } catch {
      // ignore invalid reference text in mock builder
    }
  }
  const isMale = /男|少年|大叔|硬汉/.test(raw);
  const name = raw.replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g, "").slice(0, 6) || "中性素体";

  return JSON.stringify({
    schema: "MVU_UNIVERSAL_1D_V3",
    coordSpace: "unified32",
    name,
    colors: {
      hair: refColors.hair || "#94a3b8",
      eye: refColors.eye || "#5c7cfa",
      skin: refColors.skin || "#f8d8ba",
      blush: isMale ? "none" : "auto",
      garb: refColors.garb || "#526072",
      trim: refColors.trim || "#d4a246",
      accent: refColors.accent || "#4dabf7",
      metal: refColors.metal || "#cbd5e1",
    },
    slots: {
      headBase: isMale ? "male" : "female",
      face: isMale ? "determined" : "smile",
      pose: "stand",
    },
    customParts: {
      torso: {
        _plan: "unified32 3/4身躯与领口滚边 | 主衣+象牙领 | cq_selout",
        autoShade: "auto",
        rimStyle: "cq_selout",
        primitives: [
          {
            op: "poly",
            pts: [
              [11, 22],
              [21, 22],
              [22, 29],
              [10, 29],
            ],
            color: "g",
          },
          { op: "rect", x: 14, y: 22, w: 4, h: 2, color: "I" },
          { op: "line", x0: 16, y0: 24, x1: 16, y1: 28, width: 2, color: "t" },
          { op: "rect", x: 12, y: 29, w: 2, h: 1, color: "F" },
          { op: "rect", x: 18, y: 29, w: 2, h: 1, color: "F" },
          { op: "rect", x: 12, y: 30, w: 2, h: 2, color: "K" },
          { op: "rect", x: 18, y: 30, w: 2, h: 2, color: "K" },
        ],
      },
      hair_back: {
        _plan: "unified32 3/4后发饱满体积 | 发色暗块 | cq_selout",
        autoShade: "auto",
        rimStyle: "cq_selout",
        primitives: [{ op: "rotEllipse", cx: 14, cy: 17, rx: 8, ry: 6, angle: -6, color: "h" }],
      },
      hair_front: {
        _plan: "unified32 3/4发冠+偏分刘海+护颊鬓角 | 顶光弧H手点 | cq_selout",
        autoShade: "auto",
        rimStyle: "cq_selout",
        primitives: [
          { op: "rotEllipse", cx: 15, cy: 13, rx: 7, ry: 4, angle: -10, color: "h" },
          {
            op: "poly",
            pts: [
              [8, 13],
              [11, 13],
              [10, 20],
              [8, 19],
            ],
            color: "h",
          },
          {
            op: "poly",
            pts: [
              [20, 13],
              [23, 14],
              [22, 19],
              [21, 18],
            ],
            color: "h",
          },
          { op: "rect", x: 11, y: 15, w: 10, h: 4, color: "." },
          { op: "curve", x0: 11, y0: 11, cx: 15, cy: 10, x1: 19, y1: 12, width: 1, color: "H" },
        ],
      },
    },
  });
}

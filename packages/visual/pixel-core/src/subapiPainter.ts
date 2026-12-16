/**
 * MVU_SUBAPI_PAINTER v3.6.1-cq-master-y1d — Pure prompt-building, LLM output parsing/repair,
 * 1D/primitive layer visual compilation, and mock pipeline generator.
 * Zero DOM / Zero Node / Zero localStorage / Zero fetch / Zero ST globals.
 */
import {
  cloneData,
  hexToRGBA,
  normalizeRig,
  rasterizePrimitivesToGrid,
  validateRig,
} from "./cqPixelEngine.js";
import { isRecord } from "./palettes.js";
import type {
  AutoAnimPreset,
  BlendMode,
  ChatPromptMessage,
  CqPaletteEntry,
  CqPaletteMap,
  CqPrimitive,
  CqRig,
  PixelGrid,
} from "./types.js";

export const PAINTER_VER = "3.6.1-cq-master-y1d";
export const SUBAPI_SHARED_KEY = "MVU_SUBAPI_V1_CONFIG";
export const PAINTER_CFG_KEY = "MVU_CHAR_SUBAPI_PAINTER_V1";

const RE_THINK = /<(think|thinking|thought|reasoning|analysis)[^>]*>[\s\S]*?<\/\1\s*>/gi;

export const DEFAULT_CHAR_CHARTER = `你是《克鲁塞德战记》(Crusaders Quest) 资深主美级像素画师，工作在通用 1D 骨骼画布上。你热爱精益求精且充满手绘质感的像素艺术，绝不容许作品粗制滥造；请充分调动像素画 Cluster 色块聚类、Hue-Shifting 色相偏移、Selout 选择性柔边、去 Jaggy 锯齿与 CQ 3/4 非对称大头张力直觉。你只输出唯一一个合法 JSON 对象，禁止输出解释、注释或 Markdown 围栏。
【分工与免算声明】无需精确手算行宽或像素坐标，每层可用 yRows（支持 ^ 居中、| 水平镜像、~=N 重复、~>1*N 斜移宏、行内 RLE）或 primitives[] 原语，行宽补齐与画布规范由引擎自动兜底；严禁拒答。

【模式 A · 多层骨骼角色 Rig 规范】
1. 顶层字段：{ "id": "ai_char", "name": "角色短名", "stageW": 32, "stageH": 32, "outlineMode": "none", "outlineRatio": 0.2, "palette": { ... }, "layers": [ ... ] }（禁用纯死黑 #000000，暗部用暖墨或冷深色）
2. palette：6~16 个单字符键（禁止使用 "."）；每键为 { "hex": "#RRGGBB", "name": "色名" }。
3. 朝向与分层：默认【面朝右侧】，采用紧凑二头身比例；每层可写 "_plan" 简要规划，仅输出 1 帧 yRows / primitives / grid，严禁手写多帧 frames[]：
   - "legs" (parentId: null, pivotX: 0.5, pivotY: 0.9)
   - "torso" (parentId: "legs", pivotX: 0.5, pivotY: 0.9)
   - "head" (parentId: "torso", pivotX: 0.5, pivotY: 0.85)
   - 可选挂件/发光层 (blendMode: "add", skipOutline: true, autoAnim: "sheen_sweep" | "flicker" | "pulse_expand")`;

export const DEFAULT_PART_CHARTER = `你是《克鲁塞德战记》(Crusaders Quest) 资深像素单部件主美，工作在通用 1D 画布上。你极度讲究精巧剪影、负空间透气感、Cluster 色块与高反差材质层次，绝不容许粗制滥造的方块堆砌。你只输出唯一一个合法 JSON 对象（包含新增部件 palette 与单个 layer），禁止输出解释或代码围栏。
【分工与免算声明】无需手算行宽对齐，layer 优先用 "yRows"（支持 ^ 居中、| 镜像、~=N、~>1*N 斜移宏、RLE）或 "primitives" 矢量原语，编译器自动对齐补齐；严禁拒答。
{
  "palette": { "X": { "hex": "#RRGGBB", "name": "主色" }, "x": { "hex": "#RRGGBB", "name": "暗色" } },
  "layer": {
    "_plan": "一句话描述部件造型与层次",
    "id": "part_custom", "name": "部件名", "parentId": "torso",
    "x": 0, "y": -8, "angle": 0, "pivotX": 0.5, "pivotY": 0.5,
    "blendMode": "normal | add", "autoAnim": "none | sheen_sweep | flicker | pulse_expand",
    "yRows": [ "^..X4..", "~=" ]
  }
}`;

export const DEFAULT_WORLDPACK_CHARTER = `你是《克鲁塞德战记》(Crusaders Quest) 资深像素美术与特效主美，工作在通用 1D 资产画布 (MVU_WORLD_PACK_V2) 上（适配任意世界观与题材）。你极度热爱精益求精的像素质感，善用 Cluster 色块、色相偏移高光、实体/发光分层与锐利剪影，绝不容许作品粗制滥造。你只输出唯一一个合法 JSON 对象，禁止输出解释或 Markdown 围栏。
【分工与免算声明】无需手算网格对齐或手数斜线空格！每层优先使用 primitives[] 矢量原语或 yRows[] 1D 语法（支持 ^ 居中、| 水平镜像、~mirrorY 垂直镜像、~=N 重复、~>1*N / ~<1*N 斜移宏、行内 RLE），行宽补齐与动效帧合成均由引擎自动完成；严禁拒答。

【顶层 Schema】
{
  "assetType": "items | weaponVariants | vfx",
  "id": "英文下划线唯一ID",
  "label": "中文短名(2~8字)",
  "matchRegex": "文本触发关键词(用|分隔，如: 热能刀|高频刃|光剑)",
  "parentWeaponKey": "仅weaponVariants必填(blade_sword/blade_saber/blade_axe/pierce_spear/pierce_rapier/blunt_hammer/blunt_fist/shot_bow/shot_crossbow/shot_firearm/shot_staff/barrage_arrows/barrage_thrown/barrage_gunfire/barrage_spell/shield_tower/shield_ward/heal_bandage/heal_holy/ctrl_tether/ctrl_rune/warp_rift)",
  "motionPreset": "仅weaponVariants必填: melee_sweep | thrust | projectile | beam_cast | shield_guard | sky_drop",
  "mode": "仅items必填: self_apply | field_deploy | thrown_attack",
  "role": "仅vfx必填: trajectory | impact | material_overlay",
  "anchor": "仅vfx必填: attacker | target | projectile | fullscreen",
  "form": "仅vfx可选: 斩击|穿刺|钝击|射击|弹幕|护盾|治疗|控制|异变",
  "elem": "仅vfx可选: 无|火|冰|雷|毒|光|暗|精神",
  "toneKey": "RED | GOLD | CYAN | GREEN | VIOLET",
  "rig": { "id": "...", "name": "...", "stageW": 24, "stageH": 24, "outlineMode": "cq02", "anim": { ... }, "palette": { ... }, "layers": [ ... ] }
}

【核心技法 · 原语/1D语法优先 + 实体/发光双层分离】
1. 严禁手写多帧 frames[]！每层先写 "_plan" 规划结构，再用 primitives[]（w, h, primitives: [{op:'poly'|'rotEllipse'|'curve'|'line'|'rect'|'ellipse'|'diamond'|'arc'|'pixel'|'cut', ...}]，支持 color:"." CSG 镂空）或 yRows[] 画好 1 帧，并用 autoAnim 驱动自动加帧：
   - "sheen_sweep"（流光扫过）| "flicker"（火焰/热能/烟雾跃动）| "pulse_expand"（中心脉冲膨胀）| "jitter_arc"（电弧/裂隙抖动）| "spin_slash"（法阵/飞轮旋转）
2. 推荐拆为 2~3 个功能层（parentId 联动 + blendMode 分离实体与发光）：
   - 近战/冷兵/能量刃 (weaponVariants, 24×24)：刃尖朝右上45°或正右，握柄左下 (pivotX:0.2, pivotY:0.8)；拆为 "base_body"（实体）+ "energy_edge"（blendMode:"add", skipOutline:true）。
   - 枪械/发射器 (weaponVariants, 24×24)：枪口朝右，拆为 "receiver"（机身）+ "muzzle_rail"（发光导轨/枪口）。
   - 道具/奇物/装置 (items, 16×16~20×20)：居中构图，拆为 "shell"（外壳）+ "core_glow"（核心/液面发光）。
   - 飞行弹道 (vfx, role:"trajectory", anchor:"projectile")：弹头朝右，拆为 "head_core" + "trail_flame"。
   - 爆点/法阵/领域 (vfx, role:"trajectory"|"impact", anchor:"target")：居中构图，outlineMode:"none"，拆为 "ring_base" + "arc_spark"，可配 rig.anim 缩放淡出。
   - 附魔/状态叠加 (vfx, role:"material_overlay", anchor:"target")：全层 blendMode:"add", skipOutline:true，中心留透不遮挡主体。
3. palette 禁止使用 "." 作为键，禁用纯死黑 #000000；行宽由编译器自动补齐。`;

export interface PainterConfig {
  channelMode: string;
  apiSource: string;
  apiUrl: string;
  apiKey: string;
  model: string;
  temperature: number;
  maxTokens: number;
  timeoutSec: number;
  extraPrompt: string;
}

export const DEFAULT_PAINTER_CFG: Readonly<PainterConfig> = Object.freeze({
  channelMode: "direct_fetch",
  apiSource: "openai",
  apiUrl: "",
  apiKey: "",
  model: "",
  temperature: 0.3,
  maxTokens: 2400,
  timeoutSec: 45,
  extraPrompt: "",
});

export type PainterCreationMode = "character_token" | "world_pack_asset";
export type PainterSubMode = "full_rig" | "part_patch" | "items" | "weaponVariants" | "vfx";
export type WorldPackAssetType = "items" | "weaponVariants" | "vfx";

export interface ReservedSlots {
  syntaxRuleSlot: string;
  aestheticRuleSlot: string;
  isolatedRefSlot: string;
  decompileHook: ((...args: unknown[]) => unknown) | null;
}

export interface ReservedSlotsStore {
  get(): ReservedSlots;
  set(patch?: Partial<ReservedSlots>): ReservedSlots;
  reset(): ReservedSlots;
}

export interface PainterSemanticCodec {
  formatIsolatedRefForPrompt?(rawRef: string): string;
  parseLlmJsonSafe?(rawText: string): unknown;
  compileYDeltaSlot?(ySrc: readonly string[], emptyToken?: string, width?: number): string[];
}

export interface WorldPackMetaHint {
  packId?: string;
  label?: string;
  description?: string;
}

export interface BuildPaintMessagesOptions {
  creationMode?: PainterCreationMode;
  subMode?: PainterSubMode;
  prompt?: string;
  extraPrompt?: string;
  gridSize?: number;
  baseRig?: Pick<CqRig, "stageW" | "stageH" | "layers"> | null;
  worldPackMeta?: WorldPackMetaHint | null;
  reservedSlots?: Partial<ReservedSlots> | null;
  semanticCodec?: PainterSemanticCodec | null;
}

export interface WorldPackAssetEntry {
  id: string;
  label: string;
  name: string;
  matchRegex: string;
  toneKey: string;
  rig: CqRig;
  mode?: "self_apply" | "field_deploy" | "thrown_attack";
  parentWeaponKey?: string;
  motionPreset?: string;
  autoRoute?: boolean;
  role?: "trajectory" | "impact" | "material_overlay";
  anchor?: "attacker" | "target" | "projectile" | "fullscreen";
  form?: string;
  elem?: string;
}

export interface ParseAndRepairOptions {
  creationMode?: PainterCreationMode;
  subMode?: PainterSubMode;
  baseRig?: CqRig | null;
  semanticCodec?: PainterSemanticCodec | null;
  now?: () => number;
}

export type ParseAndRepairResult =
  | {
      creationMode: "world_pack_asset";
      assetType: WorldPackAssetType;
      entry: WorldPackAssetEntry;
      rig: CqRig;
    }
  | {
      creationMode: PainterCreationMode;
      mode: "part_patch" | "full_rig";
      rig: CqRig;
    };

export function createReservedSlotsStore(initial?: Partial<ReservedSlots>): ReservedSlotsStore {
  const state: ReservedSlots = {
    syntaxRuleSlot: String(initial?.syntaxRuleSlot || ""),
    aestheticRuleSlot: String(initial?.aestheticRuleSlot || ""),
    isolatedRefSlot: String(initial?.isolatedRefSlot || ""),
    decompileHook: typeof initial?.decompileHook === "function" ? initial.decompileHook : null,
  };
  return {
    get(): ReservedSlots {
      return { ...state };
    },
    set(patch: Partial<ReservedSlots> = {}): ReservedSlots {
      if (patch.syntaxRuleSlot !== undefined)
        state.syntaxRuleSlot = String(patch.syntaxRuleSlot || "");
      if (patch.aestheticRuleSlot !== undefined)
        state.aestheticRuleSlot = String(patch.aestheticRuleSlot || "");
      if (patch.isolatedRefSlot !== undefined)
        state.isolatedRefSlot = String(patch.isolatedRefSlot || "");
      if (patch.decompileHook !== undefined) {
        state.decompileHook =
          typeof patch.decompileHook === "function" ? patch.decompileHook : null;
      }
      return { ...state };
    },
    reset(): ReservedSlots {
      state.syntaxRuleSlot = "";
      state.aestheticRuleSlot = "";
      state.isolatedRefSlot = "";
      state.decompileHook = null;
      return { ...state };
    },
  };
}

const defaultReservedSlotsStore = createReservedSlotsStore();

export function getReservedSlots(): ReservedSlots {
  return defaultReservedSlotsStore.get();
}

export function setReservedSlots(patch: Partial<ReservedSlots> = {}): ReservedSlots {
  return defaultReservedSlotsStore.set(patch);
}

export function normalizeOpenAiEndpoint(rawUrl: string): string {
  const u = String(rawUrl || "")
    .trim()
    .replace(/\/+$/, "");
  if (!u) return "";
  if (/\/chat\/completions$/i.test(u)) return u;
  if (/\/v1$/i.test(u)) return `${u}/chat/completions`;
  return `${u}/v1/chat/completions`;
}

export function buildPaintMessages(opts: BuildPaintMessagesOptions = {}): ChatPromptMessage[] {
  const creationMode: PainterCreationMode = opts.creationMode ?? "character_token";
  const subMode: PainterSubMode = opts.subMode ?? "full_rig";
  const cleanPrompt = String(opts.prompt || "").trim();
  if (!cleanPrompt) throw new Error("请输入主绘制需求描述");
  const cleanExtra = String(opts.extraPrompt || "").trim();
  const extraBlock = cleanExtra ? `\n【额外辅助约束（画风/配色/细节）】：${cleanExtra}` : "";

  if (creationMode === "world_pack_asset") {
    const slotLabel =
      subMode === "items"
        ? "道具/奇物 (items)"
        : subMode === "vfx"
          ? "专属特效 (vfx)"
          : "武器变体 (weaponVariants)";
    const packHint = opts.worldPackMeta
      ? `目标世界观包：${opts.worldPackMeta.label || opts.worldPackMeta.packId || ""}（${opts.worldPackMeta.description || "自定义世界观"}）。`
      : "";
    const defSize = subMode === "items" ? 20 : subMode === "vfx" ? 28 : 24;
    return [
      { role: "system", content: DEFAULT_WORLDPACK_CHARTER },
      {
        role: "user",
        content: `${packHint}\n资产槽位类型：${slotLabel}（assetType 必须为 "${subMode}"）。\n推荐画布：${defSize}×${defSize}。请拆分为实体层+发光部件层，优先用 primitives[] 或 yRows[] 画 1 帧并用 autoAnim 指定动效。\n具体绘制需求：${cleanPrompt}${extraBlock}\n请严格只输出单个 JSON 对象。`,
      },
    ];
  }

  const baseSlots = defaultReservedSlotsStore.get();
  const slots: ReservedSlots = opts.reservedSlots
    ? {
        syntaxRuleSlot: opts.reservedSlots.syntaxRuleSlot ?? baseSlots.syntaxRuleSlot,
        aestheticRuleSlot: opts.reservedSlots.aestheticRuleSlot ?? baseSlots.aestheticRuleSlot,
        isolatedRefSlot: opts.reservedSlots.isolatedRefSlot ?? baseSlots.isolatedRefSlot,
        decompileHook: opts.reservedSlots.decompileHook ?? baseSlots.decompileHook,
      }
    : baseSlots;

  const ruleBlocks: string[] = [];
  if (slots.syntaxRuleSlot && slots.syntaxRuleSlot.trim()) {
    ruleBlocks.push(
      "【编译与字母表规则】\n" +
        slots.syntaxRuleSlot
          .trim()
          .replace(/\n?##\s*美学硬约束[\s\S]*$/m, "")
          .trim()
          .slice(0, 1200),
    );
  }
  if (slots.aestheticRuleSlot && slots.aestheticRuleSlot.trim()) {
    ruleBlocks.push("【像素画美学硬约束】\n" + slots.aestheticRuleSlot.trim().slice(0, 700));
  }
  const sysExtra = ruleBlocks.length ? "\n\n" + ruleBlocks.join("\n\n") : "";
  const rawRef = (slots.isolatedRefSlot || "").trim();
  const cleanRef =
    rawRef &&
    opts.semanticCodec &&
    typeof opts.semanticCodec.formatIsolatedRefForPrompt === "function"
      ? opts.semanticCodec.formatIsolatedRefForPrompt(rawRef)
      : rawRef;
  const refBlock = cleanRef
    ? "\n\n【参考图 1D 风格范例（仅参考比例与配色层次，无需照抄坐标）】\n" + cleanRef.slice(0, 2400)
    : "";

  if (subMode === "part_patch") {
    const baseSummary = opts.baseRig
      ? `当前基础骨架图层 ID：${(opts.baseRig.layers || []).map((l) => l.id).join(", ")}；画布尺寸：${opts.baseRig.stageW}×${opts.baseRig.stageH}。`
      : "当前基础骨架含 torso / head_base / headwear / acc_back，画布 32×32。";
    return [
      { role: "system", content: DEFAULT_PART_CHARTER + sysExtra },
      {
        role: "user",
        content: `${baseSummary}${refBlock}\n\n请绘制并挂载以下部件：${cleanPrompt}${extraBlock}\n请严格只输出 JSON 对象。`,
      },
    ];
  }

  const gridSize = opts.gridSize ?? 32;
  return [
    { role: "system", content: DEFAULT_CHAR_CHARTER + sysExtra },
    {
      role: "user",
      content: `画布尺寸：${gridSize}×${gridSize}。${refBlock}\n\n角色立绘绘制需求：${cleanPrompt}${extraBlock}\n请严格只输出符合 CQPixelEngine 规范的单个 JSON 对象。`,
    },
  ];
}

export function extractJsonFromLlmText(
  rawText: string,
  semanticCodec?: PainterSemanticCodec | null,
): Record<string, unknown> {
  if (semanticCodec && typeof semanticCodec.parseLlmJsonSafe === "function") {
    const res = semanticCodec.parseLlmJsonSafe(rawText);
    if (isRecord(res)) return res;
    throw new Error("模型返回内容中未检测到 JSON 对象");
  }
  let txt = String(rawText || "")
    .replace(RE_THINK, "")
    .trim();
  txt = txt
    .replace(/^```(?:json|javascript|js)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  const firstBrace = txt.indexOf("{");
  const lastBrace = txt.lastIndexOf("}");
  if (firstBrace < 0 || lastBrace <= firstBrace) {
    throw new Error("模型返回内容中未检测到 JSON 对象");
  }
  const candidate = txt.slice(firstBrace, lastBrace + 1);
  try {
    const parsed: unknown = JSON.parse(candidate);
    if (!isRecord(parsed)) throw new Error("根节点不是 JSON 对象");
    return parsed;
  } catch (e) {
    const repaired = candidate.replace(/,\s*([}\]])/g, "$1");
    try {
      const parsed2: unknown = JSON.parse(repaired);
      if (!isRecord(parsed2)) throw new Error("根节点不是 JSON 对象");
      return parsed2;
    } catch {
      const msg = e instanceof Error ? e.message : String(e);
      throw new Error("模型 JSON 语法无法解析: " + msg);
    }
  }
}

function toPrimitivesArray(raw: unknown): CqPrimitive[] {
  if (!Array.isArray(raw)) return [];
  const out: CqPrimitive[] = [];
  for (const item of raw) {
    if (isRecord(item) && typeof item.op === "string") {
      const prim: CqPrimitive = { op: item.op };
      if (typeof item.color === "string") prim.color = item.color;
      if (typeof item.c === "string") prim.c = item.c;
      if (typeof item.erase === "boolean") prim.erase = item.erase;
      if (typeof item.mirrorX === "boolean") prim.mirrorX = item.mirrorX;
      if (typeof item.filled === "boolean") prim.filled = item.filled;
      if (typeof item.thickness === "number") prim.thickness = item.thickness;
      if (typeof item.width === "number") prim.width = item.width;
      if (typeof item.x === "number") prim.x = item.x;
      if (typeof item.y === "number") prim.y = item.y;
      if (typeof item.x0 === "number") prim.x0 = item.x0;
      if (typeof item.y0 === "number") prim.y0 = item.y0;
      if (typeof item.x1 === "number") prim.x1 = item.x1;
      if (typeof item.y1 === "number") prim.y1 = item.y1;
      if (typeof item.x2 === "number") prim.x2 = item.x2;
      if (typeof item.y2 === "number") prim.y2 = item.y2;
      if (typeof item.x3 === "number") prim.x3 = item.x3;
      if (typeof item.y3 === "number") prim.y3 = item.y3;
      if (typeof item.w === "number") prim.w = item.w;
      if (typeof item.h === "number") prim.h = item.h;
      if (typeof item.cx === "number") prim.cx = item.cx;
      if (typeof item.cy === "number") prim.cy = item.cy;
      if (typeof item.rx === "number") prim.rx = item.rx;
      if (typeof item.ry === "number") prim.ry = item.ry;
      if (typeof item.r === "number") prim.r = item.r;
      if (typeof item.angle === "number") prim.angle = item.angle;
      if (typeof item.deg === "number") prim.deg = item.deg;
      if (typeof item.startAngle === "number") prim.startAngle = item.startAngle;
      if (typeof item.endAngle === "number") prim.endAngle = item.endAngle;
      if (Array.isArray(item.points)) prim.points = parsePointList(item.points);
      if (Array.isArray(item.pts)) prim.pts = parsePointList(item.pts);
      out.push(prim);
    }
  }
  return out;
}

function parsePointList(
  raw: unknown[],
): Array<readonly [number, number] | { readonly x: number; readonly y: number }> {
  const out: Array<readonly [number, number] | { readonly x: number; readonly y: number }> = [];
  for (const pt of raw) {
    if (
      Array.isArray(pt) &&
      pt.length >= 2 &&
      typeof pt[0] === "number" &&
      typeof pt[1] === "number"
    ) {
      out.push([pt[0], pt[1]]);
    } else if (isRecord(pt) && typeof pt.x === "number" && typeof pt.y === "number") {
      out.push({ x: pt.x, y: pt.y });
    }
  }
  return out;
}

export function compileLayerVisualToGrid(
  layer: Record<string, unknown>,
  fallbackW = 24,
  fallbackH = 24,
  semanticCodec?: PainterSemanticCodec | null,
): void {
  if (!isRecord(layer)) return;
  if (
    Array.isArray(layer.primitives) &&
    layer.primitives.length > 0 &&
    !Array.isArray(layer.grid)
  ) {
    const prims = toPrimitivesArray(layer.primitives);
    layer.grid = rasterizePrimitivesToGrid(
      Number(layer.w) || fallbackW,
      Number(layer.h) || fallbackH,
      prims,
      { matrix: false, mirrorX: Boolean(layer.mirrorX) },
    );
    return;
  }

  let ySrc: string[] | null = null;
  if (Array.isArray(layer.yRows)) {
    ySrc = layer.yRows.map((s) => String(s ?? ""));
  } else if (Array.isArray(layer.rows)) {
    ySrc = layer.rows.map((s) => String(s ?? ""));
  } else if (typeof layer.yRows === "string") {
    ySrc = layer.yRows.split(/\r?\n/).filter(Boolean);
  }

  if (ySrc && ySrc.length > 0 && (!Array.isArray(layer.grid) || layer.grid.length === 0)) {
    if (semanticCodec && typeof semanticCodec.compileYDeltaSlot === "function") {
      layer.grid = semanticCodec.compileYDeltaSlot(ySrc, ".", Number(layer.w) || 0);
    } else {
      const maxW = Math.max(1, ...ySrc.map((s) => s.length));
      layer.grid = ySrc.map((s) => s.padEnd(maxW, "."));
    }
  } else if (Array.isArray(layer.grid) && layer.grid.length > 0) {
    const maxW = Math.max(
      1,
      ...layer.grid.map((s) =>
        typeof s === "string" ? s.length : Array.isArray(s) ? s.length : 0,
      ),
    );
    layer.grid = layer.grid.map((s) =>
      typeof s === "string"
        ? s.length >= maxW
          ? s.slice(0, maxW)
          : s + ".".repeat(maxW - s.length)
        : s,
    );
  }
}

export function buildAutoMvuPalette(
  palette: CqPaletteMap | Record<string, unknown> | null | undefined,
): Record<string, string> {
  const out: Record<string, string> = {};
  if (!palette || typeof palette !== "object") return out;
  for (const [k, v] of Object.entries(palette)) {
    let hex = "#888888";
    if (typeof v === "string") hex = v;
    else if (isRecord(v) && typeof v.hex === "string") hex = v.hex;
    const [r, g, b] = hexToRGBA(hex);
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const sat = maxC > 0 ? (maxC - minC) / maxC : 0;
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    if (sat > 0.35) {
      out[k] =
        r > b + 30 ? (lum > 0.45 ? "#d93848" : "#7a1c28") : lum > 0.5 ? "#3ab4d6" : "#d9a441";
    } else {
      const g8 = Math.max(16, Math.min(238, Math.round(lum * 222 + 16)));
      const h = g8.toString(16).padStart(2, "0");
      out[k] = `#${h}${h}${h}`;
    }
  }
  return out;
}

function toBlendMode(v: unknown): BlendMode {
  if (v === "add" || v === "screen") return v;
  return "normal";
}

function toAutoAnim(v: unknown): AutoAnimPreset {
  if (
    v === "sheen_sweep" ||
    v === "flicker" ||
    v === "pulse_expand" ||
    v === "jitter_arc" ||
    v === "spin_slash"
  ) {
    return v;
  }
  return "";
}

function toWorldPackAssetType(raw: unknown, fallback: PainterSubMode): WorldPackAssetType {
  if (raw === "items" || raw === "weaponVariants" || raw === "vfx") return raw;
  if (fallback === "items" || fallback === "weaponVariants" || fallback === "vfx") return fallback;
  return "weaponVariants";
}

function toItemMode(raw: unknown): "self_apply" | "field_deploy" | "thrown_attack" {
  if (raw === "self_apply" || raw === "field_deploy" || raw === "thrown_attack") return raw;
  return "thrown_attack";
}

function toVfxRole(raw: unknown): "trajectory" | "impact" | "material_overlay" {
  if (raw === "trajectory" || raw === "impact" || raw === "material_overlay") return raw;
  return "trajectory";
}

function toVfxAnchor(raw: unknown): "attacker" | "target" | "projectile" | "fullscreen" {
  if (raw === "attacker" || raw === "target" || raw === "projectile" || raw === "fullscreen")
    return raw;
  return "target";
}

function remapPixelGrid(rawGrid: unknown, keyMap: Record<string, string>): PixelGrid {
  if (!Array.isArray(rawGrid)) return [];
  const allStrings = rawGrid.every((r) => typeof r === "string");
  if (allStrings) {
    const out: string[] = [];
    for (const row of rawGrid) {
      const s = String(row);
      let mapped = "";
      for (let i = 0; i < s.length; i++) {
        const ch = s[i] ?? ".";
        mapped += ch === "." ? "." : (keyMap[ch] ?? ch);
      }
      out.push(mapped);
    }
    return out;
  }
  const mat: string[][] = [];
  for (const row of rawGrid) {
    if (Array.isArray(row)) {
      mat.push(
        row.map((cell) => {
          const ch = String(cell ?? ".");
          return ch === "." ? "." : (keyMap[ch] ?? ch);
        }),
      );
    } else if (typeof row === "string") {
      const cells: string[] = [];
      for (let i = 0; i < row.length; i++) {
        const ch = row[i] ?? ".";
        cells.push(ch === "." ? "." : (keyMap[ch] ?? ch));
      }
      mat.push(cells);
    }
  }
  return mat;
}

export function parseAndRepairLlmOutput(
  rawText: string,
  opts: ParseAndRepairOptions = {},
): ParseAndRepairResult {
  const obj = extractJsonFromLlmText(rawText, opts.semanticCodec);
  const creationMode: PainterCreationMode = opts.creationMode ?? "character_token";
  const subMode: PainterSubMode = opts.subMode ?? "full_rig";
  const nowFn = opts.now ?? (() => Date.now());

  if (creationMode === "world_pack_asset") {
    const assetType = toWorldPackAssetType(obj.assetType, subMode);
    const rawRig: Record<string, unknown> | null = isRecord(obj.rig)
      ? obj.rig
      : Array.isArray(obj.layers)
        ? obj
        : null;
    if (!rawRig) throw new Error("世界观资产 JSON 缺少 rig 对象");
    rawRig.stageW = Number(rawRig.stageW) || (assetType === "items" ? 20 : 24);
    rawRig.stageH = Number(rawRig.stageH) || (assetType === "items" ? 20 : 24);
    if (Array.isArray(rawRig.layers)) {
      for (const l of rawRig.layers) {
        if (isRecord(l)) {
          compileLayerVisualToGrid(
            l,
            Number(rawRig.stageW),
            Number(rawRig.stageH),
            opts.semanticCodec,
          );
        }
      }
    }
    const normRig = normalizeRig(rawRig);
    if (!normRig.layers.length) throw new Error("世界观资产 Rig 不包含任何图层");
    normRig.mvuPalette = buildAutoMvuPalette(normRig.palette);

    const label = String(obj.label || obj.name || normRig.name || "自定义资产").trim();
    const id = String(obj.id || assetType + "_" + nowFn())
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, "_");
    const matchRegex = String(obj.matchRegex || label).trim();
    const entry: WorldPackAssetEntry = {
      id,
      label,
      name: label,
      matchRegex,
      toneKey: String(obj.toneKey || "GOLD").toUpperCase(),
      rig: normRig,
    };
    if (assetType === "items") {
      entry.mode = toItemMode(obj.mode);
    } else if (assetType === "weaponVariants") {
      entry.parentWeaponKey = String(obj.parentWeaponKey || "blade_sword").trim();
      entry.motionPreset = String(obj.motionPreset || "melee_sweep").trim();
      entry.autoRoute = Boolean(obj.autoRoute);
    } else {
      entry.role = toVfxRole(obj.role);
      entry.anchor = toVfxAnchor(obj.anchor);
      entry.form = typeof obj.form === "string" && obj.form ? obj.form : "斩击";
      entry.elem = typeof obj.elem === "string" && obj.elem ? obj.elem : "无";
    }
    return { creationMode, assetType, entry, rig: normRig };
  }

  if (subMode === "part_patch" && opts.baseRig) {
    const merged = cloneData(opts.baseRig);
    const partLayer: Record<string, unknown> | null = isRecord(obj.layer)
      ? obj.layer
      : Array.isArray(obj.layers) && isRecord(obj.layers[0])
        ? obj.layers[0]
        : null;
    if (partLayer) {
      compileLayerVisualToGrid(
        partLayer,
        Number(opts.baseRig.stageW) || 32,
        Number(opts.baseRig.stageH) || 32,
        opts.semanticCodec,
      );
    }
    if (!partLayer || (!Array.isArray(partLayer.grid) && !Array.isArray(partLayer.frames))) {
      throw new Error("部件 JSON 缺少有效的 layer.yRows / primitives / grid 像素数据");
    }
    const inPal: Record<string, unknown> = isRecord(obj.palette) ? obj.palette : {};
    const keyMap: Record<string, string> = {};
    const pool = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    for (const [k, v] of Object.entries(inPal)) {
      if (k === ".") continue;
      let destKey = k;
      if (merged.palette[destKey]) {
        for (const cand of pool) {
          if (!merged.palette[cand]) {
            destKey = cand;
            break;
          }
        }
      }
      keyMap[k] = destKey;
      if (typeof v === "string") {
        merged.palette[destKey] = { hex: v, name: `AI部件 ${v}`, group: "副API部件" };
      } else if (isRecord(v) && typeof v.hex === "string") {
        const entry: CqPaletteEntry = {
          hex: v.hex,
          ...(typeof v.name === "string" ? { name: v.name } : {}),
          ...(typeof v.group === "string" ? { group: v.group } : {}),
        };
        merged.palette[destKey] = entry;
      }
    }

    const rawGrid = Array.isArray(partLayer.grid)
      ? partLayer.grid
      : Array.isArray(partLayer.frames) && partLayer.frames.length > 0
        ? partLayer.frames[0]
        : [];
    merged.layers.push({
      id: typeof partLayer.id === "string" && partLayer.id ? partLayer.id : "ai_part_" + nowFn(),
      name: typeof partLayer.name === "string" && partLayer.name ? partLayer.name : "副API增绘部件",
      parentId: typeof partLayer.parentId === "string" ? partLayer.parentId : "torso",
      x: Number(partLayer.x) || 0,
      y: Number(partLayer.y) || 0,
      angle: Number(partLayer.angle) || 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: Number(partLayer.pivotX ?? 0.5),
      pivotY: Number(partLayer.pivotY ?? 0.5),
      blendMode: toBlendMode(partLayer.blendMode),
      skipOutline: Boolean(partLayer.skipOutline),
      autoAnim: toAutoAnim(partLayer.autoAnim),
      flipX: false,
      flipY: false,
      opacity: 1,
      visible: true,
      locked: false,
      grid: remapPixelGrid(rawGrid, keyMap),
    });
    const norm = normalizeRig(merged);
    norm.mvuPalette = buildAutoMvuPalette(norm.palette);
    return { creationMode, mode: "part_patch", rig: norm };
  }

  obj.stageW = Number(obj.stageW) || 32;
  obj.stageH = Number(obj.stageH) || 32;
  if (Array.isArray(obj.layers)) {
    for (const l of obj.layers) {
      if (isRecord(l)) {
        compileLayerVisualToGrid(l, Number(obj.stageW), Number(obj.stageH), opts.semanticCodec);
      }
    }
  }
  const chk = validateRig(obj);
  if (!chk.ok) throw new Error("2.2 Rig 校验失败: " + chk.errors.join("; "));
  const norm = normalizeRig(obj);
  if (!norm.layers.length) throw new Error("生成的 Rig 不包含任何图层");
  norm.mvuPalette = buildAutoMvuPalette(norm.palette);
  return { creationMode, mode: "full_rig", rig: norm };
}

/**
 * Offline geometric sample generator for testing 1D compilation & render pipeline.
 */
export function buildMockLlmResponse(
  prompt = "",
  creationMode: PainterCreationMode = "character_token",
  subMode: PainterSubMode = "full_rig",
  now: () => number = () => Date.now(),
): string {
  const title = String(prompt || "")
    .replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g, "")
    .slice(0, 8);
  const stamp = now().toString(36);

  if (creationMode === "world_pack_asset") {
    if (subMode === "items") {
      const nm = title || "通用道具样本";
      return JSON.stringify({
        assetType: "items",
        id: "item_neutral_" + stamp,
        label: nm,
        matchRegex: nm,
        mode: "thrown_attack",
        toneKey: "CYAN",
        rig: {
          id: "rig_item_neutral",
          name: nm,
          stageW: 16,
          stageH: 16,
          outlineMode: "cq02",
          palette: {
            O: { hex: "#384252", name: "柔边" },
            M: { hex: "#8896a8", name: "外壳" },
            A: { hex: "#4dabf7", name: "核心" },
            W: { hex: "#f4f8ff", name: "高光" },
          },
          layers: [
            {
              id: "shell",
              name: "容器外壳",
              x: 3,
              y: 3,
              yRows: ["^O4", "^OM4O", "^OMAA4MO", "^OMAWWA4O", "~mirrorY-1"],
            },
            {
              id: "core_glow",
              name: "核心发光层",
              parentId: "shell",
              x: 0,
              y: 0,
              blendMode: "add",
              skipOutline: true,
              autoAnim: "pulse_expand",
              yRows: ["....", "..A.", ".AWA", "..A."],
            },
          ],
        },
      });
    }
    if (subMode === "vfx") {
      const nm = title || "中空脉冲环样本";
      return JSON.stringify({
        assetType: "vfx",
        id: "vfx_neutral_" + stamp,
        label: nm,
        matchRegex: nm,
        role: "trajectory",
        anchor: "target",
        form: "控制",
        elem: "无",
        toneKey: "CYAN",
        rig: {
          id: "rig_vfx_neutral",
          name: nm,
          stageW: 20,
          stageH: 20,
          outlineMode: "none",
          anim: { scaleFrom: 0.75, scaleTo: 1.25, fadeOutAfter: 0.7 },
          palette: {
            C: { hex: "#4dabf7", name: "环体" },
            W: { hex: "#f4faff", name: "亮芯" },
          },
          layers: [
            {
              id: "ring_base",
              name: "中空脉冲环",
              x: 4,
              y: 4,
              blendMode: "add",
              skipOutline: true,
              autoAnim: "pulse_expand",
              yRows: ["^C4", "^CCWWCC", "^CW.4WC", "^C.6C", "~mirrorY-1"],
            },
          ],
        },
      });
    }
    const nm = title || "通用斜刃样本";
    return JSON.stringify({
      assetType: "weaponVariants",
      id: "wep_neutral_" + stamp,
      label: nm,
      matchRegex: nm,
      parentWeaponKey: "blade_sword",
      motionPreset: "melee_sweep",
      toneKey: "GOLD",
      rig: {
        id: "rig_wep_neutral",
        name: nm,
        stageW: 24,
        stageH: 24,
        outlineMode: "cq02",
        palette: {
          O: { hex: "#384252", name: "柔边" },
          S: { hex: "#cbd5e1", name: "亮钢" },
          M: { hex: "#8896a8", name: "中钢" },
          T: { hex: "#d4a246", name: "护手" },
        },
        layers: [
          {
            id: "base_body",
            name: "基础器型",
            x: 4,
            y: 4,
            pivotX: 0.2,
            pivotY: 0.8,
            yRows: ["...........OS", "..........OSM", "~<1*7", "~@L-1:TTTT", "~@L+1:OO", "~<1"],
          },
        ],
      },
    });
  }

  if (subMode === "part_patch") {
    return JSON.stringify({
      palette: {
        T: { hex: "#cbd5e1", name: "亮环" },
        O: { hex: "#4a5568", name: "暗边" },
      },
      layer: {
        id: "part_hollow_ring_" + stamp,
        name: "1D·中空环饰样本",
        parentId: "torso",
        x: 12,
        y: -6,
        angle: 0,
        pivotX: 0.5,
        pivotY: 0.5,
        blendMode: "normal",
        yRows: ["^..O..", "^OT.TO", "^O...O", "~mirrorY-1"],
      },
    });
  }

  const charName = title || "中性素体";
  return JSON.stringify({
    id: "rig_neutral_" + stamp,
    name: charName,
    stageW: 32,
    stageH: 32,
    outlineMode: "none",
    outlineRatio: 0.2,
    palette: {
      O: { hex: "#4a5568", name: "柔边" },
      G: { hex: "#8896a8", name: "素体灰" },
      W: { hex: "#e2e8f0", name: "高光" },
      F: { hex: "#f8d8ba", name: "肤色" },
      E: { hex: "#4a3d44", name: "眼线" },
      K: { hex: "#332233", name: "鞋底" },
    },
    layers: [
      {
        id: "legs",
        name: "双足",
        parentId: null,
        x: 12,
        y: 26,
        pivotX: 0.5,
        pivotY: 0.9,
        yRows: ["^KK..KK", "~="],
      },
      {
        id: "torso",
        name: "中性躯干",
        parentId: "legs",
        x: -2,
        y: -7,
        pivotX: 0.5,
        pivotY: 0.9,
        yRows: ["^OGW4GO", "^OG6O", "~=4", "^O8"],
      },
      {
        id: "head",
        name: "中性头部",
        parentId: "torso",
        x: -1,
        y: -8,
        pivotX: 0.5,
        pivotY: 0.85,
        yRows: ["^O8", "^OF6O", "^OFEF2EFO", "^OF6O", "~=2", "^O8"],
      },
    ],
  });
}

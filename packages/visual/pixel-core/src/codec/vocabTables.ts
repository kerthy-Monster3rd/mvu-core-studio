import { cloneData } from "../cqPixelEngine.js";
import type {
  AnchorOriginResult,
  SemanticAnchorDef,
  SemanticRuleProfile,
  SemanticRuleProfileOverrides,
  SemanticSlotConfig,
  SemanticSlotSpec,
  ShadeChannelDef,
} from "./types.js";

export const CODEC_VER = "3.5.1-cq-unified32-single";

// v3.5 统一 32×32 全局共享坐标系（精确对齐 head_base 70坐标 32..43, 34..41）
export const UNIFIED_32_ORIGIN = Object.freeze({ ox: 22, oy: 20, w: 32, h: 32 });

export const SEMANTIC_ANCHORS: Readonly<Record<string, SemanticAnchorDef>> = Object.freeze({
  head_top: {
    x: 38,
    y: 29,
    alignX: "center",
    alignY: "bottom",
    desc: "头顶最高点（默认底边对齐）",
  },
  head_upper: {
    x: 38,
    y: 35,
    alignX: "center",
    alignY: "bottom",
    desc: "帽檐额线基准（底边紧贴额头覆盖发际线，不悬浮）",
  },
  head_brow: {
    x: 38,
    y: 33,
    alignX: "center",
    alignY: "top",
    desc: "眉额/护目镜横带基准（默认顶边对齐）",
  },
  head_center: { x: 38, y: 36, alignX: "center", alignY: "center", desc: "头部几何中心" },
  head_full: {
    x: 38,
    y: 42,
    alignX: "center",
    alignY: "bottom",
    desc: "全覆头盔/骑士面甲基准（底边对齐下巴，完整包裹头与脸）",
  },
  face_mask: {
    x: 38,
    y: 42,
    alignX: "center",
    alignY: "bottom",
    desc: "面具/呼吸阀/下半脸面罩基准（底边对齐下巴，自动豁免挖眼）",
  },
  hair_crown: {
    x: 38,
    y: 27,
    alignX: "center",
    alignY: "top",
    desc: "头部前上覆层起点（顺颊包裹）",
  },
  hair_nape: { x: 38, y: 28, alignX: "center", alignY: "top", desc: "头部后下覆层起点" },
  neck_top: { x: 38, y: 42, alignX: "center", alignY: "top", desc: "颈部衔接点（躯干起点）" },
  back_center: { x: 36, y: 38, alignX: "center", alignY: "center", desc: "背部居中基准" },
  back_diag: { x: 15, y: 14, alignX: "left", alignY: "top", desc: "背部斜向起点（左上方）" },
  hand_left: { x: 25, y: 45, alignX: "center", alignY: "center", desc: "躯干左侧前景点" },
  hand_right: { x: 49, y: 45, alignX: "center", alignY: "center", desc: "躯干右侧前景点" },
  side_left: { x: 14, y: 31, alignX: "center", alignY: "center", desc: "左侧独立空间点" },
  side_right: { x: 58, y: 31, alignX: "center", alignY: "center", desc: "右侧独立空间点" },
});

// 仅保留纯方位别名 + 旧版向后兼容映射
export const ANCHOR_ALIASES: Readonly<Record<string, string>> = Object.freeze({
  hat_brim: "head_upper",
  upper: "head_upper",
  helmet: "head_full",
  full_helmet: "head_full",
  full_head: "head_full",
  mask: "face_mask",
  visor: "head_brow",
  goggles: "head_brow",
  lower_face: "face_mask",
  top: "head_top",
  head: "head_center",
  brow: "head_brow",
  forehead: "head_brow",
  hair: "hair_crown",
  front_hair: "hair_crown",
  back_hair: "hair_nape",
  neck: "neck_top",
  torso: "neck_top",
  body: "neck_top",
  back: "back_center",
  diag: "back_diag",
  diagonal: "back_diag",
  left_hand: "hand_left",
  right_hand: "hand_right",
  hand: "hand_right",
  left: "side_left",
  right: "side_right",
});

export const SLOT_DEFAULT_ANCHOR: Readonly<Record<string, string>> = Object.freeze({
  headwear: "head_upper",
  face_mask: "face_mask",
  hair_front: "hair_crown",
  hair_back: "hair_nape",
  torso: "neck_top",
  acc_back: "back_center",
  prop_front: "hand_right",
  companion: "side_right",
  accessory: "head_center",
  legs: "neck_top",
});

export function resolveAnchorOrigin(
  slotKey: string,
  spec: SemanticSlotSpec | Record<string, unknown> | null | undefined,
  gw: number,
  gh: number,
  slotCfg?: Partial<SemanticSlotConfig> | null,
  grid: readonly string[] | null = null,
  emptyChar = ".",
): AnchorOriginResult {
  const hasExplicitCoord = Boolean(
    spec &&
      (spec.ox !== undefined ||
        spec.oy !== undefined ||
        spec.x !== undefined ||
        spec.y !== undefined),
  );
  const rawAnc = spec && typeof spec.anchor === "string" ? spec.anchor.trim().toLowerCase() : "";
  const mappedAnc = SEMANTIC_ANCHORS[rawAnc] ? rawAnc : ANCHOR_ALIASES[rawAnc] || "";
  const useAnchorKey = mappedAnc || (!hasExplicitCoord ? SLOT_DEFAULT_ANCHOR[slotKey] || "" : "");

  const anchorDef = useAnchorKey ? SEMANTIC_ANCHORS[useAnchorKey] : undefined;
  if (useAnchorKey && anchorDef) {
    const ax = (spec && typeof spec.alignX === "string" ? spec.alignX : null) || anchorDef.alignX;
    const ay = (spec && typeof spec.alignY === "string" ? spec.alignY : null) || anchorDef.alignY;
    const dx = Number(spec?.dx) || 0;
    const dy = Number(spec?.dy) || 0;

    let centerOffsetX = gw / 2;
    if (
      ax === "center" &&
      (useAnchorKey === "head_upper" || useAnchorKey === "head_top") &&
      Array.isArray(grid) &&
      grid.length >= 2
    ) {
      let bMin = gw;
      let bMax = -1;
      const rStart = Math.max(0, grid.length - 3);
      for (let r = rStart; r < grid.length; r++) {
        const row = grid[r] ?? "";
        for (let c = 0; c < row.length; c++) {
          const ch = row[c];
          if (ch && ch !== emptyChar && ch !== " ") {
            if (c < bMin) bMin = c;
            if (c > bMax) bMax = c;
          }
        }
      }
      if (bMax >= bMin) centerOffsetX = (bMin + bMax + 1) * 0.5;
    }

    const oxVal =
      Math.round(
        ax === "left"
          ? anchorDef.x
          : ax === "right"
            ? anchorDef.x - gw
            : anchorDef.x - centerOffsetX,
      ) + dx;
    const oyVal =
      Math.round(
        ay === "top" ? anchorDef.y : ay === "bottom" ? anchorDef.y - gh : anchorDef.y - gh / 2,
      ) + dy;
    return { oxVal, oyVal, anchorUsed: useAnchorKey };
  }
  return {
    oxVal: Number(spec?.ox ?? spec?.x ?? slotCfg?.ox ?? 0),
    oyVal: Number(spec?.oy ?? spec?.y ?? slotCfg?.oy ?? 0),
    anchorUsed: null,
  };
}

export function inferAnchorForSlot(
  slot: string,
  width: number,
  height: number,
  relX: number,
  relY: number,
): string {
  if (slot === "acc_back") {
    if ((width >= 10 && height >= 14 && relX < -6) || height > width * 1.4) return "back_diag";
    return "back_center";
  }
  if (slot === "headwear" && height <= 6 && relY >= -3) return "head_brow";
  return SLOT_DEFAULT_ANCHOR[slot] || "head_center";
}

export function formatIsolatedRefForPrompt(isolatedText: string): string {
  const raw = String(isolatedText || "").trim();
  if (!raw) return "";
  return raw
    .split(/\r?\n/)
    .map((line) => {
      const t = line.trim();
      if (!t.startsWith("=== [SLOT:")) return line;
      const inner = t.replace(/^===\s*\[/, "").replace(/\]\s*===$/, "");
      const getF = (k: string): string => {
        const m = inner.match(new RegExp(`${k}:\\s*([^|\\]]+)`));
        return m?.[1] ? m[1].trim() : "";
      };
      const slot = getF("SLOT") || "accessory";
      const size = getF("size");
      const anchor = getF("anchor") || SLOT_DEFAULT_ANCHOR[slot] || "head_center";
      const desc = getF("desc");
      const keep = [`SLOT: ${slot}`];
      if (size) keep.push(`size: ${size}`);
      keep.push(`anchor: ${anchor}`);
      if (desc) keep.push(`desc: ${desc}`);
      return `=== [${keep.join(" | ")}] ===`;
    })
    .join("\n");
}

export const DEFAULT_RULE_PROFILE: Readonly<SemanticRuleProfile> = Object.freeze({
  schema: "MVU_SEMANTIC_RULE_V1",
  id: "cq_master_1d_v35",
  label: "《克鲁塞德战记》(CQ) 1D/Unified32 语义像素规范 v3.5",
  facing: "right",
  alphabet: {
    empty: ".",
    highlight: "W",
    eyeWhite: "Y",
    ivory: "I",
    ink: "K",
    hair: ["H", "h", "d", "u"],
    garb: ["G", "g", "c", "b"],
    trim: ["T", "t", "r", "x"],
    metal: ["S", "M", "D", "O"],
    accent: ["A", "a", "v", "z"],
    skin: ["F", "f", "s", "k"],
    blush: ["P"],
    lip: ["L", "l"],
    eye: ["e", "q", "E"],
  },
  slots: {
    head_base: {
      label: "基础面容底模",
      socket: "torso.origin70",
      zIndex: 30,
      mode: "frozen_chassis",
      maxW: 12,
      maxH: 8,
      ox: 32,
      oy: 34,
      defaultAnchor: "head_center",
    },
    hair_back: {
      label: "头部后层",
      socket: "head_base.origin70",
      zIndex: 15,
      mode: "semantic_grid",
      maxW: 28,
      maxH: 25,
      ox: 20,
      oy: 26,
      defaultAnchor: "hair_nape",
    },
    hair_front: {
      label: "头部前层",
      socket: "head_base.origin70",
      zIndex: 40,
      mode: "semantic_grid",
      maxW: 22,
      maxH: 16,
      ox: 28,
      oy: 27,
      defaultAnchor: "hair_crown",
    },
    face_mask: {
      label: "面罩/护目层",
      socket: "head_base.origin70",
      zIndex: 44,
      mode: "semantic_grid",
      maxW: 16,
      maxH: 10,
      ox: 30,
      oy: 34,
      defaultAnchor: "face_mask",
    },
    headwear: {
      label: "头部外覆层",
      socket: "head_base.origin70",
      zIndex: 45,
      mode: "semantic_grid",
      maxW: 28,
      maxH: 22,
      ox: 23,
      oy: 22,
      defaultAnchor: "head_upper",
    },
    torso: {
      label: "躯干主体层",
      socket: "root",
      zIndex: 20,
      mode: "semantic_grid",
      maxW: 20,
      maxH: 13,
      ox: 30,
      oy: 42,
      defaultAnchor: "neck_top",
    },
    acc_back: {
      label: "后景附属层",
      socket: "torso.origin70",
      zIndex: 10,
      mode: "primitives_preferred",
      maxW: 36,
      maxH: 44,
      ox: 20,
      oy: 12,
      defaultAnchor: "back_center",
    },
    prop_front: {
      label: "前景手持层",
      socket: "torso.origin70",
      zIndex: 43,
      mode: "semantic_grid",
      maxW: 24,
      maxH: 28,
      ox: 42,
      oy: 30,
      defaultAnchor: "hand_right",
    },
    companion: {
      label: "侧向独立层",
      socket: "torso.origin70",
      zIndex: 42,
      mode: "semantic_grid",
      maxW: 20,
      maxH: 22,
      ox: 50,
      oy: 24,
      defaultAnchor: "side_right",
    },
    legs: {
      label: "下肢层",
      socket: "root",
      zIndex: 20,
      mode: "semantic_grid",
      maxW: 16,
      maxH: 8,
      ox: 30,
      oy: 46,
      defaultAnchor: "neck_top",
    },
    accessory: {
      label: "附加饰物层",
      socket: "torso.origin70",
      zIndex: 42,
      mode: "semantic_grid",
      maxW: 16,
      maxH: 16,
      ox: 28,
      oy: 28,
      defaultAnchor: "head_center",
    },
  },
  aesthetics: [
    "CQ 二头身灵魂与 3/4 非对称张力：底模为 3/4 朝右视角，头发/帽冠可向左侧后方饱满鼓起，帽檐/刘海/领口中心略向右偏，严禁画成扁平死板的正面左右对称方块。",
    '色块聚类（Cluster）与去锯齿（Anti-Jaggy）：用干净、成片的像素色块塑造饱满体积，杜绝孤立 1px 噪点与呆板阶梯锯齿；凡中空、环形、框架或分叉必须用 "." 保留清晰负空间。',
    '按材质区分描边（rimStyle）与顶光通透：头发与服饰优先 "cq_selout"（顶光亮沿通透不勒黑圈、暗底收深柔边），硬盔/重甲用 "hard"，白旗/羽翼/云雾/光效用 "none" 保留轻盈破边空气感。',
    "色相偏移 4 阶明暗与零死黑：禁用 #000000；主色/辅色/点缀色拉开明度与冷暖色相差，善用顶光弧高光带与跨层接触阴影（帽檐压额发、下颌压领口）顶出立体厚度。",
  ],
});

export const DEFAULT_ACCESSORY_SLOT: SemanticSlotConfig = {
  label: "附加饰物层",
  socket: "torso.origin70",
  zIndex: 42,
  mode: "semantic_grid",
  maxW: 16,
  maxH: 16,
  ox: 28,
  oy: 28,
  defaultAnchor: "head_center",
};

export function getSlotCfg(rp: SemanticRuleProfile, slotKey: string): SemanticSlotConfig {
  return rp.slots[slotKey] ?? rp.slots.accessory ?? DEFAULT_ACCESSORY_SLOT;
}

export function createRuleProfile(
  overrides?: SemanticRuleProfileOverrides | SemanticRuleProfile | null,
): SemanticRuleProfile {
  const base = cloneData<SemanticRuleProfile>(DEFAULT_RULE_PROFILE);
  if (!overrides || typeof overrides !== "object") return base;
  if (overrides.id) base.id = String(overrides.id);
  if (overrides.label) base.label = String(overrides.label);
  if (overrides.facing) base.facing = String(overrides.facing);
  if (overrides.alphabet && typeof overrides.alphabet === "object") {
    base.alphabet = Object.assign({}, base.alphabet, cloneData(overrides.alphabet));
  }
  if (overrides.slots && typeof overrides.slots === "object") {
    for (const [k, v] of Object.entries(overrides.slots)) {
      if (v && typeof v === "object") {
        const existing = base.slots[k] ?? DEFAULT_ACCESSORY_SLOT;
        base.slots[k] = Object.assign({}, existing, cloneData(v));
      }
    }
  }
  if (Array.isArray(overrides.aesthetics) && overrides.aesthetics.length) {
    base.aesthetics = overrides.aesthetics.map((x) => String(x));
  }
  return base;
}

export function exportVisibleRulesText(
  ruleProfile?: SemanticRuleProfileOverrides | SemanticRuleProfile | null,
  opts: { includeAesthetics?: boolean } = {},
): string {
  const rp = createRuleProfile(ruleProfile);
  const includeAesthetics = opts.includeAesthetics !== false;
  const lines = [
    `# ${rp.label} (${rp.id} · ${rp.schema})`,
    `朝向: ${rp.facing} | 定位模式: 语义锚点自动对齐（无需手算绝对坐标，仅按需提供微调 dx/dy ∈ -3..+3；眼区避让与行宽对齐均由编译器自动兜底）`,
    "## 语义通道字母表 (高光 -> 主色 -> 暗部 -> 柔边)",
    `- 结构: 透明='${rp.alphabet.empty}', 高光='${rp.alphabet.highlight}', 亮白='${rp.alphabet.ivory}', 深折痕='${rp.alphabet.ink}'`,
    `- hair(通道1)=${rp.alphabet.hair.join("/")} | garb(通道2)=${rp.alphabet.garb.join("/")} | trim(通道3)=${rp.alphabet.trim.join("/")}`,
    `- metal(通道4/冷调反光)=${rp.alphabet.metal.join("/")} | accent(通道5/高亮强调)=${rp.alphabet.accent.join("/")}`,
    `- skin=${rp.alphabet.skin.join("/")} | blush=${rp.alphabet.blush.join("/")} | lip=${rp.alphabet.lip.join("/")} | eye=${rp.alphabet.eye.join("/")}`,
    '## 相对方位锚点 (填在各部件的 "anchor" 字段，可配合 alignX/alignY 与 dx/dy 微调)',
    "- head_top(头顶最高点) | head_upper(帽檐紧贴额线) | head_brow(眉额/护目镜) | head_full(全覆头盔包至下巴) | face_mask(下半脸面罩/呼吸阀) | head_center(头部中心)",
    "- hair_crown(头部前上层) | hair_nape(头部后下层) | neck_top(颈部躯干起点)",
    "- back_center(背部居中) | back_diag(背部左上斜向起点)",
    "- hand_left / hand_right(躯干左/右前景点) | side_left / side_right(左/右独立空间点)",
    "## 隔离槽位与默认锚点",
  ];
  for (const [k, s] of Object.entries(rp.slots)) {
    const defAnc = s.defaultAnchor || SLOT_DEFAULT_ANCHOR[k] || "head_center";
    lines.push(
      `- ${k} (${s.label}): z=${s.zIndex}, 默认anchor="${defAnc}", 建议规模约 ${s.maxW}×${s.maxH} 以内`,
    );
  }
  if (includeAesthetics) {
    lines.push("## 美学硬约束");
    rp.aesthetics.forEach((a, i) => lines.push(`${i + 1}. ${a}`));
  }
  return lines.join("\n");
}

export const SHADE_CHANNELS: readonly ShadeChannelDef[] = [
  { hi: "H", mid: "h", dark: "d", rim: "u" },
  { hi: "G", mid: "g", dark: "c", rim: "b" },
  { hi: "T", mid: "t", dark: "r", rim: "x" },
  { hi: "S", mid: "M", dark: "D", rim: "O" },
  { hi: "A", mid: "a", dark: "v", rim: "z" },
];

export const TOKEN_TO_RIM: Readonly<Record<string, string>> = Object.freeze({
  H: "u",
  h: "u",
  d: "u",
  u: "u",
  G: "b",
  g: "b",
  c: "b",
  b: "b",
  T: "x",
  t: "x",
  r: "x",
  x: "x",
  S: "O",
  M: "O",
  D: "O",
  O: "O",
  A: "z",
  a: "z",
  v: "z",
  z: "z",
  F: "s",
  f: "s",
  s: "k",
  k: "k",
  W: "M",
  I: "M",
  Y: "D",
  K: "K",
  P: "s",
  L: "l",
  l: "k",
});

export const TOKEN_TO_TOP_SOFT_RIM: Readonly<Record<string, string>> = Object.freeze({
  H: "d",
  G: "c",
  T: "r",
  S: "M",
  A: "v",
  W: "Y",
  I: "Y",
});

export const AO_STEP_DOWN: Readonly<Record<string, string>> = Object.freeze({
  H: "h",
  h: "d",
  d: "u",
  G: "g",
  g: "c",
  c: "b",
  T: "t",
  t: "r",
  r: "x",
  S: "M",
  M: "D",
  D: "O",
  A: "a",
  a: "v",
  v: "z",
  F: "f",
  f: "s",
  W: "I",
  I: "Y",
  P: "f",
});

/** 归一化常见顺手写法（如小写 m -> 金属主色 M，空格 -> 透明符） */

export const SEMANTIC_WORD_TO_TOKEN: Readonly<Record<string, string>> = Object.freeze({
  empty: ".",
  none: ".",
  transparent: ".",
  erase: ".",
  clear: ".",
  hair: "h",
  hair_hi: "H",
  hair_dark: "d",
  hair_rim: "u",
  garb: "g",
  cloth: "g",
  coat: "g",
  garb_hi: "G",
  garb_dark: "c",
  garb_rim: "b",
  trim: "t",
  gold: "t",
  brass: "t",
  trim_hi: "T",
  trim_dark: "r",
  metal: "M",
  steel: "M",
  silver: "S",
  iron: "D",
  accent: "a",
  glow: "A",
  gem: "a",
  skin: "F",
  blush: "P",
  lip: "L",
  eye: "e",
  white: "W",
  highlight: "W",
  ivory: "I",
  black: "K",
  ink: "K",
  dark: "K",
});

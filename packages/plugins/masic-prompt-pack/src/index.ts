import type { MvuPromptPack, MvuPromptSection } from "@mvu/protocol";
import {
  VERBATIM_MVU_DSL_CORE,
  VERBATIM_MVU_DSL_EXT_COMBAT,
  VERBATIM_MVU_DSL_EXT_ITEMS,
  VERBATIM_MVU_GM_CORE,
  VERBATIM_MVU_GM_EXT_COMBAT,
  VERBATIM_MVU_GM_EXT_ITEMS,
  VERBATIM_SIGNATURES,
  VERBATIM_SUBAPI_ANOMALY_PATCH_PROMPT,
  VERBATIM_SUBAPI_CHARTER_PROMPT,
  VERBATIM_SUBAPI_TAIL_LOCK_PROMPT,
} from "./verbatimAssets.js";

export type { VerbatimAssetSignature } from "./verbatimAssets.js";
export {
  VERBATIM_MVU_GM_CORE,
  VERBATIM_MVU_GM_EXT_COMBAT,
  VERBATIM_MVU_GM_EXT_ITEMS,
  VERBATIM_MVU_DSL_CORE,
  VERBATIM_MVU_DSL_EXT_COMBAT,
  VERBATIM_MVU_DSL_EXT_ITEMS,
  VERBATIM_SUBAPI_CHARTER_PROMPT,
  VERBATIM_SUBAPI_ANOMALY_PATCH_PROMPT,
  VERBATIM_SUBAPI_TAIL_LOCK_PROMPT,
  VERBATIM_SIGNATURES,
};

export const MASIC_MAIN_GM_PACK_ID = "masic-v810-main-gm" as const;
export const MASIC_SUBAPI_PACK_ID = "masic-v810-subapi" as const;

export const MASIC_V810_MAIN_GM_SECTIONS: readonly MvuPromptSection[] = [
  {
    id: "masic:gm:core",
    target: "main_gm",
    role: "gm_rule",
    title: "[MVU_GM_CORE] 通用裁决、事实锚点与面板协议 (UID=1)",
    description: "主 AI 静态缓存 · Order 80 · 关联 mvu-base 模块，一字不改",
    defaultEnabled: true,
    order: 80,
    linkedPluginId: "mvu-base",
    content: VERBATIM_MVU_GM_CORE,
  },
  {
    id: "masic:gm:combat",
    target: "main_gm",
    role: "gm_rule",
    title: "[MVU_GM_EXT_战斗] 战斗与成长裁决包 (UID=2)",
    description: "主 AI 静态缓存 · Order 90 · 随 d20-combat 模块联动启停，一字不改",
    defaultEnabled: true,
    order: 90,
    linkedPluginId: "d20-combat",
    content: VERBATIM_MVU_GM_EXT_COMBAT,
  },
  {
    id: "masic:gm:items",
    target: "main_gm",
    role: "gm_rule",
    title: "[MVU_GM_EXT_器物经济] 器物、词条与经济裁决包 (UID=3)",
    description: "主 AI 静态缓存 · Order 95 · 随 items-economy 模块联动启停，一字不改",
    defaultEnabled: true,
    order: 95,
    linkedPluginId: "items-economy",
    content: VERBATIM_MVU_GM_EXT_ITEMS,
  },
];

export const MASIC_V810_SUBAPI_SECTIONS: readonly MvuPromptSection[] = [
  {
    id: "masic:subapi:charter",
    target: "sub_api",
    role: "charter",
    slot: "slot1_head",
    title: "槽位1 · 原生核心编译器宪章 (DEFAULT_CHARTER_PROMPT)",
    description: "副 AI 静态前缀宪章，一字不改（可自定义编辑与一键还原）",
    defaultEnabled: true,
    order: 10,
    content: VERBATIM_SUBAPI_CHARTER_PROMPT,
  },
  {
    id: "masic:dsl:core",
    target: "sub_api",
    role: "dsl_rule",
    slot: "slot1_head",
    title: "[MVU_DSL_CORE] 通用变量编译法典 (UID=4)",
    description: "副 AI 专用编译法典 · Order 110 · 关联 mvu-base，一字不改",
    defaultEnabled: true,
    order: 110,
    linkedPluginId: "mvu-base",
    content: VERBATIM_MVU_DSL_CORE,
  },
  {
    id: "masic:dsl:combat",
    target: "sub_api",
    role: "dsl_rule",
    slot: "slot1_head",
    title: "[MVU_DSL_EXT_战斗] 战斗与成长编译包 (UID=5)",
    description: "副 AI 专用编译包 · Order 120 · 随 d20-combat 联动启停，一字不改",
    defaultEnabled: true,
    order: 120,
    linkedPluginId: "d20-combat",
    content: VERBATIM_MVU_DSL_EXT_COMBAT,
  },
  {
    id: "masic:dsl:items",
    target: "sub_api",
    role: "dsl_rule",
    slot: "slot1_head",
    title: "[MVU_DSL_EXT_器物经济] 器物、词条与经济编译包 (UID=6)",
    description: "副 AI 专用编译包 · Order 125 · 随 items-economy 联动启停，一字不改",
    defaultEnabled: true,
    order: 125,
    linkedPluginId: "items-economy",
    content: VERBATIM_MVU_DSL_EXT_ITEMS,
  },
  {
    id: "masic:subapi:anomaly_patch",
    target: "sub_api",
    role: "anomaly_patch",
    slot: "slot2_after_dsl",
    title: "槽位2 · 原生离谱/异质造物坍缩补丁 (DEFAULT_ANOMALY_PATCH_PROMPT)",
    description: "副 AI 法典后静态补丁，一字不改（可自定义编辑与一键还原）",
    defaultEnabled: true,
    order: 200,
    content: VERBATIM_SUBAPI_ANOMALY_PATCH_PROMPT,
  },
  {
    id: "masic:subapi:tail_lock",
    target: "sub_api",
    role: "tail_lock",
    slot: "slot4_tail",
    title: "槽位4 · 原生贴脸尾锚锁 (DEFAULT_TAIL_LOCK_PROMPT)",
    description: "副 AI 绝对末尾尾锚锁，一字不改（可自定义编辑与一键还原）",
    defaultEnabled: true,
    order: 400,
    content: VERBATIM_SUBAPI_TAIL_LOCK_PROMPT,
  },
];

export const MASIC_V810_MAIN_GM_PACK: MvuPromptPack = {
  packId: MASIC_MAIN_GM_PACK_ID,
  version: "8.1.0",
  displayName: "Masic v8.1.0 主 AI 规则包（原版一字不改）",
  description:
    "包含原版 UID=1/2/3 主 AI 裁决与面板协议，独立可开关、可编辑、可一键还原或完全让位于酒馆外部世界书。",
  sections: MASIC_V810_MAIN_GM_SECTIONS,
};

export const MASIC_V810_SUBAPI_PACK: MvuPromptPack = {
  packId: MASIC_SUBAPI_PACK_ID,
  version: "8.1.0",
  displayName: "Masic v8.1.0 副 AI 编译与宪章包（原版一字不改）",
  description:
    "包含原版 UID=4/5/6 变量编译法典及原生 3 套副 AI 编译器提示词（宪章/坍缩补丁/尾锚锁），支持双轨解析与自由编排。",
  sections: MASIC_V810_SUBAPI_SECTIONS,
};

export const MASIC_V810_PROMPT_PACKS: readonly MvuPromptPack[] = [
  MASIC_V810_MAIN_GM_PACK,
  MASIC_V810_SUBAPI_PACK,
];

export { createMasicDslRoutes } from "./masicDslRoutes.js";

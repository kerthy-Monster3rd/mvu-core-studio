import type { MvuModuleManifest } from "@mvu/protocol";

export const MODULE_ID = "memory-codex" as const;
export const MODULE_VERSION = "1.0.0" as const;
export const MODULE_SCHEMA_VERSION = 1 as const;

export const MODULE_MANIFEST: MvuModuleManifest = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: true,
  defaultEnabled: true,
  order: 50,
  displayName: "剧情记忆库范本 (Memory Codex)",
  description:
    "标准 V2 剧情记忆插件范本：按回合摘要沉淀、重要度驱逐上限、最近窗口常驻摘要与关键词/置顶按需召回。",
};

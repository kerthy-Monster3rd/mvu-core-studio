import type { MvuModuleManifest } from "@mvu/protocol";

export const MODULE_ID = "atlas" as const;
export const MODULE_VERSION = "1.0.0" as const;
export const MODULE_SCHEMA_VERSION = 1 as const;

export const MODULE_MANIFEST: MvuModuleManifest = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: true,
  defaultEnabled: true,
  order: 40,
  displayName: "HD-2D 地图与角色志 (Atlas)",
  description:
    "拓扑节点自动布点、群系与危险度推断、角色微雕卡与编年史（含 pendingLore 队列）及 [LOC_*]/[CHAR_*] 动态 Codex 召回。",
  customViewSlots: ["drawer_tab"],
};

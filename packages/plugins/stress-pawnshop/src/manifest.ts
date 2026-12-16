import type { MvuModuleManifest } from "@mvu/protocol";

export const MODULE_ID = "stress-pawnshop" as const;
export const MODULE_VERSION = "0.1.0" as const;
export const MODULE_SCHEMA_VERSION = 1 as const;

export const MODULE_MANIFEST: MvuModuleManifest = {
  scope: "hub",
  criticality: "optional",
  extractionMode: "none",
  toggleable: true,
  defaultEnabled: true,
  order: 110,
  displayName: "当铺收纳",
  description: "大本营 0-Token 模拟经营当铺验证模块（切入副本自动休眠）。",
};

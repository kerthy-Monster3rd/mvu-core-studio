import type { MvuModuleManifest } from "@mvu/protocol";

export const MODULE_ID = "stress-crafting" as const;
export const MODULE_VERSION = "0.1.0" as const;
export const MODULE_SCHEMA_VERSION = 1 as const;

export const MODULE_MANIFEST: MvuModuleManifest = {
  scope: "hub",
  criticality: "optional",
  extractionMode: "none",
  toggleable: true,
  defaultEnabled: true,
  order: 115,
  displayName: "生存合成建造",
  description: "大本营 0-Token 配方合成与 ColdBlobRef 大网格建造验证模块。",
};

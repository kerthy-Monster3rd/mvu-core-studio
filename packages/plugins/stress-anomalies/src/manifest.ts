import type { MvuModuleManifest } from "@mvu/protocol";

export const MODULE_ID = "stress-anomalies" as const;
export const MODULE_VERSION = "0.1.0" as const;
export const MODULE_SCHEMA_VERSION = 1 as const;

export const MODULE_MANIFEST: MvuModuleManifest = {
  scope: "realm",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: true,
  defaultEnabled: true,
  order: 120,
  displayName: "规则怪谈副本",
  description: "仅在动态副本作用域激活的规则怪谈与 D20 禁忌豁免验证模块。",
};

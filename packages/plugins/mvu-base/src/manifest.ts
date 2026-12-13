import type { MvuModuleManifest } from "@mvu/protocol";

export const MODULE_ID = "mvu-base" as const;
export const MODULE_VERSION = "1.0.0" as const;
export const MODULE_SCHEMA_VERSION = 1 as const;

export const MODULE_MANIFEST: MvuModuleManifest = {
  scope: "global",
  criticality: "critical",
  extractionMode: "subapi",
  toggleable: false,
  defaultEnabled: true,
  order: 10,
  displayName: "MVU Base Core",
  description:
    "Universal Masic v8.1.0 core ruleset: fixed/flat containers, 5-atom collapse, dual-track task clocks, baseline collapse loop, hard tail-tags, and NPC roster/lore."
};

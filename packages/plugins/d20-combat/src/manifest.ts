import type { MvuModuleManifest } from "@mvu/protocol";

export const MODULE_ID = "d20-combat" as const;
export const MODULE_VERSION = "1.0.0" as const;
export const MODULE_SCHEMA_VERSION = 1 as const;

export const MODULE_MANIFEST: MvuModuleManifest = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: true,
  defaultEnabled: true,
  order: 20,
  displayName: "D20 Combat & Progression",
  description:
    "Masic v8.1.0 D20 combat, AC/DC derivation, shield/vehicle absorption, 20-level EXP progression, swarm collapse, and short/long rest mechanics.",
  denoiseRules: [
    { tagName: "fight", minDepth: 4, mode: "collapse", placeholder: "[战斗演出已折叠]" },
  ],
};

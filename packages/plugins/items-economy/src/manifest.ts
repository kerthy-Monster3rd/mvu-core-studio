import type { MvuModuleManifest } from "@mvu/protocol";

export const MODULE_ID = "items-economy" as const;
export const MODULE_VERSION = "1.0.0" as const;
export const MODULE_SCHEMA_VERSION = 1 as const;

export const MODULE_MANIFEST: MvuModuleManifest = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: true,
  defaultEnabled: true,
  order: 30,
  displayName: "Items, Artifact Codex & Economy",
  description:
    "Masic v8.1.0 five-tier quality scale, artifact codex, carrier-depletion rule cleanup (物失规消), half-price trade conservation, and deterministic crafting.",
};

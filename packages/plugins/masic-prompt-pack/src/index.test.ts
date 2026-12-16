import { describe, it, expect } from "vitest";
import {
  MASIC_V810_MAIN_GM_PACK,
  MASIC_V810_SUBAPI_PACK,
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
} from "./index.js";

function computeFnv1a(str: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

describe("@mvu/plugin-masic-prompt-pack verbatim integrity", () => {
  it("preserves all 9 legacy v8.1.0 assets byte-for-byte with zero truncation", () => {
    const entries: ReadonlyArray<readonly [string, string]> = [
      ["MVU_GM_CORE", VERBATIM_MVU_GM_CORE],
      ["MVU_GM_EXT_COMBAT", VERBATIM_MVU_GM_EXT_COMBAT],
      ["MVU_GM_EXT_ITEMS", VERBATIM_MVU_GM_EXT_ITEMS],
      ["MVU_DSL_CORE", VERBATIM_MVU_DSL_CORE],
      ["MVU_DSL_EXT_COMBAT", VERBATIM_MVU_DSL_EXT_COMBAT],
      ["MVU_DSL_EXT_ITEMS", VERBATIM_MVU_DSL_EXT_ITEMS],
      ["SUBAPI_CHARTER_PROMPT", VERBATIM_SUBAPI_CHARTER_PROMPT],
      ["SUBAPI_ANOMALY_PATCH_PROMPT", VERBATIM_SUBAPI_ANOMALY_PATCH_PROMPT],
      ["SUBAPI_TAIL_LOCK_PROMPT", VERBATIM_SUBAPI_TAIL_LOCK_PROMPT],
    ];

    for (const [key, content] of entries) {
      const sig = VERBATIM_SIGNATURES[key];
      expect(sig, `Missing signature for ${key}`).toBeDefined();
      expect(content.length).toBe(sig?.length);
      expect(computeFnv1a(content)).toBe(sig?.fnv1a);
    }
  });

  it("strictly separates Main AI (main_gm) and Sub-API (sub_api) prompt packs", () => {
    expect(MASIC_V810_MAIN_GM_PACK.sections).toHaveLength(3);
    expect(MASIC_V810_MAIN_GM_PACK.sections.every((s) => s.target === "main_gm")).toBe(true);

    expect(MASIC_V810_SUBAPI_PACK.sections).toHaveLength(6);
    expect(MASIC_V810_SUBAPI_PACK.sections.every((s) => s.target === "sub_api")).toBe(true);

    // Ensure combat & items sections stay linked to their corresponding toggleable plugins
    const combatGm = MASIC_V810_MAIN_GM_PACK.sections.find((s) => s.id === "masic:gm:combat");
    const combatDsl = MASIC_V810_SUBAPI_PACK.sections.find((s) => s.id === "masic:dsl:combat");
    expect(combatGm?.linkedPluginId).toBe("d20-combat");
    expect(combatDsl?.linkedPluginId).toBe("d20-combat");
  });
});

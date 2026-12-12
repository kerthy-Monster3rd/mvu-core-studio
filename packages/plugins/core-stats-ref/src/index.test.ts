import { describe, it, expect } from "vitest";
import { createCoreStatsRefPlugin } from "./index.js";

describe("@mvu/plugin-core-stats-ref", () => {
  it("reduces stats and triggers derived encumbered tag when load exceeds maxLoad", () => {
    const plugin = createCoreStatsRefPlugin();
    const init = plugin.initialState();
    const world = { worldId: "w1", characterId: "c1", loreEntries: [] };

    const validated = plugin.extractionSpec.validate({ hpDelta: -15, loadDelta: 55 });
    expect(validated.ok).toBe(true);
    if (!validated.ok) return;

    const next = plugin.reduce(init, validated.value, world);
    expect(next.hp).toBe(85);
    expect(next.load).toBe(55);
    expect(next.encumbered).toBe(true);
    expect(plugin.formatSummary(next)).toContain("[ENCUMBERED]");
  });
});

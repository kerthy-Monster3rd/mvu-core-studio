import { describe, it, expect } from "vitest";
import {
  CORE_STATS_INVENTORY_CAP,
  CORE_STATS_RELATIONSHIPS_CAP,
  CORE_STATS_SCHEMA_VERSION,
  createCoreStatsRefPlugin,
} from "./index.js";

const world = { worldId: "w1", characterId: "c1", loreEntries: [] };

describe("@mvu/plugin-core-stats-ref", () => {
  it("reduces stats and triggers derived encumbered tag when load exceeds maxLoad", () => {
    const plugin = createCoreStatsRefPlugin();
    const init = plugin.initialState();

    const validated = plugin.extractionSpec.validate({ hpDelta: -15, loadDelta: 55 });
    expect(validated.ok).toBe(true);
    if (!validated.ok) return;

    const next = plugin.reduce(init, validated.value, world);
    expect(next.hp).toBe(85);
    expect(next.load).toBe(55);
    expect(next.encumbered).toBe(true);
    expect(plugin.formatSummary(next)).toContain("[ENCUMBERED]");
  });

  it("updates mp, stamina, gold, inventory (capped at 40), relationships (capped at 20), and emits postCommit cues", () => {
    const plugin = createCoreStatsRefPlugin();
    let state = plugin.initialState();

    const v1 = plugin.extractionSpec.validate({
      hpDelta: -85,
      mpDelta: -10,
      staminaDelta: -100,
      goldDelta: 250,
      loadDelta: 60,
      inventoryAdd: [
        { id: "potion", name: "Healing Potion", qty: 2, weight: 1 },
        { id: "sword", name: "Iron Sword", qty: 1, weight: 8 },
      ],
      relationshipDeltas: [
        { actorId: "aria", name: "Aria", affinityDelta: 35 },
        { actorId: "bandit", name: "Bandit", affinityDelta: -40 },
      ],
    });
    expect(v1.ok).toBe(true);
    if (!v1.ok) return;

    state = plugin.reduce(state, v1.value, world);
    expect(state.hp).toBe(15);
    expect(state.mp).toBe(40);
    expect(state.stamina).toBe(0);
    expect(state.gold).toBe(250);
    expect(state.encumbered).toBe(true);
    expect(state.criticalHp).toBe(true);
    expect(state.exhausted).toBe(true);
    expect(state.derivedTags).toEqual(["ENCUMBERED", "CRITICAL_HP", "EXHAUSTED"]);
    expect(state.inventory).toHaveLength(2);
    expect(state.relationships).toEqual([
      { actorId: "aria", name: "Aria", affinity: 35, tier: "friendly" },
      { actorId: "bandit", name: "Bandit", affinity: -40, tier: "hostile" },
    ]);

    const cues = plugin.postCommit?.({ "core-stats-ref": state }, world) ?? [];
    expect(cues).toHaveLength(3);
    expect(cues.map((c) => c.tone)).toEqual(["critical", "warning", "warning"]);

    // Enforce inventory cap = 40
    for (let batch = 0; batch < 5; batch++) {
      const adds = Array.from({ length: 10 }, (_, idx) => ({
        id: `item_${batch}_${idx}`,
        name: `Item ${batch}-${idx}`,
        qty: 1,
      }));
      const checked = plugin.extractionSpec.validate({ inventoryAdd: adds });
      expect(checked.ok).toBe(true);
      if (checked.ok) {
        state = plugin.reduce(state, checked.value, world);
      }
    }
    expect(state.inventory.length).toBe(CORE_STATS_INVENTORY_CAP);

    // Enforce relationships cap = 20
    for (let batch = 0; batch < 3; batch++) {
      const rels = Array.from({ length: 10 }, (_, idx) => ({
        actorId: `npc_${batch}_${idx}`,
        name: `NPC ${batch}-${idx}`,
        affinityDelta: 10,
      }));
      const checked = plugin.extractionSpec.validate({ relationshipDeltas: rels });
      expect(checked.ok).toBe(true);
      if (checked.ok) {
        state = plugin.reduce(state, checked.value, world);
      }
    }
    expect(state.relationships.length).toBe(CORE_STATS_RELATIONSHIPS_CAP);
  });

  it("migrates v1 state to v2 cleanly and rejects invalid deltas", () => {
    const plugin = createCoreStatsRefPlugin();
    expect(plugin.schemaVersion).toBe(CORE_STATS_SCHEMA_VERSION);

    const migrated = plugin.migrate(
      { hp: 60, maxHp: 100, load: 55, maxLoad: 50, encumbered: true },
      1,
    );
    expect(migrated.hp).toBe(60);
    expect(migrated.mp).toBe(50);
    expect(migrated.encumbered).toBe(true);
    expect(migrated.inventory).toEqual([]);
    expect(migrated.relationships).toEqual([]);

    const fallback = plugin.migrate("corrupted", 1);
    expect(fallback.hp).toBe(100);

    expect(plugin.extractionSpec.validate({ hpDelta: Number.NaN }).ok).toBe(false);
    expect(plugin.extractionSpec.validate({ goldDelta: 9_999_999 }).ok).toBe(false);
    expect(plugin.extractionSpec.validate({ inventoryAdd: "not-array" }).ok).toBe(false);
  });
});

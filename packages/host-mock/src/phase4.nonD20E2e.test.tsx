import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CORE_DOMAIN_EVENTS } from "@mvu/protocol";
import {
  createKernelEngine,
  formatPreRolledDicePool,
  generatePreRolledDicePool,
  mergeDicePoolSpecs,
  validatePluginEventGraph,
} from "@mvu/kernel";
import { compileUpdateVariableDslToDeltas } from "@mvu/subapi";
import { RichMessageContent, createStructuredTagRegistry } from "@mvu/ui";
import { COC_SANITY_PLUGIN_ID, createCocSanityPlugin } from "@mvu/plugin-core-stats-ref";
import type { CocSanityState } from "@mvu/plugin-core-stats-ref";
import { createD20CombatPlugin } from "@mvu/plugin-d20-combat";

describe("Phase 4 · End-to-End Non-D20 Heterogeneous Numerical System (Zero Core Edits)", () => {
  it("runs COC d100 Sanity end-to-end across DicePool, DSL Router, Kernel Realm hot-switch, Events, and UI Tag Socket", () => {
    const cocPlugin = createCocSanityPlugin();
    const d20Plugin = createD20CombatPlugin();

    // 1. Static event graph validation with clock emitter + resource observer
    const graphReport = validatePluginEventGraph([
      { id: "clock-driver", manifest: { emits: [CORE_DOMAIN_EVENTS.CLOCK_TICK] } },
      { id: cocPlugin.id, ...(cocPlugin.manifest ? { manifest: cocPlugin.manifest } : {}) },
      { id: "hud-observer", manifest: { listens: [CORE_DOMAIN_EVENTS.RESOURCE_CHANGED] } },
    ]);
    expect(graphReport.ok).toBe(true);
    expect(graphReport.cycles).toHaveLength(0);
    expect(graphReport.orphanEvents).toHaveLength(0);

    // 2. Per-plugin DicePoolSpec produces d100 + custom dice with ZERO D20 / damage dice
    const mergedSpec = mergeDicePoolSpecs([cocPlugin.manifest?.dicePoolSpec]);
    const dicePool = generatePreRolledDicePool({
      turnUid: "turn_arkham_01",
      swipeUid: "swipe_arkham_01",
      ...mergedSpec,
    });
    expect(dicePool.d20).toHaveLength(0);
    expect(dicePool.d100).toHaveLength(4);
    expect(dicePool.damageDice.d6).toHaveLength(0);
    const formattedDice = formatPreRolledDicePool(dicePool);
    expect(formattedDice).not.toContain("d20:");
    expect(formattedDice).toContain("d100:");
    expect(formattedDice).toContain("penalty_d10=");
    expect(formattedDice).toContain("san_d4=");

    // 3. Pluggable zero-eval DSL router compiles custom _.san() & 理智.* paths directly into coc-sanity delta
    const subApiOutput = [
      "<UpdateVariable>",
      "_.san(-6, '目睹阿卡姆地下祭坛')",
      "_.add('理智.克苏鲁神话', 5)",
      "</UpdateVariable>",
    ].join("\n");
    const compiled = compileUpdateVariableDslToDeltas(
      subApiOutput,
      cocPlugin.dslRoute ? [cocPlugin.dslRoute] : [],
    );
    expect(compiled.found).toBe(true);
    expect(compiled.deltas[COC_SANITY_PLUGIN_ID]).toEqual({
      sanityDelta: -6,
      reason: "目睹阿卡姆地下祭坛",
      mythosDelta: 5,
    });

    // 4. Kernel Engine + Realm hot-switching (Hub D20 <-> Arkham COC d100)
    const engine = createKernelEngine({
      world: {
        worldId: "world-phase4",
        characterId: "investigator-01",
        loreEntries: [],
      },
    });
    engine.registerPlugin(d20Plugin);
    engine.registerPlugin(cocPlugin);

    // In Hub: d20-combat is active (global), coc-sanity sleeps (realm-scoped -> 0 tokens)
    expect(engine.getActivePluginIds()).toContain("d20-combat");
    expect(engine.getActivePluginIds()).not.toContain(COC_SANITY_PLUGIN_ID);

    // Enter Arkham Realm: d20-combat sleeps (0 tokens), coc-sanity wakes up!
    engine.enterRealm({
      realmId: "arkham-1926",
      name: "阿卡姆 1926",
      kind: "realm",
      createdAtMs: 1_700_000_000_000,
      disabledModuleIds: ["d20-combat"],
      enabledModuleIds: [COC_SANITY_PLUGIN_ID],
    });

    expect(engine.getActivePluginIds()).toContain(COC_SANITY_PLUGIN_ID);
    expect(engine.getActivePluginIds()).not.toContain("d20-combat");

    const arkhamCtx = engine.assembleContext({
      baseEnvelope: null,
      turnUid: "turn_arkham_01",
      swipeUid: "swipe_arkham_01",
      queryText: "理智 疯狂",
      includePluginGmPrompts: true,
    });
    expect(arkhamCtx.layerA.text).toContain("COC d100 理智规则");

    // Commit DSL-compiled delta to coc-sanity namespace
    const commitRes = engine.commitTurn({
      turnUid: "turn_arkham_01",
      swipeUid: "swipe_arkham_01",
      content: "你在地下祭坛目睹了不可名状的雕像。",
      updatedAtMs: 1_700_000_001_000,
      ancestorState: null,
      rawDeltas: compiled.deltas,
    });
    expect(commitRes.status).toBe("committed");
    expect(commitRes.envelope).not.toBeNull();
    if (!commitRes.envelope) return;

    const afterDsl = commitRes.envelope.namespaces[COC_SANITY_PLUGIN_ID] as CocSanityState;
    expect(afterDsl.san).toBe(59); // 65 - 6
    expect(afterDsl.mythos).toBe(5);
    expect(afterDsl.maxSan).toBe(94); // 99 - 5
    expect(afterDsl.madness).toBe("临时疯狂(急性发作)");
    expect(afterDsl.madnessRoundsRemaining).toBe(3);

    // Dispatch deterministic d100 sanity_check action
    const actionRes = engine.dispatchAction({
      pluginId: COC_SANITY_PLUGIN_ID,
      actionType: "sanity_check",
      params: { passLoss: 1, failLoss: 4, reason: "阅读死灵之书残页" },
      baseEnvelope: commitRes.envelope,
      baseTurnUid: "turn_arkham_01",
      baseSwipeUid: "swipe_arkham_01",
      nowMs: 1_700_000_002_000,
    });
    expect(actionRes.ok).toBe(true);
    expect(actionRes.emittedFacts.length).toBeGreaterThanOrEqual(1);
    expect(actionRes.emittedFacts[0]?.summary).toContain("d100=");
    expect(
      actionRes.emittedEvents.some((e) => e.type === CORE_DOMAIN_EVENTS.RESOURCE_CHANGED),
    ).toBe(true);

    // Tick logical clock by 3 turns -> temporary madness decays to null
    const tickRes = engine.tickClock({
      payload: { turnsDelta: 3, reason: "熬过黑夜" },
      baseEnvelope: commitRes.envelope,
      baseTurnUid: "turn_arkham_01",
      baseSwipeUid: "swipe_arkham_01",
      nowMs: 1_700_000_003_000,
    });
    expect(tickRes.ok).toBe(true);
    const afterTick = tickRes.draftNamespaces[COC_SANITY_PLUGIN_ID] as CocSanityState;
    expect(afterTick.madness).toBeNull();
    expect(afterTick.madnessRoundsRemaining).toBe(0);

    // Exit Realm back to Hub -> d20-combat resumes while coc-sanity sleeps (0 tokens)
    engine.exitRealm();
    expect(engine.getActivePluginIds()).toContain("d20-combat");
    expect(engine.getActivePluginIds()).not.toContain(COC_SANITY_PLUGIN_ID);

    // 5. UI StructuredTagRenderer renders custom <sanity_check> tag with zero edits to @mvu/ui
    const tagRegistry = createStructuredTagRegistry([
      {
        id: "coc-sanity-tag-renderer",
        tagName: "sanity_check",
        title: "理智检定",
        render: (raw) => (
          <div className="mvu-tag-frame" data-coc-card="sanity">
            <span>SAN CHECK · {raw}</span>
          </div>
        ),
      },
    ]);
    const html = renderToStaticMarkup(
      <RichMessageContent
        text={`<sanity_check>d100 vs SAN ${afterTick.san}/${afterTick.maxSan} | 清醒</sanity_check>`}
        customTagRenderers={tagRegistry.list()}
      />,
    );
    expect(html).toContain('data-mvu-custom-tag="sanity_check"');
    expect(html).toContain('data-coc-card="sanity"');
    expect(html).toContain(`SAN ${afterTick.san}/${afterTick.maxSan}`);
  });
});

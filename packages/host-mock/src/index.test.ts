import { importCharacterCardJson, importWorldbookJson } from "@mvu/importer-st";
import { describe, it, expect } from "vitest";
import type { MvuPlugin, SchedulerLike } from "@mvu/protocol";
import { buildIsolatedWorldDomain } from "@mvu/kernel";
import { createCoreStatsRefPlugin } from "@mvu/plugin-core-stats-ref";
import { createNeutralCardStageRenderer, createStageRendererRegistry } from "@mvu/ui";
import {
  BUILTIN_SAMPLE_CARD_JSON,
  BUILTIN_SAMPLE_WORLDBOOK_JSON,
  CUE_TIMELINE_STAGE_RENDERER_ID,
  QUEST_LOG_DEMO_PLUGIN_ID,
  createCueTimelineStageRenderer,
  createMockHostAdapter,
  createMockScenarioController,
  createQuestLogDemoPlugin,
  runPluginConformanceSuite,
} from "./index.js";

function createControllableScheduler() {
  let nowMs = 10_000;
  let nextId = 1;
  const timers = new Map<number, { readonly dueAt: number; readonly cb: () => void }>();

  const scheduler: SchedulerLike = {
    now: () => nowMs,
    setTimeout(cb: () => void, delayMs: number): unknown {
      const id = nextId++;
      timers.set(id, { dueAt: nowMs + Math.max(0, delayMs), cb });
      return id;
    },
    clearTimeout(handle: unknown): void {
      if (typeof handle === "number") {
        timers.delete(handle);
      }
    },
  };

  async function advanceBy(ms: number): Promise<void> {
    const target = nowMs + ms;
    while (true) {
      let earliestId: number | null = null;
      let earliestDue = target + 1;
      for (const [id, t] of timers.entries()) {
        if (t.dueAt <= target && t.dueAt < earliestDue) {
          earliestDue = t.dueAt;
          earliestId = id;
        }
      }
      if (earliestId === null) break;
      const entry = timers.get(earliestId);
      timers.delete(earliestId);
      if (entry) {
        nowMs = entry.dueAt;
        entry.cb();
        await Promise.resolve();
        await Promise.resolve();
      }
    }
    nowMs = target;
    await Promise.resolve();
  }

  return { scheduler, advanceBy };
}

describe("@mvu/host-mock", () => {
  it("sets and clears prompt context cleanly on dispose", async () => {
    const host = createMockHostAdapter();
    host.setPromptContext("mvu_core_studio", "HP 100/100");
    expect(host.getSnapshot().promptContexts.get("mvu_core_studio")).toBe("HP 100/100");

    host.setPromptContext("mvu_core_studio", "");
    expect(host.getSnapshot().promptContexts.has("mvu_core_studio")).toBe(false);

    await host.saveChat();
    expect(host.getSnapshot().saveCount).toBe(1);

    host.dispose();
  });

  it("runs M2 offline scenario: stats/derived tags, think-noise cleaning, atomic sync_failed + skip-and-continue, diagnostics, swipe/delete rollback, edit->stale recompute", async () => {
    const host = createMockHostAdapter();
    const plugin = createCoreStatsRefPlugin();
    const scenario = createMockScenarioController({
      host,
      debounceMs: 600,
    });
    scenario.registerPlugin(plugin);

    // 1. Normal turn + derived tag trigger (heavy -> ENCUMBERED)
    const t1 = await scenario.submitAssistantTurn("Player lifts a heavy iron crate");
    expect(t1.status).toBe("committed");
    expect(t1.summary).toContain("[ENCUMBERED]");
    expect(t1.cues.some((c) => c.tags?.includes("ENCUMBERED"))).toBe(true);

    // 2. Dirty reply with <think> noise + unclosed <think> + brace-in-string
    const t2 = await scenario.submitAssistantTurn("Combat [think_noise]");
    expect(t2.status).toBe("committed");
    expect(t2.summary).toContain("HP 75/100");
    expect(t2.summary).toContain("Bag 2/40");

    // 3. Single-floor atomic failure -> sync_failed + diagnostic visible + next turn skips failed floor
    const t3 = await scenario.submitAssistantTurn("Corrupted output [break_json]");
    expect(t3.status).toBe("sync_failed");
    expect(scenario.getDiagnostics()).toHaveLength(1);
    expect(scenario.getDiagnostics()[0]?.failureKind).toBe("schema_invalid");

    // Next turn prompt context injects from nearest committed AI floor (t2: HP 75/100)
    const injectedBeforeT4 = scenario.preparePromptContext("normal");
    expect(injectedBeforeT4).toContain("HP 75/100");

    // Continuing chat after sync_failed commits cleanly from t2 baseline
    const t4 = await scenario.submitAssistantTurn("Rest and heal at camp");
    expect(t4.status).toBe("committed");
    expect(t4.summary).toContain("HP 95/100");

    // 4. Swipe rollback & delete floor rollback
    const swipe1 = await scenario.swipeAssistantFloor(t4.turnUid, "Alternative turn", {
      debounced: false,
    });
    expect(swipe1.status).toBe("committed");
    expect(swipe1.summary).toContain("HP 70/100");

    // Switch back to original swipe 0 of t4 -> restores HP 95/100
    const switched = scenario.switchFloorSwipe(t4.turnUid, t4.swipeUid);
    expect(switched?.status).toBe("committed");
    expect(scenario.getActiveSummary()).toContain("HP 95/100");

    // 5. Edit floor marks downstream stale & recompute restores committed
    scenario.editFloor(t2.turnUid, "Rest and heal after skirmish");
    const floorsAfterEdit = scenario.getFloors();
    expect(floorsAfterEdit[1]?.status).toBe("stale");
    expect(floorsAfterEdit[3]?.status).toBe("stale");

    const recomputed = await scenario.recomputeFloor(t2.turnUid);
    expect(recomputed.status).toBe("committed");
    expect(recomputed.summary).toContain("HP 100/100");

    // 6. Delete floor rolls back active summary
    scenario.deleteFloor(t4.turnUid);
    expect(scenario.getFloors()).toHaveLength(3);

    scenario.dispose();
  });

  it("debounces rapid swipes and idles with zero errors when plugins are uninstalled", async () => {
    const { scheduler, advanceBy } = createControllableScheduler();
    let requestCount = 0;
    const host = createMockHostAdapter({
      scheduler,
      responder: async (req) => {
        requestCount++;
        return {
          rawText: JSON.stringify({
            deltas: { "core-stats-ref": { hpDelta: req.userPrompt.includes("final") ? -12 : -1 } },
          }),
          channel: "mock",
        };
      },
    });

    const plugin = createCoreStatsRefPlugin();
    const scenario = createMockScenarioController({
      host,
      debounceMs: 600,
    });
    scenario.registerPlugin(plugin);

    const t1 = await scenario.submitAssistantTurn("Opening scene");
    expect(t1.status).toBe("committed");
    expect(requestCount).toBe(1);

    // Rapid swipes within 600ms debounce window
    const s1 = scenario.swipeAssistantFloor(t1.turnUid, "swipe draft 1", { debounced: true });
    await advanceBy(200);
    const s2 = scenario.swipeAssistantFloor(t1.turnUid, "swipe final", { debounced: true });

    const r1 = await s1;
    expect(r1.status).toBe("stale");

    await advanceBy(650);
    const r2 = await s2;
    expect(r2.status).toBe("committed");
    expect(r2.summary).toContain("HP 88/100");
    expect(requestCount).toBe(2);

    // Uninstall all plugins -> kernel idles with zero errors and zero sub-API calls
    scenario.unregisterPlugin(plugin.id);
    const idleTurn = await scenario.submitAssistantTurn("Story continues with no plugins");
    expect(idleTurn.status).toBe("committed");
    expect(idleTurn.subApiResult.ok).toBe(true);
    expect(requestCount).toBe(2);

    scenario.dispose();
  });

  it("runs M4 full loop: pure-data card/worldbook import -> isolated WorldDomain -> postCommit StageCue -> StageRenderer V1", async () => {
    const cardRes = importCharacterCardJson({
      spec: "chara_card_v3",
      data: { name: "Kael", scenario: "Sunken Keep" },
    });
    const wbRes = importWorldbookJson({
      name: "Keep Lore",
      entries: [
        {
          uid: "k1",
          keys: ["keep"],
          comment: "Keep",
          content: "Flooded halls.",
          enabled: true,
          order: 1,
        },
      ],
    });
    expect(cardRes.ok && wbRes.ok).toBe(true);
    if (!cardRes.ok || !wbRes.ok) return;

    const world = buildIsolatedWorldDomain({ card: cardRes.data, worldbook: wbRes.data });
    const neutralRenderer = createNeutralCardStageRenderer();
    const registry = createStageRendererRegistry(neutralRenderer);

    const host = createMockHostAdapter();
    const scenario = createMockScenarioController({
      host,
      world,
      stageRendererRegistry: registry,
    });
    scenario.registerPlugin(createCoreStatsRefPlugin());

    const turn = await scenario.submitAssistantTurn("Carrying a heavy relic through the keep");
    expect(turn.status).toBe("committed");
    expect(scenario.getWorldDomain().worldId).toBe(world.worldId);
    expect(neutralRenderer.getLatestFrame()?.world.worldId).toBe(world.worldId);
    expect(
      neutralRenderer.getCueLog().some((entry) => entry.headline.includes("[ENCUMBERED]")),
    ).toBe(true);

    scenario.dispose();
  });

  it("verifies both core-stats-ref and quest-log-demo pass the generic plugin conformance suite and catches mutating plugins", () => {
    const statsReport = runPluginConformanceSuite(createCoreStatsRefPlugin(), {
      sampleDelta: { hpDelta: -15, goldDelta: 20 },
    });
    expect(statsReport.allPassed).toBe(true);
    expect(statsReport.checks.length).toBeGreaterThanOrEqual(6);

    const questReport = runPluginConformanceSuite(createQuestLogDemoPlugin(), {
      sampleDelta: { progressDelta: 30, eventNote: "Entered ruins" },
    });
    expect(questReport.allPassed).toBe(true);

    // Deliberately non-compliant plugin that mutates frozen prevState in reduce()
    const badPlugin: MvuPlugin<{ count: number }, { add: number }> = {
      id: "mutating-bad-plugin",
      version: "0.1.0",
      schemaVersion: 1,
      initialState: () => ({ count: 0 }),
      migrate: () => ({ count: 0 }),
      extractionSpec: {
        promptHint: "bad",
        collectionCaps: {},
        validate: (raw) =>
          typeof raw === "object" && raw !== null && "add" in raw
            ? { ok: true, value: { add: 1 } }
            : { ok: false, reason: "invalid" },
      },
      reduce: (prev) => {
        prev.count += 1;
        return prev;
      },
      formatSummary: (s) => String(s.count),
    };

    const badReport = runPluginConformanceSuite(badPlugin, { sampleDelta: { add: 1 } });
    expect(badReport.allPassed).toBe(false);
    expect(badReport.checks.find((c) => c.id === "reduce_pure_immutable")?.passed).toBe(false);
  });

  it("coexists multiple plugins with StageRenderer V1 switching and built-in sample card/worldbook fixtures", async () => {
    const cardRes = importCharacterCardJson(BUILTIN_SAMPLE_CARD_JSON);
    const wbRes = importWorldbookJson(BUILTIN_SAMPLE_WORLDBOOK_JSON);
    expect(cardRes.ok && wbRes.ok).toBe(true);
    if (!cardRes.ok || !wbRes.ok) return;

    const world = buildIsolatedWorldDomain({ card: cardRes.data, worldbook: wbRes.data });
    expect(world.loreEntries).toHaveLength(2);

    const registry = createStageRendererRegistry(createNeutralCardStageRenderer());
    const timelineStage = createCueTimelineStageRenderer();
    registry.register(timelineStage);
    expect(registry.setActive(CUE_TIMELINE_STAGE_RENDERER_ID)).toBe(true);

    const host = createMockHostAdapter({
      responder: async () => ({
        rawText: JSON.stringify({
          deltas: {
            "core-stats-ref": { hpDelta: -10, goldDelta: 50 },
            [QUEST_LOG_DEMO_PLUGIN_ID]: { progressDelta: 40, eventNote: "Found rune key" },
          },
        }),
        channel: "mock",
      }),
    });

    const scenario = createMockScenarioController({
      host,
      world,
      stageRendererRegistry: registry,
    });
    scenario.registerPlugin(createCoreStatsRefPlugin());
    scenario.registerPlugin(createQuestLogDemoPlugin());

    const turn = await scenario.submitAssistantTurn("Discovered rune key in ruins");
    expect(turn.status).toBe("committed");
    expect(turn.summary).toContain("HP 90/100");
    expect(turn.summary).toContain("40%");
    expect(timelineStage.getEntries().length).toBeGreaterThanOrEqual(1);
    expect(timelineStage.getEntries()[0]?.cues.some((c) => c.type === "quest_progress")).toBe(true);

    scenario.dispose();
  });
});

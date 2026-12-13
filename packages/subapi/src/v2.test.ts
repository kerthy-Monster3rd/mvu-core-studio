import { describe, it, expect } from "vitest";
import type { SchedulerLike } from "@mvu/protocol";
import {
  SUBAPI_RECOMMENDED_REPAIR_ATTEMPTS,
  buildSubApiPrompt,
  cleanAndValidateSubApiReply,
  createSubApiOrchestrator,
  filterExtractableSubApiPlugins
} from "./index.js";
import type { SubApiPluginTarget } from "./index.js";

function createInstantScheduler(): SchedulerLike {
  let now = 1000;
  return {
    now: () => now,
    setTimeout(cb: () => void, ms: number): unknown {
      now += ms;
      return { cb };
    },
    clearTimeout(): void {
      // noop
    }
  };
}

function makeNumericPlugin(
  id: string,
  opts?: {
    readonly criticality?: "critical" | "optional";
    readonly extractionMode?: "subapi" | "hybrid" | "none";
    readonly order?: number;
    readonly enabled?: boolean;
  }
): SubApiPluginTarget {
  return {
    id,
    ...(opts?.enabled !== undefined ? { enabled: opts.enabled } : {}),
    manifest: {
      ...(opts?.criticality ? { criticality: opts.criticality } : {}),
      ...(opts?.extractionMode ? { extractionMode: opts.extractionMode } : {}),
      ...(opts?.order !== undefined ? { order: opts.order } : {})
    },
    extractionSpec: {
      promptHint: `Extract numeric delta (-100..100) for ${id}.`,
      collectionCaps: {},
      validate(raw: unknown) {
        if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
          return { ok: false, reason: "must be object" };
        }
        const delta = (raw as Record<string, unknown>).delta;
        if (typeof delta !== "number" || !Number.isFinite(delta) || delta < -100 || delta > 100) {
          return { ok: false, reason: "delta must be finite in -100..100" };
        }
        return { ok: true, value: { delta } };
      }
    }
  };
}

describe("@mvu/subapi V2 (STEP-02)", () => {
  it("filters disabled and extractionMode:'none' plugins and sorts canonically for Prompt Cache stability", () => {
    const pZ = makeNumericPlugin("z-combat", { order: 20 });
    const pA = makeNumericPlugin("a-base", { order: 10 });
    const pNone = makeNumericPlugin("craft-local", { extractionMode: "none", order: 5 });
    const pDisabled = makeNumericPlugin("disabled-mod", { enabled: false, order: 1 });

    const filtered = filterExtractableSubApiPlugins([pZ, pNone, pDisabled, pA]);
    expect(filtered.extractable.map(p => p.id)).toEqual(["a-base", "z-combat"]);
    expect(filtered.skippedIds).toEqual(["craft-local", "disabled-mod"]);

    const prompt1 = buildSubApiPrompt({
      ancestorSummary: "HP 100",
      latestStory: "Swung sword.",
      plugins: [pZ, pNone, pDisabled, pA],
      extraNote: "Keep values integer.",
      overrideHint: "Player lost 12 HP from trap.",
      tailLockPrompt: "Output strict JSON only.",
      customPrompts: [
        { id: "c1", slot: "slot1_head", enabled: true, content: "[SLOT1_HEAD]" },
        { id: "c2", slot: "slot2_after_dsl", enabled: true, content: "[SLOT2_AFTER_DSL]" },
        { id: "c3", slot: "slot3_before_scene", enabled: true, content: "[SLOT3_BEFORE_SCENE]" },
        { id: "c4", slot: "slot4_tail", enabled: true, content: "[SLOT4_TAIL]" },
        { id: "c5", slot: "slot1_head", enabled: false, content: "[DISABLED_SLOT]" }
      ]
    });

    const prompt2 = buildSubApiPrompt({
      ancestorSummary: "HP 100",
      latestStory: "Swung sword.",
      plugins: [pA, pZ],
      extraNote: "Keep values integer.",
      overrideHint: "Player lost 12 HP from trap.",
      tailLockPrompt: "Output strict JSON only.",
      customPrompts: [
        { id: "c1", slot: "slot1_head", enabled: true, content: "[SLOT1_HEAD]" },
        { id: "c2", slot: "slot2_after_dsl", enabled: true, content: "[SLOT2_AFTER_DSL]" },
        { id: "c3", slot: "slot3_before_scene", enabled: true, content: "[SLOT3_BEFORE_SCENE]" },
        { id: "c4", slot: "slot4_tail", enabled: true, content: "[SLOT4_TAIL]" }
      ]
    });

    // Byte-identical systemPrompt regardless of plugin registration order
    expect(prompt1.systemPrompt).toBe(prompt2.systemPrompt);
    expect(prompt1.activePluginIds).toEqual(["a-base", "z-combat"]);
    expect(prompt1.skippedPluginIds).toEqual(["craft-local", "disabled-mod"]);
    expect(prompt1.systemPrompt).toContain("[SLOT1_HEAD]");
    expect(prompt1.systemPrompt).toContain("<user_custom_compiler_note>");
    expect(prompt1.systemPrompt).toContain("[SLOT2_AFTER_DSL]");
    expect(prompt1.systemPrompt).not.toContain("[DISABLED_SLOT]");
    expect(prompt1.systemPrompt).not.toContain("craft-local");
    expect(prompt1.userPrompt).toContain("[SLOT3_BEFORE_SCENE]");
    expect(prompt1.userPrompt).toContain('<override_hint priority="HIGHEST">');
    expect(prompt1.userPrompt).toContain("Player lost 12 HP from trap.");
    expect(prompt1.userPrompt).toContain("Output strict JSON only.");
    expect(prompt1.userPrompt).toContain("[SLOT4_TAIL]");
    expect(prompt1.hasOverrideHint).toBe(true);
    expect(prompt1.hasRepairFeedback).toBe(false);
  });

  it("skips transport completely (0 token noop) when all plugins are disabled or extractionMode:'none'", async () => {
    let called = 0;
    const orch = createSubApiOrchestrator({
      scheduler: createInstantScheduler(),
      requestSubApi: async () => {
        called++;
        return { rawText: "{}", channel: "mock" };
      }
    });

    const res = await orch.executeNow({
      ancestorSummary: "Idle",
      latestStory: "Crafted 3 arrows locally.",
      plugins: [
        makeNumericPlugin("local-craft", { extractionMode: "none" }),
        makeNumericPlugin("off-combat", { enabled: false })
      ]
    });

    expect(called).toBe(0);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.stage).toBe("noop");
      expect(res.skippedNoPlugins).toBe(true);
      expect(res.deltas).toEqual({});
    }
  });

  it("isolates optional plugin schema errors without blocking critical plugin extraction", () => {
    const criticalPlugin = makeNumericPlugin("combat-core", { criticality: "critical" });
    const optionalPlugin = makeNumericPlugin("flavor-mood", { criticality: "optional" });

    // Optional plugin returns out-of-bounds value -> critical plugin still succeeds!
    const res = cleanAndValidateSubApiReply(
      JSON.stringify({
        deltas: {
          "combat-core": { delta: -25 },
          "flavor-mood": { delta: 9999 }
        }
      }),
      [criticalPlugin, optionalPlugin]
    );

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.deltas).toEqual({ "combat-core": { delta: -25 } });
      expect(res.optionalPluginErrors).toHaveLength(1);
      expect(res.optionalPluginErrors[0]?.pluginId).toBe("flavor-mood");
    }

    // Critical plugin returns out-of-bounds value -> atomic rejection!
    const critFail = cleanAndValidateSubApiReply(
      JSON.stringify({
        deltas: {
          "combat-core": { delta: 9999 },
          "flavor-mood": { delta: 5 }
        }
      }),
      [criticalPlugin, optionalPlugin]
    );
    expect(critFail.ok).toBe(false);
    if (!critFail.ok) {
      expect(critFail.code).toBe("PLUGIN_SCHEMA_INVALID");
    }
  });

  it("performs bounded <syntax_repair_feedback> self-repair and succeeds on first repair hit", async () => {
    const observedUserPrompts: string[] = [];
    let callCount = 0;

    const orch = createSubApiOrchestrator({
      scheduler: createInstantScheduler(),
      maxRepairAttempts: SUBAPI_RECOMMENDED_REPAIR_ATTEMPTS,
      requestSubApi: async req => {
        callCount++;
        observedUserPrompts.push(req.userPrompt);
        if (callCount === 1) {
          return {
            rawText: "{\"deltas\":{\"combat-core\":{\"delta\":9999}}}",
            channel: "mock"
          };
        }
        return {
          rawText: "{\"deltas\":{\"combat-core\":{\"delta\":-18}}}",
          channel: "mock"
        };
      }
    });

    const res = await orch.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "Goblin slashed player for 18 damage.",
      plugins: [makeNumericPlugin("combat-core", { criticality: "critical" })]
    });

    expect(callCount).toBe(2);
    expect(observedUserPrompts[0]).not.toContain("<syntax_repair_feedback>");
    expect(observedUserPrompts[1]).toContain("<syntax_repair_feedback>");
    expect(observedUserPrompts[1]).toContain("delta must be finite in -100..100");
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.attempts).toBe(2);
      expect(res.repairAttemptsUsed).toBe(1);
      expect(res.deltas).toEqual({ "combat-core": { delta: -18 } });
    }
  });
});

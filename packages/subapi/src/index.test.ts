import { describe, it, expect } from "vitest";
import * as v from "valibot";
import { createLogicalAbortController } from "@mvu/protocol";
import type { ConcurrencyToken, SchedulerLike } from "@mvu/protocol";
import {
  SUBAPI_DEFAULT_TIMEOUT_MS,
  stripThinkingTags,
  extractJsonFenceBlocks,
  extractTopLevelBraceSlices,
  validateSubApiEnvelope,
  createBoundedNumberSchema,
  cleanAndValidateSubApiReply,
  buildSubApiPrompt,
  createSubApiDiagnosticsBuffer,
  createSubApiOrchestrator,
} from "./index.js";
import type { SubApiPluginTarget } from "./index.js";

function createFakeScheduler() {
  let nowMs = 1_000;
  let nextId = 1;
  const timers = new Map<number, { readonly dueAt: number; readonly cb: () => void }>();

  const scheduler: SchedulerLike = {
    now: () => nowMs,
    setTimeout(callback: () => void, delayMs: number): unknown {
      const id = nextId++;
      timers.set(id, { dueAt: nowMs + Math.max(0, delayMs), cb: callback });
      return id;
    },
    clearTimeout(handle: unknown): void {
      if (typeof handle === "number") {
        timers.delete(handle);
      }
    },
  };

  async function flushMicrotasks(): Promise<void> {
    for (let i = 0; i < 8; i++) {
      await Promise.resolve();
    }
  }

  async function advanceBy(ms: number): Promise<void> {
    await flushMicrotasks();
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
        await flushMicrotasks();
      }
    }
    nowMs = target;
    await flushMicrotasks();
  }

  return { scheduler, advanceBy, pendingCount: () => timers.size };
}

const samplePlugin: SubApiPluginTarget = {
  id: "core-stats-ref",
  extractionSpec: {
    promptHint: "Extract hpDelta (-500..500) and optional note.",
    collectionCaps: { inventory: 40, relationships: 20 },
    validate(raw: unknown) {
      if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
        return { ok: false, reason: "Delta must be object" };
      }
      const hp = (raw as { readonly hpDelta?: unknown }).hpDelta;
      if (
        hp !== undefined &&
        (typeof hp !== "number" || !Number.isFinite(hp) || hp < -500 || hp > 500)
      ) {
        return { ok: false, reason: "hpDelta out of bounds" };
      }
      const note = (raw as { readonly note?: unknown }).note;
      if (note !== undefined && typeof note !== "string") {
        return { ok: false, reason: "note must be string" };
      }
      return {
        ok: true,
        value: {
          ...(hp !== undefined ? { hpDelta: hp } : {}),
          ...(note !== undefined ? { note } : {}),
        },
      };
    },
  },
};

describe("@mvu/subapi", () => {
  it("strips paired, orphan closing, and unclosed <think> tags in order", () => {
    expect(stripThinkingTags('<THINK>plan</think>{"deltas":{}}')).toBe('{"deltas":{}}');
    expect(stripThinkingTags('leftover</think>{"deltas":{}}')).toBe('{"deltas":{}}');
    expect(stripThinkingTags('{"deltas":{}}<think>truncated')).toBe('{"deltas":{}}');
  });

  it("validates envelopes and bounded finite numbers with valibot", () => {
    const valid = validateSubApiEnvelope({ deltas: { "core-stats-ref": { hpDelta: -5 } } });
    expect(valid.ok).toBe(true);

    const invalid = validateSubApiEnvelope({ wrong: true });
    expect(invalid.ok).toBe(false);

    const hpSchema = createBoundedNumberSchema(0, 999);
    expect(v.safeParse(hpSchema, 50).success).toBe(true);
    expect(v.safeParse(hpSchema, Number.NaN).success).toBe(false);
    expect(v.safeParse(hpSchema, 1500).success).toBe(false);
  });

  it("extracts JSON fences back-to-front and falls back to balanced brace scanner with braces inside strings", () => {
    const multiFence = [
      "```json",
      '{"deltas":{"core-stats-ref":{"hpDelta":-10}}}',
      "```",
      "Revised:",
      "```json",
      '{"deltas":{"core-stats-ref":{"hpDelta":-20}}}',
      "```",
    ].join("\n");

    expect(extractJsonFenceBlocks(multiFence)).toHaveLength(2);
    const fenceRes = cleanAndValidateSubApiReply(multiFence, [samplePlugin]);
    expect(fenceRes.ok).toBe(true);
    if (fenceRes.ok) {
      expect(fenceRes.stage).toBe("fence");
      expect(fenceRes.deltas["core-stats-ref"]).toEqual({ hpDelta: -20 });
    }

    const withBraceInString =
      '<think>ignore {fake}</think>Prefix {"notEnvelope":true} middle ' +
      '{"deltas":{"core-stats-ref":{"hpDelta":-7,"note":"Rune } { \\"ok\\""}}}' +
      "<think>unclosed tail";
    const slices = extractTopLevelBraceSlices(stripThinkingTags(withBraceInString));
    expect(slices).toHaveLength(2);

    const braceRes = cleanAndValidateSubApiReply(withBraceInString, [samplePlugin]);
    expect(braceRes.ok).toBe(true);
    if (braceRes.ok) {
      expect(braceRes.stage).toBe("balanced_brace");
      expect(braceRes.deltas["core-stats-ref"]).toEqual({
        hpDelta: -7,
        note: 'Rune } { "ok"',
      });
    }
  });

  it("rejects broken JSON and out-of-bounds plugin deltas atomically", () => {
    const broken = cleanAndValidateSubApiReply("no json here {{{ broken", [samplePlugin]);
    expect(broken.ok).toBe(false);
    if (!broken.ok) {
      expect(broken.code).toBe("NO_JSON_CANDIDATE");
    }

    const outOfBounds = cleanAndValidateSubApiReply(
      JSON.stringify({ deltas: { "core-stats-ref": { hpDelta: 99999 } } }),
      [samplePlugin],
    );
    expect(outOfBounds.ok).toBe(false);
    if (!outOfBounds.ok) {
      expect(outOfBounds.code).toBe("PLUGIN_SCHEMA_INVALID");
    }
  });

  it("builds context-budgeted prompts without full history and trims oversized story", () => {
    const longStory = "A".repeat(5000);
    const built = buildSubApiPrompt({
      ancestorSummary: "HP 80/100",
      latestStory: longStory,
      plugins: [samplePlugin],
      maxStoryChars: 400,
    });
    expect(built.storyTruncated).toBe(true);
    expect(built.summaryTruncated).toBe(false);
    expect(built.activePluginIds).toEqual(["core-stats-ref"]);
    expect(built.systemPrompt).toContain("inventory<=40");
    expect(built.userPrompt).toContain("HP 80/100");
    expect(built.estimatedBytes).toBeGreaterThan(0);
  });

  it("retries 429/network errors with backoff but does NOT auto-retry schema failures", async () => {
    const { scheduler, advanceBy } = createFakeScheduler();
    let calls = 0;
    const orch = createSubApiOrchestrator({
      scheduler,
      maxRetries: 2,
      retryBaseDelayMs: 100,
      requestSubApi: async () => {
        calls++;
        if (calls === 1) {
          throw new Error("HTTP 429 Too Many Requests");
        }
        return {
          rawText: JSON.stringify({ deltas: { "core-stats-ref": { hpDelta: -5 } } }),
          channel: "mock",
        };
      },
    });

    const p1 = orch.executeNow({
      ancestorSummary: "HP 100/100",
      latestStory: "Hit by arrow",
      plugins: [samplePlugin],
    });
    await advanceBy(150);
    const r1 = await p1;
    expect(r1.ok).toBe(true);
    expect(calls).toBe(2);

    let schemaCalls = 0;
    const diag = createSubApiDiagnosticsBuffer(5);
    const orchSchema = createSubApiOrchestrator({
      scheduler,
      maxRetries: 2,
      diagnostics: diag,
      requestSubApi: async () => {
        schemaCalls++;
        return { rawText: "broken {{{ json", channel: "mock" };
      },
    });

    const r2 = await orchSchema.executeNow({
      ancestorSummary: "HP 100/100",
      latestStory: "Broken turn",
      plugins: [samplePlugin],
    });
    expect(r2.ok).toBe(false);
    expect(schemaCalls).toBe(1);
    if (!r2.ok) {
      expect(r2.failureKind).toBe("schema_invalid");
      expect(r2.floorStatusSuggestion).toBe("sync_failed");
      expect(r2.diagnostic?.rawReplyPreview).toContain("broken");
    }
    expect(diag.list()).toHaveLength(1);
    diag.clear();
    expect(diag.list()).toHaveLength(0);
  });

  it("enforces 35s hard timeout via SchedulerLike and aborts request signal", async () => {
    const { scheduler, advanceBy } = createFakeScheduler();
    let observedAbort = false;
    const orch = createSubApiOrchestrator({
      scheduler,
      timeoutMs: SUBAPI_DEFAULT_TIMEOUT_MS,
      requestSubApi: (req) =>
        new Promise((_resolve, reject) => {
          req.signal.addEventListener("abort", () => {
            observedAbort = true;
            reject(new Error("Aborted"));
          });
        }),
    });

    const pending = orch.executeNow({
      ancestorSummary: "HP 100/100",
      latestStory: "Slow model",
      plugins: [samplePlugin],
    });

    await advanceBy(SUBAPI_DEFAULT_TIMEOUT_MS + 10);
    const res = await pending;
    expect(observedAbort).toBe(true);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.failureKind).toBe("timeout");
      expect(res.floorStatusSuggestion).toBe("sync_failed");
    }
  });

  it("debounces rapid swipes (600ms) and invalidates superseded/stale tokens", async () => {
    const { scheduler, advanceBy } = createFakeScheduler();
    let networkCalls = 0;
    let activeGen = 1;

    const orch = createSubApiOrchestrator({
      scheduler,
      debounceMs: 600,
      validateToken: (token) =>
        token.generationToken === activeGen
          ? { valid: true }
          : { valid: false, reason: "GENERATION_SUPERSEDED" },
      requestSubApi: async (req) => {
        networkCalls++;
        return {
          rawText: JSON.stringify({
            deltas: {
              "core-stats-ref": { hpDelta: req.userPrompt.includes("swipe-3") ? -30 : -1 },
            },
          }),
          channel: "mock",
        };
      },
    });

    const p1 = orch.scheduleDebounced({
      ancestorSummary: "HP 100/100",
      latestStory: "swipe-1",
      plugins: [samplePlugin],
    });
    await advanceBy(200);
    const p2 = orch.scheduleDebounced({
      ancestorSummary: "HP 100/100",
      latestStory: "swipe-2",
      plugins: [samplePlugin],
    });
    await advanceBy(200);
    const p3 = orch.scheduleDebounced({
      ancestorSummary: "HP 100/100",
      latestStory: "swipe-3",
      plugins: [samplePlugin],
    });

    const r1 = await p1;
    const r2 = await p2;
    expect(r1.ok).toBe(false);
    expect(r2.ok).toBe(false);

    await advanceBy(650);
    const r3 = await p3;
    expect(networkCalls).toBe(1);
    expect(r3.ok).toBe(true);
    if (r3.ok) {
      expect(r3.deltas["core-stats-ref"]).toEqual({ hpDelta: -30 });
    }

    // Mid-flight token invalidation
    const ctrl = createLogicalAbortController();
    const token: ConcurrencyToken = {
      chatEpoch: 1,
      generationToken: 1,
      floorTurnUid: "t1",
      swipeUid: "s1",
      signal: ctrl.signal,
    };
    const orchMid = createSubApiOrchestrator({
      scheduler,
      validateToken: (t) =>
        t.generationToken === activeGen
          ? { valid: true }
          : { valid: false, reason: "GENERATION_SUPERSEDED" },
      requestSubApi: async () => {
        activeGen = 2; // superseded while awaiting
        return {
          rawText: JSON.stringify({ deltas: { "core-stats-ref": { hpDelta: -9 } } }),
          channel: "mock",
        };
      },
    });
    const staleRes = await orchMid.executeNow({
      ancestorSummary: "HP 100/100",
      latestStory: "stale check",
      plugins: [samplePlugin],
      token,
    });
    expect(staleRes.ok).toBe(false);
    if (!staleRes.ok) {
      expect(staleRes.failureKind).toBe("token_invalidated");
      expect(staleRes.floorStatusSuggestion).toBe("stale");
    }
  });

  it("idles cleanly with zero network calls when no plugins are active", async () => {
    const { scheduler } = createFakeScheduler();
    let called = false;
    const orch = createSubApiOrchestrator({
      scheduler,
      requestSubApi: async () => {
        called = true;
        return { rawText: "{}", channel: "mock" };
      },
    });
    const res = await orch.executeNow({
      ancestorSummary: "",
      latestStory: "No plugins installed",
      plugins: [],
    });
    expect(called).toBe(false);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.skippedNoPlugins).toBe(true);
      expect(res.deltas).toEqual({});
    }
  });
});

import { describe, it, expect } from "vitest";
import * as v from "valibot";
import { createLogicalAbortController } from "@mvu/protocol";
import type { ConcurrencyToken, SchedulerLike, SubApiResponse } from "@mvu/protocol";
import {
  SUBAPI_DEFAULT_TIMEOUT_MS,
  classifySubApiError,
  isSignalAborted,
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

  return { scheduler, advanceBy, flushMicrotasks, pendingCount: () => timers.size };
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
  it("strips paired, orphan closing, and unclosed <think> tags in order and guards non-string input", () => {
    expect(stripThinkingTags('<THINK>plan</think>{"deltas":{}}')).toBe('{"deltas":{}}');
    expect(stripThinkingTags('leftover</think>{"deltas":{}}')).toBe('{"deltas":{}}');
    expect(stripThinkingTags('{"deltas":{}}<think>truncated')).toBe('{"deltas":{}}');
    expect(Reflect.apply(stripThinkingTags, undefined, [null])).toBe("");
    expect(Reflect.apply(stripThinkingTags, undefined, [undefined])).toBe("");
    expect(Reflect.apply(stripThinkingTags, undefined, [42])).toBe("");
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

  it("classifies 5xx, 429, AbortError, string, and non-Error throws accurately", () => {
    const ctrl = createLogicalAbortController();
    expect(isSignalAborted(ctrl.signal)).toBe(false);
    ctrl.abort("cancel");
    expect(isSignalAborted(ctrl.signal)).toBe(true);

    const abortErr = new Error("User cancelled");
    abortErr.name = "AbortError";
    expect(classifySubApiError(abortErr)).toEqual({
      kind: "aborted",
      retryable: false,
      message: "User cancelled",
    });

    expect(classifySubApiError({ status: 503 })).toEqual({
      kind: "network",
      retryable: true,
      message: "Unknown sub-API error",
    });
    expect(classifySubApiError({ status: 429 })).toEqual({
      kind: "rate_limited",
      retryable: true,
      message: "Unknown sub-API error",
    });
    expect(classifySubApiError("ECONNRESET by peer")).toEqual({
      kind: "network",
      retryable: true,
      message: "ECONNRESET by peer",
    });
    expect(classifySubApiError({ status: 400 })).toEqual({
      kind: "unknown",
      retryable: false,
      message: "Unknown sub-API error",
    });
    expect(classifySubApiError({ status: Number.NaN })).toEqual({
      kind: "unknown",
      retryable: false,
      message: "Unknown sub-API error",
    });
    expect(classifySubApiError(12345)).toEqual({
      kind: "unknown",
      retryable: false,
      message: "Unknown sub-API error",
    });
    expect(classifySubApiError(null)).toEqual({
      kind: "unknown",
      retryable: false,
      message: "Unknown sub-API error",
    });
  });

  it("fails cleanly when requestSubApi is not configured and exposes diagnostics API", async () => {
    const { scheduler } = createFakeScheduler();
    const orch = createSubApiOrchestrator({ scheduler });
    const res = await orch.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "Test",
      plugins: [samplePlugin],
      provider: "openai",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.failureKind).toBe("unknown");
      expect(res.retryable).toBe(false);
      expect(res.floorStatusSuggestion).toBe("sync_failed");
      expect(res.diagnostic?.provider).toBe("openai");
    }
    expect(orch.getDiagnostics()).toHaveLength(1);
    orch.clearDiagnostics();
    expect(orch.getDiagnostics()).toHaveLength(0);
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

  it("enforces 35s hard timeout via SchedulerLike and aborts request signal when maxRetries is 0", async () => {
    const { scheduler, advanceBy } = createFakeScheduler();
    let observedAbort = false;
    const orch = createSubApiOrchestrator({
      scheduler,
      timeoutMs: SUBAPI_DEFAULT_TIMEOUT_MS,
      maxRetries: 0,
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
      expect(res.attempts).toBe(1);
      expect(res.floorStatusSuggestion).toBe("sync_failed");
    }
  });

  it("retries timeouts with exponential backoff and recovers or exhausts cleanly", async () => {
    const { scheduler, advanceBy } = createFakeScheduler();

    // Case 1: timeout on attempt 1, recover on attempt 2
    let recoverCalls = 0;
    const orchRecover = createSubApiOrchestrator({
      scheduler,
      timeoutMs: 500,
      maxRetries: 2,
      retryBaseDelayMs: 100,
      requestSubApi: (req) => {
        recoverCalls++;
        if (recoverCalls === 1) {
          return new Promise((_resolve, reject) => {
            req.signal.addEventListener("abort", () => reject(new Error("timeout abort")));
          });
        }
        return Promise.resolve({
          rawText: JSON.stringify({ deltas: { "core-stats-ref": { hpDelta: -12 } } }),
          channel: "mock",
        });
      },
    });

    const pRecover = orchRecover.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "Retry timeout recover",
      plugins: [samplePlugin],
    });
    await advanceBy(500); // attempt 1 times out -> enters 100ms backoff
    expect(recoverCalls).toBe(1);
    await advanceBy(100); // backoff ends -> attempt 2 runs & succeeds
    const rRecover = await pRecover;
    expect(rRecover.ok).toBe(true);
    expect(recoverCalls).toBe(2);
    if (rRecover.ok) {
      expect(rRecover.attempts).toBe(2);
      expect(rRecover.deltas["core-stats-ref"]).toEqual({ hpDelta: -12 });
    }

    // Case 2: exhaust all retries (1 initial + 2 retries = 3 attempts)
    let exhaustCalls = 0;
    const orchExhaust = createSubApiOrchestrator({
      scheduler,
      timeoutMs: 500,
      maxRetries: 2,
      retryBaseDelayMs: 100,
      requestSubApi: (req) => {
        exhaustCalls++;
        return new Promise((_resolve, reject) => {
          req.signal.addEventListener("abort", () => reject(new Error("timeout abort")));
        });
      },
    });

    const pExhaust = orchExhaust.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "Retry timeout exhaust",
      plugins: [samplePlugin],
    });
    await advanceBy(500); // attempt 1 timeout
    await advanceBy(100); // backoff 1 (100ms) -> attempt 2 starts
    await advanceBy(500); // attempt 2 timeout
    await advanceBy(200); // backoff 2 (200ms) -> attempt 3 starts
    await advanceBy(500); // attempt 3 timeout -> exhausted
    const rExhaust = await pExhaust;
    expect(exhaustCalls).toBe(3);
    expect(rExhaust.ok).toBe(false);
    if (!rExhaust.ok) {
      expect(rExhaust.failureKind).toBe("timeout");
      expect(rExhaust.attempts).toBe(3);
      expect(rExhaust.retryable).toBe(true);
      expect(rExhaust.diagnostic?.failureKind).toBe("timeout");
    }
  });

  it("supports maxRepairAttempts: 2 for both recovery on 2nd repair and exhaustion", async () => {
    const { scheduler } = createFakeScheduler();

    // Recover on 3rd attempt (2nd repair)
    let callsRecover = 0;
    const orchRecover = createSubApiOrchestrator({
      scheduler,
      maxRepairAttempts: 2,
      requestSubApi: async () => {
        callsRecover++;
        if (callsRecover <= 2) {
          return {
            rawText: JSON.stringify({ deltas: { "core-stats-ref": { hpDelta: 9999 } } }),
            channel: "mock",
          };
        }
        return {
          rawText: JSON.stringify({ deltas: { "core-stats-ref": { hpDelta: -15 } } }),
          channel: "mock",
        };
      },
    });
    const rRecover = await orchRecover.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "Repair twice then succeed",
      plugins: [samplePlugin],
    });
    expect(rRecover.ok).toBe(true);
    expect(callsRecover).toBe(3);
    if (rRecover.ok) {
      expect(rRecover.attempts).toBe(3);
      expect(rRecover.repairAttemptsUsed).toBe(2);
      expect(rRecover.deltas["core-stats-ref"]).toEqual({ hpDelta: -15 });
    }

    // Exhaust all 2 repair attempts (3 attempts total)
    let callsExhaust = 0;
    const orchExhaust = createSubApiOrchestrator({
      scheduler,
      maxRepairAttempts: 2,
      requestSubApi: async () => {
        callsExhaust++;
        return {
          rawText: JSON.stringify({ deltas: { "core-stats-ref": { hpDelta: 9999 } } }),
          channel: "mock",
        };
      },
    });
    const rExhaust = await orchExhaust.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "Repair twice then exhaust",
      plugins: [samplePlugin],
    });
    expect(rExhaust.ok).toBe(false);
    expect(callsExhaust).toBe(3);
    if (!rExhaust.ok) {
      expect(rExhaust.failureKind).toBe("schema_invalid");
      expect(rExhaust.attempts).toBe(3);
      expect(rExhaust.repairAttemptsUsed).toBe(2);
    }
  });

  it("aborts mid-backoff cleanly during both network retry and timeout retry", async () => {
    const { scheduler, advanceBy } = createFakeScheduler();

    // 1. Mid-backoff abort after 429 error
    const ctrl1 = createLogicalAbortController();
    const token1: ConcurrencyToken = {
      chatEpoch: 1,
      generationToken: 1,
      floorTurnUid: "t_backoff_1",
      swipeUid: "s_1",
      signal: ctrl1.signal,
    };
    const orchNet = createSubApiOrchestrator({
      scheduler,
      maxRetries: 2,
      retryBaseDelayMs: 500,
      requestSubApi: async () => {
        throw new Error("HTTP 429 rate limit");
      },
    });
    const p1 = orchNet.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "Abort during network backoff",
      plugins: [samplePlugin],
      token: token1,
    });
    await advanceBy(100); // currently sleeping in 500ms backoff
    ctrl1.abort("USER_CANCEL");
    const r1 = await p1;
    expect(r1.ok).toBe(false);
    if (!r1.ok) {
      expect(r1.failureKind).toBe("aborted");
      expect(r1.reason).toBe("Aborted during retry backoff");
      expect(r1.floorStatusSuggestion).toBe("stale");
    }

    // 2. Mid-backoff abort after timeout
    const ctrl2 = createLogicalAbortController();
    const token2: ConcurrencyToken = {
      chatEpoch: 1,
      generationToken: 2,
      floorTurnUid: "t_backoff_2",
      swipeUid: "s_2",
      signal: ctrl2.signal,
    };
    const orchTimeout = createSubApiOrchestrator({
      scheduler,
      timeoutMs: 200,
      maxRetries: 2,
      retryBaseDelayMs: 500,
      requestSubApi: (req) =>
        new Promise((_resolve, reject) => {
          req.signal.addEventListener("abort", () => reject(new Error("timeout")));
        }),
    });
    const p2 = orchTimeout.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "Abort during timeout backoff",
      plugins: [samplePlugin],
      token: token2,
    });
    await advanceBy(200); // attempt 1 times out -> enters 500ms backoff
    await advanceBy(100); // mid-backoff
    ctrl2.abort("USER_CANCEL");
    const r2 = await p2;
    expect(r2.ok).toBe(false);
    if (!r2.ok) {
      expect(r2.failureKind).toBe("aborted");
      expect(r2.reason).toBe("Aborted during retry backoff");
    }
  });

  it("handles dispose() during pending debounce and rejects post-dispose calls cleanly", async () => {
    const { scheduler, advanceBy } = createFakeScheduler();
    let calls = 0;
    const orch = createSubApiOrchestrator({
      scheduler,
      debounceMs: 600,
      requestSubApi: async () => {
        calls++;
        return { rawText: '{"deltas":{}}', channel: "mock" };
      },
    });

    const pPending = orch.scheduleDebounced({
      ancestorSummary: "HP 100",
      latestStory: "Pending before dispose",
      plugins: [samplePlugin],
    });
    await advanceBy(100);
    orch.dispose();

    const rPending = await pPending;
    expect(rPending.ok).toBe(false);
    if (!rPending.ok) {
      expect(rPending.failureKind).toBe("token_invalidated");
      expect(rPending.reason).toBe("Sub-API orchestrator disposed");
    }

    const rPostDebounced = await orch.scheduleDebounced({
      ancestorSummary: "HP 100",
      latestStory: "After dispose debounced",
      plugins: [samplePlugin],
    });
    expect(rPostDebounced.ok).toBe(false);
    if (!rPostDebounced.ok) {
      expect(rPostDebounced.failureKind).toBe("aborted");
      expect(rPostDebounced.reason).toBe("Sub-API orchestrator disposed");
    }

    const rPostNow = await orch.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "After dispose executeNow",
      plugins: [samplePlugin],
    });
    expect(rPostNow.ok).toBe(false);
    if (!rPostNow.ok) {
      expect(rPostNow.failureKind).toBe("aborted");
    }
    expect(calls).toBe(0);
  });

  it("maps validateToken SIGNAL_ABORTED and pre-aborted token signals to aborted failureKind", async () => {
    const { scheduler } = createFakeScheduler();

    // validateToken returns SIGNAL_ABORTED
    const ctrl1 = createLogicalAbortController();
    const token1: ConcurrencyToken = {
      chatEpoch: 1,
      generationToken: 1,
      floorTurnUid: "t_sig_1",
      swipeUid: "s_sig_1",
      signal: ctrl1.signal,
    };
    const orchSig = createSubApiOrchestrator({
      scheduler,
      validateToken: () => ({ valid: false, reason: "SIGNAL_ABORTED" }),
      requestSubApi: async () => ({ rawText: '{"deltas":{}}', channel: "mock" }),
    });
    const r1 = await orchSig.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "validateToken SIGNAL_ABORTED",
      plugins: [samplePlugin],
      token: token1,
    });
    expect(r1.ok).toBe(false);
    if (!r1.ok) {
      expect(r1.failureKind).toBe("aborted");
      expect(r1.reason).toBe("Token invalidated: SIGNAL_ABORTED");
      expect(r1.floorStatusSuggestion).toBe("stale");
    }

    // Pre-aborted token.signal
    const ctrl2 = createLogicalAbortController();
    ctrl2.abort("PRE_ABORT");
    const token2: ConcurrencyToken = {
      chatEpoch: 1,
      generationToken: 2,
      floorTurnUid: "t_sig_2",
      swipeUid: "s_sig_2",
      signal: ctrl2.signal,
    };
    const orchPre = createSubApiOrchestrator({
      scheduler,
      requestSubApi: async () => ({ rawText: '{"deltas":{}}', channel: "mock" }),
    });
    const r2 = await orchPre.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "pre-aborted signal",
      plugins: [samplePlugin],
      token: token2,
    });
    expect(r2.ok).toBe(false);
    if (!r2.ok) {
      expect(r2.failureKind).toBe("aborted");
      expect(r2.reason).toBe("Concurrency token signal aborted");
    }

    // Request throws non-retryable unknown error and AbortError
    const orchErr = createSubApiOrchestrator({
      scheduler,
      maxRetries: 2,
      requestSubApi: async () => {
        const err = new Error("Aborted inside fetch");
        err.name = "AbortError";
        throw err;
      },
    });
    const r3 = await orchErr.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "abort throw",
      plugins: [samplePlugin],
    });
    expect(r3.ok).toBe(false);
    if (!r3.ok) {
      expect(r3.failureKind).toBe("aborted");
      expect(r3.floorStatusSuggestion).toBe("stale");
    }

    const orchUnknown = createSubApiOrchestrator({
      scheduler,
      maxRetries: 2,
      requestSubApi: async () => {
        throw { status: 400 };
      },
    });
    const r4 = await orchUnknown.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "400 error",
      plugins: [samplePlugin],
    });
    expect(r4.ok).toBe(false);
    if (!r4.ok) {
      expect(r4.failureKind).toBe("unknown");
      expect(r4.attempts).toBe(1);
      expect(r4.floorStatusSuggestion).toBe("sync_failed");
    }
  });

  it("supersedes an in-flight debounced request via extraSignal on both resolve and reject", async () => {
    const { scheduler, advanceBy, flushMicrotasks } = createFakeScheduler();

    // Case 1: in-flight request resolves after being superseded by newer scheduleDebounced
    const firstDeferred: { resolve?: (val: SubApiResponse) => void } = {};
    let callIdx = 0;
    const orchResolve = createSubApiOrchestrator({
      scheduler,
      debounceMs: 200,
      requestSubApi: () => {
        callIdx++;
        if (callIdx === 1) {
          return new Promise<SubApiResponse>((resolve) => {
            firstDeferred.resolve = resolve;
          });
        }
        return Promise.resolve({
          rawText: JSON.stringify({ deltas: { "core-stats-ref": { hpDelta: -2 } } }),
          channel: "mock",
        });
      },
    });

    const p1 = orchResolve.scheduleDebounced({
      ancestorSummary: "HP 100",
      latestStory: "in-flight 1",
      plugins: [samplePlugin],
    });
    await advanceBy(200); // p1 is now in-flight
    expect(callIdx).toBe(1);

    const p2 = orchResolve.scheduleDebounced({
      ancestorSummary: "HP 100",
      latestStory: "in-flight 2",
      plugins: [samplePlugin],
    });
    // Resolve p1 AFTER p2 aborted p1's extraSignal
    firstDeferred.resolve?.({
      rawText: JSON.stringify({ deltas: { "core-stats-ref": { hpDelta: -99 } } }),
      channel: "mock",
    });
    await flushMicrotasks();
    const r1 = await p1;
    expect(r1.ok).toBe(false);
    if (!r1.ok) {
      expect(r1.failureKind).toBe("token_invalidated");
      expect(r1.reason).toBe("Superseded while awaiting sub-API response");
    }

    await advanceBy(200);
    const r2 = await p2;
    expect(r2.ok).toBe(true);
    if (r2.ok) {
      expect(r2.deltas["core-stats-ref"]).toEqual({ hpDelta: -2 });
    }

    // Case 2: in-flight request rejects when extraSignal aborts
    const rejectDeferred: { reject?: (err: unknown) => void } = {};
    const orchReject = createSubApiOrchestrator({
      scheduler,
      debounceMs: 200,
      requestSubApi: () =>
        new Promise<SubApiResponse>((_resolve, reject) => {
          rejectDeferred.reject = reject;
        }),
    });
    const p3 = orchReject.scheduleDebounced({
      ancestorSummary: "HP 100",
      latestStory: "in-flight reject",
      plugins: [samplePlugin],
    });
    await advanceBy(200);
    orchReject.cancelPending("manual cancel");
    rejectDeferred.reject?.(new Error("socket closed"));
    await flushMicrotasks();
    const r3 = await p3;
    expect(r3.ok).toBe(false);
    if (!r3.ok) {
      expect(r3.failureKind).toBe("token_invalidated");
      expect(r3.reason).toBe("Superseded by newer request");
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

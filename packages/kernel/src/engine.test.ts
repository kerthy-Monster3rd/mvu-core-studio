import { describe, it, expect } from "vitest";
import type { MvuPlugin, SessionStateEnvelope, StageCue, WorldDomainSnapshot } from "@mvu/protocol";
import {
  assertFloorStatusTransition,
  canTransitionFloorStatus,
  computeContentFingerprint,
  createConcurrencyTokenManager,
  createFullSnapshotCodec,
  createKernelEngine,
} from "./index.js";

const TEST_WORLD: WorldDomainSnapshot = {
  worldId: "world-ashwood",
  characterId: "char-seraphina",
  loreEntries: ["Ashwood Lantern Guild", "Iron Ward Rules"],
  metadata: { biome: "forest", atmo: "night" },
};

interface CounterState {
  readonly count: number;
  readonly log: readonly string[];
}

interface CounterDelta {
  readonly add?: number;
  readonly tag?: string;
}

function makeCounterPlugin(
  id: string,
  options?: {
    schemaVersion?: number;
    migrate?: (oldState: unknown, fromVersion: number) => CounterState;
    postCommit?: MvuPlugin<CounterState, CounterDelta>["postCommit"];
    onReduce?: (
      prev: CounterState,
      delta: CounterDelta,
      world: WorldDomainSnapshot,
    ) => CounterState;
  },
): MvuPlugin<CounterState, CounterDelta> {
  return {
    id,
    version: "1.0.0",
    schemaVersion: options?.schemaVersion ?? 1,
    initialState: () => ({ count: 10, log: [] }),
    migrate:
      options?.migrate ??
      ((oldState) => {
        if (
          typeof oldState === "object" &&
          oldState !== null &&
          "count" in oldState &&
          typeof (oldState as { count: unknown }).count === "number"
        ) {
          return { count: (oldState as { count: number }).count, log: ["migrated"] };
        }
        return { count: 10, log: ["reset"] };
      }),
    extractionSpec: {
      promptHint: `Extract add (-100..100) for ${id}`,
      collectionCaps: { log: 20 },
      validate(raw: unknown) {
        if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
          return { ok: false, reason: "delta must be an object" };
        }
        const record = raw as Record<string, unknown>;
        const add = record.add;
        const tag = record.tag;
        if (
          add !== undefined &&
          (typeof add !== "number" || !Number.isFinite(add) || add < -100 || add > 100)
        ) {
          return { ok: false, reason: "add out of bounds" };
        }
        if (tag !== undefined && typeof tag !== "string") {
          return { ok: false, reason: "tag must be string" };
        }
        return {
          ok: true,
          value: {
            ...(add !== undefined ? { add } : {}),
            ...(tag !== undefined ? { tag } : {}),
          },
        };
      },
    },
    reduce(prev, delta, world) {
      if (options?.onReduce) {
        return options.onReduce(prev, delta, world);
      }
      return {
        count: prev.count + (delta.add ?? 0),
        log: delta.tag ? [...prev.log, `${world.worldId}:${delta.tag}`] : [...prev.log],
      };
    },
    formatSummary: (state) => `${id}=${state.count}`,
    ...(options?.postCommit ? { postCommit: options.postCommit } : {}),
  };
}

describe("@mvu/kernel micro-kernel engine", () => {
  it("enforces 2-layer domain isolation, schemaVersion migration, and zero-plugin idle execution", () => {
    const idleEngine = createKernelEngine({ world: TEST_WORLD });
    expect(() => {
      (idleEngine.getWorldDomain().loreEntries as string[]).push("tamper");
    }).toThrow(TypeError);

    const idleCommit = idleEngine.commitTurn({
      turnUid: "turn-idle",
      swipeUid: "swipe-idle-0",
      content: "Quiet rain falls.",
      updatedAtMs: 1000,
      ancestorState: null,
    });
    expect(idleCommit.status).toBe("committed");
    expect(idleCommit.envelope?.namespaces).toEqual({});

    let migratedFromVersion = -1;
    const engine = createKernelEngine({ world: TEST_WORLD });
    engine.registerPlugin(
      makeCounterPlugin("stats-v2", {
        schemaVersion: 2,
        migrate(oldState, fromVersion) {
          migratedFromVersion = fromVersion;
          const legacyVal =
            typeof oldState === "object" &&
            oldState !== null &&
            "legacyHp" in oldState &&
            typeof (oldState as { legacyHp: unknown }).legacyHp === "number"
              ? (oldState as { legacyHp: number }).legacyHp
              : 0;
          return { count: legacyVal * 2, log: [`v${fromVersion}->v2`] };
        },
      }),
    );

    const v1Ancestor: SessionStateEnvelope = {
      meta: {
        turnUid: "turn-0",
        swipeUid: "swipe-0",
        contentFingerprint: computeContentFingerprint("old"),
        status: "committed",
        updatedAtMs: 500,
        schemaVersions: { "stats-v2": 1 },
      },
      namespaces: {
        "stats-v2": { legacyHp: 35 },
      },
    };

    const res = engine.commitTurn({
      turnUid: "turn-1",
      swipeUid: "swipe-1",
      content: "Hero rests at camp.",
      updatedAtMs: 1500,
      ancestorState: v1Ancestor,
      rawDeltas: { "stats-v2": { add: 5, tag: "rest" } },
    });

    expect(res.status).toBe("committed");
    expect(migratedFromVersion).toBe(1);
    expect(res.envelope?.meta.schemaVersions["stats-v2"]).toBe(2);
    expect(res.envelope?.namespaces["stats-v2"]).toEqual({
      count: 75,
      log: ["v1->v2", "world-ashwood:rest"],
    });
  });

  it("executes Phase 1 Barrier read-locked reduction independent of plugin registration order", () => {
    const observedSnapshotsOrderAB: unknown[] = [];
    const observedSnapshotsOrderBA: unknown[] = [];

    const makePlugins = (sink: unknown[]) => [
      makeCounterPlugin("alpha", {
        onReduce(prev, delta) {
          sink.push({ plugin: "alpha", seenPrev: prev.count });
          return { count: prev.count + (delta.add ?? 0), log: [...prev.log, "alpha"] };
        },
      }),
      makeCounterPlugin("beta", {
        onReduce(prev, delta) {
          sink.push({ plugin: "beta", seenPrev: prev.count });
          return { count: prev.count * 2 + (delta.add ?? 0), log: [...prev.log, "beta"] };
        },
      }),
    ];

    const ancestor: SessionStateEnvelope = {
      meta: {
        turnUid: "turn-0",
        swipeUid: "swipe-0",
        contentFingerprint: computeContentFingerprint("init"),
        status: "committed",
        updatedAtMs: 100,
        schemaVersions: { alpha: 1, beta: 1 },
      },
      namespaces: {
        alpha: { count: 10, log: [] },
        beta: { count: 20, log: [] },
      },
    };

    const engineAB = createKernelEngine({ world: TEST_WORLD });
    const [a1, b1] = makePlugins(observedSnapshotsOrderAB);
    if (a1 && b1) {
      engineAB.registerPlugin(a1);
      engineAB.registerPlugin(b1);
    }

    const engineBA = createKernelEngine({ world: TEST_WORLD });
    const [a2, b2] = makePlugins(observedSnapshotsOrderBA);
    if (a2 && b2) {
      engineBA.registerPlugin(b2);
      engineBA.registerPlugin(a2);
    }

    const commitInput = {
      turnUid: "turn-1",
      swipeUid: "swipe-1",
      content: "Clash in the ruins.",
      updatedAtMs: 200,
      ancestorState: ancestor,
      rawDeltas: { alpha: { add: 7 }, beta: { add: -3 } },
    };

    const resAB = engineAB.commitTurn(commitInput);
    const resBA = engineBA.commitTurn(commitInput);

    expect(resAB.status).toBe("committed");
    expect(resBA.status).toBe("committed");
    expect(resAB.envelope).toEqual(resBA.envelope);
    expect(resAB.encodeResult?.payload).toBe(resBA.encodeResult?.payload);
  });

  it("enforces Phase 2 postCommit read-only immutability while collecting StageCues with forward tags/payload", () => {
    const engine = createKernelEngine({ world: TEST_WORLD });

    engine.registerPlugin(
      makeCounterPlugin("good-stage", {
        postCommit(committedState): readonly StageCue[] {
          const mine = committedState["good-stage"] as CounterState;
          return [
            {
              type: "combat",
              actors: ["Seraphina", "Ash Wolf"],
              deltas: { hpDelta: -12, count: mine.count },
              tone: "warning",
              tags: ["斩击", "火", "AOE"],
              payload: { biome: "forest", atmo: "night", crit: true },
            },
          ];
        },
      }),
    );

    engine.registerPlugin(
      makeCounterPlugin("mutating-observer", {
        postCommit(committedState): readonly StageCue[] {
          // Attempt illegal state writeback inside postCommit -> must throw TypeError and be isolated.
          (committedState as Record<string, unknown>)["good-stage"] = { count: 9999, log: [] };
          return [];
        },
      }),
    );

    const res = engine.commitTurn({
      turnUid: "turn-stage-1",
      swipeUid: "swipe-stage-0",
      content: "Blazing slash across the courtyard.",
      updatedAtMs: 3000,
      ancestorState: null,
      rawDeltas: {
        "good-stage": { add: -2 },
        "mutating-observer": { add: 1 },
      },
    });

    expect(res.status).toBe("committed");
    expect(res.envelope?.namespaces["good-stage"]).toEqual({ count: 8, log: [] });
    expect(res.stageCues).toHaveLength(1);
    expect(res.stageCues[0]?.tags).toEqual(["斩击", "火", "AOE"]);
    expect(res.stageCues[0]?.payload).toEqual({ biome: "forest", atmo: "night", crit: true });
    expect(Object.isFrozen(res.stageCues[0])).toBe(true);
    expect(res.pluginErrors).toHaveLength(1);
    expect(res.pluginErrors[0]?.pluginId).toBe("mutating-observer");
    expect(res.pluginErrors[0]?.phase).toBe("postCommit");
    expect(res.circuitStates["mutating-observer"]?.consecutiveFailures).toBe(1);
  });

  it("trips per-plugin circuit breaker after 3 consecutive failures without blocking healthy plugins", () => {
    let brokenCalls = 0;
    const engine = createKernelEngine({ world: TEST_WORLD, circuitBreakerThreshold: 3 });

    engine.registerPlugin(makeCounterPlugin("healthy"));
    engine.registerPlugin(
      makeCounterPlugin("flaky", {
        onReduce(prev) {
          brokenCalls++;
          if (brokenCalls === 1) {
            throw new Error("boom-1");
          }
          if (brokenCalls === 2) {
            return { count: Number.NaN, log: [] };
          }
          // Failure 3: illegal in-place mutation of frozen prev state.
          (prev as { count: number }).count = 999;
          return prev;
        },
      }),
    );

    let prevEnvelope: SessionStateEnvelope | null = null;
    for (let turn = 1; turn <= 3; turn++) {
      const res = engine.commitTurn({
        turnUid: `turn-${turn}`,
        swipeUid: `swipe-${turn}`,
        content: `Turn ${turn}`,
        updatedAtMs: turn * 1000,
        ancestorState: prevEnvelope,
        rawDeltas: { healthy: { add: 1 }, flaky: { add: 1 } },
      });
      expect(res.status).toBe("committed");
      prevEnvelope = res.envelope;
    }

    expect(brokenCalls).toBe(3);
    expect(engine.getCircuitStates().flaky?.status).toBe("circuit_open");
    expect(engine.getCircuitStates().flaky?.consecutiveFailures).toBe(3);
    expect(engine.getCircuitStates().healthy?.status).toBe("healthy");

    // Turn 4: flaky is circuit-open and skipped completely while healthy keeps advancing.
    const turn4 = engine.commitTurn({
      turnUid: "turn-4",
      swipeUid: "swipe-4",
      content: "Turn 4",
      updatedAtMs: 4000,
      ancestorState: prevEnvelope,
      rawDeltas: { healthy: { add: 5 }, flaky: { add: 5 } },
    });
    expect(turn4.status).toBe("committed");
    expect(brokenCalls).toBe(3);
    expect(turn4.skippedCircuitOpenPlugins).toEqual(["flaky"]);
    expect(turn4.envelope?.namespaces.healthy).toEqual({ count: 18, log: [] });

    // Manual reset clears circuit breaker.
    expect(engine.resetPluginCircuit("flaky")).toBe(true);
    expect(engine.getCircuitStates().flaky?.status).toBe("healthy");
  });

  it("blocks commits over 16 KB hard limit and enforces three-tier token invalidation + lifecycle transitions", () => {
    const tokenManager = createConcurrencyTokenManager();
    const engine = createKernelEngine({
      world: TEST_WORLD,
      codec: createFullSnapshotCodec(),
      tokenManager,
    });

    engine.registerPlugin(
      makeCounterPlugin("bloated", {
        onReduce(prev, delta) {
          return {
            count: prev.count + (delta.add ?? 0),
            log: delta.tag ? [delta.tag] : [],
          };
        },
      }),
    );

    // Three-tier token invalidation: generation superseded + chatEpoch mismatch.
    const t1 = tokenManager.issueToken({ floorTurnUid: "turn-1", swipeUid: "swipe-0" });
    const t2 = tokenManager.issueToken({ floorTurnUid: "turn-1", swipeUid: "swipe-1" });
    expect(t1.signal.aborted).toBe(true);
    expect(tokenManager.validate(t1)).toEqual({ valid: false, reason: "GENERATION_SUPERSEDED" });
    expect(tokenManager.validate(t2)).toEqual({ valid: true });

    const rejectedSuperseded = engine.commitTurn({
      turnUid: "turn-1",
      swipeUid: "swipe-0",
      content: "Stale response",
      updatedAtMs: 1000,
      ancestorState: null,
      rawDeltas: { bloated: { add: 1 } },
      token: t1,
    });
    expect(rejectedSuperseded.status).toBe("sync_failed");
    expect(rejectedSuperseded.failureReason).toBe("TOKEN_INVALIDATED");
    expect(rejectedSuperseded.tokenInvalidationReason).toBe("GENERATION_SUPERSEDED");

    // Switching chats increments chatEpoch and aborts in-flight token t2.
    tokenManager.advanceChatEpoch("chat_changed");
    expect(t2.signal.aborted).toBe(true);
    expect(tokenManager.validate(t2)).toEqual({ valid: false, reason: "CHAT_EPOCH_MISMATCH" });

    // Fresh token after chat switch succeeds unless snapshot exceeds 16 KB hard cap.
    const t3 = tokenManager.issueToken({ floorTurnUid: "turn-2", swipeUid: "swipe-0" });
    const overCap = engine.commitTurn({
      turnUid: "turn-2",
      swipeUid: "swipe-0",
      content: "Huge payload",
      updatedAtMs: 2000,
      ancestorState: null,
      rawDeltas: { bloated: { tag: "x".repeat(17_000) } },
      token: t3,
    });
    expect(overCap.status).toBe("sync_failed");
    expect(overCap.failureReason).toBe("CODEC_REJECTED");
    expect(overCap.encodeResult?.exceededHardLimit).toBe(true);
    expect(overCap.envelope).toBeNull();

    // Floor lifecycle state machine validation.
    expect(canTransitionFloorStatus("idle", "streaming")).toBe(true);
    expect(canTransitionFloorStatus("streaming", "syncing_state")).toBe(true);
    expect(canTransitionFloorStatus("syncing_state", "committed")).toBe(true);
    expect(canTransitionFloorStatus("committed", "stale")).toBe(true);
    expect(canTransitionFloorStatus("idle", "committed")).toBe(false);
    expect(() => assertFloorStatusTransition("idle", "committed")).toThrow();

    engine.dispose();
  });
});

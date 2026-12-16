import { describe, it, expect } from "vitest";
import type { MvuPlugin, MvuPluginV2, WorldDomainSnapshot } from "@mvu/protocol";
import { CLOCK_TICK_EVENT_TYPE, MAX_DOMAIN_EVENT_HOPS } from "@mvu/protocol";
import {
  assembleContext,
  createFullSnapshotCodec,
  createKernelEngine,
  denoiseHistoryMessage,
  denoiseHistoryMessages,
  generatePreRolledDicePool,
  formatPreRolledDicePool,
  createDeterministicRng,
} from "./index.js";

const TEST_WORLD: WorldDomainSnapshot = {
  worldId: "world-v2-test",
  characterId: "char-v2-test",
  loreEntries: ["Arcane frontier world"],
};

function makeEmptyValidator(): MvuPlugin<unknown, Record<string, unknown>>["extractionSpec"] {
  return {
    promptHint: "noop",
    collectionCaps: {},
    validate(raw: unknown) {
      if (typeof raw === "object" && raw !== null && !Array.isArray(raw)) {
        return { ok: true, value: raw as Record<string, unknown> };
      }
      return { ok: false, reason: "Delta must be an object" };
    },
  };
}

describe("@mvu/kernel V2 (STEP-01)", () => {
  it("rolls back atomic dispatchAction with 0 side effects on rejected event or exception", () => {
    const engine = createKernelEngine({ world: TEST_WORLD });

    interface BagState {
      readonly items: readonly string[];
    }
    interface WalletState {
      readonly gold: number;
    }

    const shopPlugin: MvuPluginV2<BagState, Record<string, unknown>> = {
      id: "shop",
      version: "1.0.0",
      schemaVersion: 1,
      manifest: { extractionMode: "none" },
      initialState: () => ({ items: [] }),
      migrate: () => ({ items: [] }),
      extractionSpec: makeEmptyValidator(),
      reduce: (prev) => prev,
      formatSummary: (s) => `Bag(${s.items.length})`,
      handleAction(prev, actionType, params) {
        if (actionType === "buy_item") {
          const item = typeof params.item === "string" ? params.item : "potion";
          const cost = typeof params.cost === "number" ? params.cost : 50;
          return {
            nextState: { items: [...prev.items, item] },
            events: [
              {
                type: "wallet.deduct",
                targetPluginId: "wallet",
                payload: { amount: cost },
              },
            ],
            actionFacts: [{ summary: `Bought ${item} for ${cost}g` }],
          };
        }
        return { rejected: true, reason: `Unknown action: ${actionType}` };
      },
    };

    const walletPlugin: MvuPluginV2<WalletState, Record<string, unknown>> = {
      id: "wallet",
      version: "1.0.0",
      schemaVersion: 1,
      manifest: { extractionMode: "none" },
      initialState: () => ({ gold: 30 }),
      migrate: () => ({ gold: 30 }),
      extractionSpec: makeEmptyValidator(),
      reduce: (prev) => prev,
      formatSummary: (s) => `Gold ${s.gold}`,
      handleEvent(prev, event) {
        if (event.type === "wallet.deduct") {
          const amount = typeof event.payload.amount === "number" ? event.payload.amount : 0;
          if (amount < 0) {
            throw new Error("negative_amount_boom");
          }
          if (prev.gold < amount) {
            return { rejected: true, reason: "insufficient_gold" };
          }
          return {
            nextState: { gold: prev.gold - amount },
            actionFacts: [{ summary: `Spent ${amount}g` }],
          };
        }
        return { nextState: prev };
      },
    };

    engine.registerPlugin(shopPlugin);
    engine.registerPlugin(walletPlugin);

    // 1. Rejected in downstream plugin -> shop state must NOT mutate and no StagedDraft created
    const rejected = engine.dispatchAction({
      pluginId: "shop",
      actionType: "buy_item",
      params: { item: "sword", cost: 100 },
      baseEnvelope: null,
      baseTurnUid: "turn-1",
      baseSwipeUid: "swipe-1",
      nowMs: 1000,
    });
    expect(rejected.ok).toBe(false);
    expect(rejected.failureCode).toBe("TRANSACTION_REJECTED");
    expect(rejected.reason).toBe("insufficient_gold");
    expect(rejected.draftNamespaces.shop).toEqual({ items: [] });
    expect(rejected.draftNamespaces.wallet).toEqual({ gold: 30 });
    expect(rejected.emittedFacts).toEqual([]);
    expect(engine.getStagedDraftManager().getDraft()).toBeNull();

    // 2. Exception in downstream plugin -> atomic 0 side effects
    const exploded = engine.dispatchAction({
      pluginId: "shop",
      actionType: "buy_item",
      params: { item: "cursed", cost: -5 },
      baseEnvelope: null,
      baseTurnUid: "turn-1",
      baseSwipeUid: "swipe-1",
      nowMs: 1001,
    });
    expect(exploded.ok).toBe(false);
    expect(exploded.failureCode).toBe("PLUGIN_EXCEPTION");
    expect(engine.getStagedDraftManager().getDraft()).toBeNull();

    // 3. Valid purchase -> both plugins update atomically and accumulate ActionFacts
    const ok = engine.dispatchAction({
      pluginId: "shop",
      actionType: "buy_item",
      params: { item: "herb", cost: 20 },
      baseEnvelope: null,
      baseTurnUid: "turn-1",
      baseSwipeUid: "swipe-1",
      nowMs: 1002,
    });
    expect(ok.ok).toBe(true);
    expect(ok.draftNamespaces.shop).toEqual({ items: ["herb"] });
    expect(ok.draftNamespaces.wallet).toEqual({ gold: 10 });
    expect(ok.emittedFacts.map((f) => f.summary)).toEqual(["Bought herb for 20g", "Spent 20g"]);
    expect(engine.getStagedDraftManager().getDraft()?.pendingFacts.length).toBe(2);
  });

  it("enforces MAX_DOMAIN_EVENT_HOPS = 8 cycle protection and deterministic lexicographical broadcast", () => {
    const engine = createKernelEngine({ world: TEST_WORLD });
    const trace: string[] = [];

    const makePingPong = (
      id: string,
      nextTarget: string,
    ): MvuPluginV2<{ count: number }, Record<string, unknown>> => ({
      id,
      version: "1.0.0",
      schemaVersion: 1,
      initialState: () => ({ count: 0 }),
      migrate: () => ({ count: 0 }),
      extractionSpec: makeEmptyValidator(),
      reduce: (prev) => prev,
      formatSummary: (s) => `${id}:${s.count}`,
      handleAction(prev, actionType) {
        if (actionType === "loop") {
          return {
            nextState: { count: prev.count + 1 },
            events: [{ type: "ping", targetPluginId: nextTarget, payload: {} }],
          };
        }
        if (actionType === "broadcast") {
          return {
            nextState: { count: prev.count + 1 },
            events: [{ type: "chain.step", payload: { tag: "start" } }],
          };
        }
        return { nextState: prev };
      },
      handleEvent(prev, event) {
        if (event.type === "ping") {
          return {
            nextState: { count: prev.count + 1 },
            events: [{ type: "ping", targetPluginId: nextTarget, payload: {} }],
          };
        }
        if (event.type === "chain.step") {
          trace.push(`${id}@hop${event.hop}`);
          return { nextState: { count: prev.count + 10 } };
        }
        return { nextState: prev };
      },
    });

    // Register out of alphabetical order to verify lexicographical dispatch
    engine.registerPlugin(makePingPong("z-node", "a-node"));
    engine.registerPlugin(makePingPong("b-node", "z-node"));
    engine.registerPlugin(makePingPong("a-node", "z-node"));

    // 1. Infinite ping-pong exceeds MAX_DOMAIN_EVENT_HOPS = 8 -> atomic rollback
    expect(MAX_DOMAIN_EVENT_HOPS).toBe(8);
    const loopRes = engine.dispatchAction({
      pluginId: "a-node",
      actionType: "loop",
      baseEnvelope: null,
      baseTurnUid: "t-loop",
      baseSwipeUid: "s-loop",
      nowMs: 2000,
    });
    expect(loopRes.ok).toBe(false);
    expect(loopRes.failureCode).toBe("MAX_EVENT_HOPS_EXCEEDED");
    expect(loopRes.draftNamespaces["a-node"]).toEqual({ count: 0 });
    expect(loopRes.draftNamespaces["z-node"]).toEqual({ count: 0 });
    expect(engine.getStagedDraftManager().getDraft()).toBeNull();

    // 2. Broadcast from a-node -> b-node then z-node strictly in lexicographical order
    const bcastRes = engine.dispatchAction({
      pluginId: "a-node",
      actionType: "broadcast",
      baseEnvelope: null,
      baseTurnUid: "t-bcast",
      baseSwipeUid: "s-bcast",
      nowMs: 2001,
    });
    expect(bcastRes.ok).toBe(true);
    expect(trace).toEqual(["b-node@hop1", "z-node@hop1"]);
    expect(bcastRes.draftNamespaces["b-node"]).toEqual({ count: 10 });
    expect(bcastRes.draftNamespaces["z-node"]).toEqual({ count: 10 });
  });

  it("advances logicalClock via clock.tick and round-trips through SnapshotStorageCodec", () => {
    const engine = createKernelEngine({ world: TEST_WORLD });
    const codec = createFullSnapshotCodec();

    const buffPlugin: MvuPluginV2<{ remainingHours: number }, Record<string, unknown>> = {
      id: "buffs",
      version: "1.0.0",
      schemaVersion: 1,
      manifest: { extractionMode: "none" },
      initialState: () => ({ remainingHours: 5 }),
      migrate: () => ({ remainingHours: 5 }),
      extractionSpec: makeEmptyValidator(),
      reduce: (prev) => prev,
      formatSummary: (s) => `Buff ${s.remainingHours}h`,
      handleEvent(prev, event) {
        if (event.type === CLOCK_TICK_EVENT_TYPE) {
          const hrs = typeof event.payload.hoursDelta === "number" ? event.payload.hoursDelta : 0;
          return {
            nextState: { remainingHours: Math.max(0, prev.remainingHours - hrs) },
            actionFacts: [{ summary: `Buff decayed by ${hrs}h` }],
          };
        }
        return { nextState: prev };
      },
    };

    engine.registerPlugin(buffPlugin);

    const tickRes = engine.tickClock({
      payload: { turnsDelta: 1, hoursDelta: 2, minutesDelta: 75, reason: "travel" },
      baseEnvelope: null,
      baseTurnUid: "",
      baseSwipeUid: "",
      nowMs: 3000,
    });
    expect(tickRes.ok).toBe(true);
    expect(tickRes.logicalClock).toEqual({ turn: 1, elapsedHours: 3, elapsedMinutes: 15 });
    expect(tickRes.draftNamespaces.buffs).toEqual({ remainingHours: 3 });

    const committed = engine.commitTurn({
      turnUid: "turn-clock-1",
      swipeUid: "swipe-clock-1",
      content: "Arrived at the village.",
      updatedAtMs: 3100,
      ancestorState: null,
    });
    expect(committed.status).toBe("committed");
    expect(committed.envelope?.meta.logicalClock).toEqual({
      turn: 1,
      elapsedHours: 3,
      elapsedMinutes: 15,
    });
    expect(committed.envelope?.namespaces.buffs).toEqual({ remainingHours: 3 });

    // Codec encode/decode preserves logicalClock cleanly
    if (!committed.envelope) throw new Error("expected committed envelope");
    const encoded = codec.encode(committed.envelope);
    expect(encoded.ok).toBe(true);
    const decoded = codec.decode(encoded.payload);
    expect(decoded).toEqual(committed.envelope);
  });

  it("isolates StagedDraft from immutable Floor N, merges on Floor N+1, and discards cleanly on Swipe/restore", () => {
    const engine = createKernelEngine({ world: TEST_WORLD });

    const craftPlugin: MvuPluginV2<{ wood: number; spears: number }, { woodDelta?: number }> = {
      id: "craft",
      version: "1.0.0",
      schemaVersion: 1,
      manifest: { extractionMode: "hybrid" },
      initialState: () => ({ wood: 10, spears: 0 }),
      migrate: () => ({ wood: 10, spears: 0 }),
      extractionSpec: {
        promptHint: "Extract woodDelta",
        collectionCaps: {},
        validate(raw) {
          if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
            return { ok: false, reason: "must be object" };
          }
          const rec = raw as Record<string, unknown>;
          if (rec.woodDelta !== undefined && typeof rec.woodDelta !== "number") {
            return { ok: false, reason: "woodDelta must be number" };
          }
          return {
            ok: true,
            value: typeof rec.woodDelta === "number" ? { woodDelta: rec.woodDelta } : {},
          };
        },
      },
      reduce(prev, delta) {
        return { ...prev, wood: prev.wood + (delta.woodDelta ?? 0) };
      },
      formatSummary: (s) => `Wood:${s.wood} Spears:${s.spears}`,
      handleAction(prev, actionType) {
        if (actionType === "craft_spear") {
          if (prev.wood < 3) return { rejected: true, reason: "not_enough_wood" };
          return {
            nextState: { wood: prev.wood - 3, spears: prev.spears + 1 },
            actionFacts: [{ summary: "Crafted 1 wooden spear (-3 wood)" }],
          };
        }
        return { rejected: true, reason: "unknown" };
      },
    };

    engine.registerPlugin(craftPlugin);

    // Commit Floor 1
    const floor1 = engine.commitTurn({
      turnUid: "turn-1",
      swipeUid: "swipe-1a",
      content: "Gathered supplies.",
      updatedAtMs: 4000,
      ancestorState: null,
    });
    expect(floor1.status).toBe("committed");
    if (!floor1.envelope) throw new Error("expected floor1 envelope");
    const floor1Env = floor1.envelope;
    expect(floor1Env.namespaces.craft).toEqual({ wood: 10, spears: 0 });

    // Perform 2 local 0-token actions after Floor 1
    const act1 = engine.dispatchAction({
      pluginId: "craft",
      actionType: "craft_spear",
      baseEnvelope: floor1Env,
      baseTurnUid: floor1Env.meta.turnUid,
      baseSwipeUid: floor1Env.meta.swipeUid,
      nowMs: 4010,
    });
    const act2 = engine.dispatchAction({
      pluginId: "craft",
      actionType: "craft_spear",
      baseEnvelope: floor1Env,
      baseTurnUid: floor1Env.meta.turnUid,
      baseSwipeUid: floor1Env.meta.swipeUid,
      nowMs: 4020,
    });
    expect(act1.ok).toBe(true);
    expect(act2.ok).toBe(true);

    // Floor 1 remains 100% immutable!
    expect(floor1Env.namespaces.craft).toEqual({ wood: 10, spears: 0 });
    expect(engine.getStagedDraftManager().getDraft()?.draftNamespaces.craft).toEqual({
      wood: 4,
      spears: 2,
    });
    expect(engine.getStagedDraftManager().getDraft()?.pendingFacts.length).toBe(2);

    // Serialize & restore StagedDraft (simulating mobile background kill recovery)
    const serialized = engine.getStagedDraftManager().serialize();
    expect(serialized).not.toBeNull();
    engine.getStagedDraftManager().discard();
    expect(engine.getStagedDraftManager().getDraft()).toBeNull();
    const restored = engine.getStagedDraftManager().restore(serialized);
    expect(restored?.draftNamespaces.craft).toEqual({ wood: 4, spears: 2 });

    // Commit Floor 2 merges StagedDraft (wood 4, spears 2) + sub-API delta (+5 wood) -> wood 9, spears 2
    const floor2 = engine.commitTurn({
      turnUid: "turn-2",
      swipeUid: "swipe-2a",
      content: "Found 5 logs along the trail.",
      updatedAtMs: 4100,
      ancestorState: floor1Env,
      rawDeltas: { craft: { woodDelta: 5 } },
    });
    expect(floor2.status).toBe("committed");
    expect(floor2.envelope?.namespaces.craft).toEqual({ wood: 9, spears: 2 });
    // StagedDraft consumed after commit
    expect(engine.getStagedDraftManager().getDraft()).toBeNull();

    // Swipe scenario: stage an action on Floor 1 (swipe-1a), then commit from Floor 1 (swipe-1b) -> draft ignored!
    engine.dispatchAction({
      pluginId: "craft",
      actionType: "craft_spear",
      baseEnvelope: floor1Env,
      baseTurnUid: "turn-1",
      baseSwipeUid: "swipe-1a",
      nowMs: 4200,
    });
    const swipedFloor1 = {
      ...floor1Env,
      meta: { ...floor1Env.meta, swipeUid: "swipe-1b" },
    };
    const floor2FromSwipeB = engine.commitTurn({
      turnUid: "turn-2b",
      swipeUid: "swipe-2b",
      content: "Alternate branch.",
      updatedAtMs: 4250,
      ancestorState: swipedFloor1,
      rawDeltas: { craft: {} },
    });
    expect(floor2FromSwipeB.envelope?.namespaces.craft).toEqual({ wood: 10, spears: 0 });
  });

  it("enforces Hub/Realm scopes, non-toggleable guard, and 0-token hot module toggling", () => {
    const engine = createKernelEngine({ world: TEST_WORLD });

    const corePlugin: MvuPluginV2<{ v: number }, Record<string, unknown>> = {
      id: "core-base",
      version: "1.0.0",
      schemaVersion: 1,
      manifest: { scope: "global", toggleable: false, order: 10, extractionMode: "subapi" },
      gmPrompt: "CORE_STATIC_RULE",
      initialState: () => ({ v: 1 }),
      migrate: () => ({ v: 1 }),
      extractionSpec: makeEmptyValidator(),
      reduce: (prev) => prev,
      formatSummary: (s) => `Core=${s.v}`,
    };

    const hubShopPlugin: MvuPluginV2<{ cash: number }, Record<string, unknown>> = {
      id: "hub-pawnshop",
      version: "1.0.0",
      schemaVersion: 1,
      manifest: { scope: "hub", toggleable: true, order: 20, extractionMode: "none" },
      gmPrompt: "HUB_PAWNSHOP_PROMPT",
      initialState: () => ({ cash: 500 }),
      migrate: () => ({ cash: 500 }),
      extractionSpec: makeEmptyValidator(),
      reduce: (prev) => prev,
      formatSummary: (s) => `Cash=${s.cash}`,
      buildCodexEntries: () => [
        {
          id: "hub-codex-1",
          pluginId: "hub-pawnshop",
          scope: "hub",
          keys: ["pawnshop"],
          alwaysOn: true,
          priority: 50,
          content: "Hub ledger lore",
        },
      ],
    };

    const realmHorrorPlugin: MvuPluginV2<{ sanity: number }, Record<string, unknown>> = {
      id: "realm-rules",
      version: "1.0.0",
      schemaVersion: 1,
      manifest: { scope: "realm", toggleable: true, order: 30, extractionMode: "subapi" },
      gmPrompt: "REALM_HORROR_PROMPT",
      initialState: () => ({ sanity: 100 }),
      migrate: () => ({ sanity: 100 }),
      extractionSpec: makeEmptyValidator(),
      reduce: (prev) => prev,
      formatSummary: (s) => `Sanity=${s.sanity}`,
    };

    engine.registerPlugin(realmHorrorPlugin);
    engine.registerPlugin(hubShopPlugin);
    engine.registerPlugin(corePlugin);

    // Non-toggleable core-base cannot be disabled
    expect(engine.setModuleEnabled("core-base", false).ok).toBe(false);

    // In Hub: core-base + hub-pawnshop active; realm-rules sleeping; sub-API only includes core-base (pawnshop is extractionMode: none)
    expect(engine.getActivePluginIds()).toEqual(["core-base", "hub-pawnshop"]);
    expect(engine.getSubApiExtractablePluginIds()).toEqual(["core-base"]);

    const hubCtx = engine.assembleContext({
      baseEnvelope: null,
      turnUid: "t-hub",
      swipeUid: "s-hub",
    });
    expect(hubCtx.layerA.includedPluginIds).toEqual(["core-base", "hub-pawnshop"]);
    expect(hubCtx.layerA.text).toContain("HUB_PAWNSHOP_PROMPT");
    expect(hubCtx.layerA.text).not.toContain("REALM_HORROR_PROMPT");

    // Hot-disable hub-pawnshop -> 0 bytes contributed across Layer A/B/C
    expect(engine.setModuleEnabled("hub-pawnshop", false).ok).toBe(true);
    const disabledCtx = engine.assembleContext({
      baseEnvelope: null,
      turnUid: "t-hub",
      swipeUid: "s-hub",
    });
    expect(disabledCtx.layerA.text).not.toContain("HUB_PAWNSHOP_PROMPT");
    expect(disabledCtx.layerB.recalledCodexIds).toEqual([]);
    expect(disabledCtx.layerC.text).not.toContain("Cash=");

    // Re-enable hub-pawnshop, then enter dynamic Realm -> hub-pawnshop auto-sleeps (0 token), realm-rules wakes up
    engine.setModuleEnabled("hub-pawnshop", true);
    engine.enterRealm({
      realmId: "midnight-hospital",
      name: "Midnight Hospital",
      kind: "realm",
      createdAtMs: 5000,
      rulesPrompt: "Rule #1: Never look behind.",
    });

    expect(engine.getActivePluginIds()).toEqual(["core-base", "realm-rules"]);
    expect(engine.getSubApiExtractablePluginIds()).toEqual(["core-base", "realm-rules"]);

    const realmCtx = engine.assembleContext({
      baseEnvelope: null,
      turnUid: "t-realm",
      swipeUid: "s-realm",
    });
    expect(realmCtx.layerA.text).toContain("REALM_HORROR_PROMPT");
    expect(realmCtx.layerA.text).toContain("Rule #1: Never look behind.");
    expect(realmCtx.layerA.text).not.toContain("HUB_PAWNSHOP_PROMPT");
    expect(realmCtx.layerB.recalledCodexIds).toEqual([]);

    // Exit back to Hub -> hub-pawnshop resumes cleanly
    engine.exitRealm();
    expect(engine.getActivePluginIds()).toEqual(["core-base", "hub-pawnshop"]);
  });

  it("assembles 3-layer context with HistoryDenoiser, keyword-recalled Dynamic Codex, and deterministic PRNG dice pool", () => {
    const engine = createKernelEngine({ world: TEST_WORLD });

    const lorePlugin: MvuPluginV2<{ loc: string }, Record<string, unknown>> = {
      id: "atlas-mini",
      version: "1.0.0",
      schemaVersion: 1,
      manifest: { order: 5, extractionMode: "none" },
      gmPrompt: "ATLAS_PROMPT",
      initialState: () => ({ loc: "harbor" }),
      migrate: () => ({ loc: "harbor" }),
      extractionSpec: makeEmptyValidator(),
      reduce: (prev) => prev,
      formatSummary: (s) => `Location=${s.loc}`,
      buildCodexEntries: () => [
        {
          id: "loc-harbor",
          pluginId: "atlas-mini",
          scope: "global",
          keys: ["harbor", "dock"],
          priority: 100,
          content: "Foggy Harbor: controlled by the Tide Guild.",
        },
        {
          id: "loc-volcano",
          pluginId: "atlas-mini",
          scope: "global",
          keys: ["volcano", "lava"],
          priority: 90,
          content: "Volcano Peak: unmentioned so must contribute 0 bytes.",
        },
      ],
      buildDeclarativePanel: (state) => ({
        panelId: "atlas-panel",
        pluginId: "atlas-mini",
        title: "Atlas",
        sections: [
          {
            id: "main",
            widgets: [{ kind: "key_value", label: "Current", value: state.loc }],
          },
        ],
      }),
    };

    engine.registerPlugin(lorePlugin);

    // HistoryDenoiser: depth 0 strips <think> only, depth 2 strips <director_notes>, depth 4 collapses <fight>
    const messages = [
      { role: "assistant" as const, content: "<fight>Old battle</fight> Old story" },
      { role: "user" as const, content: "Next" },
      { role: "assistant" as const, content: "<director_notes>Hidden</director_notes> Mid story" },
      { role: "user" as const, content: "Walk to the harbor" },
      {
        role: "assistant" as const,
        content: "<think>Chain</think><fight>Fresh clash</fight> Harbor mist.",
      },
    ];

    const denoised = denoiseHistoryMessages(messages, [
      { tagName: "think", minDepth: 0, mode: "strip" },
      { tagName: "director_notes", minDepth: 2, mode: "strip" },
      { tagName: "fight", minDepth: 4, mode: "collapse", placeholder: "[战斗演出已折叠]" },
    ]);
    expect(denoised[0]?.content).toBe("[战斗演出已折叠] Old story");
    expect(denoised[2]?.content).toBe("Mid story");
    expect(denoised[4]?.content).toBe("<fight>Fresh clash</fight> Harbor mist.");
    expect(denoiseHistoryMessage("<think>secret</think>Visible", 0)).toBe("Visible");

    const ctx1 = engine.assembleContext({
      baseEnvelope: null,
      turnUid: "turn-dice-1",
      swipeUid: "swipe-dice-1",
      recentMessages: messages,
      includeDicePool: true,
    });
    const ctx2 = engine.assembleContext({
      baseEnvelope: null,
      turnUid: "turn-dice-1",
      swipeUid: "swipe-dice-1",
      recentMessages: messages,
      includeDicePool: true,
    });

    // Deterministic byte-identical assembly
    expect(ctx1.combinedPrompt).toBe(ctx2.combinedPrompt);
    // Unmentioned volcano entry contributes 0 bytes; harbor entry is recalled
    expect(ctx1.layerB.recalledCodexIds).toEqual(["loc-harbor"]);
    expect(ctx1.layerB.text).toContain("Foggy Harbor");
    expect(ctx1.layerB.text).not.toContain("Volcano Peak");

    // Layer C includes live summary + deterministic pre-rolled dice pool
    expect(ctx1.layerC.text).toContain("Location=harbor");
    expect(ctx1.layerC.text).toContain("[DETERMINISTIC_DICE_POOL]");
    expect(ctx1.layerC.dicePool).not.toBeNull();

    // Declarative panel collection
    const panels = engine.buildDeclarativePanels(null);
    expect(panels.length).toBe(1);
    expect(panels[0]?.panelId).toBe("atlas-panel");
  });

  it("generates deterministic, in-bounds PRNG dice pools and unique MBTI candidates", () => {
    const poolA1 = generatePreRolledDicePool({ turnUid: "t-1", swipeUid: "s-1" });
    const poolA2 = generatePreRolledDicePool({ turnUid: "t-1", swipeUid: "s-1" });
    const poolB = generatePreRolledDicePool({ turnUid: "t-1", swipeUid: "s-2" });

    expect(poolA1).toEqual(poolA2);
    expect(formatPreRolledDicePool(poolA1)).toBe(formatPreRolledDicePool(poolA2));
    expect(poolA1.d20).not.toEqual(poolB.d20);

    for (const roll of poolA1.d20) {
      expect(roll).toBeGreaterThanOrEqual(1);
      expect(roll).toBeLessThanOrEqual(20);
    }
    for (const roll of poolA1.d100) {
      expect(roll).toBeGreaterThanOrEqual(1);
      expect(roll).toBeLessThanOrEqual(100);
    }
    expect(new Set(poolA1.mbtiCandidates).size).toBe(poolA1.mbtiCandidates.length);

    const rng = createDeterministicRng("t-1", "s-1", 3);
    expect(rng.pick(["alpha", "beta", "gamma"])).toBeTypeOf("string");
  });

  it("isolates optional plugin validation failures without blocking critical plugin commits, and stays 100% V1 compatible", () => {
    const engine = createKernelEngine({ world: TEST_WORLD });

    // Pure V1 MvuPlugin (no manifest, no V2 hooks)
    const v1CriticalPlugin: MvuPlugin<{ hp: number }, { hpDelta?: number }> = {
      id: "v1-critical",
      version: "1.0.0",
      schemaVersion: 1,
      initialState: () => ({ hp: 100 }),
      migrate: () => ({ hp: 100 }),
      extractionSpec: {
        promptHint: "hpDelta",
        collectionCaps: {},
        validate(raw) {
          if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
            return { ok: false, reason: "must be object" };
          }
          const rec = raw as Record<string, unknown>;
          if (rec.hpDelta !== undefined && typeof rec.hpDelta !== "number") {
            return { ok: false, reason: "hpDelta must be number" };
          }
          return {
            ok: true,
            value: typeof rec.hpDelta === "number" ? { hpDelta: rec.hpDelta } : {},
          };
        },
      },
      reduce: (prev, delta) => ({ hp: prev.hp + (delta.hpDelta ?? 0) }),
      formatSummary: (s) => `HP ${s.hp}`,
    };

    const optionalFlakyPlugin: MvuPluginV2<{ notes: number }, { add?: number }> = {
      id: "optional-flavor",
      version: "1.0.0",
      schemaVersion: 1,
      manifest: { criticality: "optional" },
      initialState: () => ({ notes: 1 }),
      migrate: () => ({ notes: 1 }),
      extractionSpec: {
        promptHint: "add",
        collectionCaps: {},
        validate(raw) {
          if (typeof raw === "object" && raw !== null && !Array.isArray(raw)) {
            const rec = raw as Record<string, unknown>;
            if (typeof rec.add === "number") {
              return { ok: true, value: { add: rec.add } };
            }
          }
          return { ok: false, reason: "bad optional payload" };
        },
      },
      reduce: (prev, delta) => ({ notes: prev.notes + (delta.add ?? 0) }),
      formatSummary: (s) => `Notes ${s.notes}`,
    };

    engine.registerPlugin(v1CriticalPlugin);
    engine.registerPlugin(optionalFlakyPlugin);

    // Optional plugin receives bad delta -> records error and keeps base state, but V1 critical plugin still commits!
    const res = engine.commitTurn({
      turnUid: "t-opt-1",
      swipeUid: "s-opt-1",
      content: "Took 15 damage.",
      updatedAtMs: 6000,
      ancestorState: null,
      rawDeltas: {
        "v1-critical": { hpDelta: -15 },
        "optional-flavor": { add: "not-a-number" },
      },
    });

    expect(res.status).toBe("committed");
    expect(res.envelope?.namespaces["v1-critical"]).toEqual({ hp: 85 });
    expect(res.envelope?.namespaces["optional-flavor"]).toEqual({ notes: 1 });
    expect(res.pluginErrors.length).toBe(1);
    expect(res.pluginErrors[0]?.pluginId).toBe("optional-flavor");
  });

  it("supports MvuPromptPack superseding plugin gmPrompt, per-section overrides, and 0-byte external worldbook mode", () => {
    const pack = {
      packId: "verbatim-test",
      version: "1.0.0",
      displayName: "Verbatim Pack",
      sections: [
        {
          id: "gm:core",
          target: "main_gm" as const,
          title: "Core GM",
          defaultEnabled: true,
          order: 80,
          linkedPluginId: "mvu-base",
          content: "<mvu_gm_core>FULL_VERBATIM_CORE_RULES</mvu_gm_core>",
        },
        {
          id: "gm:combat",
          target: "main_gm" as const,
          title: "Combat GM",
          defaultEnabled: true,
          order: 90,
          linkedPluginId: "d20-combat",
          content: "<mvu_gm_ext_combat>FULL_VERBATIM_COMBAT_RULES</mvu_gm_ext_combat>",
        },
      ],
    };

    const withPack = assembleContext({
      activeModulePrompts: [
        { pluginId: "mvu-base", order: 10, gmPrompt: "SHORT_BUILTIN_CORE" },
        { pluginId: "d20-combat", order: 20, gmPrompt: "SHORT_BUILTIN_COMBAT" },
      ],
      promptPacks: [pack],
      promptOverrides: {
        "gm:combat": { enabled: false },
      },
    });

    expect(withPack.layerA.text).toContain("FULL_VERBATIM_CORE_RULES");
    expect(withPack.layerA.text).not.toContain("SHORT_BUILTIN_CORE");
    expect(withPack.layerA.text).not.toContain("FULL_VERBATIM_COMBAT_RULES");
    expect(withPack.layerA.text).not.toContain("SHORT_BUILTIN_COMBAT");

    const externalMode = assembleContext({
      activeModulePrompts: [{ pluginId: "mvu-base", order: 10, gmPrompt: "SHORT_BUILTIN_CORE" }],
      promptPacks: [pack],
      includePluginGmPrompts: false,
    });
    expect(externalMode.layerA.byteLength).toBe(0);
    expect(externalMode.layerA.text).toBe("");
  });
});

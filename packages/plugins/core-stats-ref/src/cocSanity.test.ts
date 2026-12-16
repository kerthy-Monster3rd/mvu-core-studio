import type {
  DomainEvent,
  PluginExecutionContext,
  PluginReadContext,
  RealmStateSlot,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import { CORE_DOMAIN_EVENTS } from "@mvu/protocol";
import { describe, expect, it } from "vitest";
import {
  COC_SANITY_GM_PROMPT,
  COC_SANITY_MANIFEST,
  COC_SANITY_PLUGIN_ID,
  COC_SANITY_SCHEMA_VERSION,
  COC_SANITY_VERSION,
  type CocSanityState,
  cocSanityDslRoute,
  createCocSanityPlugin,
  createInitialCocSanityState,
  migrateCocSanityState,
  reduceCocSanityState,
  validateCocSanityDelta,
} from "./cocSanity.js";

const world: WorldDomainSnapshot = {
  worldId: "world-arkham",
  characterId: "investigator-1",
  loreEntries: [],
};

const sampleRealm: RealmStateSlot = {
  realmId: "realm-innsmouth",
  name: "印斯茅斯",
  kind: "realm",
  createdAtMs: 1_700_000_000_000,
};

function makeReadCtx(activeRealm: RealmStateSlot | null = null): PluginReadContext {
  return {
    world,
    activeRealm,
    logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 0 },
    readNamespace: () => undefined,
  };
}

function makeExecCtx(rollResult: readonly number[]): PluginExecutionContext {
  return {
    ...makeReadCtx(sampleRealm),
    turnUid: "turn-1",
    swipeUid: "swipe-1",
    actionSeq: 1,
    rng: {
      nextFloat: () => 0.5,
      nextInt: (min) => min,
      rollDice: () => rollResult,
      pick: <T>(items: readonly T[]): T => {
        const first = items[0];
        if (first === undefined) {
          throw new Error("empty items");
        }
        return first;
      },
    },
  };
}

function makeEvent(type: string, payload: Readonly<Record<string, unknown>> = {}): DomainEvent {
  return {
    eventId: "evt-1",
    sourcePluginId: "clock",
    hop: 0,
    type,
    payload,
  };
}

describe("cocSanity state machine & plugin", () => {
  describe("initial state and metadata", () => {
    it("creates clean initial state and exposes plugin metadata", () => {
      const init = createInitialCocSanityState();
      expect(init).toEqual({
        san: 65,
        maxSan: 99,
        mythos: 0,
        madness: null,
        madnessRoundsRemaining: 0,
        lastTrigger: "",
      });

      const plugin = createCocSanityPlugin();
      expect(plugin.id).toBe(COC_SANITY_PLUGIN_ID);
      expect(plugin.version).toBe(COC_SANITY_VERSION);
      expect(plugin.schemaVersion).toBe(COC_SANITY_SCHEMA_VERSION);
      expect(plugin.manifest).toBe(COC_SANITY_MANIFEST);
      expect(plugin.gmPrompt).toBe(COC_SANITY_GM_PROMPT);
      expect(plugin.initialState()).toEqual(init);
    });
  });

  describe("migrateCocSanityState", () => {
    it.each<{ readonly label: string; readonly input: unknown }>([
      { label: "null", input: null },
      { label: "undefined", input: undefined },
      { label: "string", input: "corrupted" },
      { label: "array", input: [65] },
      { label: "number", input: 42 },
    ])("falls back to initial state for non-plain input: $label", ({ input }) => {
      expect(migrateCocSanityState(input)).toEqual(createInitialCocSanityState());
    });

    it("clamps mythos/san/madnessRoundsRemaining, trims madness, and slices long strings", () => {
      const longMadness = `  ${"狂".repeat(90)}  `;
      const longTrigger = "t".repeat(150);
      const migrated = migrateCocSanityState({
        mythos: 39.6,
        san: 95,
        madness: longMadness,
        madnessRoundsRemaining: 150,
        lastTrigger: longTrigger,
      });

      expect(migrated.mythos).toBe(40);
      expect(migrated.maxSan).toBe(59);
      expect(migrated.san).toBe(59);
      expect(migrated.madness).toBe("狂".repeat(80));
      expect(migrated.madnessRoundsRemaining).toBe(99);
      expect(migrated.lastTrigger).toHaveLength(120);
    });

    it("clears madness when rounds remaining is 0 or non-finite, and handles mythos cap at 99", () => {
      const zeroRounds = migrateCocSanityState({
        san: 40,
        mythos: 10,
        madness: "恐惧症",
        madnessRoundsRemaining: 0,
      });
      expect(zeroRounds.madness).toBeNull();
      expect(zeroRounds.madnessRoundsRemaining).toBe(0);

      const blankMadness = migrateCocSanityState({
        san: Number.NaN,
        mythos: 60,
        madness: "   ",
        madnessRoundsRemaining: 5,
        lastTrigger: 123,
      });
      expect(blankMadness).toEqual({
        san: 39,
        maxSan: 39,
        mythos: 60,
        madness: null,
        madnessRoundsRemaining: 0,
        lastTrigger: "",
      });

      const maxedMythos = migrateCocSanityState({
        san: 10,
        mythos: 120,
      });
      expect(maxedMythos.mythos).toBe(99);
      expect(maxedMythos.maxSan).toBe(0);
      expect(maxedMythos.san).toBe(0);

      const nanMythosNegSan = migrateCocSanityState({
        san: -20,
        mythos: Number.POSITIVE_INFINITY,
        madness: "幻听",
        madnessRoundsRemaining: Number.NaN,
      });
      expect(nanMythosNegSan.mythos).toBe(0);
      expect(nanMythosNegSan.maxSan).toBe(99);
      expect(nanMythosNegSan.san).toBe(0);
      expect(nanMythosNegSan.madness).toBeNull();
      expect(nanMythosNegSan.madnessRoundsRemaining).toBe(0);
    });
  });

  describe("validateCocSanityDelta", () => {
    it.each<{
      readonly label: string;
      readonly input: unknown;
      readonly ok: boolean;
      readonly expectedReason?: string;
    }>([
      { label: "root null", input: null, ok: false, expectedReason: "plain object" },
      { label: "root array", input: [], ok: false, expectedReason: "plain object" },
      { label: "empty delta", input: {}, ok: true },
      {
        label: "full valid delta",
        input: {
          sanityDelta: -10,
          mythosDelta: 5,
          madness: "偏执狂",
          madnessRounds: 4,
          reason: "目睹深潜者",
        },
        ok: true,
      },
      { label: "sanityDelta min -99", input: { sanityDelta: -99 }, ok: true },
      { label: "sanityDelta max 99", input: { sanityDelta: 99 }, ok: true },
      {
        label: "sanityDelta < -99",
        input: { sanityDelta: -100 },
        ok: false,
        expectedReason: "sanityDelta",
      },
      {
        label: "sanityDelta > 99",
        input: { sanityDelta: 100 },
        ok: false,
        expectedReason: "sanityDelta",
      },
      {
        label: "sanityDelta NaN",
        input: { sanityDelta: Number.NaN },
        ok: false,
        expectedReason: "sanityDelta",
      },
      {
        label: "sanityDelta Infinity",
        input: { sanityDelta: Number.POSITIVE_INFINITY },
        ok: false,
        expectedReason: "sanityDelta",
      },
      {
        label: "sanityDelta string",
        input: { sanityDelta: "-5" },
        ok: false,
        expectedReason: "sanityDelta",
      },
      { label: "mythosDelta min 0", input: { mythosDelta: 0 }, ok: true },
      { label: "mythosDelta max 99", input: { mythosDelta: 99 }, ok: true },
      {
        label: "mythosDelta < 0",
        input: { mythosDelta: -1 },
        ok: false,
        expectedReason: "mythosDelta",
      },
      {
        label: "mythosDelta > 99",
        input: { mythosDelta: 100 },
        ok: false,
        expectedReason: "mythosDelta",
      },
      {
        label: "mythosDelta NaN",
        input: { mythosDelta: Number.NaN },
        ok: false,
        expectedReason: "mythosDelta",
      },
      { label: "madness null", input: { madness: null }, ok: true },
      { label: "madness max 80", input: { madness: "m".repeat(80) }, ok: true },
      {
        label: "madness > 80",
        input: { madness: "m".repeat(81) },
        ok: false,
        expectedReason: "madness",
      },
      {
        label: "madness non-string",
        input: { madness: 123 },
        ok: false,
        expectedReason: "madness",
      },
      { label: "madnessRounds min 0", input: { madnessRounds: 0 }, ok: true },
      { label: "madnessRounds max 99", input: { madnessRounds: 99 }, ok: true },
      {
        label: "madnessRounds < 0",
        input: { madnessRounds: -1 },
        ok: false,
        expectedReason: "madnessRounds",
      },
      {
        label: "madnessRounds > 99",
        input: { madnessRounds: 100 },
        ok: false,
        expectedReason: "madnessRounds",
      },
      {
        label: "madnessRounds Infinity",
        input: { madnessRounds: Number.NEGATIVE_INFINITY },
        ok: false,
        expectedReason: "madnessRounds",
      },
      { label: "reason max 120", input: { reason: "r".repeat(120) }, ok: true },
      {
        label: "reason > 120",
        input: { reason: "r".repeat(121) },
        ok: false,
        expectedReason: "reason",
      },
      { label: "reason non-string", input: { reason: null }, ok: false, expectedReason: "reason" },
    ])("$label -> ok=$ok", ({ input, ok, expectedReason }) => {
      const res = validateCocSanityDelta(input);
      expect(res.ok).toBe(ok);
      if (!res.ok && expectedReason) {
        expect(res.reason).toContain(expectedReason);
      }
    });
  });

  describe("reduceCocSanityState", () => {
    it("handles minor SAN loss without triggering madness", () => {
      const prev = createInitialCocSanityState();
      const next = reduceCocSanityState(prev, { sanityDelta: -4, reason: "诡异低语" }, world);
      expect(next.san).toBe(61);
      expect(next.madness).toBeNull();
      expect(next.madnessRoundsRemaining).toBe(0);
      expect(next.lastTrigger).toBe("诡异低语");
    });

    it("triggers acute temporary madness at single loss threshold (-5) and clamps massive loss to 0", () => {
      const prev = createInitialCocSanityState();
      const acute = reduceCocSanityState(prev, { sanityDelta: -5, reason: "血月异象" }, world);
      expect(acute.san).toBe(60);
      expect(acute.madness).toBe("临时疯狂(急性发作)");
      expect(acute.madnessRoundsRemaining).toBe(3);

      const massive = reduceCocSanityState(
        createInitialCocSanityState(),
        { sanityDelta: -99, reason: "直视古神" },
        world,
      );
      expect(massive.san).toBe(0);
      expect(massive.madness).toBe("临时疯狂(急性发作)");
      expect(massive.madnessRoundsRemaining).toBe(3);
    });

    it("preserves existing madness when taking another >=5 SAN loss without explicit madness override", () => {
      const existing: CocSanityState = {
        san: 40,
        maxSan: 99,
        mythos: 0,
        madness: "不定性疯狂：深海恐惧",
        madnessRoundsRemaining: 7,
        lastTrigger: "旧触发",
      };
      const next = reduceCocSanityState(existing, { sanityDelta: -6 }, world);
      expect(next.san).toBe(34);
      expect(next.madness).toBe("不定性疯狂：深海恐惧");
      expect(next.madnessRoundsRemaining).toBe(7);
      expect(next.lastTrigger).toBe("旧触发");
    });

    it("applies explicit madness, clamps rounds, and clears madness when madness is null", () => {
      const prev = createInitialCocSanityState();
      const withCustomRounds = reduceCocSanityState(
        prev,
        { madness: "  狂躁发作  ", madnessRounds: 0 },
        world,
      );
      expect(withCustomRounds.madness).toBe("狂躁发作");
      expect(withCustomRounds.madnessRoundsRemaining).toBe(1);

      const withDefaultRounds = reduceCocSanityState(prev, { madness: "木僵" }, world);
      expect(withDefaultRounds.madness).toBe("木僵");
      expect(withDefaultRounds.madnessRoundsRemaining).toBe(3);

      const keepPrevRounds = reduceCocSanityState(
        { ...prev, madness: "旧疯狂", madnessRoundsRemaining: 6 },
        { madness: "新疯狂" },
        world,
      );
      expect(keepPrevRounds.madness).toBe("新疯狂");
      expect(keepPrevRounds.madnessRoundsRemaining).toBe(6);

      const clearedEvenOnBigLoss = reduceCocSanityState(
        keepPrevRounds,
        { sanityDelta: -10, madness: null, reason: "强制镇静" },
        world,
      );
      expect(clearedEvenOnBigLoss.madness).toBeNull();
      expect(clearedEvenOnBigLoss.madnessRoundsRemaining).toBe(0);
      expect(clearedEvenOnBigLoss.san).toBe(55);
    });

    it("caps SAN recovery at maxSan and lowers maxSan when mythos grows (including permanent 0 cap)", () => {
      const prev: CocSanityState = {
        san: 80,
        maxSan: 90,
        mythos: 9,
        madness: null,
        madnessRoundsRemaining: 0,
        lastTrigger: "",
      };

      const healed = reduceCocSanityState(prev, { sanityDelta: 50 }, world);
      expect(healed.san).toBe(90);
      expect(healed.maxSan).toBe(90);

      const mythosIncreased = reduceCocSanityState(healed, { mythosDelta: 30 }, world);
      expect(mythosIncreased.mythos).toBe(39);
      expect(mythosIncreased.maxSan).toBe(60);
      expect(mythosIncreased.san).toBe(60);

      const permanentZero = reduceCocSanityState(mythosIncreased, { mythosDelta: 99 }, world);
      expect(permanentZero.mythos).toBe(99);
      expect(permanentZero.maxSan).toBe(0);
      expect(permanentZero.san).toBe(0);
    });
  });

  describe("cocSanityDslRoute.translate", () => {
    it.each<{
      readonly label: string;
      readonly call: {
        readonly method: string;
        readonly path?: string;
        readonly args: readonly (string | number | boolean)[];
      };
      readonly expected: Readonly<Record<string, unknown>> | null;
    }>([
      {
        label: "san with delta only",
        call: { method: "san", args: [-5] },
        expected: { sanityDelta: -5 },
      },
      {
        label: "san with delta and truncated reason",
        call: { method: "san", args: [-3, "r".repeat(130)] },
        expected: { sanityDelta: -3, reason: "r".repeat(120) },
      },
      {
        label: "san with NaN rejected",
        call: { method: "san", args: [Number.NaN] },
        expected: null,
      },
      {
        label: "set madness with truncated string",
        call: { method: "set", path: "理智.临时疯狂", args: ["m".repeat(90)] },
        expected: { madness: "m".repeat(80), madnessRounds: 3 },
      },
      {
        label: "set madness wrong arg type",
        call: { method: "set", path: "理智.临时疯狂", args: [123] },
        expected: null,
      },
      {
        label: "unset madness",
        call: { method: "unset", path: "理智.临时疯狂", args: [] },
        expected: { madness: null },
      },
      {
        label: "add mythos rounds and clamps negative to 0",
        call: { method: "add", path: "理智.克苏鲁神话", args: [4.6] },
        expected: { mythosDelta: 5 },
      },
      {
        label: "add negative mythos clamps to 0",
        call: { method: "add", path: "理智.克苏鲁神话", args: [-3] },
        expected: { mythosDelta: 0 },
      },
      {
        label: "add mythos NaN rejected",
        call: { method: "add", path: "理智.克苏鲁神话", args: [Number.NaN] },
        expected: null,
      },
      {
        label: "unmatched route returns null",
        call: { method: "set", path: "理智.未知", args: ["x"] },
        expected: null,
      },
    ])("$label", ({ call, expected }) => {
      expect(cocSanityDslRoute.translate(call)).toEqual(expected);
    });
  });

  describe("plugin actions, events, codex, panel, and summary", () => {
    it("handles sanity_check pass, fail, fallback roll, and invalid params", () => {
      const plugin = createCocSanityPlugin();
      const init = plugin.initialState();

      // Passed check (roll 20 <= 65) with custom passLoss and trimmed reason
      const passedOut = plugin.handleAction?.(
        init,
        "sanity_check",
        { passLoss: 2, failLoss: 10, reason: "  翻阅古籍  " },
        makeExecCtx([20]),
      );
      expect(passedOut && !passedOut.rejected).toBe(true);
      if (passedOut && !passedOut.rejected) {
        expect(passedOut.nextState.san).toBe(63);
        expect(passedOut.nextState.madness).toBeNull();
        expect(passedOut.events?.[0]?.type).toBe(CORE_DOMAIN_EVENTS.RESOURCE_CHANGED);
        expect(passedOut.actionFacts?.[0]?.summary).toContain("成功 (-2 SAN)");
      }

      // Failed check (roll 90 > 65) with non-finite params falling back to defaults (pass=1, fail=6)
      const failedOut = plugin.handleAction?.(
        init,
        "sanity_check",
        { passLoss: Number.NaN, failLoss: Number.POSITIVE_INFINITY, reason: "   " },
        makeExecCtx([90]),
      );
      expect(failedOut && !failedOut.rejected).toBe(true);
      if (failedOut && !failedOut.rejected) {
        expect(failedOut.nextState.san).toBe(59);
        expect(failedOut.nextState.madness).toBe("临时疯狂(急性发作)");
        expect(failedOut.actionFacts?.[0]?.summary).toContain("理智检定");
        expect(failedOut.actionFacts?.[0]?.summary).toContain("失败 (-6 SAN)");
      }

      // Empty dice roll falls back to 50 (<= 65 -> pass, default passLoss 1)
      const fallbackRollOut = plugin.handleAction?.(init, "sanity_check", {}, makeExecCtx([]));
      expect(fallbackRollOut && !fallbackRollOut.rejected).toBe(true);
      if (fallbackRollOut && !fallbackRollOut.rejected) {
        expect(fallbackRollOut.nextState.san).toBe(64);
        expect(fallbackRollOut.nextState.lastTrigger).toContain("d100=50");
      }
    });

    it("handles therapy action with clamping/defaults and rejects unsupported actions", () => {
      const plugin = createCocSanityPlugin();
      const madState: CocSanityState = {
        san: 40,
        maxSan: 99,
        mythos: 0,
        madness: "急性惊恐",
        madnessRoundsRemaining: 2,
        lastTrigger: "袭击",
      };

      const defaultTherapy = plugin.handleAction?.(
        madState,
        "therapy",
        { amount: Number.NaN },
        makeExecCtx([50]),
      );
      expect(defaultTherapy && !defaultTherapy.rejected).toBe(true);
      if (defaultTherapy && !defaultTherapy.rejected) {
        expect(defaultTherapy.nextState.san).toBe(43);
        expect(defaultTherapy.nextState.madness).toBeNull();
        expect(defaultTherapy.actionFacts?.[0]?.summary).toContain("+3 SAN");
      }

      const clampedTherapy = plugin.handleAction?.(
        madState,
        "therapy",
        { amount: 99 },
        makeExecCtx([50]),
      );
      expect(clampedTherapy && !clampedTherapy.rejected).toBe(true);
      if (clampedTherapy && !clampedTherapy.rejected) {
        expect(clampedTherapy.nextState.san).toBe(60);
      }

      const unsupported = plugin.handleAction?.(madState, "cast_spell", {}, makeExecCtx([50]));
      expect(unsupported).toEqual({
        rejected: true,
        reason: "Unsupported coc-sanity action: cast_spell",
      });
    });

    it("decays temporary madness on CLOCK_TICK and ignores irrelevant events", () => {
      const plugin = createCocSanityPlugin();
      const ctx = makeExecCtx([50]);
      const madState: CocSanityState = {
        san: 50,
        maxSan: 99,
        mythos: 0,
        madness: "幻觉",
        madnessRoundsRemaining: 3,
        lastTrigger: "",
      };

      // Partial decay with default turnsDelta (non-finite -> 1)
      const tick1 = plugin.handleEvent?.(
        madState,
        makeEvent(CORE_DOMAIN_EVENTS.CLOCK_TICK, { turnsDelta: Number.NaN }),
        ctx,
      );
      expect(tick1 && !tick1.rejected).toBe(true);
      if (tick1 && !tick1.rejected) {
        expect(tick1.nextState.madness).toBe("幻觉");
        expect(tick1.nextState.madnessRoundsRemaining).toBe(2);
        expect(tick1.actionFacts).toBeUndefined();
      }

      // Full decay with turnsDelta >= remaining
      const tick2 = plugin.handleEvent?.(
        madState,
        makeEvent(CORE_DOMAIN_EVENTS.CLOCK_TICK, { turnsDelta: 5 }),
        ctx,
      );
      expect(tick2 && !tick2.rejected).toBe(true);
      if (tick2 && !tick2.rejected) {
        expect(tick2.nextState.madness).toBeNull();
        expect(tick2.nextState.madnessRoundsRemaining).toBe(0);
        expect(tick2.actionFacts?.[0]?.summary).toContain("自然消退");
      }

      // Non-mad state or unrelated event returns prev untouched
      const saneState = createInitialCocSanityState();
      const noopTick = plugin.handleEvent?.(
        saneState,
        makeEvent(CORE_DOMAIN_EVENTS.CLOCK_TICK, { turnsDelta: 1 }),
        ctx,
      );
      expect(noopTick && !noopTick.rejected && noopTick.nextState).toBe(saneState);

      const otherEvent = plugin.handleEvent?.(
        madState,
        makeEvent(CORE_DOMAIN_EVENTS.RESOURCE_CHANGED, {}),
        ctx,
      );
      expect(otherEvent && !otherEvent.rejected && otherEvent.nextState).toBe(madState);
    });

    it("builds codex entries, declarative panel tones, and summary across all branches", () => {
      const plugin = createCocSanityPlugin();
      const init = plugin.initialState();

      // Clean state: empty codex, primary tone, summary without madness
      expect(plugin.buildCodexEntries?.(init, makeReadCtx(null))).toEqual([]);
      expect(plugin.formatSummary(init)).toBe("SAN 65/99 · 神话 0%");

      const primaryPanel = plugin.buildDeclarativePanel?.(init, makeReadCtx(null));
      const primaryMeter = primaryPanel?.sections[0]?.widgets[0];
      expect(primaryMeter?.kind).toBe("stat_bar");
      if (primaryMeter?.kind === "stat_bar") {
        expect(primaryMeter.tone).toBe("primary");
        expect(primaryMeter.max).toBe(99);
      }

      // Mythos > 0 without madness, no active realm -> warning tone (san=45)
      const mythosOnly: CocSanityState = {
        san: 45,
        maxSan: 89,
        mythos: 10,
        madness: null,
        madnessRoundsRemaining: 0,
        lastTrigger: "",
      };
      const mythosCodex = plugin.buildCodexEntries?.(mythosOnly, makeReadCtx(null)) ?? [];
      expect(mythosCodex).toHaveLength(1);
      expect(mythosCodex[0]?.alwaysOn).toBe(false);
      expect(mythosCodex[0]?.realmId).toBeUndefined();
      expect(mythosCodex[0]?.content).not.toContain("疯狂状态");

      const warningPanel = plugin.buildDeclarativePanel?.(mythosOnly, makeReadCtx(null));
      const warningMeter = warningPanel?.sections[0]?.widgets[0];
      if (warningMeter?.kind === "stat_bar") {
        expect(warningMeter.tone).toBe("warning");
      }

      // Active madness with activeRealm & san=0, maxSan=0 -> danger tone, max clamped to 1
      const criticalState: CocSanityState = {
        san: 0,
        maxSan: 0,
        mythos: 99,
        madness: "永久疯狂",
        madnessRoundsRemaining: 99,
        lastTrigger: "不可名状",
      };
      const madCodex = plugin.buildCodexEntries?.(criticalState, makeReadCtx(sampleRealm)) ?? [];
      expect(madCodex).toHaveLength(1);
      expect(madCodex[0]?.alwaysOn).toBe(true);
      expect(madCodex[0]?.realmId).toBe(sampleRealm.realmId);
      expect(madCodex[0]?.content).toContain("疯狂状态：永久疯狂（余99轮）");

      const dangerPanel = plugin.buildDeclarativePanel?.(criticalState, makeReadCtx(sampleRealm));
      const dangerMeter = dangerPanel?.sections[0]?.widgets[0];
      if (dangerMeter?.kind === "stat_bar") {
        expect(dangerMeter.tone).toBe("danger");
        expect(dangerMeter.max).toBe(1);
      }
      const statusWidget = dangerPanel?.sections[0]?.widgets[2];
      if (statusWidget?.kind === "key_value") {
        expect(statusWidget.value).toBe("永久疯狂 (99轮)");
      }
      expect(plugin.formatSummary(criticalState)).toBe("SAN 0/0 · 神话 99% [永久疯狂]");

      // Plugin migrate wrapper
      expect(plugin.migrate({ san: 50, mythos: 10 }, 1).maxSan).toBe(89);
    });
  });
});

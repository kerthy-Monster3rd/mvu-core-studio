import { describe, it, expect } from "vitest";
import type { DomainEvent, PluginExecutionContext, WorldDomainSnapshot } from "@mvu/protocol";
import {
  createMvuBasePlugin,
  parseShieldPoints,
  replaceShieldPoints,
  resolveFuzzyKey,
  sanitizeLocation,
} from "./index.js";

const TEST_WORLD: WorldDomainSnapshot = {
  worldId: "test_world",
  characterId: "test_char",
  loreEntries: [],
};

function makeCtx(): PluginExecutionContext {
  return {
    world: TEST_WORLD,
    activeRealm: null,
    logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 0 },
    readNamespace: () => undefined,
    turnUid: "turn_1",
    swipeUid: "swipe_1",
    actionSeq: 1,
    rng: {
      nextFloat: () => 0.5,
      nextInt: (min: number) => min,
      rollDice: (count: number) => Array.from({ length: count }, () => 4),
      pick: <T>(items: readonly T[]) => items[0] as T,
    },
  };
}

function makeEvent(type: string, payload: Readonly<Record<string, unknown>>): DomainEvent {
  return {
    eventId: "ev_1",
    sourcePluginId: "test",
    hop: 1,
    type,
    payload,
  };
}

describe("@mvu/plugin-mvu-base", () => {
  it("validates deltas strictly and blocks prototype-pollution keys and NaN", () => {
    const plugin = createMvuBasePlugin();
    expect(plugin.id).toBe("mvu-base");
    expect(plugin.manifest?.toggleable).toBe(false);
    expect(plugin.extractionSpec.validate(null).ok).toBe(false);
    expect(plugin.extractionSpec.validate({ goldDelta: Number.NaN }).ok).toBe(false);
    expect(plugin.extractionSpec.validate(JSON.parse('{"buffsSet":{"__proto__":"bad"}}')).ok).toBe(
      false,
    );
    expect(plugin.extractionSpec.validate({ skillsSet: { constructor: "bad" } }).ok).toBe(false);
    expect(
      plugin.extractionSpec.validate({
        env: { location: "翡翠林地（雾气弥漫）" },
        goldDelta: 30,
      }).ok,
    ).toBe(true);
  });

  it("sanitizes location trailing parentheses and ignores placeholder time tokens", () => {
    expect(sanitizeLocation("翡翠林地（靠近旧钟楼）")).toBe("翡翠林地");
    const plugin = createMvuBasePlugin();
    const s1 = plugin.reduce(
      plugin.initialState(),
      {
        env: {
          time: "未知",
          location: "旧书店(雨夜)",
          currentGoal: "查访失踪案",
        },
      },
      TEST_WORLD,
    );
    expect(s1.env.time).toBe("第1天 08:00");
    expect(s1.env.location).toBe("旧书店");
    expect(s1.env.currentGoal).toBe("查访失踪案");
  });

  it("auto-cleans depleted/empty buffs and invalid 0-point shields, while keeping valid points", () => {
    expect(parseShieldPoints("剩余12点(护盾)")?.value).toBe(12);
    expect(parseShieldPoints("减伤50%(护盾)")).toBeNull();
    expect(parseShieldPoints("持续3回合(护盾)")).toBeNull();
    const parsed = parseShieldPoints("剩余10点(护盾)");
    expect(parsed).not.toBeNull();
    if (parsed) {
      expect(replaceShieldPoints("剩余10点(护盾)", parsed, 4)).toBe("剩余4点(护盾)");
    }

    const plugin = createMvuBasePlugin();
    const s1 = plugin.reduce(
      plugin.initialState(),
      {
        buffsSet: {
          圣光护盾: "剩余10点(护盾)",
          无效护盾: "减伤50%(护盾)",
          空标记: "已解除",
          归零盾: "剩余0点(护盾)",
          星辰赐福: "全检定+1(永久)",
        },
      },
      TEST_WORLD,
    );
    expect(s1.buffs["圣光护盾"]).toBe("剩余10点(护盾)");
    expect(s1.buffs["星辰赐福"]).toBe("全检定+1(永久)");
    expect("无效护盾" in s1.buffs).toBe(false);
    expect("空标记" in s1.buffs).toBe(false);
    expect("归零盾" in s1.buffs).toBe(false);
  });

  it("enforces (底线) collapse -> emit mvu.baseline.collapsed and auto-recovery when > 0", () => {
    const plugin = createMvuBasePlugin();
    const ctx = makeCtx();
    const s0 = plugin.reduce(
      plugin.initialState(),
      {
        baselineMeters: {
          "理智值(底线)": { current: 10, max: 10 },
        },
      },
      TEST_WORLD,
    );
    const reduceV2 = plugin.reduceV2;
    if (!reduceV2) throw new Error("expected reduceV2");
    const outCrash = reduceV2(
      s0,
      {
        baselineMeters: {
          理智值: { current: 0 },
        },
      },
      ctx,
    );
    expect("rejected" in outCrash && outCrash.rejected).toBeFalsy();
    if (!("rejected" in outCrash && outCrash.rejected) && "nextState" in outCrash) {
      expect(outCrash.nextState.baselineMeters["理智值(底线)"]?.current).toBe(0);
      expect(outCrash.nextState.buffs["理智值归零"]).toBe("核心底线崩溃·强制失控/退场(负面)");
      expect(outCrash.events?.some((e) => e.type === "mvu.baseline.collapsed")).toBe(true);

      // Recovery > 0 clears crash buff automatically
      const outRecover = reduceV2(
        outCrash.nextState,
        {
          baselineMeters: {
            "理智值(底线)": { delta: 3 },
          },
        },
        ctx,
      );
      if (!("rejected" in outRecover && outRecover.rejected) && "nextState" in outRecover) {
        expect(outRecover.nextState.baselineMeters["理智值(底线)"]?.current).toBe(3);
        expect("理智值归零" in outRecover.nextState.buffs).toBe(false);
      }
    }
  });

  it("blocks protagonist from roles and preserves dotted flat keys + dual-track task clocks", () => {
    const plugin = createMvuBasePlugin();
    const s1 = plugin.reduce(
      plugin.initialState(),
      {
        protagonistName: "艾伦",
        rolesSet: {
          主角: { camp: "友方", status: "不应写入" },
          艾伦: { camp: "友方", status: "不应写入" },
          林默: { camp: "友方", panel: "平民", affinity: 15, status: "协助翻阅旧账" },
        },
        skillsSet: {
          "Dr.陈的速记": "信息整理+2",
        },
        tasksSet: {
          潜入档案室: { progress: 1, maxProgress: 3, risk: 0, maxRisk: 3, note: "撬开外锁" },
        },
      },
      TEST_WORLD,
    );
    expect("主角" in s1.roles).toBe(false);
    expect("艾伦" in s1.roles).toBe(false);
    expect(s1.roles["林默"]?.affinity).toBe(15);
    expect(s1.skills["Dr.陈的速记"]).toBe("信息整理+2");

    const handleAction = plugin.handleAction;
    if (!handleAction) throw new Error("expected handleAction");
    const actRes = handleAction(
      s1,
      "advance_task_clock",
      { taskId: "潜入档案室", progressDelta: 5, riskDelta: 1 },
      makeCtx(),
    );
    expect(actRes.rejected).toBeFalsy();
    if (!actRes.rejected) {
      expect(actRes.nextState.tasks["潜入档案室"]?.progress).toBe(3);
      expect(actRes.nextState.tasks["潜入档案室"]?.risk).toBe(1);
    }
  });

  it("handles cross-plugin events: gold conservation, shield->vehicle absorb, combat.closed, long rest, and 物失规消", () => {
    const plugin = createMvuBasePlugin();
    const ctx = makeCtx();
    const s0 = plugin.reduce(
      plugin.initialState(),
      {
        goldSet: 50,
        buffsSet: {
          圣光护盾: "剩余6点(护盾)",
          蒸汽机甲: "剩余8点(载具)",
          战吼: "命中+2(战时)",
          中毒: "每轮掉血(负面)",
          星辰赐福: "全检定+1(永久)",
          秘宝核心: "精神免疫(永久)",
        },
        skillsSet: {
          秘宝核心: "[反应] 折射射线",
        },
        rolesSet: {
          艾琳娜: { camp: "友方", panel: "游侠", hpCurrent: 20, hpMax: 20, status: "在场" },
        },
      },
      TEST_WORLD,
    );

    const handleEvent = plugin.handleEvent;
    if (!handleEvent) throw new Error("expected handleEvent");
    // 1. Insufficient gold rejects transaction atomically
    const badGold = handleEvent(s0, makeEvent("mvu.gold.delta", { delta: -80 }), ctx);
    expect(badGold.rejected).toBe(true);

    // 2. Shield -> vehicle absorption breaks vehicle & emits mvu.vehicle.broken
    const absorbed = handleEvent(s0, makeEvent("mvu.buffs.absorb_damage", { amount: 15 }), ctx);
    expect(absorbed.rejected).toBeFalsy();
    if (!absorbed.rejected) {
      expect("圣光护盾" in absorbed.nextState.buffs).toBe(false);
      expect("蒸汽机甲" in absorbed.nextState.buffs).toBe(false);
      expect(absorbed.events?.some((e) => e.type === "mvu.vehicle.broken")).toBe(true);
    }

    // 3. combat.closed clears (护盾)/(战时) but keeps (永久), writes back ally HP
    const closed = handleEvent(
      s0,
      makeEvent("combat.closed", {
        allies: { 艾琳娜: { hp: 0, maxHp: 20 } },
      }),
      ctx,
    );
    expect(closed.rejected).toBeFalsy();
    if (!closed.rejected) {
      expect("圣光护盾" in closed.nextState.buffs).toBe(false);
      expect("战吼" in closed.nextState.buffs).toBe(false);
      expect(closed.nextState.buffs["星辰赐福"]).toBe("全检定+1(永久)");
      expect(closed.nextState.roles["艾琳娜"]?.hpCurrent).toBe(0);
      expect(closed.nextState.roles["艾琳娜"]?.status).toBe("倒地濒死");

      // 4. combat.rest.long clears (负面)/(战时), heals ally & recovers status
      const rested = handleEvent(closed.nextState, makeEvent("combat.rest.long", {}), ctx);
      if (!rested.rejected) {
        expect("中毒" in rested.nextState.buffs).toBe(false);
        expect(rested.nextState.buffs["星辰赐福"]).toBe("全检定+1(永久)");
        expect(rested.nextState.roles["艾琳娜"]?.hpCurrent).toBe(20);
        expect(rested.nextState.roles["艾琳娜"]?.status).toBe("休整完毕");
      }
    }

    // 5. items.carrier.depleted cleans matching skills & (永久) buffs (物失规消)
    const cleaned = handleEvent(
      s0,
      makeEvent("items.carrier.depleted", { coreName: "秘宝核心" }),
      ctx,
    );
    if (!cleaned.rejected) {
      expect("秘宝核心" in cleaned.nextState.skills).toBe(false);
      expect("秘宝核心" in cleaned.nextState.buffs).toBe(false);
      expect(cleaned.nextState.buffs["星辰赐福"]).toBe("全检定+1(永久)");
    }

    // Fuzzy key strictNote guard
    expect(resolveFuzzyKey({ "药水(回血)": 1 }, "药水(回蓝)", true)).toBeNull();
    expect(resolveFuzzyKey({ "药水(回血)": 1 }, "药水", true)).toBe("药水(回血)");
  });
});

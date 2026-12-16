import { describe, expect, it } from "vitest";
import {
  MAX_BASELINES,
  MAX_BUFFS,
  MAX_LORE_LOG,
  MAX_ROLES,
  MAX_SKILLS,
  MAX_TASKS,
  THREE_AXIS_ELEMENTS,
  THREE_AXIS_FORMS,
  THREE_AXIS_MECHANICS,
  validateMvuBaseDelta,
} from "./schema.js";

function makeRecordWithProto(value: unknown): Record<string, unknown> {
  const obj: Record<string, unknown> = {};
  Object.defineProperty(obj, "__proto__", {
    value,
    enumerable: true,
    configurable: true,
    writable: true,
  });
  return obj;
}

function makeStringMap(count: number, val = "ok"): Record<string, string> {
  const out: Record<string, string> = {};
  for (let i = 0; i < count; i++) {
    out[`k_${i}`] = val;
  }
  return out;
}

function makeObjectMap<T>(count: number, factory: (index: number) => T): Record<string, T> {
  const out: Record<string, T> = {};
  for (let i = 0; i < count; i++) {
    out[`k_${i}`] = factory(i);
  }
  return out;
}

describe("mvu-base schema: validateMvuBaseDelta", () => {
  it("exposes expected caps and three-axis taxonomy constants", () => {
    expect(MAX_BUFFS).toBe(32);
    expect(MAX_TASKS).toBe(20);
    expect(MAX_ROLES).toBe(24);
    expect(MAX_SKILLS).toBe(32);
    expect(MAX_BASELINES).toBe(8);
    expect(MAX_LORE_LOG).toBe(20);
    expect(THREE_AXIS_FORMS.length).toBe(10);
    expect(THREE_AXIS_ELEMENTS.length).toBe(7);
    expect(THREE_AXIS_MECHANICS.length).toBe(4);
  });

  it.each<{ readonly label: string; readonly input: unknown }>([
    { label: "null", input: null },
    { label: "undefined", input: undefined },
    { label: "string", input: "delta" },
    { label: "number", input: 100 },
    { label: "boolean", input: false },
    { label: "array", input: [] },
  ])("rejects non-plain-object root: $label", ({ input }) => {
    const res = validateMvuBaseDelta(input);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.reason).toContain("plain object");
    }
  });

  it("accepts empty delta object", () => {
    expect(validateMvuBaseDelta({})).toEqual({ ok: true, value: {} });
  });

  it("accepts a full valid payload with rounding, trimming, and null deletions", () => {
    const res = validateMvuBaseDelta({
      env: {
        time: "第3日 黄昏",
        location: "星港旧街",
        currentGoal: "调查失踪案件",
        locationNote: "细雨蒙蒙",
      },
      protagonistName: "艾琳",
      goldDelta: -25.4,
      goldSet: 1200.6,
      baselineMeters: {
        "饥饿(底线)": { current: 80.4, delta: -5.6, max: 100.2 },
      },
      buffsSet: {
        圣光护盾: "护盾值 20(护盾)",
        过期状态: null,
      },
      tasksSet: {
        追踪嫌犯: {
          progress: 2.4,
          progressDelta: 1.2,
          maxProgress: 6,
          risk: 1.6,
          riskDelta: -1,
          maxRisk: 4,
          note: "已有目击证人",
        },
        已完成支线: null,
      },
      rolesSet: {
        治安官: {
          camp: "友方",
          panel: "Lv3 巡逻队长",
          hpCurrent: 28.4,
          hpMax: 30,
          affinity: 45.6,
          affinityDelta: 5.2,
          status: "信任",
        },
        离场角色: null,
      },
      skillsSet: {
        烈焰斩: "斩击+火",
        废弃技能: null,
      },
      loreAdd: [{ name: "  旧钟楼  ", text: "  传说每逢满月会发出低鸣  " }],
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.value).toEqual({
      env: {
        time: "第3日 黄昏",
        location: "星港旧街",
        currentGoal: "调查失踪案件",
        locationNote: "细雨蒙蒙",
      },
      protagonistName: "艾琳",
      goldDelta: -25,
      goldSet: 1201,
      baselineMeters: {
        "饥饿(底线)": { current: 80, delta: -6, max: 100 },
      },
      buffsSet: {
        圣光护盾: "护盾值 20(护盾)",
        过期状态: null,
      },
      tasksSet: {
        追踪嫌犯: {
          progress: 2,
          progressDelta: 1,
          maxProgress: 6,
          risk: 2,
          riskDelta: -1,
          maxRisk: 4,
          note: "已有目击证人",
        },
        已完成支线: null,
      },
      rolesSet: {
        治安官: {
          camp: "友方",
          panel: "Lv3 巡逻队长",
          hpCurrent: 28,
          hpMax: 30,
          affinity: 46,
          affinityDelta: 5,
          status: "信任",
        },
        离场角色: null,
      },
      skillsSet: {
        烈焰斩: "斩击+火",
        废弃技能: null,
      },
      loreAdd: [{ name: "旧钟楼", text: "传说每逢满月会发出低鸣" }],
    });
  });

  describe("env, protagonistName, goldDelta, and goldSet validation", () => {
    it.each<{
      readonly label: string;
      readonly payload: Record<string, unknown>;
      readonly ok: boolean;
      readonly expectedReason?: string;
    }>([
      { label: "env non-plain", payload: { env: null }, ok: false, expectedReason: "env" },
      { label: "env empty", payload: { env: {} }, ok: true },
      { label: "env.time max 160", payload: { env: { time: "t".repeat(160) } }, ok: true },
      {
        label: "env.time > 160",
        payload: { env: { time: "t".repeat(161) } },
        ok: false,
        expectedReason: "env.time",
      },
      {
        label: "env.location non-string",
        payload: { env: { location: 123 } },
        ok: false,
        expectedReason: "env.location",
      },
      {
        label: "env.currentGoal > 160",
        payload: { env: { currentGoal: "g".repeat(161) } },
        ok: false,
        expectedReason: "env.currentGoal",
      },
      {
        label: "env.locationNote non-string",
        payload: { env: { locationNote: false } },
        ok: false,
        expectedReason: "env.locationNote",
      },
      { label: "protagonistName max 60", payload: { protagonistName: "p".repeat(60) }, ok: true },
      {
        label: "protagonistName > 60",
        payload: { protagonistName: "p".repeat(61) },
        ok: false,
        expectedReason: "protagonistName",
      },
      {
        label: "protagonistName non-string",
        payload: { protagonistName: 99 },
        ok: false,
        expectedReason: "protagonistName",
      },
      { label: "goldDelta min -1M", payload: { goldDelta: -1_000_000 }, ok: true },
      { label: "goldDelta max 1M", payload: { goldDelta: 1_000_000 }, ok: true },
      {
        label: "goldDelta < -1M",
        payload: { goldDelta: -1_000_001 },
        ok: false,
        expectedReason: "goldDelta",
      },
      {
        label: "goldDelta > 1M",
        payload: { goldDelta: 1_000_001 },
        ok: false,
        expectedReason: "goldDelta",
      },
      {
        label: "goldDelta NaN",
        payload: { goldDelta: Number.NaN },
        ok: false,
        expectedReason: "goldDelta",
      },
      {
        label: "goldDelta Infinity",
        payload: { goldDelta: Number.POSITIVE_INFINITY },
        ok: false,
        expectedReason: "goldDelta",
      },
      { label: "goldSet min 0", payload: { goldSet: 0 }, ok: true },
      { label: "goldSet max 100M", payload: { goldSet: 100_000_000 }, ok: true },
      { label: "goldSet < 0", payload: { goldSet: -1 }, ok: false, expectedReason: "goldSet" },
      {
        label: "goldSet > 100M",
        payload: { goldSet: 100_000_001 },
        ok: false,
        expectedReason: "goldSet",
      },
      {
        label: "goldSet -Infinity",
        payload: { goldSet: Number.NEGATIVE_INFINITY },
        ok: false,
        expectedReason: "goldSet",
      },
    ])("$label -> ok=$ok", ({ payload, ok, expectedReason }) => {
      const res = validateMvuBaseDelta(payload);
      expect(res.ok).toBe(ok);
      if (!res.ok && expectedReason) {
        expect(res.reason).toContain(expectedReason);
      }
    });
  });

  describe("baselineMeters validation", () => {
    it.each<{
      readonly label: string;
      readonly baselineMeters: unknown;
      readonly ok: boolean;
      readonly expectedReason?: string;
    }>([
      { label: "non-plain array", baselineMeters: [], ok: false, expectedReason: "plain object" },
      {
        label: "at cap (8)",
        baselineMeters: makeObjectMap(MAX_BASELINES, () => ({ current: 50 })),
        ok: true,
      },
      {
        label: "exceeds cap (9)",
        baselineMeters: makeObjectMap(MAX_BASELINES + 1, () => ({ current: 50 })),
        ok: false,
        expectedReason: "exceeds max entries",
      },
      {
        label: "forbidden __proto__ key",
        baselineMeters: makeRecordWithProto({ current: 10 }),
        ok: false,
        expectedReason: "forbidden key",
      },
      {
        label: "blank key",
        baselineMeters: { "   ": { current: 10 } },
        ok: false,
        expectedReason: "forbidden key",
      },
      {
        label: "key > 80 chars",
        baselineMeters: { ["b".repeat(81)]: { current: 10 } },
        ok: false,
        expectedReason: "forbidden key",
      },
      {
        label: "entry non-object",
        baselineMeters: { stamina: null },
        ok: false,
        expectedReason: "must be an object",
      },
      {
        label: "current < 0",
        baselineMeters: { stamina: { current: -1 } },
        ok: false,
        expectedReason: ".current",
      },
      {
        label: "current > 10000",
        baselineMeters: { stamina: { current: 10_001 } },
        ok: false,
        expectedReason: ".current",
      },
      {
        label: "delta < -10000",
        baselineMeters: { stamina: { delta: -10_001 } },
        ok: false,
        expectedReason: ".delta",
      },
      {
        label: "delta > 10000",
        baselineMeters: { stamina: { delta: 10_001 } },
        ok: false,
        expectedReason: ".delta",
      },
      {
        label: "max < 1",
        baselineMeters: { stamina: { max: 0 } },
        ok: false,
        expectedReason: ".max",
      },
      {
        label: "max > 10000",
        baselineMeters: { stamina: { max: 10_001 } },
        ok: false,
        expectedReason: ".max",
      },
    ])("$label -> ok=$ok", ({ baselineMeters, ok, expectedReason }) => {
      const res = validateMvuBaseDelta({ baselineMeters });
      expect(res.ok).toBe(ok);
      if (!res.ok && expectedReason) {
        expect(res.reason).toContain(expectedReason);
      }
    });
  });

  describe("buffsSet and skillsSet validation", () => {
    it.each<{
      readonly label: string;
      readonly payload: Record<string, unknown>;
      readonly ok: boolean;
      readonly expectedReason?: string;
    }>([
      {
        label: "buffsSet non-plain",
        payload: { buffsSet: "bad" },
        ok: false,
        expectedReason: "buffsSet",
      },
      { label: "buffsSet at cap (32)", payload: { buffsSet: makeStringMap(MAX_BUFFS) }, ok: true },
      {
        label: "buffsSet exceeds cap (33)",
        payload: { buffsSet: makeStringMap(MAX_BUFFS + 1) },
        ok: false,
        expectedReason: "exceeds max entries",
      },
      {
        label: "buffsSet forbidden key",
        payload: { buffsSet: { constructor: "x" } },
        ok: false,
        expectedReason: "forbidden key",
      },
      {
        label: "buffsSet value > 180",
        payload: { buffsSet: { shield: "s".repeat(181) } },
        ok: false,
        expectedReason: "buffsSet.shield",
      },
      {
        label: "buffsSet value non-string",
        payload: { buffsSet: { shield: 12 } },
        ok: false,
        expectedReason: "buffsSet.shield",
      },
      {
        label: "skillsSet non-plain",
        payload: { skillsSet: [] },
        ok: false,
        expectedReason: "skillsSet",
      },
      {
        label: "skillsSet at cap (32)",
        payload: { skillsSet: makeStringMap(MAX_SKILLS) },
        ok: true,
      },
      {
        label: "skillsSet exceeds cap (33)",
        payload: { skillsSet: makeStringMap(MAX_SKILLS + 1) },
        ok: false,
        expectedReason: "exceeds max entries",
      },
      {
        label: "skillsSet forbidden key",
        payload: { skillsSet: { prototype: "x" } },
        ok: false,
        expectedReason: "forbidden key",
      },
      {
        label: "skillsSet value > 180",
        payload: { skillsSet: { slash: "x".repeat(181) } },
        ok: false,
        expectedReason: "skillsSet.slash",
      },
      {
        label: "skillsSet value non-string",
        payload: { skillsSet: { slash: true } },
        ok: false,
        expectedReason: "skillsSet.slash",
      },
    ])("$label -> ok=$ok", ({ payload, ok, expectedReason }) => {
      const res = validateMvuBaseDelta(payload);
      expect(res.ok).toBe(ok);
      if (!res.ok && expectedReason) {
        expect(res.reason).toContain(expectedReason);
      }
    });
  });

  describe("tasksSet validation", () => {
    it.each<{
      readonly label: string;
      readonly tasksSet: unknown;
      readonly ok: boolean;
      readonly expectedReason?: string;
    }>([
      { label: "non-plain", tasksSet: null, ok: false, expectedReason: "tasksSet" },
      {
        label: "at cap (20)",
        tasksSet: makeObjectMap(MAX_TASKS, () => ({ progress: 1 })),
        ok: true,
      },
      {
        label: "exceeds cap (21)",
        tasksSet: makeObjectMap(MAX_TASKS + 1, () => ({ progress: 1 })),
        ok: false,
        expectedReason: "exceeds max entries",
      },
      {
        label: "forbidden key",
        tasksSet: { constructor: { progress: 1 } },
        ok: false,
        expectedReason: "forbidden key",
      },
      {
        label: "entry non-object",
        tasksSet: { t1: "done" },
        ok: false,
        expectedReason: "object or null",
      },
      {
        label: "progress < 0",
        tasksSet: { t1: { progress: -1 } },
        ok: false,
        expectedReason: ".progress",
      },
      {
        label: "progressDelta > 100",
        tasksSet: { t1: { progressDelta: 101 } },
        ok: false,
        expectedReason: ".progressDelta",
      },
      {
        label: "maxProgress < 1",
        tasksSet: { t1: { maxProgress: 0 } },
        ok: false,
        expectedReason: ".maxProgress",
      },
      {
        label: "risk > 100",
        tasksSet: { t1: { risk: 101 } },
        ok: false,
        expectedReason: ".risk",
      },
      {
        label: "riskDelta < -100",
        tasksSet: { t1: { riskDelta: -101 } },
        ok: false,
        expectedReason: ".riskDelta",
      },
      {
        label: "maxRisk < 1",
        tasksSet: { t1: { maxRisk: 0 } },
        ok: false,
        expectedReason: ".maxRisk",
      },
      {
        label: "note > 160",
        tasksSet: { t1: { note: "n".repeat(161) } },
        ok: false,
        expectedReason: ".note",
      },
    ])("$label -> ok=$ok", ({ tasksSet, ok, expectedReason }) => {
      const res = validateMvuBaseDelta({ tasksSet });
      expect(res.ok).toBe(ok);
      if (!res.ok && expectedReason) {
        expect(res.reason).toContain(expectedReason);
      }
    });
  });

  describe("rolesSet validation", () => {
    it.each<{
      readonly label: string;
      readonly rolesSet: unknown;
      readonly ok: boolean;
      readonly expectedReason?: string;
    }>([
      { label: "non-plain", rolesSet: "bad", ok: false, expectedReason: "rolesSet" },
      {
        label: "at cap (24)",
        rolesSet: makeObjectMap(MAX_ROLES, () => ({ camp: "中立" })),
        ok: true,
      },
      {
        label: "exceeds cap (25)",
        rolesSet: makeObjectMap(MAX_ROLES + 1, () => ({ camp: "中立" })),
        ok: false,
        expectedReason: "exceeds max entries",
      },
      {
        label: "forbidden key",
        rolesSet: { prototype: { camp: "友方" } },
        ok: false,
        expectedReason: "forbidden key",
      },
      {
        label: "entry non-object",
        rolesSet: { npc: 123 },
        ok: false,
        expectedReason: "object or null",
      },
      { label: "valid camp 敌方", rolesSet: { npc: { camp: "敌方" } }, ok: true },
      { label: "valid camp 中立", rolesSet: { npc: { camp: "中立" } }, ok: true },
      {
        label: "invalid camp",
        rolesSet: { npc: { camp: "未知" } },
        ok: false,
        expectedReason: ".camp",
      },
      {
        label: "panel > 80",
        rolesSet: { npc: { panel: "p".repeat(81) } },
        ok: false,
        expectedReason: ".panel",
      },
      {
        label: "hpCurrent < 0",
        rolesSet: { npc: { hpCurrent: -1 } },
        ok: false,
        expectedReason: ".hpCurrent",
      },
      {
        label: "hpMax < 1",
        rolesSet: { npc: { hpMax: 0 } },
        ok: false,
        expectedReason: ".hpMax",
      },
      {
        label: "affinity > 100",
        rolesSet: { npc: { affinity: 101 } },
        ok: false,
        expectedReason: ".affinity",
      },
      {
        label: "affinityDelta < -100",
        rolesSet: { npc: { affinityDelta: -101 } },
        ok: false,
        expectedReason: ".affinityDelta",
      },
      {
        label: "status > 120",
        rolesSet: { npc: { status: "s".repeat(121) } },
        ok: false,
        expectedReason: ".status",
      },
    ])("$label -> ok=$ok", ({ rolesSet, ok, expectedReason }) => {
      const res = validateMvuBaseDelta({ rolesSet });
      expect(res.ok).toBe(ok);
      if (!res.ok && expectedReason) {
        expect(res.reason).toContain(expectedReason);
      }
    });
  });

  describe("loreAdd validation", () => {
    it.each<{
      readonly label: string;
      readonly loreAdd: unknown;
      readonly ok: boolean;
      readonly expectedReason?: string;
    }>([
      { label: "empty array", loreAdd: [], ok: true },
      {
        label: "at max length 8",
        loreAdd: Array.from({ length: 8 }, (_, i) => ({ name: `条目${i}`, text: `内容${i}` })),
        ok: true,
      },
      {
        label: "exceeds max length 9",
        loreAdd: Array.from({ length: 9 }, (_, i) => ({ name: `条目${i}`, text: `内容${i}` })),
        ok: false,
        expectedReason: "at most 8",
      },
      { label: "non-array", loreAdd: {}, ok: false, expectedReason: "array" },
      { label: "element non-object", loreAdd: ["bad"], ok: false, expectedReason: "loreAdd[0]" },
      {
        label: "blank name",
        loreAdd: [{ name: "   ", text: "有效内容" }],
        ok: false,
        expectedReason: ".name",
      },
      {
        label: "name > 60",
        loreAdd: [{ name: "n".repeat(61), text: "有效内容" }],
        ok: false,
        expectedReason: ".name",
      },
      {
        label: "blank text",
        loreAdd: [{ name: "有效标题", text: "   " }],
        ok: false,
        expectedReason: ".text",
      },
      {
        label: "text > 120",
        loreAdd: [{ name: "有效标题", text: "t".repeat(121) }],
        ok: false,
        expectedReason: ".text",
      },
    ])("$label -> ok=$ok", ({ loreAdd, ok, expectedReason }) => {
      const res = validateMvuBaseDelta({ loreAdd });
      expect(res.ok).toBe(ok);
      if (!res.ok && expectedReason) {
        expect(res.reason).toContain(expectedReason);
      }
    });
  });
});

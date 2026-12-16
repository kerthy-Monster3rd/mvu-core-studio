import type {
  DomainEventInput,
  PluginExecutionContext,
  PluginMutationOutput,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import {
  MAX_ANOMALY_RULES,
  type StressAnomaliesDelta,
  type StressAnomaliesState,
  type TabooSaveRoll,
} from "./schema.js";

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readD20WisdomModifier(ctx: PluginExecutionContext): number {
  const combat = ctx.readNamespace("d20-combat");
  if (!isRecord(combat)) return 0;
  const attrs = isRecord(combat.attributes) ? combat.attributes : null;
  const wis = attrs && typeof attrs.wis === "number" && Number.isFinite(attrs.wis) ? attrs.wis : 10;
  const pb =
    typeof combat.pb === "number" && Number.isFinite(combat.pb) ? clampInt(combat.pb, 0, 10) : 0;
  const wisMod = Math.floor((wis - 10) / 2);
  return wisMod + pb;
}

export function createInitialStressAnomaliesState(): StressAnomaliesState {
  return {
    realmTitle: "午夜镜廊怪谈",
    rules: ["守则1：午夜钟响后不得直视镜中倒影", "守则2：听到走廊低语时必须报出正确姓名"],
    contamination: 0,
    cluesFound: 0,
    cleared: false,
    lastSaveRoll: null,
  };
}

export function migrateStressAnomaliesState(oldState: unknown): StressAnomaliesState {
  const base = createInitialStressAnomaliesState();
  if (!isRecord(oldState)) return base;

  const rules: string[] = [];
  if (Array.isArray(oldState.rules)) {
    for (const r of oldState.rules) {
      if (rules.length >= MAX_ANOMALY_RULES) break;
      if (typeof r === "string" && r.trim()) {
        rules.push(r.trim().slice(0, 100));
      }
    }
  }

  let lastSaveRoll: TabooSaveRoll | null = null;
  if (isRecord(oldState.lastSaveRoll)) {
    const r = oldState.lastSaveRoll;
    if (
      typeof r.taboo === "string" &&
      typeof r.d20 === "number" &&
      typeof r.modifier === "number" &&
      typeof r.total === "number" &&
      typeof r.dc === "number" &&
      typeof r.passed === "boolean"
    ) {
      lastSaveRoll = {
        taboo: r.taboo.slice(0, 80),
        d20: clampInt(r.d20, 1, 20),
        modifier: clampInt(r.modifier, -10, 20),
        total: clampInt(r.total, -10, 40),
        dc: clampInt(r.dc, 1, 30),
        passed: r.passed,
      };
    }
  }

  return {
    realmTitle:
      typeof oldState.realmTitle === "string" && oldState.realmTitle.trim()
        ? oldState.realmTitle.trim().slice(0, 48)
        : base.realmTitle,
    rules: rules.length > 0 ? rules : base.rules,
    contamination:
      typeof oldState.contamination === "number" ? clampInt(oldState.contamination, 0, 100) : 0,
    cluesFound: typeof oldState.cluesFound === "number" ? clampInt(oldState.cluesFound, 0, 20) : 0,
    cleared: typeof oldState.cleared === "boolean" ? oldState.cleared : false,
    lastSaveRoll,
  };
}

export function reduceStressAnomaliesState(
  prev: StressAnomaliesState,
  delta: StressAnomaliesDelta,
  _world: WorldDomainSnapshot,
): StressAnomaliesState {
  const nextRules =
    delta.addRule && delta.addRule.trim() && !prev.rules.includes(delta.addRule.trim())
      ? [...prev.rules, delta.addRule.trim().slice(0, 100)].slice(-MAX_ANOMALY_RULES)
      : prev.rules;
  return {
    ...prev,
    rules: nextRules,
    contamination: clampInt(prev.contamination + (delta.contaminationDelta ?? 0), 0, 100),
    cluesFound: clampInt(prev.cluesFound + (delta.cluesDelta ?? 0), 0, 20),
    cleared: delta.cleared !== undefined ? delta.cleared : prev.cleared,
  };
}

export function handleStressAnomaliesAction(
  prev: StressAnomaliesState,
  actionType: string,
  params: Readonly<Record<string, unknown>>,
  ctx: PluginExecutionContext,
): PluginMutationOutput<StressAnomaliesState> {
  if (actionType === "register_rule") {
    const rule = typeof params.rule === "string" ? params.rule.trim() : "";
    if (!rule) return { rejected: true, reason: "register_rule requires non-empty rule" };
    if (prev.rules.length >= MAX_ANOMALY_RULES) {
      return { rejected: true, reason: "Maximum anomaly rules reached" };
    }
    const cleanRule = rule.slice(0, 100);
    return {
      nextState: {
        ...prev,
        rules: [...prev.rules, cleanRule],
      },
      actionFacts: [{ summary: `记录怪谈守则：${cleanRule}`, tags: ["anomaly", "rule"] }],
    };
  }

  if (actionType === "trigger_taboo") {
    const taboo =
      typeof params.taboo === "string" && params.taboo.trim()
        ? params.taboo.trim().slice(0, 80)
        : "直视镜中倒影";
    const dc = typeof params.dc === "number" ? clampInt(params.dc, 5, 25) : 13;
    const d20 = ctx.rng.rollDice(1, 20)[0] ?? 10;
    const modifier = readD20WisdomModifier(ctx);
    const total = d20 + modifier;
    const passed = total >= dc;
    const roll: TabooSaveRoll = { taboo, d20, modifier, total, dc, passed };
    const nextContamination = passed
      ? prev.contamination
      : clampInt(prev.contamination + 25, 0, 100);
    const nextClues = passed ? clampInt(prev.cluesFound + 1, 0, 20) : prev.cluesFound;

    return {
      nextState: {
        ...prev,
        contamination: nextContamination,
        cluesFound: nextClues,
        lastSaveRoll: roll,
      },
      actionFacts: [
        {
          summary: `禁忌豁免「${taboo}」d20(${d20})+调整(${modifier})=${total} vs DC${dc} -> ${passed ? "豁免成功(+1线索)" : "污染+25"}`,
          tags: ["anomaly", "d20_save"],
        },
      ],
    };
  }

  if (actionType === "clear_realm") {
    if (prev.cleared) {
      return { rejected: true, reason: "Anomaly realm is already cleared" };
    }
    const rewardGold =
      typeof params.rewardGold === "number" ? clampInt(params.rewardGold, 10, 5000) : 250;
    const events: DomainEventInput[] = [
      {
        type: "mvu.gold.delta",
        payload: { delta: rewardGold, reason: `通关怪谈副本「${prev.realmTitle}」奖励` },
      },
    ];
    return {
      nextState: {
        ...prev,
        cleared: true,
      },
      events,
      actionFacts: [
        {
          summary: `怪谈副本「${prev.realmTitle}」通关结算，主世界奖励 +${rewardGold}G`,
          tags: ["anomaly", "realm_clear"],
        },
      ],
    };
  }

  return { rejected: true, reason: `Unsupported stress-anomalies action: ${actionType}` };
}

import { isRecord, parseBuffPool, safeInt } from "@mvu/pixel-core";
import type {
  StageActorProjection,
  StageActorSide,
  StageDomainProjectionAdapter,
  StageEnvironmentProjection,
  StageMetricPill,
  StageVignetteDetectOptions,
  StageVignetteSignal,
} from "@mvu/protocol";

export const LEGACY_STAT_PROJECTION_ADAPTER_ID = "legacy-stat-zh" as const;

function clampPct(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function parseLegacyRoleEntry(key: string, val: unknown): StageActorProjection | null {
  if (val === undefined || val === null) return null;
  const raw = String(val);
  const segs = raw
    .split(/[|｜]/)
    .map((x) => x.trim())
    .filter(Boolean);
  const side: StageActorSide = /敌方|敌对/.test(raw)
    ? "enemy"
    : /友方|盟友|同伴/.test(raw)
      ? "ally"
      : "neutral";
  const roleTitle = segs[0] || "";
  const panelSeg = segs.find((x) => /HP|AC|DC/i.test(x)) || "";
  const hpMatch = panelSeg.match(/(?:MaxHP|HP|生命值?)\s*[:：=]?\s*(\d+)/i);
  const acMatch = panelSeg.match(/(?:AC|护甲|防御)\s*[:：=]?\s*(\d+)/i);
  const dcMatch = panelSeg.match(/(?:DC|难度|威压)\s*[:：=]?\s*(\d+)/i);
  const hp = hpMatch ? safeInt(hpMatch[1], 0) : undefined;
  const metrics: StageMetricPill[] = [];
  if (acMatch) {
    metrics.push({ id: "ac", label: "AC", value: safeInt(acMatch[1], 0) });
  }
  if (dcMatch) {
    metrics.push({ id: "dc", label: "DC", value: safeInt(dcMatch[1], 0) });
  }
  const statuses = segs.slice(1, 4);
  return {
    id: key,
    name: key,
    side,
    ...(roleTitle ? { roleTitle } : {}),
    ...(hp !== undefined ? { hp } : {}),
    ...(metrics.length > 0 ? { metrics } : {}),
    ...(statuses.length > 0 ? { statuses } : {}),
  };
}

/**
 * Legacy Chinese statData projection adapter (`主角`, `环境`, `角色`, `任务`, `状态Buff`).
 * Isolates legacy namespace key fallback out of core HD-2D parsers while preserving
 * 100% backward compatibility for adapterless callers.
 */
export function createLegacyStatProjectionAdapter(): StageDomainProjectionAdapter {
  const projectEnvironment = (
    namespaces: Readonly<Record<string, unknown>>,
  ): StageEnvironmentProjection => {
    const env = isRecord(namespaces.环境) ? namespaces.环境 : {};
    const location = String(env.地点 ?? "").trim();
    const locationSummary = String(env.地点简记 || env.场景简记 || "").trim();
    const time = String(env.时间 ?? "").trim();
    const currentGoal = String(env.当前目标 ?? "").trim();
    const weather = String(env.天气 ?? "").trim();
    return {
      location,
      ...(locationSummary ? { locationSummary } : {}),
      ...(time ? { time } : {}),
      ...(currentGoal ? { currentGoal } : {}),
      ...(weather ? { weather } : {}),
    };
  };

  const projectActors = (
    namespaces: Readonly<Record<string, unknown>>,
  ): readonly StageActorProjection[] => {
    const actors: StageActorProjection[] = [];

    if (isRecord(namespaces.主角)) {
      const hero = namespaces.主角;
      const name = String(hero.姓名 || hero.名称 || "").trim();
      const roleTitle = String(hero.职业与等级 || hero.职业 || "").trim();
      const weaponText = String(hero.当前武器 ?? "").trim();
      const armorText = String(hero.当前防具 ?? "").trim();
      const hp = typeof hero.生命值 === "number" ? safeInt(hero.生命值, 0) : undefined;
      const maxHp = typeof hero.最大生命值 === "number" ? safeInt(hero.最大生命值, 0) : undefined;
      const buffPool = parseBuffPool(namespaces.状态Buff);
      if (name || roleTitle || weaponText || armorText || hp !== undefined) {
        actors.push({
          id: "hero",
          name,
          side: "ally",
          isHero: true,
          ...(roleTitle ? { roleTitle } : {}),
          ...(weaponText ? { weaponText } : {}),
          ...(armorText ? { armorText } : {}),
          ...(hp !== undefined ? { hp } : {}),
          ...(maxHp !== undefined ? { maxHp } : {}),
          ...(buffPool.debuffs.length > 0 ? { debuffs: buffPool.debuffs.map((d) => d.name) } : {}),
        });
      }
    }

    if (isRecord(namespaces.角色)) {
      for (const [key, val] of Object.entries(namespaces.角色)) {
        const actor = parseLegacyRoleEntry(key, val);
        if (actor) actors.push(actor);
      }
    }

    return actors;
  };

  const detectVignetteSignal = (
    currentNamespaces: Readonly<Record<string, unknown>>,
    previousNamespaces: Readonly<Record<string, unknown>> | null | undefined,
    options?: StageVignetteDetectOptions,
  ): StageVignetteSignal | null => {
    if (options?.isBaselineLost || !isRecord(currentNamespaces) || !isRecord(previousNamespaces)) {
      return null;
    }
    const curHero = isRecord(currentNamespaces.主角) ? currentNamespaces.主角 : {};
    const prevHero = isRecord(previousNamespaces.主角) ? previousNamespaces.主角 : {};

    // Priority 1: 底线指标或 HP 新跌破 <=30%
    for (const [k, v] of Object.entries(curHero)) {
      if (!/底线/.test(k)) continue;
      const cm = String(v ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
      const pm = String(prevHero[k] ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
      if (!cm) continue;
      const cur = safeInt(cm[1], 0);
      const max = Math.max(1, safeInt(cm[2], 1));
      const prev = pm ? safeInt(pm[1], cur) : max;
      if (cur / max <= 0.3 && prev / max > 0.3) {
        const base = k.replace(/[（(]底线[）)]/g, "").trim() || k;
        return {
          kind: "crisis",
          title: base,
          metricLabel: base,
          current: cur,
          max,
          previous: prev,
          pct: clampPct((cur / max) * 100),
        };
      }
    }
    if (typeof curHero.生命值 === "number" && typeof prevHero.生命值 === "number") {
      const maxHp = Math.max(1, safeInt(curHero.最大生命值, 20));
      const curHp = safeInt(curHero.生命值, maxHp);
      const prevHp = safeInt(prevHero.生命值, curHp);
      if (curHp / maxHp <= 0.3 && prevHp / maxHp > 0.3) {
        return {
          kind: "crisis",
          title: "生命值",
          metricLabel: "生命值",
          current: curHp,
          max: maxHp,
          previous: prevHp,
          pct: clampPct((curHp / maxHp) * 100),
        };
      }
    }

    if (options?.hasMainTheater) return null;

    // Priority 2: 休整恢复（HP/MP 显著回升或清除负面状态）
    const hpUp =
      typeof curHero.生命值 === "number" && typeof prevHero.生命值 === "number"
        ? Math.max(0, safeInt(curHero.生命值) - safeInt(prevHero.生命值))
        : 0;
    const mpUp =
      typeof curHero.魔力值 === "number" && typeof prevHero.魔力值 === "number"
        ? Math.max(0, safeInt(curHero.魔力值) - safeInt(prevHero.魔力值))
        : 0;
    const prevDebuffs = parseBuffPool(previousNamespaces.状态Buff).debuffs.length;
    const curDebuffs = parseBuffPool(currentNamespaces.状态Buff).debuffs.length;
    const clearedDebuff = Math.max(0, prevDebuffs - curDebuffs);
    if (hpUp >= 4 || mpUp >= 4 || clearedDebuff > 0) {
      const allies = isRecord(currentNamespaces.角色)
        ? Object.keys(currentNamespaces.角色).slice(0, 3)
        : [];
      return {
        kind: "rest",
        title: "",
        hpRecovered: hpUp,
        mpRecovered: mpUp,
        clearedDebuffs: clearedDebuff,
        allies,
      };
    }

    // Priority 3: 任务里程碑变化
    const curQ = isRecord(currentNamespaces.任务) ? currentNamespaces.任务 : {};
    const prevQ = isRecord(previousNamespaces.任务) ? previousNamespaces.任务 : {};
    for (const [title, val] of Object.entries(curQ)) {
      const sVal = String(val ?? "").trim();
      const pVal = prevQ[title] !== undefined ? String(prevQ[title] ?? "").trim() : null;
      if (pVal === null) {
        return {
          kind: "quest",
          op: "add",
          title,
          subtitle: sVal,
          stamp: "NEW",
        };
      }
      if (pVal !== sVal) {
        const done = /完成|达成|结束|已交付/.test(sVal);
        const fail = /失败|放弃|中止/.test(sVal);
        return {
          kind: "quest",
          op: done ? "done" : fail ? "fail" : "update",
          title,
          subtitle: sVal,
          stamp: done ? "DONE" : fail ? "FAIL" : "STEP",
        };
      }
    }

    // Priority 4: 场景切换
    const curEnv = isRecord(currentNamespaces.环境) ? currentNamespaces.环境 : {};
    const prevEnv = isRecord(previousNamespaces.环境) ? previousNamespaces.环境 : {};
    const curLoc = String(curEnv.地点 ?? "").trim();
    const prevLoc = String(prevEnv.地点 ?? "").trim();
    if (curLoc && prevLoc && curLoc !== prevLoc) {
      const locationSummary = String(curEnv.地点简记 || curEnv.场景简记 || "").trim();
      return {
        kind: "location",
        title: curLoc,
        currentLocation: curLoc,
        previousLocation: prevLoc,
        ...(locationSummary ? { locationSummary } : {}),
      };
    }

    return null;
  };

  return {
    adapterId: LEGACY_STAT_PROJECTION_ADAPTER_ID,
    projectEnvironment,
    projectActors,
    detectVignetteSignal,
  };
}

import { isDebuffAlert } from "@mvu/plugin-mvu-base";
import type {
  StageActorProjection,
  StageActorSide,
  StageDomainProjectionAdapter,
  StageEnvironmentProjection,
  StageItemChange,
  StageMetricPill,
  StageMetricTone,
  StageProgressionDelta,
  StageVignetteDetectOptions,
  StageVignetteSignal,
} from "@mvu/protocol";

export const MASIC_STAGE_PROJECTION_ADAPTER_ID = "masic-v810-stage" as const;

const CRISIS_RATIO_THRESHOLD = 0.3;
const REST_RECOVERY_THRESHOLD = 4;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function readFiniteInt(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? Math.round(value) : undefined;
}

function ratioTone(current: number, max: number, healthyTone: StageMetricTone): StageMetricTone {
  const safeMax = Math.max(1, max);
  const ratio = current / safeMax;
  if (ratio <= CRISIS_RATIO_THRESHOLD) return "danger";
  if (ratio <= 0.5) return "warning";
  return healthyTone;
}

function readNamespaceRecord(
  namespaces: Readonly<Record<string, unknown>> | null | undefined,
  key: string,
): Record<string, unknown> | null {
  if (!namespaces || !isPlainRecord(namespaces)) return null;
  const raw = namespaces[key];
  return isPlainRecord(raw) ? raw : null;
}

interface ParsedBaselineMeter {
  readonly key: string;
  readonly displayName: string;
  readonly current: number;
  readonly max: number;
}

function parseBaselineMeters(
  baseNs: Record<string, unknown> | null,
): readonly ParsedBaselineMeter[] {
  if (!baseNs || !isPlainRecord(baseNs.baselineMeters)) return [];
  const meters: ParsedBaselineMeter[] = [];
  for (const [entryKey, raw] of Object.entries(baseNs.baselineMeters)) {
    if (!isPlainRecord(raw)) continue;
    const current = readFiniteInt(raw.current);
    const max = readFiniteInt(raw.max);
    if (current === undefined || max === undefined || max <= 0) continue;
    const key = readTrimmedString(raw.key) || entryKey;
    const displayName = readTrimmedString(raw.displayName) || key;
    meters.push({ key, displayName, current, max });
  }
  return meters;
}

function partitionBuffs(baseNs: Record<string, unknown> | null): {
  readonly statuses: readonly string[];
  readonly debuffs: readonly string[];
} {
  if (!baseNs || !isPlainRecord(baseNs.buffs)) {
    return { statuses: [], debuffs: [] };
  }
  const statuses: string[] = [];
  const debuffs: string[] = [];
  for (const [key, rawVal] of Object.entries(baseNs.buffs)) {
    const val = readTrimmedString(rawVal);
    const label = val ? `${key}: ${val}` : key;
    if (isDebuffAlert(val) || isDebuffAlert(key)) {
      debuffs.push(label);
    } else {
      statuses.push(label);
    }
  }
  return { statuses, debuffs };
}

function findAtlasNode(
  atlasNs: Record<string, unknown> | null,
  location: string,
): Record<string, unknown> | null {
  if (!atlasNs || !isPlainRecord(atlasNs.nodes) || !location) return null;
  const direct = atlasNs.nodes[location];
  if (isPlainRecord(direct)) return direct;
  for (const node of Object.values(atlasNs.nodes)) {
    if (isPlainRecord(node) && readTrimmedString(node.name) === location) {
      return node;
    }
  }
  return null;
}

function resolveLocation(
  baseNs: Record<string, unknown> | null,
  atlasNs: Record<string, unknown> | null,
): { readonly location: string; readonly summary: string } {
  const env = baseNs && isPlainRecord(baseNs.env) ? baseNs.env : null;
  const baseLoc = env ? readTrimmedString(env.location) : "";
  const atlasLoc = atlasNs ? readTrimmedString(atlasNs.currentLocation) : "";
  const location = baseLoc || atlasLoc;
  const atlasNode = findAtlasNode(atlasNs, location);
  const envNote = env ? readTrimmedString(env.locationNote) : "";
  const atlasSummary = atlasNode ? readTrimmedString(atlasNode.summary) : "";
  return {
    location,
    summary: envNote || atlasSummary,
  };
}

function mapRoleCamp(camp: unknown): StageActorSide {
  if (camp === "友方") return "ally";
  if (camp === "敌方") return "enemy";
  return "neutral";
}

function projectCombatUnits(
  rawUnits: unknown,
  side: StageActorSide,
  seenNames: Set<string>,
): readonly StageActorProjection[] {
  if (!isPlainRecord(rawUnits)) return [];
  const result: StageActorProjection[] = [];
  for (const [key, raw] of Object.entries(rawUnits)) {
    if (!isPlainRecord(raw)) continue;
    const name = readTrimmedString(raw.name) || key.trim();
    if (!name) continue;
    seenNames.add(name);
    const hp = readFiniteInt(raw.hp);
    const maxHp = readFiniteInt(raw.maxHp);
    const ac = readFiniteInt(raw.ac);
    const statusText = readTrimmedString(raw.status);
    const metrics: StageMetricPill[] = [];
    if (hp !== undefined && maxHp !== undefined && maxHp > 0) {
      metrics.push({
        id: "hp",
        label: "HP",
        value: hp,
        max: maxHp,
        displayText: `${hp}/${maxHp}`,
        tone: ratioTone(hp, maxHp, side === "ally" ? "success" : "danger"),
      });
    }
    if (ac !== undefined) {
      metrics.push({
        id: "ac",
        label: "AC",
        value: ac,
        displayText: `AC ${ac}`,
        tone: "default",
      });
    }
    result.push({
      id: `${side}:${key}`,
      name,
      side,
      isHero: false,
      ...(hp !== undefined ? { hp } : {}),
      ...(maxHp !== undefined ? { maxHp } : {}),
      ...(metrics.length > 0 ? { metrics } : {}),
      ...(statusText ? { statuses: [statusText] } : {}),
    });
  }
  return result;
}

function resolveGold(
  baseNs: Record<string, unknown> | null,
  itemsNs: Record<string, unknown> | null,
): number | undefined {
  const baseGold = baseNs ? readFiniteInt(baseNs.gold) : undefined;
  if (baseGold !== undefined) return baseGold;
  return itemsNs ? readFiniteInt(itemsNs.fallbackWalletGold) : undefined;
}

function readInventoryMap(itemsNs: Record<string, unknown> | null): ReadonlyMap<string, number> {
  const result = new Map<string, number>();
  if (!itemsNs || !isPlainRecord(itemsNs.inventory)) return result;
  for (const [name, qty] of Object.entries(itemsNs.inventory)) {
    const trimmed = name.trim();
    const count = readFiniteInt(qty);
    if (trimmed && count !== undefined && count > 0) {
      result.set(trimmed, count);
    }
  }
  return result;
}

function projectMasicEnvironment(
  namespaces: Readonly<Record<string, unknown>>,
): StageEnvironmentProjection {
  const baseNs = readNamespaceRecord(namespaces, "mvu-base");
  const d20Ns = readNamespaceRecord(namespaces, "d20-combat");
  const itemsNs = readNamespaceRecord(namespaces, "items-economy");
  const atlasNs = readNamespaceRecord(namespaces, "atlas");

  const env = baseNs && isPlainRecord(baseNs.env) ? baseNs.env : null;
  const { location, summary } = resolveLocation(baseNs, atlasNs);
  const atlasNode = findAtlasNode(atlasNs, location);
  const time = env ? readTrimmedString(env.time) : "";
  const currentGoal = env ? readTrimmedString(env.currentGoal) : "";
  const biome = atlasNode ? readTrimmedString(atlasNode.biome) : "";
  const dangerLevel: "normal" | "danger" =
    atlasNode && atlasNode.danger === "danger" ? "danger" : "normal";

  const encounter = d20Ns && isPlainRecord(d20Ns.encounter) ? d20Ns.encounter : null;
  const inCombat = encounter?.active === true;
  const combatRound = encounter ? readFiniteInt(encounter.round) : undefined;

  const metrics: StageMetricPill[] = [];
  const gold = resolveGold(baseNs, itemsNs);
  if (gold !== undefined) {
    metrics.push({
      id: "gold",
      label: "金钱",
      value: gold,
      displayText: `${gold}G`,
      tone: "accent",
    });
  }

  return {
    location: location || "未知区域",
    ...(summary ? { locationSummary: summary } : {}),
    ...(time ? { time } : {}),
    ...(currentGoal ? { currentGoal } : {}),
    ...(biome ? { biome } : {}),
    dangerLevel,
    inCombat,
    ...(inCombat && combatRound !== undefined && combatRound > 0 ? { combatRound } : {}),
    ...(metrics.length > 0 ? { metrics } : {}),
  };
}

function projectMasicActors(
  namespaces: Readonly<Record<string, unknown>>,
): readonly StageActorProjection[] {
  const baseNs = readNamespaceRecord(namespaces, "mvu-base");
  const d20Ns = readNamespaceRecord(namespaces, "d20-combat");
  const itemsNs = readNamespaceRecord(namespaces, "items-economy");

  if (!baseNs && !d20Ns && !itemsNs) {
    return [];
  }

  const actors: StageActorProjection[] = [];
  const seenNames = new Set<string>();

  const heroName = (baseNs ? readTrimmedString(baseNs.protagonistName) : "") || "主角";
  seenNames.add(heroName);

  const roleTitle = d20Ns ? readTrimmedString(d20Ns.roleTitle) : "";
  const weaponText =
    (itemsNs ? readTrimmedString(itemsNs.equippedWeapon) : "") ||
    (d20Ns ? readTrimmedString(d20Ns.weapon) : "");
  const armorText =
    (itemsNs ? readTrimmedString(itemsNs.equippedArmor) : "") ||
    (d20Ns ? readTrimmedString(d20Ns.armor) : "");

  const hp = d20Ns ? readFiniteInt(d20Ns.hp) : undefined;
  const maxHp = d20Ns ? readFiniteInt(d20Ns.maxHp) : undefined;
  const mp = d20Ns ? readFiniteInt(d20Ns.mp) : undefined;
  const maxMp = d20Ns ? readFiniteInt(d20Ns.maxMp) : undefined;
  const ac = d20Ns ? readFiniteInt(d20Ns.ac) : undefined;
  const level = d20Ns ? readFiniteInt(d20Ns.level) : undefined;

  const heroMetrics: StageMetricPill[] = [];
  if (hp !== undefined && maxHp !== undefined && maxHp > 0) {
    heroMetrics.push({
      id: "hp",
      label: "HP",
      value: hp,
      max: maxHp,
      displayText: `${hp}/${maxHp}`,
      tone: ratioTone(hp, maxHp, "success"),
    });
  }
  if (mp !== undefined && maxMp !== undefined && maxMp > 0) {
    heroMetrics.push({
      id: "mp",
      label: "MP",
      value: mp,
      max: maxMp,
      displayText: `${mp}/${maxMp}`,
      tone: "primary",
    });
  }
  if (ac !== undefined) {
    heroMetrics.push({
      id: "ac",
      label: "AC",
      value: ac,
      displayText: `AC ${ac}`,
      tone: "default",
    });
  }
  if (level !== undefined) {
    heroMetrics.push({
      id: "level",
      label: "LV",
      value: level,
      displayText: `LV.${level}`,
      tone: "accent",
    });
  }
  for (const meter of parseBaselineMeters(baseNs)) {
    heroMetrics.push({
      id: `baseline:${meter.key}`,
      label: meter.displayName,
      value: meter.current,
      max: meter.max,
      displayText: `${meter.current}/${meter.max}`,
      tone: ratioTone(meter.current, meter.max, "primary"),
    });
  }

  const { statuses, debuffs } = partitionBuffs(baseNs);

  actors.push({
    id: "hero",
    name: heroName,
    side: "ally",
    isHero: true,
    ...(roleTitle ? { roleTitle } : {}),
    ...(weaponText ? { weaponText } : {}),
    ...(armorText ? { armorText } : {}),
    ...(hp !== undefined ? { hp } : {}),
    ...(maxHp !== undefined ? { maxHp } : {}),
    ...(heroMetrics.length > 0 ? { metrics: heroMetrics } : {}),
    ...(statuses.length > 0 ? { statuses } : {}),
    ...(debuffs.length > 0 ? { debuffs } : {}),
  });

  const encounter = d20Ns && isPlainRecord(d20Ns.encounter) ? d20Ns.encounter : null;
  if (encounter?.active === true) {
    actors.push(...projectCombatUnits(encounter.allies, "ally", seenNames));
    actors.push(...projectCombatUnits(encounter.enemies, "enemy", seenNames));
  }

  if (baseNs && isPlainRecord(baseNs.roles)) {
    for (const [roleKey, rawRole] of Object.entries(baseNs.roles)) {
      if (!isPlainRecord(rawRole)) continue;
      const name = roleKey.trim();
      if (!name || seenNames.has(name)) continue;
      seenNames.add(name);

      const side = mapRoleCamp(rawRole.camp);
      const roleHp = readFiniteInt(rawRole.hpCurrent);
      const roleMaxHp = readFiniteInt(rawRole.hpMax);
      const affinity = readFiniteInt(rawRole.affinity);
      const statusText = readTrimmedString(rawRole.status);
      const panelText = readTrimmedString(rawRole.panel);
      const roleMetrics: StageMetricPill[] = [];

      if (roleHp !== undefined && roleMaxHp !== undefined && roleMaxHp > 0) {
        roleMetrics.push({
          id: "hp",
          label: "HP",
          value: roleHp,
          max: roleMaxHp,
          displayText: `${roleHp}/${roleMaxHp}`,
          tone: ratioTone(roleHp, roleMaxHp, side === "enemy" ? "danger" : "success"),
        });
      }
      if (affinity !== undefined) {
        roleMetrics.push({
          id: "affinity",
          label: "好感",
          value: affinity,
          displayText: `${affinity}`,
          tone: affinity >= 50 ? "success" : affinity <= -25 ? "danger" : "default",
        });
      }

      actors.push({
        id: `role:${name}`,
        name,
        side,
        isHero: false,
        ...(panelText ? { roleTitle: panelText } : {}),
        ...(roleHp !== undefined ? { hp: roleHp } : {}),
        ...(roleMaxHp !== undefined ? { maxHp: roleMaxHp } : {}),
        ...(roleMetrics.length > 0 ? { metrics: roleMetrics } : {}),
        ...(statusText ? { statuses: [statusText] } : {}),
      });
    }
  }

  return actors;
}

function detectMasicVignetteSignal(
  currentNamespaces: Readonly<Record<string, unknown>>,
  previousNamespaces: Readonly<Record<string, unknown>> | null | undefined,
  options: StageVignetteDetectOptions = {},
): StageVignetteSignal | null {
  if (options.isBaselineLost || !previousNamespaces) {
    return null;
  }

  const curBase = readNamespaceRecord(currentNamespaces, "mvu-base");
  const prevBase = readNamespaceRecord(previousNamespaces, "mvu-base");
  const curD20 = readNamespaceRecord(currentNamespaces, "d20-combat");
  const prevD20 = readNamespaceRecord(previousNamespaces, "d20-combat");
  const curAtlas = readNamespaceRecord(currentNamespaces, "atlas");
  const prevAtlas = readNamespaceRecord(previousNamespaces, "atlas");

  // Priority 1a: Baseline meter crisis (newly dropped to <= 30%)
  if (curBase && prevBase) {
    const prevMetersByKey = new Map<string, ParsedBaselineMeter>();
    for (const meter of parseBaselineMeters(prevBase)) {
      prevMetersByKey.set(meter.key, meter);
    }
    for (const curMeter of parseBaselineMeters(curBase)) {
      const prevMeter = prevMetersByKey.get(curMeter.key);
      const prevVal = prevMeter ? prevMeter.current : curMeter.max;
      const curRatio = curMeter.current / curMeter.max;
      const prevRatio = prevVal / curMeter.max;
      if (curRatio <= CRISIS_RATIO_THRESHOLD && prevRatio > CRISIS_RATIO_THRESHOLD) {
        return {
          kind: "crisis",
          title: `${curMeter.displayName}危急`,
          subtitle: `${curMeter.displayName}跌破临界线 (${curMeter.current}/${curMeter.max})`,
          stamp: "CRISIS",
          metricLabel: curMeter.displayName,
          current: curMeter.current,
          max: curMeter.max,
          previous: prevVal,
          pct: Math.max(0, Math.min(1, curRatio)),
        };
      }
    }
  }

  // Priority 1b: Low HP crisis (newly dropped to <= 30%)
  if (curD20 && prevD20) {
    const curHp = readFiniteInt(curD20.hp);
    const prevHp = readFiniteInt(prevD20.hp);
    const maxHp = Math.max(1, readFiniteInt(curD20.maxHp) ?? 20);
    if (curHp !== undefined && prevHp !== undefined) {
      const curRatio = curHp / maxHp;
      const prevRatio = prevHp / maxHp;
      if (curRatio <= CRISIS_RATIO_THRESHOLD && prevRatio > CRISIS_RATIO_THRESHOLD) {
        return {
          kind: "crisis",
          title: "生命危急",
          subtitle: `HP 跌破警戒线 (${curHp}/${maxHp})`,
          stamp: "CRISIS",
          metricLabel: "生命值",
          current: curHp,
          max: maxHp,
          previous: prevHp,
          pct: Math.max(0, Math.min(1, curRatio)),
        };
      }
    }
  }

  if (options.hasMainTheater) {
    return null;
  }

  // Priority 2: Rest & recovery (significant HP/MP gain or debuff cleared)
  const curHp = curD20 ? readFiniteInt(curD20.hp) : undefined;
  const prevHp = prevD20 ? readFiniteInt(prevD20.hp) : undefined;
  const hpRecovered = curHp !== undefined && prevHp !== undefined ? Math.max(0, curHp - prevHp) : 0;

  const curMp = curD20 ? readFiniteInt(curD20.mp) : undefined;
  const prevMp = prevD20 ? readFiniteInt(prevD20.mp) : undefined;
  const mpRecovered = curMp !== undefined && prevMp !== undefined ? Math.max(0, curMp - prevMp) : 0;

  const prevDebuffs = partitionBuffs(prevBase).debuffs.length;
  const curDebuffs = partitionBuffs(curBase).debuffs.length;
  const clearedDebuffs = Math.max(0, prevDebuffs - curDebuffs);

  if (
    hpRecovered >= REST_RECOVERY_THRESHOLD ||
    mpRecovered >= REST_RECOVERY_THRESHOLD ||
    clearedDebuffs > 0
  ) {
    const allies: string[] = [];
    if (curBase && isPlainRecord(curBase.roles)) {
      for (const [name, rawRole] of Object.entries(curBase.roles)) {
        if (allies.length >= 3) break;
        if (isPlainRecord(rawRole) && rawRole.camp === "友方") {
          allies.push(name);
        }
      }
    }
    const parts: string[] = [];
    if (hpRecovered > 0) parts.push(`HP +${hpRecovered}`);
    if (mpRecovered > 0) parts.push(`MP +${mpRecovered}`);
    if (clearedDebuffs > 0) parts.push(`清除负面状态 ×${clearedDebuffs}`);
    return {
      kind: "rest",
      title: "休整恢复",
      subtitle: parts.join(" · "),
      stamp: "REST",
      hpRecovered,
      mpRecovered,
      clearedDebuffs,
      allies,
    };
  }

  // Priority 3: Quest milestone change
  if (curBase && prevBase && isPlainRecord(curBase.tasks) && isPlainRecord(prevBase.tasks)) {
    for (const [title, rawCurTask] of Object.entries(curBase.tasks)) {
      if (!isPlainRecord(rawCurTask)) continue;
      const progress = readFiniteInt(rawCurTask.progress) ?? 0;
      const maxProgress = Math.max(1, readFiniteInt(rawCurTask.maxProgress) ?? 1);
      const risk = readFiniteInt(rawCurTask.risk) ?? 0;
      const maxRisk = Math.max(0, readFiniteInt(rawCurTask.maxRisk) ?? 0);
      const note = readTrimmedString(rawCurTask.note);
      const summary = note ? `${progress}/${maxProgress} · ${note}` : `${progress}/${maxProgress}`;

      const rawPrevTask = prevBase.tasks[title];
      if (!isPlainRecord(rawPrevTask)) {
        return {
          kind: "quest",
          op: "add",
          title,
          subtitle: summary,
          stamp: "NEW",
        };
      }

      const prevProgress = readFiniteInt(rawPrevTask.progress) ?? 0;
      const prevMaxProgress = Math.max(1, readFiniteInt(rawPrevTask.maxProgress) ?? 1);
      const prevRisk = readFiniteInt(rawPrevTask.risk) ?? 0;
      const prevMaxRisk = Math.max(0, readFiniteInt(rawPrevTask.maxRisk) ?? 0);
      const prevNote = readTrimmedString(rawPrevTask.note);

      if (
        progress !== prevProgress ||
        maxProgress !== prevMaxProgress ||
        risk !== prevRisk ||
        maxRisk !== prevMaxRisk ||
        note !== prevNote
      ) {
        const isDone = progress >= maxProgress || /完成|达成|结束|已交付/.test(note);
        const isFail = (maxRisk > 0 && risk >= maxRisk) || /失败|放弃|中止/.test(note);
        const op = isDone ? "done" : isFail ? "fail" : "update";
        const stamp = isDone ? "DONE" : isFail ? "FAIL" : "STEP";
        return {
          kind: "quest",
          op,
          title,
          subtitle: summary,
          stamp,
        };
      }
    }
  }

  // Priority 4: Location transition
  const curLocInfo = resolveLocation(curBase, curAtlas);
  const prevLocInfo = resolveLocation(prevBase, prevAtlas);
  if (curLocInfo.location && prevLocInfo.location && curLocInfo.location !== prevLocInfo.location) {
    return {
      kind: "location",
      title: curLocInfo.location,
      ...(curLocInfo.summary ? { subtitle: curLocInfo.summary } : {}),
      stamp: "ARRIVAL",
      currentLocation: curLocInfo.location,
      previousLocation: prevLocInfo.location,
      ...(curLocInfo.summary ? { locationSummary: curLocInfo.summary } : {}),
    };
  }

  return null;
}

function projectMasicProgressionDelta(
  currentNamespaces: Readonly<Record<string, unknown>>,
  previousNamespaces: Readonly<Record<string, unknown>> | null | undefined,
): StageProgressionDelta | null {
  if (!previousNamespaces) return null;

  const curBase = readNamespaceRecord(currentNamespaces, "mvu-base");
  const prevBase = readNamespaceRecord(previousNamespaces, "mvu-base");
  const curD20 = readNamespaceRecord(currentNamespaces, "d20-combat");
  const prevD20 = readNamespaceRecord(previousNamespaces, "d20-combat");
  const curItems = readNamespaceRecord(currentNamespaces, "items-economy");
  const prevItems = readNamespaceRecord(previousNamespaces, "items-economy");

  const curExp = curD20 ? readFiniteInt(curD20.exp) : undefined;
  const prevExp = prevD20 ? readFiniteInt(prevD20.exp) : undefined;
  const expDelta = curExp !== undefined && prevExp !== undefined ? curExp - prevExp : 0;

  const curGold = resolveGold(curBase, curItems);
  const prevGold = resolveGold(prevBase, prevItems);
  const currencyDelta = curGold !== undefined && prevGold !== undefined ? curGold - prevGold : 0;

  const curLevel = curD20 ? readFiniteInt(curD20.level) : undefined;
  const prevLevel = prevD20 ? readFiniteInt(prevD20.level) : undefined;
  const curMaxHp = curD20 ? readFiniteInt(curD20.maxHp) : undefined;
  const prevMaxHp = prevD20 ? readFiniteInt(prevD20.maxHp) : undefined;
  const curMaxMp = curD20 ? readFiniteInt(curD20.maxMp) : undefined;
  const prevMaxMp = prevD20 ? readFiniteInt(prevD20.maxMp) : undefined;

  const levelUp =
    curLevel !== undefined && prevLevel !== undefined && curLevel > prevLevel
      ? {
          fromLevel: prevLevel,
          toLevel: curLevel,
          ...(curMaxHp !== undefined && prevMaxHp !== undefined
            ? { hpGain: Math.max(0, curMaxHp - prevMaxHp) }
            : {}),
          ...(curMaxMp !== undefined && prevMaxMp !== undefined
            ? { mpGain: Math.max(0, curMaxMp - prevMaxMp) }
            : {}),
        }
      : null;

  const curInv = readInventoryMap(curItems);
  const prevInv = readInventoryMap(prevItems);
  const allItemNames = new Set([...curInv.keys(), ...prevInv.keys()]);
  const itemsGained: StageItemChange[] = [];
  const itemsLost: StageItemChange[] = [];
  for (const name of allItemNames) {
    const delta = (curInv.get(name) ?? 0) - (prevInv.get(name) ?? 0);
    if (delta > 0) {
      itemsGained.push({ name, delta });
    } else if (delta < 0) {
      itemsLost.push({ name, delta });
    }
  }

  const hasDelta =
    levelUp !== null ||
    expDelta !== 0 ||
    currencyDelta !== 0 ||
    itemsGained.length > 0 ||
    itemsLost.length > 0;

  if (!hasDelta) return null;

  const mode = levelUp ? "level_up" : "loot";
  return {
    mode,
    title: levelUp ? "等级提升" : "战利品结算",
    ...(expDelta !== 0 ? { expDelta } : {}),
    ...(currencyDelta !== 0 ? { currencyDelta } : {}),
    ...(curExp !== undefined ? { currentExp: curExp } : {}),
    ...(curGold !== undefined ? { currentCurrency: curGold } : {}),
    ...(curLevel !== undefined ? { level: curLevel } : {}),
    itemsGained,
    itemsLost,
    levelUp,
  };
}

export function createMasicStageProjectionAdapter(): StageDomainProjectionAdapter {
  return {
    adapterId: MASIC_STAGE_PROJECTION_ADAPTER_ID,
    projectEnvironment: projectMasicEnvironment,
    projectActors: projectMasicActors,
    detectVignetteSignal: detectMasicVignetteSignal,
    projectProgressionDelta: projectMasicProgressionDelta,
  };
}

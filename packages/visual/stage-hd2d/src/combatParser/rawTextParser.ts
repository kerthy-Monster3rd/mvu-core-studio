import type { UnitArchetype } from "@mvu/pixel-core";
import {
  classifyArchetype,
  parseQualityTier,
  parseUnitStatusString,
  safeInt,
} from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../types.js";
import { STACK_STYLE_LABELS } from "./dictionaries.js";
import type {
  CombatParserHooks,
  CombatUnit,
  CombatUnitSide,
  ParseCombatUnitOpts,
  RawFightAction,
  RawFightBlock,
  RawFightStatus,
  RoundHeaderInfo,
  StackStyle,
  UnitAltitude,
  UnitSizeClass,
} from "./types.js";

export function parseRoundHeader(roundRaw: unknown, initRaw: unknown): RoundHeaderInfo {
  const rText = String(roundRaw || "").trim();
  const iText = String(initRaw || "").trim();
  const merged = `${rText} ${iText}`.trim();
  const rMatch = rText.match(/R\s*0*(\d+)|第\s*(\d+)\s*回合/i);
  const roundNum = rMatch ? safeInt(rMatch[1] || rMatch[2], 1) : 1;
  let initiativeSide: RoundHeaderInfo["initiativeSide"] = "neutral";
  if (/我方先攻|主角先攻|友方先攻|先手/.test(merged)) initiativeSide = "ally";
  else if (/敌方先攻|敌人先攻|后手|敌先攻/.test(merged)) initiativeSide = "foe";
  const tag = `R${String(roundNum).padStart(2, "0")}`;
  return {
    num: roundNum,
    tag,
    roundNum,
    roundTag: tag,
    initiativeSide,
    initiativeLabel:
      initiativeSide === "ally" ? "我方先攻" : initiativeSide === "foe" ? "敌方先攻" : "",
  };
}

export function classifySizeAndAltitude(
  archetype: UnitArchetype,
  text: string,
  opts: ParseCombatUnitOpts = {},
): { readonly sizeClass: UnitSizeClass; readonly altitude: UnitAltitude } {
  const full = String(text || "");
  let sizeClass: UnitSizeClass = opts.sizeClass || "standard";
  if (!opts.sizeClass) {
    if (archetype === "boss" || /巨型|重型|首领|统帅|巨龙|巨兽|霸主|巨像|BOSS/i.test(full))
      sizeClass = "colossal";
    else if (/小型|微型|斥候|侦察犬|幼/.test(full)) sizeClass = "compact";
  }
  let altitude: UnitAltitude = opts.altitude || "ground";
  if (!opts.altitude && /空中|飞行|浮空|悬浮|飞龙|狮鹫|鹰|翼|幽灵/.test(full))
    altitude = "airborne";
  return { sizeClass, altitude };
}

export function classifyStackStyle(
  archetype: UnitArchetype,
  isSentient: boolean,
  text: string,
  explicitStyle?: StackStyle,
): StackStyle {
  if (explicitStyle === "ordered" || explicitStyle === "scattered") return explicitStyle;
  if (
    archetype === "beast" ||
    /兽潮|兽群|虫群|狼群|犬群|暴徒|帮派|杂兵|匪群|散兵|哥布林群/.test(text)
  ) {
    return "scattered";
  }
  if (/小队|民兵|亲卫|骑兵|突击队|警卫|卫队|联队|方阵|军阵|步兵|列阵|骑士团/.test(text))
    return "ordered";
  return isSentient ? "ordered" : "scattered";
}

export function parseCombatUnitPipe(
  kernel: StageCanvasKernel,
  hooks: CombatParserHooks | undefined,
  name: string,
  pipeStr: unknown,
  side: CombatUnitSide,
  opts: ParseCombatUnitOpts = {},
): CombatUnit {
  const s = String(pipeStr || "").trim();
  const isHero = Boolean(opts.isHero);
  const roleEntry = String(opts.roleEntry || "");
  const cntM = s.match(/数量\s*[:：]\s*(\d+)\s*\/\s*(\d+)/);
  const countCur = cntM ? safeInt(cntM[1], 1) : opts.countCur || 1;
  const countMax = cntM ? safeInt(cntM[2], 1) : opts.countMax || 1;
  const isSwarm =
    Boolean(opts.isSwarm) ||
    countMax >= 3 ||
    /群|集群|编队|小队|亲卫|民兵|潮|方阵|骑士团/.test(name);
  const hpM = s.match(/HP\s*[:：]\s*(-?\d+)\s*\/\s*(\d+)/i);
  const maxHp = hpM
    ? Math.max(1, safeInt(hpM[2], 40))
    : Math.max(1, safeInt(opts.fallbackMaxHp, 40));
  const hp = hpM
    ? kernel.clamp(safeInt(hpM[1], maxHp), 0, maxHp)
    : kernel.clamp(safeInt(opts.fallbackHp, maxHp), 0, maxHp);
  const acM = s.match(/AC\s*[:：]?\s*(\d+)/i) || roleEntry.match(/AC\s*[:：]?\s*(\d+)/i);
  const dcM =
    s.match(/(?:异常\s*)?DC\s*[:：]?\s*(\d+)/i) || roleEntry.match(/DC\s*[:：]?\s*(\d+)/i);
  const stM = s.match(/状态\s*[:：]\s*([^|｜]+)/);
  const actM = s.match(/动作\s*[:：]\s*([^|｜]+)/);
  const actionPipe = actM?.[1] ? actM[1].trim() : "";
  const statusParsed = parseUnitStatusString(stM?.[1] ? stM[1] : opts.fallbackTag || "");
  const shM = s.match(/护盾\s*[:：]?\s*(\d+)/);
  const vhM = s.match(/(?:载具|外甲|耐久)\s*[:：]?\s*(\d+)/);
  const shield = isHero
    ? safeInt(opts.heroShield, 0)
    : shM
      ? safeInt(shM[1], 0)
      : safeInt(opts.fallbackShield, 0);
  const vehicle = isHero
    ? safeInt(opts.heroVehicle, 0)
    : vhM
      ? safeInt(vhM[1], 0)
      : safeInt(opts.fallbackVehicle, 0);

  const fullIdent = `${name} ${s}`;
  const hasExplicitDowned = /倒地|濒死/.test(fullIdent);
  const inRoles = Boolean(roleEntry);
  const isConstructOrFeral =
    /造物|召唤|蒸汽|发条|齿轮|炮台|机关|器械|魔像|骷髅|史莱姆|兽群|狼群|犬群|虫群|哥布林/.test(
      fullIdent,
    );
  const isAllySquad =
    side === "ally" &&
    isSwarm &&
    !isConstructOrFeral &&
    /小队|民兵|亲卫|骑兵|突击队|警卫|佣兵|联队|卫队|方阵|骑士团/.test(fullIdent);
  const isSentient =
    isHero ||
    (side === "ally" && (inRoles || hasExplicitDowned || isAllySquad)) ||
    (side === "ally" &&
      !opts.hasRolesRoot &&
      !isConstructOrFeral &&
      !isSwarm &&
      opts.isSentient !== false);

  const descAll = `${name} ${s} ${roleEntry} ${opts.weaponText || ""} ${opts.armorText || ""}`;
  const archetype = classifyArchetype(descAll, vehicle > 0);
  const { sizeClass, altitude } = classifySizeAndAltitude(archetype, descAll, opts);
  const stackStyle: StackStyle | null = isSwarm
    ? classifyStackStyle(archetype, isSentient, descAll, opts.stackStyle || opts.swarmProfile)
    : null;
  const quality = parseQualityTier(descAll);
  let ac = acM ? safeInt(acM[1], 12) : safeInt(opts.fallbackAc, 0);
  if (!ac) ac = archetype === "armored" || archetype === "mech" || archetype === "boss" ? 16 : 13;
  const dc = dcM ? safeInt(dcM[1], 11) : safeInt(opts.fallbackDc, 11);

  let unitObj: CombatUnit = {
    id: opts.id || `${side}_${name}`,
    name,
    side,
    isHero,
    isSentient,
    zeroHpBehavior: isSentient ? "downed" : "disintegrate",
    isSwarm,
    stackStyle,
    stackStyleLabel: stackStyle ? STACK_STYLE_LABELS[stackStyle] : "",
    countCur,
    countMax: isSwarm ? kernel.clamp(Math.max(3, countMax), 3, 5) : countMax,
    swarmState: statusParsed.swarmState,
    hp,
    maxHp,
    hpPct: Math.round((hp / maxHp) * 100),
    shield,
    vehicle,
    ac,
    dc,
    archetype,
    sizeClass: isSwarm ? "standard" : sizeClass,
    altitude,
    qualityTier: quality.tier,
    statuses: statusParsed.tags,
    actionPipe,
    weaponText: opts.weaponText || "",
    armorText: opts.armorText || "",
    roleText: roleEntry,
    hasDebuff:
      Boolean(opts.hasDebuff) ||
      statusParsed.tags.some((t) => t.kind === "dot" || t.kind === "cc" || t.kind === "debuff"),
    baselineLow: Boolean(opts.baselineLow) || (hp > 0 && hp / maxHp <= 0.3),
    seed: kernel.hash32(`${opts.seedSalt || 1}|${side}|${name}`),
  };
  const customUnit = hooks?.resolveUnitVisual?.(unitObj, descAll);
  if (customUnit && kernel.isObj(customUnit)) {
    unitObj = { ...unitObj, ...customUnit };
  }
  return unitObj;
}

export function parseRawFightBlock(rawText: unknown): RawFightBlock {
  const text = String(rawText || "")
    .replace(/<\/?fight>/gi, "")
    .trim();
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const parsed: {
    type: "combat" | "check";
    round: string;
    init: string;
    actions: RawFightAction[];
    statuses: RawFightStatus[];
    rawLines: string[];
  } = { type: "combat", round: "R01", init: "", actions: [], statuses: [], rawLines: lines };

  const parseStatusLine = (valStr: string, side: CombatUnitSide): void => {
    const segs = valStr
      .split(/[|｜]/)
      .map((s) => s.trim())
      .filter(Boolean);
    for (const seg of segs) {
      const m = seg.match(
        /^(.+?)\s+HP\s*[:：]?\s*(-?\d+)\s*\/\s*(\d+)(?:\s*[[【(（]([^\]】)）]+)[\]】)）])?/i,
      );
      if (m?.[1]) {
        parsed.statuses.push({
          side,
          actorName: m[1].trim(),
          hp: safeInt(m[2], 0),
          maxHp: Math.max(1, safeInt(m[3], 1)),
          tag: (m[4] || "").trim(),
        });
      }
    }
  };

  for (const line of lines) {
    const stLineM = line.match(/^(我方状态|敌方状态)\s*[:：]\s*(.+)$/);
    if (stLineM?.[2]) {
      parseStatusLine(stLineM[2].trim(), stLineM[1] === "我方状态" ? "ally" : "foe");
      continue;
    }
    const parts = line
      .split(/[|｜]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const kv: Record<string, string> = {};
    for (const p of parts) {
      const idx = p.search(/[:：]/);
      if (idx > 0) kv[p.slice(0, idx).trim()] = p.slice(idx + 1).trim();
    }
    if (kv["类型"]) {
      parsed.type = /战斗/.test(kv["类型"]) ? "combat" : "check";
      if (kv["回合"]) parsed.round = kv["回合"];
      if (kv["先攻"]) parsed.init = kv["先攻"];
      continue;
    }
    const actionKey = Object.keys(kv).find((k) =>
      /我方动作|主角动作|友方动作|敌方反击|敌方动作|状态结算|持续结算|场地触发|行动/.test(k),
    );
    if (actionKey) {
      const isFoe = /敌方/.test(actionKey);
      const isCompanion = /友方/.test(actionKey);
      const isDotLine = /状态结算|持续结算/.test(actionKey);
      const moveRaw = kv[actionKey] || "";
      parsed.actions.push({
        side: isFoe ? "foe" : "ally",
        isCompanion,
        isDotTick: isDotLine,
        actorName: "",
        move: moveRaw,
        roll: kv["检定"] || kv["公式"] || (isDotLine ? "持续结算" : ""),
        result: kv["结果"] || (isDotLine ? "持续结算" : ""),
        dmg: kv["伤害"] || kv["效果"] || kv["恢复"] || "0",
      });
    }
  }
  return parsed;
}

export function calcLiveSwarmCount(unit: CombatUnit | null | undefined, hp: number): number {
  if (!unit?.isSwarm) return hp > 0 ? 1 : 0;
  if (hp <= 0) return 0;
  return Math.max(1, Math.ceil((hp / Math.max(1, unit.maxHp)) * Math.max(3, unit.countMax)));
}

import type {
  ActionFactInput,
  DomainEvent,
  DomainEventInput,
  PluginExecutionContext,
  PluginMutationOutput,
  StageCue,
  WorldDomainSnapshot
} from "@mvu/protocol";
import {
  applySwarmStateFlip,
  attrMod,
  computeAnomalyDC,
  computeEffectiveArmorAC,
  DEFAULT_EXP_CURVE,
  resolveExpRow,
  simulateShieldVehicleAbsorption
} from "./formulas.js";
import type {
  CombatEncounter,
  CombatUnit,
  CombatUnitDelta,
  D20Attributes,
  D20CombatConfig,
  D20CombatDelta,
  D20CombatState
} from "./schema.js";
import {
  DEFAULT_ARMOR,
  DEFAULT_WEAPON,
  MAX_COMBAT_ALLIES,
  MAX_COMBAT_ENEMIES
} from "./schema.js";

const DEFAULT_CONFIG: D20CombatConfig = {
  autoCalcAC: true,
  autoCalcDC: true,
  autoCalcConHp: true,
  autoLevelUp: true,
  autoCombatClose: true,
  autoSwarmState: true,
  autoSyncPB: true,
  autoDefaultEquipFill: true,
  autoEnemyZeroPrune: true,
  autoProtagonistZeroDown: true,
  autoRestFormula: true,
  protagonistMinHP: 0,
  defaultWeapon: DEFAULT_WEAPON,
  defaultArmor: DEFAULT_ARMOR,
  defaultRoleTitle: "冒险者"
};

const EMPTY_ENCOUNTER: CombatEncounter = {
  active: false,
  round: 0,
  initiativeOwner: "none",
  allies: {},
  enemies: {}
};

export function createInitialD20CombatState(): D20CombatState {
  const attributes: D20Attributes = {
    str: 10,
    dex: 10,
    con: 10,
    int: 10,
    wis: 10,
    cha: 10
  };
  return {
    roleTitle: DEFAULT_CONFIG.defaultRoleTitle,
    level: 1,
    pb: 2,
    exp: 0,
    hp: 12,
    maxHp: 12,
    mp: 10,
    maxMp: 10,
    ac: 10,
    dc: 10,
    weapon: DEFAULT_WEAPON,
    armor: DEFAULT_ARMOR,
    attributes,
    encounter: EMPTY_ENCOUNTER,
    config: DEFAULT_CONFIG
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function readMvuBaseBuffs(
  ctx?: PluginExecutionContext
): Readonly<Record<string, string>> | null {
  if (!ctx) return null;
  const raw = ctx.readNamespace("mvu-base");
  if (!isPlainRecord(raw) || !isPlainRecord(raw.buffs)) return null;
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw.buffs)) {
    if (typeof v === "string") out[k] = v;
  }
  return out;
}

function readMvuBaseRoleNames(ctx?: PluginExecutionContext): ReadonlySet<string> | null {
  if (!ctx) return null;
  const raw = ctx.readNamespace("mvu-base");
  if (!isPlainRecord(raw) || !isPlainRecord(raw.roles)) return null;
  return new Set(Object.keys(raw.roles));
}

function extractEnemyCores(
  enemies: Readonly<Record<string, CombatUnit>>
): readonly string[] {
  const cores: string[] = [];
  for (const key of Object.keys(enemies)) {
    const trimmed = key.trim();
    if (trimmed.length >= 2) cores.push(trimmed);
  }
  return cores;
}

function buildAlliesPayload(
  allies: Readonly<Record<string, CombatUnit>>
): Readonly<Record<string, { readonly hp: number; readonly maxHp: number }>> {
  const out: Record<string, { readonly hp: number; readonly maxHp: number }> = {};
  for (const [k, u] of Object.entries(allies)) {
    out[k] = { hp: u.hp, maxHp: u.maxHp };
  }
  return out;
}

function mergeUnit(
  name: string,
  prevUnit: CombatUnit | undefined,
  delta: CombatUnitDelta
): CombatUnit {
  const maxHp =
    delta.maxHp !== undefined
      ? clampInt(delta.maxHp, 1, 100_000)
      : (prevUnit?.maxHp ?? 10);
  const rawHp =
    delta.hp !== undefined
      ? delta.hp
      : prevUnit !== undefined
        ? prevUnit.hp + (delta.hpDelta ?? 0)
        : maxHp;
  const hp = clampInt(rawHp, 0, maxHp);
  const count = delta.count !== undefined ? clampInt(delta.count, 0, 999) : prevUnit?.count;
  const maxCount =
    delta.maxCount !== undefined ? clampInt(delta.maxCount, 1, 999) : prevUnit?.maxCount;
  const isConstruct =
    delta.isConstruct !== undefined ? delta.isConstruct : prevUnit?.isConstruct;

  return {
    name,
    hp,
    maxHp,
    ac: delta.ac !== undefined ? clampInt(delta.ac, 0, 60) : (prevUnit?.ac ?? 10),
    dc: delta.dc !== undefined ? clampInt(delta.dc, 0, 60) : (prevUnit?.dc ?? 10),
    action: delta.action ?? prevUnit?.action ?? "普攻(1d6|钝击|vsAC)",
    status: delta.status ?? prevUnit?.status ?? "正常",
    ...(count !== undefined ? { count } : {}),
    ...(maxCount !== undefined ? { maxCount } : {}),
    ...(isConstruct !== undefined ? { isConstruct } : {})
  };
}

export function migrateD20CombatState(oldState: unknown): D20CombatState {
  const base = createInitialD20CombatState();
  if (!isPlainRecord(oldState)) {
    return base;
  }

  const attrsRaw = isPlainRecord(oldState.attributes) ? oldState.attributes : {};
  const attributes: D20Attributes = {
    str: typeof attrsRaw.str === "number" ? clampInt(attrsRaw.str, 1, 30) : base.attributes.str,
    dex: typeof attrsRaw.dex === "number" ? clampInt(attrsRaw.dex, 1, 30) : base.attributes.dex,
    con: typeof attrsRaw.con === "number" ? clampInt(attrsRaw.con, 1, 30) : base.attributes.con,
    int: typeof attrsRaw.int === "number" ? clampInt(attrsRaw.int, 1, 30) : base.attributes.int,
    wis: typeof attrsRaw.wis === "number" ? clampInt(attrsRaw.wis, 1, 30) : base.attributes.wis,
    cha: typeof attrsRaw.cha === "number" ? clampInt(attrsRaw.cha, 1, 30) : base.attributes.cha
  };

  const maxHp =
    typeof oldState.maxHp === "number" ? clampInt(oldState.maxHp, 1, 100_000) : base.maxHp;
  const hp = typeof oldState.hp === "number" ? clampInt(oldState.hp, 0, maxHp) : maxHp;
  const maxMp =
    typeof oldState.maxMp === "number" ? clampInt(oldState.maxMp, 0, 100_000) : base.maxMp;
  const mp = typeof oldState.mp === "number" ? clampInt(oldState.mp, 0, maxMp) : maxMp;
  const level = typeof oldState.level === "number" ? clampInt(oldState.level, 1, 20) : base.level;
  const pb = typeof oldState.pb === "number" ? clampInt(oldState.pb, 0, 20) : base.pb;
  const exp = typeof oldState.exp === "number" ? clampInt(oldState.exp, 0, 10_000_000) : base.exp;

  const weapon =
    typeof oldState.weapon === "string" && oldState.weapon.trim().length > 0
      ? oldState.weapon.slice(0, 120)
      : base.weapon;
  const armor =
    typeof oldState.armor === "string" && oldState.armor.trim().length > 0
      ? oldState.armor.slice(0, 120)
      : base.armor;

  const ac =
    typeof oldState.ac === "number"
      ? clampInt(oldState.ac, 0, 60)
      : computeEffectiveArmorAC(armor, attributes, null, null);
  const dc =
    typeof oldState.dc === "number"
      ? clampInt(oldState.dc, 0, 60)
      : computeAnomalyDC(pb, attributes.wis, attributes.con);

  const cfgRaw = isPlainRecord(oldState.config) ? oldState.config : {};
  const config: D20CombatConfig = {
    autoCalcAC:
      typeof cfgRaw.autoCalcAC === "boolean" ? cfgRaw.autoCalcAC : DEFAULT_CONFIG.autoCalcAC,
    autoCalcDC:
      typeof cfgRaw.autoCalcDC === "boolean" ? cfgRaw.autoCalcDC : DEFAULT_CONFIG.autoCalcDC,
    autoCalcConHp:
      typeof cfgRaw.autoCalcConHp === "boolean"
        ? cfgRaw.autoCalcConHp
        : DEFAULT_CONFIG.autoCalcConHp,
    autoLevelUp:
      typeof cfgRaw.autoLevelUp === "boolean" ? cfgRaw.autoLevelUp : DEFAULT_CONFIG.autoLevelUp,
    autoCombatClose:
      typeof cfgRaw.autoCombatClose === "boolean"
        ? cfgRaw.autoCombatClose
        : DEFAULT_CONFIG.autoCombatClose,
    autoSwarmState:
      typeof cfgRaw.autoSwarmState === "boolean"
        ? cfgRaw.autoSwarmState
        : DEFAULT_CONFIG.autoSwarmState,
    autoSyncPB:
      typeof cfgRaw.autoSyncPB === "boolean" ? cfgRaw.autoSyncPB : DEFAULT_CONFIG.autoSyncPB,
    autoDefaultEquipFill:
      typeof cfgRaw.autoDefaultEquipFill === "boolean"
        ? cfgRaw.autoDefaultEquipFill
        : DEFAULT_CONFIG.autoDefaultEquipFill,
    autoEnemyZeroPrune:
      typeof cfgRaw.autoEnemyZeroPrune === "boolean"
        ? cfgRaw.autoEnemyZeroPrune
        : DEFAULT_CONFIG.autoEnemyZeroPrune,
    autoProtagonistZeroDown:
      typeof cfgRaw.autoProtagonistZeroDown === "boolean"
        ? cfgRaw.autoProtagonistZeroDown
        : DEFAULT_CONFIG.autoProtagonistZeroDown,
    autoRestFormula:
      typeof cfgRaw.autoRestFormula === "boolean"
        ? cfgRaw.autoRestFormula
        : DEFAULT_CONFIG.autoRestFormula,
    protagonistMinHP:
      typeof cfgRaw.protagonistMinHP === "number"
        ? clampInt(cfgRaw.protagonistMinHP, 0, 100)
        : DEFAULT_CONFIG.protagonistMinHP,
    defaultWeapon:
      typeof cfgRaw.defaultWeapon === "string" && cfgRaw.defaultWeapon.trim().length > 0
        ? cfgRaw.defaultWeapon.slice(0, 120)
        : DEFAULT_CONFIG.defaultWeapon,
    defaultArmor:
      typeof cfgRaw.defaultArmor === "string" && cfgRaw.defaultArmor.trim().length > 0
        ? cfgRaw.defaultArmor.slice(0, 120)
        : DEFAULT_CONFIG.defaultArmor,
    defaultRoleTitle:
      typeof cfgRaw.defaultRoleTitle === "string" && cfgRaw.defaultRoleTitle.trim().length > 0
        ? cfgRaw.defaultRoleTitle.slice(0, 60)
        : DEFAULT_CONFIG.defaultRoleTitle
  };

  return {
    roleTitle:
      typeof oldState.roleTitle === "string" && oldState.roleTitle.trim().length > 0
        ? oldState.roleTitle.slice(0, 60)
        : base.roleTitle,
    level,
    pb,
    exp,
    hp,
    maxHp,
    mp,
    maxMp,
    ac,
    dc,
    weapon,
    armor,
    attributes,
    encounter: EMPTY_ENCOUNTER,
    config
  };
}

export function reduceD20CombatStateV2(
  prev: D20CombatState,
  delta: D20CombatDelta,
  ctx?: PluginExecutionContext
): PluginMutationOutput<D20CombatState> {
  const events: DomainEventInput[] = [];
  const cues: StageCue[] = [];
  const cfg = prev.config;
  const buffs = readMvuBaseBuffs(ctx);
  const roleNames = readMvuBaseRoleNames(ctx);

  // 1. Attributes & CON-linked MaxHP
  const nextAttrs: D20Attributes = {
    str: delta.attributes?.str ?? prev.attributes.str,
    dex: delta.attributes?.dex ?? prev.attributes.dex,
    con: delta.attributes?.con ?? prev.attributes.con,
    int: delta.attributes?.int ?? prev.attributes.int,
    wis: delta.attributes?.wis ?? prev.attributes.wis,
    cha: delta.attributes?.cha ?? prev.attributes.cha
  };

  let nextMaxHp = prev.maxHp;
  let nextHp = prev.hp;
  let nextMaxMp = prev.maxMp;
  let nextMp = prev.mp;
  let nextLevel = prev.level;
  let nextPb = delta.pbSet !== undefined ? clampInt(delta.pbSet, 0, 20) : prev.pb;
  const nextExp = clampInt(prev.exp + (delta.expDelta ?? 0), 0, 10_000_000);
  const nextRoleTitle =
    delta.roleTitle !== undefined && delta.roleTitle.trim().length > 0
      ? delta.roleTitle.trim()
      : prev.roleTitle;

  if (cfg.autoCalcConHp) {
    const conModDelta = attrMod(nextAttrs.con) - attrMod(prev.attributes.con);
    if (conModDelta !== 0) {
      nextMaxHp = Math.max(1, nextMaxHp + conModDelta * nextLevel);
      if (conModDelta > 0) {
        nextHp = Math.min(nextMaxHp, nextHp + conModDelta * nextLevel);
      } else {
        nextHp = Math.min(nextMaxHp, nextHp);
      }
    }
  }

  // 2. Equipment slots with default fallback
  let nextWeapon = delta.weapon !== undefined ? delta.weapon.trim() : prev.weapon;
  let nextArmor = delta.armor !== undefined ? delta.armor.trim() : prev.armor;
  if (cfg.autoDefaultEquipFill) {
    if (!nextWeapon || nextWeapon === "无") nextWeapon = cfg.defaultWeapon;
    if (!nextArmor || nextArmor === "无") nextArmor = cfg.defaultArmor;
  }

  // 3. Damage (Shield -> Vehicle -> HP), direct hpDelta auto-route, heal, mp
  let incomingDamage = delta.damage ?? 0;
  let bypassShield = Boolean(delta.bypassShield);
  if (delta.hpDelta !== undefined && delta.hpDelta < 0) {
    incomingDamage += Math.abs(delta.hpDelta);
  }
  if (incomingDamage > 0) {
    if (bypassShield) {
      nextHp = Math.max(0, nextHp - incomingDamage);
    } else {
      const preview = simulateShieldVehicleAbsorption(incomingDamage, buffs);
      const totalAbsorbed = preview.absorbedByShield + preview.absorbedByVehicle;
      if (totalAbsorbed > 0) {
        events.push({
          type: "mvu.buffs.absorb_damage",
          payload: { amount: incomingDamage }
        });
      }
      nextHp = Math.max(0, nextHp - preview.overflowToHp);
    }
    cues.push({
      type: "damage_taken",
      actors: ["主角"],
      deltas: { hp: nextHp - prev.hp },
      tone: nextHp <= 0 ? "critical" : "warning"
    });
  }

  if (delta.hpDelta !== undefined && delta.hpDelta > 0) {
    nextHp = Math.min(nextMaxHp, nextHp + delta.hpDelta);
  }
  if (delta.heal !== undefined && delta.heal > 0) {
    nextHp = Math.min(nextMaxHp, nextHp + delta.heal);
  }

  if (delta.mpSet !== undefined) {
    nextMp = clampInt(delta.mpSet, 0, nextMaxMp);
  } else if (delta.mpDelta !== undefined) {
    nextMp = clampInt(nextMp + delta.mpDelta, 0, nextMaxMp);
  }

  // 4. Encounter processing: enemy 0HP prune, swarm flip, ally 0HP construct prune vs downed
  const wasInWar = prev.encounter.active;
  let nextEncounter: CombatEncounter = prev.encounter;
  let lastAlliesSnapshot = prev.encounter.allies;
  let combatClosedThisTurn = false;

  if (delta.encounter) {
    if (delta.encounter.clear) {
      nextEncounter = EMPTY_ENCOUNTER;
      if (wasInWar) combatClosedThisTurn = true;
    } else {
      const nextEnemies: Record<string, CombatUnit> = { ...prev.encounter.enemies };
      if (delta.encounter.enemiesSet) {
        for (const [ek, ev] of Object.entries(delta.encounter.enemiesSet)) {
          if (ev === null) {
            delete nextEnemies[ek];
          } else {
            nextEnemies[ek] = mergeUnit(ek, nextEnemies[ek], ev);
          }
        }
      }
      const nextAllies: Record<string, CombatUnit> = { ...prev.encounter.allies };
      if (delta.encounter.alliesSet) {
        for (const [ak, av] of Object.entries(delta.encounter.alliesSet)) {
          if (av === null) {
            delete nextAllies[ak];
          } else if (Object.keys(nextAllies).length < MAX_COMBAT_ALLIES || ak in nextAllies) {
            nextAllies[ak] = mergeUnit(ak, nextAllies[ak], av);
          }
        }
      }

      // Enemy 0HP prune & swarm flip
      for (const [ek, unit] of Object.entries(nextEnemies)) {
        if (unit.hp <= 0) {
          if (cfg.autoEnemyZeroPrune) {
            delete nextEnemies[ek];
          }
          continue;
        }
        nextEnemies[ek] = applySwarmStateFlip(unit, cfg.autoSwarmState);
      }

      // Ally 0HP construct prune vs downed & symmetric swarm flip
      for (const [ak, unit] of Object.entries(nextAllies)) {
        if (unit.hp <= 0) {
          if (cfg.autoEnemyZeroPrune) {
            const isRegisteredRole = roleNames !== null ? roleNames.has(ak) : false;
            const looksConstruct =
              unit.isConstruct === true ||
              /造物|召唤|群|集群|围攻|崩溃/.test(`${ak} ${unit.status}`);
            if (!isRegisteredRole && looksConstruct && !/倒地|濒死/.test(unit.status)) {
              delete nextAllies[ak];
              continue;
            }
            if (!/倒地|濒死/.test(unit.status)) {
              nextAllies[ak] = { ...unit, status: "倒地濒死" };
            }
          }
          continue;
        }
        nextAllies[ak] = applySwarmStateFlip(unit, cfg.autoSwarmState);
      }

      lastAlliesSnapshot = nextAllies;

      const enemyCount = Object.keys(nextEnemies).length;
      const shouldBeActive =
        delta.encounter.active !== undefined ? delta.encounter.active : enemyCount > 0;

      if (cfg.autoCombatClose && enemyCount === 0 && (wasInWar || delta.encounter.enemiesSet)) {
        nextEncounter = EMPTY_ENCOUNTER;
        combatClosedThisTurn = true;
      } else {
        const trimmedEnemies: Record<string, CombatUnit> = {};
        for (const k of Object.keys(nextEnemies).slice(0, MAX_COMBAT_ENEMIES)) {
          const u = nextEnemies[k];
          if (u) trimmedEnemies[k] = u;
        }
        nextEncounter = {
          active: shouldBeActive,
          round: delta.encounter.round ?? (wasInWar ? prev.encounter.round : 1),
          initiativeOwner:
            delta.encounter.initiativeOwner ?? prev.encounter.initiativeOwner,
          allies: nextAllies,
          enemies: trimmedEnemies
        };
      }
    }
  }

  // 5. Protagonist 0HP downed check
  let isDownedThisTurn = false;
  if (cfg.autoProtagonistZeroDown && nextHp <= 0) {
    isDownedThisTurn = true;
    if (cfg.protagonistMinHP > 0 && nextMaxHp >= cfg.protagonistMinHP) {
      nextHp = cfg.protagonistMinHP;
    }
    if (prev.hp > 0 || nextEncounter.active) {
      if (cfg.autoCombatClose && nextEncounter.active) {
        lastAlliesSnapshot = nextEncounter.allies;
        nextEncounter = EMPTY_ENCOUNTER;
        combatClosedThisTurn = true;
      }
      events.push({ type: "combat.downed", payload: { hp: nextHp } });
    }
  }

  if (combatClosedThisTurn) {
    events.push({
      type: "combat.closed",
      payload: {
        allies: buildAlliesPayload(lastAlliesSnapshot)
      }
    });
  }

  // 6. Rest formula (short / long)
  if (delta.rest && cfg.autoRestFormula) {
    const conMod = cfg.autoCalcConHp ? attrMod(nextAttrs.con) : 0;
    if (delta.rest.mode === "long") {
      nextHp = nextMaxHp;
      nextMp = nextMaxMp;
      events.push({ type: "combat.rest.long", payload: {} });
    } else {
      const roll =
        delta.rest.explicitRoll ??
        (ctx ? (ctx.rng.rollDice(1, 6)[0] ?? 4) : 4);
      const hpHeal = Math.max(1, roll + conMod);
      const mpHeal = nextMaxMp > 0 ? Math.max(1, Math.floor(nextMaxMp * 0.5)) : 0;
      nextHp = Math.min(nextMaxHp, nextHp + hpHeal);
      nextMp = Math.min(nextMaxMp, nextMp + mpHeal);
    }
  }

  // 7. Auto Level-Up (20-level curve)
  if (cfg.autoLevelUp) {
    const targetRow = resolveExpRow(nextExp, DEFAULT_EXP_CURVE);
    if (targetRow.lvl > nextLevel) {
      const fromLvl = nextLevel;
      const gained = targetRow.lvl - fromLvl;
      const conMod = cfg.autoCalcConHp ? attrMod(nextAttrs.con) : 0;
      const hpGain = Math.max(1, 5 + conMod) * gained;
      const mpGain = 4 * gained;
      nextLevel = targetRow.lvl;
      if (cfg.autoSyncPB) {
        nextPb = targetRow.pb;
      }
      nextMaxHp += hpGain;
      nextMaxMp += mpGain;
      if (!isDownedThisTurn) {
        nextHp = nextMaxHp;
        nextMp = nextMaxMp;
      }
      let evenLevels = 0;
      for (let lv = fromLvl + 1; lv <= targetRow.lvl; lv++) {
        if (lv % 2 === 0) evenLevels++;
      }
      events.push({
        type: "combat.level_up",
        payload: {
          fromLvl,
          toLvl: targetRow.lvl,
          pb: nextPb,
          gained,
          evenLevels,
          hpGain,
          mpGain
        }
      });
      cues.push({
        type: "level_up",
        actors: ["主角"],
        deltas: { level: gained, maxHp: hpGain, maxMp: mpGain },
        tone: "positive"
      });
    }
  }

  // 8. Derived AC & DC recalculation
  const enemyCores = extractEnemyCores(nextEncounter.enemies);
  const nextAc = cfg.autoCalcAC
    ? computeEffectiveArmorAC(nextArmor, nextAttrs, buffs, enemyCores, cfg.defaultArmor)
    : prev.ac;
  const nextDc = cfg.autoCalcDC
    ? computeAnomalyDC(nextPb, nextAttrs.wis, nextAttrs.con)
    : prev.dc;

  // Fallback minHP floor
  if (cfg.protagonistMinHP > 0 && nextMaxHp >= cfg.protagonistMinHP && nextHp < cfg.protagonistMinHP) {
    nextHp = cfg.protagonistMinHP;
  }

  const nextState: D20CombatState = {
    roleTitle: nextRoleTitle,
    level: nextLevel,
    pb: nextPb,
    exp: nextExp,
    hp: clampInt(nextHp, 0, nextMaxHp),
    maxHp: nextMaxHp,
    mp: clampInt(nextMp, 0, nextMaxMp),
    maxMp: nextMaxMp,
    ac: nextAc,
    dc: nextDc,
    weapon: nextWeapon,
    armor: nextArmor,
    attributes: nextAttrs,
    encounter: nextEncounter,
    config: cfg
  };

  return {
    nextState,
    ...(events.length > 0 ? { events } : {}),
    ...(cues.length > 0 ? { cues } : {})
  };
}

export function reduceD20CombatState(
  prev: D20CombatState,
  delta: D20CombatDelta,
  _world: WorldDomainSnapshot
): D20CombatState {
  const out = reduceD20CombatStateV2(prev, delta);
  if (out.rejected) return prev;
  return out.nextState;
}

export function handleD20CombatAction(
  prev: D20CombatState,
  actionType: string,
  params: Readonly<Record<string, unknown>>,
  ctx: PluginExecutionContext
): PluginMutationOutput<D20CombatState> {
  if (actionType === "apply_damage") {
    const amount = params.amount;
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
      return { rejected: true, reason: "apply_damage requires positive finite amount" };
    }
    const bypassShield = params.bypassShield === true;
    const out = reduceD20CombatStateV2(prev, { damage: Math.round(amount), bypassShield }, ctx);
    if (out.rejected) return out;
    const fact: ActionFactInput = {
      summary: `主角受击 ${Math.round(amount)} 点${bypassShield ? "(穿盾真伤)" : ""} -> HP ${out.nextState.hp}/${out.nextState.maxHp}`,
      tags: ["combat", "damage"]
    };
    return { ...out, actionFacts: [fact] };
  }

  if (actionType === "heal") {
    const amount = params.amount;
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
      return { rejected: true, reason: "heal requires positive finite amount" };
    }
    const out = reduceD20CombatStateV2(prev, { heal: Math.round(amount) }, ctx);
    if (out.rejected) return out;
    return {
      ...out,
      actionFacts: [
        {
          summary: `主角治疗 +${Math.round(amount)} -> HP ${out.nextState.hp}/${out.nextState.maxHp}`,
          tags: ["heal"]
        }
      ]
    };
  }

  if (actionType === "short_rest") {
    const explicitRoll =
      typeof params.explicitRoll === "number" &&
      Number.isFinite(params.explicitRoll) &&
      params.explicitRoll >= 1 &&
      params.explicitRoll <= 6
        ? Math.floor(params.explicitRoll)
        : (ctx.rng.rollDice(1, 6)[0] ?? 4);
    const out = reduceD20CombatStateV2(
      prev,
      { rest: { mode: "short", explicitRoll } },
      ctx
    );
    if (out.rejected) return out;
    return {
      ...out,
      actionFacts: [
        {
          summary: `短休(d6=${explicitRoll}) -> HP ${out.nextState.hp}/${out.nextState.maxHp}, MP ${out.nextState.mp}/${out.nextState.maxMp}`,
          tags: ["rest", "short_rest"]
        }
      ]
    };
  }

  if (actionType === "long_rest") {
    if (prev.encounter.active) {
      return { rejected: true, reason: "Cannot take long rest while combat encounter is active" };
    }
    const out = reduceD20CombatStateV2(prev, { rest: { mode: "long" } }, ctx);
    if (out.rejected) return out;
    return {
      ...out,
      actionFacts: [
        {
          summary: `长休完毕 -> HP/MP 全满 (${out.nextState.hp}/${out.nextState.maxHp})`,
          tags: ["rest", "long_rest"]
        }
      ]
    };
  }

  if (actionType === "add_exp") {
    const amount = params.amount;
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
      return { rejected: true, reason: "add_exp requires positive finite amount" };
    }
    const out = reduceD20CombatStateV2(prev, { expDelta: Math.round(amount) }, ctx);
    if (out.rejected) return out;
    return {
      ...out,
      actionFacts: [
        {
          summary: `经验 +${Math.round(amount)} -> LV.${out.nextState.level} (EXP ${out.nextState.exp})`,
          tags: ["exp"]
        }
      ]
    };
  }

  if (actionType === "roll_initiative") {
    if (!prev.encounter.active) {
      return { rejected: true, reason: "No active combat encounter for initiative roll" };
    }
    const enemyDcs = Object.values(prev.encounter.enemies).map(e => e.dc);
    const targetDc = enemyDcs.length > 0 ? Math.max(...enemyDcs) : 10;
    const d20 = ctx.rng.rollDice(1, 20)[0] ?? 10;
    const dexMod = attrMod(prev.attributes.dex);
    const total = d20 + dexMod;
    const owner = total >= targetDc ? "player" : "enemy";
    return {
      nextState: {
        ...prev,
        encounter: {
          ...prev.encounter,
          initiativeOwner: owner
        }
      },
      actionFacts: [
        {
          summary: `先攻检定 d20(${d20})+敏调(${dexMod})=${total} vs DC${targetDc} -> ${owner === "player" ? "我方先攻" : "敌方先攻"}`,
          tags: ["combat", "initiative"]
        }
      ]
    };
  }

  if (actionType === "close_combat") {
    if (!prev.encounter.active) {
      return { rejected: true, reason: "Combat is not active" };
    }
    const out = reduceD20CombatStateV2(prev, { encounter: { clear: true } }, ctx);
    if (out.rejected) return out;
    return {
      ...out,
      actionFacts: [{ summary: "战斗已脱战收束", tags: ["combat"] }]
    };
  }

  return { rejected: true, reason: `Unsupported d20-combat action: ${actionType}` };
}

export function handleD20CombatEvent(
  prev: D20CombatState,
  event: DomainEvent,
  ctx: PluginExecutionContext
): PluginMutationOutput<D20CombatState> {
  if (event.type === "mvu.baseline.collapsed") {
    if (!prev.encounter.active || !prev.config.autoCombatClose) {
      return { nextState: prev };
    }
    const alliesSnapshot = buildAlliesPayload(prev.encounter.allies);
    return {
      nextState: {
        ...prev,
        encounter: EMPTY_ENCOUNTER
      },
      events: [
        {
          type: "combat.closed",
          payload: { allies: alliesSnapshot, reason: "baseline_collapsed" }
        }
      ]
    };
  }

  if (event.type === "items.equip.changed") {
    const slot = event.payload.slot;
    const itemName = typeof event.payload.itemName === "string" ? event.payload.itemName : "";
    if (slot === "weapon") {
      return reduceD20CombatStateV2(prev, { weapon: itemName || "无" }, ctx);
    }
    if (slot === "armor") {
      return reduceD20CombatStateV2(prev, { armor: itemName || "无" }, ctx);
    }
    return { nextState: prev };
  }

  if (event.type === "items.carrier.depleted") {
    const coreName =
      typeof event.payload.coreName === "string" ? event.payload.coreName.trim() : "";
    if (!coreName || !prev.config.autoDefaultEquipFill) {
      return { nextState: prev };
    }
    const weaponMatches = prev.weapon.includes(coreName);
    const armorMatches = prev.armor.includes(coreName);
    if (!weaponMatches && !armorMatches) {
      return { nextState: prev };
    }
    return reduceD20CombatStateV2(
      prev,
      {
        ...(weaponMatches ? { weapon: "无" } : {}),
        ...(armorMatches ? { armor: "无" } : {})
      },
      ctx
    );
  }

  return { nextState: prev };
}

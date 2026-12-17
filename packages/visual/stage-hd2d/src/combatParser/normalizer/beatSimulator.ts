import type { ParsedRollFormula } from "@mvu/pixel-core";
import { parseDamageBreakdown, parseRollFormula, safeInt, stripItemName } from "@mvu/pixel-core";
import { DEFAULT_INTENSITY_PROFILE, INTENSITY_PROFILES } from "../dictionaries.js";
import { calcLiveSwarmCount } from "../rawTextParser.js";
import {
  findWeaponVariantOwner,
  parseItemProfile,
  resolveSemantics,
  resolveWeaponVariant,
} from "../resolvers.js";
import type {
  ActionTopology,
  CombatDefenseEvent,
  CombatHazardInstance,
  CombatOrthoTags,
  CombatSceneBeatInput,
  CombatStep,
  CombatUnitSide,
  CombatUnitSnapshot,
  RawFightAction,
  ResolvedWeaponVariant,
} from "../types.js";
import type { NormalizerContext } from "./contextResolver.js";
import type { CombatRosterResult } from "./rosterBuilder.js";
import { type BacktrackedUnitState, matchNameIdx } from "./stateBacktracker.js";

export function simulateCombatBeats(
  ctx: NormalizerContext,
  roster: CombatRosterResult,
  state: BacktrackedUnitState,
): CombatStep[] {
  const {
    kernel: K,
    worldAdapters: WA,
    hooks,
    input,
    stat,
    heroObj,
    skillMap,
    rawActions,
    rawSceneBeats,
    composedEnv,
    worldDomain,
    seed,
    recipeSalt,
  } = ctx;
  const { allies, foes, parsedStatuses, hasLiveStat } = roster;
  const { beatLen, simAllyHp, simAllySh, simAllyVh, simFoeHp, simFoeSh, simFoeVh } = state;

  const beats: CombatStep[] = [];
  const activeHazards: CombatHazardInstance[] = [];

  for (let bIdx = 0; bIdx < beatLen; bIdx++) {
    const act: Partial<RawFightAction> = rawActions[bIdx] ?? {};
    const sb: CombatSceneBeatInput = rawSceneBeats[bIdx] ?? {};
    const side: CombatUnitSide = act.side === "foe" || sb.side === "foe" ? "foe" : "ally";
    const isCompanion = Boolean(act.isCompanion || sb.isCompanion);
    let rawMoveStr = String(act.move || sb.move || "攻击").trim();
    let actActorName = String(act.actorName || "").trim();
    if (!actActorName && /[·•]/.test(rawMoveStr)) {
      const sp = rawMoveStr.split(/[·•]/);
      const prefix = (sp[0] ?? "").trim();
      const restMove = sp.slice(1).join("·").trim();
      const atkPool = side === "ally" ? allies : foes;
      const hitsRoster = matchNameIdx(atkPool, prefix) >= 0;
      const codexMap = K.isObj(stat.器物志) ? stat.器物志 : {};
      const bagMap = K.isObj(stat.道具) ? stat.道具 : {};
      const hitsArtifact =
        !hitsRoster &&
        (Object.keys(codexMap).some(
          (k) =>
            k && (k === prefix || stripItemName(k) === prefix || prefix.includes(stripItemName(k))),
        ) ||
          Object.keys(bagMap).some(
            (k) =>
              k &&
              (k === prefix || stripItemName(k) === prefix || prefix.includes(stripItemName(k))),
          ));
      const shouldExtractActor =
        hitsRoster || (!hitsArtifact && (isCompanion || (side === "foe" && foes.length > 1)));
      if (shouldExtractActor) {
        actActorName = prefix;
        rawMoveStr = restMove || rawMoveStr;
      }
    }
    const move = rawMoveStr;
    const actFormula = act.roll || act.formula || "";
    const actDmgRaw = act.dmg ?? act.dmgRaw;
    const probe = `${actActorName} ${move} ${act.result || ""} ${actDmgRaw ?? ""}`;
    const atkList = side === "ally" ? allies : foes;
    const foeList = side === "ally" ? foes : allies;

    let atkIdx = typeof sb.atkIdx === "number" ? K.clamp(sb.atkIdx, 0, atkList.length - 1) : 0;
    if (input.rawFightText || typeof sb.atkIdx !== "number") {
      const hitA = matchNameIdx(atkList, actActorName || probe);
      if (hitA >= 0) atkIdx = hitA;
      else if (side === "ally" && isCompanion && allies.length > 1)
        atkIdx = 1 + (bIdx % (allies.length - 1));
      else if (side === "foe") atkIdx = bIdx % foes.length;
    }

    const atkUnit = atkList[atkIdx] ?? atkList[0] ?? allies[0];
    if (!atkUnit) continue;
    const roll = parseRollFormula(actFormula, act.result);
    const dmgInfo = parseDamageBreakdown(actDmgRaw ?? sb.dmgNum);
    const artifact =
      sb.artifact !== undefined
        ? sb.artifact
        : parseItemProfile(
            K,
            WA,
            hooks,
            atkUnit.isHero ? heroObj : null,
            stat,
            move,
            Boolean(side === "ally" && atkUnit.isHero),
          );
    const matchedSkillEntry = Object.entries(skillMap).find(
      ([sk]) => sk && (move.includes(sk) || sk.includes(move)),
    );
    const matchedSkillStr = matchedSkillEntry ? String(matchedSkillEntry[1] ?? "") : "";
    const unitPipeHint = [matchedSkillStr, atkUnit.actionPipe || "", atkUnit.weaponText || ""]
      .filter(Boolean)
      .join(" ");
    const sem = resolveSemantics(
      K,
      WA,
      move,
      act.result || "",
      `${move}|${atkUnit.name}`,
      worldDomain,
      artifact,
      unitPipeHint,
      composedEnv,
    );

    const isDotTick = Boolean(
      sb.isDotTick ||
        act.isDotTick ||
        sem.mech === "DOT" ||
        /持续结算|DOT结算|灼烧结算|中毒结算|流血结算/.test(probe),
    );
    const isSupportIntent =
      sem.topology === "support" ||
      dmgInfo.isPlusSign ||
      /治疗|包扎|急救|圣愈|护盾|援护|恢复/.test(probe);
    const isAoe =
      !isSupportIntent &&
      !isDotTick &&
      Boolean(
        sb.isAoe ||
          sem.mech === "AOE" ||
          /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(probe),
      );
    const isMultiHit =
      !isSupportIntent &&
      !isDotTick &&
      !isAoe &&
      Boolean(
        sb.isMultiHit ||
          sem.mech === "连击" ||
          /连斩|连击|连射|三连|双连|乱舞|多段|速射/.test(probe),
      );

    let targetSide: CombatUnitSide = side === "ally" ? "foe" : "ally";
    let defList = foeList;
    let defIdx = typeof sb.defIdx === "number" ? K.clamp(sb.defIdx, 0, defList.length - 1) : -1;
    let actionTopology: ActionTopology = "foe_single";

    if (isDotTick) {
      const dotProbe = actActorName || probe;
      const hitAllyDot = matchNameIdx(allies, dotProbe);
      const hitFoeDot = matchNameIdx(foes, dotProbe);
      if (hitAllyDot >= 0 && hitFoeDot < 0) {
        targetSide = "ally";
        defList = allies;
        defIdx = hitAllyDot;
      } else if (hitFoeDot >= 0 && hitAllyDot < 0) {
        targetSide = "foe";
        defList = foes;
        defIdx = hitFoeDot;
      } else {
        targetSide = side === "ally" ? "foe" : "ally";
        defList = targetSide === "foe" ? foes : allies;
        if (defIdx < 0) defIdx = 0;
      }
      actionTopology = "foe_single";
    } else if (isSupportIntent) {
      targetSide = side;
      defList = atkList;
      const assistIdx =
        typeof sb.assistIdx === "number"
          ? K.clamp(sb.assistIdx, 0, atkList.length - 1)
          : matchNameIdx(atkList, `${move} ${act.result || ""}`, atkIdx);
      if (assistIdx >= 0 && assistIdx !== atkIdx) {
        defIdx = assistIdx;
        actionTopology = "ally_assist";
      } else {
        defIdx = atkIdx;
        actionTopology = "self";
      }
    } else if (dmgInfo.isSelfReflect) {
      // 兼容 v8.1.0 敌自伤/弹反：显式「敌自伤」固定命中敌方，显式「我自伤」固定命中我方，泛自伤归属行动方自身
      const rawDmgStr = String(actDmgRaw ?? "");
      const expFoeSelf = /敌方?自伤|敌反伤|敌受反噬/.test(rawDmgStr);
      const expAllySelf = /(?:我方?|主角)自伤/.test(rawDmgStr);
      targetSide = expFoeSelf ? "foe" : expAllySelf ? "ally" : side;
      defList = targetSide === "foe" ? foes : allies;
      if (targetSide === side) {
        defIdx = atkIdx;
      } else {
        if (defIdx < 0) defIdx = matchNameIdx(defList, probe);
        if (defIdx < 0) {
          const liveIdx = defList.findIndex(
            (_, idx) => (targetSide === "foe" ? (simFoeHp[idx] ?? 0) : (simAllyHp[idx] ?? 0)) > 0,
          );
          defIdx = Math.max(liveIdx, 0);
        }
      }
      actionTopology = "foe_single";
    } else {
      if (defIdx < 0) defIdx = matchNameIdx(defList, probe);
      if (defIdx < 0 && roll.vsType === "AC" && roll.targetVal !== null) {
        const acHit = defList.findIndex(
          (u, idx) =>
            u.ac === roll.targetVal &&
            (targetSide === "foe" ? (simFoeHp[idx] ?? 0) : (simAllyHp[idx] ?? 0)) > 0,
        );
        if (acHit >= 0) defIdx = acHit;
      }
      if (defIdx < 0) {
        const liveIdx = defList.findIndex(
          (_, idx) => (targetSide === "foe" ? (simFoeHp[idx] ?? 0) : (simAllyHp[idx] ?? 0)) > 0,
        );
        defIdx = Math.max(liveIdx, 0);
      }
      if (sb.actionTopology === "status_control") actionTopology = "status_control";
      else if (artifact?.fieldHazard) actionTopology = "field_deploy";
      else if (
        (sem.topology === "status_control" && dmgInfo.total === 0) ||
        (/眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|封锁/.test(`${move} ${act.result || ""}`) &&
          dmgInfo.total === 0)
      ) {
        actionTopology = "status_control";
      } else if (isAoe) actionTopology = "foe_aoe";
      else actionTopology = "foe_single";
    }

    const defUnit = defList[defIdx] ?? defList[0] ?? foes[0];
    if (!defUnit) continue;
    const effectiveAc =
      roll.vsType === "AC" && roll.targetVal !== null ? roll.targetVal : defUnit.ac;
    const outcome: ParsedRollFormula["outcome"] =
      actFormula || act.result ? roll.outcome : sb.outcome || "hit";
    const isSelf = actionTopology === "self";
    const isAssist = actionTopology === "ally_assist";
    const isControl = actionTopology === "status_control";
    const controlLabel = isControl
      ? (`${move} ${act.result || ""}`.match(
          /眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|压制|封锁|驱散/,
        )?.[0] ?? "控制")
      : "";

    const dmg = typeof sb.dmgNum === "number" ? Math.max(0, sb.dmgNum) : dmgInfo.total;
    const trueDmg = Boolean(
      sb.trueDmg || sem.mech === "穿盾真伤" || /穿盾真伤|穿盾|真伤|无视护盾/.test(probe),
    );
    const hitCount = isMultiHit ? sb.hitCount || 3 : 1;
    const targetIdxs =
      actionTopology === "foe_aoe"
        ? defList
            .map((_, idx) => idx)
            .filter(
              (idx) =>
                (targetSide === "foe" ? (simFoeHp[idx] ?? 0) : (simAllyHp[idx] ?? 0)) > 0 ||
                idx === defIdx,
            )
        : [defIdx];

    const pre: CombatUnitSnapshot = {
      allyHp: [...simAllyHp],
      allySh: [...simAllySh],
      allyVh: [...simAllyVh],
      foeHp: [...simFoeHp],
      foeSh: [...simFoeSh],
      foeVh: [...simFoeVh],
    };
    const tHp = targetSide === "foe" ? simFoeHp : simAllyHp;
    const tSh = targetSide === "foe" ? simFoeSh : simAllySh;
    const tVh = targetSide === "foe" ? simFoeVh : simAllyVh;
    const preDefSwarmCnt = calcLiveSwarmCount(defUnit, tHp[defIdx] ?? 0);

    // 严格只读放映（REDLINE-1）：仅忠实记录本轮部署的场地视觉标记
    const hazardsBefore = activeHazards.map((h) => ({ ...h }));
    let spawnedHazard: CombatHazardInstance | null = null;
    if (artifact?.fieldHazard && outcome !== "fumble") {
      spawnedHazard = { ...artifact.fieldHazard, targetSide, targetIdx: defIdx, bornBeat: bIdx };
      activeHazards.push(spawnedHazard);
    }
    const hazardsAfter = activeHazards.map((h) => ({ ...h }));

    let missKind: string | null = null;
    let defenseEvent: CombatDefenseEvent = "normal";
    let shieldAbsorb = 0;
    let shieldBroken = false;
    let vehicleAbsorb = 0;
    let vehicleBroken = false;
    let hpDmg = 0;
    let killed = false;
    const killedIdxs: number[] = [];

    if (isSelf || isAssist) {
      const isShieldOp = sem.form === "护盾" || /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(probe);
      defenseEvent = isShieldOp ? "support_shield" : "support_heal";
      if (isShieldOp) tSh[defIdx] = Math.min(36, (tSh[defIdx] ?? 0) + Math.max(4, dmg));
      else tHp[defIdx] = Math.min(defUnit.maxHp, (tHp[defIdx] ?? 0) + Math.max(2, dmg));
    } else if (outcome === "miss" || outcome === "fumble") {
      if (sb.missKind) {
        missKind = sb.missKind;
        defenseEvent = sb.missKind;
      } else if (outcome === "fumble") {
        missKind = "fumble";
        defenseEvent = "fumble";
      } else if (roll.vsType === "DC") {
        missKind = "resist";
        defenseEvent = "resist";
      } else if (/格挡|招架|弹开|抵挡|偏斜|BLOCK|DEFLECT|PARRY/i.test(act.result || "")) {
        missKind = "deflect";
        defenseEvent = "deflect";
      } else if (/闪避|躲避|躲开|DODGE|EVADE/i.test(act.result || "")) {
        missKind = "dodge";
        defenseEvent = "dodge";
      } else if (effectiveAc >= 15 || (roll.margin !== null && roll.margin >= -3)) {
        missKind = "deflect";
        defenseEvent = "deflect";
      } else {
        missKind = "dodge";
        defenseEvent = "dodge";
      }
    } else if (isControl) {
      defenseEvent = "status_apply";
    } else if (sem.form === "异变" && dmg === 0) {
      defenseEvent = "warp_apply";
    } else {
      for (const ti of targetIdxs) {
        let remaining = dmg;
        if (trueDmg || isDotTick) {
          if (ti === defIdx && trueDmg) defenseEvent = "true_dmg";
        } else {
          const curSh = tSh[ti] ?? 0;
          if (curSh > 0 && remaining > 0) {
            const ab = Math.min(curSh, remaining);
            tSh[ti] = curSh - ab;
            remaining -= ab;
            if (ti === defIdx) {
              shieldAbsorb = ab;
              if (tSh[ti] === 0) shieldBroken = true;
            }
          }
          const curVh = tVh[ti] ?? 0;
          if (curVh > 0 && remaining > 0) {
            const ab = Math.min(curVh, remaining);
            tVh[ti] = curVh - ab;
            remaining -= ab;
            if (ti === defIdx) {
              vehicleAbsorb = ab;
              if (tVh[ti] === 0) vehicleBroken = true;
            }
          }
        }
        const prevHp = tHp[ti] ?? 0;
        const targetDefUnit = defList[ti];
        const minFloor =
          !sb.lethal &&
          (hasLiveStat || parsedStatuses.length > 0) &&
          targetDefUnit &&
          targetDefUnit.hp > 0
            ? 1
            : 0;
        const nextHp = sb.lethal && ti === defIdx ? 0 : Math.max(minFloor, prevHp - remaining);
        const dealt = Math.max(0, prevHp - nextHp);
        tHp[ti] = nextHp;
        if (ti === defIdx) hpDmg = dealt;
        if (prevHp > 0 && nextHp === 0) {
          killed = true;
          killedIdxs.push(ti);
        }
      }
      if (!trueDmg && !isDotTick) {
        if (shieldAbsorb > 0 && vehicleAbsorb === 0 && hpDmg === 0 && !shieldBroken)
          defenseEvent = "shield_absorb";
        else if (vehicleBroken) defenseEvent = "vehicle_break";
        else if (shieldBroken) defenseEvent = "shield_break";
        else if (vehicleAbsorb > 0 && hpDmg === 0) defenseEvent = "vehicle_absorb";
      } else if (isDotTick) {
        defenseEvent = "dot_tick";
      }
    }

    const postDefSwarmCnt = calcLiveSwarmCount(defUnit, tHp[defIdx] ?? 0);
    const swarmLoss =
      defUnit.isSwarm &&
      !isSelf &&
      !isAssist &&
      !isControl &&
      outcome !== "miss" &&
      outcome !== "fumble"
        ? Math.max(0, preDefSwarmCnt - postDefSwarmCnt)
        : 0;
    const post: CombatUnitSnapshot = {
      allyHp: [...simAllyHp],
      allySh: [...simAllySh],
      allyVh: [...simAllyVh],
      foeHp: [...simFoeHp],
      foeSh: [...simFoeSh],
      foeVh: [...simFoeVh],
    };

    const multiParts: number[] = [];
    if (isMultiHit && dmg > 0) {
      const base = Math.max(1, Math.floor(dmg / hitCount));
      let remaining = dmg;
      for (let k = 0; k < hitCount; k++) {
        const v = k === hitCount - 1 ? Math.max(1, remaining) : base;
        remaining -= v;
        multiParts.push(v);
      }
    }

    const refMaxHp = Math.max(1, defUnit.maxHp);
    const dmgRatio = K.clamp(dmg / refMaxHp, 0, 1.5);
    let intensityTier = typeof sb.intensityOverride === "number" ? sb.intensityOverride : 1;
    if (typeof sb.intensityOverride !== "number") {
      if (outcome === "miss" || outcome === "fumble") intensityTier = 0;
      else if (isDotTick || isControl || defenseEvent === "warp_apply") intensityTier = 1;
      else if (isSelf || isAssist) intensityTier = dmgRatio >= 0.3 ? 2 : 1;
      else if (killed || dmgRatio >= 0.55) intensityTier = 3;
      else if (
        outcome === "crit" ||
        dmgRatio >= 0.3 ||
        shieldBroken ||
        vehicleBroken ||
        swarmLoss >= 2
      )
        intensityTier = 2;
      else if (dmgRatio >= 0.12) intensityTier = 1;
      else intensityTier = 0;
    }

    const resolvedMech =
      sem.mech ||
      (trueDmg ? "穿盾真伤" : isDotTick ? "DOT" : isAoe ? "AOE" : isMultiHit ? "连击" : "单体");
    const orthoTags: CombatOrthoTags = {
      form: sem.form,
      elem: sem.elem,
      mech: resolvedMech,
      explicit: sem.explicitOrtho,
      rawTag: `[${sem.form}/${sem.elem}/${resolvedMech}]`,
    };

    const mpM = move.match(/(?:MP|魔力|精力)\s*[-－]\s*(\d+)|耗蓝\s*(\d+)/i);
    const mpCost = mpM ? safeInt(mpM[1] || mpM[2], 0) : 0;
    const matchedSkillKey = Object.keys(skillMap).find(
      (sk) => sk && move.includes(stripItemName(sk)),
    );
    const isActiveSkill =
      mpCost > 0 || Boolean(matchedSkillKey) || /主动技|奥义|战技|法术/.test(move);
    const beatSeedVal =
      (seed ^ Math.imul(bIdx + 1, 2654435761) ^ Math.imul(recipeSalt, 2246822519)) >>> 0;
    const artVariantProbe = artifact
      ? `${artifact.rawName || ""} ${artifact.name || ""} ${artifact.desc || ""}`
      : "";
    const varProbe = `${move} ${act.result || ""} ${unitPipeHint} ${artVariantProbe}`;
    const explicitVarId = sb.weaponVariant || sem.weaponVariant || "";
    const explicitVarMeta = explicitVarId ? findWeaponVariantOwner(WA, explicitVarId) : null;
    const varInfo: ResolvedWeaponVariant = explicitVarMeta
      ? {
          id: explicitVarMeta.id,
          label: explicitVarMeta.label,
          explicit: true,
          isCustom: Boolean(explicitVarMeta.isCustom),
          customVariant: explicitVarMeta.customVariant || null,
        }
      : resolveWeaponVariant(WA, sem.weaponKey, varProbe, worldDomain, beatSeedVal);

    const clampedTier = K.clamp(Math.round(intensityTier), 0, INTENSITY_PROFILES.length - 1);
    const intensityProfile = INTENSITY_PROFILES[clampedTier] ?? DEFAULT_INTENSITY_PROFILE;

    beats.push({
      bIdx,
      side,
      targetSide,
      atkIdx,
      defIdx,
      targetIdxs,
      killedIdxs,
      actionTopology,
      isSelf,
      isAssist,
      isControl,
      controlLabel,
      mpCost,
      isActiveSkill,
      isCompanion,
      actorName: actActorName || atkUnit.name,
      atkName: actActorName || atkUnit.name,
      defName: defUnit.name,
      move,
      roll,
      rollTotal: roll.total,
      outcome,
      missKind,
      defenseEvent,
      orthoTags,
      routeTier: sem.routeTier,
      weaponKey: explicitVarMeta ? explicitVarMeta.weaponKey : sem.weaponKey,
      weaponLabel: sem.weaponLabel,
      weaponVariant: varInfo.id,
      weaponVariantLabel: varInfo.label,
      weaponVariantExplicit: varInfo.explicit,
      customWeaponVariant: varInfo.customVariant || null,
      vfxType: sb.trajectory || sem.trajectory,
      baseTrajectory: sb.trajectory || sem.trajectory,
      baseMaterial: sb.material || sem.material,
      baseCadence: sb.cadence || sem.cadence,
      toneKey: sb.toneOverride || sb.toneKey || sem.toneKey,
      isAoe: actionTopology === "foe_aoe",
      isMultiHit,
      hitCount,
      multiParts,
      isSubEntityVolley: Boolean(artifact?.subEntities),
      isDotTick,
      artifact,
      swarmLoss,
      spawnedHazard,
      hazardsBefore,
      hazardsAfter,
      dmg,
      dmgParts: dmgInfo.parts,
      dmgRatio,
      hpDmg,
      shieldAbsorb,
      shieldBroken,
      vehicleAbsorb,
      vehicleBroken,
      fullAbsorb: defenseEvent === "shield_absorb" || defenseEvent === "vehicle_absorb",
      trueDmg,
      killed,
      zeroHpBehavior: killed ? defUnit.zeroHpBehavior : null,
      targetAc: effectiveAc,
      intensityTier: clampedTier,
      intensity: intensityProfile,
      pre,
      post,
      beatSeed: beatSeedVal,
    });
  }

  return beats;
}

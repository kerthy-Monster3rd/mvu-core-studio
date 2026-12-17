import { parseBuffPool, parseDamageBreakdown, parseRollFormula, safeInt } from "@mvu/pixel-core";
import { parseCombatUnitPipe } from "../rawTextParser.js";
import type { CombatUnit, RawFightAction } from "../types.js";
import type { NormalizerContext } from "./contextResolver.js";
import type { CombatRosterResult } from "./rosterBuilder.js";

export interface BacktrackedUnitState {
  readonly beatLen: number;
  readonly simAllyHp: number[];
  readonly simAllySh: number[];
  readonly simAllyVh: number[];
  readonly simFoeHp: number[];
  readonly simFoeSh: number[];
  readonly simFoeVh: number[];
}

export function matchNameIdx(list: readonly CombatUnit[], probe: string, excludeIdx = -1): number {
  for (let i = 0; i < list.length; i++) {
    if (i === excludeIdx) continue;
    const unit = list[i];
    const nm = unit?.name ?? "";
    if (nm && nm.length >= 2 && probe.includes(nm)) return i;
  }
  return -1;
}

export function backtrackInitialUnitState(
  ctx: NormalizerContext,
  roster: CombatRosterResult,
): BacktrackedUnitState {
  const { kernel: K, hooks, input, scene, prevStat, rawActions, rawSceneBeats } = ctx;
  const { allies, foes, parsedStatuses, hasLiveStat } = roster;

  // 遵循 5 轴原子规范移动端时长上限（<=6 Beats，Studio 可通过 scene.allowUnboundedBeats 解除）
  const rawBeatLen = Math.max(rawActions.length, rawSceneBeats.length, 1);
  const beatLen = scene.allowUnboundedBeats ? rawBeatLen : Math.min(6, rawBeatLen);

  const simAllyHp = allies.map((u) => u.hp);
  const simAllySh = allies.map((u) => u.shield);
  const simAllyVh = allies.map((u) => u.vehicle);
  const simFoeHp = foes.map((u) => u.hp);
  const simFoeSh = foes.map((u) => u.shield);
  const simFoeVh = foes.map((u) => u.vehicle);
  const allyFromPrev = allies.map(() => false);
  const foeFromPrev = foes.map(() => false);

  if (prevStat && !input.rawFightText) {
    const prevHero = K.isObj(prevStat.主角) ? prevStat.主角 : {};
    const prevBuffs = parseBuffPool(prevStat.状态Buff);
    const prevCombat = K.isObj(prevStat.战斗) ? prevStat.战斗 : {};
    const prevAlliesMap = K.isObj(prevCombat.友方) ? prevCombat.友方 : {};
    const prevFoesMap = K.isObj(prevCombat.敌方) ? prevCombat.敌方 : {};
    allies.forEach((u, idx) => {
      if (u.isHero && typeof prevHero.生命值 === "number") {
        simAllyHp[idx] = K.clamp(safeInt(prevHero.生命值, u.hp), 0, u.maxHp);
        simAllySh[idx] = prevBuffs.shieldPoints;
        simAllyVh[idx] = prevBuffs.vehiclePoints;
        allyFromPrev[idx] = true;
      } else if (prevAlliesMap[u.name] !== undefined) {
        const pu = parseCombatUnitPipe(K, hooks, u.name, prevAlliesMap[u.name], "ally", {
          fallbackHp: u.hp,
          fallbackMaxHp: u.maxHp,
        });
        simAllyHp[idx] = pu.hp;
        simAllySh[idx] = pu.shield;
        simAllyVh[idx] = pu.vehicle;
        allyFromPrev[idx] = true;
      }
    });
    foes.forEach((u, idx) => {
      if (prevFoesMap[u.name] !== undefined) {
        const pu = parseCombatUnitPipe(K, hooks, u.name, prevFoesMap[u.name], "foe", {
          fallbackHp: u.hp,
          fallbackMaxHp: u.maxHp,
        });
        simFoeHp[idx] = pu.hp;
        simFoeSh[idx] = pu.shield;
        simFoeVh[idx] = pu.vehicle;
        foeFromPrev[idx] = true;
      }
    });
  }

  const shouldBacktrack = Boolean(input.rawFightText || hasLiveStat || parsedStatuses.length > 0);
  if (shouldBacktrack && rawActions.length > 0) {
    // 逆序回溯：精确还原含 DOT 持续结算、单回合先伤后疗/先疗后伤的初始 HP 快照
    for (let i = beatLen - 1; i >= 0; i--) {
      const act: Partial<RawFightAction> = rawActions[i] ?? {};
      const roll = parseRollFormula(act.roll || act.formula, act.result);
      const dmgInfo = parseDamageBreakdown(act.dmg ?? act.dmgRaw);
      if (dmgInfo.total <= 0) continue;
      let btMove = String(act.move || "").trim();
      let btActor = String(act.actorName || "").trim();
      if (!btActor && /[·•]/.test(btMove)) {
        const sp = btMove.split(/[·•]/);
        const btPrefix = (sp[0] ?? "").trim();
        const btPool = act.side === "foe" ? foes : allies;
        const btHitsRoster = matchNameIdx(btPool, btPrefix) >= 0;
        if (btHitsRoster || act.isCompanion || (act.side === "foe" && foes.length > 1)) {
          btActor = btPrefix;
          btMove = sp.slice(1).join("·").trim() || btMove;
        }
      }
      const btProbe = `${btActor} ${btMove} ${act.result || ""}`;
      const isDotBt = Boolean(
        act.isDotTick ||
          /持续结算|DOT结算|灼烧结算|中毒结算|流血结算|\[[^\]]*DOT[^\]]*\]/i.test(btProbe),
      );
      const isShieldBt = /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(btProbe);
      const isHealBt =
        !isDotBt && !isShieldBt && (dmgInfo.isPlusSign || /治疗|包扎|急救|圣愈|恢复/.test(btProbe));
      const isAoe =
        !isDotBt &&
        !isHealBt &&
        /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(btProbe);

      if (isDotBt) {
        const dotProbe = btActor || btProbe;
        const hitAllyDot = matchNameIdx(allies, dotProbe);
        const hitFoeDot = matchNameIdx(foes, dotProbe);
        if (hitAllyDot >= 0 && hitFoeDot < 0) {
          const targetAlly = allies[hitAllyDot];
          if (!allyFromPrev[hitAllyDot] && targetAlly) {
            simAllyHp[hitAllyDot] = Math.min(
              targetAlly.maxHp,
              (simAllyHp[hitAllyDot] ?? 0) + dmgInfo.total,
            );
          }
        } else if (hitFoeDot >= 0 && hitAllyDot < 0) {
          const targetFoe = foes[hitFoeDot];
          if (!foeFromPrev[hitFoeDot] && targetFoe) {
            simFoeHp[hitFoeDot] = Math.min(
              targetFoe.maxHp,
              (simFoeHp[hitFoeDot] ?? 0) + dmgInfo.total,
            );
          }
        } else if (act.side === "foe") {
          const ally0 = allies[0];
          if (!allyFromPrev[0] && ally0) {
            simAllyHp[0] = Math.min(ally0.maxHp, (simAllyHp[0] ?? 0) + dmgInfo.total);
          }
        } else {
          const foe0 = foes[0];
          if (!foeFromPrev[0] && foe0) {
            simFoeHp[0] = Math.min(foe0.maxHp, (simFoeHp[0] ?? 0) + dmgInfo.total);
          }
        }
      } else if (isHealBt) {
        const isFoeSide = act.side === "foe";
        const list = isFoeSide ? foes : allies;
        const fromPrev = isFoeSide ? foeFromPrev : allyFromPrev;
        const hpArr = isFoeSide ? simFoeHp : simAllyHp;
        const atkI = Math.max(0, matchNameIdx(list, btActor || btProbe));
        const assistI = matchNameIdx(list, `${btMove} ${act.result || ""}`, atkI);
        const di = assistI >= 0 ? assistI : atkI;
        const curHp = hpArr[di] ?? 0;
        if (!fromPrev[di] && curHp > 0) hpArr[di] = Math.max(1, curHp - dmgInfo.total);
      } else if (roll.outcome !== "miss" && roll.outcome !== "fumble" && !dmgInfo.isPlusSign) {
        const btDmgStr = String(act.dmg ?? act.dmgRaw ?? "");
        const btExpFoeSelf = /敌方?自伤|敌反伤|敌受反噬/.test(btDmgStr);
        const btExpAllySelf = /(?:我方?|主角)自伤/.test(btDmgStr);
        const hitFoe = btExpFoeSelf
          ? true
          : btExpAllySelf
            ? false
            : (act.side === "ally" && !dmgInfo.isSelfReflect) ||
              (act.side === "foe" && dmgInfo.isSelfReflect);
        if (hitFoe) {
          if (isAoe) {
            foes.forEach((f, idx) => {
              if (!foeFromPrev[idx])
                simFoeHp[idx] = Math.min(f.maxHp, (simFoeHp[idx] ?? 0) + dmgInfo.total);
            });
          } else {
            const di = Math.max(0, matchNameIdx(foes, btProbe));
            const f = foes[di];
            if (!foeFromPrev[di] && f)
              simFoeHp[di] = Math.min(f.maxHp, (simFoeHp[di] ?? 0) + dmgInfo.total);
          }
        } else {
          if (isAoe) {
            allies.forEach((a, idx) => {
              if (!allyFromPrev[idx])
                simAllyHp[idx] = Math.min(a.maxHp, (simAllyHp[idx] ?? 0) + dmgInfo.total);
            });
          } else {
            const di = Math.max(0, matchNameIdx(allies, btProbe));
            const a = allies[di];
            if (!allyFromPrev[di] && a)
              simAllyHp[di] = Math.min(a.maxHp, (simAllyHp[di] ?? 0) + dmgInfo.total);
          }
        }
      }
    }
  }

  return {
    beatLen,
    simAllyHp,
    simAllySh,
    simAllyVh,
    simFoeHp,
    simFoeSh,
    simFoeVh,
  };
}

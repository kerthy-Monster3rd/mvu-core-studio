/**
 * CombatRendererModule — Layer 4: Depth-sorted unit tokens, poses, overlays, and front hazards.
 */
import type { Hd2dPalette, SafeBox, ToneRamp } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../../types.js";
import type { CombatTokenPainter } from "../tokenPainter.js";
import type {
  BankOverlayItem,
  CombatFieldHazard,
  CombatFxState,
  CombatNormalizedBeat,
  CombatNormalizedData,
  CombatStageHooks,
  CombatVisualUnit,
  UnitPose,
  UnitPosition,
} from "../types.js";

export interface StageDrawQueueItem {
  readonly u: CombatVisualUnit;
  readonly idx: number;
  readonly pos: UnitPosition;
  readonly hp: number;
  readonly sh: number;
  readonly vh: number;
  readonly killedHere: boolean;
  readonly pose: UnitPose;
}

export interface UnitStageLayerDeps {
  readonly kernel: StageCanvasKernel;
  readonly stageHooks: CombatStageHooks | null;
  readonly drawHeavyCarvedToken: CombatTokenPainter["drawHeavyCarvedToken"];
  readonly drawFieldHazards: CombatTokenPainter["drawFieldHazards"];
  readonly getUnitHalfWidth: (unit: CombatVisualUnit | undefined, narrow: boolean) => number;
}

export interface UnitStageLayerParams {
  readonly vCtx: CanvasRenderingContext2D;
  readonly vw: number;
  readonly vh: number;
  readonly horizonY: number;
  readonly tSec: number;
  readonly beatT: number;
  readonly inActive: boolean;
  readonly hitCut: number;
  readonly isNoHit: boolean;
  readonly isFumble: boolean;
  readonly isCrit: boolean;
  readonly moveScale: number;
  readonly isCompactStage: boolean;
  readonly safeBox: SafeBox;
  readonly data: CombatNormalizedData;
  readonly beat: CombatNormalizedBeat;
  readonly activeHazards: readonly CombatFieldHazard[];
  readonly allyPos: readonly UnitPosition[];
  readonly foePos: readonly UnitPosition[];
  readonly fallbackPos: UnitPosition;
  readonly pal: Hd2dPalette;
  readonly tone: ToneRamp;
  readonly bankOverlays: BankOverlayItem[];
  readonly fxState?: CombatFxState | null;
}

export function renderUnitStageLayer(
  deps: UnitStageLayerDeps,
  params: UnitStageLayerParams,
): readonly StageDrawQueueItem[] {
  const { kernel: K, stageHooks, drawHeavyCarvedToken, drawFieldHazards, getUnitHalfWidth } = deps;
  const {
    vCtx,
    vw,
    vh,
    horizonY,
    tSec,
    beatT,
    inActive,
    hitCut,
    isNoHit,
    isFumble,
    isCrit,
    moveScale,
    isCompactStage,
    safeBox,
    data,
    beat,
    activeHazards,
    allyPos,
    foePos,
    fallbackPos,
    pal,
    tone,
    bankOverlays,
    fxState,
  } = params;

  const ros5 = data.roster;
  const postImpact = !inActive || beatT >= hitCut;
  const snap = postImpact ? beat.post : beat.pre;
  const rec = beat.recipe;
  const cad = rec.cadence;
  const I = beat.intensity;

  const getPose = (side: "ally" | "foe", idx: number, unit: CombatVisualUnit): UnitPose => {
    const isLow = Boolean(unit.baselineLow);
    const p: UnitPose = {
      dx: 0,
      liftY: isLow ? 1 : 0,
      hitFlash: false,
      flashHex: null,
      isActive: false,
      afterDx: null,
      breath: Math.floor(tSec * (isLow ? 4.2 : 2.2) + idx) % 2 === 0 ? 0 : 1,
      glintPulse: Math.floor(tSec * 3.4 + (unit.seed & 7)) % 5 === 0,
      healSweepP: -1,
    };
    if (!inActive) return p;
    const atkPreHp = side === "ally" ? (beat.pre.allyHp[idx] ?? 0) : (beat.pre.foeHp[idx] ?? 0);
    const isAtk = !beat.isDotTick && beat.side === side && beat.atkIdx === idx && atkPreHp > 0;
    const isDef = !beat.isSelf && beat.targetSide === side && beat.targetIdxs.includes(idx);
    const uDir = side === "ally" ? 1 : -1;
    if (isAtk) {
      p.isActive = true;
      p.breath = 0;
      if (beat.isSelf && beat.defenseEvent === "support_heal") {
        p.healSweepP = K.clamp((beatT - 0.16) / 0.6, 0, 1);
        return p;
      }
      const isMelee = [
        "close_slash",
        "cross_slash",
        "linear_thrust",
        "rapier_thrust",
        "point_burst",
        "hammer_smash",
        "shadow_rend",
      ].includes(rec.trajectory);
      const isHighDrop = rec.modifier === "high_drop";
      const isLowSweep = rec.modifier === "low_sweep";
      const rawLunge =
        beat.isSelf || beat.isAssist
          ? 3
          : (isMelee ? (unit.isSwarm ? 9 : 14) : 4) + (isLowSweep ? 4 : 0);
      const lunge = Math.max(2, Math.round(rawLunge * moveScale));
      const backStep = Math.max(1, Math.round(4 * moveScale));
      if (beatT < cad.windEnd) {
        const k = K.easeInQuad(beatT / Math.max(0.05, cad.windEnd));
        p.dx = -Math.round(k * backStep) * uDir;
        if (isHighDrop) p.liftY = -Math.round(k * 9 * moveScale);
        else if (isLowSweep) p.liftY = Math.round(k * 2);
      } else if (beatT < hitCut + 0.24) {
        const k = K.easeOutExpo(K.clamp((beatT - cad.windEnd) / 0.16, 0, 1));
        p.dx = Math.round(K.lerp(-backStep, lunge, k)) * uDir;
        p.liftY = isHighDrop
          ? -Math.round(K.lerp(11 * moveScale, 0, k))
          : isLowSweep
            ? 2
            : -Math.round(Math.sin(k * Math.PI * 0.65) * 4 * moveScale);
        p.afterDx = Math.round(p.dx * 0.45);
      } else if (beatT < 0.88) {
        const k = K.easeOutCubic(K.clamp((beatT - (hitCut + 0.24)) / 0.2, 0, 1));
        p.dx = Math.round(K.lerp(lunge, 0, k)) * uDir;
      }
    }
    if (isDef && beat.isAssist && beatT >= hitCut) {
      p.healSweepP = K.clamp((beatT - hitCut) / 0.45, 0, 1);
      return p;
    }
    if (isDef && !beat.isAssist && beatT >= hitCut && beatT <= 0.9) {
      const hp = K.clamp((beatT - hitCut) / 0.44, 0, 1);
      if (isNoHit) {
        if (isFumble) p.dx = 0;
        else if (beat.missKind === "deflect") p.dx = hp < 0.35 ? uDir : 0;
        else {
          const sl = Math.round(Math.max(4, 10 * moveScale) * Math.sin(hp * Math.PI));
          p.dx = -sl * uDir;
          p.liftY = -2;
          p.afterDx = Math.round(-sl * 0.4 * uDir);
        }
      } else if (beat.fullAbsorb || beat.isControl) {
        p.dx = -Math.round(Math.max(2, 3 * moveScale) * Math.sin(hp * Math.PI)) * uDir;
      } else {
        const wKnock =
          beat.artifact?.weaponWeight === "heavy"
            ? 2
            : beat.artifact?.weaponWeight === "light"
              ? -1
              : 0;
        const knock = Math.max(
          1,
          Math.round(
            (I.knock + wKnock) *
              moveScale *
              K.easeOutCubic(Math.min(1, hp * 1.6)) *
              (1 - Math.max(0, (hp - 0.58) / 0.42)),
          ),
        );
        p.dx = -knock * uDir;
        p.liftY = I.lift > 0 && hp < 0.34 ? -Math.max(1, Math.round(I.lift * moveScale)) : 0;
        const flashAge = beatT - hitCut;
        const isBigFlash = Boolean(
          beat.killed || isCrit || beat.shieldBroken || beat.vehicleBroken,
        );
        const flashDur = isBigFlash
          ? 0.11
          : I.tier >= 2 || beat.trueDmg
            ? 0.08
            : I.tier >= 1
              ? 0.06
              : 0.04;
        if (flashAge >= 0 && flashAge <= flashDur) {
          p.hitFlash = true;
          if (isBigFlash && flashAge > 0.045) {
            p.flashHex = beat.shieldBroken
              ? pal.CYAN.hi
              : beat.trueDmg
                ? pal.VIOLET.hi
                : pal.GOLD.hi;
          } else {
            p.flashHex = pal.K3;
          }
        }
      }
    }
    return p;
  };

  const clampUnitX = (rawX: number, halfW: number): number => {
    return Math.round(K.clampToSafeBox(rawX, safeBox.y1, halfW, 0, safeBox).x);
  };

  // === Layer 4 · 立牌与角色主体层（按 y 纵深排序） ===
  const drawQueue: StageDrawQueueItem[] = [];
  ros5.allies.forEach((u, i) => {
    const pos = allyPos[i] ?? fallbackPos;
    drawQueue.push({
      u,
      idx: i,
      pos,
      hp: snap.allyHp[i] ?? 0,
      sh: snap.allySh[i] ?? 0,
      vh: snap.allyVh[i] ?? 0,
      killedHere: beat.targetSide === "ally" && beat.killedIdxs.includes(i),
      pose: getPose("ally", i, u),
    });
  });
  ros5.foes.forEach((u, i) => {
    const pos = foePos[i] ?? fallbackPos;
    drawQueue.push({
      u,
      idx: i,
      pos,
      hp: snap.foeHp[i] ?? 0,
      sh: snap.foeSh[i] ?? 0,
      vh: snap.foeVh[i] ?? 0,
      killedHere: beat.targetSide === "foe" && beat.killedIdxs.includes(i),
      pose: getPose("foe", i, u),
    });
  });
  drawQueue.sort((a, b) => a.pos.y - b.pos.y);

  stageHooks?.drawStageBackdrop?.(vCtx, { vw, vh, horizonY, tSec, pal, K, data });

  for (const item of drawQueue) {
    let ditherLv = 16;
    let isDowned = false;
    if (item.hp <= 0) {
      if (item.u.zeroHpBehavior === "downed") {
        ditherLv = 9;
        isDowned = true;
      } else if (inActive && item.killedHere && beatT >= hitCut) {
        ditherLv = Math.round((1 - K.clamp((beatT - hitCut) / 0.36, 0, 1)) * 14);
      } else {
        ditherLv = 0;
      }
    }
    const uHalfW = item.pos.halfW || getUnitHalfWidth(item.u, isCompactStage);
    const drawX = clampUnitX(item.pos.x + item.pose.dx, uHalfW);
    const isDefSwarm =
      item.u.isSwarm &&
      !beat.isSelf &&
      !beat.isAssist &&
      beat.targetSide === item.u.side &&
      beat.defIdx === item.idx;
    const casualtyAnimP =
      inActive && isDefSwarm && beat.swarmLoss > 0 && beatT >= hitCut
        ? K.clamp((beatT - hitCut) / 0.38, 0, 1)
        : 0;
    if (item.pose.afterDx !== null && ditherLv >= 16) {
      const afterX = clampUnitX(item.pos.x + item.pose.afterDx, uHalfW);
      drawHeavyCarvedToken(vCtx, item.u, afterX, item.pos.y, item.hp, item.sh, item.vh, pal, {
        ditherLv: 6,
        liftY: item.pose.liftY,
        tSec,
        compact: isCompactStage,
        unitIdx: item.idx,
      });
    }
    const atkKick =
      item.pose.isActive && inActive && beatT >= cad.windEnd && beatT <= hitCut + 0.28
        ? Math.sin(
            K.clamp((beatT - cad.windEnd) / Math.max(0.1, hitCut + 0.28 - cad.windEnd), 0, 1) *
              Math.PI,
          )
        : 0;
    drawHeavyCarvedToken(vCtx, item.u, drawX, item.pos.y, item.hp, item.sh, item.vh, pal, {
      bankOverlays,
      strikeKick: atkKick,
      compact: isCompactStage,
      unitIdx: item.idx,
      scopeId: fxState?.scopeId,
      ditherLv,
      isDowned,
      tSec,
      hitFlash: item.pose.hitFlash,
      flashHex: item.pose.flashHex,
      isActive: item.pose.isActive,
      liftY: item.pose.liftY,
      breath: item.pose.breath,
      glintPulse: item.pose.glintPulse,
      healSweepP: item.pose.healSweepP,
      healTone: tone,
      casualtyAnimP,
      casualtyCount: beat.swarmLoss,
    });
    if (item.pose.isActive && ditherLv >= 16 && !isDowned) {
      const bob = Math.floor(tSec * 7) % 2;
      const ax = drawX;
      const ay = Math.max(
        6,
        Math.round(item.pos.y - (isCompactStage ? 44 : 49) + item.pose.liftY + bob),
      );
      const aCol = item.u.side === "foe" ? pal.RED : tone;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(ax - 3, ay - 1, 7, 3);
      vCtx.fillRect(ax - 2, ay + 2, 5, 2);
      vCtx.fillRect(ax - 1, ay + 4, 3, 1);
      vCtx.fillStyle = aCol.hi;
      vCtx.fillRect(ax - 2, ay, 5, 1);
      vCtx.fillRect(ax - 1, ay + 1, 3, 1);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(ax, ay + 2, 1, 1);
      K.fillBayer(vCtx, Math.max(2, ax - 14), Math.round(item.pos.y) - 1, 28, 2, 10, aCol.mid);
    }
    if (ditherLv >= 16) {
      stageHooks?.drawUnitOverlay?.(vCtx, {
        unit: item.u,
        cx: drawX,
        groundY: item.pos.y + item.pose.liftY,
        hp: item.hp,
        isActive: item.pose.isActive,
        tSec,
        pal,
        K,
      });
    }
  }

  drawFieldHazards(vCtx, activeHazards, allyPos, foePos, tSec, pal, "front");

  return drawQueue;
}

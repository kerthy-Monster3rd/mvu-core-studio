/**
 * CombatRendererModule — Artifact cut-in, upper popout skill slot, unit layout computation, and 7-layer frame orchestrator.
 */
import type { Hd2dPalette, StageMetrics, ToneRamp, WorldAdapterRegistry } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../types.js";
import type { CombatTokenPainter } from "./tokenPainter.js";
import type {
  BankOverlayItem,
  CombatAtmoFocus,
  CombatFxCoord,
  CombatFxState,
  CombatImpactVignetteConfig,
  CombatNormalizedBeat,
  CombatNormalizedData,
  CombatRenderFrameResult,
  CombatRenderRect,
  CombatSpriteDrawAnimState,
  CombatStageHooks,
  CombatVfxExtLike,
  CombatVfxOverlayItem,
  CombatVisualUnit,
  UnitPose,
  UnitPosition,
} from "./types.js";
import type { CombatVfxPipeline } from "./vfxPipeline.js";

export interface CombatHudAndLayoutDeps {
  readonly kernel: StageCanvasKernel;
  readonly vfxExt: CombatVfxExtLike;
  readonly worldAdapters: WorldAdapterRegistry;
  readonly stageHooks: CombatStageHooks | null;
  readonly tokenPainter: CombatTokenPainter;
  readonly vfxPipeline: CombatVfxPipeline;
}

export function createCombatHudAndLayout(deps: CombatHudAndLayoutDeps) {
  const { kernel: K, vfxExt: V, worldAdapters: WA, stageHooks } = deps;
  const {
    drawCqRigAssetOnMain,
    drawCustomWeaponOverlay,
    drawCustomVfxOverlay,
    drawHeavyCarvedToken,
    drawGroundScars,
    drawFieldHazards,
  } = deps.tokenPainter;
  const {
    evalConvergeMotes,
    resolveElemRamp,
    renderWindup,
    renderTrajectoryWithMaterial,
    renderImpact,
    renderAftermath,
    drawDefenseOverlayVfx,
  } = deps.vfxPipeline;

  function drawArtifactCutIn(
    ctx: CanvasRenderingContext2D,
    beat: CombatNormalizedBeat,
    beatT: number,
    atkScreenX: number,
    atkScreenY: number,
    w: number,
    pal: Hd2dPalette,
    minTopY = 18,
    h = 112,
  ): void {
    const art = beat.artifact;
    if (!art || beatT < 0.03 || beatT > 0.58) return;
    const inP = beatT < 0.13 ? K.easeOutCubic((beatT - 0.03) / 0.1) : 1;
    const outP = beatT > 0.48 ? 1 - (beatT - 0.48) / 0.1 : 1;
    const alpha = K.clamp(inP * outP, 0, 1);
    if (alpha <= 0.05) return;
    const qTones = [pal.K2, pal.GREEN.mid, pal.CYAN.mid, pal.VIOLET.mid, pal.GOLD.mid];
    const qHi = [pal.K3, pal.GREEN.hi, pal.CYAN.hi, pal.VIOLET.hi, pal.GOLD.hi];
    const borderCol = qTones[art.qualityTier] ?? pal.K2;
    const hiCol = qHi[art.qualityTier] ?? pal.K3;
    const iconTone = K.getTone(pal, beat.toneKey);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '900 8.5px "JetBrains Mono","PingFang SC",monospace';
    const shortName = art.name.length > 9 ? `${art.name.slice(0, 9)}…` : art.name;
    const label = `${shortName}${art.charges ? ` [${art.charges}]` : ""}`;
    const tw = Math.ceil(ctx.measureText(label).width);
    const subLine = art.fieldHazard
      ? `${art.modeLabel}·${art.fieldHazard.label}`
      : beat.weaponLabel || art.modeLabel;
    const boxW = Math.min(
      Math.max(88, w - 12),
      26 + Math.max(tw, Math.ceil(ctx.measureText(subLine).width)) + 10,
    );
    const boxH = 22;
    const bx = K.clamp(Math.round(atkScreenX - boxW / 2), 6, Math.max(6, w - boxW - 6));
    const maxTopY = Math.max(minTopY, h - boxH - 4);
    const by = K.clamp(Math.round(atkScreenY - 102 - (1 - inP) * 6), minTopY, maxTopY);
    const textMaxW = Math.max(32, boxW - 28);
    ctx.fillStyle = pal.K0;
    ctx.fillRect(bx, by, boxW, boxH);
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx + 0.5, by + 0.5, boxW - 1, boxH - 1);
    ctx.fillStyle = pal.K1;
    ctx.fillRect(bx + 2, by + 2, 18, 18);
    ctx.imageSmoothingEnabled = false;
    if (
      !(art.customIconRig && drawCqRigAssetOnMain(ctx, art.customIconRig, bx + 11, by + 11, 16, 16))
    ) {
      K.drawMatrix16(ctx, art.iconKey, bx + 3, by + 3, pal, iconTone, 1);
    }
    ctx.fillStyle = hiCol;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(label, bx + 24, by + 7.5, textMaxW);
    ctx.font = '800 7.5px "JetBrains Mono","PingFang SC",monospace';
    ctx.fillStyle = pal.K2;
    ctx.fillText(subLine, bx + 24, by + 16, textMaxW);
    ctx.restore();
  }

  function drawUpperPopoutSkillSlot(
    ctx: CanvasRenderingContext2D,
    w: number,
    beat: CombatNormalizedBeat,
    beatIdx: number,
    totalBeats: number,
    beatT: number,
    inActive: boolean,
    pal: Hd2dPalette,
    tone: ToneRamp,
    actorShort: string,
    moveShort: string,
    pillTxt: string,
  ): void {
    if (!inActive || beatT >= 0.78) return;
    const isFoeTurn = beat.side === "foe" && !beat.isDotTick;
    const inP = beatT < 0.14 ? K.easeOutCubic(K.clamp(beatT / 0.14, 0, 1)) : 1;
    const outP = beatT > 0.64 ? 1 - K.easeInQuad(K.clamp((beatT - 0.64) / 0.14, 0, 1)) : 1;
    const openAmt = Math.min(inP, outP);
    if (openAmt <= 0.03) return;
    ctx.save();
    const isCompactW = w < 340;
    const arrow = beat.isDotTick ? "*" : beat.isAssist ? "+" : isFoeTurn ? "<" : ">";
    const actorTxt = isCompactW ? actorShort.slice(0, 4) : actorShort;
    const moveCap = Math.max(66, Math.min(138, Math.round(w * (isCompactW ? 0.36 : 0.42))));
    ctx.font = `${isCompactW ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`;
    const actorW = actorTxt ? Math.ceil(ctx.measureText(actorTxt).width) + 7 : 0;
    ctx.font = `${isCompactW ? "900 8.5px" : "900 9.5px"} "JetBrains Mono","PingFang SC",monospace`;
    const moveW = Math.min(moveCap, Math.ceil(ctx.measureText(moveShort).width));
    ctx.font = '900 7.5px "JetBrains Mono",monospace';
    const pillW = pillTxt ? Math.ceil(ctx.measureText(pillTxt).width) + 11 : 0;
    const showPips = !isCompactW && totalBeats > 1 && totalBeats <= 8;
    const pipsW = showPips ? totalBeats * 5 + 6 : 0;
    const contentW = 12 + actorW + moveW + pillW + pipsW;
    const fullW = K.clamp(contentW + 14, Math.min(110, w - 12), Math.max(110, w - 12));
    const barH = isCompactW ? 18 : 20;
    const curW = Math.max(22, Math.round(K.lerp(22, fullW, openAmt)));
    const cx = Math.round(w * 0.5);
    const bx = cx - Math.round(curW / 2);
    const barY = Math.round(K.lerp(3, isCompactW ? 17 : 18, openAmt));
    const accent = isFoeTurn ? pal.RED : beat.isAssist ? pal.GREEN : tone;
    ctx.globalAlpha = K.clamp(openAmt * 1.4, 0, 1);
    ctx.fillStyle = "rgba(0,0,0,0.62)";
    ctx.fillRect(bx + 2, barY + 2, curW, barH);
    ctx.fillStyle = pal.K0;
    ctx.fillRect(bx - 1, barY - 1, curW + 2, barH + 2);
    ctx.fillStyle = pal.K1;
    ctx.fillRect(bx + 1, barY + 1, curW - 2, barH - 2);
    ctx.fillStyle = pal.K0;
    ctx.fillRect(bx + 2, barY + 2, curW - 4, barH - 4);
    ctx.fillStyle = accent.mid;
    ctx.fillRect(bx, barY, curW, 1);
    ctx.fillRect(bx, barY + barH - 1, curW, 1);
    ctx.fillRect(bx, barY + 1, 3, barH - 2);
    ctx.fillRect(bx + curW - 3, barY + 1, 3, barH - 2);
    const progW = Math.max(2, Math.round(Math.max(0, curW - 8) * K.clamp(beatT / 0.78, 0, 1)));
    ctx.fillStyle = pal.K1;
    ctx.fillRect(bx + 4, barY + barH - 3, Math.max(0, curW - 8), 1);
    ctx.fillStyle = accent.mid;
    ctx.fillRect(bx + 4, barY + barH - 3, progW, 1);
    if (curW > 42) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(bx + 4, barY + 1, curW - 8, barH - 4);
      ctx.clip();
      const textY = barY + Math.round((barH - 2) * 0.5);
      let cursorX = bx + Math.max(6, Math.round((curW - contentW) * 0.5));
      ctx.font = '900 8.5px "JetBrains Mono","PingFang SC",monospace';
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = accent.hi;
      ctx.fillText(arrow, cursorX, textY);
      cursorX += 10;
      if (actorTxt) {
        ctx.font = `${isCompactW ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`;
        ctx.fillStyle = pal.K2;
        ctx.fillText(actorTxt, cursorX, textY);
        cursorX += Math.ceil(ctx.measureText(actorTxt).width) + 6;
      }
      ctx.font = `${isCompactW ? "900 8.5px" : "900 9.5px"} "JetBrains Mono","PingFang SC",monospace`;
      ctx.fillStyle = pal.K3;
      ctx.fillText(moveShort, cursorX, textY, moveCap);
      cursorX += moveW + 5;
      if (pillTxt) {
        ctx.font = '900 7.5px "JetBrains Mono",monospace';
        const pw = Math.ceil(ctx.measureText(pillTxt).width) + 7;
        ctx.fillStyle = pal.K1;
        ctx.fillRect(cursorX, barY + Math.round((barH - 10) * 0.5), pw, 10);
        ctx.strokeStyle = accent.mid;
        ctx.lineWidth = 1;
        ctx.strokeRect(cursorX + 0.5, barY + Math.round((barH - 10) * 0.5) + 0.5, pw - 1, 9);
        ctx.fillStyle = accent.hi;
        ctx.fillText(pillTxt, cursorX + 3.5, textY);
        cursorX += pw + 5;
      }
      if (showPips) {
        for (let bi = 0; bi < totalBeats; bi++) {
          ctx.fillStyle = bi === beatIdx ? accent.hi : bi < beatIdx ? pal.K2 : pal.K1;
          ctx.fillRect(cursorX + bi * 5, barY + 7.5, 3, 3);
        }
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function getUnitHalfWidth(unit: CombatVisualUnit | undefined, narrow: boolean): number {
    const isColossal = !unit?.isSwarm && unit?.sizeClass === "colossal";
    const isCompact = !unit?.isSwarm && unit?.sizeClass === "compact";
    const tw = narrow
      ? isColossal
        ? 30
        : isCompact
          ? 24
          : 26
      : isColossal
        ? 36
        : isCompact
          ? 26
          : 30;
    const sideThick = narrow ? 2 : isColossal ? 4 : 3;
    const swarmExtra = unit?.isSwarm ? (narrow ? 6 : 10) : 0;
    return Math.ceil(tw * 0.5) + sideThick + swarmExtra;
  }

  function computePositions(
    vw: number,
    vh: number,
    allies: readonly CombatVisualUnit[],
    foes: readonly CombatVisualUnit[],
    metrics: StageMetrics,
  ): {
    readonly horizonY: number;
    readonly allyPos: UnitPosition[];
    readonly foePos: UnitPosition[];
  } {
    const narrow = Boolean(metrics.isCompact) || vw < 170;
    const safeBox = metrics.safeBox;
    const horizonY = Math.round(vh * 0.44);
    const frontY = Math.min(vh - (narrow ? 6 : 8), safeBox.y1);
    const backHighY = Math.max(horizonY + 6, frontY - (narrow ? 6 : 7));
    const backMidY = Math.round((frontY + backHighY) * 0.5);
    const mapSide = (list: readonly CombatVisualUnit[], isFoe: boolean): UnitPosition[] => {
      const count = list.length;
      const outerMargin = Math.max(15, ...list.map((u) => getUnitHalfWidth(u, narrow)));
      const outerEdge = isFoe
        ? Math.max(Math.round(vw * 0.58), safeBox.x1 - outerMargin)
        : Math.min(Math.round(vw * 0.42), safeBox.x0 + outerMargin);
      const innerEdge = isFoe
        ? Math.round(vw * (narrow ? 0.62 : 0.65))
        : Math.round(vw * (narrow ? 0.38 : 0.35));
      return list.map((u, i) => {
        const halfW = getUnitHalfWidth(u, narrow);
        let x: number;
        let y = frontY;
        if (count <= 1) {
          const rx = narrow ? 0.27 : 0.28;
          x = isFoe ? Math.round(vw * (1 - rx)) : Math.round(vw * rx);
        } else if (count === 2) {
          x = i === 0 ? innerEdge : outerEdge;
          y = i === 0 ? frontY : backHighY;
        } else {
          const t = i / Math.max(1, count - 1);
          x = Math.round(K.lerp(innerEdge, outerEdge, t));
          y = i === 0 ? frontY : i === 1 ? backHighY : backMidY;
        }
        const lo = Math.min(safeBox.x0 + halfW, Math.round(vw * 0.44));
        const hi = Math.max(safeBox.x1 - halfW, Math.round(vw * 0.56));
        return {
          x: K.clamp(x, isFoe ? Math.round(vw * 0.54) : lo, isFoe ? hi : Math.round(vw * 0.46)),
          y,
          halfW,
        };
      });
    };
    return { horizonY, allyPos: mapSide(allies, false), foePos: mapSide(foes, true) };
  }

  function renderFrame(
    ctx: CanvasRenderingContext2D,
    vCanvas: HTMLCanvasElement,
    rect: CombatRenderRect,
    simMs: number,
    _durMs: number,
    data: CombatNormalizedData,
    fxState?: CombatFxState | null,
  ): CombatRenderFrameResult | null {
    const pal = WA.getEffectivePalette(fxState?.pal ?? K.getPal());
    const vw = vCanvas.width;
    const vh = vCanvas.height;
    const vCtx = vCanvas.getContext("2d", { alpha: false });
    if (!vCtx) return null;
    vCtx.imageSmoothingEnabled = false;

    const metrics = fxState?.metrics ?? K.computeStageMetrics(rect.w, rect.h, vw, vh);
    const safeBox = metrics.safeBox;
    const isCompactStage = metrics.isCompact || vw < 170;
    const moveScale = metrics.scale;

    const ctx5 = data.context;
    const ros5 = data.roster;
    const tl5 = data.timeline;
    const ctl5 = data.control;
    const bankOverlays: BankOverlayItem[] = [];
    const vfxOverlays: CombatVfxOverlayItem[] = [];
    const tSec = simMs * 0.001;
    const totalBeats = tl5.events.length;
    if (totalBeats === 0) return null;

    const rawIdx = Math.floor(simMs / tl5.beatMs);
    const inActive = rawIdx < totalBeats;
    const beatIdx = Math.min(totalBeats - 1, Math.max(0, rawIdx));
    const beat = tl5.events[beatIdx];
    if (!beat) return null;

    const beatT = inActive ? K.clamp((simMs - rawIdx * tl5.beatMs) / tl5.beatMs, 0, 1) : 1;
    const tone = K.getTone(pal, beat.toneKey);
    const rec = beat.recipe;
    const cad = rec.cadence;
    const hitCut = cad.hitCut;
    const postImpact = !inActive || beatT >= hitCut;
    const snap = postImpact ? beat.post : beat.pre;
    const activeHazards = postImpact ? beat.hazardsAfter : beat.hazardsBefore;
    const I = beat.intensity;

    const { horizonY, allyPos, foePos } = computePositions(vw, vh, ros5.allies, ros5.foes, metrics);
    const isFumble = beat.outcome === "fumble";
    const isMiss = beat.outcome === "miss";
    const isNoHit = isMiss || isFumble;
    const isCrit = beat.outcome === "crit";
    const fallbackPos: UnitPosition = { x: Math.round(vw * 0.5), y: Math.round(vh - 8), halfW: 16 };
    const atkPos =
      (beat.side === "ally" ? allyPos[beat.atkIdx] : foePos[beat.atkIdx]) ??
      (beat.side === "ally" ? allyPos[0] : foePos[0]) ??
      fallbackPos;
    const defPosList = beat.targetSide === "foe" ? foePos : allyPos;
    const defPos = defPosList[beat.defIdx] ?? defPosList[0] ?? fallbackPos;
    const targetPositions = beat.targetIdxs.map((ti, k) => ({
      ...(defPosList[ti] ?? defPos),
      ti,
      delay: k * 0.055,
    }));

    // 镜头震屏上限（手机窄屏 1~4px，桌面宽屏 2~6px）
    let shakeX = 0;
    let shakeY = 0;
    if (
      inActive &&
      !beat.isSelf &&
      !beat.isAssist &&
      !beat.isDotTick &&
      beatT >= hitCut &&
      beatT <= hitCut + 0.24
    ) {
      const dec = 1 - (beatT - hitCut) / 0.24;
      let amp = I.shake;
      if (isNoHit) amp = isMiss && beat.missKind === "deflect" ? 1 : 0;
      else if (beat.fullAbsorb) amp = 1;
      if (beat.killed) amp = Math.max(amp, 4);
      else if (isCrit || beat.shieldBroken || beat.vehicleBroken) amp = Math.max(amp, 3);
      if (amp > 0) {
        const isNarrowView = Boolean(metrics.isNarrow || isCompactStage);
        const maxShakeX = isNarrowView
          ? beat.killed
            ? 4
            : isCrit || beat.shieldBroken
              ? 3
              : 2
          : beat.killed
            ? 6
            : isCrit || beat.shieldBroken
              ? 5
              : 4;
        const maxShakeY = isNarrowView ? 1 : 2;
        shakeX = K.clamp(
          Math.round(Math.sin(simMs * 0.46) * amp * moveScale * dec),
          -maxShakeX,
          maxShakeX,
        );
        shakeY =
          amp >= 3
            ? K.clamp(Math.round(-Math.min(2, amp * 0.5) * moveScale * dec), -maxShakeY, maxShakeY)
            : 0;
      }
    }

    // === Layer 1 · HD-2D 四层背景 ===
    const bgCv = K.getBakedBg(
      vw,
      vh,
      ctx5.biome,
      ctx5.atmo,
      ctx5.indoor,
      ctl5.seed,
      pal,
      fxState?.paletteId || K.prefs.paletteId,
    );
    if (bgCv) vCtx.drawImage(bgCv, 0, 0);
    else {
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(0, 0, vw, vh);
    }

    // === Layer 2 · 地面交互层（焦痕 / 后景危险区） ===
    drawGroundScars(vCtx, data, rawIdx, beatT, allyPos, foePos, pal);
    drawFieldHazards(vCtx, activeHazards, allyPos, foePos, tSec, pal, "back");

    // === Layer 3 · 后景自然氛围层 ===
    const matElemRamp = resolveElemRamp(rec.material, pal, tone);
    let atmoFocus: CombatAtmoFocus | null = null;
    if (inActive) {
      if (beat.isSelf || beat.isAssist) {
        const isSh = beat.defenseEvent === "support_shield";
        atmoFocus = {
          active: true,
          mode: "support",
          focusX: defPos.x,
          focusY: defPos.y,
          windP: K.clamp(beatT / Math.max(0.1, hitCut), 0, 1),
          intensity: 0.65,
          ramp: isSh
            ? resolveElemRamp("cryo_shard", pal, pal.CYAN)
            : resolveElemRamp(
                rec.material === "holy_light" ? "holy_light" : "caustic_mist",
                pal,
                pal.GREEN,
              ),
        };
      } else if (beatT < hitCut) {
        atmoFocus = {
          active: true,
          mode: "windup",
          focusX: atkPos.x,
          focusY: atkPos.y,
          windP: K.clamp(beatT / Math.max(0.05, hitCut), 0, 1),
          intensity: 0.45 + (I.tier >= 2 ? 0.3 : 0.1),
          ramp: beat.trueDmg ? resolveElemRamp("shadow_void", pal, pal.VIOLET) : matElemRamp,
        };
      } else if (!isNoHit && beatT < hitCut + 0.3) {
        atmoFocus = {
          active: true,
          mode: "impact",
          focusX: defPos.x,
          focusY: defPos.y,
          intensity: 0.6 * (1 - (beatT - hitCut) / 0.3),
          ramp: matElemRamp,
        };
      }
    }
    V.drawHd2dAtmosphere(vCtx, vw, vh, horizonY, ctx5, tSec, pal, atmoFocus);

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
    interface DrawQueueItem {
      readonly u: CombatVisualUnit;
      readonly idx: number;
      readonly pos: UnitPosition;
      readonly hp: number;
      readonly sh: number;
      readonly vh: number;
      readonly killedHere: boolean;
      readonly pose: UnitPose;
    }

    const drawQueue: DrawQueueItem[] = [];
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

    // === Layer 5 · CQ 武器与招式特效层 & Layer 6a · 属性碎晶/冲击反馈数据 ===
    let impactVignetteCfg: CombatImpactVignetteConfig | null = null;
    if (inActive) {
      const fxCoord: CombatFxCoord = {
        fromX: atkPos.x,
        fromY: atkPos.y,
        targetX: defPos.x,
        targetY: defPos.y,
      };
      const customHandled =
        stageHooks?.drawCustomFx?.(vCtx, {
          vw,
          vh,
          beat,
          beatT,
          fx: fxCoord,
          pal,
          tone,
          tSec,
          K,
        }) === true;
      if (!customHandled) {
        const wMul =
          beat.artifact?.weaponWeight === "heavy"
            ? 1.12
            : beat.artifact?.weaponWeight === "light"
              ? 0.9
              : 1.0;
        const stageFxScale = K.clamp(0.72 + 0.28 * moveScale, 0.72, 1.0);
        const sc = (isNoHit || beat.fullAbsorb ? 0.8 : I.scale) * wMul * stageFxScale;
        const isHeavy = !isNoHit && !beat.fullAbsorb && I.tier >= 2;
        const windP = beatT < cad.windEnd ? K.clamp(beatT / Math.max(0.05, cad.windEnd), 0, 1) : -1;
        const preP =
          beatT < hitCut ? K.clamp((beatT - 0.08) / Math.max(0.08, hitCut - 0.08), 0, 1) : 1;

        renderWindup(vCtx, vw, rec.windup, windP, beat, fxCoord, pal, tone, sc);
        if (beat.isActiveSkill && windP > 0.05 && windP < 1) {
          evalConvergeMotes(
            vCtx,
            fxCoord.fromX,
            fxCoord.fromY - 22,
            windP,
            10,
            beat.beatSeed ^ 0x51a,
            pal,
            ctx5.worldDomain === "fantasy" ? matElemRamp : pal.GOLD,
            Math.round(14 * sc),
          );
        }

        if (beat.isMultiHit && !isNoHit && !beat.fullAbsorb && !beat.isSelf && !beat.isAssist) {
          const marks = [hitCut - 0.08, hitCut + 0.08, hitCut + 0.24].map((v) =>
            K.clamp(v, 0.16, 0.78),
          );
          marks.forEach((m, k) => {
            const mp = beatT >= m && beatT <= m + 0.24 ? K.clamp((beatT - m) / 0.24, 0, 1) : -1;
            if (mp >= 0) {
              const subFx: CombatFxCoord = {
                fromX: fxCoord.fromX,
                fromY: fxCoord.fromY,
                targetX: fxCoord.targetX + (k - 1) * 5,
                targetY: fxCoord.targetY + (k % 2 === 0 ? -3 : 4),
              };
              renderTrajectoryWithMaterial(
                vCtx,
                vw,
                rec.trajectory,
                rec.material,
                mp,
                1,
                beat,
                subFx,
                pal,
                matElemRamp,
                sc * (k === marks.length - 1 ? 1.04 : 0.78),
                k === marks.length - 1 && isHeavy,
                false,
                vfxOverlays,
              );
              renderImpact(
                vCtx,
                rec.impact,
                rec.material,
                mp,
                beat,
                subFx,
                pal,
                matElemRamp,
                sc * (k === marks.length - 1 ? 0.96 : 0.78),
                k === marks.length - 1 && isHeavy,
              );
            }
          });
          renderAftermath(
            vCtx,
            rec.aftermath,
            beatT >= hitCut ? (beatT - hitCut) * 1.05 : -1,
            beat,
            fxCoord,
            pal,
            matElemRamp,
            I.debris,
          );
        } else {
          const targets =
            beat.isAoe && targetPositions.length > 1
              ? targetPositions
              : [{ x: fxCoord.targetX, y: fxCoord.targetY, delay: 0 }];
          targets.forEach((tp, idx) => {
            const tShift = beatT - (tp.delay || 0);
            const actP =
              tShift >= hitCut - 0.02 && tShift <= hitCut + cad.actDur
                ? K.clamp((tShift - (hitCut - 0.02)) / cad.actDur, 0, 1)
                : -1;
            const impAge = tShift >= hitCut ? (tShift - hitCut) * 1.05 : -1;
            const subFx: CombatFxCoord = {
              fromX: fxCoord.fromX,
              fromY: fxCoord.fromY,
              targetX: tp.x,
              targetY: tp.y,
            };
            renderTrajectoryWithMaterial(
              vCtx,
              vw,
              rec.trajectory,
              rec.material,
              actP,
              preP,
              beat,
              subFx,
              pal,
              matElemRamp,
              targets.length > 1 ? sc * 0.88 : sc,
              isHeavy,
              isNoHit,
              vfxOverlays,
            );
            if (!isNoHit && !beat.fullAbsorb && !beat.isSelf && !beat.isAssist) {
              renderImpact(
                vCtx,
                rec.impact,
                rec.material,
                actP,
                beat,
                subFx,
                pal,
                matElemRamp,
                targets.length > 1 ? sc * 0.88 : sc,
                isHeavy && idx === 0,
              );
            }
            renderAftermath(
              vCtx,
              rec.aftermath,
              impAge,
              beat,
              subFx,
              pal,
              matElemRamp,
              isNoHit || beat.fullAbsorb || beat.isSelf || beat.isAssist || beat.isControl
                ? 0
                : Math.floor(I.debris / targets.length),
            );
          });
        }
        drawDefenseOverlayVfx(vCtx, beat, beatT, hitCut, fxCoord, pal);

        // === Layer 6a · 八方旅人式冲击反馈 ===
        const isExecuteEmph = beat.killed || I.tier >= 3;
        const isBreakEmph = Boolean(beat.shieldBroken || beat.vehicleBroken);
        const isClimax = isExecuteEmph || isBreakEmph || isCrit;
        const isHeavyEmph = I.tier >= 2 || beat.isAoe || beat.trueDmg;
        const isStdEmph = I.tier >= 1;
        const enableFrameBreak = ctl5.enableFrameBreak;
        if (
          enableFrameBreak &&
          !isNoHit &&
          !beat.fullAbsorb &&
          !beat.isSelf &&
          !beat.isAssist &&
          (isClimax || isHeavyEmph || isStdEmph)
        ) {
          const emphDur = isExecuteEmph ? 0.42 : isClimax ? 0.34 : isHeavyEmph ? 0.28 : 0.2;
          if (beatT >= hitCut && beatT < hitCut + emphDur) {
            const ep = K.clamp((beatT - hitCut) / emphDur, 0, 1);
            const fadeOut = ep > 0.6 ? 1 - (ep - 0.6) / 0.4 : 1;
            const ramp = beat.vehicleBroken
              ? resolveElemRamp("holy_light", pal, pal.GOLD)
              : beat.shieldBroken
                ? resolveElemRamp("cryo_shard", pal, pal.CYAN)
                : beat.trueDmg
                  ? resolveElemRamp("shadow_void", pal, pal.VIOLET)
                  : matElemRamp;
            const vigMax = isExecuteEmph
              ? 0.45
              : isCrit || isBreakEmph
                ? 0.36
                : isHeavyEmph
                  ? 0.24
                  : 0.12;
            const letterboxAmt =
              isExecuteEmph || isBreakEmph || isCrit
                ? K.easeOutCubic(Math.min(1, ep * 3.5)) * fadeOut
                : 0;
            impactVignetteCfg = {
              vigAlpha: vigMax * fadeOut,
              letterboxAmt,
              focusVx: defPos.x,
              focusVy: defPos.y - 20,
              ramp,
            };
            if (isClimax) {
              const snapDir = defPos.x >= atkPos.x ? 1 : -1;
              const epicClamp = K.clampToSafeBox(defPos.x, defPos.y - 20, 10, 10, safeBox);
              V.drawElementalShatterShards(
                vCtx,
                vw,
                vh,
                Math.round(epicClamp.x),
                Math.round(epicClamp.y),
                snapDir,
                ep,
                beat.beatSeed,
                moveScale,
                ramp,
                isExecuteEmph,
              );
            }
          }
        }
      }
    }
    K.drawWeather(vCtx, vw, vh, ctx5.weather, tSec, ctl5.seed, pal, ctl5.perfTier);

    // 原生像素层 HUD（集群 XN 角标 + 像素点阵数值/5x5徽记 + 像素封缄印）
    for (const item of drawQueue) {
      if (!item.u.isSwarm || item.hp <= 0) continue;
      const liveCnt = Math.max(
        1,
        Math.ceil((item.hp / Math.max(1, item.u.maxHp)) * Math.max(3, item.u.countMax)),
      );
      const isCol =
        item.u.swarmState === "collapsed" || item.hp / Math.max(1, item.u.maxHp) <= 0.35;
      const tag = `X${liveCnt}`;
      const tw = K.measurePixelText(tag, 1) + 4;
      const uHalfW = item.pos.halfW || getUnitHalfWidth(item.u, isCompactStage);
      const drawX = clampUnitX(item.pos.x + item.pose.dx, uHalfW);
      const bx = K.clamp(Math.round(drawX + (item.u.side === "foe" ? 6 : -14)), 2, vw - tw - 2);
      const by = Math.max(6, Math.round(item.pos.y - (isCompactStage ? 42 : 47) + item.pose.liftY));
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(bx - 1, by - 1, tw + 2, 9);
      vCtx.fillStyle = isCol ? pal.RED.mid : pal.GOLD.mid;
      vCtx.fillRect(bx, by, tw, 1);
      vCtx.fillRect(bx, by + 6, tw, 1);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(bx, by + 1, tw, 5);
      K.drawPixelText(
        vCtx,
        tag,
        bx + tw / 2,
        by + 3.5,
        isCol ? pal.RED.hi : pal.GOLD.hi,
        isCol ? pal.RED.mid : pal.K3,
        pal.K0,
        1,
        "center",
      );
    }

    if (inActive && beatT >= hitCut && beatT <= 0.94) {
      const popT = K.clamp((beatT - hitCut) / 0.48, 0, 1);
      const lift = Math.round(
        popT < 0.24 ? K.easeOutExpo(popT / 0.24) * 10 : 10 - K.easeInQuad((popT - 0.24) / 0.76) * 3,
      );
      const px = K.clamp(
        Math.round(defPos.x),
        Math.min(22, safeBox.x0 + 12),
        Math.max(22, vw - 22),
      );
      const py = K.clamp(Math.round(defPos.y - (isCompactStage ? 38 : 44) - lift), 12, vh - 14);

      if (
        beat.isMultiHit &&
        !isNoHit &&
        !beat.fullAbsorb &&
        !beat.isSelf &&
        !beat.isAssist &&
        beat.multiParts.length > 1
      ) {
        const marks = [hitCut - 0.08, hitCut + 0.08, hitCut + 0.24].map((v) =>
          K.clamp(v, 0.16, 0.78),
        );
        marks.forEach((mk, k) => {
          if (beatT < mk || beatT > mk + 0.34) return;
          const pt = K.clamp((beatT - mk) / 0.34, 0, 1);
          const mx = K.clamp(
            Math.round(defPos.x + (k - 1) * Math.round(10 * moveScale)),
            16,
            vw - 16,
          );
          const my = K.clamp(
            Math.round(defPos.y - 36 - k * 4 - Math.sin(pt * Math.PI) * 5),
            12,
            vh - 12,
          );
          const partVal = beat.multiParts[k] ?? 1;
          K.drawPixelText(
            vCtx,
            `-${partVal}`,
            mx,
            my,
            pal.K3,
            k === marks.length - 1 ? tone.hi : tone.mid,
            pal.K0,
            1,
            "center",
          );
        });
      } else if (beat.spawnedHazard && beat.dmg === 0) {
        K.drawPixelSeal(vCtx, "FIELD", px, py, popT, pal, pal.GOLD);
      } else if (beat.isControl) {
        K.drawPixelIcon5(vCtx, "cc", px - 13, py - 2, pal.K3, pal.GOLD.hi, pal.K0);
        K.drawPixelText(vCtx, "LOCK", px + 4, py, pal.K3, pal.GOLD.hi, pal.K0, 1, "center");
      } else if (beat.defenseEvent === "warp_apply") {
        K.drawPixelIcon5(vCtx, "warp", px - 13, py - 2, pal.K3, pal.VIOLET.hi, pal.K0);
        K.drawPixelText(vCtx, "WARP", px + 4, py, pal.K3, pal.VIOLET.hi, pal.K0, 1, "center");
      } else if (beat.defenseEvent === "support_shield") {
        K.drawPixelIcon5(vCtx, "shield", px - 13, py - 2, pal.K3, pal.CYAN.hi, pal.K0);
        K.drawPixelText(vCtx, `+${beat.dmg}`, px + 4, py, pal.K3, pal.CYAN.hi, pal.K0, 1, "center");
      } else if (beat.defenseEvent === "support_heal") {
        K.drawPixelIcon5(vCtx, "heal", px - 13, py - 2, pal.K3, pal.GREEN.hi, pal.K0);
        K.drawPixelText(
          vCtx,
          `+${beat.dmg}`,
          px + 4,
          py,
          pal.K3,
          pal.GREEN.hi,
          pal.K0,
          1,
          "center",
        );
      } else if (isMiss) {
        const mLbl =
          beat.missKind === "deflect" ? "GUARD" : beat.missKind === "resist" ? "RESIST" : "MISS";
        const mCol =
          beat.missKind === "deflect"
            ? pal.GOLD.hi
            : beat.missKind === "resist"
              ? pal.CYAN.hi
              : pal.K2;
        K.drawPixelText(vCtx, mLbl, px, py, pal.K3, mCol, pal.K0, 1, "center");
      } else if (beat.outcome === "fumble") {
        K.drawPixelText(vCtx, "FAIL", px, py, pal.K3, pal.RED.mid, pal.K0, 1, "center");
      } else if (beat.fullAbsorb) {
        K.drawPixelIcon5(vCtx, "shield", px - 13, py - 2, pal.K3, pal.CYAN.hi, pal.K0);
        K.drawPixelText(
          vCtx,
          `-${beat.shieldAbsorb || beat.vehicleAbsorb || 0}`,
          px + 4,
          py,
          pal.CYAN.hi,
          pal.CYAN.mid,
          pal.K0,
          1,
          "center",
        );
      } else if (beat.dmg > 0) {
        const numStr = `-${beat.dmg}`;
        const bigScale = !isCompactStage && (isCrit || I.tier >= 3) ? 2 : 1;
        const numW = K.measurePixelText(numStr, bigScale);
        const halfW = Math.ceil(numW / 2);
        const leftExt = halfW + (beat.trueDmg || isCrit ? 9 : 2);
        const rightExt = halfW + 2;
        const halfH = Math.ceil((5 * bigScale) / 2) + 2;
        const minNumX = safeBox.x0 + leftExt;
        const maxNumX = safeBox.x1 - rightExt;
        const numPx =
          minNumX <= maxNumX
            ? K.clamp(Math.round(defPos.x), minNumX, maxNumX)
            : Math.round((safeBox.x0 + safeBox.x1) * 0.5);
        const numPy = K.clamp(
          py,
          Math.max(12, safeBox.y0 + halfH),
          Math.max(12, safeBox.y1 - halfH),
        );
        if (isCrit && popT < 0.45) {
          K.drawPixelSpark(
            vCtx,
            numPx,
            numPy,
            Math.round(9 * moveScale * (1 - popT)),
            pal.GOLD.hi,
            pal.K0,
          );
        }
        if (beat.trueDmg)
          K.drawPixelIcon5(
            vCtx,
            "true_d",
            numPx - halfW - 8,
            numPy - 2,
            pal.K3,
            pal.VIOLET.hi,
            pal.K0,
          );
        else if (isCrit)
          K.drawPixelIcon5(vCtx, "crit", numPx - halfW - 8, numPy - 2, pal.K3, tone.hi, pal.K0);
        K.drawPixelText(
          vCtx,
          numStr,
          numPx,
          numPy,
          pal.K3,
          beat.trueDmg ? pal.VIOLET.hi : isCrit || I.tier >= 2 ? tone.hi : tone.mid,
          pal.K0,
          bigScale,
          "center",
        );
      } else {
        K.drawPixelText(vCtx, "FX", px, py, pal.K3, tone.hi, pal.K0, 1, "center");
      }

      if (beatT >= hitCut + 0.16) {
        const sp = K.clamp((beatT - (hitCut + 0.16)) / 0.24, 0, 1);
        const sealY = Math.round(vh * 0.5);
        if (beat.killed) {
          K.drawPixelSeal(
            vCtx,
            beat.zeroHpBehavior === "downed" ? "DOWN" : "KO",
            vw * 0.5,
            sealY,
            sp,
            pal,
            tone,
          );
        } else if (beat.vehicleBroken) {
          K.drawPixelSeal(vCtx, "ARMOR", vw * 0.5, sealY, sp, pal, pal.GOLD);
        } else if (beat.shieldBroken) {
          K.drawPixelSeal(vCtx, "BREAK", vw * 0.5, sealY, sp, pal, pal.CYAN);
        } else if (beat.trueDmg) {
          K.drawPixelSeal(
            vCtx,
            isCrit ? "TRUE CRIT" : "TRUE",
            vw * 0.5,
            sealY,
            sp,
            pal,
            pal.VIOLET,
          );
        } else if (isCrit) {
          K.drawPixelSeal(vCtx, "CRIT", vw * 0.5, sealY, sp, pal, tone);
        }
      }
    }

    const { w, h } = rect;
    const dw = vw * 2;
    const dh = vh * 2;
    const ox = Math.floor((w - dw) / 2);
    const oy = Math.floor((h - dh) / 2);
    const mainSafeRect = { x0: ox + 2, y0: oy + 2, x1: ox + dw - 2, y1: oy + dh - 2 };
    ctx.fillStyle = pal.K0;
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.translate(shakeX * 2, shakeY * 2);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(vCanvas, 0, 0, vw, vh, ox, oy, dw, dh);
    if (bankOverlays.length > 0) {
      for (const ov of bankOverlays) {
        ctx.save();
        try {
          const sx = ox + ov.slotX * 2;
          const sy = oy + ov.slotY * 2;
          const allowOverflow = Boolean(ov.entry.meta?.overflow);
          if (!allowOverflow) {
            ctx.beginPath();
            ctx.rect(sx, sy, 40, 40);
            ctx.clip();
          }
          const sprPhase: CombatSpriteDrawAnimState["phase"] = ov.downed
            ? "downed"
            : ov.hitFlash
              ? "hit"
              : ov.strikeKick > 0.05
                ? "attack"
                : "idle";
          const sprProg = ov.downed ? 1 : ov.hitFlash ? 0.25 : K.clamp(ov.strikeKick || 0, 0, 1);
          const maxBox = allowOverflow ? (isCompactStage ? 46 : 58) : 38;
          if (typeof ov.entry.drawSprite === "function") {
            ov.entry.drawSprite(
              ctx,
              sx + 20,
              sy + 39,
              pal,
              ov.tone,
              {
                tSec,
                phase: sprPhase,
                progress: sprProg,
                breath: ov.breath || 0,
                strikeKick: ov.strikeKick || 0,
              },
              {
                maxDrawW: maxBox,
                maxDrawH: maxBox,
                hitFlash: ov.hitFlash,
                flipX: ov.isFoe,
                integerSnap: true,
                safeRect: allowOverflow ? mainSafeRect : null,
              },
            );
          } else if (ov.entry.rig) {
            drawCqRigAssetOnMain(ctx, ov.entry.rig, sx + 20, sy + 20, maxBox, maxBox, {
              tSec,
              progress: sprProg,
              flipX: ov.isFoe,
              alpha: ov.downed ? 0.55 : 1,
            });
          }
        } catch {
          // Ignore individual sprite overlay errors
        } finally {
          ctx.restore();
        }
      }
    }
    if (vfxOverlays.length > 0) {
      for (const ov of vfxOverlays) {
        try {
          if (ov.kind === "weapon") drawCustomWeaponOverlay(ctx, ox, oy, ov);
          else drawCustomVfxOverlay(ctx, ox, oy, dw, dh, ov);
        } catch {
          // Ignore individual VFX overlay errors
        }
      }
    }
    ctx.restore();

    // === Layer 6b · 主画布电影暗角聚光 + 克制高潮上下遮幅 ===
    if (impactVignetteCfg) {
      V.drawHd2dImpactVignette(
        ctx,
        w,
        h,
        ox + impactVignetteCfg.focusVx * 2,
        oy + impactVignetteCfg.focusVy * 2,
        impactVignetteCfg,
        pal,
      );
    }

    // === Layer 7 · 清晰战况 HUD 层 ===
    ctx.save();
    ctx.translate(shakeX, shakeY);
    const initTag = ctx5.round.initiativeLabel ? ` · ${ctx5.round.initiativeLabel}` : "";
    const cornerTxt = isCompactStage
      ? `${ctx5.round.roundTag} // ${ros5.allies.length}V${ros5.foes.length}${initTag}`
      : `${ctx5.round.roundTag} // ${ros5.allies.length}V${ros5.foes.length} · ${ctx5.worldDomainLabel}${initTag}`;
    const leftBadgeMaxW = Math.max(84, Math.floor(w * (isCompactStage ? 0.56 : 0.62)));
    const rightMetaMaxW = Math.max(54, Math.floor(w * (isCompactStage ? 0.36 : 0.34)));
    K.drawCornerBadge(ctx, cornerTxt, pal, tone, leftBadgeMaxW);
    K.drawComicText(
      ctx,
      `${ctx5.biomeLabel}·${ctx5.indoor ? "室内" : ctx5.atmoLabel}·${ctx5.weatherLabel}`,
      w - 6,
      10,
      pal.K2,
      pal.K0,
      "right",
      `${isCompactStage ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`,
      2.0,
      rightMetaMaxW,
    );

    const tickerStyle = fxState?.tickerStyle ?? "tactical";
    if (inActive && beat.artifact) {
      drawArtifactCutIn(
        ctx,
        beat,
        beatT,
        ox + atkPos.x * 2,
        oy + atkPos.y * 2,
        w,
        pal,
        tickerStyle === "tactical" ? (isCompactStage ? 38 : 42) : 18,
        h,
      );
    }

    const actorShort = (beat.isDotTick ? (beat.defName ?? "") : (beat.atkName ?? "")).slice(0, 6);
    const moveShort = String(beat.move || "").slice(0, isCompactStage ? 10 : 12);
    let pillTxt = "";
    if (beat.killed) pillTxt = beat.zeroHpBehavior === "downed" ? "DOWN" : "KO";
    else if (beat.isAssist) pillTxt = "ASSIST";
    else if (beat.isControl) pillTxt = "CC";
    else if (beat.defenseEvent === "warp_apply") pillTxt = "WARP";
    else if (beat.spawnedHazard) pillTxt = "FIELD";
    else if (beat.outcome === "crit") pillTxt = "CRIT";
    else if (beat.outcome === "miss") {
      pillTxt =
        beat.missKind === "deflect" ? "GUARD" : beat.missKind === "resist" ? "RESIST" : "MISS";
    } else if (beat.trueDmg) pillTxt = "TRUE";
    else if (beat.isAoe) pillTxt = "AOE";
    const advDelta = beat.roll?.advantageDelta ?? 0;
    if (advDelta > 0) pillTxt = pillTxt ? `ADV·${pillTxt}` : "ADV+";
    else if (advDelta < 0) pillTxt = pillTxt ? `DIS·${pillTxt}` : "DIS-";

    if (tickerStyle === "tactical") {
      drawUpperPopoutSkillSlot(
        ctx,
        w,
        beat,
        beatIdx,
        totalBeats,
        beatT,
        inActive,
        pal,
        tone,
        actorShort,
        moveShort,
        pillTxt,
      );
    } else if (tickerStyle === "float" && inActive && beatT >= 0.06 && beatT <= 0.78) {
      const floatW = Math.min(84, w - 12);
      const bx = K.clamp(
        Math.round(ox + atkPos.x * 2 - floatW * 0.5),
        6,
        Math.max(6, w - floatW - 6),
      );
      const by = Math.max(24, oy + atkPos.y * 2 - 96);
      ctx.fillStyle = pal.K0;
      ctx.fillRect(bx, by - 8, floatW, 15);
      ctx.strokeStyle = tone.mid;
      ctx.lineWidth = 1;
      ctx.strokeRect(bx + 0.5, by - 7.5, floatW - 1, 14);
      K.drawComicText(
        ctx,
        moveShort,
        bx + floatW * 0.5,
        by,
        tone.hi,
        pal.K0,
        "center",
        '900 8.5px "JetBrains Mono","PingFang SC",monospace',
        1.5,
        floatW - 6,
      );
    } else {
      const progW = Math.max(2, Math.round((w - 28) * beatT));
      ctx.fillStyle = pal.K1;
      ctx.fillRect(0, h - 2, w - 26, 2);
      ctx.fillStyle = tone.mid;
      ctx.fillRect(0, h - 2, progW, 2);
    }
    ctx.restore();

    return {
      adapterLabel: ctx5.adapterLabel,
      worldDomainLabel: ctx5.worldDomainLabel,
      beatIdx,
      beatNum: beatIdx + 1,
      beatTotal: totalBeats,
      inActive,
      postImpact,
      snap,
      activeHazards,
      move: beat.move,
      weaponLabel: rec.weaponVariantLabel || beat.weaponVariantLabel || beat.weaponLabel || "",
      toneKey: beat.toneKey,
      actionTopology: beat.actionTopology,
      statusTag: beat.spawnedHazard
        ? beat.spawnedHazard.label
        : beat.isControl
          ? (beat.controlLabel ?? "控场")
          : beat.isAssist
            ? "友方支援"
            : I.label,
      recipeLabels: rec.labels,
      routeTier: beat.routeTier || "",
    };
  }

  return {
    drawArtifactCutIn,
    drawUpperPopoutSkillSlot,
    getUnitHalfWidth,
    computePositions,
    renderFrame,
  };
}

export type CombatHudAndLayout = ReturnType<typeof createCombatHudAndLayout>;

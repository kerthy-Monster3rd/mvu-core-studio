/**
 * CombatRendererModule — Main canvas blit, Layer 6b vignette/letterbox, Layer 7 HUD, and frame result assembly.
 */
import type { Hd2dPalette, ToneRamp } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../../types.js";
import type { CombatTokenPainter } from "../tokenPainter.js";
import type {
  BankOverlayItem,
  CombatBeatSnapshot,
  CombatFieldHazard,
  CombatFxState,
  CombatImpactVignetteConfig,
  CombatNormalizedBeat,
  CombatNormalizedData,
  CombatRenderFrameResult,
  CombatRenderRect,
  CombatSpriteDrawAnimState,
  CombatVfxExtLike,
  CombatVfxOverlayItem,
  UnitPosition,
} from "../types.js";
import { drawArtifactCutIn, drawUpperPopoutSkillSlot } from "./hudWidgets.js";

export interface HudOverlayLayerDeps {
  readonly kernel: StageCanvasKernel;
  readonly vfxExt: CombatVfxExtLike;
  readonly drawCqRigAssetOnMain: CombatTokenPainter["drawCqRigAssetOnMain"];
  readonly drawCustomWeaponOverlay: CombatTokenPainter["drawCustomWeaponOverlay"];
  readonly drawCustomVfxOverlay: CombatTokenPainter["drawCustomVfxOverlay"];
}

export interface HudOverlayLayerParams {
  readonly ctx: CanvasRenderingContext2D;
  readonly vCanvas: HTMLCanvasElement;
  readonly rect: CombatRenderRect;
  readonly vw: number;
  readonly vh: number;
  readonly tSec: number;
  readonly shakeX: number;
  readonly shakeY: number;
  readonly isCompactStage: boolean;
  readonly beatIdx: number;
  readonly totalBeats: number;
  readonly inActive: boolean;
  readonly postImpact: boolean;
  readonly beatT: number;
  readonly data: CombatNormalizedData;
  readonly beat: CombatNormalizedBeat;
  readonly snap: CombatBeatSnapshot;
  readonly activeHazards: readonly CombatFieldHazard[];
  readonly atkPos: UnitPosition;
  readonly pal: Hd2dPalette;
  readonly tone: ToneRamp;
  readonly bankOverlays: readonly BankOverlayItem[];
  readonly vfxOverlays: readonly CombatVfxOverlayItem[];
  readonly impactVignetteCfg: CombatImpactVignetteConfig | null;
  readonly fxState?: CombatFxState | null;
}

export function renderHudOverlayLayer(
  deps: HudOverlayLayerDeps,
  params: HudOverlayLayerParams,
): CombatRenderFrameResult {
  const {
    kernel: K,
    vfxExt: V,
    drawCqRigAssetOnMain,
    drawCustomWeaponOverlay,
    drawCustomVfxOverlay,
  } = deps;
  const {
    ctx,
    vCanvas,
    rect,
    vw,
    vh,
    tSec,
    shakeX,
    shakeY,
    isCompactStage,
    beatIdx,
    totalBeats,
    inActive,
    postImpact,
    beatT,
    data,
    beat,
    snap,
    activeHazards,
    atkPos,
    pal,
    tone,
    bankOverlays,
    vfxOverlays,
    impactVignetteCfg,
    fxState,
  } = params;

  const ctx5 = data.context;
  const ros5 = data.roster;
  const rec = beat.recipe;
  const I = beat.intensity;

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
      { kernel: K, drawCqRigAssetOnMain },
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
      K,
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

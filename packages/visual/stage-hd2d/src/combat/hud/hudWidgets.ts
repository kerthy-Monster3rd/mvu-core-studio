/**
 * CombatRendererModule — Artifact cut-in card and upper popout skill slot HUD widgets.
 */
import type { Hd2dPalette, ToneRamp } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../../types.js";
import type { CombatTokenPainter } from "../tokenPainter.js";
import type { CombatNormalizedBeat } from "../types.js";

export interface ArtifactCutInDeps {
  readonly kernel: StageCanvasKernel;
  readonly drawCqRigAssetOnMain: CombatTokenPainter["drawCqRigAssetOnMain"];
}

export function drawArtifactCutIn(
  deps: ArtifactCutInDeps,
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
  const { kernel: K, drawCqRigAssetOnMain } = deps;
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

export function drawUpperPopoutSkillSlot(
  K: StageCanvasKernel,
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

/**
 * CombatRendererModule — CQ rig scratch renderer, sprite bank lookup, standee token painting, ground scars, and field hazards.
 */
import {
  createRenderer,
  sampleEffectTracks,
  stripCampSuffix,
  type CqPixelRenderer,
  type CqRig,
  type Hd2dPalette,
  type StandMaterial,
  type WorldAdapterRegistry,
} from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../types.js";
import type {
  CombatFieldHazard,
  CombatNormalizedData,
  CombatSpriteBankLike,
  CombatSpriteTokenEntry,
  CombatVisualUnit,
  CustomVfxOverlayItem,
  CustomWeaponOverlayItem,
  DrawCqRigOpts,
  TokenDrawOpts,
  UnitPosition,
} from "./types.js";

export interface CombatTokenPainterDeps {
  readonly kernel: StageCanvasKernel;
  readonly worldAdapters: WorldAdapterRegistry;
  readonly spriteBank: CombatSpriteBankLike | null;
}

export function createCombatTokenPainter(deps: CombatTokenPainterDeps) {
  const { kernel: K, worldAdapters: WA, spriteBank } = deps;

  let cqAssetRenderer: CqPixelRenderer | null = null;
  let cqScratchCv: HTMLCanvasElement | null = null;
  let cqScratchImgData: ImageData | null = null;
  let cqScratchW = 0;
  let cqScratchH = 0;

  function drawCqRigAssetOnMain(
    ctx: CanvasRenderingContext2D,
    rig: CqRig | null | undefined,
    cx: number,
    cy: number,
    maxW: number,
    maxH: number,
    opts: DrawCqRigOpts = {},
  ): boolean {
    if (!rig || !ctx) return false;
    if (!cqAssetRenderer) cqAssetRenderer = createRenderer();
    const animatedRig =
      typeof opts.progress === "number" ? sampleEffectTracks(rig, opts.progress) : rig;
    const renderP = opts.renderP ?? 2;
    const res = cqAssetRenderer.renderToBuffer(animatedRig, {
      pixelScale: renderP,
      progress: opts.progress,
      timeSec: opts.tSec,
      outlineMode: opts.outlineMode !== undefined ? opts.outlineMode : animatedRig.outlineMode,
      outlineRatio: animatedRig.outlineRatio || 0.2,
    });
    if (!res?.width || !res.height) return false;
    if (!cqScratchCv) cqScratchCv = K.createOffscreen(res.width, res.height);
    if (!cqScratchCv) return false;
    if (cqScratchCv.width !== res.width || cqScratchCv.height !== res.height) {
      cqScratchCv.width = res.width;
      cqScratchCv.height = res.height;
    }
    const sCtx = cqScratchCv.getContext("2d");
    if (!sCtx) return false;
    if (!cqScratchImgData || cqScratchW !== res.width || cqScratchH !== res.height) {
      cqScratchImgData = sCtx.createImageData(res.width, res.height);
      cqScratchW = res.width;
      cqScratchH = res.height;
    }
    cqScratchImgData.data.set(res.data);
    sCtx.putImageData(cqScratchImgData, 0, 0);
    const scale = Math.min(maxW / (animatedRig.stageW || 24), maxH / (animatedRig.stageH || 24));
    const drawW = Math.max(4, Math.round((res.width / renderP) * scale));
    const drawH = Math.max(4, Math.round((res.height / renderP) * scale));
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(Math.round(cx), Math.round(cy));
    if (opts.flipX) ctx.scale(-1, 1);
    if (opts.angleDeg) ctx.rotate((opts.angleDeg * Math.PI) / 180);
    if (typeof opts.alpha === "number") ctx.globalAlpha = K.clamp(opts.alpha, 0, 1);
    ctx.drawImage(
      cqScratchCv,
      0,
      0,
      res.width,
      res.height,
      Math.round(-drawW * (opts.pivotX ?? 0.5)),
      Math.round(-drawH * (opts.pivotY ?? 0.5)),
      drawW,
      drawH,
    );
    ctx.restore();
    return true;
  }

  function drawCustomWeaponOverlay(
    ctx: CanvasRenderingContext2D,
    ox: number,
    oy: number,
    ov: CustomWeaponOverlayItem,
  ): void {
    const wv = ov.customWeaponVariant;
    if (!wv?.rig) return;
    const p = K.clamp(ov.actP, 0, 1);
    const dir = ov.dir || 1;
    const fx = ov.fxCoord;
    const preset = wv.motionPreset || "melee_sweep";
    let vx = fx.targetX;
    let vy = fx.targetY - 20;
    let angleDeg = 0;
    const flipX = dir < 0;
    if (preset === "melee_sweep") {
      const e = K.easeOutExpo(K.clamp(p / 0.65, 0, 1));
      vx = fx.targetX - dir * 8;
      vy = fx.targetY - 20;
      angleDeg = K.lerp(-78, 52, e);
    } else if (preset === "thrust") {
      const e = p < 0.45 ? K.easeOutExpo(p / 0.45) : 1 - K.easeInQuad((p - 0.45) / 0.55);
      vx = K.lerp(fx.fromX + dir * 10, fx.targetX, e);
      vy = K.lerp(fx.fromY - 19, fx.targetY - 20, e);
      angleDeg = 0;
    } else if (preset === "projectile") {
      const e = K.easeOutQuad(K.clamp(p / 0.72, 0, 1));
      vx = K.lerp(fx.fromX + dir * 12, fx.targetX, e);
      vy = K.lerp(fx.fromY - 20, fx.targetY - 20, e) - Math.sin(e * Math.PI) * 8;
      angleDeg = 0;
    } else if (preset === "beam_cast") {
      vx = fx.fromX + dir * 13;
      vy = fx.fromY - 22;
      angleDeg = -18 + Math.sin(p * Math.PI) * 14;
    } else if (preset === "shield_guard") {
      vx = fx.targetX + dir * 14;
      vy = fx.targetY - 20;
      angleDeg = 0;
    } else if (preset === "sky_drop") {
      const e = K.easeInQuad(K.clamp(p / 0.5, 0, 1));
      vx = fx.targetX;
      vy = K.lerp(2, fx.targetY - 10, e);
      angleDeg = 90;
    }
    const alpha = p > 0.78 ? 1 - (p - 0.78) / 0.22 : 1;
    drawCqRigAssetOnMain(
      ctx,
      wv.rig,
      ox + vx * 2,
      oy + vy * 2,
      Math.round(44 * (ov.sc || 1)),
      Math.round(44 * (ov.sc || 1)),
      {
        progress: p,
        flipX,
        angleDeg,
        alpha,
        pivotX: 0.25,
        pivotY: 0.75,
      },
    );
  }

  function drawCustomVfxOverlay(
    ctx: CanvasRenderingContext2D,
    ox: number,
    oy: number,
    dw: number,
    dh: number,
    ov: CustomVfxOverlayItem,
  ): void {
    const fx = ov.vfx;
    if (!fx?.rig) return;
    const p = K.clamp(ov.actP, 0, 1);
    const fc = ov.fxCoord;
    const dir = fc.targetX >= fc.fromX ? 1 : -1;
    let cx = ox + fc.targetX * 2;
    let cy = oy + (fc.targetY - 20) * 2;
    let maxW = Math.round(52 * (ov.sc || 1));
    let maxH = Math.round(52 * (ov.sc || 1));
    if (fx.anchor === "attacker") {
      cx = ox + fc.fromX * 2;
      cy = oy + (fc.fromY - 20) * 2;
    } else if (fx.anchor === "projectile") {
      const e = K.easeOutQuad(p);
      cx = ox + K.lerp(fc.fromX + dir * 10, fc.targetX, e) * 2;
      cy = oy + K.lerp(fc.fromY - 20, fc.targetY - 20, e) * 2;
    } else if (fx.anchor === "fullscreen") {
      cx = ox + dw * 0.5;
      cy = oy + dh * 0.5;
      maxW = dw;
      maxH = dh;
    }
    drawCqRigAssetOnMain(ctx, fx.rig, cx, cy, maxW, maxH, {
      progress: p,
      flipX: dir < 0 && fx.anchor === "projectile",
    });
  }

  function getActiveSpriteScope(explicitScopeId?: string): string {
    if (explicitScopeId) return String(explicitScopeId).trim();
    const ids = WA.getEnabledPackIds();
    if (ids.length > 0) {
      const nonBuiltin = ids.find((id) => id && id !== "realistic" && id !== "fantasy");
      if (nonBuiltin) return nonBuiltin.trim();
      const first = ids[0];
      if (first) return first.trim();
    }
    return "";
  }

  function lookupSpriteBankEntry(
    unitName: string,
    scopeId?: string,
  ): CombatSpriteTokenEntry | null {
    if (!spriteBank) return null;
    const raw = String(unitName || "").trim();
    if (!raw) return null;
    const activeScope = getActiveSpriteScope(scopeId);
    if (typeof spriteBank.resolve === "function") {
      return spriteBank.resolve(raw, { scopeId: activeScope });
    }
    const clean = stripCampSuffix(raw);
    if (typeof spriteBank.get === "function") {
      const entry =
        (activeScope
          ? (spriteBank.get(`${activeScope}::${raw}`) ??
            (clean ? spriteBank.get(`${activeScope}::${clean}`) : null))
          : null) ??
        spriteBank.get(raw) ??
        (clean ? spriteBank.get(clean) : null) ??
        null;
      if (entry && (typeof entry.drawSprite === "function" || entry.rig)) {
        return entry;
      }
    }
    if (typeof spriteBank.getSpriteToken === "function") {
      const entry =
        (activeScope
          ? (spriteBank.getSpriteToken(`${activeScope}::${raw}`) ??
            (clean ? spriteBank.getSpriteToken(`${activeScope}::${clean}`) : null))
          : null) ??
        spriteBank.getSpriteToken(raw) ??
        (clean ? spriteBank.getSpriteToken(clean) : null) ??
        null;
      if (entry?.rig) {
        return entry;
      }
    }
    return null;
  }

  function resolveStandeeMat(
    unit: CombatVisualUnit,
    pal: Hd2dPalette,
    opts?: TokenDrawOpts,
  ): StandMaterial {
    const mats = pal.STAND_MATS;
    const isFoe = unit.side === "foe";
    const isBoss =
      unit.sizeClass === "colossal" || unit.archetype === "boss" || (unit.qualityTier || 0) >= 3;
    if (isFoe) {
      return isBoss ? mats.boss_crimson : mats.foe_obsidian;
    }
    const isHero = Boolean(
      unit.isHero ||
        unit.isMain ||
        unit.slotIdx === 0 ||
        unit.role === "hero" ||
        (opts && opts.unitIdx === 0),
    );
    return isHero ? mats.hero_walnut : mats.ally_ivory;
  }

  function drawStandeeContactShadow(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    groundY: number,
    halfW: number,
    liftY: number,
  ): void {
    const shrink = Math.min(7, Math.abs(liftY || 0) * 0.55);
    const rx = Math.max(8, Math.round(halfW + 3 - shrink));
    const ry = liftY < -4 ? 2 : 3;
    const alMul = liftY < -4 ? 0.62 : 1.0;
    const icx = Math.round(cx);
    const icy = Math.round(groundY) + 1;
    vCtx.save();
    const bands: readonly (readonly [number, number, string])[] = [
      [rx, ry, `rgba(20,14,34,${(0.28 * alMul).toFixed(2)})`],
      [
        Math.max(5, Math.round(rx * 0.72)),
        Math.max(1, ry - 1),
        `rgba(18,12,30,${(0.46 * alMul).toFixed(2)})`,
      ],
    ];
    for (const [brx, bry, col] of bands) {
      vCtx.fillStyle = col;
      for (let dy = -bry; dy <= bry; dy++) {
        const ny = dy / Math.max(1, bry + 0.35);
        const span = Math.round(brx * Math.sqrt(Math.max(0, 1 - ny * ny)));
        if (span > 0) vCtx.fillRect(icx - span, icy + dy, span * 2, 1);
      }
    }
    vCtx.restore();
  }

  function drawHeavyCarvedToken(
    vCtx: CanvasRenderingContext2D,
    unit: CombatVisualUnit,
    cx: number,
    groundY: number,
    curHp: number,
    curShield: number,
    curVehicle: number,
    pal: Hd2dPalette,
    opts: TokenDrawOpts,
  ): void {
    const narrow = Boolean(opts.compact);
    const isColossal = !unit.isSwarm && unit.sizeClass === "colossal";
    const isCompact = !unit.isSwarm && unit.sizeClass === "compact";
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
    const th = narrow
      ? isColossal
        ? 40
        : isCompact
          ? 34
          : 36
      : isColossal
        ? 46
        : isCompact
          ? 34
          : 40;
    const baseThick = narrow ? (isColossal ? 4 : 3) : isColossal ? 5 : 4;
    const sideThick = narrow ? 2 : isColossal ? 4 : 3;
    const hitFlash = Boolean(opts.hitFlash);
    const isActive = Boolean(opts.isActive);
    const isDowned = Boolean(opts.isDowned) || (curHp <= 0 && unit.zeroHpBehavior === "downed");
    let ditherLv = typeof opts.ditherLv === "number" ? opts.ditherLv : 16;
    if (curHp <= 0 && ditherLv >= 16) ditherLv = isDowned ? 9 : 13;
    if (ditherLv <= 0) return;
    const airOffset =
      unit.altitude === "airborne" && curHp > 0 && !isDowned
        ? -9 + Math.round(Math.sin((opts.tSec ?? 0) * 4.5 + (unit.seed & 7)) * 2)
        : 0;
    const liftY = Math.round((opts.liftY ?? 0) + airOffset);
    const breath = Math.round(opts.breath ?? 0);
    const tone = K.getTone(pal, unit.toneKey);
    const hpPct = K.clamp(curHp / Math.max(1, unit.maxHp), 0, 1);
    const f = unit.frame;
    const isFoe = unit.side === "foe";
    const mat = resolveStandeeMat(unit, pal, opts);
    const outCol = mat.outline || pal.OUTLINE.ink || pal.K0;
    const flashCol = opts.flashHex || pal.K3;

    if (ditherLv >= 8) {
      drawStandeeContactShadow(vCtx, cx + (isFoe ? 1 : -1), groundY, (tw + sideThick) * 0.5, liftY);
    }

    const x = Math.round(cx - tw / 2);
    const y = Math.round(groundY - th - baseThick + liftY + (isDowned ? 3 : 0));
    const slotW = 22;
    const slotH = 22;
    const slotX = Math.round(cx - slotW / 2);
    const slotY = y + (narrow ? (isColossal ? 3 : 2) : isColossal ? 5 : 3);

    if (ditherLv < 16) {
      if (isDowned) {
        const shiftX = narrow ? (isFoe ? 2 : -2) : isFoe ? 4 : -4;
        const baseBot = Math.round(groundY);
        const splitY = y + Math.round(th * 0.54);
        const lowH = Math.max(8, baseBot - splitY);
        vCtx.fillStyle = outCol;
        vCtx.fillRect(x - 1, splitY, tw + 2, lowH + 1);
        vCtx.fillStyle = mat.shade;
        vCtx.fillRect(x, splitY + 1, tw, lowH - 1);
        vCtx.fillStyle = mat.body;
        vCtx.fillRect(x + 1, splitY + 2, tw - 2, Math.max(2, lowH - 4));
        vCtx.fillStyle = mat.bevel;
        vCtx.fillRect(x + 1, splitY + 1, tw - 2, 1);

        const ux = x + shiftX;
        const uy = y + 6;
        const upH = Math.max(10, splitY - 3 - uy);
        vCtx.fillStyle = outCol;
        vCtx.fillRect(ux - 1, uy - 1, tw + 2, upH + 2);
        vCtx.fillStyle = mat.body;
        vCtx.fillRect(ux, uy, tw, upH);
        vCtx.fillStyle = mat.shade;
        vCtx.fillRect(ux + 1, uy + 2, tw - 2, Math.max(2, upH - 3));
        vCtx.fillStyle = outCol;
        vCtx.fillRect(ux, uy, 4, 3);
        vCtx.fillRect(ux + tw - 3, uy, 3, 2);
        vCtx.fillStyle = mat.trim;
        vCtx.fillRect(ux + 4, uy, tw - 7, 1);
        vCtx.fillStyle = mat.slot;
        vCtx.fillRect(slotX + shiftX, slotY + 4, slotW, Math.max(6, Math.min(slotH, upH - 4)));

        const bkDown = lookupSpriteBankEntry(unit.name, opts.scopeId);
        if (bkDown && Array.isArray(opts.bankOverlays)) {
          opts.bankOverlays.push({
            entry: bkDown,
            slotX: slotX + 1 + shiftX,
            slotY: slotY + 5,
            isFoe,
            hitFlash: false,
            downed: true,
            breath: 0,
            strikeKick: 0,
            tone,
          });
        } else {
          K.drawPortrait20(
            vCtx,
            unit.portrait,
            slotX + 1 + shiftX,
            slotY + 5,
            isFoe,
            pal,
            tone,
            { ditherLv: 7, hitFlash: false, glintPulse: false, isFoe },
            unit.archetype,
          );
        }

        K.drawJaggedLine(
          vCtx,
          ux - 1,
          splitY - 2,
          ux + tw,
          splitY - 5,
          5,
          2,
          unit.seed ^ 0xdead,
          outCol,
          3,
        );
        K.drawJaggedLine(
          vCtx,
          ux,
          splitY - 3,
          ux + tw - 1,
          splitY - 6,
          5,
          2,
          unit.seed ^ 0xdead,
          pal.RED.mid,
          1,
        );
        const chips: readonly (readonly [number, number])[] = [
          [-12, -2],
          [11, -1],
          [-5, 0],
          [8, -2],
        ];
        for (const [oxChip, oyChip] of chips) {
          vCtx.fillStyle = outCol;
          vCtx.fillRect(Math.round(cx) + oxChip - 1, baseBot + oyChip - 1, 4, 3);
          vCtx.fillStyle = mat.bevel;
          vCtx.fillRect(Math.round(cx) + oxChip, baseBot + oyChip, 2, 1);
        }
        const tagW = 24;
        const tagX = Math.round(cx - tagW / 2);
        const tagY = baseBot - 9;
        vCtx.fillStyle = outCol;
        vCtx.fillRect(tagX - 1, tagY - 1, tagW + 2, 9);
        vCtx.fillStyle = pal.RED.dark;
        vCtx.fillRect(tagX, tagY, tagW, 7);
        vCtx.fillStyle = pal.RED.mid;
        vCtx.fillRect(tagX, tagY, tagW, 1);
        vCtx.fillRect(tagX, tagY + 6, tagW, 1);
        K.drawPixelText(vCtx, "DOWN", cx, tagY + 3.5, pal.K3, pal.RED.hi, outCol, 1, "center");
        return;
      }

      const frac = ditherLv / 16;
      const crumbleH = Math.max(2, Math.round((th + baseThick) * frac));
      const topCut = y + th + baseThick - crumbleH;
      K.fillBayer(vCtx, x, topCut, tw, crumbleH, ditherLv, mat.body);
      K.fillBayer(
        vCtx,
        x + 1,
        topCut,
        tw - 2,
        Math.min(3, crumbleH),
        Math.min(14, ditherLv + 3),
        mat.trimHi,
      );
      const rng = K.makeRng((unit.seed ^ 0x4f1a) >>> 0);
      for (let c = 0; c < 8; c++) {
        const rise = (1 - frac) * (10 + rng() * 14);
        const px = Math.round(x + 2 + rng() * (tw - 4) + (rng() - 0.5) * (1 - frac) * 14);
        const py = Math.round(topCut - rise + (c % 2 === 0 ? 4 : -2));
        vCtx.fillStyle = outCol;
        vCtx.fillRect(px - 1, py - 1, 3, 3);
        vCtx.fillStyle = c % 3 === 0 ? tone.hi : mat.bevel;
        vCtx.fillRect(px, py, c % 2 === 0 ? 2 : 1, 1);
      }
      return;
    }

    if (unit.isSwarm && curHp > 0) {
      const liveCount = Math.max(1, Math.ceil(hpPct * Math.max(3, unit.countMax)));
      const stackLayers = liveCount >= 4 ? 3 : liveCount === 3 ? 2 : liveCount === 2 ? 1 : 0;
      const sDir = isFoe ? 1 : -1;
      const isOrdered = unit.stackStyle === "ordered";
      const isCollapsed = unit.swarmState === "collapsed" || hpPct <= 0.35;
      const spreadX = narrow ? (isCollapsed ? 3 : 2) : isCollapsed ? 5 : isOrdered ? 3 : 4;
      const spreadY = isOrdered ? 2 : 1;

      const casP = opts.casualtyAnimP ?? 0;
      if (casP > 0 && casP < 1 && (opts.casualtyCount ?? 0) > 0) {
        const dropX = Math.round(x + sDir * ((stackLayers + 1) * spreadX + 3 + casP * 10));
        const dropY = Math.round(y - 2 + casP * casP * 14);
        const dLv = Math.max(1, Math.round((1 - casP) * 14));
        K.fillBayer(vCtx, dropX, dropY, tw - 2, th - 2, dLv, mat.body);
        K.fillBayer(vCtx, dropX + 1, dropY + 1, tw - 4, 2, dLv, tone.mid);
      }
      if (!hitFlash) {
        for (let l = stackLayers; l >= 1; l--) {
          const jx = isOrdered ? 0 : ((unit.seed + l * 17) % 3) - 1;
          const jy = isOrdered ? 0 : l % 2 === 0 ? 2 : -1;
          const ox = x + sDir * (l * spreadX + 1) + jx;
          const oy = y - l * spreadY + jy + (isCollapsed && l >= 2 ? 2 : 0);
          vCtx.fillStyle = outCol;
          vCtx.fillRect(ox - 1, oy - 1, tw + 2, th + 2);
          vCtx.fillStyle = mat.shade;
          vCtx.fillRect(ox, oy, tw, th);
          vCtx.fillStyle = mat.body;
          vCtx.fillRect(ox + 1, oy + 1, tw - 2, Math.max(2, th - 3));
          vCtx.fillStyle = isOrdered ? (isFoe ? tone.mid : mat.trimHi) : mat.bevel;
          vCtx.fillRect(ox, oy, tw, 1);
          vCtx.fillRect(isFoe ? ox + tw - 1 : ox, oy, 1, th);
        }
        if (isOrdered && !isCollapsed) {
          const fx = isFoe ? x + tw + 1 : x - 4;
          const fy = y - 8;
          vCtx.fillStyle = outCol;
          vCtx.fillRect(fx, fy, 2, 10);
          vCtx.fillStyle = mat.trimHi;
          vCtx.fillRect(fx, fy + 1, 1, 8);
          vCtx.fillStyle = tone.mid;
          vCtx.fillRect(isFoe ? fx - 5 : fx + 2, fy + 1, 5, 4);
          vCtx.fillStyle = tone.hi;
          vCtx.fillRect(isFoe ? fx - 4 : fx + 2, fy + 1, 4, 1);
        }
      }
    }

    const sideX = isFoe ? x + tw : x - sideThick;
    vCtx.fillStyle = outCol;
    vCtx.fillRect(Math.min(x, sideX) - 1, y - 1, tw + sideThick + 2, th + baseThick + 2);
    if (!hitFlash) {
      vCtx.fillStyle = mat.shade;
      vCtx.fillRect(sideX, y + 1, sideThick, th + baseThick - 1);
      vCtx.fillStyle = mat.body;
      vCtx.fillRect(sideX + (isFoe ? 0 : 1), y + 2, Math.max(1, sideThick - 1), th - 2);
      vCtx.fillStyle = mat.bevel;
      vCtx.fillRect(sideX, y + 1, sideThick, 1);
    }
    const baseY = y + th;
    vCtx.fillStyle = hitFlash ? flashCol : mat.shade;
    vCtx.fillRect(x, baseY, tw, baseThick);
    if (!hitFlash) {
      vCtx.fillStyle = mat.bevel;
      vCtx.fillRect(x, baseY, tw, 1);
      if (baseThick >= 3) {
        vCtx.fillStyle = mat.body;
        vCtx.fillRect(x + 1, baseY + 1, tw - 2, baseThick - 2);
        for (let bx = 2; bx < tw - 2; bx += 4) {
          vCtx.fillStyle = mat.trim;
          vCtx.fillRect(x + bx, baseY + 1, 2, 1);
        }
      }
    }

    const hiEdge = hitFlash ? flashCol : isActive ? tone.hi : mat.trimHi;
    const midEdge = hitFlash ? flashCol : isActive ? tone.mid : mat.trim;
    vCtx.fillStyle = hitFlash ? flashCol : mat.body;
    vCtx.fillRect(x, y, tw, th);
    if (!hitFlash) {
      vCtx.fillStyle = mat.bevel;
      vCtx.fillRect(x + 1, y + 1, tw - 2, 2);
      vCtx.fillStyle = mat.shade;
      vCtx.fillRect(x + 1, y + th - 4, tw - 2, 3);
      vCtx.fillStyle = mat.shade;
      vCtx.fillRect(isFoe ? x + 1 : x + tw - 2, y + 2, 1, th - 4);
      if (f.chamfer === 1) {
        vCtx.fillStyle = outCol;
        vCtx.fillRect(x, y, 2, 2);
        vCtx.fillRect(x + tw - 2, y, 2, 2);
        vCtx.fillStyle = hiEdge;
        vCtx.fillRect(x + 2, y, tw - 4, 1);
        vCtx.fillRect(x, y + 2, 1, th - 2);
        vCtx.fillStyle = midEdge;
        vCtx.fillRect(x + 2, y + 1, tw - 4, 1);
        vCtx.fillRect(x + tw - 1, y + 2, 1, th - 2);
        vCtx.fillRect(x, y + th - 1, tw, 1);
      } else if (f.chamfer === 2) {
        vCtx.fillStyle = outCol;
        vCtx.fillRect(x + 5, y - 2, tw - 10, 2);
        vCtx.fillStyle = hiEdge;
        vCtx.fillRect(x + 6, y - 1, tw - 12, 1);
        vCtx.fillStyle = hiEdge;
        vCtx.fillRect(x, y, tw, 1);
        vCtx.fillRect(x, y, 1, th);
        vCtx.fillStyle = midEdge;
        vCtx.fillRect(x + 1, y + 1, tw - 2, 1);
        vCtx.fillRect(x + tw - 1, y, 1, th);
        vCtx.fillRect(x, y + th - 1, tw, 1);
      } else if (f.chamfer === 3) {
        vCtx.fillStyle = hiEdge;
        vCtx.fillRect(x, y, tw, 1);
        vCtx.fillRect(x, y, 1, th - 3);
        vCtx.fillStyle = midEdge;
        vCtx.fillRect(x + tw - 1, y, 1, th - 3);
        vCtx.fillRect(x + 2, y + th - 1, tw - 4, 1);
        vCtx.fillStyle = outCol;
        vCtx.fillRect(x, y + th - 2, 2, 2);
        vCtx.fillRect(x + tw - 2, y + th - 2, 2, 2);
      } else if (f.chamfer === 4) {
        vCtx.fillStyle = hiEdge;
        vCtx.fillRect(x + 3, y, tw - 6, 1);
        vCtx.fillRect(x, y + 3, 1, th - 6);
        vCtx.fillStyle = midEdge;
        vCtx.fillRect(x + tw - 1, y + 3, 1, th - 6);
        vCtx.fillRect(x + 3, y + th - 1, tw - 6, 1);
        for (let sy = y + 7; sy < y + 22; sy += 4) {
          vCtx.fillStyle = outCol;
          vCtx.fillRect(x + 1, sy, 2, 1);
          vCtx.fillRect(x + tw - 3, sy, 2, 1);
        }
      } else {
        vCtx.fillStyle = hiEdge;
        vCtx.fillRect(x, y, tw, 1);
        vCtx.fillRect(x, y, 1, th);
        vCtx.fillStyle = midEdge;
        vCtx.fillRect(x + 1, y + 1, tw - 2, 1);
        vCtx.fillRect(x + tw - 1, y, 1, th);
        vCtx.fillRect(x, y + th - 1, tw, 1);
      }
      vCtx.fillStyle = outCol;
      vCtx.fillRect(x + 1, y + 1, 2, 2);
      vCtx.fillRect(x + tw - 3, y + 1, 2, 2);
      vCtx.fillStyle = hiEdge;
      vCtx.fillRect(x + 1, y + 1, 1, 1);
      vCtx.fillRect(x + tw - 3, y + 1, 1, 1);
      if (f.crown === 2) {
        vCtx.fillStyle = outCol;
        vCtx.fillRect(x + 7, y - 4, tw - 14, 4);
        vCtx.fillStyle = mat.trim;
        vCtx.fillRect(x + 8, y - 2, tw - 16, 2);
        vCtx.fillStyle = tone.hi;
        vCtx.fillRect(Math.round(cx) - 1, y - 4, 2, 3);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(Math.round(cx) - 1, y - 4, 1, 1);
      }
    }

    if (!hitFlash) {
      vCtx.fillStyle = outCol;
      vCtx.fillRect(slotX, slotY, slotW, slotH);
      vCtx.fillStyle = mat.slot;
      vCtx.fillRect(slotX + 1, slotY + 1, slotW - 2, slotH - 2);
      vCtx.fillStyle = outCol;
      vCtx.fillRect(slotX + 1, slotY + 1, slotW - 2, 1);
      vCtx.fillStyle = mat.bevel;
      vCtx.fillRect(slotX + 1, slotY + slotH - 1, slotW - 1, 1);
    }
    const bkLive = lookupSpriteBankEntry(unit.name, opts.scopeId);
    if (bkLive && Array.isArray(opts.bankOverlays)) {
      opts.bankOverlays.push({
        entry: bkLive,
        slotX: slotX + 1,
        slotY: slotY + 1 + (unit.archetype === "slime" ? 0 : breath),
        isFoe,
        hitFlash,
        downed: false,
        breath,
        isActive,
        strikeKick: opts.strikeKick ?? 0,
        tone,
      });
    } else {
      K.drawPortrait20(
        vCtx,
        unit.portrait,
        slotX + 1,
        slotY + 1 + (unit.archetype === "slime" ? 0 : breath),
        isFoe,
        pal,
        tone,
        { ditherLv: 16, hitFlash, glintPulse: opts.glintPulse, breath: breath !== 0, isFoe },
        unit.archetype,
      );
    }

    if (
      !hitFlash &&
      typeof opts.healSweepP === "number" &&
      opts.healSweepP >= 0 &&
      opts.healSweepP <= 1
    ) {
      const sweepTone = opts.healTone ?? pal.GREEN;
      const sy = Math.round(K.lerp(slotY + slotH - 4, slotY + 1, K.easeOutCubic(opts.healSweepP)));
      vCtx.fillStyle = outCol;
      vCtx.fillRect(slotX + 1, sy + 4, slotW - 2, 1);
      vCtx.fillStyle = sweepTone.mid;
      vCtx.fillRect(slotX + 1, sy + 2, slotW - 2, 2);
      vCtx.fillStyle = sweepTone.hi;
      vCtx.fillRect(slotX + 1, sy + 1, slotW - 2, 1);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(slotX + 1, sy, slotW - 2, 1);
    }

    const beamY = slotY + slotH + 1;
    if (!hitFlash && beamY + 6 < y + th) {
      vCtx.fillStyle = outCol;
      vCtx.fillRect(x + 2, beamY, tw - 4, 2);
      vCtx.fillStyle = mat.trim;
      vCtx.fillRect(x + 3, beamY, tw - 6, 1);
      const barX = x + 3;
      const barY = beamY + 3;
      const barW = tw - 6;
      const barH = 4;
      vCtx.fillStyle = outCol;
      vCtx.fillRect(barX, barY, barW, barH);
      const segs = isColossal ? 7 : isCompact ? 5 : 6;
      const lit = Math.ceil(hpPct * segs);
      const hpHi = isFoe
        ? pal.RED.hi
        : hpPct <= 0.35
          ? pal.RED.hi
          : hpPct <= 0.65
            ? pal.GOLD.hi
            : pal.GREEN.hi;
      const hpMid = isFoe
        ? pal.RED.mid
        : hpPct <= 0.35
          ? pal.RED.mid
          : hpPct <= 0.65
            ? pal.GOLD.mid
            : pal.GREEN.mid;
      for (let s = 0; s < segs; s++) {
        const sx0 = barX + 1 + s * 4;
        if (sx0 + 3 <= barX + barW) {
          vCtx.fillStyle = s < lit ? hpHi : mat.shade;
          vCtx.fillRect(sx0, barY + 1, 3, 1);
          vCtx.fillStyle = s < lit ? hpMid : mat.shade;
          vCtx.fillRect(sx0, barY + 2, 3, 2);
        }
      }
      if (curShield > 0) {
        const shLit = Math.min(segs, Math.ceil(curShield / 5));
        for (let s = 0; s < shLit; s++) {
          vCtx.fillStyle = pal.CYAN.hi;
          vCtx.fillRect(barX + 1 + s * 4, barY, 3, 1);
        }
      }
      if (curVehicle > 0) {
        const vhLit = Math.min(segs, Math.ceil(curVehicle / 6));
        for (let s = 0; s < vhLit; s++) {
          vCtx.fillStyle = pal.GOLD.hi;
          vCtx.fillRect(barX + 1 + s * 4, barY + 2, 3, 1);
        }
      }
      if (curHp > 0 && hpPct <= 0.55) {
        K.drawJaggedLine(vCtx, x + 3, y + 4, x + 16, y + 19, 4, 2, unit.seed ^ 0x311, outCol, 1);
        K.drawJaggedLine(
          vCtx,
          x + 4,
          y + 4,
          x + 17,
          y + 19,
          4,
          2,
          unit.seed ^ 0x311,
          mat.trimHi,
          1,
        );
      }
      if (curHp > 0) {
        const stList = Array.isArray(unit.statuses) ? unit.statuses : [];
        const dotSt = stList.find((s) => s.kind === "dot");
        const ccSt = stList.find((s) => s.kind === "cc");
        const buffSt = stList.find((s) => s.kind === "buff");
        const pulse = Math.floor((opts.tSec ?? 0) * 5) % 2;
        if (dotSt) {
          const dTone = K.getTone(pal, dotSt.toneKey || "RED");
          for (let k = 0; k < 2; k++) {
            const phase = ((opts.tSec ?? 0) * 1.8 + k * 0.5 + (unit.seed & 7) * 0.1) % 1;
            const px = x + (k === 0 ? 4 : tw - 6);
            const py = Math.round(y + th - 10 - phase * 18);
            vCtx.fillStyle = outCol;
            vCtx.fillRect(px - 1, py - 1, 3, 3);
            vCtx.fillStyle = phase < 0.45 ? dTone.hi : dTone.mid;
            vCtx.fillRect(px, py, 1, 1);
          }
        }
        if (ccSt) {
          const cTone = K.getTone(pal, ccSt.toneKey || "GOLD");
          const cx0 = Math.round(cx);
          const cy0 = y - 5 + pulse;
          vCtx.fillStyle = outCol;
          vCtx.fillRect(cx0 - 4, cy0 - 1, 9, 3);
          vCtx.fillRect(cx0 - 1, cy0 - 3, 3, 7);
          vCtx.fillStyle = cTone.hi;
          vCtx.fillRect(cx0 - 3, cy0, 7, 1);
          vCtx.fillRect(cx0, cy0 - 2, 1, 5);
          vCtx.fillStyle = pal.K3;
          vCtx.fillRect(cx0, cy0, 1, 1);
        } else if (unit.hasDebuff) {
          const dx0 = x + tw - 6;
          const dy0 = y + 2 + pulse;
          vCtx.fillStyle = outCol;
          vCtx.fillRect(dx0 - 1, dy0 - 1, 7, 5);
          vCtx.fillStyle = pal.VIOLET.hi;
          vCtx.fillRect(dx0, dy0, 5, 1);
          vCtx.fillRect(dx0 + 1, dy0 + 1, 3, 1);
          vCtx.fillRect(dx0 + 2, dy0 + 2, 1, 1);
        }
        if (buffSt && !unit.baselineLow) {
          const bx0 = x + 1;
          const by0 = y + 2 - pulse;
          vCtx.fillStyle = outCol;
          vCtx.fillRect(bx0 - 1, by0 - 1, 7, 5);
          vCtx.fillStyle = pal.GOLD.hi;
          vCtx.fillRect(bx0 + 2, by0, 1, 1);
          vCtx.fillRect(bx0 + 1, by0 + 1, 3, 1);
          vCtx.fillRect(bx0, by0 + 2, 5, 1);
        }
      }
      if (curHp > 0 && (unit.baselineLow || hpPct <= 0.3)) {
        const blink = Math.floor((opts.tSec ?? 0) * 6) % 2 === 0;
        vCtx.fillStyle = outCol;
        vCtx.fillRect(x - 1, y - 1, 6, 7);
        vCtx.fillStyle = blink ? pal.RED.hi : pal.RED.dark;
        vCtx.fillRect(x, y, 4, 5);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(x + 1, y + 1, 2, 2);
        vCtx.fillRect(x + 1, y + 4, 2, 1);
      }
    }
  }

  function drawGroundScars(
    vCtx: CanvasRenderingContext2D,
    data: CombatNormalizedData,
    rawIdx: number,
    beatT: number,
    allyPos: readonly UnitPosition[],
    foePos: readonly UnitPosition[],
    pal: Hd2dPalette,
  ): void {
    const evs = data.timeline.events;
    for (let i = Math.max(0, rawIdx - 1); i <= Math.min(evs.length - 1, rawIdx); i++) {
      const b = evs[i];
      if (!b) continue;
      if (
        b.isSelf ||
        b.isAssist ||
        b.isDotTick ||
        b.outcome === "miss" ||
        b.outcome === "fumble" ||
        b.fullAbsorb ||
        !b.intensity.scar
      ) {
        continue;
      }
      const hc = b.recipe.cadence.hitCut;
      if (i === rawIdx && beatT < hc) continue;
      const ageBeats = rawIdx - i + (i === rawIdx ? beatT - hc : beatT);
      if (ageBeats > 1.7) continue;
      const dither = Math.round(K.clamp(1 - ageBeats / 1.7, 0.15, 1) * 12);
      const posList = b.targetSide === "foe" ? foePos : allyPos;
      for (const ti of b.targetIdxs) {
        const p = posList[ti];
        if (p) K.fillBayer(vCtx, p.x - 12, p.y - 2, 24, 4, dither, pal.K0);
      }
    }
  }

  function drawFieldHazards(
    vCtx: CanvasRenderingContext2D,
    hazards: readonly CombatFieldHazard[],
    allyPos: readonly UnitPosition[],
    foePos: readonly UnitPosition[],
    tSec: number,
    pal: Hd2dPalette,
    layer: "back" | "front" = "back",
  ): void {
    if (!hazards || hazards.length === 0) return;
    for (const hz of hazards) {
      const list = hz.targetSide === "ally" ? allyPos : foePos;
      const pos = list[hz.targetIdx] ?? list[0];
      if (!pos) continue;
      const cx = pos.x;
      const gy = pos.y;
      const ph = tSec * 4.5 + hz.bornBeat * 2.1;
      if (hz.kind === "smoke" && layer === "front") {
        for (let k = -1; k <= 1; k++) {
          K.drawDitheredCloud(
            vCtx,
            cx + Math.round(k * 9 + Math.sin(ph + k) * 2.5),
            gy - 10 - Math.abs(k) * 3,
            9 + (k === 0 ? 3 : 0),
            0.72,
            pal.K2,
            pal.K1,
          );
        }
      } else if (hz.kind === "fire_zone" && layer === "back") {
        K.fillBayer(vCtx, cx - 18, gy - 2, 36, 4, 10, pal.RED.dark);
        for (let k = -2; k <= 2; k++) {
          const fx = cx + k * 7;
          const fh = 4 + Math.floor((Math.sin(ph * 2.2 + k * 1.9) + 1) * 3.5);
          vCtx.fillStyle = pal.RED.mid;
          vCtx.fillRect(fx - 1, gy - fh, 3, fh);
          vCtx.fillStyle = pal.GOLD.hi;
          vCtx.fillRect(fx, gy - fh + 1, 1, Math.max(1, fh - 2));
        }
      } else if (hz.kind === "toxic_zone" && layer === "back") {
        K.fillBayer(vCtx, cx - 17, gy - 2, 34, 4, 11, pal.GREEN.dark);
      } else if (hz.kind === "trap" && layer === "back") {
        const tx = cx + (hz.targetSide === "foe" ? -10 : 10);
        const ty = gy - 1;
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(tx - 6, ty - 2, 12, 4);
        vCtx.fillStyle = pal.K2;
        vCtx.fillRect(tx - 5, ty - 1, 10, 2);
        vCtx.fillStyle = Math.floor(tSec * 5) % 2 === 0 ? pal.RED.hi : pal.RED.dark;
        vCtx.fillRect(tx - 1, ty - 2, 2, 2);
      }
    }
  }

  const clearCqCache = (): void => {
    K.releaseCanvas(cqScratchCv);
    cqScratchCv = null;
    cqScratchImgData = null;
    cqScratchW = 0;
    cqScratchH = 0;
    if (cqAssetRenderer) {
      try {
        cqAssetRenderer.dispose();
      } catch {
        // Ignore dispose errors
      }
      cqAssetRenderer = null;
    }
  };

  return {
    drawCqRigAssetOnMain,
    drawCustomWeaponOverlay,
    drawCustomVfxOverlay,
    getActiveSpriteScope,
    lookupSpriteBankEntry,
    resolveStandeeMat,
    drawStandeeContactShadow,
    drawHeavyCarvedToken,
    drawGroundScars,
    drawFieldHazards,
    clearCqCache,
  };
}

export type CombatTokenPainter = ReturnType<typeof createCombatTokenPainter>;

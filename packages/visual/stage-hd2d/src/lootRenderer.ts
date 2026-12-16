import type {
  CqPixelRenderer,
  CqRig,
  Hd2dPalette,
  StageMetrics,
  ToneKey,
  ToneRamp,
  WorldAdapterRegistry,
} from "@mvu/pixel-core";
import { createRenderer } from "@mvu/pixel-core";
import type { StageDomainProjectionAdapter, StageMetricPill, StageMetricTone } from "@mvu/protocol";
import { createCharacterRenderer } from "./characterRenderer.js";
import type { ActorPose, NoncombatActorHelper } from "./noncombatActorHelper.js";
import { createNoncombatActorHelper } from "./noncombatActorHelper.js";
import type {
  LootStageData,
  NoncombatFloorCtx,
  NoncombatHeroUnit,
  NoncombatSceneInput,
} from "./noncombatParser.js";
import { createNoncombatParser } from "./noncombatParser.js";
import type { SpriteBankAdapter, StageCanvasKernel } from "./types.js";

/* ==================== L2b · LOOT_MODULE (v1.1.0-loot-worldpack) ==================== */

export const LOOT_MODULE_VER = "1.1.0-loot-worldpack";

export interface LootRenderRect {
  readonly w: number;
  readonly h: number;
}

export interface LootFxState {
  readonly pal?: Hd2dPalette;
  readonly paletteId?: string;
  readonly metrics?: StageMetrics;
}

export interface LootTrigger {
  readonly id: string;
  readonly atMs: number;
  readonly stopMs: number;
  readonly invMs: number;
  readonly type: "level_up" | "settlement" | "loot_reveal";
}

export interface LootRenderResult {
  readonly active: boolean;
  readonly mode: "lvup" | "settlement" | "loot";
}

export interface LootRenderer {
  readonly MODULE_VER: string;
  normalizeData(
    kind: string,
    parsed?: Readonly<Record<string, unknown>>,
    scene?: NoncombatSceneInput,
    floorCtx?: NoncombatFloorCtx,
  ): LootStageData;
  getDurationMs(stageData: LootStageData | null | undefined): number;
  getPreviewMs(stageData: LootStageData | null | undefined, durMs?: number): number;
  getTriggers(stageData: LootStageData | null | undefined): LootTrigger[];
  renderFrame(
    ctx: CanvasRenderingContext2D,
    vCanvas: HTMLCanvasElement,
    rect: LootRenderRect,
    simMs: number,
    durMs: number | undefined,
    stageData: LootStageData,
    fxState?: LootFxState | null,
  ): LootRenderResult;
  clearCache(): void;
  setProjectionAdapter?(adapter?: StageDomainProjectionAdapter): void;
}

interface CustomItemOverlay {
  readonly rig: CqRig;
  readonly ix: number;
  readonly iy: number;
  readonly slotS: number;
  readonly iconKey: string;
  readonly qTone: ToneRamp;
}

interface MainActorJob {
  readonly vx: number;
  readonly vy: number;
  readonly maxVxRight: number;
  readonly pose: ActorPose;
  readonly toneKey: ToneKey;
}

const DEFAULT_HERO: NoncombatHeroUnit = {
  id: "hero",
  name: "Hero",
  side: "ally",
  isHero: true,
  archetype: "human",
  seed: 1,
};

function formatHeadlinePill(pill: StageMetricPill): string {
  const valTxt = pill.displayText ?? `${pill.value > 0 ? "+" : ""}${pill.value}${pill.unit ?? ""}`;
  return `${pill.label} ${valTxt}`.trim();
}

function resolvePillToneKey(tone?: StageMetricTone): ToneKey {
  if (tone === "danger") return "RED";
  if (tone === "success") return "GREEN";
  if (tone === "accent") return "VIOLET";
  if (tone === "warning" || tone === "primary") return "GOLD";
  return "CYAN";
}

export function createLootRenderer(
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  spriteBank?: SpriteBankAdapter | null,
  actorHelper?: NoncombatActorHelper | null,
  projectionAdapter?: StageDomainProjectionAdapter,
): LootRenderer {
  const parser = createNoncombatParser(kernel, worldAdapters, projectionAdapter);
  const ownedCharRenderer = actorHelper
    ? null
    : createCharacterRenderer(kernel, worldAdapters, spriteBank);
  const helper: NoncombatActorHelper =
    actorHelper || createNoncombatActorHelper(kernel, worldAdapters, spriteBank, ownedCharRenderer);

  let lootRigRenderer: CqPixelRenderer | null = null;
  let lootScratchCv: HTMLCanvasElement | null = null;
  let lootImgData: ImageData | null = null;
  let lootW = 0;
  let lootH = 0;

  function drawCustomItemRig(
    ctx: CanvasRenderingContext2D,
    rig: CqRig,
    x: number,
    y: number,
    boxSize: number,
  ): boolean {
    if (!rig || !ctx) return false;
    if (!lootRigRenderer) lootRigRenderer = createRenderer();
    const res = lootRigRenderer.renderToBuffer(rig, {
      pixelScale: 2,
      outlineMode: rig.outlineMode || "cq02",
      outlineRatio: rig.outlineRatio || 0.2,
    });
    if (!res?.width || !res.height) return false;
    if (!lootScratchCv) lootScratchCv = kernel.createOffscreen(res.width, res.height);
    if (!lootScratchCv) return false;
    if (lootScratchCv.width !== res.width || lootScratchCv.height !== res.height) {
      lootScratchCv.width = res.width;
      lootScratchCv.height = res.height;
    }
    const sCtx = lootScratchCv.getContext("2d");
    if (!sCtx) return false;
    if (!lootImgData || lootW !== res.width || lootH !== res.height) {
      lootImgData = sCtx.createImageData(res.width, res.height);
      lootW = res.width;
      lootH = res.height;
    }
    lootImgData.data.set(res.data);
    sCtx.putImageData(lootImgData, 0, 0);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      lootScratchCv,
      0,
      0,
      res.width,
      res.height,
      Math.round(x),
      Math.round(y),
      Math.round(boxSize),
      Math.round(boxSize),
    );
    ctx.restore();
    return true;
  }

  function normalizeData(
    kind: string,
    parsed?: Readonly<Record<string, unknown>>,
    scene?: NoncombatSceneInput,
    floorCtx?: NoncombatFloorCtx,
  ): LootStageData {
    return parser.normalizeLootScene(kind, parsed, scene, floorCtx);
  }

  function getDurationMs(stageData: LootStageData | null | undefined): number {
    return stageData?.timeline?.durationMs || 1850;
  }

  function getPreviewMs(stageData: LootStageData | null | undefined, durMs?: number): number {
    return Math.round((durMs || getDurationMs(stageData)) * 0.78);
  }

  function getTriggers(stageData: LootStageData | null | undefined): LootTrigger[] {
    const d = stageData?.delta;
    return [
      {
        id: "loot_0",
        atMs: 520,
        stopMs: d?.mode === "lvup" ? 54 : 24,
        invMs: 0,
        type: d?.mode === "lvup" ? "level_up" : d?.isSettlement ? "settlement" : "loot_reveal",
      },
    ];
  }

  function renderFrame(
    ctx: CanvasRenderingContext2D,
    vCanvas: HTMLCanvasElement,
    rect: LootRenderRect,
    simMs: number,
    durMs: number | undefined,
    stageData: LootStageData,
    fxState?: LootFxState | null,
  ): LootRenderResult {
    const pal = worldAdapters.getEffectivePalette(fxState?.pal || kernel.getPal());
    const palId = fxState?.paletteId || kernel.prefs.paletteId || "octopath_hd2d";
    const vw = vCanvas.width || 160;
    const vh = vCanvas.height || 48;
    const vCtx = vCanvas.getContext("2d");
    const c = stageData.context;
    const d = stageData.delta;
    const mode = d.mode || "loot";
    if (!vCtx) {
      return { active: simMs < (durMs || getDurationMs(stageData)), mode };
    }

    const hero = stageData.roster.allies[0] || DEFAULT_HERO;
    const p = kernel.clamp(simMs / (durMs || getDurationMs(stageData)), 0, 1);
    const tSec = simMs / 1000;
    const metrics = fxState?.metrics || kernel.computeStageMetrics(rect.w, rect.h, vw, vh);
    const safeBox = metrics.safeBox;

    const footerH = 14;
    const bodyTop = 4;
    const bodyBot = Math.max(bodyTop + 20, vh - footerH - 2);
    const bodyH = bodyBot - bodyTop;

    vCtx.clearRect(0, 0, vw, vh);
    const bg = kernel.getBakedBg(
      vw,
      vh,
      c.biome || "town",
      c.atmo || "day",
      c.indoor || false,
      c.seed || 1,
      pal,
      palId,
    );
    if (bg) vCtx.drawImage(bg, 0, 0);
    else {
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(0, 0, vw, vh);
    }

    const primaryToneKey: ToneKey =
      mode === "lvup" ? "VIOLET" : mode === "settlement" ? "GREEN" : "GOLD";
    const tone = kernel.getTone(pal, primaryToneKey);
    const goldTone = kernel.getTone(pal, "GOLD");
    const cyanTone = kernel.getTone(pal, "CYAN");
    kernel.fillBayer(vCtx, 0, 0, vw, vh, 5, pal.K0);

    let mainActorJob: MainActorJob | null = null;
    const customItemOverlays: CustomItemOverlay[] = [];

    if (mode === "lvup") {
      const beamX = Math.max(safeBox.x0 + 12, Math.round(vw * 0.18));
      const beamW = Math.round((24 + Math.sin(tSec * 6) * 3) * metrics.scale);
      kernel.fillBayer(vCtx, Math.max(0, beamX - Math.round(beamW / 2)), 0, beamW, vh, 7, tone.mid);
      vCtx.fillStyle = tone.hi;
      vCtx.fillRect(beamX - 2, 0, 4, vh);
      if (d.levelUp?.isMilestone) {
        kernel.drawShockRing(
          vCtx,
          beamX,
          Math.round(bodyTop + bodyH * 0.6),
          Math.round(28 * metrics.scale),
          Math.round(14 * metrics.scale),
          p,
          pal,
          goldTone,
        );
      }
      const cardX = Math.max(beamX + 18, Math.round(vw * 0.35));
      const cardW = Math.max(58, vw - cardX - 4);
      const cardH = kernel.clamp(bodyH - 2, 22, 38);
      const cardY = Math.round(bodyTop + (bodyH - cardH) * 0.5);
      const lv = d.levelUp || { fromLvl: 1, toLvl: 2, pb: 2, hpGain: 4, mpGain: 2 };
      kernel.drawBeveledCard(vCtx, cardX, cardY, cardW, cardH, pal, goldTone, {});
      const cardMidX = cardX + Math.round(cardW * 0.5);
      const titleTxt = `LV.${lv.fromLvl} -> LV.${lv.toLvl}`;
      const headlinePills = d.headlineMetrics ?? [];
      const fullSub =
        headlinePills.length > 0
          ? headlinePills.slice(0, 3).map(formatHeadlinePill).join(" ")
          : `PB+${lv.pb} HP+${lv.hpGain} MP+${lv.mpGain}`;
      const subTxt =
        kernel.measurePixelText(fullSub, 1) <= cardW - 6
          ? fullSub
          : headlinePills[0]
            ? formatHeadlinePill(headlinePills[0])
            : `HP+${lv.hpGain} MP+${lv.mpGain}`;
      kernel.drawPixelText(
        vCtx,
        titleTxt,
        cardMidX,
        cardY + Math.round(cardH * 0.32),
        goldTone.hi,
        goldTone.mid,
        pal.K0,
        1,
        "center",
      );
      kernel.drawPixelText(
        vCtx,
        subTxt,
        cardMidX,
        cardY + Math.round(cardH * 0.72),
        pal.K3,
        pal.K2,
        pal.K0,
        1,
        "center",
      );
      mainActorJob = {
        vx: beamX,
        vy: bodyBot,
        maxVxRight: cardX - 4,
        pose: "victory",
        toneKey: "GOLD",
      };
    } else if (mode === "settlement") {
      for (let y = 0; y < vh; y += 4) {
        vCtx.fillStyle = y % 8 === 0 ? pal.K1 : pal.K0;
        vCtx.fillRect(0, y, vw, 1);
      }
      const cardH = Math.max(18, bodyH - 2);
      kernel.drawBeveledCard(vCtx, 6, bodyTop + 1, vw - 12, cardH, pal, tone, {});
      kernel.drawPixelSeal(
        vCtx,
        "OK",
        vw - 22,
        bodyTop + Math.round(cardH * 0.52),
        Math.min(1, p * 1.6),
        pal,
        goldTone,
      );
    } else {
      const heroVx = Math.max(safeBox.x0 + 10, Math.round(vw * 0.16));
      const areaX = Math.max(heroVx + 18, Math.round(vw * 0.32));
      const areaW = Math.max(52, vw - areaX - 4);
      const ease = kernel.easeOutCubic(Math.min(1, p * 1.4));
      const headerY = bodyTop + 4;
      let bx = areaX;
      const headlinePills = d.headlineMetrics ?? [];
      let hasHeaderMetrics = false;
      if (headlinePills.length > 0) {
        for (const pill of headlinePills.slice(0, 3)) {
          const pillTxt = formatHeadlinePill(pill);
          if (!pillTxt || bx + 12 >= vw - 2) break;
          const pTone = kernel.getTone(pal, resolvePillToneKey(pill.tone));
          kernel.drawPixelText(vCtx, pillTxt, bx, headerY, pTone.hi, pTone.mid, pal.K0, 1, "left");
          bx += kernel.measurePixelText(pillTxt, 1) + 8;
          hasHeaderMetrics = true;
        }
      } else {
        const expTxtLong = d.expDelta ? `EXP+${Math.round(d.expDelta * ease)}` : "";
        const goldTxtLong = d.goldDelta
          ? `GOLD${d.goldDelta > 0 ? "+" : ""}${Math.round(d.goldDelta * ease)}`
          : "";
        const needCompactHdr =
          Boolean(expTxtLong && goldTxtLong) &&
          kernel.measurePixelText(expTxtLong, 1) + kernel.measurePixelText(goldTxtLong, 1) + 8 >
            areaW;
        const expTxt = needCompactHdr
          ? d.expDelta
            ? `XP+${Math.round(d.expDelta * ease)}`
            : ""
          : expTxtLong;
        const goldTxt = needCompactHdr
          ? d.goldDelta
            ? `G${d.goldDelta > 0 ? "+" : ""}${Math.round(d.goldDelta * ease)}`
            : ""
          : goldTxtLong;
        if (expTxt) {
          kernel.drawPixelText(
            vCtx,
            expTxt,
            bx,
            headerY,
            cyanTone.hi,
            cyanTone.mid,
            pal.K0,
            1,
            "left",
          );
          bx += kernel.measurePixelText(expTxt, 1) + (needCompactHdr ? 6 : 10);
          hasHeaderMetrics = true;
        }
        if (goldTxt && bx + 16 < vw - 2) {
          kernel.drawPixelText(
            vCtx,
            goldTxt,
            bx,
            headerY,
            goldTone.hi,
            goldTone.mid,
            pal.K0,
            1,
            "left",
          );
          hasHeaderMetrics = true;
        }
      }
      const items = d.itemsGained || [];
      const slotTop = hasHeaderMetrics ? bodyTop + 10 : bodyTop + 3;
      const availH = Math.max(16, bodyBot - slotTop);
      const maxSlots = items.length
        ? Math.min(items.length, areaW < 72 ? 2 : areaW < 104 ? 3 : 4)
        : 0;
      const gap = metrics.isCompact ? 3 : 5;
      const slotS =
        maxSlots > 0
          ? kernel.clamp(
              Math.min(availH, Math.floor((areaW - gap * (maxSlots - 1)) / maxSlots)),
              16,
              28,
            )
          : 20;
      const slotY = Math.round(slotTop + Math.max(0, (availH - slotS) * 0.5));
      items.slice(0, maxSlots).forEach((it, idx) => {
        const ix = areaX + idx * (slotS + gap);
        if (ix + slotS > vw - 2) return;
        const qTone = kernel.getTone(
          pal,
          it.qualityTier >= 3 ? "VIOLET" : it.qualityTier === 2 ? "GOLD" : "CYAN",
        );
        kernel.drawBeveledCard(vCtx, ix, slotY, slotS, slotS, pal, qTone, {});
        if (it.customIconRig) {
          customItemOverlays.push({
            rig: it.customIconRig,
            ix,
            iy: slotY,
            slotS,
            iconKey: it.iconKey || "sword",
            qTone,
          });
        } else {
          const pad = Math.floor((slotS - 16) * 0.5);
          kernel.drawMatrix16(
            vCtx,
            it.iconKey || "sword",
            ix + Math.max(0, pad),
            slotY + Math.max(0, pad),
            pal,
            qTone,
            1,
          );
        }
      });
      mainActorJob = {
        vx: heroVx,
        vy: bodyBot,
        maxVxRight: areaX - 4,
        pose: p > 0.35 ? "victory" : "idle",
        toneKey: "GOLD",
      };
    }

    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(0, vh - footerH, vw, footerH);
    vCtx.fillStyle = tone.mid;
    vCtx.fillRect(0, vh - footerH, vw, 1);

    const sx = rect.w / vw;
    const sy = rect.h / vh;
    const mainBodyH = Math.round(bodyBot * sy);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, rect.w, rect.h);
    ctx.drawImage(vCanvas, 0, 0, rect.w, rect.h);

    if (mainActorJob) {
      helper.drawActorToken(ctx, {
        name: hero.name,
        archetype: hero.archetype,
        seed: hero.seed,
        role: hero.roleText,
        cx: Math.round(mainActorJob.vx * sx),
        cy: Math.round(mainActorJob.vy * sy),
        maxDrawW: Math.min(
          Math.round(rect.w * 0.26),
          Math.max(40, Math.round(mainActorJob.maxVxRight * sx)),
        ),
        maxDrawH: Math.max(44, Math.round(mainBodyH * 0.86)),
        hdMain: true,
        integerSnap: true,
        safeRect: {
          x0: 4,
          y0: 4,
          x1: Math.max(48, Math.round(mainActorJob.maxVxRight * sx)),
          y1: mainBodyH,
        },
        facing: 1,
        pose: mainActorJob.pose,
        tSec,
        pal,
        toneKey: mainActorJob.toneKey,
      });
    }

    if (mode === "loot" && customItemOverlays.length > 0) {
      for (const ov of customItemOverlays) {
        const innerS = Math.max(16, (ov.slotS || 24) - 4);
        const ok = drawCustomItemRig(
          ctx,
          ov.rig,
          (ov.ix + 2) * sx,
          (ov.iy + 2) * sy,
          Math.min(innerS * sx, innerS * sy),
        );
        if (!ok) {
          kernel.drawMatrix16(
            ctx,
            ov.iconKey,
            (ov.ix + 4) * sx,
            (ov.iy + 4) * sy,
            pal,
            ov.qTone,
            Math.max(1, Math.round(sx)),
          );
        }
      }
    }

    const badgeMaxW = Math.floor(rect.w * 0.48);
    if (mode === "lvup" && d.levelUp?.isMilestone)
      kernel.drawCornerBadge(ctx, "MILESTONE", pal, tone, badgeMaxW);
    else if (mode === "settlement")
      kernel.drawCornerBadge(ctx, "SETTLE // RECORD", pal, tone, badgeMaxW);
    else if (mode === "loot") kernel.drawCornerBadge(ctx, "LOOT // DROP", pal, goldTone, badgeMaxW);

    ctx.fillStyle = pal.K3;
    ctx.font =
      (metrics.isCompact ? "bold 10px" : "bold 11px") +
      ' "JetBrains Mono", "PingFang SC", sans-serif';
    ctx.textBaseline = "middle";
    const footMidY = rect.h - Math.round(footerH * sy * 0.48);
    if (mode === "settlement") {
      const rowTxt = (d.rows || [])
        .map((r) => r.v)
        .filter(Boolean)
        .slice(0, 2)
        .join(" | ");
      ctx.fillText(
        String(d.topic || "SETTLEMENT"),
        18,
        Math.round((bodyTop + bodyH * 0.54) * sy),
        Math.max(60, rect.w - 64),
      );
      ctx.fillStyle = tone.hi;
      ctx.font = `${metrics.isCompact ? "9.5px" : "10px"} "JetBrains Mono", "PingFang SC", sans-serif`;
      ctx.fillText(String(rowTxt || ""), 8, footMidY, Math.max(60, rect.w - 16));
    } else {
      const itemNames = (d.itemsGained || []).map((it) => `${it.name}×${it.delta}`).join(" · ");
      ctx.fillText(
        String(itemNames || d.topic || "REWARD"),
        8,
        footMidY,
        Math.max(60, rect.w - 16),
      );
    }
    ctx.restore();

    return { active: simMs < (durMs || getDurationMs(stageData)), mode };
  }

  function clearCache(): void {
    kernel.releaseCanvas(lootScratchCv);
    lootScratchCv = null;
    lootImgData = null;
    lootW = 0;
    lootH = 0;
    if (lootRigRenderer) {
      try {
        lootRigRenderer.dispose();
      } catch {
        // ignore dispose error
      }
      lootRigRenderer = null;
    }
    ownedCharRenderer?.clearCache();
  }

  return {
    MODULE_VER: LOOT_MODULE_VER,
    normalizeData,
    getDurationMs,
    getPreviewMs,
    getTriggers,
    renderFrame,
    clearCache,
    setProjectionAdapter: (adapter?: StageDomainProjectionAdapter) => {
      parser.setProjectionAdapter?.(adapter);
      ownedCharRenderer?.setProjectionAdapter?.(adapter);
    },
  };
}

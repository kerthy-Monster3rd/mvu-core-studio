import type { Hd2dPalette, StageMetrics, WorldAdapterRegistry } from "@mvu/pixel-core";
import type { StageDomainProjectionAdapter } from "@mvu/protocol";
import { createCharacterRenderer } from "./characterRenderer.js";
import type { NoncombatActorHelper } from "./noncombatActorHelper.js";
import { createNoncombatActorHelper } from "./noncombatActorHelper.js";
import type {
  CheckEvent,
  CheckStageData,
  NoncombatFloorCtx,
  NoncombatHeroUnit,
  NoncombatSceneInput,
} from "./noncombatParser.js";
import { createNoncombatParser } from "./noncombatParser.js";
import type { PerfTier, SpriteBankAdapter, StageCanvasKernel } from "./types.js";

/* ==================== L2b · CHECK_MODULE (v1.0.0-check-atomic) ==================== */

export const CHECK_MODULE_VER = "1.0.0-check-atomic";

export interface CheckRenderRect {
  readonly w: number;
  readonly h: number;
}

export interface CheckFxState {
  readonly pal?: Hd2dPalette;
  readonly paletteId?: string;
  readonly perfTier?: PerfTier;
  readonly metrics?: StageMetrics;
}

export interface CheckTrigger {
  readonly id: string;
  readonly atMs: number;
  readonly stopMs: number;
  readonly invMs: number;
  readonly type: "check_pass" | "check_fail";
  readonly outcome: string;
}

export interface CheckRenderResult {
  readonly active: boolean;
  readonly beatIdx: number;
  readonly landed: boolean;
}

export interface CheckRenderer {
  readonly MODULE_VER: string;
  normalizeData(
    kind: string,
    parsed?: Readonly<Record<string, unknown>>,
    scene?: NoncombatSceneInput,
    floorCtx?: NoncombatFloorCtx,
  ): CheckStageData;
  getDurationMs(stageData: CheckStageData | null | undefined): number;
  getPreviewMs(stageData: CheckStageData | null | undefined, durMs?: number): number;
  getTriggers(stageData: CheckStageData | null | undefined): CheckTrigger[];
  renderFrame(
    ctx: CanvasRenderingContext2D,
    vCanvas: HTMLCanvasElement,
    rect: CheckRenderRect,
    simMs: number,
    durMs: number | undefined,
    stageData: CheckStageData,
    fxState?: CheckFxState | null,
  ): CheckRenderResult;
  clearCache(): void;
  setProjectionAdapter?(adapter?: StageDomainProjectionAdapter): void;
}

const DEFAULT_CHECK_EVENT: CheckEvent = {
  bIdx: 0,
  topic: "CHECK",
  formula: "",
  result: "",
  effect: "",
  roll: {
    raw: "",
    system: "d20",
    isAuto: false,
    dieSides: 20,
    naturalRoll: 12,
    isNat20: false,
    isNat1: false,
    advantageDelta: 0,
    total: 14,
    rollTotal: 14,
    vsType: "DC",
    targetVal: 12,
    margin: 2,
    outcome: "hit",
  },
  category: "athletic",
  catBadge: "CHECK",
  actPose: "idle",
  endPose: "victory",
  isPass: true,
  toneKey: "GOLD",
  stamp: "CHECK // PASS",
};

const DEFAULT_HERO: NoncombatHeroUnit = {
  id: "hero",
  name: "Hero",
  side: "ally",
  isHero: true,
  archetype: "human",
  seed: 1,
};

export function createCheckRenderer(
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  spriteBank?: SpriteBankAdapter | null,
  actorHelper?: NoncombatActorHelper | null,
  projectionAdapter?: StageDomainProjectionAdapter,
): CheckRenderer {
  const parser = createNoncombatParser(kernel, worldAdapters, projectionAdapter);
  const ownedCharRenderer = actorHelper
    ? null
    : createCharacterRenderer(kernel, worldAdapters, spriteBank);
  const helper: NoncombatActorHelper =
    actorHelper || createNoncombatActorHelper(kernel, worldAdapters, spriteBank, ownedCharRenderer);

  function normalizeData(
    kind: string,
    parsed?: Readonly<Record<string, unknown>>,
    scene?: NoncombatSceneInput,
    floorCtx?: NoncombatFloorCtx,
  ): CheckStageData {
    return parser.normalizeCheckScene(kind, parsed, scene, floorCtx);
  }

  function getDurationMs(stageData: CheckStageData | null | undefined): number {
    return stageData?.timeline?.durationMs || 1650;
  }

  function getPreviewMs(stageData: CheckStageData | null | undefined, durMs?: number): number {
    return Math.round((durMs || getDurationMs(stageData)) * 0.72);
  }

  function getTriggers(stageData: CheckStageData | null | undefined): CheckTrigger[] {
    const evs = stageData?.timeline?.events || [];
    const beatMs = stageData?.timeline?.beatMs || 1550;
    return evs.map((ev, i) => ({
      id: `chk_${i}`,
      atMs: Math.round(i * beatMs + beatMs * 0.56),
      stopMs: ev.roll?.outcome === "crit" ? 56 : ev.roll?.outcome === "fumble" ? 48 : 28,
      invMs: 0,
      type: ev.isPass ? "check_pass" : "check_fail",
      outcome: ev.roll?.outcome || "hit",
    }));
  }

  function renderFrame(
    ctx: CanvasRenderingContext2D,
    vCanvas: HTMLCanvasElement,
    rect: CheckRenderRect,
    simMs: number,
    durMs: number | undefined,
    stageData: CheckStageData,
    fxState?: CheckFxState | null,
  ): CheckRenderResult {
    const pal = worldAdapters.getEffectivePalette(fxState?.pal || kernel.getPal());
    const palId = fxState?.paletteId || kernel.prefs.paletteId || "octopath_hd2d";
    const perfTier: PerfTier = fxState?.perfTier || kernel.prefs.perfTier || "high";
    const vw = vCanvas.width || 160;
    const vh = vCanvas.height || 48;
    const vCtx = vCanvas.getContext("2d");
    const c = stageData.context;
    const evs = stageData.timeline.events || [];
    const beatMs = stageData.timeline.beatMs || 1550;
    const hero = stageData.roster.allies[0] || DEFAULT_HERO;
    const metrics = fxState?.metrics || kernel.computeStageMetrics(rect.w, rect.h, vw, vh);
    const safeBox = metrics.safeBox;

    const bIdx = evs.length > 0 ? kernel.clamp(Math.floor(simMs / beatMs), 0, evs.length - 1) : 0;
    const ev = evs[bIdx] || DEFAULT_CHECK_EVENT;
    const localMs = simMs - bIdx * beatMs;
    const p = kernel.clamp(localMs / beatMs, 0, 1);
    const landed = p >= 0.55;
    if (!vCtx) {
      return { active: simMs < (durMs || getDurationMs(stageData)), beatIdx: bIdx, landed };
    }

    const tSec = simMs / 1000;
    const tone = kernel.getTone(pal, landed ? ev.toneKey : "GOLD");
    const cyanTone = kernel.getTone(pal, "CYAN");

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
    kernel.drawWeather(vCtx, vw, vh, c.weather || "dust", tSec, c.seed || 1, pal, perfTier);
    kernel.fillBayer(vCtx, 0, 0, vw, vh, 4, pal.K0);

    // 三区按比例安全排布：左角色锚点 / 中像素骰 / 右 DC 与结果面板
    const heroVx = Math.max(safeBox.x0 + 10, Math.round(vw * 0.16));
    const heroVy = bodyBot;
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(Math.max(2, heroVx - 10), heroVy - 1, 20, 2);

    const dieR = bodyH < 36 ? 8 : 10;
    const dieX = Math.max(heroVx + 22, Math.round(vw * 0.44));
    const dieY = Math.round(bodyTop + bodyH * (ev.roll.advantageDelta ? 0.58 : 0.52));
    const roll = ev.roll;
    const sides = roll.dieSides || 20;
    const displayVal = landed
      ? roll.naturalRoll !== null && roll.naturalRoll !== undefined
        ? roll.naturalRoll
        : (roll.total ?? 10)
      : ((Math.floor(simMs / 48) * 7 + bIdx * 3) % sides) + 1;
    const dieShake = landed && p < 0.68 ? Math.round(Math.sin((p - 0.55) * 90) * 2) : 0;
    if (landed && p < 0.8) {
      kernel.drawShockRing(
        vCtx,
        dieX,
        dieY,
        Math.round(24 * metrics.scale),
        Math.round(14 * metrics.scale),
        kernel.clamp((p - 0.55) / 0.25, 0, 1),
        pal,
        tone,
      );
    }
    kernel.drawPixelDie(vCtx, dieX + dieShake, dieY, sides, displayVal, pal, tone, {
      radius: dieR,
      isCrit: landed && roll.outcome === "crit",
      isFumble: landed && roll.outcome === "fumble",
    });

    if (roll.advantageDelta) {
      const advTone = kernel.getTone(pal, roll.advantageDelta > 0 ? "GREEN" : "RED");
      const advTxt =
        roll.advantageDelta > 0 ? `ADV+${roll.advantageDelta}` : `DIS${roll.advantageDelta}`;
      kernel.drawPixelText(
        vCtx,
        advTxt,
        dieX,
        Math.max(bodyTop + 3, dieY - dieR - 5),
        advTone.hi,
        advTone.mid,
        pal.K0,
        1,
        "center",
      );
    }

    const panelX = Math.max(dieX + dieR + 6, Math.round(vw * 0.59));
    const panelW = Math.max(38, vw - panelX - 4);
    const panelH = kernel.clamp(bodyH - 2, 24, 38);
    const panelY = Math.round(bodyTop + (bodyH - panelH) * 0.5);
    kernel.drawBeveledCard(vCtx, panelX, panelY, panelW, panelH, pal, landed ? tone : cyanTone, {});
    const panelMidX = panelX + Math.round(panelW * 0.5);
    const vsPrefix =
      roll.vsType && roll.vsType !== "NONE"
        ? roll.vsType === "SKILL" && ev.catBadge && ev.catBadge !== "CHECK"
          ? ev.catBadge
          : roll.vsType
        : ev.catBadge || "CHECK";
    const vsLabel =
      roll.targetVal !== null && roll.targetVal !== undefined
        ? `${vsPrefix} ${roll.targetVal}`
        : ev.catBadge || "CHECK";
    const totalTxt =
      landed && roll.total !== null && roll.total !== undefined ? `TOT ${roll.total}` : "ROLL";
    const compactStamp =
      roll.outcome === "crit"
        ? "CRIT"
        : roll.outcome === "fumble"
          ? "FUMBLE"
          : ev.isPass
            ? "PASS"
            : "FAIL";
    const stampLabel = kernel.measurePixelText(ev.stamp, 1) <= panelW - 6 ? ev.stamp : compactStamp;
    if (panelH >= 30) {
      kernel.drawPixelText(
        vCtx,
        vsLabel,
        panelMidX,
        panelY + Math.round(panelH * 0.22),
        pal.K2,
        pal.K1,
        pal.K0,
        1,
        "center",
      );
      kernel.drawPixelText(
        vCtx,
        totalTxt,
        panelMidX,
        panelY + Math.round(panelH * 0.52),
        tone.hi,
        tone.mid,
        pal.K0,
        1,
        "center",
      );
      if (landed) {
        kernel.drawPixelText(
          vCtx,
          stampLabel,
          panelMidX,
          panelY + Math.round(panelH * 0.8),
          tone.hi,
          tone.mid,
          pal.K0,
          1,
          "center",
        );
      }
    } else {
      kernel.drawPixelText(
        vCtx,
        landed ? stampLabel : vsLabel,
        panelMidX,
        panelY + Math.round(panelH * 0.32),
        tone.hi,
        tone.mid,
        pal.K0,
        1,
        "center",
      );
      kernel.drawPixelText(
        vCtx,
        totalTxt,
        panelMidX,
        panelY + Math.round(panelH * 0.72),
        pal.K3,
        tone.mid,
        pal.K0,
        1,
        "center",
      );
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

    // 高清主画布叠加角色（整数像素对齐 + 安全区夹紧）
    helper.drawActorToken(ctx, {
      name: hero.name,
      archetype: hero.archetype,
      seed: hero.seed,
      role: hero.roleText,
      cx: Math.round(heroVx * sx),
      cy: Math.round(heroVy * sy),
      maxDrawW: Math.min(
        Math.round(rect.w * 0.24),
        Math.max(40, Math.round((dieX - dieR - 6) * sx)),
      ),
      maxDrawH: Math.max(44, Math.round(mainBodyH * 0.86)),
      hdMain: true,
      integerSnap: true,
      safeRect: {
        x0: 4,
        y0: 4,
        x1: Math.max(48, Math.round((dieX - dieR - 4) * sx)),
        y1: mainBodyH,
      },
      facing: 1,
      pose: landed ? ev.endPose : ev.actPose,
      tSec,
      pal,
      toneKey: landed ? ev.toneKey : "CYAN",
    });

    kernel.drawCornerBadge(ctx, ev.catBadge || "CHECK", pal, cyanTone, Math.floor(rect.w * 0.42));
    ctx.fillStyle = pal.K3;
    ctx.font =
      (metrics.isCompact ? "bold 10px" : "bold 11px") +
      ' "JetBrains Mono", "PingFang SC", sans-serif';
    ctx.textBaseline = "middle";
    const footerTxt = landed && ev.effect ? `${ev.topic} · ${ev.effect}` : ev.topic;
    ctx.fillText(
      String(footerTxt || ""),
      8,
      rect.h - Math.round(footerH * sy * 0.48),
      Math.max(60, rect.w - 16),
    );
    ctx.restore();

    return { active: simMs < (durMs || getDurationMs(stageData)), beatIdx: bIdx, landed };
  }

  function clearCache(): void {
    ownedCharRenderer?.clearCache();
  }

  return {
    MODULE_VER: CHECK_MODULE_VER,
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

import {
  CQ_ENGINE_VERSION,
  createRenderer,
  resolveRigAndPalette,
  sampleTheaterRigPose,
  stripCampSuffix,
} from "@mvu/pixel-core";
import type {
  CharacterRig,
  CqPixelRenderer,
  Hd2dPalette,
  HumanRigDna,
  OutlineMode,
  RenderBBox,
  StageMetrics,
  TheaterFrameState,
  ToneKey,
  ToneRamp,
  WorldAdapterRegistry,
} from "@mvu/pixel-core";
import type { StageDomainProjectionAdapter } from "@mvu/protocol";
import { createCharacterParser } from "./characterParser.js";
import type {
  CharacterFloorCtx,
  CharacterSceneHints,
  CharacterSpriteDna,
  CharacterStageData,
  CharacterWaveform,
} from "./characterParser.js";
import type { PerfTier, SpriteBankAdapter, SpriteTokenEntry, StageCanvasKernel } from "./types.js";

/* ==================== L2b · 02_CHARACTER CQPixelEngine v2.1 RENDERER (v3.1.0-pure-cq-lazy) ==================== */

export const CHARACTER_RENDERER_VER = "3.1.0-pure-cq-lazy";

export interface CharacterSafeRect {
  readonly x0: number;
  readonly y0: number;
  readonly x1: number;
  readonly y1: number;
}

export interface CharacterRigFrameState extends TheaterFrameState {
  readonly blinking?: boolean;
  readonly scanStep?: number;
  readonly breath?: boolean | number;
  readonly phase?: string;
  readonly progress?: number;
}

export interface DrawRigOptions {
  readonly cqColorMode?: string;
  readonly customRig?: CharacterRig | null;
  readonly perfTier?: PerfTier;
  readonly renderP?: number;
  readonly outlineMode?: string;
  readonly outlineColor?: string | null;
  readonly outlineRatio?: number;
  readonly rimHex?: string | null;
  readonly hitFlash?: boolean;
  readonly maxDrawH?: number;
  readonly maxDrawW?: number;
  readonly integerSnap?: boolean;
  readonly safeRect?: CharacterSafeRect | null;
  readonly flipX?: boolean;
}

export interface DrawRigResult {
  readonly rig: CharacterRig | null;
  readonly outlineMode: OutlineMode;
  readonly width: number;
  readonly height: number;
  readonly dx?: number;
  readonly dy?: number;
  readonly bbox: RenderBBox | null;
  readonly hasPixels: boolean;
  readonly fallback?: string;
}

export interface PlaqueDrawOptions extends DrawRigOptions {
  readonly maxW?: number;
  readonly maxH?: number;
  readonly active?: boolean;
  readonly hpPct?: number;
}

export interface PlaquePaintHandle {
  readonly paintSpriteOnMain: () => DrawRigResult;
}

export interface SpriteBankRegisterMeta {
  readonly toneKey?: ToneKey;
  readonly cqColorMode?: string;
  readonly scopeId?: string;
  readonly aliases?: readonly string[];
  readonly role?: string;
  readonly camp?: string;
}

export interface SpriteBankListEntry {
  readonly name: string;
  readonly scopeId: string;
  readonly schema: string;
  readonly engineVersion: string;
  readonly role: string;
  readonly camp: string;
}

export interface CharacterRenderRect {
  readonly w: number;
  readonly h: number;
}

export interface CharacterFxState {
  readonly pal?: Hd2dPalette;
  readonly paletteId?: string;
  readonly metrics?: StageMetrics;
}

export interface CharacterTrigger {
  readonly id: string;
  readonly atMs: number;
  readonly stopMs: number;
  readonly invMs: number;
}

export interface CharacterRenderResult {
  readonly simMs: number;
  readonly durMs: number;
  readonly phase: "prev_hold" | "changed" | "debut";
  readonly activeToneKey: ToneKey;
  readonly dna: CharacterSpriteDna;
  readonly outlineMode: string;
}

export interface CharacterRenderer {
  readonly RENDERER_VER: string;
  readonly ENGINE_VER: string;
  normalizeData(
    kind: string,
    parsed: unknown,
    scene?: CharacterSceneHints,
    floorCtx?: CharacterFloorCtx,
  ): CharacterStageData;
  getDurationMs(stageData: CharacterStageData | null | undefined): number;
  getPreviewMs(stageData: CharacterStageData | null | undefined, durMs: number): number;
  getTriggers(stageData: CharacterStageData | null | undefined): CharacterTrigger[];
  renderFrame(
    ctx: CanvasRenderingContext2D,
    vCanvas: HTMLCanvasElement,
    rect: CharacterRenderRect,
    simMs: number,
    durMs: number,
    stageData: CharacterStageData,
    fxState?: CharacterFxState | null,
  ): CharacterRenderResult;
  drawRigOnMainCtx(
    ctx: CanvasRenderingContext2D | null,
    dna: HumanRigDna | null | undefined,
    centerX: number,
    groundY: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    toneKey: ToneKey | string,
    frameState: CharacterRigFrameState,
    opts?: DrawRigOptions,
  ): DrawRigResult;
  renderBattlePlaque(
    ctx: CanvasRenderingContext2D,
    vCtx: CanvasRenderingContext2D,
    ox: number,
    oy: number,
    dna: HumanRigDna | null | undefined,
    vCx: number,
    vGroundY: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    toneKey: ToneKey | string,
    frameState: CharacterRigFrameState,
    opts?: PlaqueDrawOptions,
  ): PlaquePaintHandle;
  registerToSpriteBank(
    name: string,
    dna: HumanRigDna,
    meta?: SpriteBankRegisterMeta,
    customRig?: CharacterRig | null,
  ): boolean;
  removeFromSpriteBank(name: string, scopeId?: string): boolean;
  listSpriteBank(scopeIdFilter?: string): SpriteBankListEntry[];
  releaseSpriteCache(): void;
  clearCache(): void;
  setProjectionAdapter?(adapter?: StageDomainProjectionAdapter): void;
}

function isOutlineMode(val: unknown): val is OutlineMode {
  return val === "none" || val === "cq02" || val === "px1" || val === "selout" || val === "rim";
}

function cloneCharacterRig(rig: CharacterRig): CharacterRig {
  return structuredClone(rig);
}

export function createCharacterRenderer(
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  spriteBank?: SpriteBankAdapter | null,
  projectionAdapter?: StageDomainProjectionAdapter,
): CharacterRenderer {
  const parser = createCharacterParser(kernel, worldAdapters, projectionAdapter);
  let cqRenderer: CqPixelRenderer | null = null;
  let spriteCv: HTMLCanvasElement | null = null;
  let spriteImgData: ImageData | null = null;
  let spriteImgW = 0;
  let spriteImgH = 0;
  let shatterCv: HTMLCanvasElement | null = null;

  interface LocalBankRecord {
    readonly key: string;
    readonly name: string;
    readonly scopeId: string;
    readonly schema: string;
    readonly engineVersion: string;
    readonly role: string;
    readonly camp: string;
    readonly entry: SpriteTokenEntry;
  }
  const localSpriteBank = new Map<string, LocalBankRecord>();

  function getCqRenderer(): CqPixelRenderer {
    if (!cqRenderer) cqRenderer = createRenderer();
    return cqRenderer;
  }

  function ensureSpriteCanvas(w: number, h: number): HTMLCanvasElement | null {
    if (!spriteCv) spriteCv = kernel.createOffscreen(w, h);
    if (spriteCv && (spriteCv.width !== w || spriteCv.height !== h)) {
      spriteCv.width = w;
      spriteCv.height = h;
    }
    return spriteCv;
  }

  function releaseSpriteCache(): void {
    kernel.releaseCanvas(spriteCv);
    kernel.releaseCanvas(shatterCv);
    spriteCv = null;
    spriteImgData = null;
    spriteImgW = 0;
    spriteImgH = 0;
    shatterCv = null;
    if (cqRenderer) {
      try {
        cqRenderer.clearCache();
      } catch {
        // ignore cache clear error
      }
    }
  }

  function drawRigOnMainCtx(
    ctx: CanvasRenderingContext2D | null,
    dna: HumanRigDna | null | undefined,
    centerX: number,
    groundY: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    toneKey: ToneKey | string,
    frameState: CharacterRigFrameState,
    opts: DrawRigOptions = {},
  ): DrawRigResult {
    const renderer = getCqRenderer();
    const { rig, paletteOverride } = resolveRigAndPalette(dna, pal, tone, toneKey, {
      cqColorMode: opts.cqColorMode || "cq_orig",
      customRig: opts.customRig || null,
      blinking: Boolean(frameState.blinking),
      scanStep: frameState.scanStep || 0,
    });

    const posedRig = sampleTheaterRigPose(rig, frameState, dna ?? {});
    const perfTier = opts.perfTier || kernel.prefs.perfTier;
    const renderP = opts.renderP || (perfTier === "eco" ? 2 : 4);

    let outlineMode: OutlineMode =
      opts.outlineMode && opts.outlineMode !== "auto" && isOutlineMode(opts.outlineMode)
        ? opts.outlineMode
        : isOutlineMode(rig.outlineMode)
          ? rig.outlineMode
          : "none";
    let outlineColor: string | undefined = opts.outlineColor || undefined;
    if (opts.rimHex && outlineMode !== "rim") {
      outlineMode = "rim";
      outlineColor = opts.rimHex;
    }
    const outlineRatio =
      typeof opts.outlineRatio === "number" ? opts.outlineRatio : rig.outlineRatio || 0.2;

    let finalOverride: Record<string, string> | null = paletteOverride;
    if (opts.hitFlash) {
      finalOverride = {};
      for (const k of Object.keys(posedRig.palette || {})) {
        finalOverride[k] = pal.K3;
      }
    }

    const res = renderer.renderToBuffer(posedRig, {
      pixelScale: renderP,
      paletteOverride: finalOverride,
      outlineMode,
      outlineRatio,
      outlineColor,
    });

    const hasPixels = Boolean(res.bbox && res.bbox.maxY >= res.bbox.minY);
    const cv = ensureSpriteCanvas(res.width, res.height);
    if (!cv || !ctx) {
      return {
        rig: posedRig,
        outlineMode,
        width: res.width,
        height: res.height,
        bbox: res.bbox,
        hasPixels,
      };
    }

    const sCtx = cv.getContext("2d");
    if (!sCtx) {
      return {
        rig: posedRig,
        outlineMode,
        width: res.width,
        height: res.height,
        bbox: res.bbox,
        hasPixels,
      };
    }
    if (!spriteImgData || spriteImgW !== res.width || spriteImgH !== res.height) {
      spriteImgData = sCtx.createImageData(res.width, res.height);
      spriteImgW = res.width;
      spriteImgH = res.height;
    }
    spriteImgData.data.set(res.data);
    sCtx.putImageData(spriteImgData, 0, 0);

    const maxBoxH = opts.maxDrawH || 74;
    const maxBoxW = opts.maxDrawW || 86;
    const rawScale = Math.min(maxBoxH / (posedRig.stageH || 32), maxBoxW / (posedRig.stageW || 32));
    const minCell = maxBoxH <= 44 || maxBoxW <= 44 ? 1.0 : 1.5;
    let cellPx: number;
    if (opts.integerSnap !== false && rawScale >= 1.0) {
      const intFloor = Math.min(3, Math.floor(rawScale));
      cellPx =
        intFloor >= 2 && intFloor / rawScale >= 0.72
          ? intFloor
          : Math.max(minCell, Math.min(2.6, Math.round(rawScale * 2) / 2));
    } else {
      cellPx = Math.max(minCell, Math.min(2.6, Math.round(rawScale * 2) / 2));
    }
    const drawW = Math.round((res.width / renderP) * cellPx);
    const drawH = Math.round((res.height / renderP) * cellPx);

    const bottomRatio = hasPixels ? (res.bbox.maxY + 1) / res.height : 0.92;
    const centerRatio = hasPixels ? ((res.bbox.minX + res.bbox.maxX) * 0.5) / res.width : 0.5;
    let dx = Math.round(centerX - drawW * centerRatio);
    let dy = Math.round(groundY - drawH * bottomRatio);
    if (opts.safeRect && kernel.isObj(opts.safeRect)) {
      const sr = opts.safeRect;
      const sx0 = Number.isFinite(Number(sr.x0)) ? Number(sr.x0) : 0;
      const sy0 = Number.isFinite(Number(sr.y0)) ? Number(sr.y0) : 0;
      const sx1 = Number.isFinite(Number(sr.x1)) ? Number(sr.x1) : sx0 + drawW;
      const sy1 = Number.isFinite(Number(sr.y1)) ? Number(sr.y1) : sy0 + drawH;
      dx =
        sx1 - sx0 >= drawW
          ? kernel.clamp(dx, sx0, sx1 - drawW)
          : Math.round((sx0 + sx1 - drawW) * 0.5);
      dy =
        sy1 - sy0 >= drawH
          ? kernel.clamp(dy, sy0, sy1 - drawH)
          : Math.round((sy0 + sy1 - drawH) * 0.5);
    }

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (opts.flipX) {
      ctx.translate(dx + drawW, dy);
      ctx.scale(-1, 1);
      ctx.drawImage(cv, 0, 0, res.width, res.height, 0, 0, drawW, drawH);
    } else {
      ctx.drawImage(cv, 0, 0, res.width, res.height, dx, dy, drawW, drawH);
    }
    ctx.restore();

    return {
      rig: posedRig,
      outlineMode,
      width: drawW,
      height: drawH,
      dx,
      dy,
      bbox: res.bbox,
      hasPixels,
    };
  }

  function drawPlaqueBaseOnVirtual(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    groundY: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isDowned: boolean,
    opts: PlaqueDrawOptions = {},
  ): { px: number; py: number; pw: number; ph: number } {
    const maxW = Number.isFinite(Number(opts.maxW)) ? Number(opts.maxW) : 42;
    const maxH = Number.isFinite(Number(opts.maxH)) ? Number(opts.maxH) : 46;
    const pw = kernel.clamp(Math.round(maxW), 28, 42);
    const ph = kernel.clamp(Math.round(maxH), 32, 46);
    const slipX = isDowned ? (pw < 36 ? 2 : 3) : 0;
    const slipY = isDowned ? 2 : 0;
    const vwLim = vCtx.canvas?.width ? vCtx.canvas.width : 240;
    const px = kernel.clamp(Math.round(cx - pw / 2) + slipX, 2, Math.max(2, vwLim - pw - 2));
    const py = Math.max(2, Math.round(groundY - ph) + slipY);

    kernel.drawBeveledCard(vCtx, px, py, pw, ph, pal, tone, {
      active: Boolean(opts.active),
      hatch: true,
    });
    vCtx.fillStyle = tone.mid;
    vCtx.fillRect(px + 2, py + 2, pw - 4, 2);

    const hpPct = typeof opts.hpPct === "number" ? opts.hpPct : isDowned ? 0.14 : 0.88;
    kernel.drawSegmentedBar(vCtx, px + 3, py + ph - 6, pw - 6, 4, hpPct, pal, {
      segs: 6,
      hiCol: tone.hi,
      midCol: tone.mid,
    });

    if (isDowned) {
      kernel.drawJaggedLine(
        vCtx,
        px + 5,
        py + 7,
        px + pw - 5,
        py + ph - 9,
        4,
        2,
        77,
        pal.RED.mid,
        1,
      );
    }
    return { px, py, pw, ph };
  }

  function renderBattlePlaque(
    ctx: CanvasRenderingContext2D,
    vCtx: CanvasRenderingContext2D,
    ox: number,
    oy: number,
    dna: HumanRigDna | null | undefined,
    vCx: number,
    vGroundY: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    toneKey: ToneKey | string,
    frameState: CharacterRigFrameState,
    opts: PlaqueDrawOptions = {},
  ): PlaquePaintHandle {
    const isDowned = dna?.poseState === "downed";
    const box = drawPlaqueBaseOnVirtual(vCtx, vCx, vGroundY, pal, tone, isDowned, opts);
    return {
      paintSpriteOnMain: () => {
        const mainCx = ox + (box.px + box.pw * 0.5) * 2;
        const mainGroundY = oy + (box.py + box.ph - 8) * 2;
        return drawRigOnMainCtx(ctx, dna, mainCx, mainGroundY, pal, tone, toneKey, frameState, {
          ...opts,
          maxDrawW: (box.pw - 6) * 2,
          maxDrawH: (box.ph - 12) * 2,
        });
      },
    };
  }

  function registerToSpriteBank(
    name: string,
    dna: HumanRigDna,
    meta: SpriteBankRegisterMeta = {},
    customRig: CharacterRig | null = null,
  ): boolean {
    const key = stripCampSuffix(name) || String(name || "").trim();
    if (!key) return false;
    const pal = kernel.getPal();
    const toneKey: ToneKey = meta.toneKey || "GOLD";
    const tone = kernel.getTone(pal, toneKey);
    const resolved = resolveRigAndPalette(dna, pal, tone, toneKey, {
      cqColorMode: meta.cqColorMode || "cq_orig",
      customRig,
    });
    const clonedRig = cloneCharacterRig(resolved.rig);
    const scopedKey = meta.scopeId ? `${String(meta.scopeId).trim()}::${key}` : key;
    const entry: SpriteTokenEntry = {
      id: scopedKey,
      name: key,
      aliases: meta.aliases ? [...meta.aliases] : [],
      rig: clonedRig,
      toneKey,
      updatedAt: Date.now(),
    };
    if (spriteBank && typeof spriteBank.saveSpriteToken === "function") {
      spriteBank.saveSpriteToken(scopedKey, entry);
      return true;
    }
    localSpriteBank.set(scopedKey, {
      key: scopedKey,
      name: key,
      scopeId: meta.scopeId || "global",
      schema: "MVU_CHAR_TOKEN_V2",
      engineVersion: CQ_ENGINE_VERSION,
      role: meta.role || "",
      camp: meta.camp || "",
      entry,
    });
    return true;
  }

  function removeFromSpriteBank(name: string, scopeId = ""): boolean {
    const key = String(name || "").trim();
    if (!key) return false;
    const scoped = scopeId ? `${String(scopeId).trim()}::${key}` : "";
    if (spriteBank && typeof spriteBank.removeSpriteToken === "function") {
      spriteBank.removeSpriteToken(scoped || key);
      return true;
    }
    return Boolean((scoped && localSpriteBank.delete(scoped)) || localSpriteBank.delete(key));
  }

  function listSpriteBank(scopeIdFilter?: string): SpriteBankListEntry[] {
    if (spriteBank) {
      const tokens = spriteBank.listSpriteTokens();
      return tokens
        .map((item) => {
          const idStr = String(item.id || item.name || "");
          const sepIdx = idStr.indexOf("::");
          const itemScope = sepIdx > 0 ? idStr.slice(0, sepIdx) : "global";
          return {
            name: String(item.name || idStr),
            scopeId: itemScope,
            schema: "MVU_CHAR_TOKEN_V2",
            engineVersion: CQ_ENGINE_VERSION,
            role: "",
            camp: "",
          };
        })
        .filter((it) => !scopeIdFilter || it.scopeId === scopeIdFilter);
    }
    return Array.from(localSpriteBank.values())
      .filter((it) => !scopeIdFilter || it.scopeId === scopeIdFilter)
      .map((item) => ({
        name: item.name,
        scopeId: item.scopeId,
        schema: item.schema,
        engineVersion: item.engineVersion,
        role: item.role,
        camp: item.camp,
      }));
  }

  function drawMoodHorizonOsc(
    vCtx: CanvasRenderingContext2D,
    vw: number,
    vh: number,
    horizonY: number,
    mode: CharacterWaveform,
    tSec: number,
    pixStep: number,
    focusX: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    intensity = 0.85,
  ): void {
    kernel.fillBayer(vCtx, 0, horizonY - 8, vw, 8, 3, tone.dark);
    kernel.fillBayer(vCtx, 0, horizonY, vw, 9, 4, tone.dark);
    kernel.fillBayer(vCtx, Math.max(0, focusX - 24), horizonY - 10, 48, 20, 6, tone.dark);

    const maxAmp = Math.max(3, Math.round(7 * kernel.clamp(intensity, 0.35, 1.35)));
    let prevX = 2;
    let prevY = horizonY;
    for (let x = 5; x < vw - 2; x += 3) {
      let dy = 0;
      let isPeak = false;
      const dist = Math.abs(x - focusX);
      const focusBoost = dist < 24 ? 1 + (1 - dist / 24) * 0.55 : 0.72;
      if (mode === "MANIC_SPIKE") {
        const ph = (x + pixStep * 6) % 15;
        if (ph === 0) {
          dy = -maxAmp * focusBoost;
          isPeak = true;
        } else if (ph === 3) {
          dy = maxAmp * 0.85 * focusBoost;
          isPeak = true;
        } else {
          dy = Math.sin(x * 0.65 + tSec * 20) * (maxAmp * 0.45);
        }
      } else if (mode === "SQUARE_DATA") {
        const b = Math.floor((x + pixStep * 4) / 9) % 4;
        dy = (b === 0 ? -0.85 : b === 2 ? 0.7 : 0) * maxAmp * focusBoost;
        isPeak = b === 0;
      } else if (mode === "RESONANT_SINE") {
        const s = Math.sin(x * 0.22 - tSec * 7.5) * 0.65 + Math.cos(x * 0.44 + tSec * 11) * 0.35;
        dy = s * maxAmp * focusBoost;
        isPeak = Math.abs(s) > 0.72;
      } else if (mode === "GLITCH_NOISE") {
        const hv = ((x * 19 + pixStep * 23) % 15) - 7;
        dy = (hv / 7) * maxAmp * focusBoost;
        isPeak = Math.abs(hv) > 5;
      } else {
        const ph = (x + pixStep * 3) % 24;
        if (ph === 0) {
          dy = -maxAmp * focusBoost;
          isPeak = true;
        } else if (ph === 3) {
          dy = maxAmp * 0.68 * focusBoost;
          isPeak = true;
        } else {
          dy = Math.sin(x * 0.3 + tSec * 8) * (maxAmp * 0.24);
        }
      }
      const ny = kernel.clamp(Math.round(horizonY + dy), 6, vh - 6);
      kernel.drawPxLine(vCtx, prevX, prevY + 1, x, ny + 1, tone.dark, 1);
      kernel.drawPxLine(vCtx, prevX, prevY, x, ny, isPeak ? pal.K3 : tone.hi, 1);
      prevX = x;
      prevY = ny;
    }
  }

  function drawClassicMonoShatter(
    vCtx: CanvasRenderingContext2D,
    vw: number,
    vh: number,
    cx: number,
    cy: number,
    prog: number,
    seed: number,
    pal: Hd2dPalette,
    scaleHint = 1,
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const rng = kernel.makeRng(seed ^ 0x7719aa);
    const sc = kernel.clamp(Number(scaleHint) || 1, 0.56, 1.0);
    const safeCx = kernel.clamp(
      Math.round(cx),
      Math.min(18, Math.round(vw * 0.2)),
      Math.max(18, vw - 18),
    );
    const safeCy = kernel.clamp(
      Math.round(cy),
      Math.min(14, Math.round(vh * 0.28)),
      Math.max(14, vh - 14),
    );
    const shards = 13;
    const holeR = kernel.clamp(Math.round(Math.min(vw * 0.12, vh * 0.28)), 9, 17);
    const maxR = Math.hypot(vw, vh);
    for (let i = 0; i < shards; i++) {
      const fadeAt = 0.55 + (i % 4) * 0.11;
      if (prog > fadeAt) continue;
      const a0 = (i / shards) * Math.PI * 2 + (rng() - 0.5) * 0.14;
      const a1 = ((i + 1) / shards) * Math.PI * 2 + (rng() - 0.5) * 0.1;
      const rIn = holeR + (i % 3) * 2;
      const p0x = kernel.clamp(Math.round(safeCx + Math.cos(a0) * rIn), 2, vw - 2);
      const p0y = kernel.clamp(Math.round(safeCy + Math.sin(a0) * rIn), 2, vh - 2);
      const p1x = kernel.clamp(Math.round(safeCx + Math.cos(a1) * rIn), 2, vw - 2);
      const p1y = kernel.clamp(Math.round(safeCy + Math.sin(a1) * rIn), 2, vh - 2);
      const o0x = Math.round(safeCx + Math.cos(a0) * maxR);
      const o0y = Math.round(safeCy + Math.sin(a0) * maxR);
      const o1x = Math.round(safeCx + Math.cos(a1) * maxR);
      const o1y = Math.round(safeCy + Math.sin(a1) * maxR);
      vCtx.save();
      vCtx.beginPath();
      vCtx.moveTo(p0x, p0y);
      vCtx.lineTo(o0x, o0y);
      vCtx.lineTo(o1x, o1y);
      vCtx.lineTo(p1x, p1y);
      vCtx.closePath();
      vCtx.fillStyle = i % 3 === 0 ? pal.K1 : pal.K0;
      vCtx.fill();
      vCtx.restore();
      kernel.drawPxLine(vCtx, p0x, p0y, o0x, o0y, i % 2 === 0 ? pal.K3 : pal.K2, 1);
      kernel.drawPxLine(vCtx, p0x, p0y, p1x, p1y, pal.K3, 1);
    }
    const flyP = kernel.easeOutExpo(Math.min(1, prog * 1.4));
    for (let k = 0; k < 14; k++) {
      const ang = (k / 14) * Math.PI * 2 + 0.25;
      const dist = (8 + flyP * (20 + (k % 4) * 9)) * sc;
      const sx = kernel.clamp(Math.round(safeCx + Math.cos(ang) * dist), 2, vw - 4);
      const sy = kernel.clamp(Math.round(safeCy + Math.sin(ang) * dist * 0.72), 2, vh - 4);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(sx - 1, sy - 1, 4, 3);
      vCtx.fillStyle = k % 2 === 0 ? pal.K3 : pal.K2;
      vCtx.fillRect(sx, sy, 2, 1);
    }
  }

  function drawSolidDustClods(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    groundY: number,
    prog: number,
    pal: Hd2dPalette,
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const p = kernel.easeOutCubic(prog);
    const dirs = [-1, -0.5, 0.5, 1];
    for (let i = 0; i < dirs.length; i++) {
      const dir = dirs[i] ?? 0;
      const dx = Math.round(dir * (4 + p * 14));
      const dy = Math.round(-Math.sin(prog * Math.PI) * (3 + (i % 2) * 3));
      const x = cx + dx;
      const y = groundY + dy;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(x - 1, y - 1, 4, 4);
      vCtx.fillStyle = i % 2 === 0 ? pal.K3 : pal.K2;
      vCtx.fillRect(x, y, 2, 2);
    }
  }

  function drawSpriteAura(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    auraSlot: string,
    tSec: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
  ): void {
    if (!auraSlot || auraSlot === "none") return;
    if (auraSlot === "holy_motes" || auraSlot === "arcane_ring") {
      for (let i = 0; i < 4; i++) {
        const ang = tSec * 2.2 + (i / 4) * Math.PI * 2;
        const px = Math.round(cx + Math.cos(ang) * 18);
        const py = Math.round(cy + Math.sin(ang) * 12);
        kernel.drawSolidDiamond(vCtx, px, py, i % 2 === 0 ? 2 : 1, pal, pal.K3, tone.hi, tone.mid);
      }
    } else if (auraSlot === "dark_sparks") {
      for (let i = 0; i < 4; i++) {
        const px = Math.round(cx - 14 + ((i * 9 + Math.round(Math.sin(tSec * 4 + i) * 3)) % 28));
        const py = Math.round(cy + 14 - ((tSec * 18 + i * 9) % 30));
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(px - 1, py - 1, 4, 4);
        vCtx.fillStyle = i % 2 === 0 ? tone.mid : pal.K2;
        vCtx.fillRect(px, py, 2, 2);
      }
    } else if (auraSlot === "dust_gust") {
      for (let i = 0; i < 3; i++) {
        const px = Math.round(cx - 16 + ((tSec * 24 + i * 11) % 32));
        const py = Math.round(cy + 14 - (i % 2) * 3);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(px - 1, py - 1, 4, 3);
        vCtx.fillStyle = pal.K2;
        vCtx.fillRect(px, py, 2, 1);
      }
    }
  }

  function normalizeData(
    _kind: string,
    parsed: unknown,
    scene?: CharacterSceneHints,
    floorCtx?: CharacterFloorCtx,
  ): CharacterStageData {
    return parser.normalizeCharacterScene({
      parsed,
      scene,
      floorCtx,
      statData: floorCtx?.statData || floorCtx?.rawStat || scene?.statData || null,
      prevStat: floorCtx?.prevStat || floorCtx?.prevStatData || scene?.prevStat || null,
      prevParsed: scene?.prevParsed || floorCtx?.prevParsed || null,
      controlOverrides: scene?.controlOverrides || {},
    });
  }

  function getDurationMs(stageData: CharacterStageData | null | undefined): number {
    return stageData?.timeline?.durationMs || 1650;
  }

  function getPreviewMs(stageData: CharacterStageData | null | undefined, durMs: number): number {
    const isChange = stageData?.delta?.characterDiff?.mode === "change";
    return Math.min(durMs - 80, isChange ? 1020 : 840);
  }

  function getTriggers(stageData: CharacterStageData | null | undefined): CharacterTrigger[] {
    const out: CharacterTrigger[] = [];
    const evs = stageData?.timeline?.events || [];
    for (let i = 0; i < evs.length; i++) {
      const ev = evs[i];
      if (ev?.hitStopMs && ev.hitStopMs > 0) {
        out.push({ id: `ch_stop_${i}`, atMs: ev.startMs, stopMs: ev.hitStopMs, invMs: 0 });
      }
    }
    return out;
  }

  function renderFrame(
    ctx: CanvasRenderingContext2D,
    vCanvas: HTMLCanvasElement,
    rect: CharacterRenderRect,
    simMs: number,
    durMs: number,
    stageData: CharacterStageData,
    fxState?: CharacterFxState | null,
  ): CharacterRenderResult {
    const { w, h } = rect;
    const pal = worldAdapters.getEffectivePalette(fxState?.pal || kernel.getPal());
    const ch = stageData.roster.character;
    const diff = stageData.delta.characterDiff;
    const ctxData = stageData.context;
    const ctrlCfg = stageData.control;
    const isChange = diff.mode === "change";

    const vw = vCanvas.width;
    const vh = vCanvas.height;
    const vCtx = vCanvas.getContext("2d", { alpha: false });
    if (!vCtx) {
      return {
        simMs,
        durMs,
        phase: isChange ? "changed" : "debut",
        activeToneKey: ch.toneKey,
        dna: ch.spriteDna,
        outlineMode: ctrlCfg.outlineMode,
      };
    }
    vCtx.imageSmoothingEnabled = false;
    const metrics = fxState?.metrics || kernel.computeStageMetrics(w, h, vw, vh);
    const safeBox = metrics.safeBox;

    const tSec = simMs * 0.001;
    const pixStep = Math.floor(simMs / 90);
    const switchMs = 420;
    const showingPrev = isChange && simMs < switchMs && Boolean(diff.prevSpriteDna);
    const activeDna: CharacterSpriteDna =
      showingPrev && diff.prevSpriteDna ? diff.prevSpriteDna : ch.spriteDna;
    const activeToneKey: ToneKey = showingPrev ? diff.prevToneKey || ch.toneKey : ch.toneKey;
    const tone = kernel.getTone(pal, activeToneKey);

    const bgCv = kernel.getBakedBg(
      vw,
      vh,
      ctxData.biome,
      ctxData.atmo,
      ctxData.indoor,
      ctxData.seed,
      pal,
      fxState?.paletteId || kernel.prefs.paletteId,
    );
    if (bgCv) vCtx.drawImage(bgCv, 0, 0);
    else {
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(0, 0, vw, vh);
    }

    const horizonY = Math.round(vh * 0.44);
    const spriteAnchorX = Math.max(
      safeBox.x0 + 14,
      Math.round(vw * (metrics.isCompact ? 0.21 : 0.23)),
    );
    const groundY = Math.min(vh - 5, safeBox.y1);

    drawMoodHorizonOsc(
      vCtx,
      vw,
      vh,
      horizonY,
      ch.waveform,
      tSec,
      pixStep,
      spriteAnchorX,
      pal,
      tone,
      isChange && simMs >= 380 && simMs <= 760 ? 1.25 : 0.88,
    );

    let shakeX = 0;
    let shakeY = 0;
    let vSpriteCx = spriteAnchorX;
    let vSpriteGroundY = groundY;
    let strikeKick = 0;
    let landSquash = 0;
    let rimHex: string | null = null;
    let hitFlash = false;

    if (!isChange) {
      const dropP = kernel.clamp(simMs / 280, 0, 1);
      const easeDrop = kernel.easeOutCubic(dropP);
      const dropSpanX = Math.min(
        Math.round(22 * metrics.scale),
        Math.max(5, spriteAnchorX - safeBox.x0 - 4),
      );
      const dropArcY = Math.round(10 * metrics.scale);
      vSpriteCx = kernel.clamp(
        Math.round(spriteAnchorX - (1 - easeDrop) * dropSpanX),
        safeBox.x0 + 6,
        safeBox.x1 - 6,
      );
      vSpriteGroundY = Math.max(
        safeBox.y0 + 12,
        Math.round(groundY - Math.sin(dropP * Math.PI) * dropArcY),
      );
      if (simMs >= 260 && simMs <= 370) {
        landSquash = Math.sin(((simMs - 260) / 110) * Math.PI);
        drawSolidDustClods(vCtx, spriteAnchorX, groundY, (simMs - 260) / 260, pal);
      } else if (simMs > 370 && simMs < 540) {
        drawSolidDustClods(vCtx, spriteAnchorX, groundY, (simMs - 260) / 280, pal);
      }
      if (simMs >= 340 && simMs <= 760) {
        const sp = (simMs - 340) / 420;
        strikeKick = Math.sin(Math.min(1, sp) * Math.PI);
        if (ch.stageVariant === "boss_rift" || ch.metrics.threat >= 78) rimHex = tone.hi;
      }
      if (simMs >= 340 && simMs <= 490 && ch.stageVariant === "boss_rift") {
        const dec = 1 - (simMs - 340) / 150;
        shakeX = Math.round(Math.sin(simMs * 0.55) * 2.2 * metrics.scale * dec);
        shakeY = Math.round(1.2 * metrics.scale * dec);
      }
    } else {
      if (simMs >= 320 && simMs < switchMs) {
        shakeX = pixStep % 2 === 0 ? -1 : 1;
        const pPre = (simMs - 320) / (switchMs - 320);
        for (let i = 0; i < 4; i++) {
          const ang = (i / 4) * Math.PI * 2 + pPre * 2.2;
          const r = Math.round(18 * metrics.scale * (1 - pPre));
          kernel.drawSolidDiamond(
            vCtx,
            spriteAnchorX + Math.cos(ang) * r,
            groundY - 16 + Math.sin(ang) * r * 0.7,
            2,
            pal,
            pal.K3,
            tone.hi,
            tone.mid,
          );
        }
      } else if (simMs >= switchMs && simMs <= 780) {
        const sp = (simMs - switchMs) / 360;
        hitFlash = simMs < switchMs + 55;
        rimHex = tone.hi;
        strikeKick =
          diff.primaryKind === "status_shift" && !diff.isRecovery
            ? 0
            : Math.sin(Math.min(1, sp) * Math.PI);
        kernel.drawShockRing(
          vCtx,
          spriteAnchorX,
          groundY - 15,
          Math.round(20 * metrics.scale),
          Math.round(9 * metrics.scale),
          sp,
          pal,
          tone,
        );
        if (diff.primaryKind === "camp_flip" || diff.primaryKind === "role_evolve") {
          shakeX = Math.round(Math.sin(simMs * 0.6) * 2.2 * metrics.scale * (1 - sp));
        }
      } else if (
        simMs > 780 &&
        (diff.primaryKind === "role_evolve" || diff.primaryKind === "camp_flip")
      ) {
        rimHex = tone.mid;
      }
    }

    const frameState: CharacterRigFrameState = {
      tSec,
      breath: Math.floor(simMs / 460) % 2 === 1,
      scanStep: Math.floor(simMs / 110),
      blinking: simMs % 3200 > 3060,
      strikeKick,
      landSquash,
      animPreset: ctrlCfg.animPreset || "theater",
    };

    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(Math.max(1, vSpriteCx - 12), groundY - 1, 24, 3);
    vCtx.fillStyle = pal.K1;
    vCtx.fillRect(Math.max(2, vSpriteCx - 9), groundY, 18, 1);
    drawSpriteAura(vCtx, vSpriteCx, vSpriteGroundY - 16, activeDna.auraSlot, tSec, pal, tone);

    const dw = vw * 2;
    const dh = vh * 2;
    const ox = Math.floor((w - dw) / 2);
    const oy = Math.floor((h - dh) / 2);
    const mainSafeRect: CharacterSafeRect = {
      x0: ox + 2,
      y0: oy + 2,
      x1: ox + dw - 2,
      y1: oy + dh - 2,
    };

    const spriteOpts: DrawRigOptions = {
      cqColorMode: ctrlCfg.cqColorMode,
      outlineMode: ctrlCfg.outlineMode,
      outlineRatio: ctrlCfg.outlineRatio,
      customRig: showingPrev ? null : ctrlCfg.customRig,
      rimHex,
      hitFlash,
      perfTier: ctrlCfg.perfTier,
      integerSnap: true,
      safeRect: mainSafeRect,
    };

    let plaqueHandle: PlaquePaintHandle | null = null;
    if (ctrlCfg.plaquePreview) {
      plaqueHandle = renderBattlePlaque(
        ctx,
        vCtx,
        ox,
        oy,
        activeDna,
        vSpriteCx,
        groundY,
        pal,
        tone,
        activeToneKey,
        frameState,
        {
          ...spriteOpts,
          maxW: Math.min(42, Math.round(vw * 0.28)),
          maxH: Math.min(46, vh - 6),
          active: !showingPrev,
          hpPct: ch.metrics.isCivilian
            ? 1
            : kernel.clamp(ch.metrics.hp / Math.max(20, ch.metrics.hp), 0.15, 1),
        },
      );
    }

    const cardX = Math.max(
      spriteAnchorX + (metrics.isCompact ? 18 : 22),
      Math.round(vw * (metrics.isCompact ? 0.42 : 0.45)),
    );
    const cardW = Math.max(52, vw - cardX - 4);
    const cardY = 4;
    const cardH = Math.max(36, vh - 8);
    const cardSlideP = kernel.easeOutCubic(kernel.clamp((simMs - 100) / 240, 0, 1));
    const slideSpan = Math.min(18, Math.round(cardW * 0.24));
    const cxDraw = Math.round(cardX + (1 - cardSlideP) * slideSpan);
    const headBarH = cardH < 44 ? 8 : 10;
    const footH = cardH < 44 ? 7 : 8;
    const footY = cardY + cardH - footH - 2;
    const barY = Math.min(
      footY - 6,
      cardY + headBarH + Math.max(10, Math.round((footY - (cardY + headBarH)) * 0.56)),
    );
    const showIcon = cardW >= 82 && cardH >= 46;
    kernel.drawBeveledCard(vCtx, cxDraw, cardY, cardW, cardH, pal, tone, {
      active: (isChange && simMs >= switchMs) || ch.stageVariant === "boss_rift",
      hatch: true,
    });
    vCtx.fillStyle = tone.mid;
    vCtx.fillRect(cxDraw + 2, cardY + 2, cardW - 4, headBarH);
    vCtx.fillStyle = tone.hi;
    vCtx.fillRect(cxDraw + 2, cardY + 2 + headBarH, cardW - 4, 1);

    if (showIcon) {
      kernel.drawMatrix16(
        vCtx,
        ch.spriteDna.iconKey,
        cxDraw + cardW - 18,
        cardY + headBarH + 4,
        pal,
        tone,
        1,
      );
    }

    const barW = Math.max(24, cardW - (showIcon ? 24 : 10));
    const barPct = ch.metrics.isCivilian ? 0.35 : kernel.clamp(ch.metrics.threat / 100, 0.2, 1);
    kernel.drawSegmentedBar(vCtx, cxDraw + 4, barY, barW, 5, barPct * cardSlideP, pal, {
      segs: metrics.isCompact ? 6 : 8,
      hiCol: tone.hi,
      midCol: tone.mid,
    });

    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(cxDraw + 3, footY, cardW - 6, footH);
    vCtx.fillStyle = tone.dark;
    vCtx.fillRect(cxDraw + 3, footY, cardW - 6, 1);

    const sealEv = (stageData.timeline.events || []).find((e) => typeof e.sealAtMs === "number");
    if (sealEv && typeof sealEv.sealAtMs === "number" && simMs >= sealEv.sealAtMs) {
      const sealX = kernel.clamp(cxDraw + cardW - 18, cxDraw + 16, vw - 14);
      const sealY = Math.min(footY - 6, cardY + headBarH + 10);
      kernel.drawPixelSeal(
        vCtx,
        ch.sealText,
        sealX,
        sealY,
        kernel.clamp((simMs - sealEv.sealAtMs) / 220, 0, 1),
        pal,
        tone,
      );
    }

    kernel.drawWeather(vCtx, vw, vh, ctxData.weather, tSec, ctxData.seed, pal, ctrlCfg.perfTier);

    ctx.save();
    ctx.fillStyle = pal.K0;
    ctx.fillRect(0, 0, w, h);
    ctx.translate(shakeX * 2, shakeY * 2);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(vCanvas, 0, 0, vw, vh, ox, oy, dw, dh);

    let renderMeta: DrawRigResult | null = null;
    if (plaqueHandle) {
      renderMeta = plaqueHandle.paintSpriteOnMain();
    } else {
      const leftZoneMaxW = Math.max(36, Math.round((cardX - 4) * 2));
      renderMeta = drawRigOnMainCtx(
        ctx,
        activeDna,
        ox + vSpriteCx * 2,
        oy + vSpriteGroundY * 2,
        pal,
        tone,
        activeToneKey,
        frameState,
        {
          ...spriteOpts,
          maxDrawH: Math.round(h * 0.76),
          maxDrawW: Math.min(Math.round(w * 0.36), leftZoneMaxW),
        },
      );
    }

    const breakEv = (stageData.timeline.events || []).find((e) => e.frameBreak);
    if (
      breakEv &&
      ctrlCfg.enableFrameBreak &&
      simMs >= breakEv.startMs &&
      simMs <= breakEv.startMs + 340
    ) {
      if (!shatterCv) shatterCv = kernel.createOffscreen(vw, vh);
      if (shatterCv) {
        if (shatterCv.width !== vw || shatterCv.height !== vh) {
          shatterCv.width = vw;
          shatterCv.height = vh;
        }
        const shCtx = shatterCv.getContext("2d");
        if (shCtx) {
          shCtx.clearRect(0, 0, vw, vh);
          shCtx.imageSmoothingEnabled = false;
          drawClassicMonoShatter(
            shCtx,
            vw,
            vh,
            spriteAnchorX,
            groundY - 14,
            (simMs - breakEv.startMs) / 340,
            ctxData.seed,
            pal,
            metrics.scale,
          );
          ctx.drawImage(shatterCv, 0, 0, vw, vh, ox, oy, dw, dh);
        }
      }
    }
    ctx.restore();

    ctx.save();
    ctx.translate(shakeX, shakeY);
    const badgeMaxW = Math.max(76, Math.floor(w * (metrics.isCompact ? 0.44 : 0.52)));
    kernel.drawCornerBadge(
      ctx,
      ctrlCfg.plaquePreview ? "TOKEN // CQ2.1" : ch.badgeText,
      pal,
      tone,
      badgeMaxW,
    );

    if (cardSlideP > 0.35) {
      const tx = ox + (cxDraw + 4) * 2;
      const tw = Math.max(44, (cardW - 8) * 2);
      const nameTxt = ch.coreName || ch.target;
      const roleTxt = showingPrev ? diff.prevRole || ch.role : ch.role;
      const headMidY = oy + (cardY + 2 + headBarH * 0.5) * 2;
      const subMidY =
        oy + (cardY + headBarH + Math.max(6, Math.round((barY - (cardY + headBarH)) * 0.52))) * 2;
      ctx.fillStyle = pal.K0;
      ctx.font =
        (metrics.isCompact ? "900 10.5px" : "900 12px") +
        ' "JetBrains Mono","PingFang SC",monospace';
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(nameTxt.slice(0, 8), tx, headMidY, Math.max(44, tw * 0.56));
      ctx.font = `${metrics.isCompact ? "800 8px" : "800 9px"} "JetBrains Mono","PingFang SC",monospace`;
      ctx.textAlign = "right";
      ctx.fillText(roleTxt.slice(0, 8), tx + tw, headMidY + 0.5, Math.max(36, tw * 0.42));

      const subLine =
        ch.metrics.statPills.length > 0
          ? `[${showingPrev ? diff.prevCamp : ch.camp}] ${ch.metrics.statPills.join(" · ")}`
          : `[${showingPrev ? diff.prevCamp : ch.camp}] ${ch.traits.personality || ch.panel || "档案记录"}`;
      kernel.drawComicText(
        ctx,
        subLine,
        tx,
        subMidY,
        pal.K3,
        pal.K0,
        "left",
        `${metrics.isCompact ? "800 8px" : "800 9px"} "JetBrains Mono","PingFang SC",monospace`,
        1.8,
        Math.max(36, tw - (showIcon ? 32 : 8)),
      );

      let footText = "";
      if (isChange && simMs >= switchMs && diff.changes.length > 0) {
        const c0 = diff.changes[0];
        if (c0) footText = `${c0.field}: ${c0.prev} → ${c0.cur}`;
      } else if (ch.traits.quote) {
        footText = `“${ch.traits.quote}”`;
      } else {
        footText = (ch.keywords || []).slice(0, 3).join(" · ") || ctxData.loc;
      }
      kernel.drawComicText(
        ctx,
        footText,
        tx + 1,
        oy + (footY + footH * 0.5) * 2,
        tone.hi,
        pal.K0,
        "left",
        `${metrics.isCompact ? "800 8px" : "800 8.5px"} "JetBrains Mono","PingFang SC",monospace`,
        1.6,
        Math.max(36, tw - 4),
      );
    }
    ctx.restore();

    return {
      simMs,
      durMs,
      phase: showingPrev ? "prev_hold" : isChange ? "changed" : "debut",
      activeToneKey,
      dna: activeDna,
      outlineMode: renderMeta?.outlineMode || ctrlCfg.outlineMode,
    };
  }

  return {
    RENDERER_VER: CHARACTER_RENDERER_VER,
    get ENGINE_VER() {
      return CQ_ENGINE_VERSION;
    },
    normalizeData,
    getDurationMs,
    getPreviewMs,
    getTriggers,
    renderFrame,
    drawRigOnMainCtx,
    renderBattlePlaque,
    registerToSpriteBank,
    removeFromSpriteBank,
    listSpriteBank,
    releaseSpriteCache,
    clearCache: releaseSpriteCache,
    setProjectionAdapter: (adapter?: StageDomainProjectionAdapter) => {
      parser.setProjectionAdapter?.(adapter);
    },
  };
}

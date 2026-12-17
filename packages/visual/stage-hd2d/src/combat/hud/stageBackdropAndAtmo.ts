/**
 * CombatRendererModule — Layers 1-3: HD-2D backdrop, ground scars/hazards, and atmosphere focus.
 */
import type { ElemRamp, Hd2dPalette, ToneRamp } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../../types.js";
import type { CombatTokenPainter } from "../tokenPainter.js";
import type {
  CombatAtmoFocus,
  CombatFieldHazard,
  CombatFxState,
  CombatNormalizedBeat,
  CombatNormalizedData,
  CombatVfxExtLike,
  UnitPosition,
} from "../types.js";
import type { CombatVfxPipeline } from "../vfxPipeline.js";

export interface StageBackdropAndAtmoDeps {
  readonly kernel: StageCanvasKernel;
  readonly vfxExt: CombatVfxExtLike;
  readonly drawGroundScars: CombatTokenPainter["drawGroundScars"];
  readonly drawFieldHazards: CombatTokenPainter["drawFieldHazards"];
  readonly resolveElemRamp: CombatVfxPipeline["resolveElemRamp"];
}

export interface StageBackdropAndAtmoParams {
  readonly vCtx: CanvasRenderingContext2D;
  readonly vw: number;
  readonly vh: number;
  readonly horizonY: number;
  readonly tSec: number;
  readonly rawIdx: number;
  readonly beatT: number;
  readonly inActive: boolean;
  readonly isNoHit: boolean;
  readonly hitCut: number;
  readonly data: CombatNormalizedData;
  readonly beat: CombatNormalizedBeat;
  readonly activeHazards: readonly CombatFieldHazard[];
  readonly allyPos: readonly UnitPosition[];
  readonly foePos: readonly UnitPosition[];
  readonly atkPos: UnitPosition;
  readonly defPos: UnitPosition;
  readonly pal: Hd2dPalette;
  readonly tone: ToneRamp;
  readonly matElemRamp: ElemRamp;
  readonly fxState?: CombatFxState | null;
}

export function renderStageBackdropAndAtmo(
  deps: StageBackdropAndAtmoDeps,
  params: StageBackdropAndAtmoParams,
): void {
  const { kernel: K, vfxExt: V, drawGroundScars, drawFieldHazards, resolveElemRamp } = deps;
  const {
    vCtx,
    vw,
    vh,
    horizonY,
    tSec,
    rawIdx,
    beatT,
    inActive,
    isNoHit,
    hitCut,
    data,
    beat,
    activeHazards,
    allyPos,
    foePos,
    atkPos,
    defPos,
    pal,
    matElemRamp,
    fxState,
  } = params;

  const ctx5 = data.context;
  const ctl5 = data.control;
  const rec = beat.recipe;
  const I = beat.intensity;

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
}

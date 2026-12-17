/**
 * CombatRendererModule — VFX primitives, shared trajectory context, and ramp/tone resolvers.
 */
import type { ElemRamp, Hd2dPalette, ToneRamp, WorldAdapterRegistry } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../../types.js";
import type {
  CombatFxCoord,
  CombatNormalizedBeat,
  CombatVfxExtLike,
  CombatVfxOverlayItem,
  DebrisCfg,
} from "../types.js";

export interface CombatVfxPipelineDeps {
  readonly kernel: StageCanvasKernel;
  readonly vfxExt: CombatVfxExtLike;
  readonly worldAdapters: WorldAdapterRegistry;
}

export interface TrajectoryContext {
  readonly vw: number;
  readonly traj: string;
  readonly mat: string;
  readonly actP: number;
  readonly preP: number;
  readonly beat: CombatNormalizedBeat;
  readonly fx: CombatFxCoord;
  readonly pal: Hd2dPalette;
  readonly tone: ToneRamp;
  readonly mTone: ElemRamp;
  readonly sc: number;
  readonly isHeavy: boolean;
  readonly isMiss: boolean;
  readonly baseDir: number;
  readonly isLowSweep: boolean;
  readonly isHighDrop: boolean;
  readonly atkMidY: number;
  readonly tgtMidY: number;
  readonly vfxOverlays: CombatVfxOverlayItem[];
}

export function evalBallisticDebris(
  deps: CombatVfxPipelineDeps,
  vCtx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  groundY: number,
  age: number,
  count: number,
  seed: number,
  pal: Hd2dPalette,
  tone: ToneRamp,
  cfg: DebrisCfg = {},
): void {
  const { kernel: K } = deps;
  if (age <= 0 || count <= 0) return;
  const cap = Math.min(16, count);
  const rng = K.makeRng(seed);
  const dir = cfg.dir ?? 1;
  const speed = cfg.speed ?? 74;
  const g = cfg.gravity ?? 175;
  for (let i = 0; i < cap; i++) {
    const maxLife = 0.32 + rng() * 0.22;
    if (age > maxLife) continue;
    const prog = age / maxLife;
    const ang = cfg.cone ? (dir > 0 ? 0 : Math.PI) + (rng() - 0.5) * 1.1 : rng() * Math.PI * 2;
    const spd = (0.32 + rng() * 0.82) * speed;
    const dt = age * (1 - 0.28 * prog);
    const px = Math.round(ox + (rng() - 0.5) * 8 + (Math.cos(ang) * spd + (cfg.biasX ?? 0)) * dt);
    let pyRaw =
      oy +
      (rng() - 0.5) * 10 +
      (Math.sin(ang) * spd + (cfg.biasY ?? -22)) * dt +
      0.5 * g * age * age;
    if (pyRaw > groundY) pyRaw = groundY - (pyRaw - groundY) * 0.35;
    const py = Math.round(pyRaw);
    const w = prog < 0.62 && i % 2 === 0 ? 3 : 2;
    const h = 2;
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(px - 1, py - 1, w + 2, h + 2);
    vCtx.fillStyle = i % 3 === 0 ? tone.mid : pal.K2;
    vCtx.fillRect(px, py, w, h);
    vCtx.fillStyle = i % 2 === 0 ? pal.K3 : tone.hi;
    vCtx.fillRect(px, py, Math.max(1, w - 1), 1);
  }
}

export function evalConvergeMotes(
  deps: CombatVfxPipelineDeps,
  vCtx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  prog: number,
  _count: number,
  _seed: number,
  pal: Hd2dPalette,
  tone: ToneRamp,
  radius = 16,
): void {
  const { kernel: K } = deps;
  if (prog <= 0 || prog >= 1) return;
  const p = K.easeInQuad(prog);
  const r = Math.round(radius * (1 - p));
  for (let i = 0; i < 2; i++) {
    const ang = prog * Math.PI * 2.2 + i * Math.PI;
    const px = Math.round(cx + Math.cos(ang) * r);
    const py = Math.round(cy + Math.sin(ang) * r * 0.72);
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(px - 2, py - 2, 5, 5);
    vCtx.fillStyle = tone.hi;
    vCtx.fillRect(px - 1, py - 1, 3, 3);
    vCtx.fillStyle = pal.K3;
    vCtx.fillRect(px, py, 1, 1);
  }
}

export function resolveElemRamp(
  deps: CombatVfxPipelineDeps,
  mat: string,
  pal: Hd2dPalette,
  fallbackTone?: ToneRamp,
): ElemRamp {
  const { kernel: K, worldAdapters: WA } = deps;
  const ramps = pal.ELEM_RAMPS;
  const cm = WA.getCustomMaterial(mat);
  if (cm) {
    const ct = K.getTone(pal, cm.toneKey);
    return {
      core: pal.K3,
      hi: ct.hi,
      mid: ct.mid,
      dark: ct.dark,
      outline: ct.outline || pal.OUTLINE.ink || pal.K0,
    };
  }
  if (mat === "thermal_smoke" || mat === "thermal_flame") return ramps.fire;
  if (mat === "cryo_shard") return ramps.ice;
  if (mat === "voltaic_arc") return ramps.lightning;
  if (mat === "caustic_mist") return ramps.poison;
  if (mat === "holy_light") return ramps.holy;
  if (mat === "shadow_void") return ramps.void;
  if (mat === "steel" || mat === "kinetic_shock") return ramps.steel;
  const fb = fallbackTone ?? pal.GOLD;
  return {
    core: pal.K3,
    hi: fb.hi,
    mid: fb.mid,
    dark: fb.dark,
    outline: fb.outline || pal.OUTLINE.ink || pal.K0,
  };
}

export function resolveMaterialTone(
  deps: CombatVfxPipelineDeps,
  mat: string,
  pal: Hd2dPalette,
  fallbackTone?: ToneRamp,
): ElemRamp {
  return resolveElemRamp(deps, mat, pal, fallbackTone);
}

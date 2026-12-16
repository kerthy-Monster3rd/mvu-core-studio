/**
 * L2b · CombatRendererModule — HD-2D 7-layer combat theater rendering pipeline.
 * Pure TypeScript port of MVU-Project-Masic 03-l2b-combat-renderer.js.
 * Pure DI module: zero host globals, zero global probing, zero unsafe casts.
 */
import {
  createRenderer,
  sampleEffectTracks,
  stripCampSuffix,
  type AtmoKey,
  type BiomeKey,
  type CqPixelRenderer,
  type CqRig,
  type ElemRamp,
  type Hd2dPalette,
  type OutlineMode,
  type StandMaterial,
  type StageMetrics,
  type ToneKey,
  type ToneRamp,
  type WorldAdapterRegistry,
  type WorldPackAssetEntry,
} from "@mvu/pixel-core";
import type {
  PerfTier,
  PortraitGenes,
  SpriteBankAdapter,
  SpriteTokenEntry,
  StageCanvasKernel,
} from "./types.js";

/* ==================== Structural Interfaces (DI Boundaries) ==================== */

export interface CombatAtmoFocus {
  readonly active: boolean;
  readonly mode: "support" | "windup" | "impact";
  readonly focusX: number;
  readonly focusY: number;
  readonly windP?: number;
  readonly intensity: number;
  readonly ramp: ElemRamp;
  readonly tone?: ToneRamp;
}

export interface CombatImpactVignetteConfig {
  readonly vigAlpha: number;
  readonly letterboxAmt: number;
  readonly focusVx: number;
  readonly focusVy: number;
  readonly ramp: ElemRamp;
}

export interface CombatWrapShieldOpts {
  readonly variantId?: string;
  readonly fade?: number;
  readonly cracking?: boolean;
}

export interface CombatLightningOpts {
  readonly segs?: number;
  readonly amp?: number;
  readonly branches?: number;
  readonly noEndSpark?: boolean;
}

export interface CombatVfxExtLike {
  readonly drawMaterializedBow: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    drawAmt: number,
    recoil: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawMaterializedCrossbow: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    loaded: boolean,
    recoil: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawMaterializedFirearm: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    recoil: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawMaterializedStaff: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    chargeP: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawArrowProjectile: (
    vCtx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    dir: number,
    prog: number,
    sc: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    dyOff?: number,
    arcH?: number,
    withBow?: boolean,
    variantId?: string,
  ) => void;
  readonly drawCrossbowBolt: (
    vCtx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    dir: number,
    prog: number,
    sc: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    dyOff?: number,
    variantId?: string,
  ) => void;
  readonly drawArcaneBolt: (
    vCtx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    dir: number,
    prog: number,
    sc: number,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    mat?: string,
  ) => void;
  readonly drawThrustCone: (
    vCtx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    prog: number,
    dir: number,
    sc: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isRapier?: boolean,
    variantId?: string,
  ) => void;
  readonly drawKineticBurst: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    prog: number,
    sc: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawMuzzleScatter: (
    vCtx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    dir: number,
    prog: number,
    sc: number,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    count?: number,
    variantId?: string,
  ) => void;
  readonly drawSmokeBlast: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    prog: number,
    seed: number,
    pal: Hd2dPalette,
  ) => void;
  readonly drawFlamePillar: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    h: number,
    w: number,
    prog: number,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    hiTone?: ToneRamp,
  ) => void;
  readonly drawWrapShield: (
    vCtx: CanvasRenderingContext2D,
    style: string,
    cx: number,
    cy: number,
    dir: number,
    openP: number,
    actP: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    opts?: CombatWrapShieldOpts,
  ) => void;
  readonly drawCrescentSmear: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    dir: number,
    prog: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isHeavy?: boolean,
  ) => void;
  readonly drawAngularLightning: (
    vCtx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isHeavy?: boolean,
    prog?: number,
    opts?: CombatLightningOpts,
  ) => void;
  readonly drawTetherLash: (
    vCtx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    dir: number,
    prog: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawArcLobProjectile: (
    vCtx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    dir: number,
    prog: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawCqToxicSplash: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    prog: number,
    sc: number,
    seed: number,
    pal: Hd2dPalette,
  ) => void;
  readonly drawMeleeWeaponSweep: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    prog: number,
    sc: number,
    wKey: string,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isHeavy?: boolean,
    variantId?: string,
  ) => void;
  readonly drawHammerWeapon: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    prog: number,
    sc: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    tier?: number,
    isHighDrop?: boolean,
    isLowSweep?: boolean,
    variantId?: string,
  ) => void;
  readonly drawSkyDropWeapon: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    prog: number,
    sc: number,
    mat: string,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isHeavy?: boolean,
  ) => void;
  readonly drawSpellBarrage: (
    vCtx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    dir: number,
    prog: number,
    sc: number,
    mat: string,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    count?: number,
    variantId?: string,
  ) => void;
  readonly drawFrostSpike: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    h: number,
    w: number,
    tilt: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
  ) => void;
  readonly drawHd2dAtmosphere: (
    vCtx: CanvasRenderingContext2D,
    vw: number,
    vh: number,
    horizonY: number,
    ctx: { readonly atmo?: string },
    tSec: number,
    pal: Hd2dPalette,
    focus?: CombatAtmoFocus | null,
  ) => void;
  readonly drawElementalShatterShards: (
    vCtx: CanvasRenderingContext2D,
    vw: number,
    vh: number,
    cx: number,
    cy: number,
    dir: number,
    prog: number,
    seed: number,
    moveScale: number,
    ramp: ElemRamp,
    isExecute: boolean,
  ) => void;
  readonly drawHd2dImpactVignette: (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    fx: number,
    fy: number,
    cfg: CombatImpactVignetteConfig,
    pal: Hd2dPalette,
  ) => void;
}

export interface CombatWeaponArchetype {
  readonly trajectory: string;
  readonly label?: string;
}

export interface CombatWeaponVariantDef {
  readonly id: string;
  readonly label: string;
}

export interface CombatWeaponVariantOwner {
  readonly id: string;
  readonly label: string;
  readonly weaponKey: string;
  readonly isCustom?: boolean;
  readonly customVariant?: WorldPackAssetEntry | null;
}

export interface CombatUnitStatus {
  readonly kind: string;
  readonly label?: string;
  readonly toneKey?: string;
}

export interface CombatAtomicUnit {
  readonly name: string;
  readonly side: "ally" | "foe";
  readonly seed: number;
  readonly hp: number;
  readonly maxHp: number;
  readonly shield: number;
  readonly vehicle: number;
  readonly archetype: string;
  readonly sizeClass: string;
  readonly qualityTier: number;
  readonly isSwarm: boolean;
  readonly countMax: number;
  readonly stackStyle?: string | null;
  readonly swarmState?: string;
  readonly zeroHpBehavior?: string;
  readonly altitude?: string;
  readonly baselineLow?: boolean;
  readonly hasDebuff?: boolean;
  readonly statuses?: readonly CombatUnitStatus[];
  readonly isHero?: boolean;
  readonly isMain?: boolean;
  readonly slotIdx?: number;
  readonly role?: string;
}

export interface CombatVisualFrame {
  readonly chamfer: number;
  readonly hatch: number;
  readonly crown: number;
}

export interface CombatVisualUnit extends CombatAtomicUnit {
  readonly toneKey: ToneKey;
  readonly frame: CombatVisualFrame;
  readonly portrait: PortraitGenes;
}

export interface CombatBeatSnapshot {
  readonly allyHp: readonly number[];
  readonly allySh: readonly number[];
  readonly allyVh: readonly number[];
  readonly foeHp: readonly number[];
  readonly foeSh: readonly number[];
  readonly foeVh: readonly number[];
}

export interface CombatFieldHazard {
  readonly kind: string;
  readonly label: string;
  readonly targetSide: "ally" | "foe";
  readonly targetIdx: number;
  readonly bornBeat: number;
}

export interface CombatBeatIntensity {
  readonly tier: number;
  readonly label: string;
  readonly scale: number;
  readonly shake: number;
  readonly knock: number;
  readonly lift: number;
  readonly debris: number;
  readonly scar: boolean;
}

export interface CombatBeatArtifact {
  readonly name: string;
  readonly rawName?: string;
  readonly desc?: string;
  readonly iconKey: string;
  readonly qualityTier: number;
  readonly charges?: string | number;
  readonly modeLabel: string;
  readonly weaponWeight?: "heavy" | "light" | "std";
  readonly fieldHazard?: { readonly label: string } | null;
  readonly customIconRig?: CqRig | null;
}

export interface CombatBeatRoll {
  readonly total?: number | null;
  readonly advantageDelta?: number | null;
}

export interface CombatBeatOrthoTags {
  readonly form: string | null;
  readonly elem: string | null;
  readonly mech: string | null;
  readonly explicit?: boolean;
  readonly rawTag?: string;
}

export interface CombatAtomicBeat {
  readonly bIdx: number;
  readonly side: "ally" | "foe";
  readonly targetSide: "ally" | "foe";
  readonly atkIdx: number;
  readonly defIdx: number;
  readonly targetIdxs: readonly number[];
  readonly killedIdxs: readonly number[];
  readonly actionTopology: string;
  readonly isSelf: boolean;
  readonly isAssist: boolean;
  readonly isControl: boolean;
  readonly controlLabel?: string;
  readonly mpCost?: number;
  readonly isActiveSkill?: boolean;
  readonly atkName?: string;
  readonly defName?: string;
  readonly move: string;
  readonly roll?: CombatBeatRoll | null;
  readonly outcome: string;
  readonly missKind?: string | null;
  readonly defenseEvent?: string | null;
  readonly orthoTags?: CombatBeatOrthoTags;
  readonly routeTier?: string;
  readonly weaponKey: string;
  readonly weaponLabel?: string;
  readonly weaponVariant?: string | null;
  readonly weaponVariantLabel?: string | null;
  readonly weaponVariantExplicit?: boolean;
  readonly customWeaponVariant?: WorldPackAssetEntry | null;
  readonly baseTrajectory: string;
  readonly baseMaterial: string;
  readonly baseCadence?: string;
  readonly toneKey: string;
  readonly isAoe: boolean;
  readonly isMultiHit: boolean;
  readonly hitCount?: number;
  readonly multiParts: readonly number[];
  readonly isDotTick: boolean;
  readonly artifact?: CombatBeatArtifact | null;
  readonly swarmLoss: number;
  readonly spawnedHazard?: CombatFieldHazard | null;
  readonly hazardsBefore: readonly CombatFieldHazard[];
  readonly hazardsAfter: readonly CombatFieldHazard[];
  readonly dmg: number;
  readonly shieldAbsorb?: number;
  readonly shieldBroken?: boolean;
  readonly vehicleAbsorb?: number;
  readonly vehicleBroken?: boolean;
  readonly fullAbsorb: boolean;
  readonly trueDmg: boolean;
  readonly killed: boolean;
  readonly zeroHpBehavior?: string | null;
  readonly intensityTier: number;
  readonly intensity: CombatBeatIntensity;
  readonly pre: CombatBeatSnapshot;
  readonly post: CombatBeatSnapshot;
  readonly beatSeed: number;
}

export interface CombatRoundInfo {
  readonly roundTag: string;
  readonly initiativeLabel?: string;
  readonly initiativeSide?: string | null;
}

export interface CombatAtomicContext {
  readonly floorId?: number;
  readonly kind?: string;
  readonly seed: number;
  readonly geneSeed?: number;
  readonly loc?: string;
  readonly locSummary?: string;
  readonly time?: string;
  readonly indoor: boolean;
  readonly activeWorldPacks: readonly string[];
  readonly worldPackLabels?: readonly string[];
  readonly worldDomain: string;
  readonly worldDomainLabel: string;
  readonly adapterId?: string;
  readonly adapterLabel: string;
  readonly propStyle?: string;
  readonly biome?: string;
  readonly weather?: string;
  readonly atmo?: string;
  readonly round: CombatRoundInfo;
}

export interface CombatRecipeLock {
  readonly windup?: string;
  readonly trajectory?: string;
  readonly material?: string;
  readonly cadence?: string;
  readonly impact?: string;
  readonly aftermath?: string;
  readonly modifier?: string;
  readonly weaponVariant?: string;
}

export interface CombatAtomicControl {
  readonly seed: number;
  readonly recipeSalt?: number;
  readonly chaosMix?: boolean;
  readonly recipeLock?: CombatRecipeLock | null;
  readonly enableInvertFlash?: boolean;
  readonly enableFrameBreak?: boolean;
}

export interface CombatAtomicScene {
  readonly context: CombatAtomicContext;
  readonly roster: {
    readonly allies: readonly CombatAtomicUnit[];
    readonly foes: readonly CombatAtomicUnit[];
  };
  readonly timeline: {
    readonly events: readonly CombatAtomicBeat[];
    readonly beatMs: number;
  };
  readonly delta?: unknown;
  readonly control: CombatAtomicControl;
}

export interface CombatNormalizeInput {
  readonly parsed: unknown;
  readonly scene: Record<string, unknown>;
  readonly statData?: unknown;
  readonly prevStat?: unknown;
  readonly heroWeapon?: string;
  readonly rawFightText?: string;
  readonly floorId: number;
}

export interface CombatParserLike {
  readonly WEAPON_ARCHETYPES: Readonly<Record<string, CombatWeaponArchetype>>;
  readonly WEAPON_VARIANTS?: Readonly<Record<string, readonly CombatWeaponVariantDef[]>>;
  readonly findWeaponVariantOwner: (variantId: string) => CombatWeaponVariantOwner | null;
  readonly normalizeCombatScene: (input: CombatNormalizeInput) => CombatAtomicScene;
}

export interface CombatSpriteDrawAnimState {
  readonly tSec: number;
  readonly phase: "idle" | "attack" | "hit" | "downed";
  readonly progress: number;
  readonly breath: number;
  readonly strikeKick: number;
}

export interface CombatSpriteDrawOpts {
  readonly maxDrawW: number;
  readonly maxDrawH: number;
  readonly hitFlash: boolean;
  readonly flipX: boolean;
  readonly integerSnap: boolean;
  readonly safeRect: {
    readonly x0: number;
    readonly y0: number;
    readonly x1: number;
    readonly y1: number;
  } | null;
}

export interface CombatSpriteTokenEntry extends SpriteTokenEntry {
  readonly schema?: string;
  readonly meta?: { readonly overflow?: boolean };
  readonly drawSprite?: (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    animState: CombatSpriteDrawAnimState,
    drawOpts: CombatSpriteDrawOpts,
  ) => void;
}

export interface CombatSpriteBankLike extends SpriteBankAdapter {
  readonly resolve?: (
    raw: string,
    opts?: { readonly scopeId?: string },
  ) => CombatSpriteTokenEntry | null;
  readonly get?: (key: string) => CombatSpriteTokenEntry | null;
}

export interface CombatStageHooks {
  readonly drawStageBackdrop?: (
    vCtx: CanvasRenderingContext2D,
    args: {
      readonly vw: number;
      readonly vh: number;
      readonly horizonY: number;
      readonly tSec: number;
      readonly pal: Hd2dPalette;
      readonly K: StageCanvasKernel;
      readonly data: CombatNormalizedData;
    },
  ) => void;
  readonly drawUnitOverlay?: (
    vCtx: CanvasRenderingContext2D,
    args: {
      readonly unit: CombatVisualUnit;
      readonly cx: number;
      readonly groundY: number;
      readonly hp: number;
      readonly isActive: boolean;
      readonly tSec: number;
      readonly pal: Hd2dPalette;
      readonly K: StageCanvasKernel;
    },
  ) => void;
  readonly drawCustomFx?: (
    vCtx: CanvasRenderingContext2D,
    args: {
      readonly vw: number;
      readonly vh: number;
      readonly beat: CombatNormalizedBeat;
      readonly beatT: number;
      readonly fx: CombatFxCoord;
      readonly pal: Hd2dPalette;
      readonly tone: ToneRamp;
      readonly tSec: number;
      readonly K: StageCanvasKernel;
    },
  ) => boolean | undefined;
}

export interface CombatRendererDeps {
  readonly kernel: StageCanvasKernel;
  readonly vfxExt: CombatVfxExtLike;
  readonly parser: CombatParserLike;
  readonly worldAdapters: WorldAdapterRegistry;
  readonly spriteBank?: CombatSpriteBankLike | null;
  readonly stageHooks?: CombatStageHooks | null;
}

/* ==================== Domain Types ==================== */

export interface CombatCadenceProfile {
  readonly key: "snap" | "standard" | "heavy_charge" | "delayed_burst";
  readonly windEnd: number;
  readonly hitCut: number;
  readonly actDur: number;
  readonly label: string;
}

export interface CombatRecipeLabels {
  readonly windup: string;
  readonly trajectory: string;
  readonly material: string;
  readonly cadence: string;
  readonly impact: string;
  readonly aftermath: string;
  readonly modifier: string;
  readonly weaponVariant: string;
}

export interface CombatDeckMeta {
  readonly primarySig: string;
  readonly uniqueInScene: boolean;
  readonly primaryPoolSize: number;
  readonly deckCycles: number;
}

export interface CombatRecipe {
  readonly windup: string;
  readonly trajectory: string;
  readonly material: string;
  readonly cadenceKey: string;
  readonly cadence: CombatCadenceProfile;
  readonly impact: string;
  readonly aftermath: string;
  readonly modifier: string;
  readonly shieldStyle: "dome" | "bulwark";
  readonly weaponKeyOverride: string;
  readonly weaponVariant: string;
  readonly weaponVariantLabel: string;
  readonly deckMeta: CombatDeckMeta;
  readonly labels: CombatRecipeLabels;
}

export interface CombatDeckSummary {
  readonly sceneUniquePrimary: number;
  readonly sceneUniqueFull: number;
  readonly persistentDrawn: number;
  readonly deckCycles: number;
}

export interface CombatNonRepeatingDeck {
  readonly draw: (
    beat: CombatAtomicBeat,
    chaosMix?: boolean,
    recipeLock?: CombatRecipeLock | null,
  ) => CombatRecipe;
  readonly getSummary: () => CombatDeckSummary;
}

export interface CombatNormalizedBeat extends CombatAtomicBeat {
  readonly recipe: CombatRecipe;
}

export interface CombatNormalizedContext extends CombatAtomicContext {
  readonly biome: BiomeKey;
  readonly biomeLabel: string;
  readonly weather: string;
  readonly weatherLabel: string;
  readonly atmo: AtmoKey;
  readonly atmoLabel: string;
}

export interface CombatNormalizedControl extends CombatAtomicControl {
  readonly deckSummary: CombatDeckSummary;
  readonly perfTier: PerfTier;
  readonly paletteId: string;
  readonly enableInvertFlash: boolean;
  readonly enableFrameBreak: boolean;
}

export interface CombatNormalizedData {
  readonly context: CombatNormalizedContext;
  readonly roster: {
    readonly allies: readonly CombatVisualUnit[];
    readonly foes: readonly CombatVisualUnit[];
  };
  readonly timeline: {
    readonly events: readonly CombatNormalizedBeat[];
    readonly beatMs: number;
  };
  readonly delta?: unknown;
  readonly control: CombatNormalizedControl;
}

export interface CombatTrigger {
  readonly source: "studio" | "stage";
  readonly kind: string;
  readonly floorId: number;
  readonly id: string;
  readonly atMs: number;
  readonly stopMs: number;
  readonly invMs: number;
  readonly invKind: string;
  readonly evType: "strike" | "crit" | "miss" | "fumble";
  readonly beat: CombatNormalizedBeat;
}

export interface CombatSceneInput {
  readonly loc?: string;
  readonly weather?: string;
  readonly statData?: unknown;
  readonly prevStat?: unknown;
  readonly rawFightText?: string;
  readonly deckHistory?: Set<string> | null;
  readonly [key: string]: unknown;
}

export interface CombatFloorCtxInput {
  readonly loc?: string;
  readonly weather?: string;
  readonly statData?: unknown;
  readonly rawStat?: unknown;
  readonly prevStat?: unknown;
  readonly prevStatData?: unknown;
  readonly heroWeapon?: string;
  readonly floorId?: number;
}

export interface CombatFxState {
  readonly pal?: Hd2dPalette;
  readonly paletteId?: string;
  readonly metrics?: StageMetrics;
  readonly tickerStyle?: "tactical" | "float" | "minimal";
  readonly scopeId?: string;
}

export interface CombatRenderRect {
  readonly w: number;
  readonly h: number;
}

export interface CombatFxCoord {
  readonly fromX: number;
  readonly fromY: number;
  readonly targetX: number;
  readonly targetY: number;
}

export interface CombatRenderFrameResult {
  readonly adapterLabel: string;
  readonly worldDomainLabel: string;
  readonly beatIdx: number;
  readonly beatNum: number;
  readonly beatTotal: number;
  readonly inActive: boolean;
  readonly postImpact: boolean;
  readonly snap: CombatBeatSnapshot;
  readonly activeHazards: readonly CombatFieldHazard[];
  readonly move: string;
  readonly weaponLabel: string;
  readonly toneKey: string;
  readonly actionTopology: string;
  readonly statusTag: string;
  readonly recipeLabels: CombatRecipeLabels;
  readonly routeTier: string;
}

export interface CombatRendererModule {
  readonly BIOME_KEYS: readonly BiomeKey[];
  readonly LABELS: typeof COMBAT_LABELS;
  readonly CADENCE_PROFILES: typeof COMBAT_CADENCE_PROFILES;
  readonly createNonRepeatingDeck: (
    activePackIds: readonly string[],
    seed: number,
    externalUsedSet?: Set<string> | null,
  ) => CombatNonRepeatingDeck;
  readonly normalizeData: (
    kind: string,
    parsed: unknown,
    scene?: CombatSceneInput | null,
    floorCtx?: CombatFloorCtxInput | null,
  ) => CombatNormalizedData;
  readonly parse: (
    kind: string,
    parsed: unknown,
    scene?: CombatSceneInput | null,
    floorCtx?: CombatFloorCtxInput | null,
  ) => CombatNormalizedData;
  readonly getDurationMs: (data: CombatNormalizedData) => number;
  readonly getPreviewMs: (data: CombatNormalizedData, durMs: number) => number;
  readonly getTriggers: (data: CombatNormalizedData, isStudio?: boolean) => CombatTrigger[];
  readonly renderFrame: (
    ctx: CanvasRenderingContext2D,
    vCanvas: HTMLCanvasElement,
    rect: CombatRenderRect,
    simMs: number,
    durMs: number,
    data: CombatNormalizedData,
    fxState?: CombatFxState | null,
  ) => CombatRenderFrameResult | null;
  readonly render: (
    ctx: CanvasRenderingContext2D,
    vCanvas: HTMLCanvasElement,
    rect: CombatRenderRect,
    simMs: number,
    durMs: number,
    data: CombatNormalizedData,
    fxState?: CombatFxState | null,
  ) => CombatRenderFrameResult | null;
  readonly clearCache: () => void;
  readonly dispose: () => void;
}

/* ==================== Static Constants ==================== */

const BIOME_META: Readonly<Record<BiomeKey, { readonly label: string; readonly weather: string }>> =
  {
    ruins: { label: "古遗迹", weather: "dust" },
    forest: { label: "迷雾林", weather: "rain" },
    town: { label: "石砌镇", weather: "dust" },
    mountain: { label: "雪山脊", weather: "snow" },
    castle: { label: "黑曜堡", weather: "embers" },
  };

export const COMBAT_BIOME_KEYS: readonly BiomeKey[] = [
  "ruins",
  "forest",
  "town",
  "mountain",
  "castle",
];

const WEATHER_LABEL: Readonly<Record<string, string>> = {
  rain: "细雨",
  snow: "飞雪",
  embers: "余烬",
  fog: "薄雾",
  dust: "浮尘",
};

const ATMO_META: Readonly<Record<AtmoKey, string>> = {
  day: "昼",
  dusk: "暮",
  night: "夜",
  war: "烽",
};

const ATMO_KEYS: readonly AtmoKey[] = ["day", "dusk", "night", "war"];

export const COMBAT_LABELS = {
  windup: {
    converge: "蓄势凝力",
    sky_rift: "高空压制",
    reticle_lock: "准星锁定",
    stance_brace: "沉身蓄架",
    pulse_charge: "弦力/魔压",
    aura_ring: "踏盘护势",
  } as Readonly<Record<string, string>>,
  trajectory: {
    close_slash: "剑/斧弧斩",
    cross_slash: "刀·交叉快斩",
    linear_thrust: "长矛直刺",
    rapier_thrust: "细剑迅刺",
    point_burst: "拳·近身气爆",
    arrow_shot: "弓·羽箭射击",
    crossbow_bolt: "弩·重矢穿射",
    ballistic_scatter: "枪·实弹散射",
    arcane_bolt: "杖·元素魔弹",
    arrow_volley: "箭雨齐射",
    multi_beam: "法术齐射",
    arc_lob: "抛物投射",
    hammer_smash: "重锤弧砸",
    sky_drop: "高空俯砸",
    chain_zigzag: "折线电弧",
    tether_lash: "链锤·弧甩",
    shadow_rend: "暗影裂爪",
    wrap_shield: "立体护盾",
    support_beam: "治愈光环",
    status_seal: "控场锁定",
  } as Readonly<Record<string, string>>,
  material: {
    steel: "冷铁锐光",
    kinetic_shock: "纯动能气浪",
    thermal_smoke: "火药爆破黑烟",
    thermal_flame: "西幻烈焰火舌",
    cryo_shard: "西幻冰霜晶刺",
    voltaic_arc: "西幻雷霆电弧",
    caustic_mist: "剧毒蚀雾",
    holy_light: "西幻圣辉",
    shadow_void: "西幻暗影",
  } as Readonly<Record<string, string>>,
  cadence: {
    snap: "瞬发(0.22)",
    standard: "标准(0.40)",
    heavy_charge: "蓄力(0.58)",
    delayed_burst: "延迟(0.52)",
  } as Readonly<Record<string, string>>,
  impact: {
    cross_star: "十字爆点",
    shock_ring: "震荡冲击环",
    flame_spire: "热能爆燃",
    prism_shatter: "棱面碎裂",
    arc_web: "电弧火花",
    toxic_bloom: "翻涌毒雾",
    shadow_rift: "暗影裂口",
    none: "无爆点",
  } as Readonly<Record<string, string>>,
  aftermath: {
    sparks_chips: "火星碎甲",
    dust_debris: "扬尘碎石",
    embers_smoke: "余烬浓烟",
    crystal_shards: "飞散晶屑",
    acid_drip: "腐蚀滴落",
    shock_motes: "气浪微尘",
  } as Readonly<Record<string, string>>,
  modifier: {
    std: "标准正击",
    double_echo: "二段余震",
    low_sweep: "贴地掠击",
    high_drop: "压迫俯冲",
  } as Readonly<Record<string, string>>,
} as const;

export const COMBAT_CADENCE_PROFILES: Readonly<Record<string, CombatCadenceProfile>> = {
  snap: { key: "snap", windEnd: 0.2, hitCut: 0.22, actDur: 0.36, label: "瞬发" },
  standard: { key: "standard", windEnd: 0.3, hitCut: 0.34, actDur: 0.42, label: "标准" },
  heavy_charge: { key: "heavy_charge", windEnd: 0.44, hitCut: 0.48, actDur: 0.36, label: "蓄力" },
  delayed_burst: { key: "delayed_burst", windEnd: 0.34, hitCut: 0.5, actDur: 0.38, label: "延迟" },
};

const DEFAULT_CADENCE: CombatCadenceProfile = {
  key: "standard",
  windEnd: 0.3,
  hitCut: 0.34,
  actDur: 0.42,
  label: "标准",
};

const TRAJ_FAMILY: Readonly<Record<string, readonly string[]>> = {
  close_slash: ["close_slash"],
  cross_slash: ["cross_slash"],
  linear_thrust: ["linear_thrust"],
  rapier_thrust: ["rapier_thrust"],
  point_burst: ["point_burst"],
  hammer_smash: ["hammer_smash"],
  arrow_shot: ["arrow_shot"],
  crossbow_bolt: ["crossbow_bolt"],
  ballistic_scatter: ["ballistic_scatter"],
  arcane_bolt: ["arcane_bolt"],
  arrow_volley: ["arrow_volley"],
  multi_beam: ["multi_beam"],
  arc_lob: ["arc_lob"],
  sky_drop: ["sky_drop"],
  chain_zigzag: ["chain_zigzag"],
  tether_lash: ["tether_lash"],
  shadow_rend: ["shadow_rend"],
};

const OFFENSE_TRAJ: readonly string[] = Object.keys(COMBAT_LABELS.trajectory).filter(
  (k) => !["wrap_shield", "support_beam", "status_seal"].includes(k),
);
const ALL_MAT: readonly string[] = Object.keys(COMBAT_LABELS.material);
const ALL_WINDUP: readonly string[] = Object.keys(COMBAT_LABELS.windup);
const ALL_IMPACT: readonly string[] = Object.keys(COMBAT_LABELS.impact).filter((k) => k !== "none");
const ALL_AFTERMATH: readonly string[] = Object.keys(COMBAT_LABELS.aftermath);
const ALL_MOD: readonly string[] = Object.keys(COMBAT_LABELS.modifier);
const ALL_CADENCE: readonly string[] = Object.keys(COMBAT_CADENCE_PROFILES);

function isBiomeKey(v: string | undefined): v is BiomeKey {
  return v === "ruins" || v === "forest" || v === "town" || v === "mountain" || v === "castle";
}

function isAtmoKey(v: string | undefined): v is AtmoKey {
  return v === "day" || v === "dusk" || v === "night" || v === "war";
}

function filterAllowed(
  list: readonly string[],
  allowed: readonly string[] | null | undefined,
  fallback: readonly string[],
): string[] {
  if (!allowed || allowed.length === 0) return [...list];
  const kept = list.filter((x) => allowed.includes(x));
  return kept.length > 0 ? kept : [...fallback];
}

/* ==================== Internal Overlay / Pose Types ==================== */

interface BankOverlayItem {
  readonly entry: CombatSpriteTokenEntry;
  readonly slotX: number;
  readonly slotY: number;
  readonly isFoe: boolean;
  readonly hitFlash: boolean;
  readonly downed: boolean;
  readonly breath: number;
  readonly isActive?: boolean;
  readonly strikeKick: number;
  readonly tone: ToneRamp;
}

interface CustomWeaponOverlayItem {
  readonly kind: "weapon";
  readonly customWeaponVariant: WorldPackAssetEntry;
  readonly fxCoord: CombatFxCoord;
  readonly actP: number;
  readonly dir: number;
  readonly sc: number;
  readonly beat: CombatNormalizedBeat;
}

interface CustomVfxOverlayItem {
  readonly kind: "vfx";
  readonly vfx: WorldPackAssetEntry;
  readonly fxCoord: CombatFxCoord;
  readonly actP: number;
  readonly sc: number;
}

type CombatVfxOverlayItem = CustomWeaponOverlayItem | CustomVfxOverlayItem;

interface DrawCqRigOpts {
  readonly progress?: number;
  readonly tSec?: number;
  readonly renderP?: number;
  readonly outlineMode?: OutlineMode;
  readonly flipX?: boolean;
  readonly angleDeg?: number;
  readonly alpha?: number;
  readonly pivotX?: number;
  readonly pivotY?: number;
}

interface TokenDrawOpts {
  readonly compact?: boolean;
  readonly unitIdx?: number;
  readonly ditherLv?: number;
  readonly isDowned?: boolean;
  readonly tSec?: number;
  readonly hitFlash?: boolean;
  readonly flashHex?: string | null;
  readonly isActive?: boolean;
  readonly liftY?: number;
  readonly breath?: number;
  readonly glintPulse?: boolean;
  readonly healSweepP?: number;
  readonly healTone?: ToneRamp;
  readonly casualtyAnimP?: number;
  readonly casualtyCount?: number;
  readonly strikeKick?: number;
  readonly scopeId?: string;
  readonly bankOverlays?: BankOverlayItem[];
}

interface DebrisCfg {
  readonly dir?: number;
  readonly speed?: number;
  readonly gravity?: number;
  readonly cone?: boolean;
  readonly biasX?: number;
  readonly biasY?: number;
  readonly withSmoke?: boolean;
}

interface UnitPosition {
  readonly x: number;
  readonly y: number;
  readonly halfW: number;
}

interface UnitPose {
  dx: number;
  liftY: number;
  hitFlash: boolean;
  flashHex: string | null;
  isActive: boolean;
  afterDx: number | null;
  breath: number;
  glintPulse: boolean;
  healSweepP: number;
}

/* ==================== Factory: createCombatRendererModule ==================== */

export function createCombatRendererModule(deps: CombatRendererDeps): CombatRendererModule {
  const {
    kernel: K,
    vfxExt: V,
    parser: P,
    worldAdapters: WA,
    spriteBank = null,
    stageHooks = null,
  } = deps;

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

  // === V7.0 无放回正交洗牌牌库（升级适配 V7.2 的 6 轴拆分空间） ===
  function createNonRepeatingDeck(
    activePackIds: readonly string[],
    seed: number,
    externalUsedSet?: Set<string> | null,
  ): CombatNonRepeatingDeck {
    const composed = WA.composeEnvelope(activePackIds);
    const worldDomain = composed.hasFantasy ? "fantasy" : "realistic";
    const sceneUsedPrimary = new Set<string>();
    const sceneUsedFull = new Set<string>();
    const sceneUsedVariantByWeapon = new Map<string, Set<string>>();
    const persistentUsed = externalUsedSet instanceof Set ? externalUsedSet : new Set<string>();
    let lastSig: string | null = null;
    let deckCycles = 0;

    function shuffle<T>(arr: readonly T[], rng: () => number): T[] {
      const out = [...arr];
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = out[i];
        const swapVal = out[j];
        if (tmp !== undefined && swapVal !== undefined) {
          out[i] = swapVal;
          out[j] = tmp;
        }
      }
      return out;
    }

    function draw(
      beat: CombatAtomicBeat,
      chaosMix?: boolean,
      recipeLock?: CombatRecipeLock | null,
    ): CombatRecipe {
      const rng = K.makeRng((beat.beatSeed ^ seed ^ 0x9e3779b1) >>> 0);
      const lock: CombatRecipeLock = recipeLock && typeof recipeLock === "object" ? recipeLock : {};
      const env = chaosMix ? null : composed;
      const matAllowed: readonly string[] =
        env?.allowedMaterials && env.allowedMaterials.length > 0 ? env.allowedMaterials : ALL_MAT;

      let wPool: string[];
      let tPool: string[];
      let mPool: string[];
      let cPool: string[];
      let iPool: string[];
      let aPool: string[];
      let modPool: string[];

      if (beat.isDotTick) {
        wPool = ["aura_ring", "converge"];
        tPool = ["point_burst"];
        mPool = [
          beat.toneKey === "GREEN"
            ? "caustic_mist"
            : worldDomain === "fantasy"
              ? "thermal_flame"
              : "thermal_smoke",
        ];
        cPool = ["snap"];
        iPool = [beat.toneKey === "GREEN" ? "toxic_bloom" : "flame_spire"];
        aPool = [beat.toneKey === "GREEN" ? "acid_drip" : "embers_smoke"];
        modPool = ["std", "low_sweep"];
      } else if (beat.isSelf || beat.isAssist) {
        wPool = ["aura_ring", "converge"];
        tPool = [beat.baseTrajectory];
        mPool = [beat.baseMaterial];
        cPool = [beat.baseCadence || "standard"];
        iPool = ["none"];
        aPool = ["crystal_shards", "shock_motes"];
        modPool = ["std"];
      } else if (beat.isControl) {
        wPool = ["reticle_lock", "pulse_charge"];
        tPool = [beat.baseTrajectory === "tether_lash" ? "tether_lash" : "status_seal"];
        mPool = [beat.baseMaterial];
        cPool = ["snap"];
        iPool = ["shock_ring"];
        aPool = ["shock_motes", "sparks_chips"];
        modPool = ["std", "low_sweep"];
      } else if (chaosMix) {
        wPool = [...ALL_WINDUP];
        tPool = [...OFFENSE_TRAJ];
        mPool = [...matAllowed];
        cPool = [...ALL_CADENCE];
        iPool = [...ALL_IMPACT];
        aPool = [...ALL_AFTERMATH];
        modPool = [...ALL_MOD];
      } else {
        const baseT = beat.baseTrajectory || "close_slash";
        const baseM = matAllowed.includes(beat.baseMaterial)
          ? beat.baseMaterial
          : (matAllowed[0] ?? "steel");
        const wMap: Readonly<Record<string, readonly string[]>> = {
          close_slash: ["stance_brace", "converge"],
          cross_slash: ["stance_brace", "pulse_charge"],
          linear_thrust: ["stance_brace", "reticle_lock"],
          rapier_thrust: ["stance_brace", "pulse_charge"],
          point_burst: ["stance_brace", "converge"],
          arrow_shot: ["reticle_lock", "pulse_charge"],
          crossbow_bolt: ["reticle_lock", "converge"],
          ballistic_scatter: ["reticle_lock", "stance_brace"],
          arcane_bolt: ["converge", "aura_ring"],
          arrow_volley: ["sky_rift", "reticle_lock"],
          multi_beam: ["converge", "sky_rift"],
          arc_lob: ["converge", "sky_rift"],
          hammer_smash: ["converge", "stance_brace"],
          sky_drop: ["sky_rift", "stance_brace"],
          chain_zigzag: ["pulse_charge", "sky_rift"],
          tether_lash: ["stance_brace", "pulse_charge"],
          shadow_rend: ["pulse_charge", "stance_brace"],
        };
        const iMap: Readonly<Record<string, readonly string[]>> = {
          steel: ["cross_star", "shock_ring"],
          kinetic_shock: ["shock_ring", "cross_star"],
          thermal_smoke: ["flame_spire", "shock_ring"],
          thermal_flame: ["flame_spire", "cross_star"],
          cryo_shard: ["prism_shatter", "cross_star"],
          voltaic_arc: ["arc_web", "shock_ring"],
          caustic_mist: ["toxic_bloom", "shock_ring"],
          holy_light: ["cross_star", "prism_shatter"],
          shadow_void: ["shadow_rift", "arc_web"],
        };
        const aMap: Readonly<Record<string, readonly string[]>> = {
          steel: ["sparks_chips", "dust_debris"],
          kinetic_shock: ["dust_debris", "shock_motes"],
          thermal_smoke: ["embers_smoke", "dust_debris"],
          thermal_flame: ["embers_smoke", "sparks_chips"],
          cryo_shard: ["crystal_shards", "dust_debris"],
          voltaic_arc: ["sparks_chips", "shock_motes"],
          caustic_mist: ["acid_drip", "embers_smoke"],
          holy_light: ["crystal_shards", "sparks_chips"],
          shadow_void: ["shock_motes", "embers_smoke"],
        };
        wPool = filterAllowed(wMap[baseT] ?? ALL_WINDUP, env?.allowedWindups, [
          "converge",
          "stance_brace",
        ]);
        tPool = filterAllowed(TRAJ_FAMILY[baseT] ?? [baseT], env?.allowedTrajectories, [baseT]);
        mPool = [baseM];
        cPool = beat.baseCadence
          ? [beat.baseCadence, ...(beat.baseCadence === "snap" ? ["standard"] : ["snap"])]
          : ["standard", "snap"];
        iPool = filterAllowed(iMap[baseM] ?? ALL_IMPACT, env?.allowedImpacts, [
          "cross_star",
          "shock_ring",
        ]);
        aPool = filterAllowed(aMap[baseM] ?? ALL_AFTERMATH, env?.allowedAftermaths, [
          "sparks_chips",
          "dust_debris",
        ]);
        modPool =
          beat.orthoTags?.mech === "连击"
            ? ["double_echo", "std", "low_sweep", "high_drop"]
            : [...ALL_MOD];
      }

      const lockedVarMeta = lock.weaponVariant
        ? P.findWeaponVariantOwner(lock.weaponVariant)
        : null;
      if (lockedVarMeta && !lock.trajectory) {
        const ownerArch = P.WEAPON_ARCHETYPES[lockedVarMeta.weaponKey];
        if (ownerArch && COMBAT_LABELS.trajectory[ownerArch.trajectory]) {
          tPool = [ownerArch.trajectory];
        }
      }
      if (lock.windup && COMBAT_LABELS.windup[lock.windup]) wPool = [lock.windup];
      if (
        lock.trajectory &&
        (COMBAT_LABELS.trajectory[lock.trajectory] || WA.getCustomTrajectory(lock.trajectory))
      ) {
        tPool = [lock.trajectory];
      }
      if (
        lock.material &&
        (COMBAT_LABELS.material[lock.material] || WA.getCustomMaterial(lock.material))
      ) {
        mPool = [lock.material];
      }
      if (lock.cadence && COMBAT_CADENCE_PROFILES[lock.cadence]) cPool = [lock.cadence];
      if (lock.impact && COMBAT_LABELS.impact[lock.impact]) iPool = [lock.impact];
      if (lock.aftermath && COMBAT_LABELS.aftermath[lock.aftermath]) aPool = [lock.aftermath];
      if (lock.modifier && COMBAT_LABELS.modifier[lock.modifier]) modPool = [lock.modifier];

      interface PrimaryCombo {
        readonly t: string;
        readonly m: string;
        readonly c: string;
        readonly im: string;
        readonly md: string;
        readonly sig: string;
      }

      const primaryCombos: PrimaryCombo[] = [];
      for (const t of tPool) {
        for (const m of mPool) {
          for (const c of cPool) {
            for (const im of iPool) {
              for (const md of modPool) {
                primaryCombos.push({ t, m, c, im, md, sig: `${t}|${m}|${c}|${im}|${md}` });
              }
            }
          }
        }
      }
      const deck = shuffle(primaryCombos, rng);

      let chosen = deck.find(
        (x) => !sceneUsedPrimary.has(x.sig) && !persistentUsed.has(x.sig) && x.sig !== lastSig,
      );
      if (!chosen) chosen = deck.find((x) => !sceneUsedPrimary.has(x.sig) && x.sig !== lastSig);
      if (!chosen) {
        deckCycles++;
        chosen = deck.find((x) => x.sig !== lastSig) ?? deck[0];
      }
      const picked: PrimaryCombo = chosen ?? {
        t: "close_slash",
        m: "steel",
        c: "standard",
        im: "cross_star",
        md: "std",
        sig: "close_slash|steel|standard|cross_star|std",
      };

      const shW = shuffle(wPool, rng);
      const shA = shuffle(aPool, rng);
      let windup = shW[0] ?? "converge";
      let aftermath = shA[0] ?? "sparks_chips";
      for (const w of shW) {
        let found = false;
        for (const a of shA) {
          const fSig = `${w}|${picked.sig}|${a}`;
          if (!sceneUsedFull.has(fSig)) {
            windup = w;
            aftermath = a;
            found = true;
            break;
          }
        }
        if (found) break;
      }

      const isUniqueInScene = !sceneUsedPrimary.has(picked.sig);
      sceneUsedPrimary.add(picked.sig);
      sceneUsedFull.add(`${windup}|${picked.sig}|${aftermath}`);
      persistentUsed.add(picked.sig);
      lastSig = picked.sig;

      const cadence = COMBAT_CADENCE_PROFILES[picked.c] ?? DEFAULT_CADENCE;
      const shieldStyle: "dome" | "bulwark" =
        beat.weaponKey === "shield_ward" || (worldDomain === "fantasy" && (beat.beatSeed & 1) === 1)
          ? "dome"
          : "bulwark";
      const effWeaponKey = lockedVarMeta ? lockedVarMeta.weaponKey : beat.weaponKey;
      let resolvedVariantId = lockedVarMeta ? lockedVarMeta.id : beat.weaponVariant || "";
      let resolvedVariantLabel = lockedVarMeta
        ? lockedVarMeta.label
        : beat.weaponVariantLabel || "";
      const vList = P.WEAPON_VARIANTS?.[effWeaponKey];
      if (!lockedVarMeta && !beat.weaponVariantExplicit && vList && vList.length > 0) {
        let usedV = sceneUsedVariantByWeapon.get(effWeaponKey);
        if (!usedV) {
          usedV = new Set<string>();
          sceneUsedVariantByWeapon.set(effWeaponKey, usedV);
        }
        const shV = shuffle(vList, rng);
        const pickV = shV.find((v) => !usedV.has(v.id)) ?? shV[0];
        if (pickV) {
          resolvedVariantId = pickV.id;
          resolvedVariantLabel = pickV.label;
          usedV.add(pickV.id);
        }
      } else if (resolvedVariantId && effWeaponKey) {
        let usedV = sceneUsedVariantByWeapon.get(effWeaponKey);
        if (!usedV) {
          usedV = new Set<string>();
          sceneUsedVariantByWeapon.set(effWeaponKey, usedV);
        }
        usedV.add(resolvedVariantId);
      }

      return {
        windup,
        trajectory: picked.t,
        material: picked.m,
        cadenceKey: picked.c,
        cadence,
        impact: picked.im,
        aftermath,
        modifier: picked.md,
        shieldStyle,
        weaponKeyOverride: lockedVarMeta ? lockedVarMeta.weaponKey : "",
        weaponVariant: resolvedVariantId,
        weaponVariantLabel: resolvedVariantLabel,
        deckMeta: {
          primarySig: picked.sig,
          uniqueInScene: isUniqueInScene,
          primaryPoolSize: deck.length,
          deckCycles,
        },
        labels: {
          windup: COMBAT_LABELS.windup[windup] ?? windup,
          trajectory:
            COMBAT_LABELS.trajectory[picked.t] ??
            WA.getCustomTrajectory(picked.t)?.label ??
            picked.t,
          material:
            COMBAT_LABELS.material[picked.m] ?? WA.getCustomMaterial(picked.m)?.label ?? picked.m,
          cadence: cadence.label,
          impact: COMBAT_LABELS.impact[picked.im] ?? picked.im,
          aftermath: COMBAT_LABELS.aftermath[aftermath] ?? aftermath,
          modifier: COMBAT_LABELS.modifier[picked.md] ?? picked.md,
          weaponVariant: resolvedVariantLabel,
        },
      };
    }

    return {
      draw,
      getSummary: (): CombatDeckSummary => ({
        sceneUniquePrimary: sceneUsedPrimary.size,
        sceneUniqueFull: sceneUsedFull.size,
        persistentDrawn: persistentUsed.size,
        deckCycles,
      }),
    };
  }

  function enrichVisualGenes(unit: CombatAtomicUnit): CombatVisualUnit {
    const h = unit.seed;
    let chamfer = h % 5;
    if (unit.archetype === "mech") chamfer = 4;
    else if (unit.archetype === "armored" || unit.archetype === "boss") chamfer = 1;
    else if (unit.archetype === "spirit") chamfer = 2;
    const hatch = chamfer === 4 ? 4 : (h >>> 6) % 5;
    const crown =
      unit.sizeClass === "colossal" || unit.qualityTier >= 3
        ? 2
        : unit.shield > 0 || unit.vehicle > 0 || unit.qualityTier >= 2
          ? 1
          : 0;
    const portrait: PortraitGenes = {
      shoulder: (h >>> 11) % 8,
      head: (h >>> 14) % 12,
      glint: (h >>> 18) % 7,
      prop: (h >>> 21) % 8,
    };
    const allyTones: readonly ToneKey[] = ["CYAN", "GOLD", "GREEN"];
    const toneKey: ToneKey =
      unit.archetype === "slime"
        ? "GREEN"
        : unit.archetype === "spirit"
          ? "VIOLET"
          : unit.archetype === "mech"
            ? "CYAN"
            : unit.side === "foe"
              ? (h & 3) === 0
                ? "GOLD"
                : "RED"
              : (allyTones[(h >>> 24) % 3] ?? "CYAN");
    return { ...unit, toneKey, frame: { chamfer, hatch, crown }, portrait };
  }

  function normalizeData(
    _kind: string,
    parsed: unknown,
    scene?: CombatSceneInput | null,
    floorCtx?: CombatFloorCtxInput | null,
  ): CombatNormalizedData {
    const mergedScene: Record<string, unknown> = {
      ...(scene ?? {}),
      loc: floorCtx?.loc || scene?.loc || "",
      weather: scene?.weather || floorCtx?.weather || undefined,
    };
    const atomic = P.normalizeCombatScene({
      parsed,
      scene: mergedScene,
      statData: floorCtx?.statData ?? floorCtx?.rawStat ?? scene?.statData,
      prevStat: floorCtx?.prevStat ?? floorCtx?.prevStatData ?? scene?.prevStat ?? null,
      heroWeapon: floorCtx?.heroWeapon ?? "",
      rawFightText: scene?.rawFightText,
      floorId: typeof floorCtx?.floorId === "number" ? floorCtx.floorId : -1,
    });
    const ctx = atomic.context;
    const ctl = atomic.control;
    const fallbackBiome: BiomeKey =
      COMBAT_BIOME_KEYS[ctl.seed % COMBAT_BIOME_KEYS.length] ?? "ruins";
    const biome: BiomeKey = isBiomeKey(ctx.propStyle)
      ? ctx.propStyle
      : isBiomeKey(ctx.biome)
        ? ctx.biome
        : fallbackBiome;
    let weather =
      ctx.weather && WEATHER_LABEL[ctx.weather] ? ctx.weather : BIOME_META[biome].weather;
    if (ctx.indoor && (weather === "rain" || weather === "snow")) weather = "dust";
    const fallbackAtmo: AtmoKey = ATMO_KEYS[(ctl.seed >>> 4) % ATMO_KEYS.length] ?? "night";
    const atmo: AtmoKey = isAtmoKey(ctx.atmo) ? ctx.atmo : fallbackAtmo;

    const deck = createNonRepeatingDeck(
      ctx.activeWorldPacks,
      (ctl.seed ^ Math.imul(ctl.recipeSalt ?? 0, 2654435761)) >>> 0,
      scene?.deckHistory instanceof Set ? scene.deckHistory : null,
    );
    const events: CombatNormalizedBeat[] = atomic.timeline.events.map((b) => ({
      ...b,
      recipe: deck.draw(b, ctl.chaosMix, ctl.recipeLock),
    }));
    const deckSummary = deck.getSummary();

    return {
      context: {
        ...ctx,
        biome,
        biomeLabel: BIOME_META[biome].label,
        weather,
        weatherLabel: WEATHER_LABEL[weather] ?? "浮尘",
        atmo,
        atmoLabel: ATMO_META[atmo],
      },
      roster: {
        allies: atomic.roster.allies.map(enrichVisualGenes),
        foes: atomic.roster.foes.map(enrichVisualGenes),
      },
      timeline: {
        events,
        beatMs: atomic.timeline.beatMs,
      },
      delta: atomic.delta,
      control: {
        ...ctl,
        deckSummary,
        perfTier: K.prefs.perfTier,
        paletteId: K.prefs.paletteId,
        enableInvertFlash: ctl.enableInvertFlash ?? false,
        enableFrameBreak: ctl.enableFrameBreak ?? true,
      },
    };
  }

  function getDurationMs(data: CombatNormalizedData): number {
    return data.timeline.events.length * data.timeline.beatMs + 340;
  }

  function getPreviewMs(data: CombatNormalizedData, durMs: number): number {
    const evs = data.timeline.events;
    const bMs = data.timeline.beatMs;
    let idx = evs.findIndex(
      (b) => b.intensityTier >= 2 || b.killed || b.shieldBroken || b.isAssist,
    );
    if (idx < 0) idx = 0;
    const hc = evs[idx]?.recipe?.cadence?.hitCut ?? 0.4;
    return Math.min(idx * bMs + Math.round(bMs * Math.min(0.85, hc + 0.12)), durMs - 40);
  }

  function getTriggers(data: CombatNormalizedData, isStudio = false): CombatTrigger[] {
    const list: CombatTrigger[] = [];
    const evs = data.timeline.events;
    const bMs = data.timeline.beatMs;
    const baseMeta = {
      source: isStudio ? ("studio" as const) : ("stage" as const),
      kind: data.context.kind || "combat",
      floorId: data.context.floorId ?? -1,
    };
    const resolveHitStopMs = (b: CombatNormalizedBeat): number => {
      if (b.killed) return 145;
      if (b.outcome === "crit" || b.shieldBroken || b.vehicleBroken) return 110;
      if (
        b.trueDmg ||
        b.isAoe ||
        (b.intensity && b.intensity.tier >= 2) ||
        b.artifact?.weaponWeight === "heavy"
      ) {
        return 80;
      }
      if ((b.intensity && b.intensity.tier >= 1) || b.isActiveSkill) return 45;
      return 18;
    };
    evs.forEach((b, i) => {
      if (b.isSelf || b.isAssist || b.isDotTick) return;
      const hc = b.recipe.cadence.hitCut;
      if (b.isMultiHit && b.outcome !== "miss" && b.outcome !== "fumble" && !b.fullAbsorb) {
        const marks = [hc - 0.1, hc + 0.06, hc + 0.22].map((v) => K.clamp(v, 0.16, 0.78));
        const finalStop = b.killed
          ? 145
          : b.outcome === "crit" || b.shieldBroken || b.vehicleBroken
            ? 110
            : 90;
        marks.forEach((m, k) => {
          const isLast = k === marks.length - 1;
          list.push({
            ...baseMeta,
            id: `mh_${i}_${k}`,
            atMs: i * bMs + Math.round(bMs * m),
            stopMs: isLast ? finalStop : 20,
            invMs: 0,
            invKind: "none",
            evType: isLast && b.outcome === "crit" ? "crit" : "strike",
            beat: b,
          });
        });
        return;
      }
      const atMs = i * bMs + Math.round(bMs * hc);
      if (b.outcome === "miss") {
        list.push({
          ...baseMeta,
          id: `def_${i}`,
          atMs,
          stopMs: b.missKind === "deflect" ? 20 : 0,
          invMs: 0,
          invKind: "none",
          evType: "miss",
          beat: b,
        });
        return;
      }
      if (b.outcome === "fumble") {
        list.push({
          ...baseMeta,
          id: `fmb_${i}`,
          atMs,
          stopMs: 55,
          invMs: 0,
          invKind: "none",
          evType: "fumble",
          beat: b,
        });
        return;
      }
      if (b.fullAbsorb) {
        list.push({
          ...baseMeta,
          id: `abs_${i}`,
          atMs,
          stopMs: 25,
          invMs: 0,
          invKind: "none",
          evType: "strike",
          beat: b,
        });
        return;
      }
      list.push({
        ...baseMeta,
        id: `hit_${i}`,
        atMs,
        stopMs: resolveHitStopMs(b),
        invMs: 0,
        invKind: "none",
        evType: b.outcome === "crit" ? "crit" : "strike",
        beat: b,
      });
    });
    return list;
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

  function evalBallisticDebris(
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

  function evalConvergeMotes(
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

  function resolveElemRamp(mat: string, pal: Hd2dPalette, fallbackTone?: ToneRamp): ElemRamp {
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

  function resolveMaterialTone(mat: string, pal: Hd2dPalette, fallbackTone?: ToneRamp): ElemRamp {
    return resolveElemRamp(mat, pal, fallbackTone);
  }

  // 轴 1：前摇
  function renderWindup(
    vCtx: CanvasRenderingContext2D,
    vw: number,
    kind: string,
    windP: number,
    beat: CombatNormalizedBeat,
    fx: CombatFxCoord,
    pal: Hd2dPalette,
    tone: ToneRamp,
    sc: number,
  ): void {
    if (windP <= 0.03 || windP >= 1) return;
    const anchorX = beat.isSelf ? fx.fromX : fx.targetX;
    const anchorY = beat.isSelf ? fx.fromY : fx.targetY;
    const atkMidY = fx.fromY - 22;
    const tgtMidY = anchorY - 22;
    if (kind === "converge") {
      const r = Math.round(K.lerp(22, 5, K.easeOutCubic(windP)) * sc);
      const ang0 = windP * Math.PI * 0.85;
      for (let k = 0; k < 6; k++) {
        const a = ang0 + k * (Math.PI / 3);
        const ox = Math.round(fx.fromX + Math.cos(a) * r);
        const oy = Math.round(atkMidY + Math.sin(a) * r * 0.78);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(ox - 2, oy - 1, 5, 3);
        vCtx.fillRect(ox - 1, oy - 2, 3, 5);
        vCtx.fillStyle = k % 2 === 0 ? tone.hi : tone.mid;
        vCtx.fillRect(ox - 1, oy - 1, 3, 3);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(ox, oy, 1, 1);
      }
      K.drawSolidDiamond(
        vCtx,
        fx.fromX,
        atkMidY,
        Math.max(1, Math.round(1 + windP * 3.2)),
        pal,
        tone.hi,
        tone.mid,
        pal.K3,
      );
    } else if (kind === "sky_rift") {
      const tearW = Math.round((9 + windP * 20) * sc);
      K.fillBayer(vCtx, anchorX - tearW, 0, tearW * 2, 6, Math.round(4 + windP * 9), tone.dark);
      K.drawJaggedLine(
        vCtx,
        anchorX - tearW,
        2,
        anchorX + tearW,
        2,
        6,
        2,
        beat.beatSeed + Math.floor(windP * 16),
        tone.hi,
        1,
      );
      const br = Math.round(K.lerp(14, 6, K.easeOutCubic(windP)));
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(anchorX - br - 1, anchorY - 3, br * 2 + 3, 3);
      vCtx.fillStyle = windP > 0.65 ? pal.K3 : tone.hi;
      vCtx.fillRect(anchorX - br, anchorY - 2, 4, 1);
      vCtx.fillRect(anchorX + br - 3, anchorY - 2, 4, 1);
      vCtx.fillStyle = tone.mid;
      vCtx.fillRect(anchorX - 1, anchorY - 3, 3, 3);
    } else if (kind === "reticle_lock") {
      const r = Math.round(K.lerp(18, 8, K.easeOutCubic(windP)));
      const col = windP > 0.72 ? pal.K3 : tone.hi;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(anchorX - r - 1, tgtMidY - r - 1, 6, 3);
      vCtx.fillRect(anchorX - r - 1, tgtMidY - r - 1, 3, 6);
      vCtx.fillRect(anchorX + r - 4, tgtMidY - r - 1, 6, 3);
      vCtx.fillRect(anchorX + r - 1, tgtMidY - r - 1, 3, 6);
      vCtx.fillRect(anchorX - r - 1, tgtMidY + r - 1, 6, 3);
      vCtx.fillRect(anchorX - r - 1, tgtMidY + r - 4, 3, 6);
      vCtx.fillRect(anchorX + r - 4, tgtMidY + r - 1, 6, 3);
      vCtx.fillRect(anchorX + r - 1, tgtMidY + r - 4, 3, 6);
      vCtx.fillStyle = col;
      vCtx.fillRect(anchorX - r, tgtMidY - r, 4, 1);
      vCtx.fillRect(anchorX - r, tgtMidY - r, 1, 4);
      vCtx.fillRect(anchorX + r - 3, tgtMidY - r, 4, 1);
      vCtx.fillRect(anchorX + r, tgtMidY - r, 1, 4);
      vCtx.fillRect(anchorX - r, tgtMidY + r, 4, 1);
      vCtx.fillRect(anchorX - r, tgtMidY + r - 3, 1, 4);
      vCtx.fillRect(anchorX + r - 3, tgtMidY + r, 4, 1);
      vCtx.fillRect(anchorX + r, tgtMidY + r - 3, 1, 4);
    } else if (kind === "stance_brace") {
      const dir = beat.side === "ally" ? 1 : -1;
      const bw = Math.round(K.lerp(16, 11, K.easeOutCubic(windP)));
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(fx.fromX - bw - 1, fx.fromY - 3, bw * 2 + 3, 4);
      vCtx.fillStyle = tone.dark;
      vCtx.fillRect(fx.fromX - bw, fx.fromY - 2, bw * 2 + 1, 2);
      vCtx.fillStyle = windP > 0.65 ? pal.K3 : tone.hi;
      vCtx.fillRect(fx.fromX - bw + 2, fx.fromY - 2, Math.max(2, bw * 2 - 3), 1);
      const gx = Math.round(fx.fromX + dir * 11);
      const gy = atkMidY - 1;
      const shrink = K.easeOutCubic(windP);
      const rx = Math.max(2, Math.round(K.lerp(9, 2, shrink)));
      const ry = Math.max(3, Math.round(K.lerp(15, 3, shrink)));
      const pts: readonly (readonly [number, number])[] = [
        [gx, gy - ry],
        [gx + rx, gy],
        [gx, gy + ry],
        [gx - rx, gy],
      ];
      for (let i = 0; i < 4; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % 4];
        if (!a || !b) continue;
        K.drawCenteredPxLine(vCtx, a[0], a[1], b[0], b[1], pal.K0, 3);
      }
      const ringCol = windP > 0.72 ? pal.K3 : tone.hi;
      for (let i = 0; i < 4; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % 4];
        if (!a || !b) continue;
        K.drawPxLine(vCtx, a[0], a[1], b[0], b[1], i < 2 ? ringCol : tone.mid, 1);
      }
      if (windP > 0.76) K.drawPixelSpark(vCtx, gx, gy, 3, pal.K3, pal.K0);
    } else if (kind === "pulse_charge") {
      const dir = beat.side === "ally" ? 1 : -1;
      const rawBx = Math.round(fx.fromX - dir * 19);
      const bx =
        rawBx < 6 || rawBx > vw - 6 ? K.clamp(Math.round(fx.fromX + dir * 17), 6, vw - 6) : rawBx;
      const botY = Math.round(fx.fromY - 7);
      const barH = 24;
      const topY = botY - barH;
      const fillH = Math.max(2, Math.round(barH * K.easeOutCubic(windP)));
      const isFull = windP > 0.78;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(bx - 3, topY - 2, 7, barH + 4);
      vCtx.fillRect(bx - 1, topY - 3, 3, barH + 6);
      vCtx.fillStyle = pal.K1;
      vCtx.fillRect(bx - 2, topY - 1, 5, barH + 2);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(bx - 1, topY, 3, barH);
      vCtx.fillStyle = tone.dark;
      vCtx.fillRect(bx - 1, botY - fillH, 3, fillH);
      vCtx.fillStyle = isFull ? tone.hi : tone.mid;
      vCtx.fillRect(bx - 1, botY - fillH, 2, fillH);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(bx - 1, botY - fillH, 3, 2);
      for (const frac of [0.33, 0.66]) {
        const ty = Math.round(botY - barH * frac);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(bx - 2, ty, 5, 1);
      }
      if (isFull) K.drawPixelSpark(vCtx, bx, topY - 2, 3, pal.K3, pal.K0);
    } else if (kind === "aura_ring") {
      const icx = Math.round(fx.fromX);
      const icy = Math.round(fx.fromY - 1);
      const rx = Math.round(K.lerp(20, 16, K.easeOutCubic(windP)));
      const ry = 4;
      const steps = 28;
      for (let i = 0; i < steps; i++) {
        const ang = (i / steps) * Math.PI * 2;
        const px = Math.round(icx + Math.cos(ang) * rx);
        const py = Math.round(icy + Math.sin(ang) * ry);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(px - 1, py - 1, 3, 3);
      }
      for (let i = 0; i < steps; i++) {
        const ang = (i / steps) * Math.PI * 2;
        const px = Math.round(icx + Math.cos(ang) * rx);
        const py = Math.round(icy + Math.sin(ang) * ry);
        const isFront = Math.sin(ang) > 0;
        vCtx.fillStyle = isFront ? (windP > 0.65 ? pal.K3 : tone.hi) : tone.mid;
        vCtx.fillRect(px, py, isFront ? 2 : 1, 1);
      }
      const rot = windP * Math.PI * 0.75;
      for (let k = 0; k < 4; k++) {
        const a = rot + k * (Math.PI * 0.5);
        const dx = Math.round(icx + Math.cos(a) * rx);
        const dy = Math.round(icy + Math.sin(a) * ry);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(dx - 2, dy - 1, 5, 3);
        vCtx.fillStyle = k % 2 === 0 ? pal.K3 : tone.hi;
        vCtx.fillRect(dx - 1, dy, 3, 1);
      }
    }

    const dir = fx.targetX >= fx.fromX ? 1 : -1;
    const tr = beat.recipe.trajectory;
    const wvId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    if (tr === "arrow_shot" || tr === "arrow_volley") {
      K.drawWith1pxRim(vCtx, pal.K3, (wCtx) =>
        V.drawMaterializedBow(wCtx, fx.fromX, fx.fromY - 20, dir, windP, 0, pal, tone, wvId),
      );
    } else if (tr === "crossbow_bolt") {
      K.drawWith1pxRim(vCtx, pal.K3, (wCtx) =>
        V.drawMaterializedCrossbow(wCtx, fx.fromX, fx.fromY - 19, dir, true, 0, pal, tone, wvId),
      );
    } else if (tr === "ballistic_scatter") {
      K.drawWith1pxRim(vCtx, pal.K3, (wCtx) =>
        V.drawMaterializedFirearm(wCtx, fx.fromX, fx.fromY - 18, dir, 0, pal, tone, wvId),
      );
    } else if (tr === "arcane_bolt" || tr === "multi_beam") {
      K.drawWith1pxRim(vCtx, tone.hi, (wCtx) =>
        V.drawMaterializedStaff(wCtx, fx.fromX, fx.fromY - 18, dir, windP, pal, tone, wvId),
      );
    }
  }

  // 轴 2 × 轴 3 × 轴 6：标志武器空间轨迹 × 材质着色 × 全局姿态
  function renderTrajectoryWithMaterial(
    vCtx: CanvasRenderingContext2D,
    vw: number,
    traj: string,
    mat: string,
    actP: number,
    preP: number,
    beat: CombatNormalizedBeat,
    fx: CombatFxCoord,
    pal: Hd2dPalette,
    tone: ToneRamp,
    sc: number,
    isHeavy: boolean,
    isMiss: boolean,
    vfxOverlays: CombatVfxOverlayItem[],
  ): void {
    const baseDir = fx.targetX >= fx.fromX ? 1 : -1;
    const mod = beat.recipe.modifier || "std";
    const isLowSweep = mod === "low_sweep";
    const isHighDrop = mod === "high_drop";
    const atkMidY = fx.fromY - (isHighDrop ? 31 : isLowSweep ? 9 : 18);
    const tgtMidY = fx.targetY - (isHighDrop ? 24 : isLowSweep ? 10 : 20);
    const mTone = resolveMaterialTone(mat, pal, tone);

    if (traj === "wrap_shield") {
      if (actP >= 0) {
        V.drawWrapShield(
          vCtx,
          beat.recipe.shieldStyle,
          fx.targetX,
          fx.targetY,
          beat.targetSide === "ally" ? 1 : -1,
          actP,
          actP,
          pal,
          pal.CYAN,
          { variantId: beat.recipe.weaponVariant || beat.weaponVariant || "" },
        );
      }
      return;
    }

    if (traj === "support_beam") {
      if (actP >= 0) {
        const hVar =
          beat.recipe.weaponVariant ||
          beat.weaponVariant ||
          (mat === "holy_light" ? "holy_cross" : "heal_pack");
        const hTone = mat === "holy_light" || hVar.startsWith("holy_") ? pal.GOLD : pal.GREEN;
        const icx = Math.round(fx.targetX);
        const gy = Math.round(fx.targetY - 2);
        const rise = K.easeOutCubic(actP);
        const fade = actP > 0.78 ? 1 - (actP - 0.78) / 0.22 : 1;
        const rx = Math.round(K.lerp(11, 20, rise));
        const ry = 4;
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * Math.PI * 2;
          const px = Math.round(icx + Math.cos(a) * rx);
          const py = Math.round(gy + Math.sin(a) * ry);
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(px - 1, py - 1, 3, 3);
        }
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * Math.PI * 2;
          const px = Math.round(icx + Math.cos(a) * rx);
          const py = Math.round(gy + Math.sin(a) * ry);
          vCtx.fillStyle = Math.sin(a) > 0 ? (actP < 0.45 ? pal.K3 : hTone.hi) : hTone.mid;
          vCtx.fillRect(px, py, 2, 1);
        }
        if (fade > 0.15) {
          const cy = Math.round(fx.targetY - 17 - rise * 14);
          if (hVar === "heal_potion") {
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(icx - 4, cy - 2, 9, 8);
            vCtx.fillRect(icx - 3, cy - 3, 7, 10);
            vCtx.fillRect(icx - 2, cy - 7, 5, 5);
            vCtx.fillStyle = pal.GREEN.dark;
            vCtx.fillRect(icx - 3, cy - 1, 7, 6);
            vCtx.fillStyle = pal.GREEN.mid;
            vCtx.fillRect(icx - 2, cy, 5, 5);
            vCtx.fillStyle = pal.GREEN.hi;
            vCtx.fillRect(icx - 2, cy - 1, 2, 4);
            vCtx.fillStyle = pal.GOLD.mid;
            vCtx.fillRect(icx - 1, cy - 6, 3, 2);
            vCtx.fillStyle = pal.K3;
            vCtx.fillRect(icx - 2, cy - 2, 1, 2);
          } else if (hVar === "heal_syringe") {
            K.drawCenteredPxLine(vCtx, icx - 6, cy + 5, icx + 5, cy - 6, pal.K0, 5);
            K.drawCenteredPxLine(vCtx, icx - 5, cy + 4, icx + 3, cy - 4, pal.K2, 3);
            K.drawCenteredPxLine(vCtx, icx - 3, cy + 2, icx + 2, cy - 3, pal.GREEN.hi, 2);
            K.drawCenteredPxLine(vCtx, icx + 4, cy - 5, icx + 8, cy - 9, pal.K3, 1);
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(icx - 9, cy + 5, 5, 4);
            vCtx.fillStyle = pal.K3;
            vCtx.fillRect(icx - 8, cy + 6, 3, 2);
          } else if (hVar === "holy_chalice") {
            const chY = Math.round(fx.targetY - 28 - rise * 6);
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(icx - 5, chY - 4, 11, 6);
            vCtx.fillRect(icx - 2, chY + 2, 5, 4);
            vCtx.fillRect(icx - 4, chY + 5, 9, 3);
            vCtx.fillStyle = pal.GOLD.mid;
            vCtx.fillRect(icx - 4, chY - 3, 9, 4);
            vCtx.fillRect(icx - 1, chY + 1, 3, 5);
            vCtx.fillRect(icx - 3, chY + 6, 7, 1);
            vCtx.fillStyle = pal.K3;
            vCtx.fillRect(icx - 3, chY - 3, 7, 1);
            const drops: readonly (readonly [number, number])[] = [
              [-4, 9],
              [0, 12],
              [4, 10],
            ];
            for (const [ox, dy0] of drops) {
              K.drawSolidDiamond(
                vCtx,
                icx + ox,
                chY + dy0 + Math.round(rise * 4),
                1,
                pal,
                pal.K3,
                pal.GOLD.hi,
              );
            }
          } else if (hVar === "holy_hymn") {
            const rings: readonly (readonly [number, number])[] = [
              [0, 13],
              [-7, 9],
            ];
            for (const [ryOff, rSpan] of rings) {
              const hy = cy + ryOff;
              for (let i = 0; i < 16; i++) {
                const a = (i / 16) * Math.PI * 2;
                const px = Math.round(icx + Math.cos(a) * rSpan);
                const py = Math.round(hy + Math.sin(a) * 3);
                vCtx.fillStyle = pal.K0;
                vCtx.fillRect(px - 1, py - 1, 3, 3);
                vCtx.fillStyle = Math.sin(a) > 0 ? pal.K3 : pal.GOLD.hi;
                vCtx.fillRect(px, py, 1, 1);
              }
            }
            const stars: readonly (readonly [number, number])[] = [
              [-12, -2],
              [12, -4],
              [0, -10],
            ];
            for (const [ox, oy] of stars) {
              K.drawSolidDiamond(
                vCtx,
                icx + ox,
                cy + oy,
                2,
                pal,
                pal.GOLD.hi,
                pal.GOLD.mid,
                pal.K3,
              );
            }
          } else {
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(icx - 5, cy - 2, 11, 5);
            vCtx.fillRect(icx - 2, cy - 5, 5, 11);
            vCtx.fillStyle = hTone.dark;
            vCtx.fillRect(icx - 4, cy - 1, 9, 3);
            vCtx.fillRect(icx - 1, cy - 4, 3, 9);
            vCtx.fillStyle = hTone.mid;
            vCtx.fillRect(icx - 4, cy - 1, 8, 2);
            vCtx.fillRect(icx - 1, cy - 4, 2, 8);
            vCtx.fillStyle = hTone.hi;
            vCtx.fillRect(icx - 4, cy - 1, 8, 1);
            vCtx.fillRect(icx - 1, cy - 4, 1, 8);
            vCtx.fillStyle = pal.K3;
            vCtx.fillRect(icx - 1, cy - 1, 3, 3);
            const sides: readonly (readonly [number, number])[] = [
              [-11, 4],
              [11, -2],
            ];
            for (const [ox, dy0] of sides) {
              const sy = Math.round(cy + dy0 - rise * 6);
              K.drawSolidDiamond(vCtx, icx + ox, sy, 2, pal, hTone.hi, hTone.mid, pal.K3);
            }
          }
        }
      }
      return;
    }

    if (traj === "status_seal") {
      if (actP >= 0) {
        const cVar = beat.recipe.weaponVariant || beat.weaponVariant || "rune_lock";
        const snapP = K.easeOutExpo(Math.min(1, actP * 2.6));
        const fade = actP > 0.78 ? 1 - (actP - 0.78) / 0.22 : 1;
        if (fade <= 0.12) return;
        const icx = Math.round(fx.targetX);
        const icy = Math.round(fx.targetY - 21);
        if (cVar === "rune_ice_cage") {
          const off = Math.round(K.lerp(18, 9, snapP));
          const h = Math.round(22 * snapP);
          V.drawFrostSpike(vCtx, icx - off, fx.targetY, h, 3, 4, pal, pal.CYAN);
          V.drawFrostSpike(vCtx, icx + off, fx.targetY, h, 3, -4, pal, pal.CYAN);
          if (snapP > 0.55) {
            K.drawSolidDiamond(vCtx, icx, icy - 2, 4, pal, pal.CYAN.hi, pal.CYAN.mid, pal.K3);
          }
        } else if (cVar === "rune_vines") {
          const halfW = Math.round(14 * snapP);
          const rows: readonly (readonly [number, number])[] = [
            [-8, 0],
            [0, 2],
            [8, 4],
          ];
          for (const [byOff, ph] of rows) {
            const by = icy + byOff;
            for (let dx = -halfW; dx <= halfW; dx += 2) {
              const wy = by + Math.round(Math.sin(dx * 0.45 + ph) * 1.5);
              vCtx.fillStyle = pal.K0;
              vCtx.fillRect(icx + dx - 1, wy - 2, 4, 5);
              vCtx.fillStyle = pal.GREEN.dark;
              vCtx.fillRect(icx + dx, wy - 1, 2, 3);
              vCtx.fillStyle = pal.GREEN.mid;
              vCtx.fillRect(icx + dx, wy - 1, 2, 1);
              if ((dx & 3) === 0) {
                vCtx.fillStyle = pal.RED.hi;
                vCtx.fillRect(icx + dx, wy - 2, 1, 1);
              }
            }
          }
          if (actP < 0.42) K.drawPixelSpark(vCtx, icx, icy, 3, pal.GREEN.hi, pal.K0);
        } else {
          const gap = Math.round(K.lerp(13, 0, snapP));
          const drawClampBand = (by: number, halfW: number): void => {
            const lx0 = icx - halfW - gap;
            const rx0 = icx + gap;
            for (const x0 of [lx0, rx0]) {
              vCtx.fillStyle = pal.K0;
              vCtx.fillRect(x0 - 1, by - 2, halfW + 2, 6);
              vCtx.fillStyle = mTone.dark;
              vCtx.fillRect(x0, by - 1, halfW, 4);
              vCtx.fillStyle = mTone.mid;
              vCtx.fillRect(x0, by - 1, halfW, 3);
              vCtx.fillStyle = mTone.hi;
              vCtx.fillRect(x0, by - 1, halfW, 1);
              vCtx.fillStyle = pal.K3;
              vCtx.fillRect(x0 + 2, by, 1, 1);
              vCtx.fillRect(x0 + halfW - 3, by, 1, 1);
            }
          };
          drawClampBand(icy - 7, 13);
          drawClampBand(icy + 6, 13);
          if (snapP > 0.48) {
            const lp = K.easeOutExpo((snapP - 0.48) / 0.52);
            const ly = Math.round(icy - (1 - lp) * 6);
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(icx - 4, ly - 8, 9, 4);
            vCtx.fillStyle = pal.K2;
            vCtx.fillRect(icx - 3, ly - 7, 7, 3);
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(icx - 1, ly - 6, 3, 2);
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(icx - 6, ly - 4, 13, 9);
            vCtx.fillRect(icx - 5, ly - 5, 11, 11);
            vCtx.fillStyle = mTone.dark;
            vCtx.fillRect(icx - 5, ly - 3, 11, 7);
            vCtx.fillRect(icx - 4, ly - 4, 9, 9);
            vCtx.fillStyle = mTone.mid;
            vCtx.fillRect(icx - 4, ly - 3, 9, 6);
            vCtx.fillStyle = mTone.hi;
            vCtx.fillRect(icx - 4, ly - 4, 9, 2);
            vCtx.fillStyle = pal.K3;
            vCtx.fillRect(icx - 3, ly - 4, 5, 1);
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(icx - 1, ly - 1, 3, 2);
            vCtx.fillRect(icx, ly + 1, 1, 2);
            if (actP < 0.42) K.drawPixelSpark(vCtx, icx, ly, 4, pal.K3, pal.K0);
          }
        }
      }
      return;
    }

    if (traj === "arc_lob") {
      if (preP > 0 && preP < 1) {
        V.drawArcLobProjectile(
          vCtx,
          fx.fromX,
          fx.fromY,
          fx.targetX,
          fx.targetY,
          baseDir,
          preP,
          pal,
          mTone,
          beat.recipe.weaponVariant || beat.weaponVariant || "",
        );
      }
      if (actP >= 0) {
        if (mat === "thermal_smoke") {
          V.drawSmokeBlast(
            vCtx,
            fx.targetX,
            fx.targetY,
            Math.round(10 * sc),
            actP,
            beat.beatSeed,
            pal,
          );
        } else if (mat === "thermal_flame") {
          V.drawFlamePillar(
            vCtx,
            fx.targetX,
            fx.targetY,
            Math.round(32 * sc),
            Math.round(9 * sc),
            actP,
            beat.beatSeed,
            pal,
            mTone,
            pal.GOLD,
          );
        } else if (mat === "caustic_mist") {
          V.drawCqToxicSplash(
            vCtx,
            fx.targetX,
            fx.targetY,
            actP,
            sc * 1.05,
            beat.beatSeed ^ 0x8a1,
            pal,
          );
        } else {
          K.drawShockRing(
            vCtx,
            fx.targetX,
            fx.targetY - 2,
            Math.round(22 * sc),
            6,
            actP,
            pal,
            mTone,
          );
        }
      }
      return;
    }

    if (actP < 0 || beat.isDotTick) return;

    const customTraj = WA.getCustomTrajectory(traj);
    if (customTraj) {
      try {
        customTraj.draw(vCtx, {
          vw,
          fx,
          actP,
          preP,
          beat,
          pal,
          tone: mTone,
          sc,
          isHeavy,
          isMiss,
          K,
          vfxOverlays,
        });
      } catch {
        // Ignore custom trajectory errors
      }
    } else if (beat.customWeaponVariant?.rig) {
      V.drawCrescentSmear(
        vCtx,
        fx.targetX - baseDir * 2,
        tgtMidY,
        Math.round(16 * sc),
        Math.round(17 * sc),
        baseDir,
        actP,
        pal,
        mTone,
        isHeavy,
      );
      vfxOverlays.push({
        kind: "weapon",
        customWeaponVariant: beat.customWeaponVariant,
        fxCoord: fx,
        actP,
        dir: baseDir,
        sc,
        beat,
      });
    } else if (traj === "close_slash") {
      const wKey = beat.recipe.weaponKeyOverride || beat.weaponKey || "blade_sword";
      const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
      V.drawCrescentSmear(
        vCtx,
        fx.targetX - baseDir * 3,
        tgtMidY,
        Math.round((18 + actP * 4) * sc),
        Math.round((20 + actP * 4) * sc),
        baseDir,
        actP,
        pal,
        mTone,
        isHeavy,
      );
      K.drawWith1pxRim(vCtx, mTone.hi, (wCtx) =>
        V.drawMeleeWeaponSweep(
          wCtx,
          fx.targetX - baseDir * 2,
          tgtMidY,
          baseDir,
          actP,
          sc,
          wKey,
          pal,
          mTone,
          isHeavy,
          vId,
        ),
      );
    } else if (traj === "cross_slash") {
      const wKey = beat.recipe.weaponKeyOverride || beat.weaponKey || "blade_saber";
      const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
      V.drawCrescentSmear(
        vCtx,
        fx.targetX - baseDir * 2,
        tgtMidY - 2,
        Math.round(16 * sc),
        Math.round(17 * sc),
        baseDir,
        actP,
        pal,
        mTone,
        isHeavy,
      );
      K.drawWith1pxRim(vCtx, mTone.hi, (wCtx) => {
        V.drawMeleeWeaponSweep(
          wCtx,
          fx.targetX - baseDir * 2,
          tgtMidY - 2,
          baseDir,
          actP,
          sc * 0.92,
          wKey,
          pal,
          mTone,
          isHeavy,
          vId,
        );
        if (actP > 0.14) {
          V.drawMeleeWeaponSweep(
            wCtx,
            fx.targetX + baseDir * 2,
            tgtMidY + 3,
            -baseDir,
            K.clamp((actP - 0.14) / 0.86, 0, 1),
            sc * 0.85,
            wKey,
            pal,
            mTone,
            false,
            vId,
          );
        }
      });
      if (actP > 0.14) {
        V.drawCrescentSmear(
          vCtx,
          fx.targetX + baseDir * 2,
          tgtMidY + 3,
          Math.round(14 * sc),
          Math.round(15 * sc),
          -baseDir,
          K.clamp((actP - 0.14) / 0.86, 0, 1),
          pal,
          mTone,
          false,
        );
      }
    } else if (traj === "linear_thrust") {
      const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
      K.drawWith1pxRim(vCtx, mTone.hi, (wCtx) =>
        V.drawThrustCone(
          wCtx,
          fx.fromX,
          atkMidY,
          fx.targetX,
          tgtMidY,
          actP,
          baseDir,
          sc,
          pal,
          mTone,
          false,
          vId,
        ),
      );
    } else if (traj === "rapier_thrust") {
      const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
      K.drawWith1pxRim(vCtx, mTone.hi, (wCtx) =>
        V.drawThrustCone(
          wCtx,
          fx.fromX,
          atkMidY - 1,
          fx.targetX,
          tgtMidY - 1,
          actP,
          baseDir,
          sc * 0.94,
          pal,
          mTone,
          true,
          vId,
        ),
      );
    } else if (traj === "point_burst") {
      const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
      K.drawWith1pxRim(vCtx, mTone.hi, (wCtx) =>
        V.drawKineticBurst(wCtx, fx.targetX, tgtMidY, baseDir, actP, sc, pal, mTone, vId),
      );
    } else if (traj === "arrow_shot") {
      const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
      K.drawWith1pxRim(vCtx, pal.K3, (wCtx) =>
        V.drawArrowProjectile(
          wCtx,
          fx.fromX,
          atkMidY,
          fx.targetX,
          tgtMidY,
          baseDir,
          actP,
          sc,
          pal,
          mTone,
          0,
          6,
          true,
          vId,
        ),
      );
    } else if (traj === "crossbow_bolt") {
      const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
      K.drawWith1pxRim(vCtx, pal.K3, (wCtx) =>
        V.drawCrossbowBolt(
          wCtx,
          fx.fromX,
          atkMidY,
          fx.targetX,
          tgtMidY,
          baseDir,
          actP,
          sc,
          pal,
          mTone,
          0,
          vId,
        ),
      );
    } else if (traj === "ballistic_scatter") {
      const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
      V.drawMuzzleScatter(
        vCtx,
        fx.fromX,
        atkMidY,
        fx.targetX,
        tgtMidY,
        baseDir,
        actP,
        sc,
        beat.beatSeed,
        pal,
        mTone,
        2 + beat.intensityTier,
        vId,
      );
    } else if (traj === "arcane_bolt") {
      const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
      K.drawWith1pxRim(vCtx, pal.K3, (wCtx) => {
        if (actP < 0.6)
          V.drawMaterializedStaff(wCtx, fx.fromX, atkMidY, baseDir, 1 - actP, pal, mTone, vId);
        V.drawArcaneBolt(
          wCtx,
          fx.fromX,
          atkMidY,
          fx.targetX,
          tgtMidY,
          baseDir,
          actP,
          sc,
          beat.beatSeed,
          pal,
          mTone,
          mat,
        );
      });
    } else if (traj === "arrow_volley") {
      const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
      const arrs = [
        { dy: -6, d: 0.0, arc: 10 },
        { dy: 0, d: 0.1, arc: 6 },
        { dy: 5, d: 0.2, arc: 8 },
      ];
      K.drawWith1pxRim(vCtx, pal.K3, (wCtx) => {
        if (actP < 0.65) {
          V.drawMaterializedBow(
            wCtx,
            fx.fromX,
            atkMidY - 2,
            baseDir,
            0,
            actP < 0.24 ? 1 - actP / 0.24 : 0,
            pal,
            mTone,
            vId,
          );
        }
        for (const a of arrs) {
          const sp = K.clamp((actP - a.d) / 0.72, 0, 1);
          if (sp > 0 && sp < 1) {
            V.drawArrowProjectile(
              wCtx,
              fx.fromX,
              atkMidY,
              fx.targetX,
              tgtMidY,
              baseDir,
              sp,
              sc * 0.9,
              pal,
              mTone,
              a.dy,
              a.arc,
              false,
              vId,
            );
          }
        }
      });
    } else if (traj === "multi_beam") {
      const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
      K.drawWith1pxRim(vCtx, pal.K3, (wCtx) => {
        if (actP < 0.62)
          V.drawMaterializedStaff(wCtx, fx.fromX, atkMidY, baseDir, 1 - actP, pal, mTone, vId);
        V.drawSpellBarrage(
          wCtx,
          fx.fromX,
          atkMidY,
          fx.targetX,
          tgtMidY,
          baseDir,
          actP,
          sc,
          mat,
          beat.beatSeed,
          pal,
          mTone,
          Math.max(3, beat.intensityTier + 1),
          vId,
        );
      });
    } else if (traj === "hammer_smash") {
      const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
      V.drawHammerWeapon(
        vCtx,
        fx.targetX,
        fx.targetY,
        baseDir,
        actP,
        sc,
        pal,
        mTone,
        beat.intensityTier,
        isHighDrop,
        isLowSweep,
        vId,
      );
    } else if (traj === "sky_drop") {
      K.drawWith1pxRim(vCtx, pal.K3, (wCtx) =>
        V.drawSkyDropWeapon(
          wCtx,
          fx.targetX,
          fx.targetY,
          baseDir,
          actP,
          sc,
          mat,
          beat.beatSeed,
          pal,
          mTone,
          isHeavy,
        ),
      );
    } else if (traj === "chain_zigzag") {
      const stepIdx = Math.floor(actP * 10);
      const jSeed = (beat.beatSeed + stepIdx * 29) >>> 0;
      const sx = fx.fromX + baseDir * 8;
      const sy = atkMidY - 2;
      if (actP < 0.42) {
        K.drawPixelSpark(vCtx, sx, sy, actP < 0.2 ? 4 : 2, pal.K3, pal.K0);
      }
      V.drawAngularLightning(vCtx, sx, sy, fx.targetX, tgtMidY, jSeed, pal, mTone, isHeavy, actP, {
        branches: isHeavy ? 3 : 2,
      });
      if (actP > 0.08 && actP < 0.78) {
        const subP = K.clamp((actP - 0.08) / 0.7, 0, 1);
        V.drawAngularLightning(
          vCtx,
          sx,
          sy + (isHeavy ? -5 : 4),
          fx.targetX,
          tgtMidY + (isHeavy ? 6 : -4),
          jSeed ^ 0x42,
          pal,
          pal.CYAN,
          false,
          subP,
          { branches: 1, amp: 6, noEndSpark: true },
        );
      }
      if (actP >= 0.18 && actP < 0.8) {
        const groundP = K.clamp((actP - 0.18) / 0.62, 0, 1);
        if (groundP < 0.55) {
          K.drawShockRing(
            vCtx,
            fx.targetX,
            fx.targetY - 2,
            Math.round(14 * sc),
            4,
            groundP / 0.55,
            pal,
            pal.CYAN,
          );
        }
      }
    } else if (traj === "tether_lash") {
      const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
      K.drawWith1pxRim(vCtx, mTone.hi, (wCtx) =>
        V.drawTetherLash(
          wCtx,
          fx.fromX,
          fx.fromY,
          fx.targetX,
          fx.targetY,
          baseDir,
          actP,
          pal,
          mTone,
          vId,
        ),
      );
    } else if (traj === "shadow_rend") {
      const wVar = beat.recipe.weaponVariant || beat.weaponVariant || "warp_claws";
      if (wVar === "warp_eye") {
        const openP = Math.sin(K.clamp(actP, 0, 1) * Math.PI);
        const icx = Math.round(fx.targetX);
        const icy = Math.round(tgtMidY);
        const rw = Math.max(3, Math.round(13 * sc * openP));
        const rh = Math.max(2, Math.round(7 * sc * openP));
        for (let dx = -rw; dx <= rw; dx++) {
          const span = Math.max(
            0,
            Math.round(rh * Math.cos((dx / Math.max(1, rw)) * Math.PI * 0.5)),
          );
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx + dx, icy - span - 2, 1, span * 2 + 5);
          vCtx.fillStyle = pal.VIOLET.mid;
          vCtx.fillRect(icx + dx, icy - span - 1, 1, span * 2 + 3);
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx + dx, icy - span, 1, span * 2 + 1);
        }
        if (openP > 0.35) {
          vCtx.fillStyle = pal.RED.mid;
          vCtx.fillRect(icx - 3, icy - 3, 7, 7);
          vCtx.fillStyle = pal.RED.hi;
          vCtx.fillRect(icx - 2, icy - 2, 5, 5);
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx, icy - 3, 1, 7);
          vCtx.fillStyle = pal.K3;
          vCtx.fillRect(icx - 1, icy - 1, 1, 2);
        }
      } else if (wVar === "warp_fracture") {
        const icx = Math.round(fx.targetX);
        const icy = Math.round(tgtMidY);
        const fade = actP > 0.65 ? 1 - (actP - 0.65) / 0.35 : 1;
        if (fade > 0.15) {
          const bands = [
            { dy: -8, sh: 5 * baseDir, w: 18 },
            { dy: 0, sh: -6 * baseDir, w: 22 },
            { dy: 8, sh: 4 * baseDir, w: 16 },
          ];
          for (const bd of bands) {
            const len = Math.round(bd.w * sc * K.easeOutExpo(Math.min(1, actP * 2.5)));
            const bx = icx + Math.round(bd.sh * fade);
            const by = icy + bd.dy;
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(bx - len, by - 2, len * 2, 5);
            vCtx.fillStyle = pal.VIOLET.dark;
            vCtx.fillRect(bx - len + 1, by - 1, len * 2 - 2, 3);
            vCtx.fillStyle = pal.K3;
            vCtx.fillRect(bx - len + 2, by, len * 2 - 4, 1);
          }
          if (actP < 0.4) K.drawPixelSpark(vCtx, icx, icy, 5, pal.K3, pal.K0);
        }
      } else {
        const claws = [
          { off: -8, delay: 0.0, tilt: 0.92, thick: 2.2 },
          { off: 0, delay: 0.07, tilt: 1.04, thick: 2.7 },
          { off: 8, delay: 0.14, tilt: 0.95, thick: 2.2 },
        ];
        for (const cl of claws) {
          const cp = K.clamp((actP - cl.delay) / (1 - cl.delay), 0, 1);
          if (cp <= 0.02) continue;
          const openP = K.easeOutExpo(Math.min(1, cp * 2.4));
          const fadeP = cp > 0.62 ? 1 - (cp - 0.62) / 0.38 : 1;
          const steps = Math.max(6, Math.round(21 * openP * sc));
          for (let s = 0; s <= steps; s++) {
            const u = (s / steps) * 2 - 1;
            const curve = (1 - u * u) * 3.2 * baseDir;
            const px = Math.round(
              fx.targetX + u * 11.5 * sc * baseDir * cl.tilt + curve + cl.off * 0.55,
            );
            const py = Math.round(tgtMidY + u * 13.5 * sc + cl.off * 0.4);
            const wt = Math.max(1, Math.round((1 - u * u) * cl.thick * fadeP));
            vCtx.fillStyle = s % 2 === 0 ? mTone.hi : mTone.mid;
            vCtx.fillRect(px - wt - 1, py, wt * 2 + 2, 1);
            if (wt >= 2) {
              vCtx.fillStyle = pal.K0;
              vCtx.fillRect(px - wt + 1, py, wt * 2 - 1, 1);
            }
          }
        }
      }
    }

    // 材质叠加层
    if (mat === "voltaic_arc" && actP < 0.76) {
      const vp = K.clamp(actP / 0.76, 0, 1);
      const vSeed = (beat.beatSeed + Math.floor(vp * 8) * 19) >>> 0;
      V.drawAngularLightning(
        vCtx,
        fx.targetX - 13,
        tgtMidY - 11,
        fx.targetX + 13,
        tgtMidY + 11,
        vSeed,
        pal,
        pal.CYAN,
        false,
        vp,
        {
          segs: 4,
          amp: 4.5,
          branches: 1,
          noEndSpark: true,
        },
      );
      if (vp > 0.14 && vp < 0.82) {
        V.drawAngularLightning(
          vCtx,
          fx.targetX + 11,
          tgtMidY - 9,
          fx.targetX - 11,
          tgtMidY + 9,
          vSeed ^ 0x55,
          pal,
          pal.GOLD,
          false,
          K.clamp((vp - 0.14) / 0.68, 0, 1),
          { segs: 4, amp: 3.5, branches: 0, noEndSpark: true },
        );
      }
    } else if (mat === "cryo_shard" && actP < 0.7) {
      V.drawFrostSpike(
        vCtx,
        fx.targetX,
        fx.targetY,
        Math.round(18 * sc * Math.sin(actP * Math.PI)),
        3,
        2,
        pal,
        pal.CYAN,
      );
    } else if (
      mat === "caustic_mist" &&
      traj !== "arc_lob" &&
      beat.recipe.impact !== "toxic_bloom"
    ) {
      V.drawCqToxicSplash(vCtx, fx.targetX, fx.targetY, actP, sc * 0.9, beat.beatSeed ^ 0xc51, pal);
    } else if (mat === "holy_light" && actP < 0.74) {
      const env = Math.sin(K.clamp(actP / 0.74, 0, 1) * Math.PI);
      const arm = Math.max(4, Math.round(15 * sc * env));
      const diag = Math.max(2, Math.round(arm * 0.48));
      const icx = Math.round(fx.targetX);
      const icy = Math.round(tgtMidY);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(icx - 2, icy - arm - 1, 5, arm * 2 + 3);
      vCtx.fillRect(icx - arm - 1, icy - 2, arm * 2 + 3, 5);
      vCtx.fillStyle = pal.GOLD.mid;
      vCtx.fillRect(icx - 1, icy - arm, 3, arm * 2 + 1);
      vCtx.fillRect(icx - arm, icy - 1, arm * 2 + 1, 3);
      const diags: readonly (readonly [number, number])[] = [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ];
      for (const [dx, dy] of diags) {
        K.drawPxLine(
          vCtx,
          icx + dx * 2,
          icy + dy * 2,
          icx + dx * diag,
          icy + dy * diag,
          pal.GOLD.hi,
          1,
        );
      }
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(icx, icy - arm, 1, arm * 2 + 1);
      vCtx.fillRect(icx - arm, icy, arm * 2 + 1, 1);
      vCtx.fillRect(icx - 1, icy - 1, 3, 3);
    } else if (mat === "thermal_flame" && traj !== "arc_lob" && actP < 0.65) {
      V.drawFlamePillar(
        vCtx,
        fx.targetX,
        fx.targetY,
        Math.round(22 * sc),
        Math.round(6 * sc),
        actP / 0.65,
        beat.beatSeed ^ 0x99,
        pal,
        pal.RED,
        pal.GOLD,
      );
    } else if (mat === "thermal_smoke" && traj !== "arc_lob" && actP < 0.65) {
      K.drawDitheredCloud(
        vCtx,
        fx.targetX,
        tgtMidY - 4,
        Math.round(8 * sc),
        (1 - actP) * 0.85,
        pal.K2,
        pal.K0,
      );
    }
    const cmOv = WA.getCustomMaterial(mat);
    if (cmOv?.overlay) {
      try {
        cmOv.overlay(vCtx, { fx, actP, beat, pal, tone: mTone, sc, K, vfxOverlays });
      } catch {
        // Ignore custom material overlay errors
      }
    }
  }

  // 轴 5：爆点
  function renderSingleImpact(
    vCtx: CanvasRenderingContext2D,
    kind: string,
    mat: string,
    p: number,
    beat: CombatNormalizedBeat,
    fx: CombatFxCoord,
    pal: Hd2dPalette,
    tone: ToneRamp,
    sc: number,
    isHeavy: boolean,
  ): void {
    if (kind === "none" || p <= 0 || p >= 0.92) return;
    const tgtMidY = fx.targetY - 22;
    const mTone = resolveMaterialTone(mat, pal, tone);
    if (kind === "flame_spire") {
      if (mat === "thermal_flame") {
        V.drawFlamePillar(
          vCtx,
          fx.targetX,
          fx.targetY,
          Math.round(28 * sc),
          Math.round(7 * sc),
          p,
          beat.beatSeed ^ 0x411,
          pal,
          mTone,
          pal.GOLD,
        );
      } else {
        V.drawSmokeBlast(
          vCtx,
          fx.targetX,
          fx.targetY,
          Math.round(8 * sc),
          p,
          beat.beatSeed ^ 0x411,
          pal,
        );
      }
    } else if (kind === "shock_ring") {
      K.drawShockRing(
        vCtx,
        fx.targetX,
        fx.targetY - 2,
        Math.round((22 + beat.intensityTier * 5) * sc),
        Math.round(6 * sc),
        p,
        pal,
        mTone,
      );
    } else if (kind === "cross_star") {
      if (p < 0.74) {
        const hp = K.clamp(p / 0.74, 0, 1);
        const icx = Math.round(fx.targetX);
        const icy = Math.round(tgtMidY);
        if (hp < 0.42) {
          const dp = K.easeOutExpo(hp / 0.42);
          const dr = Math.max(3, Math.round((isHeavy ? 8 : 6) * sc * (1 - hp * 0.55)));
          for (let dy = -dr; dy <= dr; dy++) {
            const sp = Math.max(0, dr - Math.abs(dy));
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(icx - sp - 1, icy + dy, sp * 2 + 3, 1);
            vCtx.fillStyle = Math.abs(dy) < dr * 0.45 ? pal.K3 : mTone.hi;
            vCtx.fillRect(icx - sp, icy + dy, sp * 2 + 1, 1);
          }
          if (dp > 0.3) K.drawPixelSpark(vCtx, icx, icy, dr + 2, pal.K3, pal.K0);
        }
        const r = Math.round((5 + K.easeOutCubic(hp) * (isHeavy ? 14 : 11)) * sc);
        const fade = 1 - hp;
        for (let k = 0; k < 6; k++) {
          const ang = (k / 6) * Math.PI * 2 + (beat.beatSeed & 7) * 0.25;
          const px = Math.round(icx + Math.cos(ang) * r);
          const py = Math.round(icy + Math.sin(ang) * r * 0.85);
          const sz = fade > 0.45 && k % 2 === 0 ? 2 : 1;
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(px - 1, py - 1, sz + 2, sz + 2);
          vCtx.fillStyle = k % 2 === 0 ? pal.K3 : mTone.hi;
          vCtx.fillRect(px, py, sz, sz);
        }
      }
    } else if (kind === "prism_shatter") {
      if (p < 0.76) {
        const hp = K.clamp(p / 0.76, 0, 1);
        const icx = Math.round(fx.targetX);
        const icy = Math.round(tgtMidY);
        if (hp < 0.34) K.drawPixelSpark(vCtx, icx, icy, Math.round(6 * sc), pal.K3, pal.K0);
        const r = Math.round((5 + K.easeOutCubic(hp) * 16) * sc);
        for (let k = 0; k < 6; k++) {
          const ang = (k / 6) * Math.PI * 2 + 0.35 + hp * 0.4;
          const px = Math.round(icx + Math.cos(ang) * r);
          const py = Math.round(icy + Math.sin(ang) * r * 0.82);
          const dr = hp < 0.65 && k % 2 === 0 ? 2 : 1;
          K.drawSolidDiamond(vCtx, px, py, dr, pal, mTone.hi, mTone.mid);
          vCtx.fillStyle = pal.K3;
          vCtx.fillRect(px, py - Math.min(1, dr), 1, 1);
        }
      }
    } else if (kind === "arc_web") {
      if (p < 0.78) {
        const wp = K.clamp(p / 0.78, 0, 1);
        const j = (beat.beatSeed + Math.floor(wp * 9) * 17) >>> 0;
        if (wp < 0.36) K.drawPixelSpark(vCtx, fx.targetX, tgtMidY, isHeavy ? 6 : 4, pal.K3, pal.K0);
        V.drawAngularLightning(
          vCtx,
          fx.targetX - 15,
          tgtMidY - 12,
          fx.targetX + 15,
          tgtMidY + 12,
          j,
          pal,
          mTone,
          isHeavy,
          wp,
          {
            segs: 5,
            amp: 4.5,
            branches: 2,
            noEndSpark: true,
          },
        );
        V.drawAngularLightning(
          vCtx,
          fx.targetX + 14,
          tgtMidY - 11,
          fx.targetX - 14,
          tgtMidY + 11,
          j ^ 0x3b,
          pal,
          pal.CYAN,
          false,
          wp,
          { segs: 4, amp: 4.0, branches: 1, noEndSpark: true },
        );
      }
    } else if (kind === "toxic_bloom") {
      V.drawCqToxicSplash(vCtx, fx.targetX, fx.targetY, p, sc, beat.beatSeed ^ 0x7b1, pal);
    } else if (kind === "shadow_rift") {
      if (p < 0.82) {
        const env = Math.sin(K.clamp(p / 0.82, 0, 1) * Math.PI);
        const halfH = Math.max(5, Math.round((12 + beat.intensityTier * 2.5) * sc * env));
        const maxW = Math.max(2, Math.round(halfH * 0.42));
        const icx = Math.round(fx.targetX);
        const icy = Math.round(tgtMidY);
        for (let dy = -halfH; dy <= halfH; dy++) {
          const t = 1 - Math.abs(dy) / halfH;
          const w = Math.max(0, Math.round(maxW * t * t));
          const py = icy + dy;
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx - w - 3, py, w * 2 + 7, 1);
          vCtx.fillStyle = pal.VIOLET.dark;
          vCtx.fillRect(icx - w - 2, py, w * 2 + 5, 1);
          vCtx.fillStyle = Math.abs(dy) < halfH * 0.45 ? pal.RED.mid : pal.VIOLET.hi;
          vCtx.fillRect(icx - w - 1, py, w * 2 + 3, 1);
          if (w >= 1) {
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(icx - w + 1, py, Math.max(1, w * 2 - 1), 1);
          }
        }
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(
          icx,
          icy - Math.max(1, Math.round(halfH * 0.38)),
          1,
          Math.max(3, Math.round(halfH * 0.76)),
        );
        const sep = Math.round(halfH + 2 + p * 4);
        for (const sy of [-sep, sep]) {
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx - 2, icy + sy - 1, 5, 3);
          vCtx.fillStyle = pal.VIOLET.hi;
          vCtx.fillRect(icx - 1, icy + sy, 3, 1);
        }
      }
    }
  }

  function renderImpact(
    vCtx: CanvasRenderingContext2D,
    kind: string,
    mat: string,
    actP: number,
    beat: CombatNormalizedBeat,
    fx: CombatFxCoord,
    pal: Hd2dPalette,
    tone: ToneRamp,
    sc: number,
    isHeavy: boolean,
  ): void {
    renderSingleImpact(vCtx, kind, mat, actP, beat, fx, pal, tone, sc, isHeavy);
    if (beat.recipe.modifier === "double_echo" && actP > 0.16) {
      renderSingleImpact(
        vCtx,
        kind,
        mat,
        (actP - 0.16) / 0.84,
        beat,
        { ...fx, targetX: fx.targetX + 3, targetY: fx.targetY - 2 },
        pal,
        pal.GOLD,
        sc * 0.78,
        false,
      );
    }
  }

  function renderAftermath(
    vCtx: CanvasRenderingContext2D,
    kind: string,
    impAge: number,
    beat: CombatNormalizedBeat,
    fx: CombatFxCoord,
    pal: Hd2dPalette,
    tone: ToneRamp,
    debrisCnt: number,
  ): void {
    if (impAge <= 0 || debrisCnt <= 0) return;
    const dir = fx.targetX >= fx.fromX ? 1 : -1;
    const anchorX = beat.isSelf ? fx.fromX : fx.targetX;
    const anchorY = beat.isSelf ? fx.fromY : fx.targetY;
    if (kind === "embers_smoke") {
      evalBallisticDebris(
        vCtx,
        anchorX,
        anchorY - 20,
        anchorY,
        impAge,
        debrisCnt,
        beat.beatSeed ^ 0x303,
        pal,
        pal.GOLD,
        {
          speed: 65,
          biasY: -40,
          gravity: 110,
          withSmoke: true,
        },
      );
    } else if (kind === "sparks_chips") {
      evalBallisticDebris(
        vCtx,
        anchorX,
        anchorY - 20,
        anchorY,
        impAge,
        debrisCnt,
        beat.beatSeed ^ 0x301,
        pal,
        tone,
        {
          speed: 75,
          biasX: dir * 12,
          gravity: 175,
        },
      );
    } else if (kind === "crystal_shards") {
      evalBallisticDebris(
        vCtx,
        anchorX,
        anchorY - 20,
        anchorY,
        impAge,
        Math.min(26, debrisCnt),
        beat.beatSeed ^ 0x304,
        pal,
        tone,
        { speed: 54, biasY: -32, gravity: 65 },
      );
    } else if (kind === "acid_drip") {
      evalBallisticDebris(
        vCtx,
        anchorX,
        anchorY - 16,
        anchorY,
        impAge,
        debrisCnt,
        beat.beatSeed ^ 0x306,
        pal,
        pal.GREEN,
        {
          speed: 38,
          biasY: 14,
          gravity: 160,
        },
      );
    } else {
      evalBallisticDebris(
        vCtx,
        anchorX,
        anchorY - 6,
        anchorY,
        impAge,
        debrisCnt,
        beat.beatSeed ^ 0x308,
        pal,
        tone,
        {
          speed: 68,
          biasY: -44,
          gravity: 210,
          withSmoke: beat.intensityTier >= 2,
        },
      );
    }
  }

  function drawDefenseOverlayVfx(
    vCtx: CanvasRenderingContext2D,
    beat: CombatNormalizedBeat,
    beatT: number,
    hitCut: number,
    fx: CombatFxCoord,
    pal: Hd2dPalette,
  ): void {
    if (beatT < hitCut - 0.02 || beatT > hitCut + 0.5) return;
    const p = K.clamp((beatT - hitCut) / 0.44, 0, 1);
    const defFaceDir = beat.targetSide === "foe" ? -1 : 1;
    const edgeX = fx.targetX + defFaceDir * 15;
    const midY = fx.targetY - 22;
    if (beat.outcome === "miss" && beat.missKind === "deflect") {
      const arcP = K.clamp(p / 0.78, 0, 1);
      if (arcP < 1) {
        V.drawWrapShield(
          vCtx,
          "bulwark",
          fx.targetX,
          fx.targetY,
          defFaceDir,
          0.35 + arcP * 0.65,
          arcP,
          pal,
          pal.GOLD,
          {
            fade: arcP > 0.72 ? 1 - (arcP - 0.72) / 0.28 : 1,
          },
        );
        const clashX = edgeX + defFaceDir * 5;
        const clashY = midY - 1;
        if (arcP < 0.4) {
          K.drawPixelSpark(
            vCtx,
            clashX,
            clashY,
            Math.round(5 * (1 - arcP / 0.4) + 2),
            pal.K3,
            pal.K0,
          );
        }
        const sparks: readonly (readonly [number, number])[] = [
          [-0.95, 14],
          [0.85, 12],
          [-0.35, 16],
          [0.32, 13],
          [-0.65, 10],
        ];
        for (let i = 0; i < sparks.length; i++) {
          const spark = sparks[i];
          if (!spark) continue;
          const [ang, len] = spark;
          const dist = Math.round(len * K.easeOutCubic(arcP));
          const px = clashX + Math.round(Math.cos(ang) * dist * defFaceDir);
          const py = clashY + Math.round(Math.sin(ang) * dist + arcP * arcP * 7);
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(px - 1, py - 1, 4, 4);
          vCtx.fillStyle = i % 2 === 0 ? pal.K3 : pal.GOLD.hi;
          vCtx.fillRect(px, py, 2, 2);
        }
      }
      return;
    }
    if (beat.outcome === "miss" && beat.missKind === "resist") {
      K.drawShockRing(vCtx, fx.targetX, fx.targetY - 2, 18, 5, p, pal, pal.CYAN);
      if (p < 0.55) {
        K.drawPixelSpark(
          vCtx,
          fx.targetX,
          midY,
          Math.max(2, Math.round(5 * (1 - p / 0.55))),
          pal.CYAN.hi,
          pal.K0,
        );
      }
      return;
    }
    if (beat.fullAbsorb) {
      V.drawWrapShield(
        vCtx,
        beat.recipe.shieldStyle,
        fx.targetX,
        fx.targetY,
        defFaceDir,
        0.36 + p * 0.64,
        p,
        pal,
        beat.defenseEvent === "vehicle_absorb" ? pal.GOLD : pal.CYAN,
        { fade: p > 0.68 ? 1 - (p - 0.68) / 0.32 : 1 },
      );
      return;
    }
    if (beat.shieldBroken || beat.vehicleBroken) {
      const brkTone = beat.vehicleBroken ? pal.GOLD : pal.CYAN;
      if (p < 0.36) {
        V.drawWrapShield(
          vCtx,
          "bulwark",
          fx.targetX,
          fx.targetY,
          defFaceDir,
          0.5,
          p * 2,
          pal,
          brkTone,
          {
            fade: 1 - p / 0.36,
            cracking: true,
          },
        );
      }
      evalBallisticDebris(
        vCtx,
        edgeX,
        midY,
        fx.targetY,
        p * 0.68,
        9,
        beat.beatSeed ^ (beat.vehicleBroken ? 0xa709 : 0xb7ea),
        pal,
        brkTone,
        { speed: 95, biasY: -36, gravity: 145 },
      );
    }
    if (beat.trueDmg && beat.outcome !== "miss" && p < 0.86) {
      const tp = K.clamp(p / 0.86, 0, 1);
      const atkDir = -defFaceDir;
      const icx = Math.round(fx.targetX);
      const icy = Math.round(midY);
      const matTone = resolveMaterialTone(beat.recipe.material, pal, pal.VIOLET);
      const coreHi = ["steel", "kinetic_shock"].includes(beat.recipe.material)
        ? pal.VIOLET.hi
        : matTone.hi;

      if (tp < 0.62) {
        const shFade = 1 - tp / 0.62;
        const sx = edgeX;
        const shLv = Math.max(3, Math.round(shFade * 9));
        for (let row = -8; row <= 8; row++) {
          const hw = row > 3 ? Math.max(1, 4 - (row - 3)) : 4;
          K.fillBayer(vCtx, sx - hw, icy + row, hw * 2 + 1, 1, shLv, pal.CYAN.dark);
          vCtx.fillStyle = pal.CYAN.hi;
          vCtx.fillRect(sx - hw, icy + row, 1, 1);
          vCtx.fillRect(sx + hw, icy + row, 1, 1);
        }
        vCtx.fillStyle = pal.CYAN.hi;
        vCtx.fillRect(sx - 4, icy - 9, 9, 1);
      }

      const drawVertPhaseRing = (
        rxCenter: number,
        ryCenter: number,
        rx: number,
        ry: number,
        ringFade: number,
        hiCol: string,
        midCol: string,
      ): void => {
        if (ringFade <= 0.12) return;
        const steps = 22;
        for (let i = 0; i < steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const px = Math.round(rxCenter + Math.cos(a) * rx);
          const py = Math.round(ryCenter + Math.sin(a) * ry);
          if (ringFade < 0.5 && (i & 1) === 1) continue;
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(px - 1, py - 1, 3, 3);
        }
        for (let i = 0; i < steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const px = Math.round(rxCenter + Math.cos(a) * rx);
          const py = Math.round(ryCenter + Math.sin(a) * ry);
          if (ringFade < 0.5 && (i & 1) === 1) continue;
          vCtx.fillStyle = Math.cos(a) * atkDir > 0 ? hiCol : midCol;
          vCtx.fillRect(px, py, 1, 1);
        }
      };

      if (tp < 0.58) {
        const p1 = K.easeOutExpo(Math.min(1, tp / 0.3));
        drawVertPhaseRing(
          edgeX,
          icy,
          Math.round(2 + p1 * 2),
          Math.round(5 + p1 * 7),
          1 - tp / 0.58,
          pal.K3,
          pal.VIOLET.hi,
        );
      }
      if (tp >= 0.08 && tp < 0.84) {
        const p2 = K.clamp((tp - 0.08) / 0.76, 0, 1);
        const rExp = K.easeOutExpo(Math.min(1, p2 * 1.9));
        const ringX = Math.round(
          K.lerp(edgeX + atkDir * 4, icx + atkDir * 4, K.easeOutCubic(Math.min(1, p2 * 2.2))),
        );
        drawVertPhaseRing(
          ringX,
          icy,
          Math.round(3 + rExp * 4),
          Math.round(7 + rExp * 9),
          1 - p2,
          coreHi,
          pal.VIOLET.mid,
        );
      }

      if (tp < 0.76) {
        const snap = K.easeOutExpo(Math.min(1, tp * 3.4));
        const dist = Math.round(K.lerp(13, 4, snap));
        const cFade = tp > 0.52 ? 1 - (tp - 0.52) / 0.24 : 1;
        if (cFade > 0.15) {
          const corners: readonly (readonly [number, number])[] = [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1],
          ];
          for (const [sx, sy] of corners) {
            const bx = icx + sx * dist;
            const by = icy + sy * dist;
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(bx - (sx > 0 ? 4 : 1), by - 1, 6, 3);
            vCtx.fillRect(bx - 1, by - (sy > 0 ? 4 : 1), 3, 6);
            vCtx.fillStyle = tp < 0.28 ? pal.K3 : coreHi;
            vCtx.fillRect(bx - (sx > 0 ? 3 : 0), by, 4, 1);
            vCtx.fillRect(bx, by - (sy > 0 ? 3 : 0), 1, 4);
          }
          if (tp < 0.4) {
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(icx - 3, icy - 3, 7, 7);
            vCtx.fillStyle = pal.VIOLET.mid;
            vCtx.fillRect(icx - 2, icy - 2, 5, 5);
            K.drawPixelSpark(vCtx, icx, icy, 4, pal.K3, pal.K0);
          }
        }
      }
    }
  }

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
        try {
          const sx = ox + ov.slotX * 2;
          const sy = oy + ov.slotY * 2;
          const allowOverflow = Boolean(ov.entry.meta?.overflow);
          ctx.save();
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
          ctx.restore();
        } catch {
          // Ignore individual sprite overlay errors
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

  const clearCache = (): void => {
    K.clearBackdropCache();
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
    BIOME_KEYS: COMBAT_BIOME_KEYS,
    LABELS: COMBAT_LABELS,
    CADENCE_PROFILES: COMBAT_CADENCE_PROFILES,
    createNonRepeatingDeck,
    normalizeData,
    parse: normalizeData,
    getDurationMs,
    getPreviewMs,
    getTriggers,
    renderFrame,
    render: renderFrame,
    clearCache,
    dispose: clearCache,
  };
}

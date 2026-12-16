/**
 * CombatRendererModule — Public & internal type definitions.
 */
import type {
  AtmoKey,
  BiomeKey,
  CqRig,
  ElemRamp,
  Hd2dPalette,
  OutlineMode,
  StageMetrics,
  ToneKey,
  ToneRamp,
  WorldAdapterRegistry,
  WorldPackAssetEntry,
} from "@mvu/pixel-core";
import type {
  PerfTier,
  PortraitGenes,
  SpriteBankAdapter,
  SpriteTokenEntry,
  StageCanvasKernel,
} from "../types.js";
import type { COMBAT_LABELS } from "./constants.js";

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
  readonly CADENCE_PROFILES: Readonly<Record<string, CombatCadenceProfile>>;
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

/* ==================== Internal Overlay / Pose Types ==================== */

export interface BankOverlayItem {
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

export interface CustomWeaponOverlayItem {
  readonly kind: "weapon";
  readonly customWeaponVariant: WorldPackAssetEntry;
  readonly fxCoord: CombatFxCoord;
  readonly actP: number;
  readonly dir: number;
  readonly sc: number;
  readonly beat: CombatNormalizedBeat;
}

export interface CustomVfxOverlayItem {
  readonly kind: "vfx";
  readonly vfx: WorldPackAssetEntry;
  readonly fxCoord: CombatFxCoord;
  readonly actP: number;
  readonly sc: number;
}

export type CombatVfxOverlayItem = CustomWeaponOverlayItem | CustomVfxOverlayItem;

export interface DrawCqRigOpts {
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

export interface TokenDrawOpts {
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

export interface DebrisCfg {
  readonly dir?: number;
  readonly speed?: number;
  readonly gravity?: number;
  readonly cone?: boolean;
  readonly biasX?: number;
  readonly biasY?: number;
  readonly withSmoke?: boolean;
}

export interface UnitPosition {
  readonly x: number;
  readonly y: number;
  readonly halfW: number;
}

export interface UnitPose {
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

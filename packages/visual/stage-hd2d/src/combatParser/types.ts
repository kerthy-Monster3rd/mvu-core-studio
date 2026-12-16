import type {
  DamageBreakdown,
  ORTHO_AXES,
  OrthoTagsResult,
  ParsedRollFormula,
  ToneKey,
  UnitArchetype,
  UnitStatusTag,
  WorldEnvelope,
  WorldPackAssetEntry,
  WorldSemanticRule,
} from "@mvu/pixel-core";

export type CombatWorldDomain = "realistic" | "fantasy";

export type CombatDomainSubTone =
  "cold_steel" | "modern_tactical" | "wilderness" | "high_fantasy" | "dark_fantasy" | "multi_pack";

export type ItemMode = "self_apply" | "field_deploy" | "thrown_attack";
export type StackStyle = "ordered" | "scattered";
export type UnitSizeClass = "compact" | "standard" | "colossal";
export type UnitAltitude = "ground" | "airborne";
export type CombatUnitSide = "ally" | "foe";
export type ActionTopology =
  "foe_single" | "foe_aoe" | "self" | "ally_assist" | "status_control" | "field_deploy";

export type CombatDefenseEvent =
  | "normal"
  | "support_shield"
  | "support_heal"
  | "fumble"
  | "resist"
  | "deflect"
  | "dodge"
  | "status_apply"
  | "warp_apply"
  | "true_dmg"
  | "shield_absorb"
  | "vehicle_break"
  | "shield_break"
  | "vehicle_absorb"
  | "dot_tick"
  | string;

export interface CombatWorldDomainInfo {
  readonly worldDomain: CombatWorldDomain;
  readonly worldDomainLabel: string;
  readonly domainSubTone: CombatDomainSubTone;
  readonly domainSubToneLabel: string;
  readonly fanScore: number;
  readonly realScore: number;
  readonly confidence: number;
  readonly signals: readonly string[];
  readonly activeWorldPacks?: readonly string[];
  readonly worldPackLabels?: readonly string[];
}

export interface WeaponArchetypeSpec {
  readonly label: string;
  readonly form: string;
  readonly trajectory: string;
  readonly material: string;
  readonly cadence: string;
  readonly toneKey: ToneKey;
  readonly iconKey: string;
}

export interface WeaponVariantSpec {
  readonly id: string;
  readonly label: string;
  readonly isDefault: boolean;
  readonly re: RegExp;
}

export interface WeaponVariantOwner {
  readonly weaponKey: string;
  readonly id: string;
  readonly label: string;
  readonly isDefault?: boolean;
  readonly re?: RegExp;
  readonly isCustom?: boolean;
  readonly customVariant?: WorldPackAssetEntry;
}

export interface ResolvedWeaponVariant {
  readonly id: string;
  readonly label: string;
  readonly explicit: boolean;
  readonly isCustom?: boolean;
  readonly customVariant?: WorldPackAssetEntry | null;
}

export interface IntensityProfile {
  readonly tier: number;
  readonly key: "graze" | "normal" | "heavy" | "devastate";
  readonly label: string;
  readonly scale: number;
  readonly debris: number;
  readonly knock: number;
  readonly lift: number;
  readonly shake: number;
  readonly stopMs: number;
  readonly invMs: number;
  readonly scar: boolean;
  readonly speedLines: boolean;
}

export interface RoundHeaderInfo {
  readonly num: number;
  readonly tag: string;
  readonly roundNum: number;
  readonly roundTag: string;
  readonly initiativeSide: "ally" | "foe" | "neutral";
  readonly initiativeLabel: string;
}

export interface ItemFieldHazard {
  readonly kind: "smoke" | "trap" | "toxic_zone" | "fire_zone" | string;
  readonly label: string;
  readonly toneKey: ToneKey;
}

export interface ItemSubEntities {
  readonly count: number;
  readonly form: "tentacle" | "funnel" | "flying_sword" | "orb" | string;
}

export interface ItemChannel {
  readonly id: string;
  readonly label: string;
  readonly toneKey: ToneKey;
  readonly effectKind: "shield" | "heal" | "attack";
}

export interface ItemProfile {
  readonly rawName: string;
  readonly name: string;
  readonly isConsumable: boolean;
  readonly stockQty: number | null;
  readonly mode: ItemMode;
  readonly modeLabel: string;
  readonly fieldHazard: ItemFieldHazard | null;
  readonly qualityTier: number;
  readonly qualityLabel: string;
  readonly iconKey: string;
  readonly charges: string;
  readonly weaponWeight: "heavy" | "light" | "std";
  readonly desc: string;
  readonly subEntities: ItemSubEntities | null;
  readonly channels: readonly ItemChannel[];
}

export interface CombatSemanticRule extends WorldSemanticRule {
  readonly elem?: string;
  readonly mech?: string | null;
  readonly weaponVariant?: string | null;
  readonly customVfxId?: string | null;
}

export interface CombatWorldEnvelope extends WorldEnvelope {
  readonly packIds?: readonly string[];
  readonly labels?: readonly string[];
  readonly labelText?: string;
  readonly label?: string;
  readonly material?: readonly string[];
}

export interface ResolvedSemantics {
  readonly form: string;
  readonly elem: string;
  readonly mech: string | null;
  readonly explicitOrtho: boolean;
  readonly topology: string;
  readonly weaponKey: string;
  readonly weaponLabel?: string;
  readonly weaponVariant?: string | null;
  readonly customVfxId?: string | null;
  readonly trajectory: string;
  readonly material: string;
  readonly cadence: string;
  readonly toneKey: ToneKey;
  readonly routeTier: string;
}

export interface ParseCombatUnitOpts {
  readonly id?: string;
  readonly isHero?: boolean;
  readonly roleEntry?: string;
  readonly countCur?: number;
  readonly countMax?: number;
  readonly isSwarm?: boolean;
  readonly fallbackHp?: unknown;
  readonly fallbackMaxHp?: unknown;
  readonly fallbackAc?: unknown;
  readonly fallbackDc?: unknown;
  readonly fallbackTag?: string;
  readonly heroShield?: unknown;
  readonly fallbackShield?: unknown;
  readonly heroVehicle?: unknown;
  readonly fallbackVehicle?: unknown;
  readonly hasRolesRoot?: boolean;
  readonly isSentient?: boolean;
  readonly weaponText?: string;
  readonly armorText?: string;
  readonly sizeClass?: UnitSizeClass;
  readonly altitude?: UnitAltitude;
  readonly stackStyle?: StackStyle;
  readonly swarmProfile?: StackStyle;
  readonly hasDebuff?: boolean;
  readonly baselineLow?: boolean;
  readonly seedSalt?: number;
}

export interface CombatUnit {
  readonly id: string;
  readonly name: string;
  readonly side: CombatUnitSide;
  readonly isHero: boolean;
  readonly isSentient: boolean;
  readonly zeroHpBehavior: "downed" | "disintegrate";
  readonly isSwarm: boolean;
  readonly stackStyle: StackStyle | null;
  readonly stackStyleLabel: string;
  readonly countCur: number;
  readonly countMax: number;
  readonly swarmState: "none" | "siege" | "collapsed";
  readonly hp: number;
  readonly maxHp: number;
  readonly hpPct: number;
  readonly shield: number;
  readonly vehicle: number;
  readonly ac: number;
  readonly dc: number;
  readonly archetype: UnitArchetype;
  readonly sizeClass: UnitSizeClass;
  readonly altitude: UnitAltitude;
  readonly qualityTier: number;
  readonly statuses: readonly UnitStatusTag[];
  readonly actionPipe: string;
  readonly weaponText: string;
  readonly armorText: string;
  readonly roleText: string;
  readonly hasDebuff: boolean;
  readonly baselineLow: boolean;
  readonly seed: number;
}

export interface RawFightAction {
  readonly side: CombatUnitSide;
  readonly isCompanion?: boolean;
  readonly isDotTick?: boolean;
  readonly actorName?: string;
  readonly move?: string;
  readonly roll?: string;
  readonly formula?: string;
  readonly result?: string;
  readonly dmg?: string | number;
  readonly dmgRaw?: string | number;
}

export interface RawFightStatus {
  readonly side: CombatUnitSide;
  readonly actorName?: string;
  readonly name?: string;
  readonly hp: number;
  readonly maxHp: number;
  readonly tag: string;
}

export interface RawFightBlock {
  readonly type: "combat" | "check";
  readonly round: string;
  readonly init: string;
  readonly initiativeRaw?: string;
  readonly actions: RawFightAction[];
  readonly statuses: RawFightStatus[];
  readonly rawLines: string[];
}

export interface CombatSceneActorInput {
  readonly id?: string;
  readonly name?: string;
  readonly side: CombatUnitSide;
  readonly isSwarm?: boolean;
  readonly sprite?: string;
  readonly swarmProfile?: StackStyle;
  readonly isSentient?: boolean;
  readonly sizeClass?: UnitSizeClass;
  readonly altitude?: UnitAltitude;
  readonly countCur?: number;
  readonly countMax?: number;
  readonly hp?: number;
  readonly maxHp?: number;
  readonly hpPct?: number;
  readonly ac?: number;
  readonly tag?: string;
  readonly shield?: number;
  readonly vehicle?: number;
  readonly weapon?: string;
}

export interface CombatSceneBeatInput {
  readonly side?: CombatUnitSide;
  readonly isCompanion?: boolean;
  readonly move?: string;
  readonly atkIdx?: number;
  readonly defIdx?: number;
  readonly assistIdx?: number;
  readonly dmgNum?: number;
  readonly artifact?: ItemProfile | null;
  readonly isDotTick?: boolean;
  readonly isAoe?: boolean;
  readonly isMultiHit?: boolean;
  readonly actionTopology?: ActionTopology;
  readonly outcome?: ParsedRollFormula["outcome"];
  readonly trueDmg?: boolean;
  readonly hitCount?: number;
  readonly missKind?: string;
  readonly lethal?: boolean;
  readonly intensityOverride?: number;
  readonly weaponVariant?: string;
  readonly trajectory?: string;
  readonly material?: string;
  readonly cadence?: string;
  readonly toneOverride?: ToneKey;
  readonly toneKey?: ToneKey;
}

export interface CombatSceneOverrideInput {
  readonly loc?: string;
  readonly locSummary?: string;
  readonly time?: string;
  readonly round?: string;
  readonly seed?: number;
  readonly geneSeed?: number;
  readonly recipeSalt?: number;
  readonly chaosMix?: boolean;
  readonly recipeLock?: Readonly<Record<string, unknown>>;
  readonly activeWorldPacks?: readonly string[];
  readonly worldDomain?: string;
  readonly allowUnboundedBeats?: boolean;
  readonly indoor?: boolean;
  readonly atmo?: string;
  readonly propStyle?: string;
  readonly weather?: string;
  readonly actors?: readonly CombatSceneActorInput[];
  readonly beats?: readonly CombatSceneBeatInput[];
}

export interface CombatSceneInput {
  readonly floorId?: number;
  readonly rawFightText?: string;
  readonly parsed?: unknown;
  readonly scene?: CombatSceneOverrideInput;
  readonly statData?: unknown;
  readonly prevStat?: unknown;
  readonly heroWeapon?: string;
}

export interface CombatUnitSnapshot {
  readonly allyHp: readonly number[];
  readonly allySh: readonly number[];
  readonly allyVh: readonly number[];
  readonly foeHp: readonly number[];
  readonly foeSh: readonly number[];
  readonly foeVh: readonly number[];
}

export interface CombatHazardInstance extends ItemFieldHazard {
  readonly targetSide: CombatUnitSide;
  readonly targetIdx: number;
  readonly bornBeat: number;
}

export interface CombatOrthoTags {
  readonly form: string;
  readonly elem: string;
  readonly mech: string;
  readonly explicit: boolean;
  readonly rawTag: string;
}

export interface CombatStep {
  readonly bIdx: number;
  readonly side: CombatUnitSide;
  readonly targetSide: CombatUnitSide;
  readonly atkIdx: number;
  readonly defIdx: number;
  readonly targetIdxs: readonly number[];
  readonly killedIdxs: readonly number[];
  readonly actionTopology: ActionTopology;
  readonly isSelf: boolean;
  readonly isAssist: boolean;
  readonly isControl: boolean;
  readonly controlLabel: string;
  readonly mpCost: number;
  readonly isActiveSkill: boolean;
  readonly isCompanion: boolean;
  readonly actorName: string;
  readonly atkName: string;
  readonly defName: string;
  readonly move: string;
  readonly roll: ParsedRollFormula;
  readonly rollTotal: number | null;
  readonly outcome: ParsedRollFormula["outcome"];
  readonly missKind: string | null;
  readonly defenseEvent: CombatDefenseEvent;
  readonly orthoTags: CombatOrthoTags;
  readonly routeTier: string;
  readonly weaponKey: string;
  readonly weaponLabel: string | undefined;
  readonly weaponVariant: string;
  readonly weaponVariantLabel: string;
  readonly weaponVariantExplicit: boolean;
  readonly customWeaponVariant: WorldPackAssetEntry | null;
  readonly vfxType: string;
  readonly baseTrajectory: string;
  readonly baseMaterial: string;
  readonly baseCadence: string;
  readonly toneKey: ToneKey;
  readonly isAoe: boolean;
  readonly isMultiHit: boolean;
  readonly hitCount: number;
  readonly multiParts: readonly number[];
  readonly isSubEntityVolley: boolean;
  readonly isDotTick: boolean;
  readonly artifact: ItemProfile | null;
  readonly swarmLoss: number;
  readonly spawnedHazard: CombatHazardInstance | null;
  readonly hazardsBefore: readonly CombatHazardInstance[];
  readonly hazardsAfter: readonly CombatHazardInstance[];
  readonly dmg: number;
  readonly dmgParts: DamageBreakdown["parts"];
  readonly dmgRatio: number;
  readonly hpDmg: number;
  readonly shieldAbsorb: number;
  readonly shieldBroken: boolean;
  readonly vehicleAbsorb: number;
  readonly vehicleBroken: boolean;
  readonly fullAbsorb: boolean;
  readonly trueDmg: boolean;
  readonly killed: boolean;
  readonly zeroHpBehavior: "downed" | "disintegrate" | null;
  readonly targetAc: number;
  readonly intensityTier: number;
  readonly intensity: IntensityProfile;
  readonly pre: CombatUnitSnapshot;
  readonly post: CombatUnitSnapshot;
  readonly beatSeed: number;
}

export type CombatBeat = CombatStep;

export interface CombatSceneContext {
  readonly floorId: number;
  readonly kind: "combat";
  readonly seed: number;
  readonly geneSeed: number;
  readonly loc: string;
  readonly locSummary: string;
  readonly time: string;
  readonly indoor: boolean;
  readonly activeWorldPacks: readonly string[];
  readonly worldPackLabels: readonly string[];
  readonly worldDomain: CombatWorldDomain;
  readonly worldDomainLabel: string;
  readonly domainSubTone: CombatDomainSubTone;
  readonly domainSubToneLabel: string;
  readonly domainConfidence: number;
  readonly domainInfo: CombatWorldDomainInfo;
  readonly adapterId: string;
  readonly adapterLabel: string;
  readonly propStyle: string;
  readonly biome: string;
  readonly weather: string;
  readonly atmo: string;
  readonly round: RoundHeaderInfo;
  readonly initiativeSide: RoundHeaderInfo["initiativeSide"];
}

export interface CombatSceneRoster {
  readonly allies: readonly CombatUnit[];
  readonly foes: readonly CombatUnit[];
}

export interface CombatSceneTimeline {
  readonly events: readonly CombatStep[];
  readonly beatMs: number;
}

export interface CombatSceneDelta {
  readonly beatCount: number;
  readonly totalAllyDmg: number;
  readonly totalFoeDmg: number;
  readonly kills: readonly string[];
  readonly breaks: readonly string[];
  readonly hazardsDeployed: readonly string[];
}

export interface CombatSceneControl {
  readonly parserVersion: string;
  readonly seed: number;
  readonly geneSeed: number;
  readonly recipeSalt: number;
  readonly chaosMix: boolean;
  readonly recipeLock: Readonly<Record<string, unknown>>;
}

export interface ParsedCombatScene {
  readonly context: CombatSceneContext;
  readonly roster: CombatSceneRoster;
  readonly timeline: CombatSceneTimeline;
  readonly delta: CombatSceneDelta;
  readonly control: CombatSceneControl;
}

export interface CombatParserHooks {
  readonly resolveItemAction?: (
    profile: ItemProfile,
    combinedText: string,
  ) => Partial<ItemProfile> | null | undefined;
  readonly resolveUnitVisual?: (
    unit: CombatUnit,
    descAll: string,
  ) => Partial<CombatUnit> | null | undefined;
}

export interface CombatParserApi {
  readonly PARSER_VER: string;
  readonly ORTHO_AXES: typeof ORTHO_AXES;
  readonly DOMAIN_LABELS: Readonly<Record<CombatWorldDomain, string>>;
  readonly SUBTONE_LABELS: Readonly<Record<Exclude<CombatDomainSubTone, "multi_pack">, string>>;
  readonly WEAPON_ARCHETYPES: Readonly<Record<string, WeaponArchetypeSpec>>;
  readonly WEAPON_VARIANTS: Readonly<Record<string, readonly WeaponVariantSpec[]>>;
  readonly INTENSITY_PROFILES: readonly IntensityProfile[];
  readonly ITEM_MODE_LABELS: Readonly<Record<ItemMode, string>>;
  readonly STACK_STYLE_LABELS: Readonly<Record<StackStyle, string>>;
  readonly extractOrthoTags: (text: unknown) => OrthoTagsResult;
  readonly detectWorldDomain: (
    probeText: unknown,
    explicitDomain?: string,
  ) => CombatWorldDomainInfo;
  readonly resolveWeaponArchetype: (
    form: string | null | undefined,
    probeText: unknown,
    worldDomain: CombatWorldDomain,
  ) => string | null;
  readonly resolveWeaponVariant: (
    weaponKey: string,
    probeText: unknown,
    worldDomain: CombatWorldDomain,
    beatSeed?: number,
  ) => ResolvedWeaponVariant;
  readonly findWeaponVariantOwner: (variantId: unknown) => WeaponVariantOwner | null;
  readonly parseRollFormula: (formulaStr: unknown, resultStr?: unknown) => ParsedRollFormula;
  readonly parseDamageBreakdown: (dmgRaw: unknown) => DamageBreakdown;
  readonly parseItemProfile: (
    actorObj: Readonly<Record<string, unknown>> | null,
    statData: Readonly<Record<string, unknown>> | null | undefined,
    moveText: unknown,
    isHero?: boolean,
  ) => ItemProfile | null;
  readonly resolveSemantics: (
    moveText: unknown,
    resultText: unknown,
    seedKey: string,
    worldDomain: CombatWorldDomain,
    artifact: ItemProfile | null,
    unitPipeHint: string,
    envOverride?: CombatWorldEnvelope | null,
  ) => ResolvedSemantics;
  readonly normalizeCombatScene: (input?: CombatSceneInput) => ParsedCombatScene;
  readonly parseRawFightBlock: (rawText: unknown) => RawFightBlock;
  readonly calcLiveSwarmCount: (unit: CombatUnit | null | undefined, hp: number) => number;
}

export interface DomainSignalRule {
  readonly w: number;
  readonly sub: Exclude<CombatDomainSubTone, "multi_pack">;
  readonly tag: string;
  readonly re: RegExp;
}

export interface UniversalSemanticRule {
  readonly id: string;
  readonly form: string;
  readonly elem: string;
  readonly topology: string;
  readonly re: RegExp;
}

export interface ElemMaterialMapEntry {
  readonly realistic: string;
  readonly fantasy: string;
  readonly toneKey: ToneKey | null;
}

import type { WorldAdapterRegistry } from "@mvu/pixel-core";
import {
  ORTHO_AXES,
  extractOrthoTags,
  parseDamageBreakdown,
  parseRollFormula,
} from "@mvu/pixel-core";
import {
  DOMAIN_LABELS,
  INTENSITY_PROFILES,
  ITEM_MODE_LABELS,
  PARSER_VER,
  STACK_STYLE_LABELS,
  SUBTONE_LABELS,
  WEAPON_ARCHETYPES,
  WEAPON_VARIANTS,
} from "./combatParser/dictionaries.js";
import { calcLiveSwarmCount, parseRawFightBlock } from "./combatParser/rawTextParser.js";
import {
  detectWorldDomain,
  findWeaponVariantOwner,
  parseItemProfile,
  resolveSemantics,
  resolveWeaponArchetype,
  resolveWeaponVariant,
} from "./combatParser/resolvers.js";
import { normalizeCombatScene } from "./combatParser/sceneNormalizer.js";
import type {
  CombatParserApi,
  CombatParserHooks,
  CombatSceneInput,
  CombatWorldDomain,
  CombatWorldEnvelope,
  ItemProfile,
} from "./combatParser/types.js";
import type { StageCanvasKernel } from "./types.js";

export type {
  ActionTopology,
  CombatBeat,
  CombatDefenseEvent,
  CombatDomainSubTone,
  CombatHazardInstance,
  CombatOrthoTags,
  CombatParserApi,
  CombatParserHooks,
  CombatSceneActorInput,
  CombatSceneBeatInput,
  CombatSceneContext,
  CombatSceneControl,
  CombatSceneDelta,
  CombatSceneInput,
  CombatSceneOverrideInput,
  CombatSceneRoster,
  CombatSceneTimeline,
  CombatSemanticRule,
  CombatStep,
  CombatUnit,
  CombatUnitSide,
  CombatUnitSnapshot,
  CombatWorldDomain,
  CombatWorldDomainInfo,
  CombatWorldEnvelope,
  IntensityProfile,
  ItemChannel,
  ItemFieldHazard,
  ItemMode,
  ItemProfile,
  ItemSubEntities,
  ParseCombatUnitOpts,
  ParsedCombatScene,
  RawFightAction,
  RawFightBlock,
  RawFightStatus,
  ResolvedSemantics,
  ResolvedWeaponVariant,
  RoundHeaderInfo,
  StackStyle,
  UnitAltitude,
  UnitSizeClass,
  WeaponArchetypeSpec,
  WeaponVariantOwner,
  WeaponVariantSpec,
} from "./combatParser/types.js";

export function createCombatParser(
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  hooks?: CombatParserHooks,
): CombatParserApi {
  return {
    PARSER_VER,
    ORTHO_AXES,
    DOMAIN_LABELS,
    SUBTONE_LABELS,
    WEAPON_ARCHETYPES,
    WEAPON_VARIANTS,
    INTENSITY_PROFILES,
    ITEM_MODE_LABELS,
    STACK_STYLE_LABELS,
    extractOrthoTags,
    detectWorldDomain: (probeText: unknown, explicitDomain?: string) =>
      detectWorldDomain(kernel, probeText, explicitDomain),
    resolveWeaponArchetype,
    resolveWeaponVariant: (
      weaponKey: string,
      probeText: unknown,
      worldDomain: CombatWorldDomain,
      beatSeed?: number,
    ) => resolveWeaponVariant(worldAdapters, weaponKey, probeText, worldDomain, beatSeed),
    findWeaponVariantOwner: (variantId: unknown) =>
      findWeaponVariantOwner(worldAdapters, variantId),
    parseRollFormula,
    parseDamageBreakdown,
    parseItemProfile: (
      actorObj: Readonly<Record<string, unknown>> | null,
      statData: Readonly<Record<string, unknown>> | null | undefined,
      moveText: unknown,
      isHero?: boolean,
    ) => parseItemProfile(kernel, worldAdapters, hooks, actorObj, statData, moveText, isHero),
    resolveSemantics: (
      moveText: unknown,
      resultText: unknown,
      seedKey: string,
      worldDomain: CombatWorldDomain,
      artifact: ItemProfile | null,
      unitPipeHint: string,
      envOverride?: CombatWorldEnvelope | null,
    ) =>
      resolveSemantics(
        kernel,
        worldAdapters,
        moveText,
        resultText,
        seedKey,
        worldDomain,
        artifact,
        unitPipeHint,
        envOverride,
      ),
    normalizeCombatScene: (input?: CombatSceneInput) =>
      normalizeCombatScene({ kernel, worldAdapters, hooks }, input),
    parseRawFightBlock,
    calcLiveSwarmCount,
  };
}

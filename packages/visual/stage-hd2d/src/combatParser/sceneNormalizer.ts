import type { WorldAdapterRegistry } from "@mvu/pixel-core";
import { inferBiomeAndAtmo } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../types.js";
import { PARSER_VER } from "./dictionaries.js";
import { simulateCombatBeats } from "./normalizer/beatSimulator.js";
import { resolveNormalizerContext } from "./normalizer/contextResolver.js";
import { buildCombatRoster } from "./normalizer/rosterBuilder.js";
import { backtrackInitialUnitState } from "./normalizer/stateBacktracker.js";
import type {
  CombatHazardInstance,
  CombatParserHooks,
  CombatSceneInput,
  CombatStep,
  ParsedCombatScene,
} from "./types.js";

export interface SceneNormalizerDeps {
  readonly kernel: StageCanvasKernel;
  readonly worldAdapters: WorldAdapterRegistry;
  readonly hooks?: CombatParserHooks;
}

export function normalizeCombatScene(
  deps: SceneNormalizerDeps,
  input: CombatSceneInput = {},
): ParsedCombatScene {
  const ctx = resolveNormalizerContext(deps, input);
  const roster = buildCombatRoster(ctx);
  const state = backtrackInitialUnitState(ctx, roster);
  const beats = simulateCombatBeats(ctx, roster, state);

  const locFinal = String(ctx.envObj.地点 || ctx.scene.loc || "").trim();
  const locSummary = String(
    ctx.envObj.地点简记 || ctx.envObj.场景简记 || ctx.scene.locSummary || "",
  ).trim();
  const time = String(ctx.envObj.时间 || ctx.scene.time || "").trim();
  const envInferred = inferBiomeAndAtmo(locFinal, locSummary, time, ctx.scene);

  return {
    context: {
      floorId: typeof input.floorId === "number" ? input.floorId : -1,
      kind: "combat",
      seed: ctx.seed,
      geneSeed: ctx.geneSeed,
      loc: locFinal,
      locSummary,
      time,
      indoor: envInferred.indoor,
      activeWorldPacks: ctx.packIds,
      worldPackLabels: ctx.packLabels,
      worldDomain: ctx.worldDomain,
      worldDomainLabel: ctx.domainInfo.worldDomainLabel,
      domainSubTone: ctx.domainInfo.domainSubTone,
      domainSubToneLabel: ctx.domainInfo.domainSubToneLabel,
      domainConfidence: ctx.domainInfo.confidence,
      domainInfo: ctx.domainInfo,
      adapterId: ctx.packIds.join("+"),
      adapterLabel: ctx.packLabelText,
      propStyle: envInferred.propStyle,
      biome: envInferred.biome,
      weather: envInferred.weather,
      atmo: envInferred.atmo,
      round: ctx.roundInfo,
      initiativeSide: ctx.roundInfo.initiativeSide,
    },
    roster: { allies: roster.allies, foes: roster.foes },
    timeline: {
      events: beats,
      beatMs: beats.length === 1 ? 1560 : 1480,
    },
    delta: {
      beatCount: beats.length,
      totalAllyDmg: beats
        .filter((b) => b.side === "ally" && !b.isSelf && !b.isAssist)
        .reduce((s, b) => s + b.dmg, 0),
      totalFoeDmg: beats
        .filter((b) => b.side === "foe" && !b.isSelf && !b.isAssist)
        .reduce((s, b) => s + b.dmg, 0),
      kills: beats.filter((b) => b.killed).map((b) => `${b.defName}(B${b.bIdx + 1})`),
      breaks: beats
        .filter((b) => b.shieldBroken || b.vehicleBroken)
        .map((b) => `${b.defName}:${b.vehicleBroken ? "爆甲" : "破盾"}`),
      hazardsDeployed: beats
        .filter(
          (b): b is CombatStep & { readonly spawnedHazard: CombatHazardInstance } =>
            b.spawnedHazard !== null,
        )
        .map((b) => `${b.spawnedHazard.label}(B${b.bIdx + 1})`),
    },
    control: {
      parserVersion: PARSER_VER,
      seed: ctx.seed,
      geneSeed: ctx.geneSeed,
      recipeSalt: ctx.recipeSalt,
      chaosMix: ctx.chaosMix,
      recipeLock: ctx.recipeLock,
    },
  };
}

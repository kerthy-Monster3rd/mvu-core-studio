/**
 * CombatRendererModule — Scene normalization, visual gene enrichment, duration/preview, and timeline triggers.
 */
import type { AtmoKey, BiomeKey, ToneKey } from "@mvu/pixel-core";
import type { PortraitGenes, StageCanvasKernel } from "../types.js";
import {
  ATMO_KEYS,
  ATMO_META,
  BIOME_META,
  COMBAT_BIOME_KEYS,
  WEATHER_LABEL,
  isAtmoKey,
  isBiomeKey,
} from "./constants.js";
import type { CombatDeckHelper } from "./deck.js";
import type {
  CombatAtomicUnit,
  CombatFloorCtxInput,
  CombatNormalizedBeat,
  CombatNormalizedData,
  CombatParserLike,
  CombatSceneInput,
  CombatTrigger,
  CombatVisualUnit,
} from "./types.js";

export interface CombatNormalizeDeps {
  readonly kernel: StageCanvasKernel;
  readonly parser: CombatParserLike;
  readonly createNonRepeatingDeck: CombatDeckHelper["createNonRepeatingDeck"];
}

export function createCombatNormalizeHelper(deps: CombatNormalizeDeps) {
  const { kernel: K, parser: P, createNonRepeatingDeck } = deps;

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

  return {
    enrichVisualGenes,
    normalizeData,
    getDurationMs,
    getPreviewMs,
    getTriggers,
  };
}

export type CombatNormalizeHelper = ReturnType<typeof createCombatNormalizeHelper>;

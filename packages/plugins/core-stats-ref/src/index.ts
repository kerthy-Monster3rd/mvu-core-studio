import type { MvuPlugin, WorldDomainSnapshot } from "@mvu/protocol";

export interface CoreStatsState {
  readonly hp: number;
  readonly maxHp: number;
  readonly load: number;
  readonly maxLoad: number;
  readonly encumbered: boolean;
}

export interface CoreStatsDelta {
  readonly hpDelta?: number;
  readonly loadDelta?: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteInRange(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;
}

export function createCoreStatsRefPlugin(): MvuPlugin<CoreStatsState, CoreStatsDelta> {
  return {
    id: "core-stats-ref",
    version: "0.0.1",
    schemaVersion: 1,
    initialState: (): CoreStatsState => ({
      hp: 100,
      maxHp: 100,
      load: 0,
      maxLoad: 50,
      encumbered: false
    }),
    migrate(oldState: unknown): CoreStatsState {
      if (
        isRecord(oldState) &&
        isFiniteInRange(oldState.hp, 0, 9999) &&
        isFiniteInRange(oldState.maxHp, 1, 9999) &&
        isFiniteInRange(oldState.load, 0, 9999) &&
        isFiniteInRange(oldState.maxLoad, 1, 9999)
      ) {
        return {
          hp: oldState.hp,
          maxHp: oldState.maxHp,
          load: oldState.load,
          maxLoad: oldState.maxLoad,
          encumbered: oldState.load > oldState.maxLoad
        };
      }
      return this.initialState();
    },
    extractionSpec: {
      promptHint: "Extract hpDelta (-500..500) and loadDelta (-200..200) for core-stats-ref.",
      collectionCaps: {
        inventory: 40,
        relationships: 20
      },
      validate(raw: unknown) {
        if (!isRecord(raw)) {
          return { ok: false, reason: "Delta must be an object" };
        }
        const hpDelta = raw.hpDelta;
        const loadDelta = raw.loadDelta;
        if (hpDelta !== undefined && !isFiniteInRange(hpDelta, -500, 500)) {
          return { ok: false, reason: "hpDelta out of bounds" };
        }
        if (loadDelta !== undefined && !isFiniteInRange(loadDelta, -200, 200)) {
          return { ok: false, reason: "loadDelta out of bounds" };
        }
        return {
          ok: true,
          value: {
            ...(hpDelta !== undefined ? { hpDelta } : {}),
            ...(loadDelta !== undefined ? { loadDelta } : {})
          }
        };
      }
    },
    reduce(prev: CoreStatsState, delta: CoreStatsDelta, _world: WorldDomainSnapshot): CoreStatsState {
      const nextHp = Math.max(0, Math.min(prev.maxHp, prev.hp + (delta.hpDelta ?? 0)));
      const nextLoad = Math.max(0, prev.load + (delta.loadDelta ?? 0));
      return {
        ...prev,
        hp: nextHp,
        load: nextLoad,
        encumbered: nextLoad > prev.maxLoad
      };
    },
    formatSummary(state: CoreStatsState): string {
      const tag = state.encumbered ? " [ENCUMBERED]" : "";
      return `HP ${state.hp}/${state.maxHp} | Load ${state.load}/${state.maxLoad}${tag}`;
    }
  };
}

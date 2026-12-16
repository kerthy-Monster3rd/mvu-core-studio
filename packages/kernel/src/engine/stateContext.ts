import type {
  DeclarativePanelSpec,
  DynamicCodexEntry,
  LogicalClockState,
  PluginExecutionContext,
  PluginReadContext,
  SessionStateEnvelope,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import type { AssembledContext, LayerAModulePrompt } from "../contextAssembler.js";
import { assembleContext } from "../contextAssembler.js";
import type { RealmManager } from "../realm.js";
import type { PreRolledDicePool } from "../rng.js";
import { createDeterministicRng, generatePreRolledDicePool } from "../rng.js";
import { assertJsonSerializable, deepClonePlain, deepFreeze } from "../safety.js";
import type { StagedDraftManager } from "../stagedDraft.js";
import { DEFAULT_LOGICAL_CLOCK } from "../stagedDraft.js";
import type { CircuitBreakerRegistry } from "./circuitBreaker.js";
import { isNonZeroClock } from "./helpers.js";
import type {
  EffectiveStateResolution,
  EngineAssembleContextInput,
  InternalPluginEntry,
} from "./types.js";

export interface StateContextDeps {
  readonly frozenWorld: WorldDomainSnapshot;
  readonly plugins: ReadonlyMap<string, InternalPluginEntry>;
  readonly circuitBreaker: CircuitBreakerRegistry;
  readonly realmManager: RealmManager;
  readonly stagedDraftManager: StagedDraftManager;
}

export interface StateContextHelper {
  readonly makeReadContext: (
    namespaces: Readonly<Record<string, unknown>>,
    logicalClock: LogicalClockState,
  ) => PluginReadContext;
  readonly makeExecutionContext: (
    namespaces: Readonly<Record<string, unknown>>,
    logicalClock: LogicalClockState,
    turnUid: string,
    swipeUid: string,
    actionSeq: number,
  ) => PluginExecutionContext;
  readonly resolveEffectiveState: (
    baseEnvelope: SessionStateEnvelope | null,
    baseTurnUid?: string,
    baseSwipeUid?: string,
  ) => EffectiveStateResolution;
  readonly formatSummaries: (
    envelope: SessionStateEnvelope | null,
  ) => Readonly<Record<string, string>>;
  readonly assembleEngineContext: (input: EngineAssembleContextInput) => AssembledContext;
  readonly buildDeclarativePanels: (
    baseEnvelope: SessionStateEnvelope | null,
  ) => readonly DeclarativePanelSpec[];
}

export function createStateContextHelper(deps: StateContextDeps): StateContextHelper {
  const { frozenWorld, plugins, circuitBreaker, realmManager, stagedDraftManager } = deps;

  const makeReadContext = (
    namespaces: Readonly<Record<string, unknown>>,
    logicalClock: LogicalClockState,
  ): PluginReadContext => ({
    world: frozenWorld,
    activeRealm: realmManager.getActiveRealm(),
    logicalClock: deepFreeze({ ...logicalClock }),
    readNamespace(pluginId: string): unknown {
      if (!Object.hasOwn(namespaces, pluginId)) {
        return undefined;
      }
      return namespaces[pluginId];
    },
  });

  const makeExecutionContext = (
    namespaces: Readonly<Record<string, unknown>>,
    logicalClock: LogicalClockState,
    turnUid: string,
    swipeUid: string,
    actionSeq: number,
  ): PluginExecutionContext => ({
    ...makeReadContext(namespaces, logicalClock),
    turnUid,
    swipeUid,
    actionSeq,
    rng: createDeterministicRng(turnUid, swipeUid, actionSeq),
  });

  const resolveEffectiveState = (
    baseEnvelope: SessionStateEnvelope | null,
    baseTurnUid?: string,
    baseSwipeUid?: string,
  ): EffectiveStateResolution => {
    const anchorTurn = baseTurnUid ?? baseEnvelope?.meta.turnUid ?? "";
    const anchorSwipe = baseSwipeUid ?? baseEnvelope?.meta.swipeUid ?? "";
    const compatibleDraft = stagedDraftManager.isCompatibleWith(anchorTurn, anchorSwipe)
      ? stagedDraftManager.getDraft()
      : null;

    const namespaces: Record<string, unknown> = {};
    if (baseEnvelope) {
      for (const key of Object.keys(baseEnvelope.namespaces)) {
        namespaces[key] = deepClonePlain(baseEnvelope.namespaces[key]);
      }
    }
    if (compatibleDraft) {
      for (const key of Object.keys(compatibleDraft.draftNamespaces)) {
        namespaces[key] = deepClonePlain(compatibleDraft.draftNamespaces[key]);
      }
    }

    // Ensure all registered active plugins have initialized state in the working map
    for (const [id, entry] of plugins.entries()) {
      if (!Object.hasOwn(namespaces, id)) {
        const res = entry.resolveBaseState(baseEnvelope);
        if (res.ok) {
          const check = assertJsonSerializable(res.state);
          if (check.ok) {
            namespaces[id] = deepClonePlain(res.state);
          }
        }
      }
    }

    const logicalClock: LogicalClockState = compatibleDraft
      ? { ...compatibleDraft.logicalClock }
      : baseEnvelope?.meta.logicalClock
        ? { ...baseEnvelope.meta.logicalClock }
        : { ...DEFAULT_LOGICAL_CLOCK };

    return { namespaces, logicalClock, compatibleDraft };
  };

  return {
    makeReadContext,
    makeExecutionContext,
    resolveEffectiveState,

    formatSummaries(envelope: SessionStateEnvelope | null): Readonly<Record<string, string>> {
      const out: Record<string, string> = {};
      if (!envelope) {
        return out;
      }
      for (const [pluginId, plugin] of plugins.entries()) {
        if (circuitBreaker.isOpen(pluginId)) {
          continue;
        }
        if (!realmManager.isModuleActive(pluginId)) {
          continue;
        }
        if (!Object.hasOwn(envelope.namespaces, pluginId)) {
          continue;
        }
        try {
          out[pluginId] = plugin.formatSummary(envelope.namespaces[pluginId]);
        } catch {
          // Summary formatting errors are isolated from other plugins.
        }
      }
      return out;
    },

    assembleEngineContext(input: EngineAssembleContextInput): AssembledContext {
      const effective = resolveEffectiveState(
        input.baseEnvelope,
        input.baseEnvelope?.meta.turnUid ?? "",
        input.baseEnvelope?.meta.swipeUid ?? "",
      );
      const activeIds = realmManager.getOrderedActiveModuleIds(circuitBreaker.getOpenSet());
      const readCtx = makeReadContext(effective.namespaces, effective.logicalClock);

      const activeModulePrompts: LayerAModulePrompt[] = [];
      const dynamicCodexEntries: DynamicCodexEntry[] = [];
      const activeSummaries: Record<string, string> = {};

      for (const pluginId of activeIds) {
        const entry = plugins.get(pluginId);
        if (!entry) {
          continue;
        }
        if (entry.gmPrompt && entry.gmPrompt.trim().length > 0) {
          activeModulePrompts.push({
            pluginId,
            order: entry.manifest.order,
            gmPrompt: entry.gmPrompt,
          });
        }
        if (Object.hasOwn(effective.namespaces, pluginId)) {
          const slice = deepFreeze(deepClonePlain(effective.namespaces[pluginId]));
          try {
            const summary = entry.formatSummary(slice);
            if (summary.trim().length > 0) {
              activeSummaries[pluginId] = summary;
            }
          } catch {
            // Isolate summary formatting errors.
          }
          if (entry.buildCodexEntries) {
            try {
              const entries = entry.buildCodexEntries(slice, readCtx);
              if (Array.isArray(entries)) {
                dynamicCodexEntries.push(...entries);
              }
            } catch {
              // Isolate codex builder errors.
            }
          }
        }
      }

      const dicePool: PreRolledDicePool | null = input.includeDicePool
        ? generatePreRolledDicePool({
            turnUid: input.turnUid,
            swipeUid: input.swipeUid,
          })
        : null;

      return assembleContext({
        activeModulePrompts,
        activeRealm: realmManager.getActiveRealm(),
        ...(input.recentMessages ? { recentMessages: input.recentMessages } : {}),
        ...(input.queryText !== undefined ? { queryText: input.queryText } : {}),
        dynamicCodexEntries,
        ...(input.staticWorldbookEntries
          ? { staticWorldbookEntries: input.staticWorldbookEntries }
          : {}),
        activeSummaries,
        pendingFacts: effective.compatibleDraft?.pendingFacts ?? [],
        logicalClock: isNonZeroClock(effective.logicalClock) ? effective.logicalClock : null,
        dicePool,
        ...(input.denoiseRules ? { denoiseRules: input.denoiseRules } : {}),
        ...(input.maxCodexBytes !== undefined ? { maxCodexBytes: input.maxCodexBytes } : {}),
        ...(input.codexScanWindow !== undefined ? { codexScanWindow: input.codexScanWindow } : {}),
        ...(input.promptPacks ? { promptPacks: input.promptPacks } : {}),
        ...(input.promptOverrides ? { promptOverrides: input.promptOverrides } : {}),
        ...(input.includePluginGmPrompts !== undefined
          ? { includePluginGmPrompts: input.includePluginGmPrompts }
          : {}),
        ...(input.includeDynamicCodex !== undefined
          ? { includeDynamicCodex: input.includeDynamicCodex }
          : {}),
      });
    },

    buildDeclarativePanels(
      baseEnvelope: SessionStateEnvelope | null,
    ): readonly DeclarativePanelSpec[] {
      const effective = resolveEffectiveState(
        baseEnvelope,
        baseEnvelope?.meta.turnUid ?? "",
        baseEnvelope?.meta.swipeUid ?? "",
      );
      const activeIds = realmManager.getOrderedActiveModuleIds(circuitBreaker.getOpenSet());
      const readCtx = makeReadContext(effective.namespaces, effective.logicalClock);
      const panels: { readonly spec: DeclarativePanelSpec; readonly order: number }[] = [];

      for (const pluginId of activeIds) {
        const entry = plugins.get(pluginId);
        if (!entry?.buildDeclarativePanel) {
          continue;
        }
        if (!Object.hasOwn(effective.namespaces, pluginId)) {
          continue;
        }
        try {
          const slice = deepFreeze(deepClonePlain(effective.namespaces[pluginId]));
          const panel = entry.buildDeclarativePanel(slice, readCtx);
          if (panel !== null) {
            const check = assertJsonSerializable(panel);
            if (check.ok) {
              const cloned = deepFreeze(deepClonePlain(panel) as DeclarativePanelSpec);
              panels.push({
                spec: cloned,
                order: panel.order ?? entry.manifest.order,
              });
            }
          }
        } catch {
          // Isolate panel builder errors.
        }
      }

      panels.sort((a, b) => {
        if (a.order !== b.order) {
          return a.order - b.order;
        }
        return a.spec.pluginId < b.spec.pluginId ? -1 : a.spec.pluginId > b.spec.pluginId ? 1 : 0;
      });

      return deepFreeze(panels.map((p) => p.spec));
    },
  };
}

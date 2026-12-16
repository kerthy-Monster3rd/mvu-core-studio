import type {
  DomainEvent,
  MvuPluginV2,
  PluginExecutionContext,
  PluginReadContext,
  ResolvedModuleManifest,
  SessionStateEnvelope,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import { errorToMessage } from "./helpers.js";
import type { InternalPluginEntry } from "./types.js";

export function adaptPlugin<TState, TDelta>(
  plugin: MvuPluginV2<TState, TDelta>,
  manifest: ResolvedModuleManifest,
): InternalPluginEntry {
  return {
    id: plugin.id,
    version: plugin.version,
    schemaVersion: plugin.schemaVersion,
    manifest,
    ...(plugin.gmPrompt !== undefined ? { gmPrompt: plugin.gmPrompt } : {}),
    resolveBaseState(
      ancestor: SessionStateEnvelope | null,
      overrideNamespaces?: Readonly<Record<string, unknown>>,
    ) {
      if (overrideNamespaces !== undefined && Object.hasOwn(overrideNamespaces, plugin.id)) {
        return { ok: true, state: overrideNamespaces[plugin.id] };
      }

      const hasNamespace = ancestor !== null && Object.hasOwn(ancestor.namespaces, plugin.id);

      if (!hasNamespace) {
        try {
          return { ok: true, state: plugin.initialState() };
        } catch (err) {
          return { ok: false, phase: "initialState", message: errorToMessage(err) };
        }
      }

      const rawPrev = ancestor.namespaces[plugin.id];
      const storedVersion = ancestor.meta.schemaVersions[plugin.id];
      if (storedVersion !== plugin.schemaVersion) {
        try {
          const fromVersion = typeof storedVersion === "number" ? storedVersion : 0;
          return { ok: true, state: plugin.migrate(rawPrev, fromVersion) };
        } catch (err) {
          return { ok: false, phase: "migrate", message: errorToMessage(err) };
        }
      }

      return { ok: true, state: rawPrev };
    },

    validateDelta(raw: unknown) {
      const res = plugin.extractionSpec.validate(raw);
      if (res.ok) {
        return { ok: true, value: res.value };
      }
      return { ok: false, message: res.reason };
    },

    reduce(prevState: unknown, delta: unknown, world: WorldDomainSnapshot): unknown {
      const typedPrev = prevState as TState;
      const typedDelta = delta as TDelta;
      return plugin.reduce(typedPrev, typedDelta, world);
    },

    ...(plugin.reduceV2
      ? (() => {
          const reduceV2Fn = plugin.reduceV2;
          return {
            reduceV2(prevState: unknown, delta: unknown, ctx: PluginExecutionContext) {
              const typedPrev = prevState as TState;
              const typedDelta = delta as TDelta;
              return reduceV2Fn(typedPrev, typedDelta, ctx);
            },
          };
        })()
      : {}),

    ...(plugin.handleAction
      ? (() => {
          const handleActionFn = plugin.handleAction;
          return {
            handleAction(
              prevState: unknown,
              actionType: string,
              params: Readonly<Record<string, unknown>>,
              ctx: PluginExecutionContext,
            ) {
              const typedPrev = prevState as TState;
              return handleActionFn(typedPrev, actionType, params, ctx);
            },
          };
        })()
      : {}),

    ...(plugin.handleEvent
      ? (() => {
          const handleEventFn = plugin.handleEvent;
          return {
            handleEvent(prevState: unknown, event: DomainEvent, ctx: PluginExecutionContext) {
              const typedPrev = prevState as TState;
              return handleEventFn(typedPrev, event, ctx);
            },
          };
        })()
      : {}),

    ...(plugin.buildCodexEntries
      ? (() => {
          const buildCodexEntriesFn = plugin.buildCodexEntries;
          return {
            buildCodexEntries(state: unknown, ctx: PluginReadContext) {
              const typedState = state as TState;
              return buildCodexEntriesFn(typedState, ctx);
            },
          };
        })()
      : {}),

    ...(plugin.buildDeclarativePanel
      ? (() => {
          const buildDeclarativePanelFn = plugin.buildDeclarativePanel;
          return {
            buildDeclarativePanel(state: unknown, ctx: PluginReadContext) {
              const typedState = state as TState;
              return buildDeclarativePanelFn(typedState, ctx);
            },
          };
        })()
      : {}),

    formatSummary(state: unknown): string {
      const typedState = state as TState;
      return plugin.formatSummary(typedState);
    },

    ...(plugin.postCommit ? { postCommit: plugin.postCommit } : {}),
  };
}

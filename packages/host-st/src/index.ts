import type {
  AbortControllerLike,
  AbortSignalLike,
  BeforeGenerateEvent,
  GenerateMode,
  HostMessageSnapshot
} from "@mvu/protocol";
import {
  EXTENSION_SETTINGS_KEY,
  createLogicalAbortController
} from "@mvu/protocol";
import {
  buildIsolatedWorldDomain,
  importCharacterCardJson,
  importWorldbookJson,
  shouldSkipBeforeGenerate
} from "@mvu/kernel";
import type { WalRecoveryPlan } from "@mvu/kernel";
import { createCoreStatsRefPlugin } from "@mvu/plugin-core-stats-ref";
import {
  createBrowserWalStore,
  createNeutralCardStageRenderer,
  createStageRendererRegistry,
  mountMvuShadowShell
} from "@mvu/ui";
import type {
  BrowserWalStore,
  MountedShadowShell,
  StageRendererRegistry
} from "@mvu/ui";
import type { WorldDomainSnapshot } from "@mvu/protocol";

export interface StEventSource {
  on(event: string, listener: (...args: unknown[]) => void): void;
  removeListener?(event: string, listener: (...args: unknown[]) => void): void;
  off?(event: string, listener: (...args: unknown[]) => void): void;
}

export interface StContext {
  readonly eventSource?: StEventSource;
  readonly eventTypes?: Readonly<Record<string, string>>;
  readonly event_types?: Readonly<Record<string, string>>;
  readonly setExtensionPrompt?: (
    key: string,
    value: string,
    position?: number,
    depth?: number,
    scan?: boolean,
    role?: number
  ) => void;
  readonly saveChat?: () => Promise<void>;
  readonly saveChatConditional?: () => Promise<void>;
  readonly saveSettingsDebounced?: () => void;
  readonly generateQuietPrompt?: (options: Record<string, unknown>) => Promise<string>;
  readonly ConnectionManagerRequestService?: {
    sendRequest: (
      profileId: string,
      prompt: unknown,
      maxTokens: number,
      custom?: Record<string, unknown>,
      overridePayload?: Record<string, unknown>
    ) => Promise<unknown>;
  };
  readonly extensionPrompts?: Record<string, unknown>;
  readonly extensionSettings?: Record<string, unknown>;
}

export interface SillyTavernGlobal {
  getContext?: () => StContext;
}

declare global {
  interface Window {
    SillyTavern?: SillyTavernGlobal;
  }
}

export interface GenerationProbeRecord {
  readonly timestampMs: number;
  readonly rawType: string;
  readonly dryRun: boolean;
  readonly quietReentrancyDepth: number;
  readonly skippedByGuard: boolean;
  readonly argTypes: readonly string[];
}

export interface HostStRuntime {
  readonly promptKey: string;
  readonly walStore: BrowserWalStore;
  readonly stageRendererRegistry: StageRendererRegistry;
  readonly getWorldDomain: () => WorldDomainSnapshot;
  readonly loadWorldDomain: (rawCard?: unknown, rawWorldbook?: unknown) => WorldDomainSnapshot;
  readonly getRecordedGenerations: () => readonly GenerationProbeRecord[];
  readonly setPromptContext: (value: string) => void;
  readonly runWithQuietReentrancyGuard: <T>(task: () => Promise<T>) => Promise<T>;
  readonly recoverChatWal: (
    chatId: string,
    hostMessages: readonly HostMessageSnapshot[]
  ) => Promise<WalRecoveryPlan>;
  readonly dispose: () => void;
}

export function createNativeAbortControllerAdapter(): AbortControllerLike {
  if (typeof globalThis.AbortController !== "function") {
    return createLogicalAbortController();
  }
  const native = new globalThis.AbortController();
  const listenerMap = new Map<() => void, EventListener>();

  const signal: AbortSignalLike = {
    get aborted(): boolean {
      return native.signal.aborted;
    },
    get reason(): unknown {
      return native.signal.reason;
    },
    addEventListener(_type: "abort", listener: () => void): void {
      const wrapped: EventListener = () => listener();
      listenerMap.set(listener, wrapped);
      native.signal.addEventListener("abort", wrapped, { once: true });
    },
    removeEventListener(_type: "abort", listener: () => void): void {
      const wrapped = listenerMap.get(listener);
      if (wrapped) {
        native.signal.removeEventListener("abort", wrapped);
        listenerMap.delete(listener);
      }
    }
  };

  return {
    signal,
    abort(reason?: unknown): void {
      native.abort(reason);
    }
  };
}

function normalizeGenerateMode(rawType: string): GenerateMode {
  if (
    rawType === "swipe" ||
    rawType === "regenerate" ||
    rawType === "continue" ||
    rawType === "impersonate"
  ) {
    return rawType;
  }
  return "normal";
}

function resolveEventTypes(ctx: StContext): Readonly<Record<string, string>> {
  return ctx.eventTypes ?? ctx.event_types ?? {};
}

export function createHostStRuntime(ctx: StContext, mountTarget?: HTMLElement): HostStRuntime {
  const promptKey = EXTENSION_SETTINGS_KEY;
  const recordedGenerations: GenerationProbeRecord[] = [];
  let quietReentrancyDepth = 0;
  let disposed = false;

  const walStore = createBrowserWalStore();
  const stageRendererRegistry = createStageRendererRegistry(createNeutralCardStageRenderer());
  let activeWorld: WorldDomainSnapshot = buildIsolatedWorldDomain({});
  const plugin = createCoreStatsRefPlugin();
  const initialSummary = plugin.formatSummary(plugin.initialState());

  const shell: MountedShadowShell | null = mountTarget
    ? mountMvuShadowShell(mountTarget, {
        hostLabel: "SillyTavern · MVU Core Studio (V1)",
        initialExpanded: false,
        stageSummary: initialSummary,
        pluginSummaries: { [plugin.id]: initialSummary },
        syncStatus: "idle",
        walNotice: `WAL 就绪 (${walStore.getBackend()})`
      })
    : null;

  const setPromptContext = (value: string): void => {
    if (typeof ctx.setExtensionPrompt === "function") {
      ctx.setExtensionPrompt(promptKey, value, 1, 0);
    }
  };

  const onGenerationStarted = (...args: unknown[]): void => {
    const rawType = typeof args[0] === "string" ? args[0] : "normal";
    const dryRun = Boolean(args[2]);
    const event: BeforeGenerateEvent = {
      mode: normalizeGenerateMode(rawType),
      dryRun,
      rawType,
      quietReentrancyDepth
    };
    const skippedByGuard = shouldSkipBeforeGenerate(event);
    recordedGenerations.push({
      timestampMs: Date.now(),
      rawType,
      dryRun,
      quietReentrancyDepth,
      skippedByGuard,
      argTypes: args.map(a => (a === null ? "null" : typeof a))
    });
    if (skippedByGuard) {
      return;
    }
    shell?.update({ syncStatus: "streaming" });
  };

  const onChatChanged = (): void => {
    setPromptContext("");
    activeWorld = buildIsolatedWorldDomain({});
    stageRendererRegistry.resetActive();
    shell?.update({
      syncStatus: "idle",
      stageSummary: initialSummary,
      stageCues: [],
      walNotice: `切聊已清空注入 (${walStore.getBackend()})`
    });
  };

  const eventTypes = resolveEventTypes(ctx);
  const genStartedEvent = eventTypes.GENERATION_STARTED ?? "generation_started";
  const chatChangedEvent = eventTypes.CHAT_CHANGED ?? "chat_id_changed";

  if (ctx.eventSource) {
    ctx.eventSource.on(genStartedEvent, onGenerationStarted);
    ctx.eventSource.on(chatChangedEvent, onChatChanged);
  }

  const runWithQuietReentrancyGuard = async <T,>(task: () => Promise<T>): Promise<T> => {
    quietReentrancyDepth++;
    try {
      return await task();
    } finally {
      quietReentrancyDepth--;
    }
  };

  const loadWorldDomain = (rawCard?: unknown, rawWorldbook?: unknown): WorldDomainSnapshot => {
    const cardRes = rawCard !== undefined ? importCharacterCardJson(rawCard) : null;
    const wbRes = rawWorldbook !== undefined ? importWorldbookJson(rawWorldbook) : null;
    activeWorld = buildIsolatedWorldDomain({
      ...(cardRes && cardRes.ok ? { card: cardRes.data } : {}),
      ...(wbRes && wbRes.ok ? { worldbook: wbRes.data } : {})
    });
    stageRendererRegistry.dispatchFrame({
      world: activeWorld,
      summary: initialSummary,
      cues: []
    });
    return activeWorld;
  };

  const recoverChatWal = async (
    chatId: string,
    hostMessages: readonly HostMessageSnapshot[]
  ): Promise<WalRecoveryPlan> => {
    const plan = await walStore.recoverForChat(chatId, hostMessages);
    if (plan.recoveries.length > 0) {
      shell?.update({
        walNotice: `WAL 已补写恢复 ${plan.recoveries.length} 条状态`
      });
    }
    return plan;
  };

  const dispose = (): void => {
    if (disposed) return;
    disposed = true;
    setPromptContext("");
    if (ctx.eventSource) {
      if (typeof ctx.eventSource.removeListener === "function") {
        ctx.eventSource.removeListener(genStartedEvent, onGenerationStarted);
        ctx.eventSource.removeListener(chatChangedEvent, onChatChanged);
      } else if (typeof ctx.eventSource.off === "function") {
        ctx.eventSource.off(genStartedEvent, onGenerationStarted);
        ctx.eventSource.off(chatChangedEvent, onChatChanged);
      }
    }
    stageRendererRegistry.disposeAll();
    walStore.dispose();
    shell?.dispose();
  };

  return {
    promptKey,
    walStore,
    stageRendererRegistry,
    getWorldDomain: () => activeWorld,
    loadWorldDomain,
    getRecordedGenerations: () => [...recordedGenerations],
    setPromptContext,
    runWithQuietReentrancyGuard,
    recoverChatWal,
    dispose
  };
}

let activeRuntime: HostStRuntime | null = null;

export function bootHostSt(): HostStRuntime | null {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }
  const st = window.SillyTavern;
  if (!st || typeof st.getContext !== "function") {
    return null;
  }
  if (activeRuntime) {
    activeRuntime.dispose();
  }
  const ctx = st.getContext();
  activeRuntime = createHostStRuntime(ctx, document.body);
  return activeRuntime;
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  const start = () => {
    bootHostSt();
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
}

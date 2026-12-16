import type {
  AssembledContext,
  DispatchActionResult,
  ModuleToggleResult,
  WalRecoveryPlan,
} from "@mvu/kernel";
import type {
  CustomViewRenderer,
  DeclarativePanelSpec,
  FloorRecord,
  FloorStatus,
  GenerateMode,
  HostMessageSnapshot,
  MvuPluginV2,
  MvuRulepackPreset,
  PluginCircuitState,
  RealmStateSlot,
  SchedulerLike,
  SessionStateEnvelope,
  StageCue,
  StagedDraftState,
  StageRenderer,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import type {
  SubApiDiagnosticEntry,
  SubApiOrchestratorResult,
  SubApiPluginTarget,
} from "@mvu/subapi";
import type {
  BrowserWalStore,
  CustomViewRegistry,
  MountedShadowShell,
  ShellMessage,
  StageRendererRegistry,
  UiModuleToggleItem,
} from "@mvu/ui";
import type { MvuHostStSettings } from "../stBridge.js";

export interface GenerationProbeRecord {
  readonly timestampMs: number;
  readonly rawType: string;
  readonly dryRun: boolean;
  readonly quietReentrancyDepth: number;
  readonly skippedByGuard: boolean;
  readonly argTypes: readonly string[];
}

export interface HostStSyncOutcome {
  readonly turnUid: string;
  readonly swipeUid: string;
  readonly status: FloorStatus;
  readonly summary: string;
  readonly cues: readonly StageCue[];
  readonly budgetWarning: boolean;
  readonly subApiResult: SubApiOrchestratorResult;
}

export interface HostStRuntimeOptions {
  readonly mountTarget?: HTMLElement;
  readonly scheduler?: SchedulerLike;
  readonly debounceMs?: number;
  readonly timeoutMs?: number;
  readonly maxRetries?: number;
  readonly registerDefaultPlugin?: boolean;
  /** When true, mounts the active rulepack preset's full plugin pack & custom views. */
  readonly registerV2DefaultPack?: boolean;
  /** Optional rulepack preset (defaults to Masic v8.1.0 preset). */
  readonly rulepackPreset?: MvuRulepackPreset;
}

export interface LazyStagePackPayload {
  readonly stageRenderer: StageRenderer;
  readonly stageView?: CustomViewRenderer;
}

export interface RulepackPresetSummary {
  readonly id: string;
  readonly name: string;
  readonly description?: string;
  readonly active: boolean;
}

export interface HostStRuntime {
  readonly promptKey: string;
  readonly walStore: BrowserWalStore;
  readonly stageRendererRegistry: StageRendererRegistry;
  readonly customViewRegistry: CustomViewRegistry;
  readonly registerPlugin: <TState, TDelta>(plugin: MvuPluginV2<TState, TDelta>) => void;
  readonly unregisterPlugin: (pluginId: string) => boolean;
  readonly getRegisteredPluginIds: () => readonly string[];
  readonly registerCustomView: (renderer: CustomViewRenderer) => void;
  readonly registerStageRenderer: (renderer: StageRenderer) => void;
  readonly setActiveStageRenderer: (id: string) => boolean;
  readonly mountLazyStagePack: (loader: () => Promise<LazyStagePackPayload>) => Promise<string>;
  readonly mountLazyCustomView: (loader: () => Promise<CustomViewRenderer>) => Promise<string>;
  readonly mountLazyRulepackPreset: (loader: () => Promise<MvuRulepackPreset>) => Promise<string>;
  readonly registerRulepackPreset: (preset: MvuRulepackPreset) => void;
  readonly switchRulepackPreset: (presetId: string) => boolean;
  readonly listRulepackPresets: () => readonly RulepackPresetSummary[];
  readonly loadHd2dStage: () => Promise<string>;
  readonly loadStudioPaint: () => Promise<string>;
  readonly setModuleEnabled: (pluginId: string, enabled: boolean) => ModuleToggleResult;
  readonly getModuleToggleItems: () => readonly UiModuleToggleItem[];
  readonly enterRealm: (realm: RealmStateSlot) => RealmStateSlot;
  readonly createDynamicRealm: (name: string, rulesPrompt?: string) => RealmStateSlot;
  readonly exitRealm: () => void;
  readonly listRealms: () => readonly RealmStateSlot[];
  readonly getActiveRealm: () => RealmStateSlot | null;
  readonly dispatchAction: (
    pluginId: string,
    actionType: string,
    params?: Readonly<Record<string, unknown>>,
  ) => DispatchActionResult;
  readonly getStagedDraft: () => StagedDraftState | null;
  readonly discardStagedDraft: () => boolean;
  readonly buildDeclarativePanels: () => readonly DeclarativePanelSpec[];
  readonly assemblePromptContext: (
    mode?: GenerateMode,
    queryText?: string,
  ) => AssembledContext | null;
  readonly getFloors: () => readonly FloorRecord[];
  readonly getActiveSummary: () => string;
  readonly getCircuitStates: () => readonly PluginCircuitState[];
  readonly getDiagnostics: () => readonly SubApiDiagnosticEntry[];
  readonly clearDiagnostics: () => void;
  readonly getSettings: () => MvuHostStSettings;
  readonly updateSettings: (patch: Partial<MvuHostStSettings>) => MvuHostStSettings;
  readonly getWorldDomain: () => WorldDomainSnapshot;
  readonly loadWorldDomain: (rawCard?: unknown, rawWorldbook?: unknown) => WorldDomainSnapshot;
  readonly getRecordedGenerations: () => readonly GenerationProbeRecord[];
  readonly setPromptContext: (value: string) => void;
  readonly runWithQuietReentrancyGuard: <T>(task: () => Promise<T>) => Promise<T>;
  readonly syncAssistantFloor: (
    messageIndex: number,
    options?: { readonly debounced?: boolean; readonly overrideHint?: string },
  ) => Promise<HostStSyncOutcome | null>;
  readonly recompileCurrentFloor: (overrideHint?: string) => Promise<HostStSyncOutcome | null>;
  readonly retryFailedFloor: (turnUid: string) => Promise<HostStSyncOutcome | null>;
  readonly recoverChatWal: (
    chatId: string,
    hostMessages: readonly HostMessageSnapshot[],
  ) => Promise<WalRecoveryPlan>;
  readonly dispose: () => void;
}

export interface HostStMutableState {
  activeWorld: WorldDomainSnapshot;
  floors: FloorRecord[];
  floorToMsgIdx: Map<string, number>;
  shellMessages: ShellMessage[];
  lastCues: readonly StageCue[];
  lastBudgetWarning: boolean;
  syncStatus: FloorStatus;
  walNotice: string | null;
  worldbookStatus: string | null;
  quietReentrancyDepth: number;
  disposed: boolean;
  readonly recordedGenerations: GenerationProbeRecord[];
  readonly pluginTargets: Map<string, SubApiPluginTarget>;
  shell: MountedShadowShell | null;
}

export interface LatestCommittedContext {
  readonly envelope: SessionStateEnvelope | null;
  readonly baseTurnUid: string;
  readonly baseSwipeUid: string;
}

export function defaultBrowserScheduler(): SchedulerLike {
  return {
    now: () => Date.now(),
    setTimeout: (cb, ms) => globalThis.setTimeout(cb, ms),
    clearTimeout: (handle) => {
      if (typeof handle === "number") {
        globalThis.clearTimeout(handle);
      }
    },
  };
}

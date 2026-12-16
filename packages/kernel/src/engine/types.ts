import type {
  ActionFact,
  ClockTickPayload,
  ConcurrencyToken,
  DeclarativePanelSpec,
  DomainEvent,
  DomainEventInput,
  DynamicCodexEntry,
  ImportedWorldbookEntry,
  LogicalClockState,
  MvuPluginV2,
  MvuPromptOverrideMap,
  MvuPromptPack,
  PluginCircuitState,
  PluginExecutionContext,
  PluginMutationOutput,
  PluginReadContext,
  RealmStateSlot,
  ResolvedModuleManifest,
  SessionStateEnvelope,
  SnapshotEncodeResult,
  SnapshotStorageCodec,
  StageCue,
  StagedDraftState,
  TokenInvalidationReason,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import type { AssembledContext } from "../contextAssembler.js";
import type { DenoisableMessage, HistoryDenoiseRule } from "../denoiser.js";
import type { ModuleToggleResult, RealmManager } from "../realm.js";
import type { StagedDraftManager } from "../stagedDraft.js";
import type { ConcurrencyTokenManager } from "../token.js";

export type PluginErrorPhase =
  | "initialState"
  | "migrate"
  | "validate"
  | "reduce"
  | "handleAction"
  | "handleEvent"
  | "serialize"
  | "postCommit"
  | "formatSummary"
  | "buildCodexEntries"
  | "buildDeclarativePanel";

export interface PluginExecutionError {
  readonly pluginId: string;
  readonly phase: PluginErrorPhase;
  readonly message: string;
}

export interface CommitTurnInput {
  readonly turnUid: string;
  readonly swipeUid: string;
  readonly content: string;
  readonly updatedAtMs: number;
  readonly ancestorState: SessionStateEnvelope | null;
  readonly rawDeltas?: Readonly<Record<string, unknown>>;
  readonly token?: ConcurrencyToken;
  /** Optional clock tick applied atomically during turn commit. */
  readonly clockTick?: ClockTickPayload;
}

export type CommitFailureReason =
  | "TOKEN_INVALIDATED"
  | "DELTA_VALIDATION_FAILED"
  | "TRANSACTION_REJECTED"
  | "MAX_EVENT_HOPS_EXCEEDED"
  | "CODEC_REJECTED";

export interface CommitTurnResult {
  readonly status: "committed" | "sync_failed";
  readonly failureReason?: CommitFailureReason;
  readonly tokenInvalidationReason?: TokenInvalidationReason;
  readonly envelope: SessionStateEnvelope | null;
  readonly encodeResult: SnapshotEncodeResult | null;
  readonly budgetWarning: boolean;
  readonly stageCues: readonly StageCue[];
  readonly pluginErrors: readonly PluginExecutionError[];
  readonly skippedCircuitOpenPlugins: readonly string[];
  readonly circuitStates: Readonly<Record<string, PluginCircuitState>>;
}

export type DispatchFailureCode =
  | "PLUGIN_NOT_FOUND"
  | "PLUGIN_INACTIVE"
  | "PLUGIN_CIRCUIT_OPEN"
  | "ACTION_NOT_SUPPORTED"
  | "TRANSACTION_REJECTED"
  | "MAX_EVENT_HOPS_EXCEEDED"
  | "NON_SERIALIZABLE_STATE"
  | "PLUGIN_EXCEPTION";

export interface DispatchActionInput {
  readonly pluginId: string;
  readonly actionType: string;
  readonly params?: Readonly<Record<string, unknown>>;
  readonly baseEnvelope: SessionStateEnvelope | null;
  readonly baseTurnUid: string;
  readonly baseSwipeUid: string;
  readonly nowMs: number;
  /** When true (default), persists successful draft into StagedDraftManager. */
  readonly persistToStagedDraft?: boolean;
}

export interface DispatchActionResult {
  readonly ok: boolean;
  readonly failureCode?: DispatchFailureCode;
  readonly reason?: string;
  readonly draftNamespaces: Readonly<Record<string, unknown>>;
  readonly logicalClock: LogicalClockState;
  readonly emittedEvents: readonly DomainEvent[];
  readonly emittedFacts: readonly ActionFact[];
  readonly stageCues: readonly StageCue[];
  readonly stagedDraft: StagedDraftState | null;
}

export interface TickClockInput {
  readonly payload: ClockTickPayload;
  readonly baseEnvelope: SessionStateEnvelope | null;
  readonly baseTurnUid: string;
  readonly baseSwipeUid: string;
  readonly nowMs: number;
  readonly persistToStagedDraft?: boolean;
}

export interface EngineAssembleContextInput {
  readonly baseEnvelope: SessionStateEnvelope | null;
  readonly turnUid: string;
  readonly swipeUid: string;
  readonly recentMessages?: readonly DenoisableMessage[];
  readonly queryText?: string;
  readonly staticWorldbookEntries?: readonly ImportedWorldbookEntry[];
  readonly denoiseRules?: readonly HistoryDenoiseRule[];
  readonly maxCodexBytes?: number;
  readonly codexScanWindow?: number;
  readonly includeDicePool?: boolean;
  readonly promptPacks?: readonly MvuPromptPack[];
  readonly promptOverrides?: MvuPromptOverrideMap;
  readonly includePluginGmPrompts?: boolean;
  readonly includeDynamicCodex?: boolean;
}

export interface KernelEngineOptions {
  readonly world: WorldDomainSnapshot;
  readonly codec?: SnapshotStorageCodec;
  readonly circuitBreakerThreshold?: number;
  readonly tokenManager?: ConcurrencyTokenManager;
  readonly realmManager?: RealmManager;
  readonly stagedDraftManager?: StagedDraftManager;
}

export interface KernelEngine {
  readonly getWorldDomain: () => WorldDomainSnapshot;
  readonly getTokenManager: () => ConcurrencyTokenManager;
  readonly getCodec: () => SnapshotStorageCodec;
  readonly getRealmManager: () => RealmManager;
  readonly getStagedDraftManager: () => StagedDraftManager;
  readonly registerPlugin: <TState, TDelta>(plugin: MvuPluginV2<TState, TDelta>) => void;
  readonly unregisterPlugin: (pluginId: string) => boolean;
  readonly listPluginIds: () => readonly string[];
  readonly getPluginManifest: (pluginId: string) => ResolvedModuleManifest | null;
  readonly setModuleEnabled: (pluginId: string, enabled: boolean) => ModuleToggleResult;
  readonly enterRealm: (realm: RealmStateSlot) => RealmStateSlot;
  readonly exitRealm: () => void;
  readonly getActiveRealm: () => RealmStateSlot | null;
  readonly getActivePluginIds: () => readonly string[];
  readonly getSubApiExtractablePluginIds: () => readonly string[];
  readonly getCircuitStates: () => Readonly<Record<string, PluginCircuitState>>;
  readonly resetPluginCircuit: (pluginId: string) => boolean;
  readonly formatSummaries: (
    envelope: SessionStateEnvelope | null,
  ) => Readonly<Record<string, string>>;
  readonly dispatchAction: (input: DispatchActionInput) => DispatchActionResult;
  readonly tickClock: (input: TickClockInput) => DispatchActionResult;
  readonly assembleContext: (input: EngineAssembleContextInput) => AssembledContext;
  readonly buildDeclarativePanels: (
    baseEnvelope: SessionStateEnvelope | null,
  ) => readonly DeclarativePanelSpec[];
  readonly commitTurn: (input: CommitTurnInput) => CommitTurnResult;
  readonly dispose: () => void;
}

export interface InternalPluginEntry {
  readonly id: string;
  readonly version: string;
  readonly schemaVersion: number;
  readonly manifest: ResolvedModuleManifest;
  readonly gmPrompt?: string;
  readonly resolveBaseState: (
    ancestor: SessionStateEnvelope | null,
    overrideNamespaces?: Readonly<Record<string, unknown>>,
  ) =>
    | { readonly ok: true; readonly state: unknown }
    | { readonly ok: false; readonly phase: "initialState" | "migrate"; readonly message: string };
  readonly validateDelta: (
    raw: unknown,
  ) =>
    | { readonly ok: true; readonly value: unknown }
    | { readonly ok: false; readonly message: string };
  readonly reduce: (prevState: unknown, delta: unknown, world: WorldDomainSnapshot) => unknown;
  readonly reduceV2?: (
    prevState: unknown,
    delta: unknown,
    ctx: PluginExecutionContext,
  ) => unknown | PluginMutationOutput<unknown>;
  readonly handleAction?: (
    prevState: unknown,
    actionType: string,
    params: Readonly<Record<string, unknown>>,
    ctx: PluginExecutionContext,
  ) => PluginMutationOutput<unknown>;
  readonly handleEvent?: (
    prevState: unknown,
    event: DomainEvent,
    ctx: PluginExecutionContext,
  ) => PluginMutationOutput<unknown>;
  readonly buildCodexEntries?: (
    state: unknown,
    ctx: PluginReadContext,
  ) => readonly DynamicCodexEntry[];
  readonly buildDeclarativePanel?: (
    state: unknown,
    ctx: PluginReadContext,
  ) => DeclarativePanelSpec | null;
  readonly formatSummary: (state: unknown) => string;
  readonly postCommit?: (
    committedState: Readonly<Record<string, unknown>>,
    world: WorldDomainSnapshot,
  ) => readonly StageCue[];
}

export interface QueuedDomainEvent {
  readonly sourcePluginId: string;
  readonly hop: number;
  readonly input: DomainEventInput;
}

export interface EventCascadeOutcome {
  readonly ok: boolean;
  readonly failureCode?: DispatchFailureCode;
  readonly reason?: string;
  readonly logicalClock: LogicalClockState;
  readonly emittedEvents: readonly DomainEvent[];
  readonly emittedFacts: readonly ActionFact[];
  readonly stageCues: readonly StageCue[];
}

export interface EffectiveStateResolution {
  readonly namespaces: Record<string, unknown>;
  readonly logicalClock: LogicalClockState;
  readonly compatibleDraft: StagedDraftState | null;
}

export interface AbortSignalLike {
  readonly aborted: boolean;
  readonly reason?: unknown;
  addEventListener(type: "abort", listener: () => void): void;
  removeEventListener(type: "abort", listener: () => void): void;
}

export interface AbortControllerLike {
  readonly signal: AbortSignalLike;
  abort(reason?: unknown): void;
}

export interface SchedulerLike {
  now(): number;
  setTimeout(callback: () => void, delayMs: number): unknown;
  clearTimeout(handle: unknown): void;
}

export function createLogicalAbortController(): AbortControllerLike {
  let aborted = false;
  let reason: unknown;
  const listeners = new Set<() => void>();

  const signal: AbortSignalLike = {
    get aborted(): boolean {
      return aborted;
    },
    get reason(): unknown {
      return reason;
    },
    addEventListener(_type: "abort", listener: () => void): void {
      if (aborted) {
        listener();
        return;
      }
      listeners.add(listener);
    },
    removeEventListener(_type: "abort", listener: () => void): void {
      listeners.delete(listener);
    },
  };

  return {
    signal,
    abort(nextReason?: unknown): void {
      if (aborted) return;
      aborted = true;
      reason = nextReason;
      const snapshot = [...listeners];
      listeners.clear();
      for (const listener of snapshot) {
        listener();
      }
    },
  };
}

/**
 * Pure TypeScript UTF-8 byte length calculation (zero DOM / TextEncoder dependency).
 * Handles ASCII, BMP, UTF-16 surrogate pairs, and unpaired surrogates (U+FFFD = 3 bytes).
 */
export function utf8ByteLength(input: string): number {
  let bytes = 0;
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    if (code <= 0x7f) {
      bytes += 1;
    } else if (code <= 0x7ff) {
      bytes += 2;
    } else if (code >= 0xd800 && code <= 0xdbff) {
      const next = i + 1 < input.length ? input.charCodeAt(i + 1) : 0;
      if (next >= 0xdc00 && next <= 0xdfff) {
        bytes += 4;
        i++;
      } else {
        bytes += 3;
      }
    } else if (code >= 0xdc00 && code <= 0xdfff) {
      bytes += 3;
    } else {
      bytes += 3;
    }
  }
  return bytes;
}

export const SNAPSHOT_WARN_BYTES = 8 * 1024;
export const SNAPSHOT_MAX_BYTES = 16 * 1024;
export const EXTENSION_SETTINGS_KEY = "mvu_core_studio" as const;

export const DEFAULT_PLUGIN_CIRCUIT_BREAKER_THRESHOLD = 3;
export const DEFAULT_SWIPE_DEBOUNCE_MS = 600;
export const DEFAULT_WAL_MAX_ENTRIES_PER_CHAT = 3;
export const DEFAULT_WAL_LOCALSTORAGE_LRU_CAP = 6;

export type GenerateMode = "normal" | "swipe" | "regenerate" | "continue" | "impersonate";

export type FloorRole = "user" | "assistant" | "system";

export type FloorStatus =
  "idle" | "streaming" | "syncing_state" | "committed" | "sync_failed" | "stale";

export interface LogicalClockState {
  readonly turn: number;
  readonly elapsedHours: number;
  readonly elapsedMinutes: number;
}

export interface TurnMeta {
  readonly turnUid: string;
  readonly swipeUid: string;
  readonly contentFingerprint: string;
  readonly status: FloorStatus;
  readonly updatedAtMs: number;
  readonly schemaVersions: Readonly<Record<string, number>>;
  readonly activeRealmId?: string;
  readonly enabledModuleIds?: readonly string[];
  readonly logicalClock?: LogicalClockState;
}

export interface SessionStateEnvelope {
  readonly meta: TurnMeta;
  readonly namespaces: Readonly<Record<string, unknown>>;
}

export interface SwipeSlotRecord {
  readonly swipeUid: string;
  readonly mirroredTurnUid: string;
  readonly sendDate: string;
  readonly content: string;
  readonly contentFingerprint: string;
  readonly status: FloorStatus;
  readonly state: SessionStateEnvelope | null;
}

export interface FloorRecord {
  readonly turnUid: string;
  readonly role: FloorRole;
  readonly status: FloorStatus;
  readonly content: string;
  readonly state: SessionStateEnvelope | null;
  readonly activeSwipeUid?: string;
  readonly sendDate?: string;
  readonly swipes?: readonly SwipeSlotRecord[];
}

export interface WorldDomainSnapshot {
  readonly worldId: string;
  readonly characterId: string;
  readonly loreEntries: readonly string[];
  readonly metadata?: Readonly<Record<string, unknown>>;
}

export interface StageCue {
  readonly type: string;
  readonly actors: readonly string[];
  readonly deltas: Readonly<Record<string, number | string | boolean>>;
  readonly tone: "neutral" | "positive" | "warning" | "critical";
  readonly tags?: readonly string[];
  readonly payload?: Readonly<Record<string, unknown>>;
}

export const STAGE_RENDERER_SOCKET_VERSION = 1 as const;

export interface StageRendererCapabilities {
  readonly supportsCues: boolean;
  readonly supportsThemes?: boolean;
  readonly supportsAnimatedTransitions?: boolean;
}

export interface StageRendererFrame {
  readonly world: WorldDomainSnapshot;
  readonly summary: string;
  readonly cues: readonly StageCue[];
  readonly budgetWarning?: boolean;
  readonly walNotice?: string | null;
}

/**
 * Frozen V1 StageRenderer socket specification (DOM-agnostic L0 contract).
 * Future custom renderers (e.g. pixel theater / canvas stage) implement this
 * socket without coupling to @mvu/kernel.
 */
export interface StageRenderer {
  readonly id: string;
  readonly name: string;
  readonly socketVersion?: typeof STAGE_RENDERER_SOCKET_VERSION;
  readonly capabilities?: StageRendererCapabilities;
  readonly onFrame?: (frame: StageRendererFrame) => void;
  readonly onCues?: (cues: readonly StageCue[], world: WorldDomainSnapshot) => void;
  readonly reset?: () => void;
  readonly dispose?: () => void;
}

export interface ImportedWorldbookEntry {
  readonly uid: string;
  readonly keys: readonly string[];
  readonly comment: string;
  readonly content: string;
  readonly enabled: boolean;
  readonly constant: boolean;
  readonly order: number;
}

export interface ImportedWorldbookData {
  readonly worldId: string;
  readonly name: string;
  readonly entries: readonly ImportedWorldbookEntry[];
}

export interface ImportedCharacterCardData {
  readonly spec: "chara_card_v2" | "chara_card_v3" | "legacy_v1";
  readonly characterId: string;
  readonly name: string;
  readonly description: string;
  readonly personality: string;
  readonly scenario: string;
  readonly firstMessage: string;
  readonly tags: readonly string[];
  readonly embeddedLoreEntries: readonly ImportedWorldbookEntry[];
}

export type WorldImportResult<T> =
  | { readonly ok: true; readonly data: T; readonly warnings: readonly string[] }
  | { readonly ok: false; readonly reason: string };

export interface ExtractionSpec<TDelta = unknown> {
  readonly promptHint: string;
  readonly collectionCaps: Readonly<Record<string, number>>;
  readonly validate: (
    raw: unknown,
  ) =>
    | { readonly ok: true; readonly value: TDelta }
    | { readonly ok: false; readonly reason: string };
}

export interface MvuPlugin<TState = unknown, TDelta = unknown> {
  readonly id: string;
  readonly version: string;
  readonly schemaVersion: number;
  readonly initialState: () => TState;
  readonly migrate: (oldState: unknown, fromVersion: number) => TState;
  readonly extractionSpec: ExtractionSpec<TDelta>;
  readonly reduce: (prevState: TState, delta: TDelta, world: WorldDomainSnapshot) => TState;
  readonly formatSummary: (state: TState) => string;
  readonly postCommit?: (
    committedState: Readonly<Record<string, unknown>>,
    world: WorldDomainSnapshot,
  ) => readonly StageCue[];
}

export type PluginHealthStatus = "healthy" | "degraded" | "circuit_open";

export interface PluginCircuitState {
  readonly pluginId: string;
  readonly consecutiveFailures: number;
  readonly threshold: number;
  readonly status: PluginHealthStatus;
  readonly lastError?: string;
  readonly trippedAtMs?: number;
}

export type SnapshotEncodeFailureReason =
  "NON_SERIALIZABLE" | "EXCEEDED_HARD_LIMIT" | "INVALID_ENVELOPE";

export interface SnapshotEncodeResult {
  readonly ok: boolean;
  readonly payload: string;
  readonly byteLength: number;
  readonly warning: boolean;
  readonly exceededHardLimit: boolean;
  readonly reason?: SnapshotEncodeFailureReason;
  readonly detail?: string;
}

export interface SnapshotStorageCodec {
  readonly id: string;
  encode(envelope: SessionStateEnvelope): SnapshotEncodeResult;
  decode(raw: unknown): SessionStateEnvelope | null;
}

export type TokenInvalidationReason =
  "CHAT_EPOCH_MISMATCH" | "GENERATION_SUPERSEDED" | "SIGNAL_ABORTED";

export interface ConcurrencyToken {
  readonly chatEpoch: number;
  readonly generationToken: number;
  readonly floorTurnUid: string;
  readonly swipeUid: string;
  readonly signal: AbortSignalLike;
}

export type TokenValidationResult =
  { readonly valid: true } | { readonly valid: false; readonly reason: TokenInvalidationReason };

export interface WalEntry {
  readonly chatId: string;
  readonly sendDate: string;
  readonly normalizedContentFingerprint: string;
  readonly envelope: SessionStateEnvelope;
  readonly savedAtMs: number;
}

export interface HostMessageSwipeSnapshot {
  readonly content: string;
  readonly sendDate?: string;
  readonly existingEnvelope: SessionStateEnvelope | null;
}

export interface HostMessageSnapshot {
  readonly messageIndex: number;
  readonly role: FloorRole;
  readonly sendDate: string;
  readonly content: string;
  readonly activeSwipeIndex: number;
  readonly swipes?: readonly HostMessageSwipeSnapshot[];
  readonly existingEnvelope: SessionStateEnvelope | null;
}

export type WalDiscardReason =
  | "CHAT_ID_MISMATCH"
  | "INVALID_ENVELOPE"
  | "NO_MATCHING_ASSISTANT_FLOOR"
  | "EXISTING_STATE_NEWER_OR_EQUAL";

export type WalRecoveryDecision =
  | {
      readonly action: "recover";
      readonly messageIndex: number;
      readonly matchedSwipeIndex: number;
      readonly matchedVia: "active" | "swipe_scan";
      readonly entry: WalEntry;
    }
  | {
      readonly action: "discard";
      readonly reason: WalDiscardReason;
      readonly entry: WalEntry;
    };

export interface SubApiRequest {
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly signal: AbortSignalLike;
}

export interface SubApiResponse {
  readonly rawText: string;
  readonly channel: "connection_manager" | "quiet_fallback" | "mock";
  readonly abortedPhysically?: boolean;
}

export interface BeforeGenerateEvent {
  readonly mode: GenerateMode;
  readonly dryRun: boolean;
  readonly rawType: string;
  readonly quietReentrancyDepth: number;
}

export interface HostAdapter {
  readonly hostId: string;
  setPromptContext(key: string, value: string): void;
  requestSubApi(req: SubApiRequest): Promise<SubApiResponse>;
  saveChat(): Promise<void>;
  createAbortController(): AbortControllerLike;
  readonly scheduler: SchedulerLike;
  dispose(): void;
}

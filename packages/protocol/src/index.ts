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
  let reason: unknown = undefined;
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
    }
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
    }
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

export type GenerateMode =
  | "normal"
  | "swipe"
  | "regenerate"
  | "continue"
  | "impersonate";

export type FloorRole = "user" | "assistant" | "system";

export type FloorStatus =
  | "idle"
  | "streaming"
  | "syncing_state"
  | "committed"
  | "sync_failed"
  | "stale";

export interface TurnMeta {
  readonly turnUid: string;
  readonly swipeUid: string;
  readonly contentFingerprint: string;
  readonly status: FloorStatus;
  readonly updatedAtMs: number;
  readonly schemaVersions: Readonly<Record<string, number>>;
}

export interface SessionStateEnvelope {
  readonly meta: TurnMeta;
  readonly namespaces: Readonly<Record<string, unknown>>;
}

export interface FloorRecord {
  readonly turnUid: string;
  readonly role: FloorRole;
  readonly status: FloorStatus;
  readonly content: string;
  readonly state: SessionStateEnvelope | null;
}

export interface WorldDomainSnapshot {
  readonly worldId: string;
  readonly characterId: string;
  readonly loreEntries: readonly string[];
}

export interface StageCue {
  readonly type: string;
  readonly actors: readonly string[];
  readonly deltas: Readonly<Record<string, number | string | boolean>>;
  readonly tone: "neutral" | "positive" | "warning" | "critical";
}

export interface StageRenderer {
  readonly id: string;
  readonly name: string;
}

export interface ExtractionSpec<TDelta = unknown> {
  readonly promptHint: string;
  readonly collectionCaps: Readonly<Record<string, number>>;
  readonly validate: (raw: unknown) => { readonly ok: true; readonly value: TDelta } | { readonly ok: false; readonly reason: string };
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
    world: WorldDomainSnapshot
  ) => readonly StageCue[];
}

export interface SnapshotEncodeResult {
  readonly ok: boolean;
  readonly payload: string;
  readonly byteLength: number;
  readonly warning: boolean;
  readonly exceededHardLimit: boolean;
}

export interface SnapshotStorageCodec {
  readonly id: string;
  encode(envelope: SessionStateEnvelope): SnapshotEncodeResult;
  decode(raw: unknown): SessionStateEnvelope | null;
}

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

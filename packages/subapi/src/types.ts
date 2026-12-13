import type {
  AbortControllerLike,
  ConcurrencyToken,
  ExtractionSpec,
  SchedulerLike,
  SubApiRequest,
  SubApiResponse,
  TokenValidationResult
} from "@mvu/protocol";

/**
 * Provider enum aligned with legacy MVU-Project-Masic sub-API adapters.
 */
export type SubApiProvider = "openai" | "claude" | "makersuite" | "custom";

export interface SubApiPluginTarget {
  readonly id: string;
  readonly extractionSpec: ExtractionSpec<unknown>;
}

export interface SubApiContextBudgetInput {
  readonly ancestorSummary: string;
  readonly latestStory: string;
  readonly plugins: readonly SubApiPluginTarget[];
  readonly maxAncestorSummaryChars?: number;
  readonly maxStoryChars?: number;
  readonly provider?: SubApiProvider;
}

export interface BuiltSubApiPrompt {
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly estimatedBytes: number;
  readonly activePluginIds: readonly string[];
  readonly storyTruncated: boolean;
  readonly summaryTruncated: boolean;
}

export type CleaningStage = "fence" | "balanced_brace";

export type SubApiParseFailureCode =
  | "EMPTY_RESPONSE"
  | "NO_JSON_CANDIDATE"
  | "ENVELOPE_INVALID"
  | "PLUGIN_SCHEMA_INVALID";

export type SubApiCleaningResult =
  | {
      readonly ok: true;
      readonly stage: CleaningStage;
      readonly matchedSlice: string;
      readonly deltas: Readonly<Record<string, unknown>>;
      readonly candidateCount: number;
    }
  | {
      readonly ok: false;
      readonly code: SubApiParseFailureCode;
      readonly reason: string;
      readonly strippedText: string;
      readonly candidateCount: number;
    };

export type SubApiFailureKind =
  | "aborted"
  | "token_invalidated"
  | "timeout"
  | "network"
  | "rate_limited"
  | "schema_invalid"
  | "unknown";

export interface SubApiDiagnosticEntry {
  readonly id: string;
  readonly timestampMs: number;
  readonly floorTurnUid?: string;
  readonly swipeUid?: string;
  readonly provider?: SubApiProvider;
  readonly failureKind: SubApiFailureKind;
  readonly reason: string;
  readonly rawReplyPreview: string;
  readonly attempts: number;
  readonly elapsedMs: number;
}

export interface SubApiDiagnosticsBuffer {
  record(entry: Omit<SubApiDiagnosticEntry, "id">): SubApiDiagnosticEntry;
  list(): readonly SubApiDiagnosticEntry[];
  latest(): SubApiDiagnosticEntry | null;
  clear(): void;
}

export interface SubApiExecutionInput {
  readonly ancestorSummary: string;
  readonly latestStory: string;
  readonly plugins: readonly SubApiPluginTarget[];
  readonly token?: ConcurrencyToken;
  readonly provider?: SubApiProvider;
  readonly maxAncestorSummaryChars?: number;
  readonly maxStoryChars?: number;
}

export type SubApiOrchestratorResult =
  | {
      readonly ok: true;
      readonly deltas: Readonly<Record<string, unknown>>;
      readonly stage: CleaningStage | "noop";
      readonly attempts: number;
      readonly elapsedMs: number;
      readonly channel: SubApiResponse["channel"] | "noop";
      readonly skippedNoPlugins?: boolean;
    }
  | {
      readonly ok: false;
      readonly failureKind: SubApiFailureKind;
      readonly reason: string;
      readonly floorStatusSuggestion: "sync_failed" | "stale";
      readonly retryable: boolean;
      readonly attempts: number;
      readonly elapsedMs: number;
      readonly diagnostic?: SubApiDiagnosticEntry;
    };

export interface SubApiOrchestratorOptions {
  readonly scheduler: SchedulerLike;
  readonly createAbortController?: () => AbortControllerLike;
  readonly requestSubApi?: (req: SubApiRequest) => Promise<SubApiResponse>;
  readonly timeoutMs?: number;
  readonly debounceMs?: number;
  readonly maxRetries?: number;
  readonly retryBaseDelayMs?: number;
  readonly diagnostics?: SubApiDiagnosticsBuffer;
  readonly validateToken?: (token: ConcurrencyToken) => TokenValidationResult;
}

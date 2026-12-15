import type {
  AbortControllerLike,
  ConcurrencyToken,
  DslRouteHandler,
  ExtractionSpec,
  MvuModuleManifest,
  MvuPromptOverrideMap,
  MvuPromptPack,
  SchedulerLike,
  SubApiRequest,
  SubApiResponse,
  TokenValidationResult
} from "@mvu/protocol";

/**
 * Supported Sub-API LLM provider adapters.
 */
export type SubApiProvider = "openai" | "claude" | "makersuite" | "custom";

/**
 * 5-slot Prompt-Cache-friendly compiler layout:
 * - slot1_head: System static prefix before charter & active plugin specs (Prompt Cache friendly)
 * - slot2_after_dsl: System static suffix after active plugin specs & extraNote (Prompt Cache friendly)
 * - slot3_before_scene: User dynamic prefix before ancestor summary & latest story
 * - slot4_tail: User depth-0 tail anchor after story & overrideHint (before optional syntax repair feedback)
 */
export type SubApiCustomPromptSlot =
  | "slot1_head"
  | "slot2_after_dsl"
  | "slot3_before_scene"
  | "slot4_tail";

export interface SubApiCustomPromptEntry {
  readonly id: string;
  readonly slot: SubApiCustomPromptSlot;
  readonly enabled: boolean;
  readonly content: string;
}

export interface SubApiPluginTarget {
  readonly id: string;
  readonly extractionSpec: ExtractionSpec<unknown>;
  /** Optional V2 module manifest (controls extractionMode, criticality, and canonical order). */
  readonly manifest?: MvuModuleManifest;
  /** Optional hot-toggle flag; when explicitly false, plugin is excluded (0 token). */
  readonly enabled?: boolean;
  /** Optional plugin-owned `<UpdateVariable>` DSL route handler. */
  readonly dslRoute?: DslRouteHandler;
}

export interface SubApiContextBudgetInput {
  readonly ancestorSummary: string;
  readonly latestStory: string;
  readonly plugins: readonly SubApiPluginTarget[];
  readonly maxAncestorSummaryChars?: number;
  readonly maxStoryChars?: number;
  readonly provider?: SubApiProvider;
  /** Optional latest user input for disambiguating player intent (Slot 3). */
  readonly userInput?: string;
  /** Optional highest-priority manual override hint (migrated from legacy overrideHint). */
  readonly overrideHint?: string;
  /** Optional custom compiler charter prompt (overrides default minimal charter in Slot 1). */
  readonly charterPrompt?: string;
  /** Optional anomaly collapse patch prompt (Slot 2, Prompt Cache friendly). */
  readonly anomalyPatchPrompt?: string;
  /** Optional extra static compiler note (Slot 2, Prompt Cache friendly). */
  readonly extraNote?: string;
  /** Optional depth-0 tail lock prompt (Slot 4). */
  readonly tailLockPrompt?: string;
  /** Optional universal Prompt Packs whose sub_api sections populate Slots 1–4 verbatim. */
  readonly promptPacks?: readonly MvuPromptPack[];
  /** Optional per-section enable/content overrides for promptPacks. */
  readonly promptOverrides?: MvuPromptOverrideMap;
  /** Optional 5-slot custom prompt injections (Slot 1 / 2 / 3 / 4). */
  readonly customPrompts?: readonly SubApiCustomPromptEntry[];
  /** Optional syntax repair feedback injected automatically on bounded repair retries. */
  readonly repairFeedback?: string;
}

export interface BuiltSubApiPrompt {
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly estimatedBytes: number;
  readonly activePluginIds: readonly string[];
  readonly skippedPluginIds: readonly string[];
  readonly storyTruncated: boolean;
  readonly summaryTruncated: boolean;
  readonly hasOverrideHint: boolean;
  readonly hasRepairFeedback: boolean;
}

export type CleaningStage = "fence" | "balanced_brace" | "update_variable_dsl";

export type SubApiParseFailureCode =
  | "EMPTY_RESPONSE"
  | "NO_JSON_CANDIDATE"
  | "ENVELOPE_INVALID"
  | "PLUGIN_SCHEMA_INVALID";

export interface SubApiOptionalPluginError {
  readonly pluginId: string;
  readonly reason: string;
}

export type SubApiCleaningResult =
  | {
      readonly ok: true;
      readonly stage: CleaningStage;
      readonly matchedSlice: string;
      readonly deltas: Readonly<Record<string, unknown>>;
      readonly candidateCount: number;
      readonly optionalPluginErrors: readonly SubApiOptionalPluginError[];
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
  readonly userInput?: string;
  readonly overrideHint?: string;
  readonly charterPrompt?: string;
  readonly anomalyPatchPrompt?: string;
  readonly extraNote?: string;
  readonly tailLockPrompt?: string;
  readonly promptPacks?: readonly MvuPromptPack[];
  readonly promptOverrides?: MvuPromptOverrideMap;
  readonly customPrompts?: readonly SubApiCustomPromptEntry[];
  /** Optional extra `<UpdateVariable>` DSL routes (merged with per-plugin `dslRoute`). */
  readonly dslRoutes?: readonly DslRouteHandler[];
  /** Override per-call bounded syntax repair attempts (default falls back to orchestrator option). */
  readonly maxRepairAttempts?: number;
}

export type SubApiOrchestratorResult =
  | {
      readonly ok: true;
      readonly deltas: Readonly<Record<string, unknown>>;
      readonly stage: CleaningStage | "noop";
      readonly attempts: number;
      readonly repairAttemptsUsed: number;
      readonly elapsedMs: number;
      readonly channel: SubApiResponse["channel"] | "noop";
      readonly skippedNoPlugins?: boolean;
      readonly optionalPluginErrors: readonly SubApiOptionalPluginError[];
    }
  | {
      readonly ok: false;
      readonly failureKind: SubApiFailureKind;
      readonly reason: string;
      readonly floorStatusSuggestion: "sync_failed" | "stale";
      readonly retryable: boolean;
      readonly attempts: number;
      readonly repairAttemptsUsed: number;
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
  /**
   * Max bounded <syntax_repair_feedback> self-repair attempts on schema/parse failure.
   * Defaults to 0 (preserving V1 single-shot semantics); V2 callers typically set 1.
   */
  readonly maxRepairAttempts?: number;
  readonly diagnostics?: SubApiDiagnosticsBuffer;
  readonly validateToken?: (token: ConcurrencyToken) => TokenValidationResult;
}

import { DEFAULT_SWIPE_DEBOUNCE_MS, createLogicalAbortController } from "@mvu/protocol";
import type {
  AbortControllerLike,
  AbortSignalLike,
  ConcurrencyToken,
  SchedulerLike,
  SubApiRequest,
  SubApiResponse,
} from "@mvu/protocol";
import { cleanAndValidateSubApiReply } from "./cleaner.js";
import { createSubApiDiagnosticsBuffer } from "./diagnostics.js";
import { buildSubApiPrompt, filterExtractableSubApiPlugins } from "./promptBuilder.js";
import type {
  SubApiDiagnosticEntry,
  SubApiExecutionInput,
  SubApiFailureKind,
  SubApiOrchestratorOptions,
  SubApiOrchestratorResult,
} from "./types.js";

export const SUBAPI_DEFAULT_TIMEOUT_MS = 35_000;
export const SUBAPI_DEFAULT_MAX_RETRIES = 2;
export const SUBAPI_DEFAULT_RETRY_BASE_DELAY_MS = 300;
export const SUBAPI_RECOMMENDED_REPAIR_ATTEMPTS = 1;

export function isSignalAborted(signal: AbortSignalLike): boolean {
  return signal.aborted;
}

export interface ClassifiedSubApiError {
  readonly kind: "network" | "rate_limited" | "aborted" | "unknown";
  readonly retryable: boolean;
  readonly message: string;
}

function readNumericStatus(error: unknown): number | null {
  if (typeof error !== "object" || error === null) return null;
  if ("status" in error) {
    const statusVal = (error as { readonly status?: unknown }).status;
    if (typeof statusVal === "number" && Number.isFinite(statusVal)) {
      return statusVal;
    }
  }
  return null;
}

export function classifySubApiError(error: unknown): ClassifiedSubApiError {
  const message =
    error instanceof Error
      ? error.message
      : typeof error === "string"
        ? error
        : "Unknown sub-API error";
  const lower = message.toLowerCase();
  const status = readNumericStatus(error);

  if ((error instanceof Error && error.name === "AbortError") || lower.includes("abort")) {
    return { kind: "aborted", retryable: false, message };
  }

  if (
    status === 429 ||
    lower.includes("429") ||
    lower.includes("rate limit") ||
    lower.includes("too many requests")
  ) {
    return { kind: "rate_limited", retryable: true, message };
  }

  if (
    (status !== null && status >= 500 && status <= 599) ||
    lower.includes("network") ||
    lower.includes("fetch") ||
    lower.includes("econnreset") ||
    lower.includes("econnrefused") ||
    lower.includes("socket") ||
    lower.includes("temporarily unavailable") ||
    lower.includes("502") ||
    lower.includes("503") ||
    lower.includes("504")
  ) {
    return { kind: "network", retryable: true, message };
  }

  return { kind: "unknown", retryable: false, message };
}

function sleepWithAbort(
  scheduler: SchedulerLike,
  delayMs: number,
  signal: AbortSignalLike,
): Promise<boolean> {
  if (signal.aborted) {
    return Promise.resolve(false);
  }
  return new Promise<boolean>((resolve) => {
    let settled = false;
    const onAbort = () => {
      if (settled) return;
      settled = true;
      scheduler.clearTimeout(timer);
      signal.removeEventListener("abort", onAbort);
      resolve(false);
    };
    const timer = scheduler.setTimeout(() => {
      if (settled) return;
      settled = true;
      signal.removeEventListener("abort", onAbort);
      resolve(true);
    }, delayMs);
    signal.addEventListener("abort", onAbort);
  });
}

export interface SubApiOrchestrator {
  executeNow(input: SubApiExecutionInput): Promise<SubApiOrchestratorResult>;
  scheduleDebounced(input: SubApiExecutionInput): Promise<SubApiOrchestratorResult>;
  cancelPending(reason?: string): void;
  getDiagnostics(): readonly SubApiDiagnosticEntry[];
  clearDiagnostics(): void;
  dispose(): void;
}

export function createSubApiOrchestrator(options: SubApiOrchestratorOptions): SubApiOrchestrator {
  const { scheduler } = options;
  const createAbort = options.createAbortController ?? createLogicalAbortController;
  const timeoutMs = options.timeoutMs ?? SUBAPI_DEFAULT_TIMEOUT_MS;
  const debounceMs = options.debounceMs ?? DEFAULT_SWIPE_DEBOUNCE_MS;
  const maxRetries = Math.max(0, options.maxRetries ?? SUBAPI_DEFAULT_MAX_RETRIES);
  const retryBaseDelayMs = Math.max(
    10,
    options.retryBaseDelayMs ?? SUBAPI_DEFAULT_RETRY_BASE_DELAY_MS,
  );
  const defaultMaxRepairAttempts = Math.max(0, Math.min(2, options.maxRepairAttempts ?? 0));
  const diagnostics = options.diagnostics ?? createSubApiDiagnosticsBuffer();
  const validateToken = options.validateToken;

  let disposed = false;
  let debounceTimer: unknown = null;
  let pendingDebounceResolve: ((res: SubApiOrchestratorResult) => void) | null = null;
  let activeDebouncedController: AbortControllerLike | null = null;

  function checkToken(token?: ConcurrencyToken):
    | { readonly valid: true }
    | {
        readonly valid: false;
        readonly kind: "aborted" | "token_invalidated";
        readonly reason: string;
      } {
    if (disposed) {
      return { valid: false, kind: "aborted", reason: "Sub-API orchestrator disposed" };
    }
    if (!token) {
      return { valid: true };
    }
    if (token.signal.aborted) {
      return { valid: false, kind: "aborted", reason: "Concurrency token signal aborted" };
    }
    if (validateToken) {
      const check = validateToken(token);
      if (!check.valid) {
        return {
          valid: false,
          kind: check.reason === "SIGNAL_ABORTED" ? "aborted" : "token_invalidated",
          reason: `Token invalidated: ${check.reason}`,
        };
      }
    }
    return { valid: true };
  }

  function recordDiag(
    input: SubApiExecutionInput,
    failureKind: SubApiFailureKind,
    reason: string,
    rawReply: string,
    attempts: number,
    elapsedMs: number,
  ): SubApiDiagnosticEntry {
    return diagnostics.record({
      timestampMs: scheduler.now(),
      ...(input.token
        ? { floorTurnUid: input.token.floorTurnUid, swipeUid: input.token.swipeUid }
        : {}),
      ...(input.provider ? { provider: input.provider } : {}),
      failureKind,
      reason,
      rawReplyPreview: rawReply,
      attempts,
      elapsedMs,
    });
  }

  async function runSingleAttemptWithTimeout(
    requestSubApi: (req: SubApiRequest) => Promise<SubApiResponse>,
    systemPrompt: string,
    userPrompt: string,
    outerSignal: AbortSignalLike,
  ): Promise<
    { readonly timedOut: false; readonly response: SubApiResponse } | { readonly timedOut: true }
  > {
    const attemptController = createAbort();
    let timedOut = false;

    const onOuterAbort = () => {
      attemptController.abort(outerSignal.reason ?? "Outer signal aborted");
    };
    if (outerSignal.aborted) {
      attemptController.abort(outerSignal.reason ?? "Outer signal aborted");
    } else {
      outerSignal.addEventListener("abort", onOuterAbort);
    }

    let timeoutHandle: unknown = null;
    try {
      const timeoutPromise = new Promise<{ readonly timedOut: true }>((resolve) => {
        timeoutHandle = scheduler.setTimeout(() => {
          timedOut = true;
          attemptController.abort("SUBAPI_TIMEOUT");
          resolve({ timedOut: true });
        }, timeoutMs);
      });

      const requestPromise = requestSubApi({
        systemPrompt,
        userPrompt,
        signal: attemptController.signal,
      }).then((response) => ({ timedOut: false as const, response }));

      const raceResult = await Promise.race([requestPromise, timeoutPromise]);
      if (raceResult.timedOut || timedOut) {
        // Swallow late rejection from the aborted requestPromise to avoid unhandled rejections
        void requestPromise.catch(() => undefined);
        return { timedOut: true };
      }
      return raceResult;
    } finally {
      if (timeoutHandle !== null) {
        scheduler.clearTimeout(timeoutHandle);
      }
      outerSignal.removeEventListener("abort", onOuterAbort);
    }
  }

  async function executeInternal(
    input: SubApiExecutionInput,
    extraSignal?: AbortSignalLike,
  ): Promise<SubApiOrchestratorResult> {
    const startedAt = scheduler.now();
    const { extractable } = filterExtractableSubApiPlugins(input.plugins);

    if (extractable.length === 0) {
      return {
        ok: true,
        deltas: {},
        stage: "noop",
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0,
        channel: "noop",
        skippedNoPlugins: true,
        optionalPluginErrors: [],
      };
    }

    const requestSubApi = options.requestSubApi;
    if (!requestSubApi) {
      const reason = "No requestSubApi transport configured";
      const diag = recordDiag(input, "unknown", reason, "", 0, scheduler.now() - startedAt);
      return {
        ok: false,
        failureKind: "unknown",
        reason,
        floorStatusSuggestion: "sync_failed",
        retryable: false,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: scheduler.now() - startedAt,
        diagnostic: diag,
      };
    }

    const initialTokenCheck = checkToken(input.token);
    if (!initialTokenCheck.valid) {
      return {
        ok: false,
        failureKind: initialTokenCheck.kind,
        reason: initialTokenCheck.reason,
        floorStatusSuggestion: "stale",
        retryable: false,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: scheduler.now() - startedAt,
      };
    }

    if (extraSignal?.aborted) {
      return {
        ok: false,
        failureKind: "token_invalidated",
        reason: "Superseded by newer request",
        floorStatusSuggestion: "stale",
        retryable: false,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: scheduler.now() - startedAt,
      };
    }

    const combinedController = createAbort();
    const onTokenAbort = () => combinedController.abort("TOKEN_ABORTED");
    const onExtraAbort = () => combinedController.abort("SUPERSEDED");
    input.token?.signal.addEventListener("abort", onTokenAbort);
    extraSignal?.addEventListener("abort", onExtraAbort);

    const maxRepairAttempts = Math.max(
      0,
      Math.min(2, input.maxRepairAttempts ?? defaultMaxRepairAttempts),
    );

    const buildPromptForAttempt = (repairFeedback?: string) =>
      buildSubApiPrompt({
        ancestorSummary: input.ancestorSummary,
        latestStory: input.latestStory,
        plugins: extractable,
        ...(input.provider ? { provider: input.provider } : {}),
        ...(input.maxAncestorSummaryChars !== undefined
          ? { maxAncestorSummaryChars: input.maxAncestorSummaryChars }
          : {}),
        ...(input.maxStoryChars !== undefined ? { maxStoryChars: input.maxStoryChars } : {}),
        ...(input.userInput !== undefined ? { userInput: input.userInput } : {}),
        ...(input.overrideHint !== undefined ? { overrideHint: input.overrideHint } : {}),
        ...(input.charterPrompt !== undefined ? { charterPrompt: input.charterPrompt } : {}),
        ...(input.anomalyPatchPrompt !== undefined
          ? { anomalyPatchPrompt: input.anomalyPatchPrompt }
          : {}),
        ...(input.extraNote !== undefined ? { extraNote: input.extraNote } : {}),
        ...(input.tailLockPrompt !== undefined ? { tailLockPrompt: input.tailLockPrompt } : {}),
        ...(input.promptPacks ? { promptPacks: input.promptPacks } : {}),
        ...(input.promptOverrides ? { promptOverrides: input.promptOverrides } : {}),
        ...(input.customPrompts ? { customPrompts: input.customPrompts } : {}),
        ...(repairFeedback !== undefined ? { repairFeedback } : {}),
      });

    let prompt = buildPromptForAttempt();
    let attempts = 0;
    let networkRetriesUsed = 0;
    let repairAttemptsUsed = 0;

    try {
      while (true) {
        const preCheck = checkToken(input.token);
        if (!preCheck.valid) {
          return {
            ok: false,
            failureKind: preCheck.kind,
            reason: preCheck.reason,
            floorStatusSuggestion: "stale",
            retryable: false,
            attempts,
            repairAttemptsUsed,
            elapsedMs: scheduler.now() - startedAt,
          };
        }
        if (extraSignal?.aborted) {
          return {
            ok: false,
            failureKind: "token_invalidated",
            reason: "Superseded by newer request",
            floorStatusSuggestion: "stale",
            retryable: false,
            attempts,
            repairAttemptsUsed,
            elapsedMs: scheduler.now() - startedAt,
          };
        }

        attempts++;
        try {
          const outcome = await runSingleAttemptWithTimeout(
            requestSubApi,
            prompt.systemPrompt,
            prompt.userPrompt,
            combinedController.signal,
          );

          if (outcome.timedOut) {
            if (networkRetriesUsed < maxRetries) {
              networkRetriesUsed++;
              const backoffMs = retryBaseDelayMs * 2 ** (networkRetriesUsed - 1);
              const slept = await sleepWithAbort(scheduler, backoffMs, combinedController.signal);
              if (!slept) {
                return {
                  ok: false,
                  failureKind: "aborted",
                  reason: "Aborted during retry backoff",
                  floorStatusSuggestion: "stale",
                  retryable: false,
                  attempts,
                  repairAttemptsUsed,
                  elapsedMs: scheduler.now() - startedAt,
                };
              }
              continue;
            }
            const elapsed = scheduler.now() - startedAt;
            const reason = `Sub-API request timed out after ${timeoutMs}ms`;
            const diag = recordDiag(input, "timeout", reason, "", attempts, elapsed);
            return {
              ok: false,
              failureKind: "timeout",
              reason,
              floorStatusSuggestion: "sync_failed",
              retryable: true,
              attempts,
              repairAttemptsUsed,
              elapsedMs: elapsed,
              diagnostic: diag,
            };
          }

          // Re-verify token after async response arrives (prevent stale commit)
          const postCheck = checkToken(input.token);
          if (!postCheck.valid) {
            return {
              ok: false,
              failureKind: postCheck.kind,
              reason: postCheck.reason,
              floorStatusSuggestion: "stale",
              retryable: false,
              attempts,
              repairAttemptsUsed,
              elapsedMs: scheduler.now() - startedAt,
            };
          }
          if (extraSignal?.aborted) {
            return {
              ok: false,
              failureKind: "token_invalidated",
              reason: "Superseded while awaiting sub-API response",
              floorStatusSuggestion: "stale",
              retryable: false,
              attempts,
              repairAttemptsUsed,
              elapsedMs: scheduler.now() - startedAt,
            };
          }

          // Stage 1-4 cleaning + critical/optional schema validation
          const cleaned = cleanAndValidateSubApiReply(
            outcome.response.rawText,
            extractable,
            input.dslRoutes,
          );
          const elapsed = scheduler.now() - startedAt;
          if (!cleaned.ok) {
            if (repairAttemptsUsed < maxRepairAttempts) {
              repairAttemptsUsed++;
              prompt = buildPromptForAttempt(cleaned.reason);
              continue;
            }
            const diag = recordDiag(
              input,
              "schema_invalid",
              cleaned.reason,
              outcome.response.rawText,
              attempts,
              elapsed,
            );
            return {
              ok: false,
              failureKind: "schema_invalid",
              reason: cleaned.reason,
              floorStatusSuggestion: "sync_failed",
              retryable: true,
              attempts,
              repairAttemptsUsed,
              elapsedMs: elapsed,
              diagnostic: diag,
            };
          }

          return {
            ok: true,
            deltas: cleaned.deltas,
            stage: cleaned.stage,
            attempts,
            repairAttemptsUsed,
            elapsedMs: elapsed,
            channel: outcome.response.channel,
            optionalPluginErrors: cleaned.optionalPluginErrors,
          };
        } catch (err) {
          const postErrTokenCheck = checkToken(input.token);
          if (!postErrTokenCheck.valid) {
            return {
              ok: false,
              failureKind: postErrTokenCheck.kind,
              reason: postErrTokenCheck.reason,
              floorStatusSuggestion: "stale",
              retryable: false,
              attempts,
              repairAttemptsUsed,
              elapsedMs: scheduler.now() - startedAt,
            };
          }
          if (extraSignal?.aborted) {
            return {
              ok: false,
              failureKind: "token_invalidated",
              reason: "Superseded by newer request",
              floorStatusSuggestion: "stale",
              retryable: false,
              attempts,
              repairAttemptsUsed,
              elapsedMs: scheduler.now() - startedAt,
            };
          }

          const classified = classifySubApiError(err);
          if (classified.kind === "aborted") {
            return {
              ok: false,
              failureKind: "aborted",
              reason: classified.message,
              floorStatusSuggestion: "stale",
              retryable: false,
              attempts,
              repairAttemptsUsed,
              elapsedMs: scheduler.now() - startedAt,
            };
          }

          const canRetry = classified.retryable && networkRetriesUsed < maxRetries;
          if (canRetry) {
            networkRetriesUsed++;
            const backoffMs = retryBaseDelayMs * 2 ** (networkRetriesUsed - 1);
            const slept = await sleepWithAbort(scheduler, backoffMs, combinedController.signal);
            if (!slept) {
              return {
                ok: false,
                failureKind: "aborted",
                reason: "Aborted during retry backoff",
                floorStatusSuggestion: "stale",
                retryable: false,
                attempts,
                repairAttemptsUsed,
                elapsedMs: scheduler.now() - startedAt,
              };
            }
            continue;
          }

          const elapsed = scheduler.now() - startedAt;
          const diag = recordDiag(
            input,
            classified.kind,
            classified.message,
            "",
            attempts,
            elapsed,
          );
          return {
            ok: false,
            failureKind: classified.kind,
            reason: classified.message,
            floorStatusSuggestion: "sync_failed",
            retryable: true,
            attempts,
            repairAttemptsUsed,
            elapsedMs: elapsed,
            diagnostic: diag,
          };
        }
      }
    } finally {
      input.token?.signal.removeEventListener("abort", onTokenAbort);
      extraSignal?.removeEventListener("abort", onExtraAbort);
    }
  }

  function cancelPending(reason: string = "Cancelled pending debounced sub-API request"): void {
    if (debounceTimer !== null) {
      scheduler.clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    if (pendingDebounceResolve) {
      const resolvePrev = pendingDebounceResolve;
      pendingDebounceResolve = null;
      resolvePrev({
        ok: false,
        failureKind: "token_invalidated",
        reason,
        floorStatusSuggestion: "stale",
        retryable: false,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0,
      });
    }
    if (activeDebouncedController) {
      activeDebouncedController.abort(reason);
      activeDebouncedController = null;
    }
  }

  return {
    executeNow(input: SubApiExecutionInput): Promise<SubApiOrchestratorResult> {
      return executeInternal(input);
    },

    scheduleDebounced(input: SubApiExecutionInput): Promise<SubApiOrchestratorResult> {
      cancelPending("Superseded by newer debounced swipe/request");

      if (disposed) {
        return Promise.resolve({
          ok: false,
          failureKind: "aborted",
          reason: "Sub-API orchestrator disposed",
          floorStatusSuggestion: "stale",
          retryable: false,
          attempts: 0,
          repairAttemptsUsed: 0,
          elapsedMs: 0,
        });
      }

      return new Promise<SubApiOrchestratorResult>((resolve) => {
        pendingDebounceResolve = resolve;
        debounceTimer = scheduler.setTimeout(() => {
          debounceTimer = null;
          pendingDebounceResolve = null;

          const runController = createAbort();
          activeDebouncedController = runController;

          void executeInternal(input, runController.signal).then((result) => {
            if (activeDebouncedController === runController) {
              activeDebouncedController = null;
            }
            resolve(result);
          });
        }, debounceMs);
      });
    },

    cancelPending,

    getDiagnostics(): readonly SubApiDiagnosticEntry[] {
      return diagnostics.list();
    },

    clearDiagnostics(): void {
      diagnostics.clear();
    },

    dispose(): void {
      disposed = true;
      cancelPending("Sub-API orchestrator disposed");
      diagnostics.clear();
    },
  };
}

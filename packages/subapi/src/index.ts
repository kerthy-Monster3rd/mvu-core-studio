import * as v from "valibot";
import type { AbortSignalLike, SchedulerLike } from "@mvu/protocol";

export const SUBAPI_DEFAULT_TIMEOUT_MS = 35_000;

/**
 * Stage 1 of the 4-stage cleaning pipeline per GEMINI.md §5:
 * 1. Case-insensitively strip paired <think>...</think> (non-greedy).
 * 2. If an orphan </think> remains, truncate everything up to and including it.
 * 3. If an unclosed <think> remains, truncate it and everything after it.
 */
export function stripThinkingTags(raw: string): string {
  let text = raw.replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, "");

  const closeMatch = /<\/think>/gi;
  let lastCloseEnd = -1;
  for (let m = closeMatch.exec(text); m !== null; m = closeMatch.exec(text)) {
    lastCloseEnd = m.index + m[0].length;
  }
  if (lastCloseEnd >= 0) {
    text = text.slice(lastCloseEnd);
  }

  const openIdx = text.search(/<think\b[^>]*>/i);
  if (openIdx >= 0) {
    text = text.slice(0, openIdx);
  }

  return text.trim();
}

export const SubApiEnvelopeSchema = v.object({
  deltas: v.record(
    v.pipe(v.string(), v.minLength(1), v.maxLength(64)),
    v.unknown()
  )
});

export type ValidatedSubApiEnvelope = v.InferOutput<typeof SubApiEnvelopeSchema>;

export function validateSubApiEnvelope(
  raw: unknown
):
  | { readonly ok: true; readonly data: ValidatedSubApiEnvelope }
  | { readonly ok: false; readonly reason: string } {
  const result = v.safeParse(SubApiEnvelopeSchema, raw);
  if (result.success) {
    return { ok: true, data: result.output };
  }
  const message = result.issues.map(issue => issue.message).join("; ");
  return { ok: false, reason: message || "Invalid sub-API envelope" };
}

export interface SubApiOrchestratorOptions {
  readonly scheduler: SchedulerLike;
  readonly timeoutMs?: number;
}

export function createBoundedNumberSchema(min: number, max: number) {
  return v.pipe(v.number(), v.finite(), v.minValue(min), v.maxValue(max));
}

export function isSignalAborted(signal: AbortSignalLike): boolean {
  return signal.aborted;
}

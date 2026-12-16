import * as v from "valibot";
import type { DslRouteHandler } from "@mvu/protocol";
import { compileUpdateVariableDslToDeltas } from "./dslBridge.js";
import type { CleaningStage, SubApiCleaningResult, SubApiPluginTarget } from "./types.js";

/**
 * Stage 1 of the 4-stage cleaning pipeline per GEMINI.md §5:
 * 1. Case-insensitively strip paired <think>...</think> (non-greedy).
 * 2. If an orphan </think> remains, truncate everything up to and including it.
 * 3. If an unclosed <think> remains, truncate it and everything after it.
 */
export function stripThinkingTags(raw: string): string {
  if (typeof raw !== "string") {
    return "";
  }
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

/**
 * Stage 2: Extract all fenced code blocks (preferring json/plain fences).
 * Returned in document order; callers iterate back-to-front per GEMINI.md §5.
 */
export function extractJsonFenceBlocks(text: string): readonly string[] {
  const blocks: string[] = [];
  const fenceRegex = /```(?:json|JSON)?[ \t]*\r?\n([\s\S]*?)```/g;
  for (let match = fenceRegex.exec(text); match !== null; match = fenceRegex.exec(text)) {
    const inner = match[1]?.trim();
    if (inner && inner.length > 0) {
      blocks.push(inner);
    }
  }
  return blocks;
}

/**
 * Stage 3: Single-pass left-to-right lexical state machine collecting all
 * top-level balanced `{...}` slices `[start, end]`, properly ignoring braces
 * inside double-quoted JSON strings and escaped characters.
 */
export function extractTopLevelBraceSlices(text: string): readonly string[] {
  const slices: string[] = [];
  let inString = false;
  let escapeNext = false;
  let depth = 0;
  let startIdx = -1;

  for (let i = 0; i < text.length; i++) {
    const ch = text.charAt(i);

    if (inString) {
      if (escapeNext) {
        escapeNext = false;
      } else if (ch === "\\") {
        escapeNext = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      if (depth > 0) {
        inString = true;
      }
      continue;
    }

    if (ch === "{") {
      if (depth === 0) {
        startIdx = i;
      }
      depth++;
      continue;
    }

    if (ch === "}") {
      if (depth > 0) {
        depth--;
        if (depth === 0 && startIdx >= 0) {
          slices.push(text.slice(startIdx, i + 1));
          startIdx = -1;
        }
      }
    }
  }

  return slices;
}

export const SubApiEnvelopeSchema = v.object({
  deltas: v.record(v.pipe(v.string(), v.minLength(1), v.maxLength(64)), v.unknown()),
});

export type ValidatedSubApiEnvelope = v.InferOutput<typeof SubApiEnvelopeSchema>;

export function validateSubApiEnvelope(
  raw: unknown,
):
  | { readonly ok: true; readonly data: ValidatedSubApiEnvelope }
  | { readonly ok: false; readonly reason: string } {
  const result = v.safeParse(SubApiEnvelopeSchema, raw);
  if (result.success) {
    return { ok: true, data: result.output };
  }
  const message = result.issues.map((issue) => issue.message).join("; ");
  return { ok: false, reason: message || "Invalid sub-API envelope" };
}

export function createBoundedNumberSchema(min: number, max: number) {
  return v.pipe(v.number(), v.finite(), v.minValue(min), v.maxValue(max));
}

export function createBoundedStringSchema(minLength: number, maxLength: number) {
  return v.pipe(v.string(), v.minLength(minLength), v.maxLength(maxLength));
}

export function createBoundedArraySchema<
  TItem extends v.BaseSchema<unknown, unknown, v.BaseIssue<unknown>>,
>(itemSchema: TItem, maxLength: number) {
  return v.pipe(v.array(itemSchema), v.maxLength(maxLength));
}

function tryValidateCandidate(
  candidate: string,
  pluginMap: ReadonlyMap<string, SubApiPluginTarget>,
):
  | {
      readonly ok: true;
      readonly deltas: Readonly<Record<string, unknown>>;
      readonly optionalPluginErrors: readonly {
        readonly pluginId: string;
        readonly reason: string;
      }[];
    }
  | {
      readonly ok: false;
      readonly code: "ENVELOPE_INVALID" | "PLUGIN_SCHEMA_INVALID";
      readonly reason: string;
    } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(candidate);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "JSON parse error";
    return { ok: false, code: "ENVELOPE_INVALID", reason: `JSON parse failed: ${msg}` };
  }

  const envelopeCheck = validateSubApiEnvelope(parsed);
  if (!envelopeCheck.ok) {
    return { ok: false, code: "ENVELOPE_INVALID", reason: envelopeCheck.reason };
  }

  const validatedDeltas: Record<string, unknown> = {};
  const optionalPluginErrors: { readonly pluginId: string; readonly reason: string }[] = [];

  for (const [pluginId, rawDelta] of Object.entries(envelopeCheck.data.deltas)) {
    const plugin = pluginMap.get(pluginId);
    if (!plugin) {
      // Ignore unknown plugin keys if no active plugin owns them
      continue;
    }
    const pluginCheck = plugin.extractionSpec.validate(rawDelta);
    if (!pluginCheck.ok) {
      if (plugin.manifest?.criticality === "optional") {
        optionalPluginErrors.push({
          pluginId,
          reason: `Optional plugin '${pluginId}' delta invalid: ${pluginCheck.reason}`,
        });
        continue;
      }
      return {
        ok: false,
        code: "PLUGIN_SCHEMA_INVALID",
        reason: `Plugin '${pluginId}' delta invalid: ${pluginCheck.reason}`,
      };
    }
    validatedDeltas[pluginId] = pluginCheck.value;
  }

  return { ok: true, deltas: validatedDeltas, optionalPluginErrors };
}

/**
 * Full 4-stage cleaning & validation pipeline per GEMINI.md §5:
 * 1. Strip <think> tags (paired, orphan closing, unclosed opening).
 * 2. Extract JSON fence blocks and try back-to-front Parse + Envelope + Plugin Schema.
 * 3. If no valid fence candidate, run left-to-right single-pass lexical scanner for
 *    top-level balanced `{...}` slices and try back-to-front Parse + Envelope + Plugin Schema.
 * 4. Critical vs Optional semantics: critical plugin schema failures reject the candidate
 *    atomically; optional plugin schema failures are isolated into optionalPluginErrors.
 */
export function cleanAndValidateSubApiReply(
  rawText: string,
  plugins: readonly SubApiPluginTarget[],
  extraDslRoutes?: readonly DslRouteHandler[],
): SubApiCleaningResult {
  const stripped = stripThinkingTags(rawText);
  if (stripped.length === 0) {
    return {
      ok: false,
      code: "EMPTY_RESPONSE",
      reason: "Sub-API reply is empty after stripping <think> tags",
      strippedText: stripped,
      candidateCount: 0,
    };
  }

  const pluginMap = new Map<string, SubApiPluginTarget>();
  for (const plugin of plugins) {
    pluginMap.set(plugin.id, plugin);
  }

  let totalCandidates = 0;

  const tryList = (
    candidates: readonly string[],
    stage: CleaningStage,
  ):
    | { readonly hit: SubApiCleaningResult }
    | {
        readonly hit: null;
        readonly error: {
          readonly code: "ENVELOPE_INVALID" | "PLUGIN_SCHEMA_INVALID";
          readonly reason: string;
        } | null;
      } => {
    let bestError: {
      readonly code: "ENVELOPE_INVALID" | "PLUGIN_SCHEMA_INVALID";
      readonly reason: string;
    } | null = null;
    for (let i = candidates.length - 1; i >= 0; i--) {
      const candidate = candidates[i];
      if (!candidate) continue;
      totalCandidates++;
      const checked = tryValidateCandidate(candidate, pluginMap);
      if (checked.ok) {
        return {
          hit: {
            ok: true,
            stage,
            matchedSlice: candidate,
            deltas: checked.deltas,
            candidateCount: totalCandidates,
            optionalPluginErrors: checked.optionalPluginErrors,
          },
        };
      }
      if (!bestError || checked.code === "PLUGIN_SCHEMA_INVALID") {
        bestError = { code: checked.code, reason: checked.reason };
      }
    }
    return { hit: null, error: bestError };
  };

  const fenceBlocks = extractJsonFenceBlocks(stripped);
  const fenceRes = tryList(fenceBlocks, "fence");
  if (fenceRes.hit) {
    return fenceRes.hit;
  }

  const braceSlices = extractTopLevelBraceSlices(stripped);
  const braceRes = tryList(braceSlices, "balanced_brace");
  if (braceRes.hit) {
    return braceRes.hit;
  }

  const collectedDslRoutes: DslRouteHandler[] = [];
  for (const plugin of plugins) {
    if (plugin.dslRoute) {
      collectedDslRoutes.push(plugin.dslRoute);
    }
  }
  if (extraDslRoutes) {
    collectedDslRoutes.push(...extraDslRoutes);
  }
  const dslCompiled = compileUpdateVariableDslToDeltas(stripped, collectedDslRoutes);
  if (dslCompiled.found) {
    totalCandidates++;
    const syntheticJson = JSON.stringify({ deltas: dslCompiled.deltas });
    const dslChecked = tryValidateCandidate(syntheticJson, pluginMap);
    if (dslChecked.ok) {
      return {
        ok: true,
        stage: "update_variable_dsl",
        matchedSlice: dslCompiled.rawBlock,
        deltas: dslChecked.deltas,
        candidateCount: totalCandidates,
        optionalPluginErrors: dslChecked.optionalPluginErrors,
      };
    }
    return {
      ok: false,
      code: dslChecked.code,
      reason: dslChecked.reason,
      strippedText: stripped,
      candidateCount: totalCandidates,
    };
  }

  if (totalCandidates === 0) {
    return {
      ok: false,
      code: "NO_JSON_CANDIDATE",
      reason: "No fenced JSON block or balanced {...} object found in sub-API reply",
      strippedText: stripped,
      candidateCount: 0,
    };
  }

  const finalError =
    fenceRes.error?.code === "PLUGIN_SCHEMA_INVALID"
      ? fenceRes.error
      : (braceRes.error ?? fenceRes.error);

  return {
    ok: false,
    code: finalError ? finalError.code : "ENVELOPE_INVALID",
    reason: finalError ? finalError.reason : "All JSON candidates failed validation",
    strippedText: stripped,
    candidateCount: totalCandidates,
  };
}

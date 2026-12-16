/**
 * Safe, zero-eval lexical parser & pluggable Delta router for
 * `<UpdateVariable>...</UpdateVariable>` DSL instructions.
 *
 * Routes parsed DSL calls exclusively through registered `DslRouteHandler[]`
 * so `@mvu/subapi` remains 100% genre- and ruleset-agnostic.
 */

import type { DslRouteArgValue, DslRouteCall, DslRouteHandler } from "@mvu/protocol";

export type DslSetValue = string | number | Readonly<Record<string, unknown>>;

export type ParsedDslCall =
  | { readonly method: "set"; readonly path: string; readonly value: DslSetValue }
  | { readonly method: "add"; readonly path: string; readonly delta: number }
  | { readonly method: "unset"; readonly path: string }
  | { readonly method: "dmg"; readonly amount: number; readonly bypassShield: boolean }
  | { readonly method: "heal"; readonly amount: number }
  | { readonly method: "rest"; readonly mode: "short" | "long"; readonly roll?: number }
  | { readonly method: "lore"; readonly name: string; readonly text: string }
  | {
      readonly method: "custom";
      readonly customMethod: string;
      readonly args: readonly DslRouteArgValue[];
    };

export interface DslExtractResult {
  readonly found: boolean;
  readonly rawBlock: string;
  readonly calls: readonly ParsedDslCall[];
}

const UPDATE_VAR_RE = /<UpdateVariable\b[^>]*>([\s\S]*?)<\/UpdateVariable>/gi;

export function extractUpdateVariableBlock(text: string): {
  readonly found: boolean;
  readonly block: string;
} {
  UPDATE_VAR_RE.lastIndex = 0;
  let lastBlock: string | null = null;
  let match = UPDATE_VAR_RE.exec(text);
  while (match !== null) {
    lastBlock = match[1] ?? "";
    match = UPDATE_VAR_RE.exec(text);
  }
  UPDATE_VAR_RE.lastIndex = 0;
  if (lastBlock === null) {
    return { found: false, block: "" };
  }
  return { found: true, block: lastBlock.trim() };
}

function unquoteSingle(raw: string): string | null {
  const trimmed = raw.trim();
  if (trimmed.length < 2) return null;
  const q = trimmed[0];
  if ((q !== "'" && q !== '"') || trimmed[trimmed.length - 1] !== q) {
    return null;
  }
  return trimmed.slice(1, -1);
}

function splitTopLevelArgs(argStr: string): string[] {
  const args: string[] = [];
  let cur = "";
  let quote: "'" | '"' | null = null;
  let depth = 0;
  for (let i = 0; i < argStr.length; i++) {
    const ch = argStr[i] ?? "";
    if (quote !== null) {
      cur += ch;
      if (ch === "\\" && i + 1 < argStr.length) {
        i++;
        cur += argStr[i] ?? "";
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === "{" || ch === "[" || ch === "(") {
      depth++;
      cur += ch;
      continue;
    }
    if (ch === "}" || ch === "]" || ch === ")") {
      depth = Math.max(0, depth - 1);
      cur += ch;
      continue;
    }
    if (ch === "," && depth === 0) {
      args.push(cur.trim());
      cur = "";
      continue;
    }
    cur += ch;
  }
  if (cur.trim().length > 0) {
    args.push(cur.trim());
  }
  return args;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Zero-eval parser for simple JS-like object literals used in `_.set('战斗', { ... })`
 * (supports single-quoted or double-quoted keys/strings, nested objects, numbers, booleans).
 */
function parseSimpleObjectLiteral(raw: string): Record<string, unknown> | null {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("{") || !trimmed.endsWith("}")) {
    return null;
  }
  // Convert single-quoted string tokens to JSON double-quoted strings cleanly
  let out = "";
  let i = 0;
  while (i < trimmed.length) {
    const ch = trimmed[i] ?? "";
    if (ch === '"') {
      out += ch;
      i++;
      while (i < trimmed.length) {
        const c = trimmed[i] ?? "";
        out += c;
        i++;
        if (c === "\\" && i < trimmed.length) {
          out += trimmed[i] ?? "";
          i++;
        } else if (c === '"') {
          break;
        }
      }
      continue;
    }
    if (ch === "'") {
      out += '"';
      i++;
      while (i < trimmed.length) {
        const c = trimmed[i] ?? "";
        if (c === "\\" && i + 1 < trimmed.length) {
          const next = trimmed[i + 1] ?? "";
          out += next === "'" ? "'" : `\\${next}`;
          i += 2;
          continue;
        }
        if (c === '"') {
          out += '\\"';
          i++;
          continue;
        }
        if (c === "'") {
          out += '"';
          i++;
          break;
        }
        out += c;
        i++;
      }
      continue;
    }
    out += ch;
    i++;
  }
  try {
    const parsed: unknown = JSON.parse(out);
    if (isPlainRecord(parsed)) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

function scanDslCalls(block: string): Array<{ readonly method: string; readonly argStr: string }> {
  const results: Array<{ readonly method: string; readonly argStr: string }> = [];
  const headRe = /_\.([a-zA-Z][a-zA-Z0-9_]{0,31})\s*\(/g;
  let pos = 0;
  while (pos < block.length) {
    headRe.lastIndex = pos;
    const m = headRe.exec(block);
    if (!m) break;
    const method = m[1] ?? "";
    const argStart = headRe.lastIndex;
    let i = argStart;
    let depth = 1;
    let quote: "'" | '"' | null = null;
    while (i < block.length && depth > 0) {
      const ch = block[i] ?? "";
      if (quote !== null) {
        if (ch === "\\" && i + 1 < block.length) {
          i += 2;
          continue;
        }
        if (ch === quote) quote = null;
      } else if (ch === "'" || ch === '"') {
        quote = ch;
      } else if (ch === "(") {
        depth++;
      } else if (ch === ")") {
        depth--;
      }
      i++;
    }
    if (depth === 0) {
      results.push({ method, argStr: block.slice(argStart, i - 1) });
      pos = i;
    } else {
      break;
    }
  }
  return results;
}

export function parseUpdateVariableCalls(text: string): DslExtractResult {
  const { found, block } = extractUpdateVariableBlock(text);
  if (!found) {
    return { found: false, rawBlock: "", calls: [] };
  }
  if (block.length === 0) {
    return { found: true, rawBlock: "", calls: [] };
  }

  const calls: ParsedDslCall[] = [];
  for (const { method, argStr } of scanDslCalls(block)) {
    const args = splitTopLevelArgs(argStr);

    if (method === "set" && args.length >= 2) {
      const p = unquoteSingle(args[0] ?? "");
      const rawVal = (args[1] ?? "").trim();
      if (p) {
        if (rawVal.startsWith("{") && rawVal.endsWith("}")) {
          const obj = parseSimpleObjectLiteral(rawVal);
          if (obj) {
            calls.push({ method: "set", path: p, value: obj });
          }
        } else {
          const strVal = unquoteSingle(rawVal);
          if (strVal !== null) {
            calls.push({ method: "set", path: p, value: strVal });
          } else {
            const num = Number(rawVal);
            if (Number.isFinite(num)) {
              calls.push({ method: "set", path: p, value: num });
            }
          }
        }
      }
    } else if (method === "add" && args.length >= 2) {
      const p = unquoteSingle(args[0] ?? "");
      const num = Number(args[1] ?? "");
      if (p && Number.isFinite(num)) {
        calls.push({ method: "add", path: p, delta: num });
      }
    } else if (method === "unset" && args.length >= 1) {
      const p = unquoteSingle(args[0] ?? "");
      if (p) {
        calls.push({ method: "unset", path: p });
      }
    } else if (method === "dmg" && args.length >= 1) {
      const num = Number(args[0] ?? "");
      const bypass = (args[1] ?? "").trim() === "true";
      if (Number.isFinite(num) && num >= 0) {
        calls.push({ method: "dmg", amount: num, bypassShield: bypass });
      }
    } else if (method === "heal" && args.length >= 1) {
      const num = Number(args[0] ?? "");
      if (Number.isFinite(num) && num >= 0) {
        calls.push({ method: "heal", amount: num });
      }
    } else if (method === "rest" && args.length >= 1) {
      const modeRaw = unquoteSingle(args[0] ?? "");
      if (modeRaw === "short" || modeRaw === "long") {
        const rollNum = args[1] !== undefined ? Number(args[1]) : Number.NaN;
        calls.push({
          method: "rest",
          mode: modeRaw,
          ...(Number.isFinite(rollNum) ? { roll: rollNum } : {}),
        });
      }
    } else if (method === "lore" && args.length >= 2) {
      const name = unquoteSingle(args[0] ?? "");
      const loreText = unquoteSingle(args[1] ?? "");
      if (name && loreText) {
        calls.push({ method: "lore", name, text: loreText });
      }
    } else if (
      method !== "set" &&
      method !== "add" &&
      method !== "unset" &&
      method !== "dmg" &&
      method !== "heal" &&
      method !== "rest" &&
      method !== "lore"
    ) {
      const parsedArgs: DslRouteArgValue[] = [];
      for (const rawArg of args) {
        const trimmed = rawArg.trim();
        if (trimmed === "true") {
          parsedArgs.push(true);
        } else if (trimmed === "false") {
          parsedArgs.push(false);
        } else if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
          const obj = parseSimpleObjectLiteral(trimmed);
          if (obj) parsedArgs.push(obj);
        } else {
          const strVal = unquoteSingle(trimmed);
          if (strVal !== null) {
            parsedArgs.push(strVal);
          } else {
            const num = Number(trimmed);
            if (Number.isFinite(num)) {
              parsedArgs.push(num);
            }
          }
        }
      }
      calls.push({ method: "custom", customMethod: method, args: parsedArgs });
    }
  }

  return { found: true, rawBlock: block, calls };
}

function mergeCustomDelta(
  target: Record<string, Record<string, unknown>>,
  pluginId: string,
  patch: Readonly<Record<string, unknown>>,
): void {
  const existing = target[pluginId] ?? {};
  target[pluginId] = { ...existing, ...patch };
}

function toDslRouteCall(call: ParsedDslCall): DslRouteCall {
  switch (call.method) {
    case "set":
      return { method: "set", path: call.path, args: [call.value] };
    case "add":
      return { method: "add", path: call.path, args: [call.delta] };
    case "unset":
      return { method: "unset", path: call.path, args: [] };
    case "dmg":
      return { method: "dmg", args: [call.amount, call.bypassShield] };
    case "heal":
      return { method: "heal", args: [call.amount] };
    case "rest":
      return {
        method: "rest",
        args: call.roll !== undefined ? [call.mode, call.roll] : [call.mode],
      };
    case "lore":
      return { method: "lore", args: [call.name, call.text] };
    case "custom":
      return { method: call.customMethod, args: call.args };
  }
}

/**
 * Compiles parsed `<UpdateVariable>` DSL calls into V2 plugin delta records
 * using caller-supplied `DslRouteHandler[]` routes.
 */
export function compileUpdateVariableDslToDeltas(
  text: string,
  customRoutes?: readonly DslRouteHandler[],
): {
  readonly found: boolean;
  readonly rawBlock: string;
  readonly deltas: Record<string, unknown>;
} {
  const extracted = parseUpdateVariableCalls(text);
  if (!extracted.found) {
    return { found: false, rawBlock: "", deltas: {} };
  }

  const routes = customRoutes ?? [];
  const deltas: Record<string, Record<string, unknown>> = {};
  if (routes.length === 0) {
    return { found: true, rawBlock: extracted.rawBlock, deltas };
  }

  const perCallRoutes = routes.filter((r) => !r.compileBatch);
  const batchRoutes = routes.filter((r) => typeof r.compileBatch === "function");
  const unmatchedForBatch: DslRouteCall[] = [];

  for (const parsed of extracted.calls) {
    const routeCall = toDslRouteCall(parsed);
    let handledByPerCall = false;

    for (const route of perCallRoutes) {
      const matchesMethod = route.methods !== undefined && route.methods.includes(routeCall.method);
      const matchesPrefix =
        routeCall.path !== undefined &&
        route.pathPrefixes !== undefined &&
        route.pathPrefixes.some((prefix) => routeCall.path!.startsWith(prefix));

      if (!matchesMethod && !matchesPrefix) {
        continue;
      }
      const translated = route.translate(routeCall);
      if (translated && Object.keys(translated).length > 0) {
        mergeCustomDelta(deltas, route.pluginId, translated);
        handledByPerCall = true;
      }
    }

    if (!handledByPerCall) {
      unmatchedForBatch.push(routeCall);
    }
  }

  if (batchRoutes.length > 0 && unmatchedForBatch.length > 0) {
    for (const route of batchRoutes) {
      const batchDelta = route.compileBatch?.(unmatchedForBatch);
      if (batchDelta && Object.keys(batchDelta).length > 0) {
        mergeCustomDelta(deltas, route.pluginId, batchDelta);
      }
    }
  }

  return { found: true, rawBlock: extracted.rawBlock, deltas };
}

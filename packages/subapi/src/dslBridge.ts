/**
 * Safe, zero-eval lexical parser & Delta bridge for native MVU v8.1.0
 * `<UpdateVariable>...</UpdateVariable>` DSL instructions.
 *
 * Allows verbatim legacy sub-API prompts (DEFAULT_CHARTER_PROMPT + UID=4/5/6)
 * to drive V2 deterministic plugins alongside JSON Delta mode.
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
  | { readonly method: "custom"; readonly customMethod: string; readonly args: readonly DslRouteArgValue[] };

export interface DslExtractResult {
  readonly found: boolean;
  readonly rawBlock: string;
  readonly calls: readonly ParsedDslCall[];
}

const UPDATE_VAR_RE = /<UpdateVariable\b[^>]*>([\s\S]*?)<\/UpdateVariable>/gi;

const VALID_ITEM_QUALITIES = new Set(["普通", "精良", "稀有", "史诗", "传说", "唯一"]);

export function extractUpdateVariableBlock(text: string): { readonly found: boolean; readonly block: string } {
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
  if ((q !== "'" && q !== "\"") || trimmed[trimmed.length - 1] !== q) {
    return null;
  }
  return trimmed.slice(1, -1);
}

function splitTopLevelArgs(argStr: string): string[] {
  const args: string[] = [];
  let cur = "";
  let quote: "'" | "\"" | null = null;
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
    if (ch === "'" || ch === "\"") {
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
    if (ch === "\"") {
      out += ch;
      i++;
      while (i < trimmed.length) {
        const c = trimmed[i] ?? "";
        out += c;
        i++;
        if (c === "\\" && i < trimmed.length) {
          out += trimmed[i] ?? "";
          i++;
        } else if (c === "\"") {
          break;
        }
      }
      continue;
    }
    if (ch === "'") {
      out += "\"";
      i++;
      while (i < trimmed.length) {
        const c = trimmed[i] ?? "";
        if (c === "\\" && i + 1 < trimmed.length) {
          const next = trimmed[i + 1] ?? "";
          out += next === "'" ? "'" : `\\${next}`;
          i += 2;
          continue;
        }
        if (c === "\"") {
          out += "\\\"";
          i++;
          continue;
        }
        if (c === "'") {
          out += "\"";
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
    let quote: "'" | "\"" | null = null;
    while (i < block.length && depth > 0) {
      const ch = block[i] ?? "";
      if (quote !== null) {
        if (ch === "\\" && i + 1 < block.length) {
          i += 2;
          continue;
        }
        if (ch === quote) quote = null;
      } else if (ch === "'" || ch === "\"") {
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
          ...(Number.isFinite(rollNum) ? { roll: rollNum } : {})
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

function parseTaskClockText(raw: string): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  const progMatch = /进度[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(raw);
  if (progMatch) {
    out.progress = Number.parseInt(progMatch[1] ?? "0", 10);
    out.maxProgress = Math.max(1, Number.parseInt(progMatch[2] ?? "3", 10));
  }
  const riskMatch = /风险[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(raw);
  if (riskMatch) {
    out.risk = Number.parseInt(riskMatch[1] ?? "0", 10);
    out.maxRisk = Math.max(1, Number.parseInt(riskMatch[2] ?? "3", 10));
  }
  const segments = raw
    .split("|")
    .map(s => s.trim())
    .filter(s => s.length > 0 && !/^(?:进度|风险)[:：]/.test(s));
  if (segments.length > 0) {
    out.note = segments.join(" | ").slice(0, 160);
  }
  return out;
}

function parseRolePipeText(raw: string): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  const parts = raw
    .split("|")
    .map(s => s.trim())
    .filter(s => s.length > 0);
  for (const part of parts) {
    if (part === "友方" || part === "敌方" || part === "中立") {
      out.camp = part;
      continue;
    }
    const affMatch = /^好感[:：]\s*(-?\d+)$/.exec(part);
    if (affMatch) {
      out.affinity = Number.parseInt(affMatch[1] ?? "0", 10);
      continue;
    }
    const statusMatch = /^状态[:：]\s*(.+)$/.exec(part);
    if (statusMatch && statusMatch[1]) {
      out.status = statusMatch[1].trim().slice(0, 120);
      continue;
    }
    const hpMatch = /HP[:：]?\s*(\d+)\s*\/\s*(\d+)/i.exec(part);
    if (hpMatch) {
      out.hpCurrent = Number.parseInt(hpMatch[1] ?? "0", 10);
      out.hpMax = Math.max(1, Number.parseInt(hpMatch[2] ?? "1", 10));
      out.panel = part.slice(0, 80);
      continue;
    }
    if (!out.panel) {
      out.panel = part.slice(0, 80);
    }
  }
  return out;
}

function parseArtifactCodexText(raw: string): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  const parts = raw
    .split("|")
    .map(s => s.trim())
    .filter(s => s.length > 0);
  const effectParts: string[] = [];
  for (const part of parts) {
    if (VALID_ITEM_QUALITIES.has(part)) {
      out.quality = part;
      continue;
    }
    const chargeMatch = /^(?:充能|耐久|充能或耐久)[:：]\s*(\d+)\s*\/\s*(\d+)$/.exec(part);
    if (chargeMatch) {
      out.charges = Number.parseInt(chargeMatch[1] ?? "0", 10);
      out.maxCharges = Math.max(0, Number.parseInt(chargeMatch[2] ?? "0", 10));
      continue;
    }
    effectParts.push(part);
  }
  const rest = effectParts.join(" | ").trim();
  if (rest.length > 0) {
    const bracketRe = /\[([^\]]+)\]/g;
    const brackets: string[] = [];
    let m = bracketRe.exec(rest);
    while (m !== null) {
      if (m[1]) brackets.push(m[1].trim());
      m = bracketRe.exec(rest);
    }
    if (brackets.length >= 1 && brackets[0]) {
      out.actionCost = brackets[0].slice(0, 60);
    }
    if (brackets.length >= 2 && brackets[1]) {
      const tags = brackets[1]
        .split(/[/、,]/)
        .map(t => t.trim())
        .filter(t => t.length > 0)
        .slice(0, 6);
      if (tags.length > 0) {
        out.orthogonalTags = tags;
      }
    }
    const strippedEffect = rest.replace(/\[[^\]]+\]/g, "").trim();
    out.effect = (strippedEffect.length > 0 ? strippedEffect : rest).slice(0, 200);
  }
  return out;
}

function parseCombatUnitPipeText(raw: string): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  const countMatch = /数量[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(raw);
  if (countMatch) {
    out.count = Number.parseInt(countMatch[1] ?? "1", 10);
    out.maxCount = Math.max(1, Number.parseInt(countMatch[2] ?? "1", 10));
  }
  const hpMatch = /HP[:：]?\s*(\d+)\s*\/\s*(\d+)/i.exec(raw);
  if (hpMatch) {
    out.hp = Number.parseInt(hpMatch[1] ?? "0", 10);
    out.maxHp = Math.max(1, Number.parseInt(hpMatch[2] ?? "1", 10));
  }
  const acMatch = /AC[:：]?\s*(\d+)/i.exec(raw);
  if (acMatch) {
    out.ac = Number.parseInt(acMatch[1] ?? "10", 10);
  }
  const dcMatch = /(?:异常)?DC[:：]?\s*(\d+)/i.exec(raw);
  if (dcMatch) {
    out.dc = Number.parseInt(dcMatch[1] ?? "10", 10);
  }
  const actionMatch = /动作[:：]\s*([^|]+)/.exec(raw);
  if (actionMatch && actionMatch[1]) {
    out.action = actionMatch[1].trim().slice(0, 140);
  }
  const statusMatch = /状态[:：]\s*([^|]+)/.exec(raw);
  if (statusMatch && statusMatch[1]) {
    const statusText = statusMatch[1].trim().slice(0, 100);
    out.status = statusText;
    if (statusText.includes("造物") || statusText.includes("召唤")) {
      out.isConstruct = true;
    }
  }
  return out;
}

function parseEncounterObject(obj: Readonly<Record<string, unknown>>): Record<string, unknown> {
  const keys = Object.keys(obj);
  if (keys.length === 0) {
    return { clear: true };
  }
  const enc: Record<string, unknown> = { active: true };
  const roundRaw = obj["回合"];
  if (typeof roundRaw === "string") {
    const rNum = /R?(\d+)/i.exec(roundRaw);
    if (rNum) {
      enc.round = Number.parseInt(rNum[1] ?? "1", 10);
    }
    if (roundRaw.includes("我方")) {
      enc.initiativeOwner = "player";
    } else if (roundRaw.includes("敌方")) {
      enc.initiativeOwner = "enemy";
    }
  } else if (typeof roundRaw === "number" && Number.isFinite(roundRaw)) {
    enc.round = Math.max(0, Math.round(roundRaw));
  }

  const alliesRaw = obj["友方"];
  if (typeof alliesRaw === "object" && alliesRaw !== null && !Array.isArray(alliesRaw)) {
    const alliesSet: Record<string, Record<string, unknown>> = {};
    for (const [name, val] of Object.entries(alliesRaw as Record<string, unknown>)) {
      if (typeof val === "string") {
        alliesSet[name] = parseCombatUnitPipeText(val);
      }
    }
    if (Object.keys(alliesSet).length > 0) {
      enc.alliesSet = alliesSet;
    }
  }

  const enemiesRaw = obj["敌方"];
  if (typeof enemiesRaw === "object" && enemiesRaw !== null && !Array.isArray(enemiesRaw)) {
    const enemiesSet: Record<string, Record<string, unknown>> = {};
    for (const [name, val] of Object.entries(enemiesRaw as Record<string, unknown>)) {
      if (typeof val === "string") {
        enemiesSet[name] = parseCombatUnitPipeText(val);
      }
    }
    if (Object.keys(enemiesSet).length > 0) {
      enc.enemiesSet = enemiesSet;
    }
  }

  return enc;
}

/**
 * Compiles parsed native `<UpdateVariable>` DSL calls into standard V2 plugin
 * delta records (`mvu-base`, `d20-combat`, `items-economy`, `atlas`).
 */
function mergeCustomDelta(
  target: Record<string, Record<string, unknown>>,
  pluginId: string,
  patch: Readonly<Record<string, unknown>>
): void {
  const existing = target[pluginId] ?? {};
  target[pluginId] = { ...existing, ...patch };
}

export function compileUpdateVariableDslToDeltas(
  text: string,
  customRoutes?: readonly DslRouteHandler[]
): { readonly found: boolean; readonly rawBlock: string; readonly deltas: Record<string, unknown> } {
  const extracted = parseUpdateVariableCalls(text);
  if (!extracted.found) {
    return { found: false, rawBlock: "", deltas: {} };
  }

  const mvuBase: Record<string, unknown> = {};
  const mvuEnv: Record<string, string> = {};
  const baselineMeters: Record<string, Record<string, number>> = {};
  const buffsSet: Record<string, string | null> = {};
  const tasksSet: Record<string, Record<string, unknown> | null> = {};
  const rolesSet: Record<string, Record<string, unknown> | null> = {};
  const skillsSet: Record<string, string | null> = {};
  const loreAdd: Array<{ readonly name: string; readonly text: string }> = [];

  const d20Combat: Record<string, unknown> = {};
  const encounterAllies: Record<string, Record<string, unknown> | null> = {};
  const encounterEnemies: Record<string, Record<string, unknown> | null> = {};
  let encounterPatch: Record<string, unknown> | null = null;

  const itemsEcon: Record<string, unknown> = {};
  const inventoryAdd: Record<string, number> = {};
  const artifactCodexSet: Record<string, Record<string, unknown> | null> = {};

  const atlas: Record<string, unknown> = {};
  const customDeltas: Record<string, Record<string, unknown>> = {};
  const routes = customRoutes ?? [];

  const ensureEncounterPatch = (): Record<string, unknown> => {
    if (!encounterPatch) {
      encounterPatch = {};
    }
    return encounterPatch;
  };

  for (const call of extracted.calls) {
    if (call.method === "custom") {
      for (const route of routes) {
        if (route.methods && route.methods.includes(call.customMethod)) {
          const routeCall: DslRouteCall = {
            method: call.customMethod,
            args: call.args
          };
          const translated = route.translate(routeCall);
          if (translated && Object.keys(translated).length > 0) {
            mergeCustomDelta(customDeltas, route.pluginId, translated);
          }
        }
      }
      continue;
    }

    if (
      routes.length > 0 &&
      (call.method === "set" || call.method === "add" || call.method === "unset")
    ) {
      let handledByCustom = false;
      for (const route of routes) {
        if (
          route.pathPrefixes &&
          route.pathPrefixes.some(prefix => call.path.startsWith(prefix))
        ) {
          const routeCall: DslRouteCall = {
            method: call.method,
            path: call.path,
            args:
              call.method === "set"
                ? [call.value]
                : call.method === "add"
                  ? [call.delta]
                  : []
          };
          const translated = route.translate(routeCall);
          if (translated && Object.keys(translated).length > 0) {
            mergeCustomDelta(customDeltas, route.pluginId, translated);
            handledByCustom = true;
          }
        }
      }
      if (handledByCustom) {
        continue;
      }
    }
    if (call.method === "dmg") {
      const prev = typeof d20Combat.damage === "number" ? d20Combat.damage : 0;
      d20Combat.damage = prev + call.amount;
      if (call.bypassShield) d20Combat.bypassShield = true;
      continue;
    }
    if (call.method === "heal") {
      const prev = typeof d20Combat.heal === "number" ? d20Combat.heal : 0;
      d20Combat.heal = prev + call.amount;
      continue;
    }
    if (call.method === "rest") {
      d20Combat.rest = {
        mode: call.mode,
        ...(call.roll !== undefined ? { explicitRoll: call.roll } : {})
      };
      continue;
    }
    if (call.method === "lore") {
      loreAdd.push({ name: call.name, text: call.text });
      continue;
    }

    const p = call.path;
    if (call.method === "set") {
      if (p === "环境.时间" && typeof call.value === "string") {
        mvuEnv.time = call.value;
        atlas.time = call.value;
      } else if (p === "环境.地点" && typeof call.value === "string") {
        mvuEnv.location = call.value;
        atlas.location = call.value;
      } else if (p === "环境.当前目标" && typeof call.value === "string") {
        mvuEnv.currentGoal = call.value;
      } else if (p === "环境.地点简记" && typeof call.value === "string") {
        mvuEnv.locationNote = call.value;
        atlas.locationSummary = call.value;
      } else if (p === "主角.金钱" && typeof call.value === "number") {
        mvuBase.goldSet = Math.max(0, Math.floor(call.value));
      } else if (
        (p === "主角.精力或法力" || p === "主角.精力" || p === "主角.法力") &&
        typeof call.value === "number"
      ) {
        d20Combat.mpSet = Math.max(0, Math.floor(call.value));
      } else if (p.startsWith("主角.") && p.endsWith("(底线)") && typeof call.value === "number") {
        const meterKey = p.slice("主角.".length);
        baselineMeters[meterKey] = {
          ...(baselineMeters[meterKey] ?? {}),
          current: Math.max(0, Math.round(call.value))
        };
      } else if (p === "主角.当前武器" && typeof call.value === "string") {
        itemsEcon.equippedWeapon = call.value;
        d20Combat.weapon = call.value;
      } else if (p === "主角.当前防具" && typeof call.value === "string") {
        itemsEcon.equippedArmor = call.value;
        d20Combat.armor = call.value;
      } else if (p.startsWith("状态Buff.") && typeof call.value === "string") {
        buffsSet[p.slice("状态Buff.".length)] = call.value;
      } else if (p.startsWith("任务.") && typeof call.value === "string") {
        tasksSet[p.slice("任务.".length)] = parseTaskClockText(call.value);
      } else if (p.startsWith("角色.") && typeof call.value === "string") {
        rolesSet[p.slice("角色.".length)] = parseRolePipeText(call.value);
      } else if (p.startsWith("技能.") && typeof call.value === "string") {
        skillsSet[p.slice("技能.".length)] = call.value;
      } else if (p.startsWith("器物志.") && typeof call.value === "string") {
        artifactCodexSet[p.slice("器物志.".length)] = parseArtifactCodexText(call.value);
      } else if (p === "战斗" && typeof call.value === "object") {
        const parsedEnc = parseEncounterObject(call.value);
        encounterPatch = { ...(encounterPatch ?? {}), ...parsedEnc };
      } else if (p.startsWith("战斗.敌方.") && typeof call.value === "string") {
        const name = p.slice("战斗.敌方.".length);
        if (name) {
          encounterEnemies[name] = parseCombatUnitPipeText(call.value);
        }
      } else if (p.startsWith("战斗.友方.") && typeof call.value === "string") {
        const name = p.slice("战斗.友方.".length);
        if (name) {
          encounterAllies[name] = parseCombatUnitPipeText(call.value);
        }
      }
    } else if (call.method === "add") {
      if (p === "主角.金钱") {
        const prev = typeof mvuBase.goldDelta === "number" ? mvuBase.goldDelta : 0;
        mvuBase.goldDelta = prev + call.delta;
      } else if (p === "主角.精力或法力" || p === "主角.精力" || p === "主角.法力") {
        const prev = typeof d20Combat.mpDelta === "number" ? d20Combat.mpDelta : 0;
        d20Combat.mpDelta = prev + call.delta;
      } else if (p === "主角.经验值" || p === "主角.经验") {
        const prev = typeof d20Combat.expDelta === "number" ? d20Combat.expDelta : 0;
        d20Combat.expDelta = Math.max(0, prev + call.delta);
      } else if (p.startsWith("主角.") && p.endsWith("(底线)")) {
        const meterKey = p.slice("主角.".length);
        const prev = baselineMeters[meterKey]?.delta ?? 0;
        baselineMeters[meterKey] = {
          ...(baselineMeters[meterKey] ?? {}),
          delta: prev + Math.round(call.delta)
        };
      } else if (p.startsWith("道具.")) {
        const itemKey = p.slice("道具.".length);
        inventoryAdd[itemKey] = (inventoryAdd[itemKey] ?? 0) + call.delta;
      }
    } else if (call.method === "unset") {
      if (p.startsWith("状态Buff.")) {
        buffsSet[p.slice("状态Buff.".length)] = null;
      } else if (p.startsWith("任务.")) {
        tasksSet[p.slice("任务.".length)] = null;
      } else if (p.startsWith("角色.")) {
        rolesSet[p.slice("角色.".length)] = null;
      } else if (p.startsWith("技能.")) {
        skillsSet[p.slice("技能.".length)] = null;
      } else if (p.startsWith("器物志.")) {
        artifactCodexSet[p.slice("器物志.".length)] = null;
      } else if (p.startsWith("战斗.友方.")) {
        const name = p.slice("战斗.友方.".length);
        if (name) {
          encounterAllies[name] = null;
        }
      } else if (p.startsWith("战斗.敌方.")) {
        const name = p.slice("战斗.敌方.".length);
        if (name) {
          encounterEnemies[name] = null;
        }
      }
    }
  }

  if (Object.keys(mvuEnv).length > 0) mvuBase.env = mvuEnv;
  if (Object.keys(baselineMeters).length > 0) mvuBase.baselineMeters = baselineMeters;
  if (Object.keys(buffsSet).length > 0) mvuBase.buffsSet = buffsSet;
  if (Object.keys(tasksSet).length > 0) mvuBase.tasksSet = tasksSet;
  if (Object.keys(rolesSet).length > 0) mvuBase.rolesSet = rolesSet;
  if (Object.keys(skillsSet).length > 0) mvuBase.skillsSet = skillsSet;
  if (loreAdd.length > 0) mvuBase.loreAdd = loreAdd;

  if (Object.keys(encounterAllies).length > 0) {
    const patch = ensureEncounterPatch();
    const existingAllies =
      typeof patch.alliesSet === "object" && patch.alliesSet !== null && !Array.isArray(patch.alliesSet)
        ? (patch.alliesSet as Record<string, unknown>)
        : {};
    patch.alliesSet = { ...existingAllies, ...encounterAllies };
  }
  if (Object.keys(encounterEnemies).length > 0) {
    const patch = ensureEncounterPatch();
    const existingEnemies =
      typeof patch.enemiesSet === "object" && patch.enemiesSet !== null && !Array.isArray(patch.enemiesSet)
        ? (patch.enemiesSet as Record<string, unknown>)
        : {};
    patch.enemiesSet = { ...existingEnemies, ...encounterEnemies };
  }
  if (encounterPatch) {
    d20Combat.encounter = encounterPatch;
  }

  if (Object.keys(inventoryAdd).length > 0) itemsEcon.inventoryAdd = inventoryAdd;
  if (Object.keys(artifactCodexSet).length > 0) itemsEcon.artifactCodexSet = artifactCodexSet;

  const deltas: Record<string, unknown> = {};
  if (Object.keys(mvuBase).length > 0) deltas["mvu-base"] = mvuBase;
  if (Object.keys(d20Combat).length > 0) deltas["d20-combat"] = d20Combat;
  if (Object.keys(itemsEcon).length > 0) deltas["items-economy"] = itemsEcon;
  if (Object.keys(atlas).length > 0) deltas["atlas"] = atlas;
  for (const [pluginId, patch] of Object.entries(customDeltas)) {
    const existing = deltas[pluginId];
    if (typeof existing === "object" && existing !== null && !Array.isArray(existing)) {
      deltas[pluginId] = { ...(existing as Record<string, unknown>), ...patch };
    } else {
      deltas[pluginId] = patch;
    }
  }

  return { found: true, rawBlock: extracted.rawBlock, deltas };
}

/**
 * Safe, zero-eval lexical parser & Delta bridge for native MVU v8.1.0
 * `<UpdateVariable>...</UpdateVariable>` DSL instructions.
 *
 * Allows verbatim legacy sub-API prompts (DEFAULT_CHARTER_PROMPT + UID=4/5/6)
 * to drive V2 deterministic plugins alongside JSON Delta mode.
 */

export type ParsedDslCall =
  | { readonly method: "set"; readonly path: string; readonly value: string | number | Record<string, never> }
  | { readonly method: "add"; readonly path: string; readonly delta: number }
  | { readonly method: "unset"; readonly path: string }
  | { readonly method: "dmg"; readonly amount: number; readonly bypassShield: boolean }
  | { readonly method: "heal"; readonly amount: number }
  | { readonly method: "rest"; readonly mode: "short" | "long"; readonly roll?: number }
  | { readonly method: "lore"; readonly name: string; readonly text: string };

export interface DslExtractResult {
  readonly found: boolean;
  readonly rawBlock: string;
  readonly calls: readonly ParsedDslCall[];
}

const UPDATE_VAR_RE = /<UpdateVariable\b[^>]*>([\s\S]*?)<\/UpdateVariable>/gi;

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

function scanDslCalls(block: string): Array<{ readonly method: string; readonly argStr: string }> {
  const results: Array<{ readonly method: string; readonly argStr: string }> = [];
  const headRe = /_\.(set|add|unset|dmg|heal|rest|lore)\s*\(/g;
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
        if (rawVal === "{}") {
          calls.push({ method: "set", path: p, value: {} });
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
    }
  }

  return { found: true, rawBlock: block, calls };
}

/**
 * Compiles parsed native `<UpdateVariable>` DSL calls into standard V2 plugin
 * delta records (`mvu-base`, `d20-combat`, `items-economy`, `atlas`).
 */
export function compileUpdateVariableDslToDeltas(
  text: string
): { readonly found: boolean; readonly rawBlock: string; readonly deltas: Record<string, unknown> } {
  const extracted = parseUpdateVariableCalls(text);
  if (!extracted.found) {
    return { found: false, rawBlock: "", deltas: {} };
  }

  const mvuBase: Record<string, unknown> = {};
  const mvuEnv: Record<string, string> = {};
  const buffsSet: Record<string, string | null> = {};
  const skillsSet: Record<string, string | null> = {};
  const loreAdd: Array<{ readonly name: string; readonly text: string }> = [];

  const d20Combat: Record<string, unknown> = {};
  const itemsEcon: Record<string, unknown> = {};
  const itemsDelta: Record<string, number> = {};
  const atlas: Record<string, unknown> = {};

  for (const call of extracted.calls) {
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
      d20Combat.rest = call.mode;
      if (call.roll !== undefined) d20Combat.restRoll = call.roll;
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
      } else if (p === "环境.地点" && typeof call.value === "string") {
        mvuEnv.location = call.value;
        atlas.location = call.value;
      } else if (p === "环境.当前目标" && typeof call.value === "string") {
        mvuEnv.currentGoal = call.value;
      } else if (p === "主角.金钱" && typeof call.value === "number") {
        mvuBase.goldSet = Math.max(0, Math.floor(call.value));
      } else if (p === "主角.当前武器" && typeof call.value === "string") {
        itemsEcon.equipWeapon = call.value;
      } else if (p === "主角.当前防具" && typeof call.value === "string") {
        itemsEcon.equipArmor = call.value;
      } else if (p.startsWith("状态Buff.") && typeof call.value === "string") {
        buffsSet[p.slice("状态Buff.".length)] = call.value;
      } else if (p.startsWith("技能.") && typeof call.value === "string") {
        skillsSet[p.slice("技能.".length)] = call.value;
      } else if (p === "战斗" && typeof call.value === "object") {
        d20Combat.encounter = { clear: true };
      }
    } else if (call.method === "add") {
      if (p === "主角.金钱") {
        const prev = typeof mvuBase.goldDelta === "number" ? mvuBase.goldDelta : 0;
        mvuBase.goldDelta = prev + call.delta;
      } else if (p.startsWith("道具.")) {
        const itemKey = p.slice("道具.".length);
        itemsDelta[itemKey] = (itemsDelta[itemKey] ?? 0) + call.delta;
      }
    } else if (call.method === "unset") {
      if (p.startsWith("状态Buff.")) {
        buffsSet[p.slice("状态Buff.".length)] = null;
      } else if (p.startsWith("技能.")) {
        skillsSet[p.slice("技能.".length)] = null;
      }
    }
  }

  if (Object.keys(mvuEnv).length > 0) mvuBase.env = mvuEnv;
  if (Object.keys(buffsSet).length > 0) mvuBase.buffsSet = buffsSet;
  if (Object.keys(skillsSet).length > 0) mvuBase.skillsSet = skillsSet;
  if (loreAdd.length > 0) mvuBase.loreAdd = loreAdd;
  if (Object.keys(itemsDelta).length > 0) itemsEcon.itemsDelta = itemsDelta;

  const deltas: Record<string, unknown> = {};
  if (Object.keys(mvuBase).length > 0) deltas["mvu-base"] = mvuBase;
  if (Object.keys(d20Combat).length > 0) deltas["d20-combat"] = d20Combat;
  if (Object.keys(itemsEcon).length > 0) deltas["items-economy"] = itemsEcon;
  if (Object.keys(atlas).length > 0) deltas["atlas"] = atlas;

  return { found: true, rawBlock: extracted.rawBlock, deltas };
}

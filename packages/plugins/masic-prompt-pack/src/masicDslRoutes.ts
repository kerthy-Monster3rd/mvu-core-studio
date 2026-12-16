/**
 * Masic v8.1.0 native `<UpdateVariable>` DSL route handlers.
 *
 * Extracted out of `@mvu/subapi` so the core Sub-API runtime remains 100%
 * genre-agnostic while preserving full Masic v8.1.0 DSL compatibility.
 */

import type { DslRouteCall, DslRouteHandler } from "@mvu/protocol";

const VALID_ITEM_QUALITIES = new Set(["普通", "精良", "稀有", "史诗", "传说", "唯一"]);

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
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
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && !/^(?:进度|风险)[:：]/.test(s));
  if (segments.length > 0) {
    out.note = segments.join(" | ").slice(0, 160);
  }
  return out;
}

function parseRolePipeText(raw: string): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  const parts = raw
    .split("|")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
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
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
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
        .map((t) => t.trim())
        .filter((t) => t.length > 0)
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

function compileMasicBatch(calls: readonly DslRouteCall[]): {
  readonly mvuBase: Record<string, unknown>;
  readonly d20Combat: Record<string, unknown>;
  readonly itemsEcon: Record<string, unknown>;
  readonly atlas: Record<string, unknown>;
} {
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

  const ensureEncounterPatch = (): Record<string, unknown> => {
    if (!encounterPatch) {
      encounterPatch = {};
    }
    return encounterPatch;
  };

  for (const call of calls) {
    if (call.method === "dmg") {
      const amount = typeof call.args[0] === "number" ? call.args[0] : 0;
      const bypassShield = call.args[1] === true;
      const prev = typeof d20Combat.damage === "number" ? d20Combat.damage : 0;
      d20Combat.damage = prev + amount;
      if (bypassShield) d20Combat.bypassShield = true;
      continue;
    }
    if (call.method === "heal") {
      const amount = typeof call.args[0] === "number" ? call.args[0] : 0;
      const prev = typeof d20Combat.heal === "number" ? d20Combat.heal : 0;
      d20Combat.heal = prev + amount;
      continue;
    }
    if (call.method === "rest") {
      const mode = call.args[0] === "long" ? "long" : "short";
      const roll = typeof call.args[1] === "number" ? call.args[1] : undefined;
      d20Combat.rest = {
        mode,
        ...(roll !== undefined ? { explicitRoll: roll } : {}),
      };
      continue;
    }
    if (call.method === "lore") {
      const name = typeof call.args[0] === "string" ? call.args[0] : "";
      const text = typeof call.args[1] === "string" ? call.args[1] : "";
      if (name && text) {
        loreAdd.push({ name, text });
      }
      continue;
    }

    const p = call.path ?? "";
    const val = call.args[0];

    if (call.method === "set") {
      if (p === "环境.时间" && typeof val === "string") {
        mvuEnv.time = val;
        atlas.time = val;
      } else if (p === "环境.地点" && typeof val === "string") {
        mvuEnv.location = val;
        atlas.location = val;
      } else if (p === "环境.当前目标" && typeof val === "string") {
        mvuEnv.currentGoal = val;
      } else if (p === "环境.地点简记" && typeof val === "string") {
        mvuEnv.locationNote = val;
        atlas.locationSummary = val;
      } else if (p === "主角.金钱" && typeof val === "number") {
        mvuBase.goldSet = Math.max(0, Math.floor(val));
      } else if (
        (p === "主角.精力或法力" || p === "主角.精力" || p === "主角.法力") &&
        typeof val === "number"
      ) {
        d20Combat.mpSet = Math.max(0, Math.floor(val));
      } else if (p.startsWith("主角.") && p.endsWith("(底线)") && typeof val === "number") {
        const meterKey = p.slice("主角.".length);
        baselineMeters[meterKey] = {
          ...(baselineMeters[meterKey] ?? {}),
          current: Math.max(0, Math.round(val)),
        };
      } else if (p === "主角.当前武器" && typeof val === "string") {
        itemsEcon.equippedWeapon = val;
        d20Combat.weapon = val;
      } else if (p === "主角.当前防具" && typeof val === "string") {
        itemsEcon.equippedArmor = val;
        d20Combat.armor = val;
      } else if (p.startsWith("状态Buff.") && typeof val === "string") {
        buffsSet[p.slice("状态Buff.".length)] = val;
      } else if (p.startsWith("任务.") && typeof val === "string") {
        tasksSet[p.slice("任务.".length)] = parseTaskClockText(val);
      } else if (p.startsWith("角色.") && typeof val === "string") {
        rolesSet[p.slice("角色.".length)] = parseRolePipeText(val);
      } else if (p.startsWith("技能.") && typeof val === "string") {
        skillsSet[p.slice("技能.".length)] = val;
      } else if (p.startsWith("器物志.") && typeof val === "string") {
        artifactCodexSet[p.slice("器物志.".length)] = parseArtifactCodexText(val);
      } else if (p === "战斗" && isPlainRecord(val)) {
        const parsedEnc = parseEncounterObject(val);
        encounterPatch = { ...(encounterPatch ?? {}), ...parsedEnc };
      } else if (p.startsWith("战斗.敌方.") && typeof val === "string") {
        const name = p.slice("战斗.敌方.".length);
        if (name) {
          encounterEnemies[name] = parseCombatUnitPipeText(val);
        }
      } else if (p.startsWith("战斗.友方.") && typeof val === "string") {
        const name = p.slice("战斗.友方.".length);
        if (name) {
          encounterAllies[name] = parseCombatUnitPipeText(val);
        }
      }
    } else if (call.method === "add" && typeof val === "number") {
      if (p === "主角.金钱") {
        const prev = typeof mvuBase.goldDelta === "number" ? mvuBase.goldDelta : 0;
        mvuBase.goldDelta = prev + val;
      } else if (p === "主角.精力或法力" || p === "主角.精力" || p === "主角.法力") {
        const prev = typeof d20Combat.mpDelta === "number" ? d20Combat.mpDelta : 0;
        d20Combat.mpDelta = prev + val;
      } else if (p === "主角.经验值" || p === "主角.经验") {
        const prev = typeof d20Combat.expDelta === "number" ? d20Combat.expDelta : 0;
        d20Combat.expDelta = Math.max(0, prev + val);
      } else if (p.startsWith("主角.") && p.endsWith("(底线)")) {
        const meterKey = p.slice("主角.".length);
        const prev = baselineMeters[meterKey]?.delta ?? 0;
        baselineMeters[meterKey] = {
          ...(baselineMeters[meterKey] ?? {}),
          delta: prev + Math.round(val),
        };
      } else if (p.startsWith("道具.")) {
        const itemKey = p.slice("道具.".length);
        inventoryAdd[itemKey] = (inventoryAdd[itemKey] ?? 0) + val;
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
    const existingAllies = isPlainRecord(patch.alliesSet) ? patch.alliesSet : {};
    patch.alliesSet = { ...existingAllies, ...encounterAllies };
  }
  if (Object.keys(encounterEnemies).length > 0) {
    const patch = ensureEncounterPatch();
    const existingEnemies = isPlainRecord(patch.enemiesSet) ? patch.enemiesSet : {};
    patch.enemiesSet = { ...existingEnemies, ...encounterEnemies };
  }
  if (encounterPatch) {
    d20Combat.encounter = encounterPatch;
  }

  if (Object.keys(inventoryAdd).length > 0) itemsEcon.inventoryAdd = inventoryAdd;
  if (Object.keys(artifactCodexSet).length > 0) itemsEcon.artifactCodexSet = artifactCodexSet;

  return { mvuBase, d20Combat, itemsEcon, atlas };
}

export function createMasicDslRoutes(): readonly DslRouteHandler[] {
  return [
    {
      pluginId: "mvu-base",
      translate: () => null,
      compileBatch: (calls) => {
        const { mvuBase } = compileMasicBatch(calls);
        return Object.keys(mvuBase).length > 0 ? mvuBase : null;
      },
    },
    {
      pluginId: "d20-combat",
      translate: () => null,
      compileBatch: (calls) => {
        const { d20Combat } = compileMasicBatch(calls);
        return Object.keys(d20Combat).length > 0 ? d20Combat : null;
      },
    },
    {
      pluginId: "items-economy",
      translate: () => null,
      compileBatch: (calls) => {
        const { itemsEcon } = compileMasicBatch(calls);
        return Object.keys(itemsEcon).length > 0 ? itemsEcon : null;
      },
    },
    {
      pluginId: "atlas",
      translate: () => null,
      compileBatch: (calls) => {
        const { atlas } = compileMasicBatch(calls);
        return Object.keys(atlas).length > 0 ? atlas : null;
      },
    },
  ];
}

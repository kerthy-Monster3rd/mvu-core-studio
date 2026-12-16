function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Translates a parsed legacy `[InitVar]` JSON object into deterministic Masic V2
 * plugin deltas (`mvu-base`, `d20-combat`, `items-economy`, `atlas`) for
 * zero-overwrite floor-0 seeding.
 */
export function translateMasicInitSeed(
  initVar: Readonly<Record<string, unknown>>,
): Readonly<Record<string, unknown>> {
  const mvuBase: Record<string, unknown> = {};
  const mvuEnv: Record<string, string> = {};
  const baselineMeters: Record<string, Record<string, number>> = {};
  const d20Combat: Record<string, unknown> = {};
  const itemsEcon: Record<string, unknown> = {};
  const atlas: Record<string, unknown> = {};

  const envObj = initVar["环境"];
  if (isPlainRecord(envObj)) {
    if (typeof envObj["时间"] === "string" && envObj["时间"].trim()) {
      mvuEnv.time = envObj["时间"].trim();
      atlas.time = envObj["时间"].trim();
    }
    if (typeof envObj["地点"] === "string" && envObj["地点"].trim()) {
      mvuEnv.location = envObj["地点"].trim();
      atlas.location = envObj["地点"].trim();
    }
    if (typeof envObj["当前目标"] === "string" && envObj["当前目标"].trim()) {
      mvuEnv.currentGoal = envObj["当前目标"].trim();
    }
    if (typeof envObj["地点简记"] === "string" && envObj["地点简记"].trim()) {
      mvuEnv.locationNote = envObj["地点简记"].trim();
      atlas.locationSummary = envObj["地点简记"].trim();
    }
  }

  const heroObj = initVar["主角"];
  if (isPlainRecord(heroObj)) {
    if (typeof heroObj["金钱"] === "number" && Number.isFinite(heroObj["金钱"])) {
      mvuBase.goldSet = Math.max(0, Math.floor(heroObj["金钱"]));
    }
    const mpVal = heroObj["精力或法力"] ?? heroObj["精力"] ?? heroObj["法力"];
    if (typeof mpVal === "number" && Number.isFinite(mpVal)) {
      d20Combat.mpSet = Math.max(0, Math.floor(mpVal));
    }
    if (typeof heroObj["当前武器"] === "string" && heroObj["当前武器"].trim()) {
      itemsEcon.equippedWeapon = heroObj["当前武器"].trim();
      d20Combat.weapon = heroObj["当前武器"].trim();
    }
    if (typeof heroObj["当前防具"] === "string" && heroObj["当前防具"].trim()) {
      itemsEcon.equippedArmor = heroObj["当前防具"].trim();
      d20Combat.armor = heroObj["当前防具"].trim();
    }
    for (const [k, v] of Object.entries(heroObj)) {
      if (k.endsWith("(底线)") && typeof v === "number" && Number.isFinite(v)) {
        baselineMeters[k] = { current: Math.max(0, Math.round(v)) };
      }
    }
  }

  const invObj = initVar["道具"];
  if (isPlainRecord(invObj)) {
    const inventorySet: Record<string, number> = {};
    for (const [itemName, qty] of Object.entries(invObj)) {
      if (typeof qty === "number" && Number.isFinite(qty) && qty > 0) {
        inventorySet[itemName] = Math.floor(qty);
      }
    }
    if (Object.keys(inventorySet).length > 0) {
      itemsEcon.inventorySet = inventorySet;
    }
  }

  const buffsObj = initVar["状态Buff"];
  if (isPlainRecord(buffsObj)) {
    const buffsSet: Record<string, string> = {};
    for (const [k, v] of Object.entries(buffsObj)) {
      if (typeof v === "string" && v.trim()) {
        buffsSet[k] = v.trim();
      }
    }
    if (Object.keys(buffsSet).length > 0) {
      mvuBase.buffsSet = buffsSet;
    }
  }

  const skillsObj = initVar["技能"];
  if (isPlainRecord(skillsObj)) {
    const skillsSet: Record<string, string> = {};
    for (const [k, v] of Object.entries(skillsObj)) {
      if (typeof v === "string" && v.trim()) {
        skillsSet[k] = v.trim();
      }
    }
    if (Object.keys(skillsSet).length > 0) {
      mvuBase.skillsSet = skillsSet;
    }
  }

  if (Object.keys(mvuEnv).length > 0) mvuBase.env = mvuEnv;
  if (Object.keys(baselineMeters).length > 0) mvuBase.baselineMeters = baselineMeters;

  const deltas: Record<string, unknown> = {};
  if (Object.keys(mvuBase).length > 0) deltas["mvu-base"] = mvuBase;
  if (Object.keys(d20Combat).length > 0) deltas["d20-combat"] = d20Combat;
  if (Object.keys(itemsEcon).length > 0) deltas["items-economy"] = itemsEcon;
  if (Object.keys(atlas).length > 0) deltas["atlas"] = atlas;
  return deltas;
}

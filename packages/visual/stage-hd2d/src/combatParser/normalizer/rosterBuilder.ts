import { safeInt } from "@mvu/pixel-core";
import { parseCombatUnitPipe } from "../rawTextParser.js";
import type { CombatSceneActorInput, CombatUnit, RawFightStatus } from "../types.js";
import type { NormalizerContext } from "./contextResolver.js";

export interface CombatRosterResult {
  readonly allies: CombatUnit[];
  readonly foes: CombatUnit[];
  readonly parsedStatuses: readonly RawFightStatus[];
  readonly hasLiveStat: boolean;
}

export function buildCombatRoster(ctx: NormalizerContext): CombatRosterResult {
  const {
    kernel: K,
    hooks,
    input,
    rawParsed,
    scene,
    heroObj,
    roleMap,
    prevRoleMap,
    combatFoesObj,
    combatAlliesObj,
    curBuffs,
    geneSeed,
  } = ctx;

  const parsedStatuses: readonly RawFightStatus[] = Array.isArray(rawParsed.statuses)
    ? rawParsed.statuses
    : [];
  const allyStatuses = parsedStatuses.filter((s) => s.side === "ally");
  const foeStatuses = parsedStatuses.filter((s) => s.side === "foe");
  const sceneActors: readonly CombatSceneActorInput[] = Array.isArray(scene.actors)
    ? scene.actors
    : [];
  const allies: CombatUnit[] = [];
  const foes: CombatUnit[] = [];
  const addedAlly = new Set<string>();
  const addedFoe = new Set<string>();
  const hasLiveStat =
    Object.keys(heroObj).length > 0 ||
    Object.keys(combatFoesObj).length > 0 ||
    Object.keys(combatAlliesObj).length > 0;

  if (sceneActors.length > 0 && !input.rawFightText && !hasLiveStat) {
    for (const sa of sceneActors) {
      const stHit =
        (sa.side === "ally" ? allyStatuses : foeStatuses).find(
          (st) => sa.name && (st.actorName || st.name) === sa.name,
        ) || (sa.id === "hero" ? (allyStatuses[0] ?? null) : null);
      const u = parseCombatUnitPipe(
        K,
        hooks,
        sa.name || stHit?.actorName || stHit?.name || (sa.side === "ally" ? "主角" : "敌影"),
        "",
        sa.side,
        {
          id: sa.id,
          isHero: sa.id === "hero",
          isSwarm: sa.isSwarm || sa.sprite === "swarm",
          swarmProfile: sa.swarmProfile,
          isSentient: sa.isSentient,
          sizeClass: sa.sizeClass,
          altitude: sa.altitude,
          countCur: sa.countCur,
          countMax: sa.countMax,
          fallbackHp:
            sa.hp ??
            stHit?.hp ??
            Math.round((sa.maxHp || stHit?.maxHp || 40) * ((sa.hpPct ?? 100) / 100)),
          fallbackMaxHp: sa.maxHp || stHit?.maxHp || 40,
          fallbackAc: sa.ac,
          fallbackTag: sa.tag || stHit?.tag || "",
          heroShield: sa.shield || 0,
          fallbackShield: sa.shield || 0,
          heroVehicle: sa.vehicle || 0,
          fallbackVehicle: sa.vehicle || 0,
          weaponText: sa.id === "hero" ? input.heroWeapon || sa.weapon || "" : sa.weapon || "",
          seedSalt: geneSeed,
        },
      );
      if (sa.side === "ally" && allies.length < 3) allies.push(u);
      else if (sa.side === "foe" && foes.length < 3) foes.push(u);
    }
  } else {
    const firstAllyStatus = allyStatuses[0];
    const heroName = String(
      heroObj.姓名 || firstAllyStatus?.actorName || firstAllyStatus?.name || "主角",
    ).trim();
    addedAlly.add(heroName);
    addedAlly.add("主角");
    const heroBaselineLow = Object.entries(heroObj).some(([k, v]) => {
      if (!/底线/.test(k)) return false;
      const m = String(v ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
      return m ? safeInt(m[1], 1) / Math.max(1, safeInt(m[2], 1)) <= 0.3 : false;
    });
    const heroBuffStatusStr = curBuffs.debuffs
      .map((d) => (d.dotPerTurn > 0 ? `${d.name}-${d.dotPerTurn}/轮` : d.name))
      .join("·");
    const heroMergedTag = [firstAllyStatus?.tag || "", heroBuffStatusStr].filter(Boolean).join("·");
    allies.push(
      parseCombatUnitPipe(K, hooks, heroName, "", "ally", {
        id: "hero",
        isHero: true,
        fallbackHp: heroObj.生命值 ?? firstAllyStatus?.hp ?? 24,
        fallbackMaxHp: heroObj.最大生命值 ?? firstAllyStatus?.maxHp ?? 24,
        fallbackAc: safeInt(heroObj.护甲等级AC, 13) + curBuffs.acBonus,
        fallbackDc: safeInt(heroObj.异常DC, 12) + curBuffs.dcBonus,
        fallbackTag: heroMergedTag,
        heroShield: curBuffs.shieldPoints,
        heroVehicle: curBuffs.vehiclePoints,
        weaponText: String(heroObj.当前武器 || ""),
        armorText: String(heroObj.当前防具 || ""),
        roleEntry: String(heroObj.职业与等级 || ""),
        hasDebuff: curBuffs.debuffs.length > 0,
        baselineLow: heroBaselineLow,
        seedSalt: geneSeed,
      }),
    );
    for (const [nm, pipe] of Object.entries(combatAlliesObj)) {
      if (allies.length >= 3 || addedAlly.has(nm)) continue;
      addedAlly.add(nm);
      allies.push(
        parseCombatUnitPipe(K, hooks, nm, pipe, "ally", {
          id: `ally_${allies.length}`,
          roleEntry: String(roleMap[nm] ?? prevRoleMap[nm] ?? ""),
          hasRolesRoot: Object.keys(roleMap).length + Object.keys(prevRoleMap).length > 0,
          seedSalt: geneSeed,
        }),
      );
    }
    for (const st of allyStatuses.slice(1)) {
      const stName = st.actorName || st.name || "";
      if (!stName || allies.length >= 3 || addedAlly.has(stName)) continue;
      addedAlly.add(stName);
      allies.push(
        parseCombatUnitPipe(K, hooks, stName, "", "ally", {
          id: `ally_${allies.length}`,
          fallbackHp: st.hp,
          fallbackMaxHp: st.maxHp,
          fallbackTag: st.tag,
          roleEntry: String(roleMap[stName] ?? prevRoleMap[stName] ?? ""),
          seedSalt: geneSeed,
        }),
      );
    }
    for (const [nm, pipe] of Object.entries(combatFoesObj)) {
      if (foes.length >= 3 || addedFoe.has(nm)) continue;
      addedFoe.add(nm);
      foes.push(
        parseCombatUnitPipe(K, hooks, nm, pipe, "foe", {
          id: `foe_${foes.length}`,
          roleEntry: String(roleMap[nm] ?? ""),
          seedSalt: geneSeed,
        }),
      );
    }
    for (const st of foeStatuses) {
      const stName = st.actorName || st.name || "";
      if (!stName || foes.length >= 3 || addedFoe.has(stName)) continue;
      addedFoe.add(stName);
      foes.push(
        parseCombatUnitPipe(K, hooks, stName, "", "foe", {
          id: `foe_${foes.length}`,
          fallbackHp: st.hp,
          fallbackMaxHp: st.maxHp,
          fallbackTag: st.tag,
          roleEntry: String(roleMap[stName] ?? ""),
          seedSalt: geneSeed,
        }),
      );
    }
  }
  if (!allies.length)
    allies.push(
      parseCombatUnitPipe(K, hooks, "主角", "", "ally", {
        id: "hero",
        isHero: true,
        seedSalt: geneSeed,
      }),
    );
  if (!foes.length)
    foes.push(
      parseCombatUnitPipe(K, hooks, "敌影", "", "foe", { id: "foe_0", seedSalt: geneSeed }),
    );

  return { allies, foes, parsedStatuses, hasLiveStat };
}

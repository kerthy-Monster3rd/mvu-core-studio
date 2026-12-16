import type { ParsedRollFormula, WorldAdapterRegistry } from "@mvu/pixel-core";
import {
  inferBiomeAndAtmo,
  parseBuffPool,
  parseDamageBreakdown,
  parseRollFormula,
  safeInt,
  stripItemName,
} from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../types.js";
import { DEFAULT_INTENSITY_PROFILE, INTENSITY_PROFILES, PARSER_VER } from "./dictionaries.js";
import {
  calcLiveSwarmCount,
  parseCombatUnitPipe,
  parseRawFightBlock,
  parseRoundHeader,
} from "./rawTextParser.js";
import {
  detectWorldDomain,
  findWeaponVariantOwner,
  parseItemProfile,
  resolveSemantics,
  resolveWeaponVariant,
} from "./resolvers.js";
import type {
  ActionTopology,
  CombatDefenseEvent,
  CombatHazardInstance,
  CombatOrthoTags,
  CombatParserHooks,
  CombatSceneActorInput,
  CombatSceneBeatInput,
  CombatSceneInput,
  CombatSceneOverrideInput,
  CombatStep,
  CombatUnit,
  CombatUnitSide,
  CombatUnitSnapshot,
  CombatWorldDomain,
  CombatWorldDomainInfo,
  CombatWorldEnvelope,
  ParsedCombatScene,
  RawFightAction,
  RawFightBlock,
  RawFightStatus,
  ResolvedWeaponVariant,
} from "./types.js";

export interface SceneNormalizerDeps {
  readonly kernel: StageCanvasKernel;
  readonly worldAdapters: WorldAdapterRegistry;
  readonly hooks?: CombatParserHooks;
}

export function normalizeCombatScene(
  deps: SceneNormalizerDeps,
  input: CombatSceneInput = {},
): ParsedCombatScene {
  const { kernel: K, worldAdapters: WA, hooks } = deps;

  const rawParsed: Partial<RawFightBlock> = input.rawFightText
    ? parseRawFightBlock(input.rawFightText)
    : K.isObj(input.parsed)
      ? (input.parsed as Partial<RawFightBlock>)
      : {};
  const scene: CombatSceneOverrideInput = input.scene ?? {};
  const stat = K.isObj(input.statData) ? input.statData : {};
  const envObj = K.isObj(stat["环境"]) ? stat["环境"] : {};
  const heroObj = K.isObj(stat["主角"]) ? stat["主角"] : {};
  const buffObj = K.isObj(stat["状态Buff"]) ? stat["状态Buff"] : {};
  const combatObj = K.isObj(stat["战斗"]) ? stat["战斗"] : {};
  const roleMap = K.isObj(stat["角色"]) ? stat["角色"] : {};
  const skillMap = K.isObj(stat["技能"]) ? stat["技能"] : {};
  const prevStat = K.isObj(input.prevStat) ? input.prevStat : null;
  const prevRoleMap = prevStat && K.isObj(prevStat["角色"]) ? prevStat["角色"] : {};

  const rawActions: readonly RawFightAction[] = Array.isArray(rawParsed.actions)
    ? rawParsed.actions
    : [];
  const rawSceneBeats: readonly CombatSceneBeatInput[] = Array.isArray(scene.beats)
    ? scene.beats
    : [];
  const combatFoesObj = K.isObj(combatObj["敌方"]) ? combatObj["敌方"] : {};
  const combatAlliesObj = K.isObj(combatObj["友方"]) ? combatObj["友方"] : {};

  const domainProbe = [
    String(envObj["地点"] || scene.loc || ""),
    String(heroObj["职业与等级"] || ""),
    String(heroObj["当前武器"] || ""),
    String(heroObj["当前防具"] || ""),
    Object.keys(buffObj).join(" "),
    Object.keys(skillMap).join(" "),
    Object.keys(combatFoesObj).join(" "),
    Object.keys(combatAlliesObj).join(" "),
    input.rawFightText || "",
    rawActions.map((a) => `${a.move || ""} ${a.result || ""}`).join(" "),
    rawSceneBeats.map((b) => b.move || "").join(" "),
    (scene.actors || []).map((a) => `${a.name || ""} ${a.tag || ""}`).join(" "),
  ].join(" ");

  const explicitPackIds: readonly string[] =
    Array.isArray(scene.activeWorldPacks) && scene.activeWorldPacks.length > 0
      ? scene.activeWorldPacks
      : scene.worldDomain && scene.worldDomain !== "auto"
        ? [scene.worldDomain]
        : WA.getEnabledPackIds();

  const activePacks = WA.getEnabledPacks(explicitPackIds);
  const packIds = activePacks.map((p) => p.id);
  const packLabels = activePacks.map((p) => p.label || p.id);
  const packLabelText = packLabels.join(" + ") || "纯写实";
  const baseEnv = WA.composeEnvelope(explicitPackIds);
  const composedEnv: CombatWorldEnvelope = {
    ...baseEnv,
    packIds,
    labels: packLabels,
    labelText: packLabelText,
  };

  const hintInfo = detectWorldDomain(K, domainProbe);
  const worldDomain: CombatWorldDomain = composedEnv.hasFantasy ? "fantasy" : "realistic";
  const domainInfo: CombatWorldDomainInfo = {
    ...hintInfo,
    worldDomain,
    worldDomainLabel: packLabelText,
    domainSubTone: packIds.length > 1 ? "multi_pack" : hintInfo.domainSubTone,
    domainSubToneLabel: packIds.length > 1 ? "多世界拼装" : hintInfo.domainSubToneLabel,
    activeWorldPacks: packIds,
    worldPackLabels: packLabels,
  };

  const roundInfo = parseRoundHeader(
    rawParsed.round || combatObj["回合"] || scene.round || "R01",
    rawParsed.init || rawParsed.initiativeRaw || combatObj["回合"] || "",
  );
  const curBuffs = parseBuffPool(buffObj);
  const loc = String(envObj["地点"] || scene.loc || "").trim();
  const seed =
    (scene.seed ?? 0) >>> 0 || K.hash32(`${roundInfo.roundTag}|${loc}|${rawActions.length || 1}`);
  const geneSeed = (scene.geneSeed ?? 0) >>> 0 || seed;
  const recipeSalt = (scene.recipeSalt ?? 0) >>> 0;
  const chaosMix = Boolean(scene.chaosMix);
  const recipeLock = K.isObj(scene.recipeLock) ? scene.recipeLock : {};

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
      heroObj["姓名"] || firstAllyStatus?.actorName || firstAllyStatus?.name || "主角",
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
        fallbackHp: heroObj["生命值"] ?? firstAllyStatus?.hp ?? 24,
        fallbackMaxHp: heroObj["最大生命值"] ?? firstAllyStatus?.maxHp ?? 24,
        fallbackAc: safeInt(heroObj["护甲等级AC"], 13) + curBuffs.acBonus,
        fallbackDc: safeInt(heroObj["异常DC"], 12) + curBuffs.dcBonus,
        fallbackTag: heroMergedTag,
        heroShield: curBuffs.shieldPoints,
        heroVehicle: curBuffs.vehiclePoints,
        weaponText: String(heroObj["当前武器"] || ""),
        armorText: String(heroObj["当前防具"] || ""),
        roleEntry: String(heroObj["职业与等级"] || ""),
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

  // 遵循 5 轴原子规范移动端时长上限（<=6 Beats，Studio 可通过 scene.allowUnboundedBeats 解除）
  const rawBeatLen = Math.max(rawActions.length, rawSceneBeats.length, 1);
  const beatLen = scene.allowUnboundedBeats ? rawBeatLen : Math.min(6, rawBeatLen);
  const matchNameIdx = (list: readonly CombatUnit[], probe: string, excludeIdx = -1): number => {
    for (let i = 0; i < list.length; i++) {
      if (i === excludeIdx) continue;
      const unit = list[i];
      const nm = unit?.name ?? "";
      if (nm && nm.length >= 2 && probe.includes(nm)) return i;
    }
    return -1;
  };

  const simAllyHp = allies.map((u) => u.hp);
  const simAllySh = allies.map((u) => u.shield);
  const simAllyVh = allies.map((u) => u.vehicle);
  const simFoeHp = foes.map((u) => u.hp);
  const simFoeSh = foes.map((u) => u.shield);
  const simFoeVh = foes.map((u) => u.vehicle);
  const allyFromPrev = allies.map(() => false);
  const foeFromPrev = foes.map(() => false);

  if (prevStat && !input.rawFightText) {
    const prevHero = K.isObj(prevStat["主角"]) ? prevStat["主角"] : {};
    const prevBuffs = parseBuffPool(prevStat["状态Buff"]);
    const prevCombat = K.isObj(prevStat["战斗"]) ? prevStat["战斗"] : {};
    const prevAlliesMap = K.isObj(prevCombat["友方"]) ? prevCombat["友方"] : {};
    const prevFoesMap = K.isObj(prevCombat["敌方"]) ? prevCombat["敌方"] : {};
    allies.forEach((u, idx) => {
      if (u.isHero && typeof prevHero["生命值"] === "number") {
        simAllyHp[idx] = K.clamp(safeInt(prevHero["生命值"], u.hp), 0, u.maxHp);
        simAllySh[idx] = prevBuffs.shieldPoints;
        simAllyVh[idx] = prevBuffs.vehiclePoints;
        allyFromPrev[idx] = true;
      } else if (prevAlliesMap[u.name] !== undefined) {
        const pu = parseCombatUnitPipe(K, hooks, u.name, prevAlliesMap[u.name], "ally", {
          fallbackHp: u.hp,
          fallbackMaxHp: u.maxHp,
        });
        simAllyHp[idx] = pu.hp;
        simAllySh[idx] = pu.shield;
        simAllyVh[idx] = pu.vehicle;
        allyFromPrev[idx] = true;
      }
    });
    foes.forEach((u, idx) => {
      if (prevFoesMap[u.name] !== undefined) {
        const pu = parseCombatUnitPipe(K, hooks, u.name, prevFoesMap[u.name], "foe", {
          fallbackHp: u.hp,
          fallbackMaxHp: u.maxHp,
        });
        simFoeHp[idx] = pu.hp;
        simFoeSh[idx] = pu.shield;
        simFoeVh[idx] = pu.vehicle;
        foeFromPrev[idx] = true;
      }
    });
  }

  const shouldBacktrack = Boolean(input.rawFightText || hasLiveStat || parsedStatuses.length > 0);
  if (shouldBacktrack && rawActions.length > 0) {
    // 逆序回溯：精确还原含 DOT 持续结算、单回合先伤后疗/先疗后伤的初始 HP 快照
    for (let i = beatLen - 1; i >= 0; i--) {
      const act: Partial<RawFightAction> = rawActions[i] ?? {};
      const roll = parseRollFormula(act.roll || act.formula, act.result);
      const dmgInfo = parseDamageBreakdown(act.dmg ?? act.dmgRaw);
      if (dmgInfo.total <= 0) continue;
      let btMove = String(act.move || "").trim();
      let btActor = String(act.actorName || "").trim();
      if (!btActor && /[·•]/.test(btMove)) {
        const sp = btMove.split(/[·•]/);
        const btPrefix = (sp[0] ?? "").trim();
        const btPool = act.side === "foe" ? foes : allies;
        const btHitsRoster = matchNameIdx(btPool, btPrefix) >= 0;
        if (btHitsRoster || act.isCompanion || (act.side === "foe" && foes.length > 1)) {
          btActor = btPrefix;
          btMove = sp.slice(1).join("·").trim() || btMove;
        }
      }
      const btProbe = `${btActor} ${btMove} ${act.result || ""}`;
      const isDotBt = Boolean(
        act.isDotTick ||
          /持续结算|DOT结算|灼烧结算|中毒结算|流血结算|\[[^\]]*DOT[^\]]*\]/i.test(btProbe),
      );
      const isShieldBt = /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(btProbe);
      const isHealBt =
        !isDotBt && !isShieldBt && (dmgInfo.isPlusSign || /治疗|包扎|急救|圣愈|恢复/.test(btProbe));
      const isAoe =
        !isDotBt &&
        !isHealBt &&
        /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(btProbe);

      if (isDotBt) {
        const dotProbe = btActor || btProbe;
        const hitAllyDot = matchNameIdx(allies, dotProbe);
        const hitFoeDot = matchNameIdx(foes, dotProbe);
        if (hitAllyDot >= 0 && hitFoeDot < 0) {
          const targetAlly = allies[hitAllyDot];
          if (!allyFromPrev[hitAllyDot] && targetAlly) {
            simAllyHp[hitAllyDot] = Math.min(
              targetAlly.maxHp,
              (simAllyHp[hitAllyDot] ?? 0) + dmgInfo.total,
            );
          }
        } else if (hitFoeDot >= 0 && hitAllyDot < 0) {
          const targetFoe = foes[hitFoeDot];
          if (!foeFromPrev[hitFoeDot] && targetFoe) {
            simFoeHp[hitFoeDot] = Math.min(
              targetFoe.maxHp,
              (simFoeHp[hitFoeDot] ?? 0) + dmgInfo.total,
            );
          }
        } else if (act.side === "foe") {
          const ally0 = allies[0];
          if (!allyFromPrev[0] && ally0) {
            simAllyHp[0] = Math.min(ally0.maxHp, (simAllyHp[0] ?? 0) + dmgInfo.total);
          }
        } else {
          const foe0 = foes[0];
          if (!foeFromPrev[0] && foe0) {
            simFoeHp[0] = Math.min(foe0.maxHp, (simFoeHp[0] ?? 0) + dmgInfo.total);
          }
        }
      } else if (isHealBt) {
        const isFoeSide = act.side === "foe";
        const list = isFoeSide ? foes : allies;
        const fromPrev = isFoeSide ? foeFromPrev : allyFromPrev;
        const hpArr = isFoeSide ? simFoeHp : simAllyHp;
        const atkI = Math.max(0, matchNameIdx(list, btActor || btProbe));
        const assistI = matchNameIdx(list, `${btMove} ${act.result || ""}`, atkI);
        const di = assistI >= 0 ? assistI : atkI;
        const curHp = hpArr[di] ?? 0;
        if (!fromPrev[di] && curHp > 0) hpArr[di] = Math.max(1, curHp - dmgInfo.total);
      } else if (roll.outcome !== "miss" && roll.outcome !== "fumble" && !dmgInfo.isPlusSign) {
        const btDmgStr = String(act.dmg ?? act.dmgRaw ?? "");
        const btExpFoeSelf = /敌方?自伤|敌反伤|敌受反噬/.test(btDmgStr);
        const btExpAllySelf = /(?:我方?|主角)自伤/.test(btDmgStr);
        const hitFoe = btExpFoeSelf
          ? true
          : btExpAllySelf
            ? false
            : (act.side === "ally" && !dmgInfo.isSelfReflect) ||
              (act.side === "foe" && dmgInfo.isSelfReflect);
        if (hitFoe) {
          if (isAoe) {
            foes.forEach((f, idx) => {
              if (!foeFromPrev[idx])
                simFoeHp[idx] = Math.min(f.maxHp, (simFoeHp[idx] ?? 0) + dmgInfo.total);
            });
          } else {
            const di = Math.max(0, matchNameIdx(foes, btProbe));
            const f = foes[di];
            if (!foeFromPrev[di] && f)
              simFoeHp[di] = Math.min(f.maxHp, (simFoeHp[di] ?? 0) + dmgInfo.total);
          }
        } else {
          if (isAoe) {
            allies.forEach((a, idx) => {
              if (!allyFromPrev[idx])
                simAllyHp[idx] = Math.min(a.maxHp, (simAllyHp[idx] ?? 0) + dmgInfo.total);
            });
          } else {
            const di = Math.max(0, matchNameIdx(allies, btProbe));
            const a = allies[di];
            if (!allyFromPrev[di] && a)
              simAllyHp[di] = Math.min(a.maxHp, (simAllyHp[di] ?? 0) + dmgInfo.total);
          }
        }
      }
    }
  }

  const beats: CombatStep[] = [];
  const activeHazards: CombatHazardInstance[] = [];

  for (let bIdx = 0; bIdx < beatLen; bIdx++) {
    const act: Partial<RawFightAction> = rawActions[bIdx] ?? {};
    const sb: CombatSceneBeatInput = rawSceneBeats[bIdx] ?? {};
    const side: CombatUnitSide = act.side === "foe" || sb.side === "foe" ? "foe" : "ally";
    const isCompanion = Boolean(act.isCompanion || sb.isCompanion);
    let rawMoveStr = String(act.move || sb.move || "攻击").trim();
    let actActorName = String(act.actorName || "").trim();
    if (!actActorName && /[·•]/.test(rawMoveStr)) {
      const sp = rawMoveStr.split(/[·•]/);
      const prefix = (sp[0] ?? "").trim();
      const restMove = sp.slice(1).join("·").trim();
      const atkPool = side === "ally" ? allies : foes;
      const hitsRoster = matchNameIdx(atkPool, prefix) >= 0;
      const codexMap = K.isObj(stat["器物志"]) ? stat["器物志"] : {};
      const bagMap = K.isObj(stat["道具"]) ? stat["道具"] : {};
      const hitsArtifact =
        !hitsRoster &&
        (Object.keys(codexMap).some(
          (k) =>
            k && (k === prefix || stripItemName(k) === prefix || prefix.includes(stripItemName(k))),
        ) ||
          Object.keys(bagMap).some(
            (k) =>
              k &&
              (k === prefix || stripItemName(k) === prefix || prefix.includes(stripItemName(k))),
          ));
      const shouldExtractActor =
        hitsRoster || (!hitsArtifact && (isCompanion || (side === "foe" && foes.length > 1)));
      if (shouldExtractActor) {
        actActorName = prefix;
        rawMoveStr = restMove || rawMoveStr;
      }
    }
    const move = rawMoveStr;
    const actFormula = act.roll || act.formula || "";
    const actDmgRaw = act.dmg ?? act.dmgRaw;
    const probe = `${actActorName} ${move} ${act.result || ""} ${actDmgRaw ?? ""}`;
    const atkList = side === "ally" ? allies : foes;
    const foeList = side === "ally" ? foes : allies;

    let atkIdx = typeof sb.atkIdx === "number" ? K.clamp(sb.atkIdx, 0, atkList.length - 1) : 0;
    if (input.rawFightText || typeof sb.atkIdx !== "number") {
      const hitA = matchNameIdx(atkList, actActorName || probe);
      if (hitA >= 0) atkIdx = hitA;
      else if (side === "ally" && isCompanion && allies.length > 1)
        atkIdx = 1 + (bIdx % (allies.length - 1));
      else if (side === "foe") atkIdx = bIdx % foes.length;
    }

    const atkUnit = atkList[atkIdx] ?? atkList[0] ?? allies[0];
    if (!atkUnit) continue;
    const roll = parseRollFormula(actFormula, act.result);
    const dmgInfo = parseDamageBreakdown(actDmgRaw ?? sb.dmgNum);
    const artifact =
      sb.artifact !== undefined
        ? sb.artifact
        : parseItemProfile(
            K,
            WA,
            hooks,
            atkUnit.isHero ? heroObj : null,
            stat,
            move,
            Boolean(side === "ally" && atkUnit.isHero),
          );
    const matchedSkillEntry = Object.entries(skillMap).find(
      ([sk]) => sk && (move.includes(sk) || sk.includes(move)),
    );
    const matchedSkillStr = matchedSkillEntry ? String(matchedSkillEntry[1] ?? "") : "";
    const unitPipeHint = [matchedSkillStr, atkUnit.actionPipe || "", atkUnit.weaponText || ""]
      .filter(Boolean)
      .join(" ");
    const sem = resolveSemantics(
      K,
      WA,
      move,
      act.result || "",
      `${move}|${atkUnit.name}`,
      worldDomain,
      artifact,
      unitPipeHint,
      composedEnv,
    );

    const isDotTick = Boolean(
      sb.isDotTick ||
        act.isDotTick ||
        sem.mech === "DOT" ||
        /持续结算|DOT结算|灼烧结算|中毒结算|流血结算/.test(probe),
    );
    const isSupportIntent =
      sem.topology === "support" ||
      dmgInfo.isPlusSign ||
      /治疗|包扎|急救|圣愈|护盾|援护|恢复/.test(probe);
    const isAoe =
      !isSupportIntent &&
      !isDotTick &&
      Boolean(
        sb.isAoe ||
          sem.mech === "AOE" ||
          /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(probe),
      );
    const isMultiHit =
      !isSupportIntent &&
      !isDotTick &&
      !isAoe &&
      Boolean(
        sb.isMultiHit ||
          sem.mech === "连击" ||
          /连斩|连击|连射|三连|双连|乱舞|多段|速射/.test(probe),
      );

    let targetSide: CombatUnitSide = side === "ally" ? "foe" : "ally";
    let defList = foeList;
    let defIdx = typeof sb.defIdx === "number" ? K.clamp(sb.defIdx, 0, defList.length - 1) : -1;
    let actionTopology: ActionTopology = "foe_single";

    if (isDotTick) {
      const dotProbe = actActorName || probe;
      const hitAllyDot = matchNameIdx(allies, dotProbe);
      const hitFoeDot = matchNameIdx(foes, dotProbe);
      if (hitAllyDot >= 0 && hitFoeDot < 0) {
        targetSide = "ally";
        defList = allies;
        defIdx = hitAllyDot;
      } else if (hitFoeDot >= 0 && hitAllyDot < 0) {
        targetSide = "foe";
        defList = foes;
        defIdx = hitFoeDot;
      } else {
        targetSide = side === "ally" ? "foe" : "ally";
        defList = targetSide === "foe" ? foes : allies;
        if (defIdx < 0) defIdx = 0;
      }
      actionTopology = "foe_single";
    } else if (isSupportIntent) {
      targetSide = side;
      defList = atkList;
      const assistIdx =
        typeof sb.assistIdx === "number"
          ? K.clamp(sb.assistIdx, 0, atkList.length - 1)
          : matchNameIdx(atkList, `${move} ${act.result || ""}`, atkIdx);
      if (assistIdx >= 0 && assistIdx !== atkIdx) {
        defIdx = assistIdx;
        actionTopology = "ally_assist";
      } else {
        defIdx = atkIdx;
        actionTopology = "self";
      }
    } else if (dmgInfo.isSelfReflect) {
      // 兼容 v8.1.0 敌自伤/弹反：显式「敌自伤」固定命中敌方，显式「我自伤」固定命中我方，泛自伤归属行动方自身
      const rawDmgStr = String(actDmgRaw ?? "");
      const expFoeSelf = /敌方?自伤|敌反伤|敌受反噬/.test(rawDmgStr);
      const expAllySelf = /(?:我方?|主角)自伤/.test(rawDmgStr);
      targetSide = expFoeSelf ? "foe" : expAllySelf ? "ally" : side;
      defList = targetSide === "foe" ? foes : allies;
      if (targetSide === side) {
        defIdx = atkIdx;
      } else {
        if (defIdx < 0) defIdx = matchNameIdx(defList, probe);
        if (defIdx < 0) {
          const liveIdx = defList.findIndex(
            (_, idx) => (targetSide === "foe" ? (simFoeHp[idx] ?? 0) : (simAllyHp[idx] ?? 0)) > 0,
          );
          defIdx = Math.max(liveIdx, 0);
        }
      }
      actionTopology = "foe_single";
    } else {
      if (defIdx < 0) defIdx = matchNameIdx(defList, probe);
      if (defIdx < 0 && roll.vsType === "AC" && roll.targetVal !== null) {
        const acHit = defList.findIndex(
          (u, idx) =>
            u.ac === roll.targetVal &&
            (targetSide === "foe" ? (simFoeHp[idx] ?? 0) : (simAllyHp[idx] ?? 0)) > 0,
        );
        if (acHit >= 0) defIdx = acHit;
      }
      if (defIdx < 0) {
        const liveIdx = defList.findIndex(
          (_, idx) => (targetSide === "foe" ? (simFoeHp[idx] ?? 0) : (simAllyHp[idx] ?? 0)) > 0,
        );
        defIdx = Math.max(liveIdx, 0);
      }
      if (sb.actionTopology === "status_control") actionTopology = "status_control";
      else if (artifact?.fieldHazard) actionTopology = "field_deploy";
      else if (
        (sem.topology === "status_control" && dmgInfo.total === 0) ||
        (/眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|封锁/.test(`${move} ${act.result || ""}`) &&
          dmgInfo.total === 0)
      ) {
        actionTopology = "status_control";
      } else if (isAoe) actionTopology = "foe_aoe";
      else actionTopology = "foe_single";
    }

    const defUnit = defList[defIdx] ?? defList[0] ?? foes[0];
    if (!defUnit) continue;
    const effectiveAc =
      roll.vsType === "AC" && roll.targetVal !== null ? roll.targetVal : defUnit.ac;
    const outcome: ParsedRollFormula["outcome"] =
      actFormula || act.result ? roll.outcome : sb.outcome || "hit";
    const isSelf = actionTopology === "self";
    const isAssist = actionTopology === "ally_assist";
    const isControl = actionTopology === "status_control";
    const controlLabel = isControl
      ? (`${move} ${act.result || ""}`.match(
          /眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|压制|封锁|驱散/,
        )?.[0] ?? "控制")
      : "";

    const dmg = typeof sb.dmgNum === "number" ? Math.max(0, sb.dmgNum) : dmgInfo.total;
    const trueDmg = Boolean(
      sb.trueDmg || sem.mech === "穿盾真伤" || /穿盾真伤|穿盾|真伤|无视护盾/.test(probe),
    );
    const hitCount = isMultiHit ? sb.hitCount || 3 : 1;
    const targetIdxs =
      actionTopology === "foe_aoe"
        ? defList
            .map((_, idx) => idx)
            .filter(
              (idx) =>
                (targetSide === "foe" ? (simFoeHp[idx] ?? 0) : (simAllyHp[idx] ?? 0)) > 0 ||
                idx === defIdx,
            )
        : [defIdx];

    const pre: CombatUnitSnapshot = {
      allyHp: [...simAllyHp],
      allySh: [...simAllySh],
      allyVh: [...simAllyVh],
      foeHp: [...simFoeHp],
      foeSh: [...simFoeSh],
      foeVh: [...simFoeVh],
    };
    const tHp = targetSide === "foe" ? simFoeHp : simAllyHp;
    const tSh = targetSide === "foe" ? simFoeSh : simAllySh;
    const tVh = targetSide === "foe" ? simFoeVh : simAllyVh;
    const preDefSwarmCnt = calcLiveSwarmCount(defUnit, tHp[defIdx] ?? 0);

    // 严格只读放映（REDLINE-1）：仅忠实记录本轮部署的场地视觉标记
    const hazardsBefore = activeHazards.map((h) => ({ ...h }));
    let spawnedHazard: CombatHazardInstance | null = null;
    if (artifact?.fieldHazard && outcome !== "fumble") {
      spawnedHazard = { ...artifact.fieldHazard, targetSide, targetIdx: defIdx, bornBeat: bIdx };
      activeHazards.push(spawnedHazard);
    }
    const hazardsAfter = activeHazards.map((h) => ({ ...h }));

    let missKind: string | null = null;
    let defenseEvent: CombatDefenseEvent = "normal";
    let shieldAbsorb = 0;
    let shieldBroken = false;
    let vehicleAbsorb = 0;
    let vehicleBroken = false;
    let hpDmg = 0;
    let killed = false;
    const killedIdxs: number[] = [];

    if (isSelf || isAssist) {
      const isShieldOp = sem.form === "护盾" || /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(probe);
      defenseEvent = isShieldOp ? "support_shield" : "support_heal";
      if (isShieldOp) tSh[defIdx] = Math.min(36, (tSh[defIdx] ?? 0) + Math.max(4, dmg));
      else tHp[defIdx] = Math.min(defUnit.maxHp, (tHp[defIdx] ?? 0) + Math.max(2, dmg));
    } else if (outcome === "miss" || outcome === "fumble") {
      if (sb.missKind) {
        missKind = sb.missKind;
        defenseEvent = sb.missKind;
      } else if (outcome === "fumble") {
        missKind = "fumble";
        defenseEvent = "fumble";
      } else if (roll.vsType === "DC") {
        missKind = "resist";
        defenseEvent = "resist";
      } else if (/格挡|招架|弹开|抵挡|偏斜|BLOCK|DEFLECT|PARRY/i.test(act.result || "")) {
        missKind = "deflect";
        defenseEvent = "deflect";
      } else if (/闪避|躲避|躲开|DODGE|EVADE/i.test(act.result || "")) {
        missKind = "dodge";
        defenseEvent = "dodge";
      } else if (effectiveAc >= 15 || (roll.margin !== null && roll.margin >= -3)) {
        missKind = "deflect";
        defenseEvent = "deflect";
      } else {
        missKind = "dodge";
        defenseEvent = "dodge";
      }
    } else if (isControl) {
      defenseEvent = "status_apply";
    } else if (sem.form === "异变" && dmg === 0) {
      defenseEvent = "warp_apply";
    } else {
      for (const ti of targetIdxs) {
        let remaining = dmg;
        if (trueDmg || isDotTick) {
          if (ti === defIdx && trueDmg) defenseEvent = "true_dmg";
        } else {
          const curSh = tSh[ti] ?? 0;
          if (curSh > 0 && remaining > 0) {
            const ab = Math.min(curSh, remaining);
            tSh[ti] = curSh - ab;
            remaining -= ab;
            if (ti === defIdx) {
              shieldAbsorb = ab;
              if (tSh[ti] === 0) shieldBroken = true;
            }
          }
          const curVh = tVh[ti] ?? 0;
          if (curVh > 0 && remaining > 0) {
            const ab = Math.min(curVh, remaining);
            tVh[ti] = curVh - ab;
            remaining -= ab;
            if (ti === defIdx) {
              vehicleAbsorb = ab;
              if (tVh[ti] === 0) vehicleBroken = true;
            }
          }
        }
        const prevHp = tHp[ti] ?? 0;
        const targetDefUnit = defList[ti];
        const minFloor =
          !sb.lethal &&
          (hasLiveStat || parsedStatuses.length > 0) &&
          targetDefUnit &&
          targetDefUnit.hp > 0
            ? 1
            : 0;
        const nextHp = sb.lethal && ti === defIdx ? 0 : Math.max(minFloor, prevHp - remaining);
        const dealt = Math.max(0, prevHp - nextHp);
        tHp[ti] = nextHp;
        if (ti === defIdx) hpDmg = dealt;
        if (prevHp > 0 && nextHp === 0) {
          killed = true;
          killedIdxs.push(ti);
        }
      }
      if (!trueDmg && !isDotTick) {
        if (shieldAbsorb > 0 && vehicleAbsorb === 0 && hpDmg === 0 && !shieldBroken)
          defenseEvent = "shield_absorb";
        else if (vehicleBroken) defenseEvent = "vehicle_break";
        else if (shieldBroken) defenseEvent = "shield_break";
        else if (vehicleAbsorb > 0 && hpDmg === 0) defenseEvent = "vehicle_absorb";
      } else if (isDotTick) {
        defenseEvent = "dot_tick";
      }
    }

    const postDefSwarmCnt = calcLiveSwarmCount(defUnit, tHp[defIdx] ?? 0);
    const swarmLoss =
      defUnit.isSwarm &&
      !isSelf &&
      !isAssist &&
      !isControl &&
      outcome !== "miss" &&
      outcome !== "fumble"
        ? Math.max(0, preDefSwarmCnt - postDefSwarmCnt)
        : 0;
    const post: CombatUnitSnapshot = {
      allyHp: [...simAllyHp],
      allySh: [...simAllySh],
      allyVh: [...simAllyVh],
      foeHp: [...simFoeHp],
      foeSh: [...simFoeSh],
      foeVh: [...simFoeVh],
    };

    const multiParts: number[] = [];
    if (isMultiHit && dmg > 0) {
      const base = Math.max(1, Math.floor(dmg / hitCount));
      let remaining = dmg;
      for (let k = 0; k < hitCount; k++) {
        const v = k === hitCount - 1 ? Math.max(1, remaining) : base;
        remaining -= v;
        multiParts.push(v);
      }
    }

    const refMaxHp = Math.max(1, defUnit.maxHp);
    const dmgRatio = K.clamp(dmg / refMaxHp, 0, 1.5);
    let intensityTier = typeof sb.intensityOverride === "number" ? sb.intensityOverride : 1;
    if (typeof sb.intensityOverride !== "number") {
      if (outcome === "miss" || outcome === "fumble") intensityTier = 0;
      else if (isDotTick || isControl || defenseEvent === "warp_apply") intensityTier = 1;
      else if (isSelf || isAssist) intensityTier = dmgRatio >= 0.3 ? 2 : 1;
      else if (killed || dmgRatio >= 0.55) intensityTier = 3;
      else if (
        outcome === "crit" ||
        dmgRatio >= 0.3 ||
        shieldBroken ||
        vehicleBroken ||
        swarmLoss >= 2
      )
        intensityTier = 2;
      else if (dmgRatio >= 0.12) intensityTier = 1;
      else intensityTier = 0;
    }

    const resolvedMech =
      sem.mech ||
      (trueDmg ? "穿盾真伤" : isDotTick ? "DOT" : isAoe ? "AOE" : isMultiHit ? "连击" : "单体");
    const orthoTags: CombatOrthoTags = {
      form: sem.form,
      elem: sem.elem,
      mech: resolvedMech,
      explicit: sem.explicitOrtho,
      rawTag: `[${sem.form}/${sem.elem}/${resolvedMech}]`,
    };

    const mpM = move.match(/(?:MP|魔力|精力)\s*[-－]\s*(\d+)|耗蓝\s*(\d+)/i);
    const mpCost = mpM ? safeInt(mpM[1] || mpM[2], 0) : 0;
    const matchedSkillKey = Object.keys(skillMap).find(
      (sk) => sk && move.includes(stripItemName(sk)),
    );
    const isActiveSkill =
      mpCost > 0 || Boolean(matchedSkillKey) || /主动技|奥义|战技|法术/.test(move);
    const beatSeedVal =
      (seed ^ Math.imul(bIdx + 1, 2654435761) ^ Math.imul(recipeSalt, 2246822519)) >>> 0;
    const artVariantProbe = artifact
      ? `${artifact.rawName || ""} ${artifact.name || ""} ${artifact.desc || ""}`
      : "";
    const varProbe = `${move} ${act.result || ""} ${unitPipeHint} ${artVariantProbe}`;
    const explicitVarId = sb.weaponVariant || sem.weaponVariant || "";
    const explicitVarMeta = explicitVarId ? findWeaponVariantOwner(WA, explicitVarId) : null;
    const varInfo: ResolvedWeaponVariant = explicitVarMeta
      ? {
          id: explicitVarMeta.id,
          label: explicitVarMeta.label,
          explicit: true,
          isCustom: Boolean(explicitVarMeta.isCustom),
          customVariant: explicitVarMeta.customVariant || null,
        }
      : resolveWeaponVariant(WA, sem.weaponKey, varProbe, worldDomain, beatSeedVal);

    const clampedTier = K.clamp(Math.round(intensityTier), 0, INTENSITY_PROFILES.length - 1);
    const intensityProfile = INTENSITY_PROFILES[clampedTier] ?? DEFAULT_INTENSITY_PROFILE;

    beats.push({
      bIdx,
      side,
      targetSide,
      atkIdx,
      defIdx,
      targetIdxs,
      killedIdxs,
      actionTopology,
      isSelf,
      isAssist,
      isControl,
      controlLabel,
      mpCost,
      isActiveSkill,
      isCompanion,
      actorName: actActorName || atkUnit.name,
      atkName: actActorName || atkUnit.name,
      defName: defUnit.name,
      move,
      roll,
      rollTotal: roll.total,
      outcome,
      missKind,
      defenseEvent,
      orthoTags,
      routeTier: sem.routeTier,
      weaponKey: explicitVarMeta ? explicitVarMeta.weaponKey : sem.weaponKey,
      weaponLabel: sem.weaponLabel,
      weaponVariant: varInfo.id,
      weaponVariantLabel: varInfo.label,
      weaponVariantExplicit: varInfo.explicit,
      customWeaponVariant: varInfo.customVariant || null,
      vfxType: sb.trajectory || sem.trajectory,
      baseTrajectory: sb.trajectory || sem.trajectory,
      baseMaterial: sb.material || sem.material,
      baseCadence: sb.cadence || sem.cadence,
      toneKey: sb.toneOverride || sb.toneKey || sem.toneKey,
      isAoe: actionTopology === "foe_aoe",
      isMultiHit,
      hitCount,
      multiParts,
      isSubEntityVolley: Boolean(artifact?.subEntities),
      isDotTick,
      artifact,
      swarmLoss,
      spawnedHazard,
      hazardsBefore,
      hazardsAfter,
      dmg,
      dmgParts: dmgInfo.parts,
      dmgRatio,
      hpDmg,
      shieldAbsorb,
      shieldBroken,
      vehicleAbsorb,
      vehicleBroken,
      fullAbsorb: defenseEvent === "shield_absorb" || defenseEvent === "vehicle_absorb",
      trueDmg,
      killed,
      zeroHpBehavior: killed ? defUnit.zeroHpBehavior : null,
      targetAc: effectiveAc,
      intensityTier: clampedTier,
      intensity: intensityProfile,
      pre,
      post,
      beatSeed: beatSeedVal,
    });
  }

  const locFinal = String(envObj["地点"] || scene.loc || "").trim();
  const locSummary = String(
    envObj["地点简记"] || envObj["场景简记"] || scene.locSummary || "",
  ).trim();
  const time = String(envObj["时间"] || scene.time || "").trim();
  const envInferred = inferBiomeAndAtmo(locFinal, locSummary, time, scene);

  return {
    context: {
      floorId: typeof input.floorId === "number" ? input.floorId : -1,
      kind: "combat",
      seed,
      geneSeed,
      loc: locFinal,
      locSummary,
      time,
      indoor: envInferred.indoor,
      activeWorldPacks: packIds,
      worldPackLabels: packLabels,
      worldDomain,
      worldDomainLabel: domainInfo.worldDomainLabel,
      domainSubTone: domainInfo.domainSubTone,
      domainSubToneLabel: domainInfo.domainSubToneLabel,
      domainConfidence: domainInfo.confidence,
      domainInfo,
      adapterId: packIds.join("+"),
      adapterLabel: packLabelText,
      propStyle: envInferred.propStyle,
      biome: envInferred.biome,
      weather: envInferred.weather,
      atmo: envInferred.atmo,
      round: roundInfo,
      initiativeSide: roundInfo.initiativeSide,
    },
    roster: { allies, foes },
    timeline: {
      events: beats,
      beatMs: beats.length === 1 ? 1560 : 1480,
    },
    delta: {
      beatCount: beats.length,
      totalAllyDmg: beats
        .filter((b) => b.side === "ally" && !b.isSelf && !b.isAssist)
        .reduce((s, b) => s + b.dmg, 0),
      totalFoeDmg: beats
        .filter((b) => b.side === "foe" && !b.isSelf && !b.isAssist)
        .reduce((s, b) => s + b.dmg, 0),
      kills: beats.filter((b) => b.killed).map((b) => `${b.defName}(B${b.bIdx + 1})`),
      breaks: beats
        .filter((b) => b.shieldBroken || b.vehicleBroken)
        .map((b) => `${b.defName}:${b.vehicleBroken ? "爆甲" : "破盾"}`),
      hazardsDeployed: beats
        .filter(
          (b): b is CombatStep & { readonly spawnedHazard: CombatHazardInstance } =>
            b.spawnedHazard !== null,
        )
        .map((b) => `${b.spawnedHazard.label}(B${b.bIdx + 1})`),
    },
    control: {
      parserVersion: PARSER_VER,
      seed,
      geneSeed,
      recipeSalt,
      chaosMix,
      recipeLock,
    },
  };
}

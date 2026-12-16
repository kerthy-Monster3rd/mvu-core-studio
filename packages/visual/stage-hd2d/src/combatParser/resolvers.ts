import type { ToneKey, WorldAdapterRegistry } from "@mvu/pixel-core";
import {
  classifyWeaponWeight,
  extractOrthoTags,
  parseQualityTier,
  stripItemName,
} from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../types.js";
import {
  DEFAULT_BLADE_SWORD,
  DEFAULT_ELEM_MATERIAL,
  DOMAIN_LABELS,
  ELEM_LEXEMES,
  ELEM_TO_MATERIAL,
  FANTASY_SIGNALS,
  ITEM_MODE_LABELS,
  RE_FIREARM_CTX,
  RE_POLEARM_GUN,
  REALISTIC_SIGNALS,
  SUBTONE_LABELS,
  UNIVERSAL_SEMANTIC_RULES,
  VARIANT_INDEX,
  WEAPON_ARCHETYPES,
  WEAPON_VARIANTS,
  testAssetMatch,
} from "./dictionaries.js";
import type {
  CombatDomainSubTone,
  CombatParserHooks,
  CombatSemanticRule,
  CombatWorldDomain,
  CombatWorldDomainInfo,
  CombatWorldEnvelope,
  ItemChannel,
  ItemFieldHazard,
  ItemMode,
  ItemProfile,
  ItemSubEntities,
  ResolvedSemantics,
  ResolvedWeaponVariant,
  WeaponVariantOwner,
} from "./types.js";

export function detectWorldDomain(
  kernel: StageCanvasKernel,
  probeText: unknown,
  explicitDomain?: string,
): CombatWorldDomainInfo {
  const s = String(probeText || "");
  let fanScore = 0;
  let realScore = 0;
  const signals: string[] = [];
  const subVotes: Record<Exclude<CombatDomainSubTone, "multi_pack">, number> = {
    cold_steel: 0,
    modern_tactical: 0,
    wilderness: 0,
    high_fantasy: 0,
    dark_fantasy: 0,
  };

  for (const sig of FANTASY_SIGNALS) {
    if (sig.re.test(s)) {
      fanScore += sig.w;
      subVotes[sig.sub] += sig.w;
      signals.push(`+${sig.w}:${sig.tag}`);
    }
  }
  for (const sig of REALISTIC_SIGNALS) {
    if (sig.re.test(s)) {
      realScore += sig.w;
      subVotes[sig.sub] += sig.w;
      signals.push(`+${sig.w}:${sig.tag}`);
    }
  }

  let worldDomain: CombatWorldDomain = "realistic";
  if (explicitDomain === "realistic" || explicitDomain === "fantasy") {
    worldDomain = explicitDomain;
  } else {
    worldDomain = fanScore > realScore ? "fantasy" : "realistic";
  }

  const domainSubTone: Exclude<CombatDomainSubTone, "multi_pack"> =
    worldDomain === "fantasy"
      ? subVotes.dark_fantasy > subVotes.high_fantasy
        ? "dark_fantasy"
        : "high_fantasy"
      : subVotes.modern_tactical >= subVotes.cold_steel &&
          subVotes.modern_tactical >= subVotes.wilderness &&
          subVotes.modern_tactical > 0
        ? "modern_tactical"
        : subVotes.wilderness > subVotes.cold_steel
          ? "wilderness"
          : "cold_steel";

  const totalScore = fanScore + realScore;
  const confidence =
    totalScore === 0
      ? 0.5
      : kernel.clamp(Math.abs(fanScore - realScore) / Math.max(1, totalScore), 0.5, 1);

  return {
    worldDomain,
    worldDomainLabel: DOMAIN_LABELS[worldDomain],
    domainSubTone,
    domainSubToneLabel: SUBTONE_LABELS[domainSubTone],
    fanScore,
    realScore,
    confidence: Number(confidence.toFixed(2)),
    signals: signals.slice(0, 5),
  };
}

export function findWeaponVariantOwner(
  worldAdapters: WorldAdapterRegistry,
  variantId: unknown,
): WeaponVariantOwner | null {
  const vid = String(variantId || "");
  if (vid) {
    const custom = worldAdapters.findActiveWeaponVariant(vid);
    if (custom) {
      return {
        weaponKey: custom.parentWeaponKey || "blade_sword",
        id: custom.id,
        label: custom.label,
        isCustom: true,
        customVariant: custom,
      };
    }
  }
  return VARIANT_INDEX.get(vid) || null;
}

export function resolveWeaponVariant(
  worldAdapters: WorldAdapterRegistry,
  weaponKey: string,
  probeText: unknown,
  worldDomain: CombatWorldDomain,
  _beatSeed = 0,
): ResolvedWeaponVariant {
  const s = String(probeText || "");
  const customList = worldAdapters.getActiveWeaponVariants(weaponKey);
  for (const cv of customList) {
    if (testAssetMatch(cv, s)) {
      return { id: cv.id, label: cv.label, explicit: true, isCustom: true, customVariant: cv };
    }
  }
  const list = WEAPON_VARIANTS[weaponKey];
  if (!list || list.length === 0) return { id: "", label: "", explicit: false };
  // 先匹配非默认特征变体，再匹配基准变体
  for (const item of list) {
    if (!item.isDefault && item.re.test(s))
      return { id: item.id, label: item.label, explicit: true };
  }
  for (const item of list) {
    if (item.isDefault && item.re.test(s))
      return { id: item.id, label: item.label, explicit: true };
  }
  // 未显式指名时按默认型兜底（explicit=false 允许无放回牌库同场防重轮换）
  const def = list.find((x) => x.isDefault) ?? list[0];
  if (!def) return { id: "", label: "", explicit: false };
  if (worldDomain === "fantasy" && weaponKey === "blunt_hammer" && /圣|光|骑士/.test(s)) {
    const holy = list.find((x) => x.id === "hammer_holy");
    if (holy) return { id: holy.id, label: holy.label, explicit: true };
  }
  return { id: def.id, label: def.label, explicit: false };
}

export function resolveWeaponArchetype(
  form: string | null | undefined,
  probeText: unknown,
  worldDomain: CombatWorldDomain,
): string | null {
  const s = String(probeText || "");
  const isFantasy = worldDomain === "fantasy";
  const isFirearm = RE_FIREARM_CTX.test(s) && !RE_POLEARM_GUN.test(s);
  const isCrossbow = /弩|连弩|重弩|手弩/.test(s);
  const isBow = /弓|箭|箭矢|箭雨|火矢|钢矢|穿甲矢/.test(s) && !isCrossbow;
  const isStaff =
    isFantasy &&
    /法杖|魔杖|权杖|法典|魔导书|法书|圣典|典籍|卷轴|法术|魔法|火球|寒冰箭|奥术|圣光|咏唱|魔导/.test(
      s,
    );
  const isAxe = /斧|镰/.test(s);
  const isSaber = /刀|匕首|弯刀|短刃|爪|咬|抓/.test(s);
  const isSword = /剑|大剑|长剑|重剑/.test(s);
  const isRapier = /细剑|刺剑|短刺|匕首|双匕|苦无|袖剑|破甲刺|三棱刺|穿甲剑|锥剑/.test(s);
  const isSpear = RE_POLEARM_GUN.test(s) || /矛|戟|标枪/.test(s);
  const isHammer = /锤|槌|棒|棍|砸|碾|崩|踏/.test(s);
  const isFlail = /链锤|流星锤|铁链|锁链|鞭索/.test(s);
  const isFist = /拳|掌|肘|膝|踢|摔|盾击|搏|指虎|爪套|钢爪|寸劲/.test(s);
  const isThrown =
    /手雷|炸弹|爆弹|手榴弹|燃烧瓶|燃烧油瓶|火油瓶|油瓶|火焰瓶|烟雾弹|飞刀|投斧|毒瓶|酸液瓶|炼金瓶|腐蚀瓶|毒气弹|投掷|抛投|抛射|陷阱|绊雷/.test(
      s,
    );
  const isTether =
    /锁链|铁链|长鞭|甩鞭|绳索|捕网|铁网|渔网|束缚网|套索|网索|锁镰|钩链|链镰|飞镰|钩索|锁钩/.test(
      s,
    );

  if (form === "射击") {
    if (isCrossbow) return "shot_crossbow";
    if (isStaff && !/弓/.test(s)) return "shot_staff";
    if (isBow) return "shot_bow";
    if (isFirearm) return "shot_firearm";
    if (isStaff) return "shot_staff";
    return isFantasy ? "shot_bow" : "shot_firearm";
  }
  if (form === "弹幕") {
    if (isBow || isCrossbow) return "barrage_arrows";
    if (isThrown) return "barrage_thrown";
    if (isFirearm) return "barrage_gunfire";
    if (isFantasy) return "barrage_spell";
    return "barrage_arrows";
  }
  if (form === "斩击") {
    if (isAxe) return "blade_axe";
    if (isSaber && !isSword) return "blade_saber";
    return "blade_sword";
  }
  if (form === "穿刺") {
    if (isRapier && !isSpear) return "pierce_rapier";
    return "pierce_spear";
  }
  if (form === "钝击") {
    if (isFlail) return "ctrl_tether";
    if (isFist && !isHammer) return "blunt_fist";
    return "blunt_hammer";
  }
  if (form === "护盾") {
    return isFantasy &&
      (/秘银盾|菱盾|穹盾|法盾|护罩|结界|奥术盾|六角盾|符文盾|魔导屏障|圣光盾|翼盾|圣盾|天使盾|神圣屏障/.test(
        s,
      ) ||
        !/铁壁|塔盾|方盾|重盾|防爆盾|圆盾|鸢盾|盾牌/.test(s))
      ? "shield_ward"
      : "shield_tower";
  }
  if (form === "治疗") {
    return isFantasy &&
      !/绷带|急救|包扎|药剂|药水|生命药|红药|治疗药|止血|注射|针剂|强心针|肾上腺|血清|医疗包/.test(
        s,
      )
      ? "heal_holy"
      : "heal_bandage";
  }
  if (form === "召唤") return isFantasy ? "barrage_spell" : "barrage_arrows";
  if (form === "控制") {
    return isFlail || isTether
      ? "ctrl_tether"
      : isFantasy || /冰封|冰牢|冻结|藤蔓|荆棘|缠绕|封印|锁扣|定格|禁锢/.test(s)
        ? "ctrl_rune"
        : "ctrl_tether";
  }
  if (form === "异变") return isFantasy ? "warp_rift" : "pierce_rapier";

  // 未显式指定 form 时按武器词根直推（链锤优先于普通重锤）
  if (isCrossbow) return "shot_crossbow";
  if (isBow) return "shot_bow";
  if (isFirearm) return "shot_firearm";
  if (isThrown) return "barrage_thrown";
  if (isStaff) return "shot_staff";
  if (isFlail || isTether) return "ctrl_tether";
  if (isSpear) return "pierce_spear";
  if (isAxe) return "blade_axe";
  if (isSaber) return "blade_saber";
  if (isSword) return "blade_sword";
  if (isHammer) return "blunt_hammer";
  if (isFist) return "blunt_fist";
  return null;
}

export function parseItemProfile(
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  hooks: CombatParserHooks | undefined,
  actorObj: Readonly<Record<string, unknown>> | null,
  statData: Readonly<Record<string, unknown>> | null | undefined,
  moveText: unknown,
  isHero = false,
): ItemProfile | null {
  const stat = kernel.isObj(statData) ? statData : {};
  const codex = kernel.isObj(stat["器物志"]) ? stat["器物志"] : {};
  const bag = kernel.isObj(stat["道具"]) ? stat["道具"] : {};
  const skills = kernel.isObj(stat["技能"]) ? stat["技能"] : {};
  const buffs = kernel.isObj(stat["状态Buff"]) ? stat["状态Buff"] : {};
  const move = String(moveText || "").trim();
  let rawItem = "";
  let pureName = "";
  const descParts: string[] = [];
  let stockQty: number | null = null;

  const moveSplit = /[·•]/.test(move) ? (move.split(/[·•]/)[0] ?? "").trim() : "";
  const matchMoveKey = (pk: string): boolean =>
    Boolean(
      pk &&
        move &&
        (move.includes(pk) ||
          pk.includes(move) ||
          (moveSplit && (moveSplit.includes(pk) || pk.includes(moveSplit)))),
    );

  if (isHero) {
    // 完整链条检索：器物志 -> 技能 -> 道具 -> 状态Buff（支持 奇物名·招式 拆分）
    for (const [ck, cv] of Object.entries(codex)) {
      const pk = stripItemName(ck);
      if (matchMoveKey(pk)) {
        rawItem = ck;
        pureName = pk;
        descParts.push(String(cv));
        break;
      }
    }
    if (!pureName) {
      for (const [sk, sv] of Object.entries(skills)) {
        const pk = stripItemName(sk);
        if (matchMoveKey(pk)) {
          rawItem = sk;
          pureName = pk;
          descParts.push(String(sv));
          break;
        }
      }
    }
    for (const [bk, qty] of Object.entries(bag)) {
      const pk = stripItemName(bk);
      if ((pureName && pk === pureName) || (!pureName && matchMoveKey(pk))) {
        if (!pureName) {
          rawItem = bk;
          pureName = pk;
        } else if (!/【/.test(rawItem) && /【/.test(bk)) {
          rawItem = bk;
        }
        stockQty = Number.isFinite(Number(qty)) ? Number(qty) : null;
        const noteM = bk.match(/[（(]([^）)]+)[）)]/);
        if (noteM?.[1] && !/详见/.test(noteM[1])) descParts.push(noteM[1].trim());
        break;
      }
    }
    if (pureName) {
      if (codex[pureName] !== undefined && !descParts.includes(String(codex[pureName]))) {
        descParts.push(String(codex[pureName]));
      }
      if (skills[pureName] !== undefined && !descParts.includes(String(skills[pureName]))) {
        descParts.push(String(skills[pureName]));
      }
      if (buffs[pureName] !== undefined) descParts.push(String(buffs[pureName]));
    }
    if (!pureName && kernel.isObj(actorObj)) {
      let rawWeapon = String(actorObj["当前武器"] || "").trim();
      if (/^无(?:\(|（|$)/.test(rawWeapon)) rawWeapon = "";
      const wp = stripItemName(rawWeapon);
      if (wp) {
        pureName = wp;
        rawItem = rawWeapon;
        for (const bk of Object.keys(bag)) {
          if (stripItemName(bk) === wp) {
            const noteM = bk.match(/[（(]([^）)]+)[）)]/);
            if (noteM?.[1] && !/详见/.test(noteM[1])) descParts.push(noteM[1].trim());
            break;
          }
        }
        if (codex[wp] !== undefined) descParts.push(String(codex[wp]));
      }
    }
  }
  if (
    !pureName &&
    /【[^】]+】|手雷|燃烧瓶|烟雾弹|闪光弹|毒气弹|炸弹|地雷|绊雷|陷阱|捕兽夹|药剂|药水|急救|解毒剂|绷带|注射|飞刀|投斧|标枪/.test(
      move,
    )
  ) {
    rawItem = move;
    const clean = move
      .replace(/^(?:投掷|抛投|扔出|饮用|注射|激活|布设|部署|引爆|使用|甩出)/, "")
      .trim();
    pureName = stripItemName(clean || move);
  }
  if (!pureName) {
    const wpItems = worldAdapters.getActiveItems();
    for (const it of wpItems) {
      if (testAssetMatch(it, move)) {
        rawItem = it.name || it.label || move;
        pureName = stripItemName(rawItem);
        break;
      }
    }
  }
  if (!pureName) return null;

  const desc = descParts.join(" | ");
  const combined = `${rawItem} ${desc} ${move}`;
  const quality = parseQualityTier(combined);
  const isConsumable =
    /消耗品|投掷|手雷|炸弹|燃烧瓶|烟雾弹|闪光弹|毒气弹|地雷|绊雷|陷阱|药剂|药水|急救|解毒剂|绷带|注射|饮用|引爆|布设/.test(
      combined,
    );

  let mode: ItemMode = "thrown_attack";
  if (/饮用|注射|包扎|绷带|药剂|药水|急救|解毒|治疗|恢复|自用|护盾|补给/.test(combined))
    mode = "self_apply";
  else if (/烟雾弹|烟幕|燃烧瓶|火海|毒气弹|毒雾|地雷|绊雷|陷阱|捕兽|布设|部署/.test(combined))
    mode = "field_deploy";

  let fieldHazard: ItemFieldHazard | null = null;
  if (mode === "field_deploy") {
    if (/烟雾|烟幕/.test(combined))
      fieldHazard = { kind: "smoke", label: "浓烟遮蔽", toneKey: "GOLD" };
    else if (/地雷|绊雷|陷阱|捕兽|地刺/.test(combined))
      fieldHazard = { kind: "trap", label: "地面陷阱", toneKey: "RED" };
    else if (/毒气|毒雾|酸液|腐蚀/.test(combined))
      fieldHazard = { kind: "toxic_zone", label: "毒雾蚀区", toneKey: "GREEN" };
    else fieldHazard = { kind: "fire_zone", label: "灼烧火区", toneKey: "RED" };
  }

  let charges = "";
  const chM = combined.match(/(?:充能|耐久|弹药|弹匣)\s*[:：]?\s*(\d+\s*\/\s*\d+)/);
  if (chM?.[1]) charges = chM[1].replace(/\s+/g, "");
  else if (isConsumable && stockQty !== null) charges = `-1 (余${Math.max(0, stockQty - 1)})`;
  else if (isConsumable) charges = "消耗x1";

  let subEntities: ItemSubEntities | null = null;
  if (/触手|触须/.test(combined)) subEntities = { count: 3, form: "tentacle" };
  else if (/浮游炮|无人机|浮游翼/.test(combined)) subEntities = { count: 3, form: "funnel" };
  else if (/飞剑|剑阵|御剑/.test(combined)) subEntities = { count: 3, form: "flying_sword" };
  else if (/浮游球|光球|星核|法球群/.test(combined)) subEntities = { count: 3, form: "orb" };

  const channels: ItemChannel[] = [];
  if (desc) {
    for (const seg of desc
      .split(/[|｜;；]/)
      .map((x) => x.trim())
      .filter(Boolean)
      .slice(0, 4)) {
      const chTone: ToneKey = /火|燃/.test(seg)
        ? "RED"
        : /冰|雷|盾/.test(seg)
          ? "CYAN"
          : /毒|疗/.test(seg)
            ? "GREEN"
            : /暗|诅/.test(seg)
              ? "VIOLET"
              : "GOLD";
      channels.push({
        id: `ch_${channels.length}`,
        label: seg.slice(0, 14),
        toneKey: chTone,
        effectKind: /盾/.test(seg) ? "shield" : /疗|回血/.test(seg) ? "heal" : "attack",
      });
    }
  }

  let profile: ItemProfile = {
    rawName: rawItem,
    name: pureName,
    isConsumable,
    stockQty,
    mode,
    modeLabel: ITEM_MODE_LABELS[mode] || "投掷辅助",
    fieldHazard,
    qualityTier: quality.tier,
    qualityLabel: quality.label,
    iconKey: kernel.classifyWeaponIcon(pureName, combined, mode),
    charges,
    weaponWeight: classifyWeaponWeight(`${pureName} ${desc}`),
    desc,
    subEntities,
    channels,
  };
  const patched = hooks?.resolveItemAction?.(profile, combined);
  if (patched && kernel.isObj(patched)) {
    profile = { ...profile, ...patched };
  }
  return profile;
}

export function gateMaterialByDomainAndAdapter(
  worldAdapters: WorldAdapterRegistry,
  mat: string,
  worldDomain: CombatWorldDomain,
  envOverride?: CombatWorldEnvelope | null,
): string {
  let out = mat;
  // 核心物理域门控：纯写实域严禁漏出西幻元素材质
  if (worldDomain === "realistic") {
    if (out === "thermal_flame") out = "thermal_smoke";
    else if (out === "cryo_shard" || out === "holy_light") out = "steel";
    else if (out === "voltaic_arc" || out === "shadow_void") out = "kinetic_shock";
  }
  const allowedMats = Array.isArray(envOverride?.material)
    ? envOverride.material
    : (envOverride?.allowedMaterials ?? worldAdapters.composeEnvelope().allowedMaterials);
  if (Array.isArray(allowedMats) && allowedMats.length > 0) {
    if (!allowedMats.includes(out)) out = allowedMats[0] ?? out;
  }
  return out;
}

// V7.0 + V7.2 融合路由漏斗（T0适配器 -> T0.5正交标签 -> T1标志武器与招式 -> T2器物/管道 -> T3域兜底）
export function resolveSemantics(
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  moveText: unknown,
  resultText: unknown,
  seedKey: string,
  worldDomain: CombatWorldDomain,
  artifact: ItemProfile | null,
  unitPipeHint: string,
  envOverride?: CombatWorldEnvelope | null,
): ResolvedSemantics {
  const probe =
    `${String(moveText || "")} ${String(resultText || "")} ${unitPipeHint || ""}`.trim();
  const artProbe = artifact
    ? `${artifact.rawName || ""} ${artifact.name || ""} ${artifact.desc || ""}`.trim()
    : "";
  const fullProbe = `${probe} ${artProbe}`.trim();
  const ad: CombatWorldEnvelope = envOverride ?? worldAdapters.composeEnvelope();
  const adLabel = ad.labelText || ad.label || "扩展包";

  // T0: 外部声明式适配器优先词素
  if (Array.isArray(ad.semanticRules)) {
    for (const rawRule of ad.semanticRules) {
      const rule: CombatSemanticRule = rawRule;
      if (rule.re?.test(fullProbe)) {
        return {
          form: rule.form || "斩击",
          elem: rule.elem || "无",
          mech: rule.mech ?? null,
          topology: rule.topology || "attack",
          weaponKey: rule.weaponKey || "blade_sword",
          weaponVariant: rule.weaponVariant ?? null,
          customVfxId: rule.customVfxId ?? null,
          trajectory: rule.trajectory || "close_slash",
          material: gateMaterialByDomainAndAdapter(
            worldAdapters,
            rule.material || "steel",
            worldDomain,
            envOverride,
          ),
          cadence: rule.cadence || "standard",
          toneKey: rule.toneKey || "GOLD",
          explicitOrtho: false,
          routeTier: `T0·${adLabel}`,
        };
      }
    }
  }

  // T0.5: Ruleset v8.1.0 显式三轴正交标签 [形态/属性/机制]
  const ortho = extractOrthoTags(probe);

  // 推断 elem（先正交标签，再词素）
  let elem = ortho.elem;
  if (!elem) {
    for (const er of ELEM_LEXEMES) {
      if (er.re.test(probe)) {
        elem = er.elem;
        break;
      }
    }
  }
  if (!elem && artProbe) {
    for (const er of ELEM_LEXEMES) {
      if (er.re.test(artProbe)) {
        elem = er.elem;
        break;
      }
    }
  }
  const resolvedElem = elem || "无";

  // 推断 form 与 topology
  let form = ortho.form;
  let topology = "attack";
  let routeTier = ortho.explicit
    ? `T0.5·正交[${[ortho.form, ortho.elem, ortho.mech].filter(Boolean).join("/")}]`
    : "";

  if (!form && artifact && artifact.mode === "self_apply") {
    form = /护盾|护罩|屏障|铁壁|防爆/.test(fullProbe) ? "护盾" : "治疗";
    topology = "support";
    routeTier = "T1·自用补给";
  }
  if (!form) {
    for (const rule of UNIVERSAL_SEMANTIC_RULES) {
      if (rule.re.test(probe)) {
        form = rule.form;
        topology = rule.topology;
        if (!routeTier) routeTier = "T1·招式语义";
        break;
      }
    }
  }

  // 由攻击类型代表延伸对应标志武器原型（先查招式本体，再查器物/管道）
  let weaponKey =
    resolveWeaponArchetype(form, probe, worldDomain) ||
    resolveWeaponArchetype(form, fullProbe, worldDomain);
  if (!form && weaponKey) {
    const matchedArchetype = WEAPON_ARCHETYPES[weaponKey];
    if (matchedArchetype) {
      form = matchedArchetype.form;
      if (!routeTier) routeTier = `T2·武器(${matchedArchetype.label})`;
    }
  }
  if (!form) {
    // T3: 确定性物理/西幻域兜底
    const fallbackWeapons =
      worldDomain === "fantasy"
        ? ["blade_sword", "pierce_spear", "shot_bow", "shot_staff", "blunt_hammer"]
        : ["blade_sword", "pierce_spear", "shot_bow", "shot_firearm", "blunt_fist"];
    const pickedKey =
      fallbackWeapons[kernel.hash32(seedKey || probe || "x") % fallbackWeapons.length] ??
      "blade_sword";
    weaponKey = pickedKey;
    form = (WEAPON_ARCHETYPES[pickedKey] ?? DEFAULT_BLADE_SWORD).form;
    routeTier = "T3·域兜底";
  }
  if (!weaponKey) weaponKey = resolveWeaponArchetype(form, fullProbe, worldDomain) || "blade_sword";

  const wa = WEAPON_ARCHETYPES[weaponKey] ?? DEFAULT_BLADE_SWORD;
  if (form === "护盾" || form === "治疗") topology = "support";
  else if (form === "控制") topology = "status_control";

  // 材质由属性 × 世界域决定（无属性则继承武器基底材质）
  const elemMap = ELEM_TO_MATERIAL[resolvedElem] ?? DEFAULT_ELEM_MATERIAL;
  const rawMat = resolvedElem !== "无" ? elemMap[worldDomain] : wa.material;
  let trajectory = wa.trajectory;
  let toneKey: ToneKey = resolvedElem !== "无" && elemMap.toneKey ? elemMap.toneKey : wa.toneKey;
  // 写实域下若属性为冰/雷/光/暗/精神且被门控回冷铁/动能，色调同步回归冷铁/金/红，彻底杜绝写实域荧光泄漏
  if (
    worldDomain === "realistic" &&
    (resolvedElem === "冰" ||
      resolvedElem === "雷" ||
      resolvedElem === "光" ||
      resolvedElem === "暗" ||
      resolvedElem === "精神")
  ) {
    toneKey = wa.toneKey;
  }
  // 收编 sky_drop 与 chain_zigzag 孤儿轨迹，确保 20 条轨迹皆有自然语义入口
  if (topology === "attack") {
    if (/高空|俯砸|跃砸|天坠|陨落|陨石|炮击|轰炸|天降/.test(probe)) {
      trajectory = "sky_drop";
    } else if (
      worldDomain === "fantasy" &&
      resolvedElem === "雷" &&
      (weaponKey === "shot_staff" || weaponKey === "barrage_spell" || /雷|闪电|电弧/.test(probe))
    ) {
      trajectory = "chain_zigzag";
    } else if (
      worldDomain === "fantasy" &&
      resolvedElem === "火" &&
      form === "弹幕" &&
      weaponKey === "barrage_spell"
    ) {
      trajectory = "sky_drop";
    }
  }

  return {
    form,
    elem: resolvedElem,
    mech: ortho.mech,
    explicitOrtho: ortho.explicit,
    topology,
    weaponKey,
    weaponLabel: wa.label,
    trajectory,
    material: gateMaterialByDomainAndAdapter(worldAdapters, rawMat, worldDomain, envOverride),
    cadence: wa.cadence,
    toneKey,
    routeTier: routeTier || `T1·${wa.label}`,
  };
}

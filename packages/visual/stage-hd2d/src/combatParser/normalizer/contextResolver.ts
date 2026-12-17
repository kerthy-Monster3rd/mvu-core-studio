import { parseBuffPool, type WorldAdapterRegistry } from "@mvu/pixel-core";

export type ParsedBuffPool = ReturnType<typeof parseBuffPool>;

import type { StageCanvasKernel } from "../../types.js";
import { parseRawFightBlock, parseRoundHeader } from "../rawTextParser.js";
import { detectWorldDomain } from "../resolvers.js";
import type {
  CombatParserHooks,
  CombatSceneBeatInput,
  CombatSceneInput,
  CombatSceneOverrideInput,
  CombatWorldDomain,
  CombatWorldDomainInfo,
  CombatWorldEnvelope,
  RawFightAction,
  RawFightBlock,
  RoundHeaderInfo,
} from "../types.js";

export interface NormalizerContextDeps {
  readonly kernel: StageCanvasKernel;
  readonly worldAdapters: WorldAdapterRegistry;
  readonly hooks?: CombatParserHooks;
}

export interface NormalizerContext {
  readonly kernel: StageCanvasKernel;
  readonly worldAdapters: WorldAdapterRegistry;
  readonly hooks?: CombatParserHooks;
  readonly input: CombatSceneInput;
  readonly rawParsed: Partial<RawFightBlock>;
  readonly scene: CombatSceneOverrideInput;
  readonly stat: Record<string, unknown>;
  readonly envObj: Record<string, unknown>;
  readonly heroObj: Record<string, unknown>;
  readonly buffObj: Record<string, unknown>;
  readonly combatObj: Record<string, unknown>;
  readonly roleMap: Record<string, unknown>;
  readonly skillMap: Record<string, unknown>;
  readonly prevStat: Record<string, unknown> | null;
  readonly prevRoleMap: Record<string, unknown>;
  readonly rawActions: readonly RawFightAction[];
  readonly rawSceneBeats: readonly CombatSceneBeatInput[];
  readonly combatFoesObj: Record<string, unknown>;
  readonly combatAlliesObj: Record<string, unknown>;
  readonly packIds: readonly string[];
  readonly packLabels: readonly string[];
  readonly packLabelText: string;
  readonly composedEnv: CombatWorldEnvelope;
  readonly worldDomain: CombatWorldDomain;
  readonly domainInfo: CombatWorldDomainInfo;
  readonly roundInfo: RoundHeaderInfo;
  readonly curBuffs: ParsedBuffPool;
  readonly loc: string;
  readonly seed: number;
  readonly geneSeed: number;
  readonly recipeSalt: number;
  readonly chaosMix: boolean;
  readonly recipeLock: Readonly<Record<string, unknown>>;
}

export function resolveNormalizerContext(
  deps: NormalizerContextDeps,
  input: CombatSceneInput = {},
): NormalizerContext {
  const { kernel: K, worldAdapters: WA, hooks } = deps;

  const rawParsed: Partial<RawFightBlock> = input.rawFightText
    ? parseRawFightBlock(input.rawFightText)
    : K.isObj(input.parsed)
      ? (input.parsed as Partial<RawFightBlock>)
      : {};
  const scene: CombatSceneOverrideInput = input.scene ?? {};
  const stat = K.isObj(input.statData) ? input.statData : {};
  const envObj = K.isObj(stat.环境) ? stat.环境 : {};
  const heroObj = K.isObj(stat.主角) ? stat.主角 : {};
  const buffObj = K.isObj(stat.状态Buff) ? stat.状态Buff : {};
  const combatObj = K.isObj(stat.战斗) ? stat.战斗 : {};
  const roleMap = K.isObj(stat.角色) ? stat.角色 : {};
  const skillMap = K.isObj(stat.技能) ? stat.技能 : {};
  const prevStat = K.isObj(input.prevStat) ? input.prevStat : null;
  const prevRoleMap = prevStat && K.isObj(prevStat.角色) ? prevStat.角色 : {};

  const rawActions: readonly RawFightAction[] = Array.isArray(rawParsed.actions)
    ? rawParsed.actions
    : [];
  const rawSceneBeats: readonly CombatSceneBeatInput[] = Array.isArray(scene.beats)
    ? scene.beats
    : [];
  const combatFoesObj = K.isObj(combatObj.敌方) ? combatObj.敌方 : {};
  const combatAlliesObj = K.isObj(combatObj.友方) ? combatObj.友方 : {};

  const domainProbe = [
    String(envObj.地点 || scene.loc || ""),
    String(heroObj.职业与等级 || ""),
    String(heroObj.当前武器 || ""),
    String(heroObj.当前防具 || ""),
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
    rawParsed.round || combatObj.回合 || scene.round || "R01",
    rawParsed.init || rawParsed.initiativeRaw || combatObj.回合 || "",
  );
  const curBuffs = parseBuffPool(buffObj);
  const loc = String(envObj.地点 || scene.loc || "").trim();
  const seed =
    (scene.seed ?? 0) >>> 0 || K.hash32(`${roundInfo.roundTag}|${loc}|${rawActions.length || 1}`);
  const geneSeed = (scene.geneSeed ?? 0) >>> 0 || seed;
  const recipeSalt = (scene.recipeSalt ?? 0) >>> 0;
  const chaosMix = Boolean(scene.chaosMix);
  const recipeLock = K.isObj(scene.recipeLock) ? scene.recipeLock : {};

  return {
    kernel: K,
    worldAdapters: WA,
    hooks,
    input,
    rawParsed,
    scene,
    stat,
    envObj,
    heroObj,
    buffObj,
    combatObj,
    roleMap,
    skillMap,
    prevStat,
    prevRoleMap,
    rawActions,
    rawSceneBeats,
    combatFoesObj,
    combatAlliesObj,
    packIds,
    packLabels,
    packLabelText,
    composedEnv,
    worldDomain,
    domainInfo,
    roundInfo,
    curBuffs,
    loc,
    seed,
    geneSeed,
    recipeSalt,
    chaosMix,
    recipeLock,
  };
}

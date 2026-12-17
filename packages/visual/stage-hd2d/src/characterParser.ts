import type {
  CharacterRig,
  HumanRigDna,
  NormalizedCharacterProfile,
  ToneKey,
  UnitArchetype,
  WorldAdapterRegistry,
  WorldEnvelope,
} from "@mvu/pixel-core";
import {
  CQ_ENGINE_VERSION,
  classifyArchetype,
  inferBiomeAndAtmo,
  isRecord,
  normalizeCharacterProfile,
  parseTimebarText,
  safeInt,
} from "@mvu/pixel-core";
import type {
  StageActorProjection,
  StageDomainProjectionAdapter,
  StageEnvironmentProjection,
  StageMetricPill,
} from "@mvu/protocol";
import { createLegacyStatProjectionAdapter } from "./legacyStatProjectionAdapter.js";
import type { PerfTier, StageCanvasKernel } from "./types.js";

/* ==================== L2a · 02_CHARACTER ATOMIC PARSER (v4.0.0-pure-universal-dna) ==================== */

export const CHARACTER_PARSER_VER = "4.0.0-pure-universal-dna";

/**
 * @deprecated Legacy O-05 fallback for callers that omit `projectionAdapter`
 * (`host-mock/src/visualLazyLoader.ts`, presets without `createStageProjectionAdapter`).
 * Prefer injecting an explicit `StageDomainProjectionAdapter`.
 */
function resolveCharacterProjectionAdapter(explicitAdapter?: StageDomainProjectionAdapter): {
  readonly adapter: StageDomainProjectionAdapter;
  readonly isExplicit: boolean;
} {
  return explicitAdapter
    ? { adapter: explicitAdapter, isExplicit: true }
    : { adapter: createLegacyStatProjectionAdapter(), isExplicit: false };
}

export interface CharacterPanelMetrics {
  readonly hp: number;
  readonly ac: number;
  readonly dc: number;
  readonly isCivilian: boolean;
  readonly threat: number;
  readonly statPills: readonly string[];
  readonly metricPills?: readonly StageMetricPill[];
}

export interface CharacterTraits {
  personality: string;
  speechStyle: string;
  quote: string;
  appearance: string;
  relation: string;
  status: string;
}

export interface CharacterSpriteDna extends HumanRigDna {
  readonly bodyRig: string;
  readonly headBase: string;
  readonly hairSlot: string;
  readonly headSlot: string;
  readonly faceSlot: string;
  readonly garbSlot: string;
  readonly handSlot: string;
  readonly backSlot: string;
  readonly blushMode: string;
  readonly colorTheme: string;
  readonly auraSlot: string;
  readonly poseState: string;
  readonly legsSlot?: string;
  readonly iconKey: string;
  readonly arch: UnitArchetype;
}

export type CharacterChangeKind =
  "camp_flip" | "role_evolve" | "status_shift" | "relation_shift" | "panel_upgrade";

export type CharacterStageVariant = "boss_rift" | "heroic_cut" | "crisis_shift" | "dossier";

export type CharacterWaveform =
  "MANIC_SPIKE" | "RESONANT_SINE" | "GLITCH_NOISE" | "SQUARE_DATA" | "HEARTBEAT";

export interface CharacterChangeItem {
  readonly field: string;
  readonly prev: string;
  readonly cur: string;
  readonly toneKey: ToneKey;
}

export interface CharacterDiffResult {
  readonly mode: "debut" | "change";
  readonly isBaselineLost: boolean;
  readonly primaryKind: CharacterChangeKind | null;
  readonly isRecovery: boolean;
  readonly changeKinds: readonly CharacterChangeKind[];
  readonly changes: readonly CharacterChangeItem[];
  readonly prevProfile: NormalizedCharacterProfile | null;
  readonly prevMetrics?: CharacterPanelMetrics;
  readonly prevTraits?: CharacterTraits;
}

export interface CharacterTimelineEvent {
  readonly phase: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly label: string;
  readonly hitStopMs?: number;
  readonly frameBreak?: boolean;
  readonly sealAtMs?: number;
}

export interface CharacterDnaLock {
  readonly bodyRig?: string;
  readonly headBase?: string;
  readonly hairSlot?: string;
  readonly headSlot?: string;
  readonly faceSlot?: string;
  readonly garbSlot?: string;
  readonly handSlot?: string;
  readonly auraSlot?: string;
  readonly poseState?: string;
  readonly legsSlot?: string;
  readonly backSlot?: string;
  readonly blushMode?: string;
  readonly colorTheme?: string;
}

export interface CharacterControlOverrides {
  readonly worldPacks?: readonly string[];
  readonly geneSeed?: number;
  readonly modeOverride?: "auto" | "debut" | "change";
  readonly changeKindOverride?: "auto" | CharacterChangeKind;
  readonly dnaLock?: CharacterDnaLock;
  readonly layoutLock?: "auto" | CharacterStageVariant;
  readonly waveLock?: "auto" | CharacterWaveform;
  readonly cqColorMode?: "cq_orig" | "mvu" | string;
  readonly outlineMode?: string;
  readonly outlineRatio?: number;
  readonly animPreset?: string;
  readonly plaquePreview?: boolean;
  readonly customRig?: CharacterRig | null;
  readonly playbackSpeed?: number;
  readonly enableFrameBreak?: boolean;
}

export interface CharacterSceneMeta {
  readonly name?: string;
  readonly camp?: string;
  readonly role?: string;
  readonly isEnemy?: boolean;
}

export interface CharacterSceneHints {
  readonly loc?: string;
  readonly seed?: number;
  readonly indoor?: boolean;
  readonly atmo?: string;
  readonly propStyle?: string;
  readonly weather?: string;
  readonly meta?: CharacterSceneMeta;
  readonly statData?: Readonly<Record<string, unknown>> | null;
  readonly prevStat?: Readonly<Record<string, unknown>> | null;
  readonly prevParsed?: unknown;
  readonly controlOverrides?: CharacterControlOverrides;
  readonly projectionAdapter?: StageDomainProjectionAdapter;
}

export interface CharacterFloorCtx {
  readonly floorId?: number;
  readonly timebarText?: string;
  readonly isBaselineLost?: boolean;
  readonly statData?: Readonly<Record<string, unknown>> | null;
  readonly rawStat?: Readonly<Record<string, unknown>> | null;
  readonly prevStat?: Readonly<Record<string, unknown>> | null;
  readonly prevStatData?: Readonly<Record<string, unknown>> | null;
  readonly prevParsed?: unknown;
  readonly projectionAdapter?: StageDomainProjectionAdapter;
}

export interface CharacterSceneInput {
  readonly parsed?: unknown;
  readonly scene?: CharacterSceneHints;
  readonly floorCtx?: CharacterFloorCtx;
  readonly statData?: Readonly<Record<string, unknown>> | null;
  readonly prevStat?: Readonly<Record<string, unknown>> | null;
  readonly prevParsed?: unknown;
  readonly controlOverrides?: CharacterControlOverrides;
  readonly projectionAdapter?: StageDomainProjectionAdapter;
}

export interface CharacterStageRosterEntry extends NormalizedCharacterProfile {
  readonly metrics: CharacterPanelMetrics;
  readonly traits: CharacterTraits;
  readonly spriteDna: CharacterSpriteDna;
  readonly toneKey: ToneKey;
  readonly stageVariant: CharacterStageVariant;
  readonly waveform: CharacterWaveform;
  readonly sealText: string;
  readonly badgeText: string;
}

export interface CharacterStageData {
  readonly context: {
    readonly floorId: number;
    readonly kind: "character";
    readonly seed: number;
    readonly geneSeed: number;
    readonly activeWorldPacks: readonly string[];
    readonly worldPackLabels: readonly string[];
    readonly worldDomain: "arcane" | "grounded";
    readonly worldDomainLabel: string;
    readonly biome: string;
    readonly indoor: boolean;
    readonly atmo: string;
    readonly weather: string;
    readonly loc: string;
    readonly locSummary: string;
    readonly time: string;
  };
  readonly roster: {
    readonly character: CharacterStageRosterEntry;
  };
  readonly timeline: {
    readonly mode: "debut" | "change";
    readonly beatMs: number;
    readonly durationMs: number;
    readonly events: readonly CharacterTimelineEvent[];
  };
  readonly delta: {
    readonly characterDiff: {
      readonly mode: "debut" | "change";
      readonly isBaselineLost: boolean;
      readonly primaryKind: CharacterChangeKind | null;
      readonly isRecovery: boolean;
      readonly changeKinds: readonly CharacterChangeKind[];
      readonly changes: readonly CharacterChangeItem[];
      readonly prevSpriteDna: CharacterSpriteDna | null;
      readonly prevToneKey: ToneKey | null;
      readonly prevCamp: string;
      readonly prevRole: string;
    };
  };
  readonly control: {
    readonly parserVersion: string;
    readonly engineVersion: string;
    readonly paletteId: string;
    readonly perfTier: PerfTier;
    readonly playbackSpeed: number;
    readonly enableFrameBreak: boolean;
    readonly cqColorMode: string;
    readonly outlineMode: string;
    readonly outlineRatio: number;
    readonly animPreset: string;
    readonly plaquePreview: boolean;
    readonly customRig: CharacterRig | null;
    readonly dnaLock: CharacterDnaLock;
    readonly layoutLock: "auto" | CharacterStageVariant;
    readonly waveLock: "auto" | CharacterWaveform;
  };
}

export interface CharacterDiffOptions {
  readonly prevParsed?: unknown;
  readonly prevStat?: Readonly<Record<string, unknown>> | null;
  readonly scene?: CharacterSceneHints;
  readonly isBaselineLost?: boolean;
  readonly modeOverride?: "auto" | "debut" | "change";
  readonly forceChangeKind?: "auto" | CharacterChangeKind;
  readonly projectionAdapter?: StageDomainProjectionAdapter;
}

export interface CharacterParser {
  readonly PARSER_VER: string;
  parsePanelMetrics(panelStr: unknown): CharacterPanelMetrics;
  decodeSpriteDna(
    profile: NormalizedCharacterProfile,
    metrics: CharacterPanelMetrics,
    traits: CharacterTraits,
    envEnvelope: WorldEnvelope | null | undefined,
    seed: number,
  ): CharacterSpriteDna;
  normalizeCharacterScene(input?: CharacterSceneInput): CharacterStageData;
  setProjectionAdapter?(adapter?: StageDomainProjectionAdapter): void;
}

function defaultClamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function parsePanelMetrics(
  panelStr: unknown,
  clampFn: (v: number, lo: number, hi: number) => number = defaultClamp,
): CharacterPanelMetrics {
  const s = String(panelStr ?? "");
  const hpM = s.match(/(?:MaxHP|HP|生命值?)\s*[:：=]?\s*(\d+)/i);
  const acM = s.match(/(?:AC|护甲|防御)\s*[:：=]?\s*(\d+)/i);
  const dcM = s.match(/(?:DC|难度|威压)\s*[:：=]?\s*(\d+)/i);
  const hp = hpM ? safeInt(hpM[1], 0) : 0;
  const ac = acM ? safeInt(acM[1], 0) : 0;
  const dc = dcM ? safeInt(dcM[1], 0) : 0;
  const isCivilian =
    (/平民|非战|无武装|普通人/.test(s) && hp === 0) || (hp === 0 && ac === 0 && dc === 0);
  let threat = 18;
  if (!isCivilian) {
    threat = clampFn(Math.round(hp * 0.62 + ac * 1.45 + dc * 1.25), 22, 100);
    if (hp >= 80) threat = Math.max(threat, 88);
  }
  const statPills: string[] = [];
  if (hp > 0) statPills.push(`HP ${hp}`);
  if (ac > 0) statPills.push(`AC ${ac}`);
  if (dc > 0) statPills.push(`DC ${dc}`);
  return { hp, ac, dc, isCivilian, threat, statPills };
}

export function extractTraits(
  details: readonly { readonly k: string; readonly v: string }[] | undefined,
): CharacterTraits {
  const out: CharacterTraits = {
    personality: "",
    speechStyle: "",
    quote: "",
    appearance: "",
    relation: "",
    status: "",
  };
  if (!Array.isArray(details)) return out;
  for (const d of details) {
    const k = String(d?.k ?? "").trim();
    const v = String(d?.v ?? "").trim();
    if (!k || !v) continue;
    if (/性格底色|性格|气质/.test(k)) out.personality = v;
    else if (/语言风格|口吻|语态/.test(k)) out.speechStyle = v;
    else if (/典型台词|台词|语录|口头禅/.test(k)) out.quote = v;
    else if (/外观|武装|外貌|装束|特征/.test(k))
      out.appearance = out.appearance ? `${out.appearance} ${v}` : v;
    else if (/关系|态度|好感|阵营变化/.test(k)) out.relation = v;
    else if (/状态|伤势|阶段/.test(k)) out.status = v;
  }
  return out;
}

export function decodeSpriteDna(
  profile: NormalizedCharacterProfile,
  _metrics: CharacterPanelMetrics,
  _traits: CharacterTraits,
  _envEnvelope: WorldEnvelope | null | undefined,
  _seed: number,
  kernel: Pick<StageCanvasKernel, "classifyWeaponIcon">,
): CharacterSpriteDna {
  const full = [
    profile.target,
    profile.camp,
    profile.role,
    profile.panel,
    (profile.keywords || []).join(" "),
    (profile.details || []).map((d) => `${d.k} ${d.v}`).join(" "),
  ].join(" ");
  const arch = classifyArchetype(full, /载具|装甲|机甲/.test(full));
  const headBase = /男|少年|大叔|硬汉/.test(full)
    ? "male"
    : /中性|学者|未知/.test(full)
      ? "universal"
      : "female";
  const faceSlot = /目镜|护目|赛博|扫光/.test(full)
    ? "visor_scan"
    : /眼罩|独眼|战损/.test(full)
      ? "scarred"
      : /觉醒|亮瞳|发光/.test(full)
        ? "glow"
        : /冷峻|冷酷|漠然/.test(full)
          ? "cold"
          : headBase === "male" || /坚毅|严肃/.test(full)
            ? "determined"
            : "smile";
  const poseState = /浮空|漂浮|悬浮/.test(full)
    ? "float"
    : /倒地|重伤|昏迷/.test(full)
      ? "downed"
      : "stand";

  return {
    bodyRig: "human",
    headBase,
    hairSlot: "none",
    headSlot: "none",
    faceSlot,
    garbSlot: "neutral",
    handSlot: "none",
    backSlot: "none",
    blushMode: headBase === "male" ? "none" : "auto",
    colorTheme: "NEUTRAL",
    auraSlot: "none",
    poseState,
    iconKey: kernel.classifyWeaponIcon(profile.role, full, ""),
    arch,
  };
}

function resolveToneKey(
  profile: NormalizedCharacterProfile,
  _metrics: CharacterPanelMetrics,
  envEnvelope: WorldEnvelope | null | undefined,
  changeDiff: CharacterDiffResult | null,
): ToneKey {
  const full = `${profile.camp} ${profile.role} ${(profile.keywords || []).join(" ")}`;
  const hasFantasy = Boolean(envEnvelope?.hasFantasy);
  if (changeDiff && changeDiff.mode === "change") {
    const pk = changeDiff.primaryKind;
    if (pk === "camp_flip") return profile.isEnemy ? "RED" : "CYAN";
    if (pk === "role_evolve") return hasFantasy ? "GOLD" : "CYAN";
    if (pk === "relation_shift") return "GREEN";
    if (pk === "status_shift") return changeDiff.isRecovery ? "GREEN" : "RED";
  }
  if (profile.isEnemy) {
    if (hasFantasy && /暗影|亡灵|深渊|诅咒|幽影|灵体/.test(full) && !/红|血|火|炎|魔王/.test(full))
      return "VIOLET";
    return "RED";
  }
  if (/友方|同伴|盟友|\bally\b/i.test(profile.camp)) {
    if (/光明|圣焰|太阳|金/.test(full)) return "GOLD";
    if (/自然|药|医|游侠|森|治愈/.test(full)) return "GREEN";
    if (/骑士|剑|圣|先锋|卫|铁壁|翼装/.test(full)) return "CYAN";
    return "GOLD";
  }
  if (hasFantasy && /秘|占|灵|影/.test(full)) return "VIOLET";
  if (/绯|红|双刃/.test(full)) return "RED";
  if (/医|药|商|森/.test(full)) return "GREEN";
  return "GOLD";
}

function resolveStageVariant(
  profile: NormalizedCharacterProfile,
  metrics: CharacterPanelMetrics,
  changeDiff: CharacterDiffResult | null,
): CharacterStageVariant {
  if (changeDiff && changeDiff.mode === "change") {
    if (changeDiff.primaryKind === "camp_flip") return "boss_rift";
    if (changeDiff.primaryKind === "role_evolve") return "heroic_cut";
    if (changeDiff.primaryKind === "status_shift") return "crisis_shift";
    return "dossier";
  }
  if (
    metrics.threat >= 82 ||
    /首领|BOSS|魔王|领主|统帅|霸主/i.test(`${profile.role} ${profile.target}`)
  ) {
    return "boss_rift";
  }
  if (
    metrics.isCivilian ||
    /掌柜|侦探|学者|医师|商人|平民/.test(`${profile.role} ${profile.panel}`)
  ) {
    return "dossier";
  }
  if (profile.isEnemy || /骑士|剑士|战士|先锋|猎手|刺客|游侠|翼装/.test(profile.role))
    return "heroic_cut";
  return "dossier";
}

function resolveWaveform(
  stageVariant: CharacterStageVariant,
  metrics: CharacterPanelMetrics,
  changeDiff: CharacterDiffResult | null,
): CharacterWaveform {
  if (changeDiff && changeDiff.mode === "change") {
    if (changeDiff.primaryKind === "camp_flip") return "MANIC_SPIKE";
    if (changeDiff.primaryKind === "role_evolve") return "RESONANT_SINE";
    if (changeDiff.primaryKind === "status_shift") {
      return changeDiff.isRecovery ? "RESONANT_SINE" : "GLITCH_NOISE";
    }
    if (changeDiff.primaryKind === "relation_shift") return "RESONANT_SINE";
  }
  if (stageVariant === "boss_rift" || metrics.threat >= 80) return "MANIC_SPIKE";
  if (stageVariant === "heroic_cut") return "SQUARE_DATA";
  return "HEARTBEAT";
}

function formatActorMetricPill(pill: StageMetricPill): string {
  const valTxt = pill.displayText ?? `${pill.value}${pill.unit ?? ""}`;
  return `${pill.label} ${valTxt}`.trim();
}

function buildProfileFromActorProjection(
  actor: StageActorProjection,
  parsed: unknown,
  scene: CharacterSceneHints,
): NormalizedCharacterProfile {
  const p = isRecord(parsed) ? parsed : {};
  const panelParts: string[] = [];
  if (typeof actor.hp === "number" && Number.isFinite(actor.hp)) {
    panelParts.push(`HP ${actor.hp}`);
  }
  if (actor.metrics?.length) {
    for (const m of actor.metrics) {
      panelParts.push(formatActorMetricPill(m));
    }
  }
  const statusList = [...(actor.statuses ?? []), ...(actor.debuffs ?? [])].filter(Boolean);
  const camp = actor.side === "enemy" ? "enemy" : actor.side === "ally" ? "ally" : "neutral";
  const profile = normalizeCharacterProfile(
    {
      ...p,
      target: typeof p.target === "string" && p.target.trim() ? p.target : actor.name,
      camp: typeof p.camp === "string" && p.camp.trim() ? p.camp : camp,
      role: typeof p.role === "string" && p.role.trim() ? p.role : (actor.roleTitle ?? ""),
      panel: typeof p.panel === "string" && p.panel.trim() ? p.panel : panelParts.join(" · "),
      keywords: Array.isArray(p.keywords) && p.keywords.length > 0 ? p.keywords : statusList,
    },
    {
      ...scene,
      meta: {
        ...scene.meta,
        name: scene.meta?.name ?? actor.name,
        camp: scene.meta?.camp ?? camp,
        role: scene.meta?.role ?? actor.roleTitle,
        isEnemy: scene.meta?.isEnemy ?? actor.side === "enemy",
      },
    },
  );
  return profile;
}

function buildMetricsFromActorProjection(
  actor: StageActorProjection,
  parsedMetrics: CharacterPanelMetrics,
  clampFn: (v: number, lo: number, hi: number) => number,
): CharacterPanelMetrics {
  const hp =
    typeof actor.hp === "number" && Number.isFinite(actor.hp) ? actor.hp : parsedMetrics.hp;
  const maxHp = typeof actor.maxHp === "number" && Number.isFinite(actor.maxHp) ? actor.maxHp : hp;
  const metricPills = actor.metrics ?? [];
  const statPills: string[] = [];
  if (hp > 0) {
    statPills.push(maxHp > 0 && maxHp !== hp ? `HP ${hp}/${maxHp}` : `HP ${hp}`);
  }
  for (const m of metricPills) {
    const labelLower = m.label.toLowerCase();
    if (hp > 0 && (labelLower === "hp" || labelLower === "生命值")) continue;
    statPills.push(formatActorMetricPill(m));
  }
  for (const p of parsedMetrics.statPills) {
    if (!statPills.includes(p)) statPills.push(p);
  }
  const hasMetrics = hp > 0 || metricPills.length > 0 || !parsedMetrics.isCivilian;
  const isCivilian = !hasMetrics;
  const threat = isCivilian
    ? 18
    : Math.max(
        parsedMetrics.threat,
        clampFn(Math.round(hp * 0.62 + parsedMetrics.ac * 1.45 + parsedMetrics.dc * 1.25), 22, 100),
      );
  return {
    hp,
    ac: parsedMetrics.ac,
    dc: parsedMetrics.dc,
    isCivilian,
    threat,
    statPills,
    ...(metricPills.length > 0 ? { metricPills } : {}),
  };
}

function normalizeCampSide(camp: string): "enemy" | "ally" | "neutral" {
  const s = String(camp || "").trim();
  if (/敌方|敌对|反派|boss|\benemy\b|\bhostile\b/i.test(s)) return "enemy";
  if (/友方|同伴|盟友|主角|\bally\b|\bfriendly\b|\bhero\b/i.test(s)) return "ally";
  return "neutral";
}

function pickProjectedActor(
  actors: readonly StageActorProjection[],
  parsed: unknown,
  scene: CharacterSceneHints,
  exactOnly = false,
): StageActorProjection | null {
  if (actors.length === 0) return null;
  const p = isRecord(parsed) ? parsed : {};
  const wantedRaw = String(p.target || scene.meta?.name || "").trim();
  const wantedCore = String(p.coreName || "").trim();
  const wantedSet = new Set([wantedRaw, wantedCore].map((w) => w.toLowerCase()).filter(Boolean));
  if (wantedSet.size > 0) {
    const exact = actors.find(
      (a) => wantedSet.has(a.name.trim().toLowerCase()) || wantedSet.has(a.id.trim().toLowerCase()),
    );
    if (exact) return exact;
  }
  if (exactOnly) return null;
  return actors.find((a) => a.isHero) ?? actors[0] ?? null;
}

export function computeCharacterDiff(
  curProfile: NormalizedCharacterProfile,
  curMetrics: CharacterPanelMetrics,
  curTraits: CharacterTraits,
  opts: CharacterDiffOptions,
  kernel: Pick<StageCanvasKernel, "isObj" | "clamp">,
): CharacterDiffResult {
  const isBaselineLost = Boolean(opts.isBaselineLost);
  const modeOverride = opts.modeOverride || "auto";
  if (isBaselineLost || modeOverride === "debut") {
    return {
      mode: "debut",
      isBaselineLost,
      primaryKind: null,
      isRecovery: false,
      changeKinds: [],
      changes: [],
      prevProfile: null,
    };
  }

  let prevProfile: NormalizedCharacterProfile | null = null;
  let prevProjectedActor: StageActorProjection | null = null;
  if (kernel.isObj(opts.prevParsed)) {
    prevProfile = normalizeCharacterProfile(opts.prevParsed, opts.scene || {});
  } else if (kernel.isObj(opts.prevStat)) {
    const { adapter, isExplicit } = resolveCharacterProjectionAdapter(opts.projectionAdapter);
    const prevActors = adapter.projectActors(opts.prevStat);
    prevProjectedActor = pickProjectedActor(
      prevActors,
      { target: curProfile.target, coreName: curProfile.coreName },
      opts.scene || {},
      !isExplicit,
    );
    if (prevProjectedActor) {
      prevProfile = buildProfileFromActorProjection(prevProjectedActor, {}, opts.scene || {});
    }
  }

  if (!prevProfile) {
    return {
      mode: "debut",
      isBaselineLost: false,
      primaryKind: null,
      isRecovery: false,
      changeKinds: [],
      changes: [],
      prevProfile: null,
    };
  }

  const parsedPrevMetrics = parsePanelMetrics(prevProfile.panel, kernel.clamp);
  const prevMetrics = prevProjectedActor
    ? buildMetricsFromActorProjection(prevProjectedActor, parsedPrevMetrics, kernel.clamp)
    : parsedPrevMetrics;
  const prevTraits = extractTraits(prevProfile.details);
  if (prevProjectedActor && !prevTraits.status) {
    const prevStatus = [
      ...(prevProjectedActor.statuses ?? []),
      ...(prevProjectedActor.debuffs ?? []),
    ]
      .filter(Boolean)
      .join(" / ");
    if (prevStatus) prevTraits.status = prevStatus;
  }
  const changes: CharacterChangeItem[] = [];
  const kinds = new Set<CharacterChangeKind>();
  let isRecovery = false;

  if (
    prevProfile.camp &&
    curProfile.camp &&
    normalizeCampSide(prevProfile.camp) !== normalizeCampSide(curProfile.camp)
  ) {
    kinds.add("camp_flip");
    changes.push({
      field: "阵营",
      prev: prevProfile.camp,
      cur: curProfile.camp,
      toneKey: curProfile.isEnemy ? "RED" : "CYAN",
    });
  }
  if (prevProfile.role && curProfile.role && prevProfile.role !== curProfile.role) {
    kinds.add("role_evolve");
    changes.push({ field: "职阶", prev: prevProfile.role, cur: curProfile.role, toneKey: "GOLD" });
  }
  const prevPills = prevMetrics.metricPills ?? [];
  const curPills = curMetrics.metricPills ?? [];
  let metricPillChanged = false;
  let metricPillDrop = false;
  let metricPillSevereDrop = false;
  if (prevPills.length > 0 || curPills.length > 0) {
    const prevById = new Map<string, StageMetricPill>();
    for (const p of prevPills) prevById.set(p.id || p.label, p);
    const curById = new Map<string, StageMetricPill>();
    for (const p of curPills) curById.set(p.id || p.label, p);
    const keys = new Set<string>([...prevById.keys(), ...curById.keys()]);
    for (const key of keys) {
      const prevP = prevById.get(key);
      const curP = curById.get(key);
      if (!prevP || !curP) {
        metricPillChanged = true;
      } else if (
        prevP.value !== curP.value ||
        prevP.max !== curP.max ||
        prevP.displayText !== curP.displayText
      ) {
        metricPillChanged = true;
        if (prevP.value > 0 && curP.value < prevP.value) {
          metricPillDrop = true;
          if (curP.value <= Math.max(4, Math.round(prevP.value * 0.35))) {
            metricPillSevereDrop = true;
          }
        }
      }
    }
  }
  if (
    prevMetrics.hp !== curMetrics.hp ||
    prevMetrics.ac !== curMetrics.ac ||
    prevMetrics.dc !== curMetrics.dc ||
    metricPillChanged
  ) {
    const hpDrop = prevMetrics.hp > 0 && curMetrics.hp < prevMetrics.hp;
    if (
      (hpDrop && curMetrics.hp <= Math.max(4, Math.round(prevMetrics.hp * 0.35))) ||
      metricPillSevereDrop
    )
      kinds.add("status_shift");
    else kinds.add("panel_upgrade");
    changes.push({
      field: "面板",
      prev: prevProfile.panel || prevPills.map(formatActorMetricPill).join(" · ") || "平民",
      cur: curProfile.panel || curPills.map(formatActorMetricPill).join(" · ") || "平民",
      toneKey: hpDrop || metricPillDrop ? "RED" : "GOLD",
    });
  }
  if (prevTraits.relation !== curTraits.relation && (prevTraits.relation || curTraits.relation)) {
    kinds.add("relation_shift");
    changes.push({
      field: "关系",
      prev: prevTraits.relation || "初识",
      cur: curTraits.relation || "变化",
      toneKey: "GREEN",
    });
  }
  if (prevTraits.status !== curTraits.status && (prevTraits.status || curTraits.status)) {
    kinds.add("status_shift");
    isRecovery =
      /恢复|痊愈|振作|站起|苏醒|\b(?:recov\w*|heal\w*|lucid|calm|stable|reviv\w*|restor\w*)\b/i.test(
        curTraits.status,
      ) &&
      !/重伤|濒死|倒地|\b(?:critical|dying|downed|unconscious|incapacitated)\b/i.test(
        curTraits.status,
      );
    changes.push({
      field: "状态",
      prev: prevTraits.status || "正常",
      cur: curTraits.status || "变化",
      toneKey: isRecovery ? "GREEN" : "RED",
    });
  }

  if (opts.forceChangeKind && opts.forceChangeKind !== "auto") {
    kinds.add(opts.forceChangeKind);
    if (!changes.length)
      changes.push({ field: "状态", prev: "旧态", cur: "新态", toneKey: "GOLD" });
  }

  const changeKinds = Array.from(kinds);
  if (!changeKinds.length && modeOverride !== "change") {
    return {
      mode: "debut",
      isBaselineLost: false,
      primaryKind: null,
      isRecovery: false,
      changeKinds: [],
      changes: [],
      prevProfile: null,
    };
  }

  const priority: readonly CharacterChangeKind[] = [
    "camp_flip",
    "role_evolve",
    "status_shift",
    "relation_shift",
    "panel_upgrade",
  ];
  const primaryKind: CharacterChangeKind =
    opts.forceChangeKind && opts.forceChangeKind !== "auto"
      ? opts.forceChangeKind
      : priority.find((k) => kinds.has(k)) || changeKinds[0] || "role_evolve";

  return {
    mode: "change",
    isBaselineLost: false,
    primaryKind,
    isRecovery,
    changeKinds,
    changes: changes.slice(0, 3),
    prevProfile,
    prevMetrics,
    prevTraits,
  };
}

export function normalizeCharacterScene(
  input: CharacterSceneInput = {},
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  projectionAdapter?: StageDomainProjectionAdapter,
): CharacterStageData {
  const {
    parsed,
    scene = {},
    floorCtx = {},
    statData = null,
    prevStat = null,
    prevParsed = null,
    controlOverrides = {},
  } = input;

  const explicitAdapter =
    input.projectionAdapter ??
    scene.projectionAdapter ??
    floorCtx.projectionAdapter ??
    projectionAdapter;
  const { adapter, isExplicit } = resolveCharacterProjectionAdapter(explicitAdapter);

  const projectedActors =
    isExplicit && kernel.isObj(statData) ? adapter.projectActors(statData) : [];
  const matchedActor = pickProjectedActor(projectedActors, parsed, scene);

  const profile = matchedActor
    ? buildProfileFromActorProjection(matchedActor, parsed, scene)
    : normalizeCharacterProfile(parsed, scene);
  const parsedMetrics = parsePanelMetrics(profile.panel, kernel.clamp);
  const metrics = matchedActor
    ? buildMetricsFromActorProjection(matchedActor, parsedMetrics, kernel.clamp)
    : parsedMetrics;
  const traits = extractTraits(profile.details);
  if (matchedActor && !traits.status) {
    const actorStatus = [...(matchedActor.statuses ?? []), ...(matchedActor.debuffs ?? [])]
      .filter(Boolean)
      .join(" / ");
    if (actorStatus) traits.status = actorStatus;
  }

  const activePacks =
    Array.isArray(controlOverrides.worldPacks) && controlOverrides.worldPacks.length
      ? controlOverrides.worldPacks
      : worldAdapters.getEnabledPackIds();
  const envEnvelope = worldAdapters.composeEnvelope(activePacks);
  const enabledPackObjs = worldAdapters.getEnabledPacks(activePacks);
  const packIds = enabledPackObjs.map((p) => p.id);
  const packLabels = enabledPackObjs.map((p) => p.label);
  const labelText = packLabels.join(" + ") || "默认";
  const worldDomain: "arcane" | "grounded" = envEnvelope.hasFantasy ? "arcane" : "grounded";

  const timebar = parseTimebarText(floorCtx.timebarText || "");
  const envProj: StageEnvironmentProjection | null = kernel.isObj(statData)
    ? adapter.projectEnvironment(statData)
    : null;
  const loc = String(
    envProj?.location || timebar.loc || scene.loc || (isExplicit ? "Unknown Area" : "旧城区石街"),
  ).trim();
  const locSummary = String(envProj?.locationSummary || "").trim();
  const time = String(envProj?.time || timebar.time || "").trim();
  const bio = inferBiomeAndAtmo(loc, locSummary, time, scene);
  const seed =
    typeof scene.seed === "number"
      ? scene.seed >>> 0
      : kernel.hash32(`${profile.target}|${profile.camp}|${profile.role}|${loc}`);
  const geneSeed =
    typeof controlOverrides.geneSeed === "number" ? controlOverrides.geneSeed >>> 0 : seed;

  const characterDiff = computeCharacterDiff(
    profile,
    metrics,
    traits,
    {
      prevParsed,
      prevStat,
      scene,
      isBaselineLost: Boolean(floorCtx.isBaselineLost),
      modeOverride: controlOverrides.modeOverride || "auto",
      forceChangeKind: controlOverrides.changeKindOverride || "auto",
      projectionAdapter: explicitAdapter,
    },
    kernel,
  );

  const rawDna = decodeSpriteDna(profile, metrics, traits, envEnvelope, geneSeed, kernel);
  const dnaLock: CharacterDnaLock = kernel.isObj(controlOverrides.dnaLock)
    ? controlOverrides.dnaLock
    : {};
  const pickLock = (val: string | undefined, fallback: string): string =>
    val && val !== "auto" ? val : fallback;

  const spriteDna: CharacterSpriteDna = {
    bodyRig: pickLock(dnaLock.bodyRig, rawDna.bodyRig),
    headBase: pickLock(dnaLock.headBase, rawDna.headBase || "female"),
    hairSlot: pickLock(dnaLock.hairSlot, rawDna.hairSlot || "none"),
    headSlot: pickLock(dnaLock.headSlot, rawDna.headSlot),
    faceSlot: pickLock(dnaLock.faceSlot, rawDna.faceSlot),
    garbSlot: pickLock(dnaLock.garbSlot, rawDna.garbSlot),
    handSlot: pickLock(dnaLock.handSlot, rawDna.handSlot),
    auraSlot: pickLock(dnaLock.auraSlot, rawDna.auraSlot),
    poseState: pickLock(dnaLock.poseState, rawDna.poseState),
    legsSlot: pickLock(dnaLock.legsSlot, "auto"),
    backSlot: pickLock(dnaLock.backSlot, rawDna.backSlot || "none"),
    blushMode: pickLock(dnaLock.blushMode, rawDna.blushMode || "auto"),
    colorTheme: pickLock(dnaLock.colorTheme, rawDna.colorTheme || "NEUTRAL"),
    iconKey: rawDna.iconKey,
    arch: rawDna.arch,
  };

  let prevSpriteDna: CharacterSpriteDna | null = null;
  let prevToneKey: ToneKey | null = null;
  if (
    characterDiff.mode === "change" &&
    characterDiff.prevProfile &&
    characterDiff.prevMetrics &&
    characterDiff.prevTraits
  ) {
    prevSpriteDna = decodeSpriteDna(
      characterDiff.prevProfile,
      characterDiff.prevMetrics,
      characterDiff.prevTraits,
      envEnvelope,
      geneSeed ^ 0x51a3,
      kernel,
    );
    prevToneKey = resolveToneKey(
      characterDiff.prevProfile,
      characterDiff.prevMetrics,
      envEnvelope,
      null,
    );
  }

  const toneKey = resolveToneKey(profile, metrics, envEnvelope, characterDiff);
  const stageVariant: CharacterStageVariant =
    controlOverrides.layoutLock && controlOverrides.layoutLock !== "auto"
      ? controlOverrides.layoutLock
      : resolveStageVariant(profile, metrics, characterDiff);
  const waveform: CharacterWaveform =
    controlOverrides.waveLock && controlOverrides.waveLock !== "auto"
      ? controlOverrides.waveLock
      : resolveWaveform(stageVariant, metrics, characterDiff);

  const frameBreakEligible = Boolean(
    (characterDiff.mode === "debut" && (stageVariant === "boss_rift" || metrics.threat >= 82)) ||
      (characterDiff.mode === "change" &&
        (characterDiff.primaryKind === "camp_flip" || characterDiff.primaryKind === "role_evolve")),
  );

  const sealMap: Record<"debut" | CharacterChangeKind, string> = {
    debut: profile.isEnemy
      ? metrics.threat >= 82
        ? "BOSS"
        : "HOSTILE"
      : /友方|同伴|盟友|\bally\b/i.test(profile.camp)
        ? "ALLY"
        : "RECORD",
    camp_flip: profile.isEnemy ? "BETRAY" : "ALLIED",
    role_evolve: "EVOLVE",
    status_shift: characterDiff.isRecovery
      ? "RECOVER"
      : spriteDna.poseState === "downed"
        ? "DOWN"
        : "WOUND",
    relation_shift: "BOND",
    panel_upgrade: "UPGRADE",
  };
  const sealText =
    characterDiff.mode === "change" && characterDiff.primaryKind
      ? sealMap[characterDiff.primaryKind] || "SHIFT"
      : sealMap.debut;
  const badgeText =
    characterDiff.mode === "change"
      ? `CHAR // ${String(characterDiff.primaryKind || "SHIFT").toUpperCase()}`
      : `CHAR // ${stageVariant === "boss_rift" ? "MENACE" : profile.isEnemy ? "HOSTILE" : "ENTRY"}`;

  const isChange = characterDiff.mode === "change";
  const timelineEvents: readonly CharacterTimelineEvent[] = isChange
    ? [
        { phase: "prev_hold", startMs: 0, endMs: 420, label: "旧态站场" },
        {
          phase: "shift_peak",
          startMs: 420,
          endMs: 740,
          label: "形态/阵营蜕变",
          hitStopMs: frameBreakEligible ? 68 : 42,
          frameBreak: frameBreakEligible,
        },
        { phase: "settled", startMs: 740, endMs: 1850, label: "新态定格落章", sealAtMs: 880 },
      ]
    : [
        { phase: "entry_drop", startMs: 0, endMs: 340, label: "骨骼跃入落地" },
        {
          phase: "pose_strike",
          startMs: 340,
          endMs: 620,
          label: "亮武定格",
          hitStopMs: frameBreakEligible ? 72 : 32,
          frameBreak: frameBreakEligible,
        },
        { phase: "settled", startMs: 620, endMs: 1650, label: "厚牌展开落章", sealAtMs: 720 },
      ];

  return {
    context: {
      floorId: typeof floorCtx.floorId === "number" ? floorCtx.floorId : -1,
      kind: "character",
      seed,
      geneSeed,
      activeWorldPacks: packIds,
      worldPackLabels: packLabels,
      worldDomain,
      worldDomainLabel: labelText,
      biome:
        envProj?.biome && envProj.biome !== "auto"
          ? envProj.biome
          : bio.biome === "auto"
            ? "town"
            : bio.biome,
      indoor: bio.indoor,
      atmo:
        bio.atmo === "auto"
          ? (profile.isEnemy && metrics.threat >= 80) || envProj?.dangerLevel === "danger"
            ? "war"
            : "night"
          : bio.atmo,
      weather:
        envProj?.weather && envProj.weather !== "auto"
          ? envProj.weather
          : bio.weather === "auto"
            ? profile.isEnemy && metrics.threat >= 80
              ? "embers"
              : "dust"
            : bio.weather,
      loc,
      locSummary,
      time,
    },
    roster: {
      character: {
        ...profile,
        metrics,
        traits,
        spriteDna,
        toneKey,
        stageVariant,
        waveform,
        sealText,
        badgeText,
      },
    },
    timeline: {
      mode: characterDiff.mode,
      beatMs: isChange ? 620 : 550,
      durationMs: isChange ? 1850 : 1650,
      events: timelineEvents,
    },
    delta: {
      characterDiff: {
        mode: characterDiff.mode,
        isBaselineLost: characterDiff.isBaselineLost,
        primaryKind: characterDiff.primaryKind,
        isRecovery: characterDiff.isRecovery,
        changeKinds: characterDiff.changeKinds,
        changes: characterDiff.changes,
        prevSpriteDna,
        prevToneKey,
        prevCamp: characterDiff.prevProfile?.camp || "",
        prevRole: characterDiff.prevProfile?.role || "",
      },
    },
    control: {
      parserVersion: CHARACTER_PARSER_VER,
      engineVersion: CQ_ENGINE_VERSION,
      paletteId: kernel.prefs.paletteId,
      perfTier: kernel.prefs.perfTier,
      playbackSpeed:
        typeof controlOverrides.playbackSpeed === "number" ? controlOverrides.playbackSpeed : 1,
      enableFrameBreak:
        typeof controlOverrides.enableFrameBreak === "boolean"
          ? controlOverrides.enableFrameBreak
          : !kernel.prefs.reduceMotion,
      cqColorMode: controlOverrides.cqColorMode || "cq_orig",
      outlineMode: controlOverrides.outlineMode || "auto",
      outlineRatio:
        typeof controlOverrides.outlineRatio === "number"
          ? kernel.clamp(controlOverrides.outlineRatio, 0.1, 0.4)
          : 0.2,
      animPreset: controlOverrides.animPreset || "theater",
      plaquePreview: Boolean(controlOverrides.plaquePreview),
      customRig: controlOverrides.customRig || null,
      dnaLock,
      layoutLock: controlOverrides.layoutLock || "auto",
      waveLock: controlOverrides.waveLock || "auto",
    },
  };
}

export function createCharacterParser(
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  projectionAdapter?: StageDomainProjectionAdapter,
): CharacterParser {
  let activeAdapter = projectionAdapter;
  return {
    PARSER_VER: CHARACTER_PARSER_VER,
    parsePanelMetrics: (panelStr) => parsePanelMetrics(panelStr, kernel.clamp),
    decodeSpriteDna: (profile, metrics, traits, envEnvelope, seed) =>
      decodeSpriteDna(profile, metrics, traits, envEnvelope, seed, kernel),
    normalizeCharacterScene: (input) =>
      normalizeCharacterScene(input, kernel, worldAdapters, activeAdapter),
    setProjectionAdapter: (adapter?: StageDomainProjectionAdapter) => {
      activeAdapter = adapter;
    },
  };
}

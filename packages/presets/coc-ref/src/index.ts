import { COC_SANITY_PLUGIN_ID, createCocSanityPlugin } from "@mvu/plugin-core-stats-ref";
import type {
  MvuRulepackPreset,
  StageActorProjection,
  StageDomainProjectionAdapter,
  StageEnvironmentProjection,
  StageMetricPill,
  StageMetricTone,
  StageProgressionDelta,
  StageVignetteDetectOptions,
  StageVignetteSignal,
} from "@mvu/protocol";

export const COC_REF_RULEPACK_PRESET_ID = "coc-d100-ref" as const;
export const COC_STAGE_PROJECTION_ADAPTER_ID = "coc-d100-stage" as const;

const COC_CRISIS_RATIO_THRESHOLD = 0.3;
const COC_ACUTE_SAN_LOSS_THRESHOLD = 5;
const COC_RECOVERY_THRESHOLD = 3;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readFiniteInt(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? Math.round(value) : undefined;
}

function readTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

interface ParsedCocSanity {
  readonly san: number;
  readonly maxSan: number;
  readonly mythos: number;
  readonly madness: string | null;
  readonly madnessRoundsRemaining: number;
  readonly lastTrigger: string;
}

function readCocSanityNamespace(
  namespaces: Readonly<Record<string, unknown>> | null | undefined,
): ParsedCocSanity | null {
  if (!namespaces || !isPlainRecord(namespaces)) return null;
  const raw = namespaces[COC_SANITY_PLUGIN_ID];
  if (!isPlainRecord(raw)) return null;

  const san = readFiniteInt(raw.san);
  if (san === undefined) return null;

  const rawMythos = readFiniteInt(raw.mythos) ?? 0;
  const mythos = Math.max(0, Math.min(99, rawMythos));
  const rawMaxSan = readFiniteInt(raw.maxSan);
  const maxSan = Math.max(1, rawMaxSan !== undefined && rawMaxSan > 0 ? rawMaxSan : 99 - mythos);
  const clampedSan = Math.max(0, Math.min(maxSan, san));

  const rawMadness = readTrimmedString(raw.madness);
  const madness = rawMadness.length > 0 ? rawMadness : null;
  const madnessRoundsRemaining =
    madness !== null ? Math.max(0, readFiniteInt(raw.madnessRoundsRemaining) ?? 0) : 0;
  const lastTrigger = readTrimmedString(raw.lastTrigger);

  return {
    san: clampedSan,
    maxSan,
    mythos,
    madness,
    madnessRoundsRemaining,
    lastTrigger,
  };
}

function sanPillTone(san: number, maxSan: number, hasMadness: boolean): StageMetricTone {
  const ratio = san / Math.max(1, maxSan);
  if (hasMadness || san <= 30 || ratio <= COC_CRISIS_RATIO_THRESHOLD) return "danger";
  if (san <= 50 || ratio <= 0.5) return "warning";
  return "primary";
}

function buildCocMetricPills(state: ParsedCocSanity): readonly StageMetricPill[] {
  const pills: StageMetricPill[] = [
    {
      id: "san",
      label: "SAN",
      value: state.san,
      max: state.maxSan,
      displayText: `${state.san}/${state.maxSan}`,
      tone: sanPillTone(state.san, state.maxSan, state.madness !== null),
    },
  ];
  if (state.mythos > 0) {
    pills.push({
      id: "mythos",
      label: "Mythos",
      value: state.mythos,
      max: 99,
      unit: "%",
      displayText: `${state.mythos}%`,
      tone: state.mythos >= 50 ? "danger" : "accent",
    });
  }
  return pills;
}

function projectCocEnvironment(
  namespaces: Readonly<Record<string, unknown>>,
): StageEnvironmentProjection {
  const sanity = readCocSanityNamespace(namespaces);
  if (!sanity) {
    return {
      location: "Unknown",
      dangerLevel: "normal",
      inCombat: false,
      metrics: [],
    };
  }

  const ratio = sanity.san / Math.max(1, sanity.maxSan);
  const dangerLevel: "normal" | "danger" =
    sanity.madness !== null || sanity.san <= 30 || ratio <= COC_CRISIS_RATIO_THRESHOLD
      ? "danger"
      : "normal";

  return {
    location: "Investigation Scene",
    ...(sanity.lastTrigger ? { locationSummary: sanity.lastTrigger } : {}),
    dangerLevel,
    inCombat: false,
    metrics: buildCocMetricPills(sanity),
  };
}

function projectCocActors(
  namespaces: Readonly<Record<string, unknown>>,
): readonly StageActorProjection[] {
  const sanity = readCocSanityNamespace(namespaces);
  if (!sanity) {
    return [];
  }

  const debuffs: string[] = [];
  if (sanity.madness !== null) {
    debuffs.push(
      sanity.madnessRoundsRemaining > 0
        ? `${sanity.madness} (${sanity.madnessRoundsRemaining}R)`
        : sanity.madness,
    );
  }

  return [
    {
      id: "investigator",
      name: "Investigator",
      side: "ally",
      isHero: true,
      roleTitle: "CoC Investigator",
      metrics: buildCocMetricPills(sanity),
      ...(debuffs.length === 0 ? { statuses: ["Lucid"] } : {}),
      ...(debuffs.length > 0 ? { debuffs } : {}),
    },
  ];
}

function detectCocVignetteSignal(
  currentNamespaces: Readonly<Record<string, unknown>>,
  previousNamespaces: Readonly<Record<string, unknown>> | null | undefined,
  options: StageVignetteDetectOptions = {},
): StageVignetteSignal | null {
  if (options.isBaselineLost || !previousNamespaces) {
    return null;
  }

  const cur = readCocSanityNamespace(currentNamespaces);
  const prev = readCocSanityNamespace(previousNamespaces);
  if (!cur || !prev) {
    return null;
  }

  const curRatio = cur.san / Math.max(1, cur.maxSan);
  const prevRatio = prev.san / Math.max(1, prev.maxSan);
  const pct = Math.max(0, Math.min(1, curRatio));

  // Priority 1a: Madness onset
  if (cur.madness !== null && prev.madness === null) {
    return {
      kind: "crisis",
      title: "Madness Onset",
      subtitle: cur.madness,
      stamp: "MADNESS",
      metricLabel: "SAN",
      current: cur.san,
      max: cur.maxSan,
      previous: prev.san,
      pct,
    };
  }

  // Priority 1b: Low sanity threshold breach (<= 30%)
  if (curRatio <= COC_CRISIS_RATIO_THRESHOLD && prevRatio > COC_CRISIS_RATIO_THRESHOLD) {
    return {
      kind: "crisis",
      title: "Sanity Crisis",
      subtitle: cur.lastTrigger || `SAN critically low (${cur.san}/${cur.maxSan})`,
      stamp: "CRISIS",
      metricLabel: "SAN",
      current: cur.san,
      max: cur.maxSan,
      previous: prev.san,
      pct,
    };
  }

  // Priority 1c: Acute single-turn SAN shock (>= 5 SAN lost)
  if (prev.san - cur.san >= COC_ACUTE_SAN_LOSS_THRESHOLD) {
    return {
      kind: "crisis",
      title: "Acute Sanity Shock",
      subtitle: cur.lastTrigger || `Lost ${prev.san - cur.san} SAN`,
      stamp: "SHOCK",
      metricLabel: "SAN",
      current: cur.san,
      max: cur.maxSan,
      previous: prev.san,
      pct,
    };
  }

  if (options.hasMainTheater) {
    return null;
  }

  // Priority 2: Therapy / sanity recovery or madness cleared
  const sanGain = Math.max(0, cur.san - prev.san);
  const clearedMadness = prev.madness !== null && cur.madness === null ? 1 : 0;
  if (sanGain >= COC_RECOVERY_THRESHOLD || clearedMadness > 0) {
    const parts: string[] = [];
    if (sanGain > 0) parts.push(`SAN +${sanGain}`);
    if (clearedMadness > 0) parts.push("Madness Cleared");
    return {
      kind: "rest",
      title: "Sanity Recovery",
      subtitle: parts.join(" · "),
      stamp: "RECOVER",
      hpRecovered: 0,
      mpRecovered: sanGain,
      clearedDebuffs: clearedMadness,
      allies: ["Investigator"],
    };
  }

  return null;
}

function projectCocProgressionDelta(
  currentNamespaces: Readonly<Record<string, unknown>>,
  previousNamespaces: Readonly<Record<string, unknown>> | null | undefined,
): StageProgressionDelta | null {
  if (!previousNamespaces) return null;
  const cur = readCocSanityNamespace(currentNamespaces);
  const prev = readCocSanityNamespace(previousNamespaces);
  if (!cur || !prev) return null;

  const sanDelta = cur.san - prev.san;
  const mythosDelta = cur.mythos - prev.mythos;
  if (sanDelta === 0 && mythosDelta === 0) return null;

  const metricDeltas: StageMetricPill[] = [];
  if (sanDelta !== 0) {
    metricDeltas.push({
      id: "san-delta",
      label: "SAN",
      value: sanDelta,
      displayText: `${sanDelta > 0 ? "+" : ""}${sanDelta}`,
      tone: sanDelta < 0 ? "danger" : "success",
    });
  }
  if (mythosDelta !== 0) {
    metricDeltas.push({
      id: "mythos-delta",
      label: "Mythos",
      value: mythosDelta,
      unit: "%",
      displayText: `${mythosDelta > 0 ? "+" : ""}${mythosDelta}%`,
      tone: "accent",
    });
  }

  return {
    mode: "resource",
    title: "Sanity & Mythos Update",
    itemsGained: [],
    itemsLost: [],
    metricDeltas,
  };
}

export function createCocStageProjectionAdapter(): StageDomainProjectionAdapter {
  return {
    adapterId: COC_STAGE_PROJECTION_ADAPTER_ID,
    projectEnvironment: projectCocEnvironment,
    projectActors: projectCocActors,
    detectVignetteSignal: detectCocVignetteSignal,
    projectProgressionDelta: projectCocProgressionDelta,
  };
}

export function translateCocRefInitSeed(
  rawInit: Readonly<Record<string, unknown>>,
): Readonly<Record<string, unknown>> {
  const sanObj = isPlainRecord(rawInit.理智)
    ? rawInit.理智
    : isPlainRecord(rawInit.sanity)
      ? rawInit.sanity
      : rawInit;
  const delta: Record<string, unknown> = {};
  const sanDelta = sanObj.sanityDelta ?? sanObj.理智变化;
  if (typeof sanDelta === "number" && Number.isFinite(sanDelta)) {
    delta.sanityDelta = Math.trunc(sanDelta);
  }
  const mythosDelta = sanObj.mythosDelta ?? sanObj.克苏鲁神话;
  if (typeof mythosDelta === "number" && Number.isFinite(mythosDelta)) {
    delta.mythosDelta = Math.trunc(mythosDelta);
  }
  const reason = sanObj.reason ?? sanObj.原因;
  if (typeof reason === "string" && reason.trim()) {
    delta.reason = reason.trim();
  }
  return Object.keys(delta).length > 0 ? { [COC_SANITY_PLUGIN_ID]: delta } : {};
}

export function createCocRefRulepackPreset(): MvuRulepackPreset {
  return {
    id: COC_REF_RULEPACK_PRESET_ID,
    name: "CoC d100 Sanity Reference Preset",
    description: "Non-D20 d100 Sanity reference preset proving zero-host-edit ruleset swapping.",
    registerDefaultPlugins: (register) => {
      register(createCocSanityPlugin());
    },
    registerPackPlugins: (register) => {
      register(createCocSanityPlugin());
    },
    mainGmPromptPacks: [],
    subApiPromptPacks: [],
    createDslRoutes: () => {
      const plugin = createCocSanityPlugin();
      return plugin.dslRoute ? [plugin.dslRoute] : [];
    },
    translateInitSeed: translateCocRefInitSeed,
    buildWorldbookSyncEntries: () => [],
    createStageProjectionAdapter: createCocStageProjectionAdapter,
  };
}

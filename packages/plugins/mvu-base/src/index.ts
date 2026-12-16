import type { MvuPluginV2 } from "@mvu/protocol";
import { buildMvuBaseCodexEntries } from "./codex.js";
import { MODULE_ID, MODULE_MANIFEST, MODULE_SCHEMA_VERSION, MODULE_VERSION } from "./manifest.js";
import { buildMvuBasePanel } from "./panel.js";
import { MODULE_EXTRACTION_HINT, MODULE_GM_PROMPT } from "./prompts.js";
import {
  createInitialMvuBaseState,
  handleMvuBaseAction,
  handleMvuBaseEvent,
  migrateMvuBaseState,
  reduceMvuBaseState,
  reduceMvuBaseStateV2,
} from "./reducer.js";
import type { MvuBaseDelta, MvuBaseState } from "./schema.js";
import {
  MAX_BASELINES,
  MAX_BUFFS,
  MAX_LORE_LOG,
  MAX_ROLES,
  MAX_SKILLS,
  MAX_TASKS,
  THREE_AXIS_ELEMENTS,
  THREE_AXIS_FORMS,
  THREE_AXIS_MECHANICS,
  validateMvuBaseDelta,
} from "./schema.js";

export type {
  BaselineMeter,
  BaselineMeterDelta,
  EnvDelta,
  EnvState,
  LoreDeltaItem,
  LoreLogEntry,
  MvuBaseConfig,
  MvuBaseDelta,
  MvuBaseState,
  RoleCamp,
  RoleDelta,
  RoleRecord,
  TaskClockDelta,
  TaskClockRecord,
} from "./schema.js";
export {
  MAX_BASELINES,
  MAX_BUFFS,
  MAX_LORE_LOG,
  MAX_ROLES,
  MAX_SKILLS,
  MAX_TASKS,
  THREE_AXIS_ELEMENTS,
  THREE_AXIS_FORMS,
  THREE_AXIS_MECHANICS,
  validateMvuBaseDelta,
} from "./schema.js";
export {
  MODULE_ID,
  MODULE_MANIFEST,
  MODULE_SCHEMA_VERSION,
  MODULE_VERSION,
} from "./manifest.js";
export {
  isBuffDepletedOrEmpty,
  isDebuffAlert,
  isForbiddenKey,
  isLongRestClearBuff,
  isOuterShieldBuff,
  isPermBuff,
  isVehicleBuff,
  isWarClearBuff,
  parseKeyMeta,
  parseShieldPoints,
  replaceShieldPoints,
  resolveFuzzyKey,
  sanitizeLocation,
} from "./tags.js";

export function formatMvuBaseSummary(state: MvuBaseState): string {
  const parts: string[] = [
    `${state.env.time} | ${state.env.location}`,
    `目标:${state.env.currentGoal}`,
    `金钱:${state.gold}`,
  ];
  const baselines = Object.values(state.baselineMeters);
  if (baselines.length > 0) {
    parts.push(`底线:${baselines.map((m) => `${m.displayName}${m.current}/${m.max}`).join(",")}`);
  }
  const buffKeys = Object.keys(state.buffs);
  if (buffKeys.length > 0) {
    parts.push(`Buff:${buffKeys.slice(0, 6).join(",")}`);
  }
  const taskEntries = Object.entries(state.tasks);
  if (taskEntries.length > 0) {
    parts.push(
      `任务:${taskEntries
        .slice(0, 4)
        .map(([k, t]) => `${k}(${t.progress}/${t.maxProgress}|险${t.risk}/${t.maxRisk})`)
        .join(",")}`,
    );
  }
  return parts.join(" | ");
}

export function createMvuBasePlugin(): MvuPluginV2<MvuBaseState, MvuBaseDelta> {
  return {
    id: MODULE_ID,
    version: MODULE_VERSION,
    schemaVersion: MODULE_SCHEMA_VERSION,
    manifest: MODULE_MANIFEST,
    gmPrompt: MODULE_GM_PROMPT,
    initialState: createInitialMvuBaseState,
    migrate: (oldState) => migrateMvuBaseState(oldState),
    extractionSpec: {
      promptHint: MODULE_EXTRACTION_HINT,
      collectionCaps: {
        buffs: MAX_BUFFS,
        tasks: MAX_TASKS,
        roles: MAX_ROLES,
        skills: MAX_SKILLS,
        baselineMeters: MAX_BASELINES,
        loreLog: MAX_LORE_LOG,
      },
      validate: validateMvuBaseDelta,
    },
    reduce: reduceMvuBaseState,
    reduceV2: reduceMvuBaseStateV2,
    handleAction: handleMvuBaseAction,
    handleEvent: handleMvuBaseEvent,
    buildCodexEntries: buildMvuBaseCodexEntries,
    buildDeclarativePanel: buildMvuBasePanel,
    formatSummary: formatMvuBaseSummary,
  };
}

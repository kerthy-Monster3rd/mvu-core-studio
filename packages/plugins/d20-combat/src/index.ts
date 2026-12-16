import type { MvuPluginV2 } from "@mvu/protocol";
import { buildD20CombatCodexEntries } from "./codex.js";
import {
  applySwarmStateFlip,
  attrMod,
  computeAnomalyDC,
  computeArmorAC,
  computeEffectiveArmorAC,
  DEFAULT_EXP_CURVE,
  resolveExpRow,
  simulateShieldVehicleAbsorption,
} from "./formulas.js";
import { MODULE_ID, MODULE_MANIFEST, MODULE_SCHEMA_VERSION, MODULE_VERSION } from "./manifest.js";
import { buildD20CombatPanel } from "./panel.js";
import { MODULE_EXTRACTION_HINT, MODULE_GM_PROMPT } from "./prompts.js";
import {
  createInitialD20CombatState,
  handleD20CombatAction,
  handleD20CombatEvent,
  migrateD20CombatState,
  reduceD20CombatState,
  reduceD20CombatStateV2,
} from "./reducer.js";
import type { D20CombatDelta, D20CombatState } from "./schema.js";
import {
  DEFAULT_ARMOR,
  DEFAULT_WEAPON,
  MAX_COMBAT_ALLIES,
  MAX_COMBAT_ENEMIES,
  validateD20CombatDelta,
} from "./schema.js";

export type {
  CombatEncounter,
  CombatUnit,
  CombatUnitDelta,
  D20Attributes,
  D20CombatConfig,
  D20CombatDelta,
  D20CombatState,
  ExpCurveRow,
  InitiativeOwner,
} from "./schema.js";
export {
  DEFAULT_ARMOR,
  DEFAULT_WEAPON,
  MAX_COMBAT_ALLIES,
  MAX_COMBAT_ENEMIES,
  validateD20CombatDelta,
} from "./schema.js";
export {
  MODULE_ID,
  MODULE_MANIFEST,
  MODULE_SCHEMA_VERSION,
  MODULE_VERSION,
} from "./manifest.js";
export {
  applySwarmStateFlip,
  attrMod,
  computeAnomalyDC,
  computeArmorAC,
  computeEffectiveArmorAC,
  DEFAULT_EXP_CURVE,
  resolveExpRow,
  simulateShieldVehicleAbsorption,
} from "./formulas.js";

export function formatD20CombatSummary(state: D20CombatState): string {
  const base = `LV.${state.level} ${state.roleTitle}(PB+${state.pb}) | HP:${state.hp}/${state.maxHp} | MP:${state.mp}/${state.maxMp} | AC:${state.ac} | DC:${state.dc} | EXP:${state.exp}`;
  if (!state.encounter.active) {
    return base;
  }
  const foes = Object.values(state.encounter.enemies)
    .map((e) => `${e.name}(${e.hp}/${e.maxHp})`)
    .join(",");
  return `${base} | 战中R${state.encounter.round}[${foes || "无敌"}]`;
}

export function createD20CombatPlugin(): MvuPluginV2<D20CombatState, D20CombatDelta> {
  return {
    id: MODULE_ID,
    version: MODULE_VERSION,
    schemaVersion: MODULE_SCHEMA_VERSION,
    manifest: MODULE_MANIFEST,
    gmPrompt: MODULE_GM_PROMPT,
    initialState: createInitialD20CombatState,
    migrate: (oldState) => migrateD20CombatState(oldState),
    extractionSpec: {
      promptHint: MODULE_EXTRACTION_HINT,
      collectionCaps: {
        allies: MAX_COMBAT_ALLIES,
        enemies: MAX_COMBAT_ENEMIES,
      },
      validate: validateD20CombatDelta,
    },
    reduce: reduceD20CombatState,
    reduceV2: reduceD20CombatStateV2,
    handleAction: handleD20CombatAction,
    handleEvent: handleD20CombatEvent,
    buildCodexEntries: buildD20CombatCodexEntries,
    buildDeclarativePanel: buildD20CombatPanel,
    formatSummary: formatD20CombatSummary,
  };
}

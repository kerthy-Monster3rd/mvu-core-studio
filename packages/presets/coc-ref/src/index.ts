import type { MvuRulepackPreset } from "@mvu/protocol";
import { COC_SANITY_PLUGIN_ID, createCocSanityPlugin } from "@mvu/plugin-core-stats-ref";

export const COC_REF_RULEPACK_PRESET_ID = "coc-d100-ref" as const;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function translateCocRefInitSeed(
  rawInit: Readonly<Record<string, unknown>>,
): Readonly<Record<string, unknown>> {
  const sanObj = isPlainRecord(rawInit["理智"])
    ? rawInit["理智"]
    : isPlainRecord(rawInit.sanity)
      ? rawInit.sanity
      : rawInit;
  const delta: Record<string, unknown> = {};
  const sanDelta = sanObj.sanityDelta ?? sanObj["理智变化"];
  if (typeof sanDelta === "number" && Number.isFinite(sanDelta)) {
    delta.sanityDelta = Math.trunc(sanDelta);
  }
  const mythosDelta = sanObj.mythosDelta ?? sanObj["克苏鲁神话"];
  if (typeof mythosDelta === "number" && Number.isFinite(mythosDelta)) {
    delta.mythosDelta = Math.trunc(mythosDelta);
  }
  const reason = sanObj.reason ?? sanObj["原因"];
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
  };
}

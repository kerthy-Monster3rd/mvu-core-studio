import type { MvuRulepackPreset } from "@mvu/protocol";
import { createCocSanityPlugin } from "@mvu/plugin-core-stats-ref";

export const COC_REF_RULEPACK_PRESET_ID = "coc-d100-ref" as const;

export function createCocRefRulepackPreset(): MvuRulepackPreset {
  return {
    id: COC_REF_RULEPACK_PRESET_ID,
    name: "CoC d100 Sanity Reference Preset",
    description: "Non-D20 d100 Sanity reference preset proving zero-host-edit ruleset swapping.",
    registerDefaultPlugins: register => {
      register(createCocSanityPlugin());
    },
    registerPackPlugins: register => {
      register(createCocSanityPlugin());
    },
    mainGmPromptPacks: [],
    subApiPromptPacks: [],
    createDslRoutes: () => {
      const plugin = createCocSanityPlugin();
      return plugin.dslRoute ? [plugin.dslRoute] : [];
    }
  };
}

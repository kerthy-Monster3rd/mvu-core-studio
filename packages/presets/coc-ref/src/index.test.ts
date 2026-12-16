import { describe, expect, it } from "vitest";
import {
  COC_REF_RULEPACK_PRESET_ID,
  COC_STAGE_PROJECTION_ADAPTER_ID,
  createCocRefRulepackPreset,
  createCocStageProjectionAdapter,
  translateCocRefInitSeed,
} from "./index.js";

describe("@mvu/preset-coc-ref stage projection & preset", () => {
  it("mounts createCocStageProjectionAdapter on createCocRefRulepackPreset", () => {
    const preset = createCocRefRulepackPreset();
    expect(preset.id).toBe(COC_REF_RULEPACK_PRESET_ID);
    expect(preset.createStageProjectionAdapter).toBeTypeOf("function");
    const adapter = preset.createStageProjectionAdapter?.();
    expect(adapter?.adapterId).toBe(COC_STAGE_PROJECTION_ADAPTER_ID);
  });

  it("handles empty, missing, and malformed coc-sanity namespaces with zero Chinese-field coupling", () => {
    const adapter = createCocStageProjectionAdapter();

    expect(adapter.projectEnvironment({})).toEqual({
      location: "Unknown",
      dangerLevel: "normal",
      inCombat: false,
      metrics: [],
    });
    expect(adapter.projectActors({})).toEqual([]);
    expect(adapter.projectActors({ "coc-sanity": null })).toEqual([]);
    expect(adapter.projectActors({ "coc-sanity": { mythos: 10 } })).toEqual([]);
    // Chinese fields outside coc-sanity must not be read by the CoC stage adapter
    expect(
      adapter.projectActors({
        主角: { "理智(底线)": "2/10" },
        理智: { san: 20, maxSan: 99 },
      }),
    ).toEqual([]);
    expect(adapter.detectVignetteSignal({}, null)).toBeNull();
    expect(adapter.detectVignetteSignal({}, {})).toBeNull();
    expect(adapter.projectProgressionDelta?.({}, null)).toBeNull();
  });

  it("projects valid coc-sanity state into SAN/Mythos metric pills and Investigator actor", () => {
    const adapter = createCocStageProjectionAdapter();
    const namespaces = {
      "coc-sanity": {
        san: 62,
        maxSan: 94,
        mythos: 5,
        madness: null,
        madnessRoundsRemaining: 0,
        lastTrigger: "Read forbidden ledger",
      },
    };

    expect(adapter.projectEnvironment(namespaces)).toEqual({
      location: "Investigation Scene",
      locationSummary: "Read forbidden ledger",
      dangerLevel: "normal",
      inCombat: false,
      metrics: [
        { id: "san", label: "SAN", value: 62, max: 94, displayText: "62/94", tone: "primary" },
        {
          id: "mythos",
          label: "Mythos",
          value: 5,
          max: 99,
          unit: "%",
          displayText: "5%",
          tone: "accent",
        },
      ],
    });

    expect(adapter.projectActors(namespaces)).toEqual([
      {
        id: "investigator",
        name: "Investigator",
        side: "ally",
        isHero: true,
        roleTitle: "CoC Investigator",
        metrics: [
          { id: "san", label: "SAN", value: 62, max: 94, displayText: "62/94", tone: "primary" },
          {
            id: "mythos",
            label: "Mythos",
            value: 5,
            max: 99,
            unit: "%",
            displayText: "5%",
            tone: "accent",
          },
        ],
        statuses: ["Lucid"],
      },
    ]);
  });

  it("marks danger level and debuffs when madness is active or SAN is low", () => {
    const adapter = createCocStageProjectionAdapter();
    const namespaces = {
      "coc-sanity": {
        san: 24,
        maxSan: 80,
        mythos: 19,
        madness: "Acute Paranoia",
        madnessRoundsRemaining: 3,
        lastTrigger: "Gazed into the abyss",
      },
    };

    const env = adapter.projectEnvironment(namespaces);
    expect(env.dangerLevel).toBe("danger");
    expect(env.metrics?.[0]?.tone).toBe("danger");

    const actors = adapter.projectActors(namespaces);
    expect(actors[0]?.debuffs).toEqual(["Acute Paranoia (3R)"]);
    expect(actors[0]?.statuses).toBeUndefined();
  });

  it("detects madness onset, low-SAN crisis, and acute SAN shock vignettes", () => {
    const adapter = createCocStageProjectionAdapter();

    // Madness onset overrides hasMainTheater
    const madnessSignal = adapter.detectVignetteSignal(
      {
        "coc-sanity": {
          san: 55,
          maxSan: 99,
          mythos: 0,
          madness: "Temporary Bout",
          madnessRoundsRemaining: 3,
        },
      },
      {
        "coc-sanity": {
          san: 61,
          maxSan: 99,
          mythos: 0,
          madness: null,
          madnessRoundsRemaining: 0,
        },
      },
      { hasMainTheater: true },
    );
    expect(madnessSignal).toMatchObject({
      kind: "crisis",
      title: "Madness Onset",
      subtitle: "Temporary Bout",
      stamp: "MADNESS",
      metricLabel: "SAN",
      current: 55,
      previous: 61,
    });

    // Low SAN threshold breach (<= 30%)
    const lowSanSignal = adapter.detectVignetteSignal(
      {
        "coc-sanity": {
          san: 28,
          maxSan: 99,
          mythos: 0,
          madness: null,
          lastTrigger: "Whispering monolith",
        },
      },
      {
        "coc-sanity": {
          san: 31,
          maxSan: 99,
          mythos: 0,
          madness: null,
        },
      },
    );
    expect(lowSanSignal).toMatchObject({
      kind: "crisis",
      title: "Sanity Crisis",
      stamp: "CRISIS",
      metricLabel: "SAN",
      current: 28,
      max: 99,
      previous: 31,
    });

    // Acute SAN shock (>= 5 lost in one turn)
    const shockSignal = adapter.detectVignetteSignal(
      {
        "coc-sanity": {
          san: 58,
          maxSan: 99,
          mythos: 0,
          madness: null,
          lastTrigger: "Eldritch apparition",
        },
      },
      {
        "coc-sanity": {
          san: 64,
          maxSan: 99,
          mythos: 0,
          madness: null,
        },
      },
    );
    expect(shockSignal).toMatchObject({
      kind: "crisis",
      title: "Acute Sanity Shock",
      stamp: "SHOCK",
      current: 58,
      previous: 64,
    });

    // Already low with tiny loss (-1) does not re-trigger crisis
    expect(
      adapter.detectVignetteSignal(
        { "coc-sanity": { san: 25, maxSan: 99, madness: null } },
        { "coc-sanity": { san: 26, maxSan: 99, madness: null } },
      ),
    ).toBeNull();

    // isBaselineLost suppresses all signals
    expect(
      adapter.detectVignetteSignal(
        { "coc-sanity": { san: 20, maxSan: 99, madness: "Hysteria" } },
        { "coc-sanity": { san: 60, maxSan: 99, madness: null } },
        { isBaselineLost: true },
      ),
    ).toBeNull();
  });

  it("detects sanity recovery and projects SAN/Mythos progression deltas", () => {
    const adapter = createCocStageProjectionAdapter();

    const restSignal = adapter.detectVignetteSignal(
      { "coc-sanity": { san: 54, maxSan: 95, mythos: 4, madness: null } },
      { "coc-sanity": { san: 50, maxSan: 95, mythos: 4, madness: "Paranoia" } },
    );
    expect(restSignal).toMatchObject({
      kind: "rest",
      title: "Sanity Recovery",
      stamp: "RECOVER",
      mpRecovered: 4,
      clearedDebuffs: 1,
      allies: ["Investigator"],
    });

    // Suppressed when hasMainTheater is true
    expect(
      adapter.detectVignetteSignal(
        { "coc-sanity": { san: 54, maxSan: 95, mythos: 4, madness: null } },
        { "coc-sanity": { san: 50, maxSan: 95, mythos: 4, madness: null } },
        { hasMainTheater: true },
      ),
    ).toBeNull();

    const progression = adapter.projectProgressionDelta?.(
      { "coc-sanity": { san: 54, maxSan: 90, mythos: 9, madness: null } },
      { "coc-sanity": { san: 60, maxSan: 95, mythos: 4, madness: null } },
    );
    expect(progression).toEqual({
      mode: "resource",
      title: "Sanity & Mythos Update",
      itemsGained: [],
      itemsLost: [],
      metricDeltas: [
        { id: "san-delta", label: "SAN", value: -6, displayText: "-6", tone: "danger" },
        {
          id: "mythos-delta",
          label: "Mythos",
          value: 5,
          unit: "%",
          displayText: "+5%",
          tone: "accent",
        },
      ],
    });

    expect(
      adapter.projectProgressionDelta?.(
        { "coc-sanity": { san: 60, maxSan: 95, mythos: 4 } },
        { "coc-sanity": { san: 60, maxSan: 95, mythos: 4 } },
      ),
    ).toBeNull();
  });

  it("translates CoC init seed payloads cleanly", () => {
    expect(
      translateCocRefInitSeed({
        sanity: { sanityDelta: -4, mythosDelta: 2, reason: "Prologue" },
      }),
    ).toEqual({
      "coc-sanity": { sanityDelta: -4, mythosDelta: 2, reason: "Prologue" },
    });
    expect(translateCocRefInitSeed({})).toEqual({});
  });
});

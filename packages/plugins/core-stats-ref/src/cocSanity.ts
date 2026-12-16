import { CORE_DOMAIN_EVENTS } from "@mvu/protocol";
import type {
  DeclarativePanelSpec,
  DomainEvent,
  DslRouteHandler,
  DynamicCodexEntry,
  MvuModuleManifest,
  MvuPluginV2,
  PluginExecutionContext,
  PluginMutationOutput,
  PluginReadContext,
  WorldDomainSnapshot,
} from "@mvu/protocol";

export const COC_SANITY_PLUGIN_ID = "coc-sanity" as const;
export const COC_SANITY_VERSION = "0.1.0" as const;
export const COC_SANITY_SCHEMA_VERSION = 1 as const;

export interface CocSanityState {
  readonly san: number;
  readonly maxSan: number;
  readonly mythos: number;
  readonly madness: string | null;
  readonly madnessRoundsRemaining: number;
  readonly lastTrigger: string;
}

export interface CocSanityDelta {
  readonly sanityDelta?: number;
  readonly mythosDelta?: number;
  readonly madness?: string | null;
  readonly madnessRounds?: number;
  readonly reason?: string;
}

export const COC_SANITY_MANIFEST: MvuModuleManifest = {
  scope: "realm",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: true,
  defaultEnabled: true,
  order: 25,
  displayName: "COC 理智系统 (d100)",
  description:
    "Phase 4 reference non-D20 heterogeneous numerical system plugin (d100 Sanity, Cthulhu Mythos cap, temporary madness decay).",
  emits: [CORE_DOMAIN_EVENTS.RESOURCE_CHANGED],
  listens: [CORE_DOMAIN_EVENTS.CLOCK_TICK],
  dicePoolSpec: {
    d100Count: 4,
    customDice: [
      { sides: 10, count: 2, label: "penalty_d10" },
      { sides: 4, count: 2, label: "san_d4" },
    ],
  },
};

export const COC_SANITY_GM_PROMPT = [
  "## COC d100 理智规则",
  "- 面对不可名状之物时使用 d100 检定（投掷值 <= 当前 SAN 为成功），严禁使用 d20。",
  "- 使用 <sanity_check>...</sanity_check> 标签呈现理智检定结果。",
].join("\n");

function clampInt(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function createInitialCocSanityState(): CocSanityState {
  return {
    san: 65,
    maxSan: 99,
    mythos: 0,
    madness: null,
    madnessRoundsRemaining: 0,
    lastTrigger: "",
  };
}

export function migrateCocSanityState(oldState: unknown): CocSanityState {
  const base = createInitialCocSanityState();
  if (!isPlainRecord(oldState)) {
    return base;
  }
  const mythos =
    typeof oldState.mythos === "number" && Number.isFinite(oldState.mythos)
      ? clampInt(oldState.mythos, 0, 99)
      : base.mythos;
  const maxSan = clampInt(99 - mythos, 0, 99);
  const san =
    typeof oldState.san === "number" && Number.isFinite(oldState.san)
      ? clampInt(oldState.san, 0, maxSan)
      : Math.min(base.san, maxSan);
  const madness =
    typeof oldState.madness === "string" && oldState.madness.trim().length > 0
      ? oldState.madness.trim().slice(0, 80)
      : null;
  const madnessRoundsRemaining =
    madness !== null &&
    typeof oldState.madnessRoundsRemaining === "number" &&
    Number.isFinite(oldState.madnessRoundsRemaining)
      ? clampInt(oldState.madnessRoundsRemaining, 0, 99)
      : 0;
  const lastTrigger =
    typeof oldState.lastTrigger === "string" ? oldState.lastTrigger.slice(0, 120) : "";

  return {
    san,
    maxSan,
    mythos,
    madness: madnessRoundsRemaining > 0 ? madness : null,
    madnessRoundsRemaining: madness !== null ? madnessRoundsRemaining : 0,
    lastTrigger,
  };
}

export function validateCocSanityDelta(
  raw: unknown,
):
  | { readonly ok: true; readonly value: CocSanityDelta }
  | { readonly ok: false; readonly reason: string } {
  if (!isPlainRecord(raw)) {
    return { ok: false, reason: "CocSanityDelta must be a plain object" };
  }
  const sanityDelta = raw.sanityDelta;
  if (
    sanityDelta !== undefined &&
    (typeof sanityDelta !== "number" ||
      !Number.isFinite(sanityDelta) ||
      sanityDelta < -99 ||
      sanityDelta > 99)
  ) {
    return { ok: false, reason: "sanityDelta must be finite within -99..99" };
  }
  const mythosDelta = raw.mythosDelta;
  if (
    mythosDelta !== undefined &&
    (typeof mythosDelta !== "number" ||
      !Number.isFinite(mythosDelta) ||
      mythosDelta < 0 ||
      mythosDelta > 99)
  ) {
    return { ok: false, reason: "mythosDelta must be finite within 0..99" };
  }
  const madness = raw.madness;
  if (
    madness !== undefined &&
    madness !== null &&
    (typeof madness !== "string" || madness.length > 80)
  ) {
    return { ok: false, reason: "madness must be null or string <= 80 chars" };
  }
  const madnessRounds = raw.madnessRounds;
  if (
    madnessRounds !== undefined &&
    (typeof madnessRounds !== "number" ||
      !Number.isFinite(madnessRounds) ||
      madnessRounds < 0 ||
      madnessRounds > 99)
  ) {
    return { ok: false, reason: "madnessRounds must be finite within 0..99" };
  }
  const reason = raw.reason;
  if (reason !== undefined && (typeof reason !== "string" || reason.length > 120)) {
    return { ok: false, reason: "reason must be a string <= 120 chars" };
  }
  return {
    ok: true,
    value: {
      ...(sanityDelta !== undefined ? { sanityDelta } : {}),
      ...(mythosDelta !== undefined ? { mythosDelta } : {}),
      ...(madness !== undefined ? { madness } : {}),
      ...(madnessRounds !== undefined ? { madnessRounds } : {}),
      ...(reason !== undefined ? { reason } : {}),
    },
  };
}

export function reduceCocSanityState(
  prev: CocSanityState,
  delta: CocSanityDelta,
  _world: WorldDomainSnapshot,
): CocSanityState {
  const nextMythos = clampInt(prev.mythos + (delta.mythosDelta ?? 0), 0, 99);
  const nextMaxSan = clampInt(99 - nextMythos, 0, 99);
  const sanDelta = delta.sanityDelta ?? 0;
  const nextSan = clampInt(prev.san + sanDelta, 0, nextMaxSan);

  let nextMadness = prev.madness;
  let nextMadnessRounds = prev.madnessRoundsRemaining;

  if (delta.madness === null) {
    nextMadness = null;
    nextMadnessRounds = 0;
  } else if (typeof delta.madness === "string" && delta.madness.trim().length > 0) {
    nextMadness = delta.madness.trim().slice(0, 80);
    nextMadnessRounds =
      delta.madnessRounds !== undefined
        ? clampInt(delta.madnessRounds, 1, 99)
        : Math.max(1, prev.madnessRoundsRemaining || 3);
  } else if (sanDelta <= -5 && nextMadness === null) {
    nextMadness = "临时疯狂(急性发作)";
    nextMadnessRounds = 3;
  }

  return {
    san: nextSan,
    maxSan: nextMaxSan,
    mythos: nextMythos,
    madness: nextMadness,
    madnessRoundsRemaining: nextMadness !== null ? nextMadnessRounds : 0,
    lastTrigger: delta.reason !== undefined ? delta.reason : prev.lastTrigger,
  };
}

export const cocSanityDslRoute: DslRouteHandler = {
  pluginId: COC_SANITY_PLUGIN_ID,
  methods: ["san"],
  pathPrefixes: ["理智."],
  translate(call) {
    if (
      call.method === "san" &&
      typeof call.args[0] === "number" &&
      Number.isFinite(call.args[0])
    ) {
      return {
        sanityDelta: call.args[0],
        ...(typeof call.args[1] === "string" ? { reason: call.args[1].slice(0, 120) } : {}),
      };
    }
    if (
      call.method === "set" &&
      call.path === "理智.临时疯狂" &&
      typeof call.args[0] === "string"
    ) {
      return { madness: call.args[0].slice(0, 80), madnessRounds: 3 };
    }
    if (call.method === "unset" && call.path === "理智.临时疯狂") {
      return { madness: null };
    }
    if (
      call.method === "add" &&
      call.path === "理智.克苏鲁神话" &&
      typeof call.args[0] === "number" &&
      Number.isFinite(call.args[0])
    ) {
      return { mythosDelta: Math.max(0, Math.round(call.args[0])) };
    }
    return null;
  },
};

function handleCocSanityAction(
  prev: CocSanityState,
  actionType: string,
  params: Readonly<Record<string, unknown>>,
  ctx: PluginExecutionContext,
): PluginMutationOutput<CocSanityState> {
  if (actionType === "sanity_check") {
    const passLoss =
      typeof params.passLoss === "number" && Number.isFinite(params.passLoss)
        ? clampInt(params.passLoss, 0, 20)
        : 1;
    const failLoss =
      typeof params.failLoss === "number" && Number.isFinite(params.failLoss)
        ? clampInt(params.failLoss, 1, 50)
        : 6;
    const label =
      typeof params.reason === "string" && params.reason.trim() ? params.reason.trim() : "理智检定";

    const roll = ctx.rng.rollDice(1, 100)[0] ?? 50;
    const passed = roll <= prev.san;
    const loss = passed ? passLoss : failLoss;
    const nextState = reduceCocSanityState(
      prev,
      { sanityDelta: -loss, reason: `${label} (d100=${roll})` },
      ctx.world,
    );

    return {
      nextState,
      events: [
        {
          type: CORE_DOMAIN_EVENTS.RESOURCE_CHANGED,
          payload: { resource: "san", delta: -loss, current: nextState.san, max: nextState.maxSan },
        },
      ],
      actionFacts: [
        {
          summary: `${label}: d100=${roll} vs SAN ${prev.san} -> ${passed ? "成功" : "失败"} (-${loss} SAN)`,
          tags: ["coc", "sanity"],
        },
      ],
    };
  }

  if (actionType === "therapy") {
    const gain =
      typeof params.amount === "number" && Number.isFinite(params.amount)
        ? clampInt(params.amount, 1, 20)
        : 3;
    const nextState = reduceCocSanityState(
      prev,
      { sanityDelta: gain, madness: null, reason: "心理安抚" },
      ctx.world,
    );
    return {
      nextState,
      actionFacts: [
        { summary: `心理安抚恢复 +${gain} SAN，当前 ${nextState.san}/${nextState.maxSan}` },
      ],
    };
  }

  return { rejected: true, reason: `Unsupported coc-sanity action: ${actionType}` };
}

function handleCocSanityEvent(
  prev: CocSanityState,
  event: DomainEvent,
  _ctx: PluginExecutionContext,
): PluginMutationOutput<CocSanityState> {
  if (
    event.type === CORE_DOMAIN_EVENTS.CLOCK_TICK &&
    prev.madness !== null &&
    prev.madnessRoundsRemaining > 0
  ) {
    const turnsDelta =
      typeof event.payload.turnsDelta === "number" && Number.isFinite(event.payload.turnsDelta)
        ? Math.max(1, Math.floor(event.payload.turnsDelta))
        : 1;
    const remaining = Math.max(0, prev.madnessRoundsRemaining - turnsDelta);
    const nextState: CocSanityState = {
      ...prev,
      madness: remaining > 0 ? prev.madness : null,
      madnessRoundsRemaining: remaining,
    };
    return {
      nextState,
      ...(remaining === 0
        ? { actionFacts: [{ summary: `临时疯狂状态「${prev.madness}」已自然消退` }] }
        : {}),
    };
  }
  return { nextState: prev };
}

function buildCocSanityCodexEntries(
  state: CocSanityState,
  ctx: PluginReadContext,
): readonly DynamicCodexEntry[] {
  if (!state.madness && state.mythos === 0) {
    return [];
  }
  return [
    {
      id: `${COC_SANITY_PLUGIN_ID}:status`,
      pluginId: COC_SANITY_PLUGIN_ID,
      scope: "realm",
      ...(ctx.activeRealm ? { realmId: ctx.activeRealm.realmId } : {}),
      keys: ["理智", "SAN", "疯狂", "神话"],
      alwaysOn: state.madness !== null,
      priority: 85,
      content: `SAN ${state.san}/${state.maxSan} | 克苏鲁神话 ${state.mythos}%${
        state.madness ? ` | 疯狂状态：${state.madness}（余${state.madnessRoundsRemaining}轮）` : ""
      }`,
    },
  ];
}

function buildCocSanityPanel(state: CocSanityState, _ctx: PluginReadContext): DeclarativePanelSpec {
  return {
    panelId: `${COC_SANITY_PLUGIN_ID}-panel`,
    pluginId: COC_SANITY_PLUGIN_ID,
    title: "理智与神话 (COC d100)",
    badge: `SAN ${state.san}/${state.maxSan}`,
    order: 25,
    sections: [
      {
        id: "meters",
        widgets: [
          {
            kind: "stat_bar",
            label: "理智 (SAN)",
            value: state.san,
            max: Math.max(1, state.maxSan),
            tone: state.san <= 30 ? "danger" : state.san <= 50 ? "warning" : "primary",
          },
          {
            kind: "key_value",
            label: "克苏鲁神话",
            value: `${state.mythos}% (上限 ${state.maxSan})`,
          },
          {
            kind: "key_value",
            label: "精神状态",
            value: state.madness ? `${state.madness} (${state.madnessRoundsRemaining}轮)` : "清醒",
          },
          {
            kind: "action_row",
            actions: [
              {
                label: "d100 理智检定",
                actionType: "sanity_check",
                params: { passLoss: 1, failLoss: 6 },
                tone: "warning",
              },
              { label: "安抚休整", actionType: "therapy", params: { amount: 3 }, tone: "primary" },
            ],
          },
        ],
      },
    ],
  };
}

export function createCocSanityPlugin(): MvuPluginV2<CocSanityState, CocSanityDelta> {
  return {
    id: COC_SANITY_PLUGIN_ID,
    version: COC_SANITY_VERSION,
    schemaVersion: COC_SANITY_SCHEMA_VERSION,
    manifest: COC_SANITY_MANIFEST,
    gmPrompt: COC_SANITY_GM_PROMPT,
    initialState: createInitialCocSanityState,
    migrate: (oldState) => migrateCocSanityState(oldState),
    extractionSpec: {
      promptHint:
        "Extract sanityDelta (-99..99), mythosDelta (0..99), optional madness and reason.",
      collectionCaps: {},
      validate: validateCocSanityDelta,
    },
    reduce: reduceCocSanityState,
    handleAction: handleCocSanityAction,
    handleEvent: handleCocSanityEvent,
    buildCodexEntries: buildCocSanityCodexEntries,
    buildDeclarativePanel: buildCocSanityPanel,
    dslRoute: cocSanityDslRoute,
    formatSummary: (state) =>
      `SAN ${state.san}/${state.maxSan} · 神话 ${state.mythos}%${state.madness ? ` [${state.madness}]` : ""}`,
  };
}

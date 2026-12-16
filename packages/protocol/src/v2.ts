import type { LogicalClockState, MvuPlugin, StageCue, WorldDomainSnapshot } from "./v1.js";

export const MAX_DOMAIN_EVENT_HOPS = 8 as const;
export const CLOCK_TICK_EVENT_TYPE = "clock.tick" as const;
export const DEFAULT_MODULE_ORDER = 100 as const;
export const CUSTOM_VIEW_SOCKET_VERSION = 1 as const;

export type ModuleScope = "hub" | "realm" | "global";
export type ModuleCriticality = "critical" | "optional";
export type ModuleExtractionMode = "subapi" | "hybrid" | "none";
export type CustomViewSlot = "stage" | "drawer_tab";

export const CORE_DOMAIN_EVENTS = {
  CLOCK_TICK: "clock.tick",
  ABSORB_DAMAGE: "mvu.buffs.absorb_damage",
  DAMAGE_TAKEN: "damage_taken",
  BUFF_APPLIED: "mvu.buffs.applied",
  RESOURCE_CHANGED: "mvu.resource.changed",
  ENCOUNTER_ENDED: "mvu.encounter.ended",
  REALM_CHANGED: "mvu.realm.changed",
} as const;

export type CoreDomainEventType = (typeof CORE_DOMAIN_EVENTS)[keyof typeof CORE_DOMAIN_EVENTS];

export interface CustomDieSpec {
  readonly sides: number;
  readonly count: number;
  readonly label?: string;
}

export interface DicePoolSpec {
  readonly d20Count?: number;
  readonly d100Count?: number;
  readonly damageCountPerDie?: number;
  readonly mbtiCount?: number;
  readonly customDice?: readonly CustomDieSpec[];
}

export type DslRouteArgValue = string | number | boolean | Readonly<Record<string, unknown>>;

export interface DslRouteCall {
  readonly method: string;
  readonly path?: string;
  readonly args: readonly DslRouteArgValue[];
}

export interface DslRouteHandler {
  readonly pluginId: string;
  readonly pathPrefixes?: readonly string[];
  readonly methods?: readonly string[];
  readonly translate: (call: DslRouteCall) => Readonly<Record<string, unknown>> | null;
  /** Optional batch compiler for routes that aggregate multiple DSL calls for this pluginId. */
  readonly compileBatch?: (
    calls: readonly DslRouteCall[],
  ) => Readonly<Record<string, unknown>> | null;
}

export interface HistoryDenoiseRule {
  readonly tagName: string;
  /**
   * Minimum distance from the latest message (0 = latest message itself,
   * 2 = strip/collapse once at least 2 messages old, 4 = at least 4 messages old).
   */
  readonly minDepth: number;
  readonly mode: "strip" | "collapse";
  readonly placeholder?: string;
}

export interface MvuModuleManifest {
  readonly scope?: ModuleScope;
  readonly criticality?: ModuleCriticality;
  readonly extractionMode?: ModuleExtractionMode;
  readonly toggleable?: boolean;
  readonly defaultEnabled?: boolean;
  readonly order?: number;
  readonly displayName?: string;
  readonly description?: string;
  readonly customViewSlots?: readonly CustomViewSlot[];
  readonly emits?: readonly string[];
  readonly listens?: readonly string[];
  readonly dicePoolSpec?: DicePoolSpec;
  readonly denoiseRules?: readonly HistoryDenoiseRule[];
}

export interface ResolvedModuleManifest {
  readonly scope: ModuleScope;
  readonly criticality: ModuleCriticality;
  readonly extractionMode: ModuleExtractionMode;
  readonly toggleable: boolean;
  readonly defaultEnabled: boolean;
  readonly order: number;
  readonly displayName?: string;
  readonly description?: string;
  readonly customViewSlots: readonly CustomViewSlot[];
  readonly emits: readonly string[];
  readonly listens: readonly string[];
  readonly dicePoolSpec?: DicePoolSpec;
  readonly denoiseRules?: readonly HistoryDenoiseRule[];
}

export interface ClockTickPayload {
  readonly turnsDelta?: number;
  readonly hoursDelta?: number;
  readonly minutesDelta?: number;
  readonly reason?: string;
}

export interface DeterministicRng {
  nextFloat(): number;
  nextInt(min: number, max: number): number;
  rollDice(count: number, sides: number): readonly number[];
  pick<T>(items: readonly T[]): T;
}

export interface DomainEventInput {
  readonly type: string;
  readonly targetPluginId?: string;
  readonly payload: Readonly<Record<string, unknown>>;
}

export interface DomainEvent extends DomainEventInput {
  readonly eventId: string;
  readonly sourcePluginId: string;
  readonly hop: number;
}

export interface ActionFactInput {
  readonly summary: string;
  readonly tags?: readonly string[];
  readonly payload?: Readonly<Record<string, unknown>>;
}

export interface ActionFact {
  readonly factId: string;
  readonly seq: number;
  readonly pluginId: string;
  readonly actionType: string;
  readonly summary: string;
  readonly tags?: readonly string[];
  readonly payload?: Readonly<Record<string, unknown>>;
  readonly createdAtMs: number;
}

export type PluginMutationOutput<TState = unknown> =
  | {
      readonly rejected: true;
      readonly reason: string;
    }
  | {
      readonly rejected?: false;
      readonly nextState: TState;
      readonly events?: readonly DomainEventInput[];
      readonly actionFacts?: readonly ActionFactInput[];
      readonly cues?: readonly StageCue[];
    };

export interface RealmStateSlot {
  readonly realmId: string;
  readonly name: string;
  readonly kind: "hub" | "realm";
  readonly createdAtMs: number;
  readonly enabledModuleIds?: readonly string[];
  readonly disabledModuleIds?: readonly string[];
  readonly rulesPrompt?: string;
  readonly metadata?: Readonly<Record<string, unknown>>;
}

export interface PluginReadContext {
  readonly world: WorldDomainSnapshot;
  readonly activeRealm: RealmStateSlot | null;
  readonly logicalClock: LogicalClockState;
  readonly readNamespace: (pluginId: string) => unknown;
}

export interface PluginExecutionContext extends PluginReadContext {
  readonly turnUid: string;
  readonly swipeUid: string;
  readonly actionSeq: number;
  readonly rng: DeterministicRng;
}

export interface StagedDraftState {
  readonly baseTurnUid: string;
  readonly baseSwipeUid: string;
  readonly actionSeq: number;
  readonly updatedAtMs: number;
  readonly activeRealmId: string | null;
  readonly logicalClock: LogicalClockState;
  readonly draftNamespaces: Readonly<Record<string, unknown>>;
  readonly pendingFacts: readonly ActionFact[];
}

export interface DynamicCodexEntry {
  readonly id: string;
  readonly pluginId: string;
  readonly scope: ModuleScope;
  readonly realmId?: string;
  readonly keys: readonly string[];
  readonly alwaysOn?: boolean;
  readonly priority: number;
  readonly content: string;
  readonly tags?: readonly string[];
}

export type DeclarativeActionTone = "default" | "primary" | "warning" | "danger";

export interface DeclarativeActionBinding {
  readonly label: string;
  readonly actionType: string;
  readonly params?: Readonly<Record<string, unknown>>;
  readonly tone?: DeclarativeActionTone;
  readonly disabled?: boolean;
  readonly confirmText?: string;
}

export interface DeclarativeListItem {
  readonly id: string;
  readonly label: string;
  readonly detail?: string;
  readonly action?: DeclarativeActionBinding;
}

export type DeclarativePanelWidget =
  | {
      readonly kind: "stat_bar";
      readonly label: string;
      readonly value: number;
      readonly max: number;
      readonly unit?: string;
      readonly tone?: DeclarativeActionTone;
    }
  | {
      readonly kind: "key_value";
      readonly label: string;
      readonly value: string;
    }
  | {
      readonly kind: "tag_list";
      readonly label?: string;
      readonly tags: readonly string[];
    }
  | {
      readonly kind: "text";
      readonly content: string;
    }
  | {
      readonly kind: "action_row";
      readonly actions: readonly DeclarativeActionBinding[];
    }
  | {
      readonly kind: "item_list";
      readonly title?: string;
      readonly items: readonly DeclarativeListItem[];
    }
  | {
      readonly kind: "divider";
    };

export interface DeclarativePanelSection {
  readonly id: string;
  readonly title?: string;
  readonly widgets: readonly DeclarativePanelWidget[];
}

export interface DeclarativePanelSpec {
  readonly panelId: string;
  readonly pluginId: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly order?: number;
  readonly badge?: string;
  readonly sections: readonly DeclarativePanelSection[];
}

/**
 * DOM-agnostic mount container placeholder for L0 protocol.
 * L3 UI hosts (@mvu/ui) narrow this to a real Shadow DOM element at runtime.
 */
export type CustomViewMountTarget = unknown;

export interface CustomViewDispatchResult {
  readonly ok: boolean;
  readonly reason?: string;
}

export interface CustomViewBridge {
  readonly pluginId: string;
  readonly slot: CustomViewSlot;
  getSnapshot(): Readonly<Record<string, unknown>>;
  getPluginState(): unknown;
  dispatchAction(
    actionType: string,
    params?: Readonly<Record<string, unknown>>,
  ): CustomViewDispatchResult;
  subscribe(listener: () => void): () => void;
}

export interface CustomViewRenderer {
  readonly id: string;
  readonly pluginId: string;
  readonly slot: CustomViewSlot;
  readonly title: string;
  readonly socketVersion?: typeof CUSTOM_VIEW_SOCKET_VERSION;
  mount:
    | ((container: CustomViewMountTarget, bridge: CustomViewBridge) => (() => void) | undefined)
    | ((container: CustomViewMountTarget, bridge: CustomViewBridge) => void);
  unmount?: () => void;
}

export interface ColdBlobRef {
  readonly __coldBlob: true;
  readonly hash: string;
  readonly byteLength: number;
  readonly mimeType: string;
  readonly label?: string;
  readonly fallbackSummary?: string;
}

export function isColdBlobRef(value: unknown): value is ColdBlobRef {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const rec = value as Record<string, unknown>;
  return (
    rec.__coldBlob === true &&
    typeof rec.hash === "string" &&
    rec.hash.trim().length > 0 &&
    typeof rec.byteLength === "number" &&
    Number.isInteger(rec.byteLength) &&
    rec.byteLength >= 0 &&
    typeof rec.mimeType === "string" &&
    rec.mimeType.trim().length > 0 &&
    (rec.label === undefined || typeof rec.label === "string") &&
    (rec.fallbackSummary === undefined || typeof rec.fallbackSummary === "string")
  );
}

/**
 * V2 unified plugin contract, 100% backwards-compatible with V1 MvuPlugin.
 */
export interface MvuPluginV2<TState = unknown, TDelta = unknown> extends MvuPlugin<TState, TDelta> {
  readonly manifest?: MvuModuleManifest;
  readonly gmPrompt?: string;
  readonly reduceV2?: (
    prevState: TState,
    delta: TDelta,
    ctx: PluginExecutionContext,
  ) => TState | PluginMutationOutput<TState>;
  readonly handleAction?: (
    prevState: TState,
    actionType: string,
    params: Readonly<Record<string, unknown>>,
    ctx: PluginExecutionContext,
  ) => PluginMutationOutput<TState>;
  readonly handleEvent?: (
    prevState: TState,
    event: DomainEvent,
    ctx: PluginExecutionContext,
  ) => PluginMutationOutput<TState>;
  readonly buildCodexEntries?: (
    state: TState,
    ctx: PluginReadContext,
  ) => readonly DynamicCodexEntry[];
  readonly buildDeclarativePanel?: (
    state: TState,
    ctx: PluginReadContext,
  ) => DeclarativePanelSpec | null;
  readonly dslRoute?: DslRouteHandler;
}

/**
 * Universal, genre-agnostic Prompt Pack sockets (V3).
 * Allows plugging verbatim or user-customized rulebooks/charters into the base
 * for Main AI ("main_gm") and Sub-API ("sub_api") without hardcoding genre rules
 * inside the kernel or subapi runtime.
 */
export type MvuPromptTarget = "main_gm" | "sub_api";

export type MvuPromptSlot = "slot1_head" | "slot2_after_dsl" | "slot3_before_scene" | "slot4_tail";

export interface MvuPromptSection {
  readonly id: string;
  readonly target: MvuPromptTarget;
  readonly title: string;
  readonly description?: string;
  readonly defaultEnabled: boolean;
  readonly order: number;
  /** Optional plugin ID: when linked, section auto-disables if that plugin is disabled. */
  readonly linkedPluginId?: string;
  /** Semantic slot for sub_api sections; ignored for main_gm static prefix sections. */
  readonly slot?: MvuPromptSlot;
  /** Semantic role tag for sub_api built-ins (charter / dsl / anomaly_patch / tail_lock). */
  readonly role?: "gm_rule" | "charter" | "dsl_rule" | "anomaly_patch" | "tail_lock" | "custom";
  readonly content: string;
}

export interface MvuPromptPack {
  readonly packId: string;
  readonly version: string;
  readonly displayName: string;
  readonly description?: string;
  readonly sections: readonly MvuPromptSection[];
}

export interface MvuPromptSectionOverride {
  readonly enabled?: boolean;
  readonly content?: string;
}

export type MvuPromptOverrideMap = Readonly<Record<string, MvuPromptSectionOverride>>;

export interface ResolvedPromptSection {
  readonly section: MvuPromptSection;
  readonly enabled: boolean;
  readonly content: string;
  readonly isCustomized: boolean;
}

export function resolvePromptSection(
  section: MvuPromptSection,
  overrides?: MvuPromptOverrideMap,
): ResolvedPromptSection {
  const ov = overrides?.[section.id];
  const enabled = ov?.enabled !== undefined ? ov.enabled : section.defaultEnabled;
  const hasCustomContent = typeof ov?.content === "string";
  const content = hasCustomContent ? ov.content : section.content;
  const isCustomized =
    (ov?.enabled !== undefined && ov.enabled !== section.defaultEnabled) ||
    (hasCustomContent && ov.content !== section.content);
  return { section, enabled, content, isCustomized };
}

/**
 * Domain-neutral visual theater (Stage) projection contracts (O-05 Phase 1).
 * Decouples visual stage renderers from concrete rulepack namespaces and
 * genre-specific field names while preserving L0 zero-DOM / zero-Node purity.
 */
export type StageMetricTone = "default" | "primary" | "success" | "warning" | "danger" | "accent";

export interface StageMetricPill {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly max?: number;
  readonly displayText?: string;
  readonly unit?: string;
  readonly tone?: StageMetricTone;
}

export type StageActorSide = "ally" | "enemy" | "neutral";

export interface StageActorProjection {
  readonly id: string;
  readonly name: string;
  readonly side: StageActorSide;
  readonly isHero?: boolean;
  readonly roleTitle?: string;
  readonly weaponText?: string;
  readonly armorText?: string;
  readonly hp?: number;
  readonly maxHp?: number;
  readonly metrics?: readonly StageMetricPill[];
  readonly statuses?: readonly string[];
  readonly debuffs?: readonly string[];
}

export interface StageEnvironmentProjection {
  readonly location: string;
  readonly locationSummary?: string;
  readonly time?: string;
  readonly currentGoal?: string;
  readonly biome?: string;
  readonly weather?: string;
  readonly dangerLevel?: "normal" | "danger";
  readonly inCombat?: boolean;
  readonly combatRound?: number;
  readonly metrics?: readonly StageMetricPill[];
}

export type StageVignetteKind = "crisis" | "rest" | "quest" | "location";

export type StageVignetteSignal =
  | {
      readonly kind: "crisis";
      readonly title: string;
      readonly subtitle?: string;
      readonly stamp?: string;
      readonly metricLabel: string;
      readonly current: number;
      readonly max: number;
      readonly previous: number;
      readonly pct: number;
    }
  | {
      readonly kind: "rest";
      readonly title: string;
      readonly subtitle?: string;
      readonly stamp?: string;
      readonly hpRecovered: number;
      readonly mpRecovered: number;
      readonly clearedDebuffs: number;
      readonly allies: readonly string[];
    }
  | {
      readonly kind: "quest";
      readonly op: "add" | "done" | "fail" | "update";
      readonly title: string;
      readonly subtitle: string;
      readonly stamp: string;
    }
  | {
      readonly kind: "location";
      readonly title: string;
      readonly subtitle?: string;
      readonly stamp?: string;
      readonly currentLocation: string;
      readonly previousLocation: string;
      readonly locationSummary?: string;
    };

export interface StageItemChange {
  readonly name: string;
  readonly delta: number;
}

export interface StageLevelUpInfo {
  readonly fromLevel: number;
  readonly toLevel: number;
  readonly hpGain?: number;
  readonly mpGain?: number;
  readonly notes?: readonly string[];
}

export interface StageProgressionDelta {
  readonly mode: "level_up" | "loot" | "resource";
  readonly title: string;
  readonly expDelta?: number;
  readonly currencyDelta?: number;
  readonly currentExp?: number;
  readonly currentCurrency?: number;
  readonly level?: number;
  readonly itemsGained: readonly StageItemChange[];
  readonly itemsLost: readonly StageItemChange[];
  readonly levelUp?: StageLevelUpInfo | null;
  readonly metricDeltas?: readonly StageMetricPill[];
}

export interface StageVignetteDetectOptions {
  readonly isBaselineLost?: boolean;
  readonly hasMainTheater?: boolean;
}

export interface StageDomainProjectionAdapter {
  readonly adapterId: string;
  projectEnvironment(namespaces: Readonly<Record<string, unknown>>): StageEnvironmentProjection;
  projectActors(namespaces: Readonly<Record<string, unknown>>): readonly StageActorProjection[];
  detectVignetteSignal(
    currentNamespaces: Readonly<Record<string, unknown>>,
    previousNamespaces: Readonly<Record<string, unknown>> | null | undefined,
    options?: StageVignetteDetectOptions,
  ): StageVignetteSignal | null;
  projectProgressionDelta?(
    currentNamespaces: Readonly<Record<string, unknown>>,
    previousNamespaces: Readonly<Record<string, unknown>> | null | undefined,
  ): StageProgressionDelta | null;
}

/**
 * Declarative Rulepack Preset contract (Phase 6).
 * Decouples hosts (`@mvu/host-st`, `@mvu/host-mock`) from concrete business
 * plugins, prompt packs, DSL routes, and custom views.
 */
export type MvuPluginRegistrar = <TState, TDelta>(plugin: MvuPluginV2<TState, TDelta>) => void;

export interface WorldbookSyncEntry {
  readonly keyTag: string;
  readonly keys: readonly string[];
  readonly content: string;
  readonly order?: number;
}

export interface MvuRulepackPreset {
  readonly id: string;
  readonly name: string;
  readonly description?: string;
  /** Optional minimal reference plugin(s) mounted when `registerDefaultPlugin !== false`. */
  readonly registerDefaultPlugins?: (register: MvuPluginRegistrar) => void;
  /** Full rulepack plugins mounted when the preset pack is enabled. */
  readonly registerPackPlugins: (register: MvuPluginRegistrar) => void;
  /** Optional custom view renderers bundled with this preset. */
  readonly createCustomViews?: () => readonly CustomViewRenderer[];
  /** Optional Main-GM prompt packs. */
  readonly mainGmPromptPacks?: readonly MvuPromptPack[];
  /** Optional Sub-API prompt packs. */
  readonly subApiPromptPacks?: readonly MvuPromptPack[];
  /** Optional `<UpdateVariable>` DSL route handlers. */
  readonly createDslRoutes?: () => readonly DslRouteHandler[];
  /** Optional translator from a raw `[InitVar]` JSON seed block into plugin deltas. */
  readonly translateInitSeed?: (
    rawInit: Readonly<Record<string, unknown>>,
  ) => Readonly<Record<string, unknown>>;
  /** Optional projector from committed plugin namespaces to native worldbook sync entries. */
  readonly buildWorldbookSyncEntries?: (
    namespaces: Readonly<Record<string, unknown>>,
  ) => readonly WorldbookSyncEntry[];
  /** Optional domain-neutral visual theater projection adapter. */
  readonly createStageProjectionAdapter?: () => StageDomainProjectionAdapter;
}

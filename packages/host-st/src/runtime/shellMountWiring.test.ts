import type { DispatchActionResult } from "@mvu/kernel";
import {
  createConcurrencyTokenManager,
  createFullSnapshotCodec,
  createKernelEngine,
} from "@mvu/kernel";
import { createMasicRulepackPreset } from "@mvu/preset-masic";
import type {
  CustomViewRenderer,
  FloorRecord,
  RealmStateSlot,
  SessionStateEnvelope,
} from "@mvu/protocol";
import { createSubApiDiagnosticsBuffer } from "@mvu/subapi";
import type { MountedShadowShell, MvuShadowShellProps } from "@mvu/ui";
import {
  createCustomViewRegistry,
  createNeutralCardStageRenderer,
  createStageRendererRegistry,
} from "@mvu/ui";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { MvuHostStSettings, StContext } from "../stBridge.js";
import { DEFAULT_HOST_ST_SETTINGS } from "../stBridge.js";
import type { StNativeFloorRenderer } from "../stFloorMount.js";
import type { LazyVisualLoaders } from "./lazyVisualLoaders.js";
import type { PresetRegistryController } from "./presetRegistry.js";
import type { ShellMountWiringDeps } from "./shellMountWiring.js";
import { createShellMountWiring } from "./shellMountWiring.js";
import type { HostStMutableState, HostStSyncOutcome } from "./types.js";

let capturedShellProps: MvuShadowShellProps | null = null;
const shellUpdateSpy = vi.fn();
const shellDisposeSpy = vi.fn();

class FakeHtmlElement {
  readonly nodeType = 1;
  clicked = 0;
  click(): void {
    this.clicked += 1;
  }
}

class FakeTextAreaElement extends FakeHtmlElement {
  value = "";
  readonly dispatchedEvents: string[] = [];
  dispatchEvent(ev: Event): boolean {
    this.dispatchedEvents.push(ev.type);
    return true;
  }
}

vi.mock("@mvu/ui", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@mvu/ui")>();
  return {
    ...actual,
    mountMvuShadowShell: (target: HTMLElement, props: MvuShadowShellProps): MountedShadowShell => {
      capturedShellProps = props;
      const fakeShell: MountedShadowShell = Object.assign(JSON.parse("{}"), {
        hostElement: target,
        shadowRoot: target.shadowRoot ?? JSON.parse("{}"),
        setExpanded: vi.fn(),
        update: shellUpdateSpy,
        dispose: shellDisposeSpy,
      });
      return fakeShell;
    },
  };
});

function createFakeMountTarget(): HTMLElement {
  const el: HTMLElement = JSON.parse('{"nodeType":1}');
  return el;
}

function createWiringFixture(overrides?: {
  readonly ctx?: StContext;
  readonly floors?: FloorRecord[];
  readonly latestEnvelope?: SessionStateEnvelope | null;
  readonly dispatchOk?: boolean;
  readonly loadHd2dShouldReject?: boolean;
  readonly loadStudioShouldReject?: boolean;
}) {
  const world = { worldId: "w-shell", characterId: "char-0", loreEntries: [] };
  const tokens = createConcurrencyTokenManager();
  const codec = createFullSnapshotCodec();
  const kernel = createKernelEngine({ world, codec, tokenManager: tokens });
  const diagnostics = createSubApiDiagnosticsBuffer();
  const stageRendererRegistry = createStageRendererRegistry(createNeutralCardStageRenderer());
  const customViewRegistry = createCustomViewRegistry();
  const preset = createMasicRulepackPreset();

  let currentSettings: MvuHostStSettings = {
    ...DEFAULT_HOST_ST_SETTINGS,
    expandedByCharacter: { "0": true },
  };
  let currentCtx: StContext = overrides?.ctx ?? {
    chatId: "chat-shell-1",
    characterId: 0,
    extensionSettings: {
      connectionManager: {
        profiles: [
          { id: "prof-sub", name: "Fast Sub", model: "gemini-flash" },
          { id: "prof-paint", name: "Painter", model: "gemini-pro" },
        ],
      },
    },
    swipe: { right: vi.fn() },
    generate: vi.fn(async () => undefined),
  };

  const floors: FloorRecord[] = overrides?.floors ?? [
    {
      turnUid: "turn_u1",
      role: "user",
      status: "idle",
      content: "Hello",
      state: null,
    },
    {
      turnUid: "turn_a1",
      role: "assistant",
      status: "committed",
      content: "Welcome adventurer",
      activeSwipeUid: "swipe_a1_0",
      state: overrides?.latestEnvelope ?? null,
    },
    {
      turnUid: "turn_a2",
      role: "assistant",
      status: "sync_failed",
      content: "Second reply",
      activeSwipeUid: "swipe_a2_0",
      state: null,
    },
  ];

  const floorToMsgIdx = new Map<string, number>([
    ["turn_u1", 0],
    ["turn_a1", 1],
    ["turn_a2", 2],
  ]);

  const state: HostStMutableState = {
    activeWorld: world,
    floors,
    floorToMsgIdx,
    shellMessages: [],
    lastCues: [],
    lastBudgetWarning: false,
    syncStatus: "idle",
    walNotice: "WAL ready",
    worldbookStatus: null,
    quietReentrancyDepth: 0,
    disposed: false,
    recordedGenerations: [],
    pluginTargets: new Map(),
    shell: null,
  };

  const floorRenderer: StNativeFloorRenderer = {
    syncFloors: vi.fn(),
    dispose: vi.fn(),
  };

  const loadHd2dStage = vi.fn(async () => {
    if (overrides?.loadHd2dShouldReject) {
      throw new Error("hd2d load error");
    }
    return "hd2d-pixel-theater";
  });
  const loadStudioPaint = vi.fn(async () => {
    if (overrides?.loadStudioShouldReject) {
      throw new Error("studio load error");
    }
    return "view-studio-paint";
  });
  const feedLatestAssistantStoryToStage = vi.fn();

  const lazyVisualLoaders: LazyVisualLoaders = {
    getVisualState: () => ({
      hd2dStageStatus: "idle",
      studioPaintStatus: "idle",
      visualNotice: null,
    }),
    loadHd2dStage,
    loadStudioPaint,
    mountLazyStagePack: vi.fn(async () => "stage"),
    mountLazyCustomView: vi.fn(async () => "view"),
    feedLatestAssistantStoryToStage,
    dispose: vi.fn(),
  };

  const presetRegistry: PresetRegistryController = {
    getActivePreset: () => preset,
    getActiveMainGmPacks: () => preset.mainGmPromptPacks ?? [],
    getActiveSubApiPacks: () => preset.subApiPromptPacks ?? [],
    getActiveDslRoutes: () => [],
    getMountedPluginIds: () => [],
    getMountedCustomViewIds: () => [],
    mountInitialPreset: vi.fn(),
    registerRulepackPreset: vi.fn(),
    listRulepackPresets: () => [],
    switchRulepackPreset: vi.fn(() => true),
    mountLazyRulepackPreset: vi.fn(async () => preset.id),
    untrackMountedPlugin: vi.fn(),
    unloadActivePreset: vi.fn(),
  };

  const updateSettings = vi.fn((patch: Partial<MvuHostStSettings>): MvuHostStSettings => {
    currentSettings = {
      ...currentSettings,
      ...patch,
    };
    return currentSettings;
  });

  const makeDispatchResult = (ok: boolean, reason?: string): DispatchActionResult => ({
    ok,
    ...(reason ? { reason } : {}),
    draftNamespaces: {},
    logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 0 },
    emittedEvents: [],
    emittedFacts: [],
    stageCues: [],
    stagedDraft: null,
  });

  const dispatchAction = vi.fn(
    (
      _pluginId: string,
      _actionType: string,
      _params?: Readonly<Record<string, unknown>>,
    ): DispatchActionResult =>
      overrides?.dispatchOk === false
        ? makeDispatchResult(false, "BAD_ACTION")
        : makeDispatchResult(true),
  );
  const createDynamicRealm = vi.fn(
    (name: string): RealmStateSlot => ({
      realmId: `realm_${name}`,
      name,
      kind: "realm",
      createdAtMs: 100,
    }),
  );
  const recompileCurrentFloor = vi.fn(async (): Promise<HostStSyncOutcome | null> => null);
  const retryFailedFloor = vi.fn(async (): Promise<HostStSyncOutcome | null> => null);

  const deps: ShellMountWiringDeps = {
    state,
    getFreshContext: () => currentCtx,
    getSettings: () => currentSettings,
    updateSettings,
    kernel,
    diagnostics,
    stageRendererRegistry,
    customViewRegistry,
    floorRenderer,
    getPresetRegistry: () => presetRegistry,
    getLazyVisualLoaders: () => lazyVisualLoaders,
    getLatestCommittedContext: () => ({
      envelope: overrides?.latestEnvelope ?? null,
      baseTurnUid: "turn_a1",
      baseSwipeUid: "swipe_a1_0",
    }),
    getActiveSummary: () => "HP 90/100",
    getPluginSummariesMap: () => ({ "core-stats-ref": "HP 90/100" }),
    getCircuitStateList: () => [],
    getModuleToggleItems: () => [],
    buildDeclarativePanels: () => [],
    dispatchAction,
    createDynamicRealm,
    recompileCurrentFloor,
    retryFailedFloor,
  };

  const wiring = createShellMountWiring(deps);

  return {
    wiring,
    state,
    kernel,
    diagnostics,
    floorRenderer,
    updateSettings,
    dispatchAction,
    createDynamicRealm,
    recompileCurrentFloor,
    retryFailedFloor,
    loadHd2dStage,
    loadStudioPaint,
    feedLatestAssistantStoryToStage,
    getSettings: () => currentSettings,
    setContext: (next: StContext) => {
      currentCtx = next;
    },
    dispose: () => {
      tokens.dispose();
      kernel.dispose();
      stageRendererRegistry.disposeAll();
    },
  };
}

describe("shellMountWiring", () => {
  afterEach(() => {
    capturedShellProps = null;
    shellUpdateSpy.mockClear();
    shellDisposeSpy.mockClear();
    vi.unstubAllGlobals();
  });

  it("wires settings, prompt overrides, visual loaders, and expand callbacks", async () => {
    const fixture = createWiringFixture({
      loadHd2dShouldReject: true,
      loadStudioShouldReject: true,
    });
    const host = createFakeMountTarget();
    fixture.state.shell = fixture.wiring.mountShell(host, {
      chatId: "chat-shell-1",
      characterId: 0,
    });

    expect(capturedShellProps).not.toBeNull();
    expect(capturedShellProps?.initialExpanded).toBe(true);

    capturedShellProps?.onThemeChange?.("cyber");
    expect(fixture.getSettings().theme).toBe("cyber");

    capturedShellProps?.onSelectSubApiProfile?.("  prof-sub  ");
    expect(fixture.getSettings().subApiProfileId).toBe("prof-sub");

    capturedShellProps?.onSelectPaintApiProfile?.("  prof-paint  ");
    expect(fixture.getSettings().paintApiProfileId).toBe("prof-paint");

    capturedShellProps?.onToggleIncludePluginGmPrompts?.(true);
    expect(fixture.getSettings().includePluginGmPrompts).toBe(true);

    capturedShellProps?.onUpdatePromptOverride?.("sec_1", { enabled: false, content: "custom" });
    expect(fixture.getSettings().subApiPromptOverrides.sec_1).toEqual({
      enabled: false,
      content: "custom",
    });

    capturedShellProps?.onResetPromptOverride?.("sec_1");
    expect(fixture.getSettings().subApiPromptOverrides.sec_1).toBeUndefined();

    capturedShellProps?.onChangeSubApiCustomPrompts?.([
      { id: "c1", slot: "slot1_head", enabled: true, content: "note" },
    ]);
    expect(fixture.getSettings().subApiCustomPrompts).toHaveLength(1);

    capturedShellProps?.onChangeSubApiExtraNote?.("Extra guidance");
    expect(fixture.getSettings().subApiExtraNote).toBe("Extra guidance");

    capturedShellProps?.onRecompileCurrentFloor?.("recompute hp");
    expect(fixture.recompileCurrentFloor).toHaveBeenCalledWith("recompute hp");

    // Visual loaders catch rejected promises without unhandled rejections
    capturedShellProps?.onLoadHd2dStage?.();
    capturedShellProps?.onLoadStudioPaint?.();
    await Promise.resolve();
    expect(fixture.loadHd2dStage).toHaveBeenCalledTimes(1);
    expect(fixture.loadStudioPaint).toHaveBeenCalledTimes(1);

    capturedShellProps?.onExpandChange?.(false);
    expect(fixture.getSettings().expandedByCharacter["0"]).toBe(false);

    expect(shellUpdateSpy).toHaveBeenCalled();
    expect(fixture.floorRenderer.syncFloors).toHaveBeenCalledWith(
      [
        { messageIndex: 1, content: "Welcome adventurer" },
        { messageIndex: 2, content: "Second reply" },
      ],
      "cyber",
    );
    expect(fixture.feedLatestAssistantStoryToStage).toHaveBeenCalled();

    fixture.dispose();
  });

  it("handles onSend via DOM elements and fallback generate, plus onSwipe via swipe.right and generate", () => {
    const generateSpy = vi.fn(async () => undefined);
    const swipeRightSpy = vi.fn();
    const fixture = createWiringFixture({
      ctx: {
        chatId: "chat-send",
        characterId: 0,
        generate: generateSpy,
        swipe: { right: swipeRightSpy },
      },
    });
    const host = createFakeMountTarget();
    fixture.state.shell = fixture.wiring.mountShell(host, { chatId: "chat-send", characterId: 0 });

    // 1. onSend with #send_textarea and #send_but present
    const textarea = new FakeTextAreaElement();
    const sendBtn = new FakeHtmlElement();
    const elements = new Map<string, FakeHtmlElement>([
      ["send_textarea", textarea],
      ["send_but", sendBtn],
    ]);
    vi.stubGlobal("HTMLElement", FakeHtmlElement);
    vi.stubGlobal("HTMLTextAreaElement", FakeTextAreaElement);
    vi.stubGlobal("document", {
      getElementById: (id: string) => elements.get(id) ?? null,
    });

    capturedShellProps?.onSend?.("Cast fireball");
    expect(textarea.value).toBe("Cast fireball");
    expect(textarea.dispatchedEvents).toEqual(["input"]);
    expect(sendBtn.clicked).toBe(1);
    expect(generateSpy).not.toHaveBeenCalled();

    // 2. onSend fallback to freshCtx.generate("normal") when DOM elements absent
    elements.clear();
    capturedShellProps?.onSend?.("Fallback message");
    expect(generateSpy).toHaveBeenCalledWith("normal");

    // 3. onSwipe via swipe.right()
    capturedShellProps?.onSwipe?.();
    expect(swipeRightSpy).toHaveBeenCalledTimes(1);

    // 4. onSwipe fallback to freshCtx.generate("swipe")
    fixture.setContext({
      chatId: "chat-send",
      characterId: 0,
      generate: generateSpy,
    });
    capturedShellProps?.onSwipe?.();
    expect(generateSpy).toHaveBeenCalledWith("swipe");

    fixture.dispose();
  });

  it("handles onRetryFailed, onResetCircuit, onClearDiagnostics, onDispatchAction, onToggleModule, onSwitchRealm, onCreateRealm, and onDiscardStagedDraft", () => {
    const fixture = createWiringFixture();
    const host = createFakeMountTarget();
    fixture.state.shell = fixture.wiring.mountShell(host, {
      chatId: "chat-actions",
      characterId: 0,
    });

    // onRetryFailed with explicit turnUid
    capturedShellProps?.onRetryFailed?.("turn_explicit");
    expect(fixture.retryFailedFloor).toHaveBeenCalledWith("turn_explicit");

    // onRetryFailed without turnUid picks latest failed/stale assistant floor ("turn_a2")
    capturedShellProps?.onRetryFailed?.();
    expect(fixture.retryFailedFloor).toHaveBeenCalledWith("turn_a2");

    // onResetCircuit
    const resetSpy = vi.spyOn(fixture.kernel, "resetPluginCircuit");
    capturedShellProps?.onResetCircuit?.("core-stats-ref");
    expect(resetSpy).toHaveBeenCalledWith("core-stats-ref");

    // onClearDiagnostics
    fixture.diagnostics.record({
      timestampMs: 1,
      floorTurnUid: "turn_a1",
      swipeUid: "swipe_a1_0",
      failureKind: "schema_invalid",
      reason: "test",
      attempts: 1,
      elapsedMs: 12,
      rawReplyPreview: "{}",
    });
    expect(fixture.diagnostics.list()).toHaveLength(1);
    capturedShellProps?.onClearDiagnostics?.();
    expect(fixture.diagnostics.list()).toHaveLength(0);

    // onDispatchAction
    capturedShellProps?.onDispatchAction?.("items-economy", "use_item", { id: "potion" });
    expect(fixture.dispatchAction).toHaveBeenCalledWith("items-economy", "use_item", {
      id: "potion",
    });

    // onToggleModule
    const toggleSpy = vi.spyOn(fixture.kernel, "setModuleEnabled");
    capturedShellProps?.onToggleModule?.("core-stats-ref", false);
    expect(toggleSpy).toHaveBeenCalledWith("core-stats-ref", false);

    // onSwitchRealm (enter existing realm vs exit when not found)
    const realmSlot: RealmStateSlot = {
      realmId: "realm_crypt",
      name: "Crypt",
      kind: "realm",
      createdAtMs: 50,
    };
    fixture.kernel.enterRealm(realmSlot);
    fixture.kernel.exitRealm();
    expect(fixture.kernel.getActiveRealm()).toBeNull();

    capturedShellProps?.onSwitchRealm?.("realm_crypt");
    expect(fixture.kernel.getActiveRealm()?.realmId).toBe("realm_crypt");

    capturedShellProps?.onSwitchRealm?.("nonexistent_realm");
    expect(fixture.kernel.getActiveRealm()).toBeNull();

    // onCreateRealm
    capturedShellProps?.onCreateRealm?.("Mist Dungeon");
    expect(fixture.createDynamicRealm).toHaveBeenCalledWith("Mist Dungeon");

    // onDiscardStagedDraft
    const discardSpy = vi.spyOn(fixture.kernel.getStagedDraftManager(), "discard");
    capturedShellProps?.onDiscardStagedDraft?.();
    expect(discardSpy).toHaveBeenCalledTimes(1);

    fixture.dispose();
  });

  it("bridges custom views with latest committed snapshot, staged draft precedence, and dispatchAction error forwarding", () => {
    const envelope: SessionStateEnvelope = {
      meta: {
        turnUid: "turn_a1",
        swipeUid: "swipe_a1_0",
        contentFingerprint: "fp1",
        status: "committed",
        updatedAtMs: 100,
        schemaVersions: { "core-stats-ref": 1 },
      },
      namespaces: {
        "core-stats-ref": { hp: 85, gold: 40 },
      },
    };
    const fixture = createWiringFixture({ latestEnvelope: envelope, dispatchOk: false });
    const host = createFakeMountTarget();
    fixture.state.shell = fixture.wiring.mountShell(host, { chatId: "chat-cv", characterId: 0 });

    const renderer: CustomViewRenderer = {
      id: "cv-test",
      pluginId: "core-stats-ref",
      title: "Test View",
      slot: "drawer_tab",
      socketVersion: 1,
      mount: () => ({
        update: () => undefined,
        unmount: () => undefined,
      }),
    };

    const bridge = capturedShellProps?.createCustomViewBridge?.(renderer);
    expect(bridge).toBeDefined();
    expect(bridge?.getSnapshot()).toEqual({ "core-stats-ref": { hp: 85, gold: 40 } });

    // dispatchAction returns { ok: false, reason } when underlying dispatch fails
    const failedDispatch = bridge?.dispatchAction("invalid_op", {});
    expect(failedDispatch).toEqual({ ok: false, reason: "BAD_ACTION" });

    // dispatchAction returns { ok: true } when underlying dispatch succeeds
    fixture.dispatchAction.mockReturnValueOnce({
      ok: true,
      draftNamespaces: {},
      logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 0 },
      emittedEvents: [],
      emittedFacts: [],
      stageCues: [],
      stagedDraft: null,
    });
    expect(bridge?.dispatchAction("valid_op", {})).toEqual({ ok: true });

    // When a staged draft exists, snapshot reads draftNamespaces instead of committed envelope
    vi.spyOn(fixture.kernel.getStagedDraftManager(), "getDraft").mockReturnValue({
      baseTurnUid: "turn_a1",
      baseSwipeUid: "swipe_a1_0",
      actionSeq: 1,
      updatedAtMs: 200,
      activeRealmId: null,
      logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 10 },
      draftNamespaces: { "core-stats-ref": { hp: 100, gold: 10 } },
      pendingFacts: [],
    });
    expect(bridge?.getSnapshot()).toEqual({ "core-stats-ref": { hp: 100, gold: 10 } });

    fixture.wiring.refreshShellAndStage();
    const lastUpdateArg = shellUpdateSpy.mock.calls.at(-1)?.[0] as
      | { readonly stateSnapshot?: Readonly<Record<string, unknown>> | null }
      | undefined;
    expect(lastUpdateArg?.stateSnapshot).toEqual({ "core-stats-ref": { hp: 100, gold: 10 } });

    fixture.dispose();
  });
});

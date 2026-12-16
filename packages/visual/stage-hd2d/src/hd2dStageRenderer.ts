import type { WorldAdapterRegistry } from "@mvu/pixel-core";
import { createWorldAdapterRegistry, isRecord } from "@mvu/pixel-core";
import type {
  CustomViewBridge,
  CustomViewMountTarget,
  CustomViewRenderer,
  StageCue,
  StageDomainProjectionAdapter,
  StageRenderer,
  StageRendererFrame,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import { CUSTOM_VIEW_SOCKET_VERSION, STAGE_RENDERER_SOCKET_VERSION } from "@mvu/protocol";
import { createStageCanvasKernel } from "./canvasKernel.js";
import type { CharacterStageData } from "./characterParser.js";
import { createCharacterParser } from "./characterParser.js";
import { createCharacterRenderer } from "./characterRenderer.js";
import { createCheckRenderer } from "./checkRenderer.js";
import { createCombatParser } from "./combatParser.js";
import type { CombatNormalizedData } from "./combatRenderer.js";
import { createCombatRendererModule } from "./combatRenderer.js";
import { createCombatVfxExt } from "./combatVfxExt.js";
import { createLootRenderer } from "./lootRenderer.js";
import { createNoncombatActorHelper } from "./noncombatActorHelper.js";
import type { CheckStageData, LootStageData, VignetteStageData } from "./noncombatParser.js";
import { createNoncombatParser } from "./noncombatParser.js";
import type {
  Hd2dTheaterKind,
  Hd2dTheaterScene,
  SpriteBankAdapter,
  StageCanvasKernel,
  StageKernelPrefs,
} from "./types.js";
import { createVignetteRenderer } from "./vignetteRenderer.js";

export const HD2D_STAGE_RENDERER_ID = "hd2d-pixel-theater" as const;
export const HD2D_STAGE_VIEW_ID = "view-hd2d-stage" as const;
export const HD2D_STAGE_PLUGIN_ID = "stage-hd2d" as const;

export interface DetectedTheaterBlock {
  readonly kind: Hd2dTheaterKind;
  readonly tagName: string;
  readonly rawBody: string;
}

const THEATER_TAG_RE = /<(fight|character|check|loot|lvup|vignette)\b[^>]*>([\s\S]*?)<\/\1>/gi;

/**
 * Extracts `<fight>`, `<character>`, `<check>`, `<loot>`, `<lvup>`, `<vignette>`
 * blocks from narrative text or stage summaries in appearance order.
 */
export function detectHd2dTheaterTags(text: string): readonly DetectedTheaterBlock[] {
  if (!text) return [];
  const out: DetectedTheaterBlock[] = [];
  THEATER_TAG_RE.lastIndex = 0;
  let match: RegExpExecArray | null = THEATER_TAG_RE.exec(text);
  while (match !== null) {
    const tag = (match[1] ?? "").toLowerCase();
    const body = (match[2] ?? "").trim();
    const kind: Hd2dTheaterKind =
      tag === "lvup"
        ? "loot"
        : tag === "fight" ||
            tag === "character" ||
            tag === "check" ||
            tag === "loot" ||
            tag === "vignette"
          ? tag
          : "vignette";
    out.push({ kind, tagName: tag, rawBody: body });
    match = THEATER_TAG_RE.exec(text);
  }
  THEATER_TAG_RE.lastIndex = 0;
  return out;
}

export interface Hd2dTheaterSuite {
  readonly kernel: StageCanvasKernel;
  readonly worldAdapters: WorldAdapterRegistry;
  readonly vfxExt: ReturnType<typeof createCombatVfxExt>;
  readonly combatParser: ReturnType<typeof createCombatParser>;
  readonly combatRenderer: ReturnType<typeof createCombatRendererModule>;
  readonly characterParser: ReturnType<typeof createCharacterParser>;
  readonly actorHelper: ReturnType<typeof createNoncombatActorHelper>;
  readonly characterRenderer: ReturnType<typeof createCharacterRenderer>;
  readonly noncombatParser: ReturnType<typeof createNoncombatParser>;
  readonly checkRenderer: ReturnType<typeof createCheckRenderer>;
  readonly lootRenderer: ReturnType<typeof createLootRenderer>;
  readonly vignetteRenderer: ReturnType<typeof createVignetteRenderer>;
  readonly projectionAdapter?: StageDomainProjectionAdapter;
  readonly setProjectionAdapter?: (adapter?: StageDomainProjectionAdapter) => void;
  readonly dispose: () => void;
}

export interface Hd2dStageOptions {
  readonly id?: string;
  readonly name?: string;
  readonly prefs?: Partial<StageKernelPrefs>;
  readonly worldAdapters?: WorldAdapterRegistry;
  readonly spriteBank?: SpriteBankAdapter | null;
  readonly doc?: Document | null;
  readonly maxQueueSize?: number;
  readonly projectionAdapter?: StageDomainProjectionAdapter;
}

export function createHd2dTheaterSuite(options: Hd2dStageOptions = {}): Hd2dTheaterSuite {
  const kernel = createStageCanvasKernel(options.prefs, options.doc);
  const worldAdapters = options.worldAdapters ?? createWorldAdapterRegistry();
  const spriteBank = options.spriteBank ?? null;

  const vfxExt = createCombatVfxExt(kernel);
  const combatParser = createCombatParser(kernel, worldAdapters);
  const combatRenderer = createCombatRendererModule({
    kernel,
    vfxExt,
    parser: combatParser,
    worldAdapters,
    spriteBank,
  });

  let activeProjectionAdapter = options.projectionAdapter;
  const characterParser = createCharacterParser(kernel, worldAdapters, activeProjectionAdapter);
  const actorHelper = createNoncombatActorHelper(kernel, worldAdapters, spriteBank);
  const characterRenderer = createCharacterRenderer(
    kernel,
    worldAdapters,
    spriteBank,
    activeProjectionAdapter,
  );
  const noncombatParser = createNoncombatParser(kernel, worldAdapters, activeProjectionAdapter);
  const checkRenderer = createCheckRenderer(
    kernel,
    worldAdapters,
    spriteBank,
    actorHelper,
    activeProjectionAdapter,
  );
  const lootRenderer = createLootRenderer(
    kernel,
    worldAdapters,
    spriteBank,
    actorHelper,
    activeProjectionAdapter,
  );
  const vignetteRenderer = createVignetteRenderer(
    kernel,
    worldAdapters,
    spriteBank,
    actorHelper,
    activeProjectionAdapter,
  );

  const setProjectionAdapter = (adapter?: StageDomainProjectionAdapter): void => {
    activeProjectionAdapter = adapter;
    characterParser.setProjectionAdapter?.(adapter);
    characterRenderer.setProjectionAdapter?.(adapter);
    noncombatParser.setProjectionAdapter?.(adapter);
    checkRenderer.setProjectionAdapter?.(adapter);
    lootRenderer.setProjectionAdapter?.(adapter);
    vignetteRenderer.setProjectionAdapter?.(adapter);
  };

  const dispose = (): void => {
    combatRenderer.dispose();
    kernel.destroy();
  };

  return {
    kernel,
    worldAdapters,
    vfxExt,
    combatParser,
    combatRenderer,
    characterParser,
    actorHelper,
    characterRenderer,
    noncombatParser,
    checkRenderer,
    lootRenderer,
    vignetteRenderer,
    get projectionAdapter() {
      return activeProjectionAdapter;
    },
    setProjectionAdapter,
    dispose,
  };
}

export type CompiledTheaterScene =
  | {
      readonly kind: "fight";
      readonly title: string;
      readonly durationMs: number;
      readonly data: CombatNormalizedData;
    }
  | {
      readonly kind: "character";
      readonly title: string;
      readonly durationMs: number;
      readonly data: CharacterStageData;
    }
  | {
      readonly kind: "check";
      readonly title: string;
      readonly durationMs: number;
      readonly data: CheckStageData;
    }
  | {
      readonly kind: "loot";
      readonly title: string;
      readonly durationMs: number;
      readonly data: LootStageData;
    }
  | {
      readonly kind: "vignette";
      readonly title: string;
      readonly durationMs: number;
      readonly data: VignetteStageData;
    };

function mapCueToKind(cue: StageCue): Hd2dTheaterKind {
  const t = cue.type.toLowerCase();
  if (
    t.includes("fight") ||
    t.includes("combat") ||
    t.includes("attack") ||
    t.includes("damage") ||
    t.includes("skill")
  ) {
    return "fight";
  }
  if (
    t.includes("character") ||
    t.includes("debut") ||
    t.includes("npc") ||
    t.includes("portrait")
  ) {
    return "character";
  }
  if (t.includes("check") || t.includes("roll") || t.includes("dice") || t.includes("d20")) {
    return "check";
  }
  if (
    t.includes("loot") ||
    t.includes("item") ||
    t.includes("reward") ||
    t.includes("level") ||
    t.includes("lvup") ||
    t.includes("economy")
  ) {
    return "loot";
  }
  return "vignette";
}

function compileScene(suite: Hd2dTheaterSuite, scene: Hd2dTheaterScene): CompiledTheaterScene {
  const rawText = scene.rawText ?? "";
  const payload = scene.payload ?? {};

  if (scene.kind === "fight") {
    const parsedFight = rawText ? suite.combatParser.parseRawFightBlock(rawText) : payload;
    const data = suite.combatRenderer.normalizeData("fight", parsedFight, {
      location: typeof payload.location === "string" ? payload.location : scene.title || undefined,
    });
    const durationMs = Math.max(1200, suite.combatRenderer.getDurationMs(data));
    return {
      kind: "fight",
      title: scene.title || data.context.biomeLabel || "COMBAT",
      durationMs,
      data,
    };
  }

  const statDataRec = isRecord(payload.statData) ? payload.statData : undefined;
  const prevStatRec = isRecord(payload.prevStat) ? payload.prevStat : undefined;

  if (scene.kind === "character") {
    const charSceneHints = {
      ...(statDataRec ? { statData: statDataRec } : {}),
      ...(prevStatRec ? { prevStat: prevStatRec } : {}),
      ...(suite.projectionAdapter ? { projectionAdapter: suite.projectionAdapter } : {}),
    };
    const data = suite.characterRenderer.normalizeData(
      "character",
      {
        rawText,
        name: typeof payload.name === "string" ? payload.name : scene.title || "HERO",
        ...payload,
      },
      Object.keys(charSceneHints).length > 0 ? charSceneHints : undefined,
    );
    return {
      kind: "character",
      title: scene.title || data.roster.character.badgeText || "CHARACTER",
      durationMs: Math.max(1200, suite.characterRenderer.getDurationMs(data)),
      data,
    };
  }

  const noncombatFloorCtx =
    statDataRec || prevStatRec
      ? {
          ...(statDataRec ? { statData: statDataRec } : {}),
          ...(prevStatRec ? { prevStat: prevStatRec } : {}),
        }
      : undefined;
  const noncombatSceneOpts = suite.projectionAdapter
    ? { projectionAdapter: suite.projectionAdapter }
    : undefined;

  if (scene.kind === "check") {
    const data = suite.checkRenderer.normalizeData(
      "check",
      {
        rawText,
        text: rawText,
        label: scene.title,
        ...payload,
      },
      noncombatSceneOpts,
      noncombatFloorCtx,
    );
    const firstEvt = data.timeline.events[0];
    return {
      kind: "check",
      title: scene.title || firstEvt?.topic || "CHECK",
      durationMs: Math.max(1200, suite.checkRenderer.getDurationMs(data)),
      data,
    };
  }

  if (scene.kind === "loot") {
    const data = suite.lootRenderer.normalizeData(
      "loot",
      {
        rawText,
        text: rawText,
        ...payload,
      },
      noncombatSceneOpts,
      noncombatFloorCtx,
    );
    return {
      kind: "loot",
      title: scene.title || data.delta.mode.toUpperCase() || "LOOT",
      durationMs: Math.max(1200, suite.lootRenderer.getDurationMs(data)),
      data,
    };
  }

  const data = suite.vignetteRenderer.normalizeData(
    "vignette",
    {
      rawText,
      text: rawText,
      headline: scene.title,
      ...payload,
    },
    noncombatSceneOpts,
    noncombatFloorCtx,
  );
  return {
    kind: "vignette",
    title: scene.title || data.delta.vignetteType.toUpperCase() || "SCENE",
    durationMs: Math.max(1200, suite.vignetteRenderer.getDurationMs(data)),
    data,
  };
}

export function renderCompiledSceneToCanvas(
  suite: Hd2dTheaterSuite,
  compiled: CompiledTheaterScene,
  canvas: HTMLCanvasElement,
  elapsedMs: number,
): boolean {
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  const w = Math.max(160, canvas.width || 320);
  const h = Math.max(90, canvas.height || 180);
  const vw = Math.max(160, Math.round(w / 2));
  const vh = Math.max(90, Math.round(h / 2));
  const vCanvas = suite.kernel.createOffscreen(vw, vh);
  if (!vCanvas) return false;

  const rect = { w, h, vw, vh };

  if (compiled.kind === "fight") {
    suite.combatRenderer.renderFrame(
      ctx,
      vCanvas,
      rect,
      elapsedMs,
      compiled.durationMs,
      compiled.data,
    );
  } else if (compiled.kind === "character") {
    suite.characterRenderer.renderFrame(
      ctx,
      vCanvas,
      rect,
      elapsedMs,
      compiled.durationMs,
      compiled.data,
    );
  } else if (compiled.kind === "check") {
    suite.checkRenderer.renderFrame(
      ctx,
      vCanvas,
      rect,
      elapsedMs,
      compiled.durationMs,
      compiled.data,
    );
  } else if (compiled.kind === "loot") {
    suite.lootRenderer.renderFrame(
      ctx,
      vCanvas,
      rect,
      elapsedMs,
      compiled.durationMs,
      compiled.data,
    );
  } else {
    suite.vignetteRenderer.renderFrame(
      ctx,
      vCanvas,
      rect,
      elapsedMs,
      compiled.durationMs,
      compiled.data,
    );
  }

  suite.kernel.releaseCanvas(vCanvas);
  return true;
}

export interface Hd2dStageRendererController extends StageRenderer {
  readonly suite: Hd2dTheaterSuite;
  readonly enqueueScene: (scene: Hd2dTheaterScene) => CompiledTheaterScene;
  readonly enqueueFromText: (text: string) => readonly CompiledTheaterScene[];
  readonly getQueue: () => readonly CompiledTheaterScene[];
  readonly getActiveScene: () => CompiledTheaterScene | null;
  readonly selectScene: (index: number) => CompiledTheaterScene | null;
  readonly nextScene: () => CompiledTheaterScene | null;
  readonly renderActiveToCanvas: (canvas: HTMLCanvasElement, elapsedMs: number) => boolean;
  readonly setProjectionAdapter: (adapter?: StageDomainProjectionAdapter) => void;
  readonly subscribe: (listener: () => void) => () => void;
}

/**
 * Implements the frozen V1 StageRenderer socket from @mvu/protocol,
 * routing StageRendererFrame & StageCue events into the HD-2D theater suite.
 */
export function createHd2dStageRenderer(
  options: Hd2dStageOptions = {},
): Hd2dStageRendererController {
  const suite = createHd2dTheaterSuite(options);
  const maxQueue = Math.max(1, options.maxQueueSize ?? 12);
  const queue: CompiledTheaterScene[] = [];
  let activeIndex = -1;
  const listeners = new Set<() => void>();

  const notify = (): void => {
    for (const fn of listeners) {
      fn();
    }
  };

  const pushCompiled = (compiled: CompiledTheaterScene): CompiledTheaterScene => {
    queue.push(compiled);
    while (queue.length > maxQueue) {
      queue.shift();
    }
    activeIndex = queue.length - 1;
    notify();
    return compiled;
  };

  const enqueueScene = (scene: Hd2dTheaterScene): CompiledTheaterScene =>
    pushCompiled(compileScene(suite, scene));

  const enqueueFromText = (text: string): readonly CompiledTheaterScene[] => {
    const blocks = detectHd2dTheaterTags(text);
    const created: CompiledTheaterScene[] = [];
    for (const block of blocks) {
      created.push(
        enqueueScene({
          kind: block.kind,
          title: block.tagName.toUpperCase(),
          rawText: block.rawBody,
        }),
      );
    }
    return created;
  };

  const ingestCues = (cues: readonly StageCue[], _world: WorldDomainSnapshot): void => {
    for (const cue of cues) {
      const kind = mapCueToKind(cue);
      const rawText =
        typeof cue.payload?.rawText === "string"
          ? cue.payload.rawText
          : typeof cue.payload?.text === "string"
            ? cue.payload.text
            : "";
      const title =
        typeof cue.payload?.title === "string"
          ? cue.payload.title
          : cue.actors.length > 0
            ? `${cue.type} · ${cue.actors.join(" / ")}`
            : cue.type;
      enqueueScene({
        kind,
        title,
        rawText,
        payload: {
          ...(cue.payload ?? {}),
          actors: cue.actors,
          deltas: cue.deltas,
          tone: cue.tone,
          tags: cue.tags ?? [],
        },
      });
    }
  };

  const onFrame = (frame: StageRendererFrame): void => {
    const tagged = enqueueFromText(frame.summary);
    if (frame.cues.length > 0) {
      ingestCues(frame.cues, frame.world);
    } else if (tagged.length === 0 && frame.summary.trim().length > 0) {
      enqueueScene({
        kind: "vignette",
        title: frame.world.worldId || "SCENE",
        rawText: frame.summary,
      });
    }
  };

  const reset = (): void => {
    queue.length = 0;
    activeIndex = -1;
    suite.combatRenderer.clearCache();
    suite.kernel.clearBackdropCache();
    notify();
  };

  const dispose = (): void => {
    queue.length = 0;
    activeIndex = -1;
    listeners.clear();
    suite.dispose();
  };

  return {
    id: options.id ?? HD2D_STAGE_RENDERER_ID,
    name: options.name ?? "HD-2D 像素剧场",
    socketVersion: STAGE_RENDERER_SOCKET_VERSION,
    capabilities: {
      supportsCues: true,
      supportsThemes: true,
      supportsAnimatedTransitions: true,
    },
    suite,
    onFrame,
    onCues: ingestCues,
    reset,
    dispose,
    enqueueScene,
    enqueueFromText,
    getQueue: () => [...queue],
    getActiveScene: () => (activeIndex >= 0 ? (queue[activeIndex] ?? null) : null),
    selectScene: (index: number) => {
      if (index < 0 || index >= queue.length) return null;
      activeIndex = index;
      notify();
      return queue[activeIndex] ?? null;
    },
    nextScene: () => {
      if (queue.length === 0) return null;
      activeIndex = (activeIndex + 1) % queue.length;
      notify();
      return queue[activeIndex] ?? null;
    },
    renderActiveToCanvas: (canvas: HTMLCanvasElement, elapsedMs: number) => {
      const active = activeIndex >= 0 ? (queue[activeIndex] ?? null) : null;
      if (!active) return false;
      return renderCompiledSceneToCanvas(suite, active, canvas, elapsedMs);
    },
    setProjectionAdapter: (adapter?: StageDomainProjectionAdapter) => {
      suite.setProjectionAdapter?.(adapter);
      notify();
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

export interface Hd2dStageCustomViewOptions extends Hd2dStageOptions {
  readonly viewId?: string;
  readonly pluginId?: string;
  readonly title?: string;
  readonly controller?: Hd2dStageRendererController;
}

/**
 * Implements the V2 CustomViewRenderer socket (slot: "stage") for mounting the
 * HD-2D Canvas theater safely inside Shadow DOM without innerHTML or rem units.
 */
export function createHd2dStageCustomView(
  options: Hd2dStageCustomViewOptions = {},
): CustomViewRenderer {
  let ownedController: Hd2dStageRendererController | null = null;
  let activeCleanup: (() => void) | null = null;

  const unmount = (): void => {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
    if (ownedController) {
      ownedController.dispose?.();
      ownedController = null;
    }
  };

  const mount = (container: CustomViewMountTarget, bridge: CustomViewBridge): (() => void) => {
    unmount();

    const hostEl = container as HTMLElement;
    const doc = hostEl.ownerDocument;
    const win = doc.defaultView;
    const controller =
      options.controller ??
      createHd2dStageRenderer({
        ...options,
        doc,
      });
    if (!options.controller) {
      ownedController = controller;
    }

    const root = doc.createElement("div");
    root.style.display = "flex";
    root.style.flexDirection = "column";
    root.style.gap = "8px";
    root.style.width = "100%";
    root.style.boxSizing = "border-box";
    root.style.padding = "8px";
    root.style.background = "var(--mvu-surface, #12101a)";
    root.style.border = "1px solid var(--mvu-border, #3c3454)";
    root.style.borderRadius = "8px";
    root.style.color = "var(--mvu-txt, #f4f1ea)";
    root.style.fontFamily = '"JetBrains Mono", "PingFang SC", monospace';
    root.style.fontSize = "12px";

    const header = doc.createElement("div");
    header.style.display = "flex";
    header.style.alignItems = "center";
    header.style.justifyContent = "space-between";
    header.style.gap = "8px";

    const titleEl = doc.createElement("span");
    titleEl.style.fontWeight = "700";
    titleEl.style.fontSize = "12px";
    titleEl.textContent = options.title ?? "HD-2D 像素剧场";

    const controls = doc.createElement("div");
    controls.style.display = "flex";
    controls.style.alignItems = "center";
    controls.style.gap = "6px";

    const makeBtn = (label: string): HTMLButtonElement => {
      const btn = doc.createElement("button");
      btn.type = "button";
      btn.textContent = label;
      btn.style.padding = "3px 8px";
      btn.style.fontSize = "11px";
      btn.style.borderRadius = "4px";
      btn.style.border = "1px solid var(--mvu-border, #4a4068)";
      btn.style.background = "var(--mvu-bg, #1c1829)";
      btn.style.color = "var(--mvu-txt, #f4f1ea)";
      btn.style.cursor = "pointer";
      return btn;
    };

    const playBtn = makeBtn("暂停");
    const replayBtn = makeBtn("重播");
    const nextBtn = makeBtn("下一幕");
    controls.appendChild(playBtn);
    controls.appendChild(replayBtn);
    controls.appendChild(nextBtn);

    header.appendChild(titleEl);
    header.appendChild(controls);

    const canvas = doc.createElement("canvas");
    canvas.width = 480;
    canvas.height = 240;
    canvas.style.width = "100%";
    canvas.style.height = "180px";
    canvas.style.display = "block";
    canvas.style.borderRadius = "6px";
    canvas.style.background = "#0b0912";
    canvas.style.imageRendering = "pixelated";

    root.appendChild(header);
    root.appendChild(canvas);
    hostEl.replaceChildren(root);

    let playing = controller.suite.kernel.prefs.theaterAutoPlay;
    let elapsedMs = 0;
    let lastTs = 0;
    let rafId = 0;

    const syncFromBridge = (): void => {
      const pluginState = bridge.getPluginState();
      if (isRecord(pluginState) && typeof pluginState.rawTheaterText === "string") {
        controller.enqueueFromText(pluginState.rawTheaterText);
      }
      const active = controller.getActiveScene();
      if (active) {
        titleEl.textContent = `${active.kind.toUpperCase()} · ${active.title}`;
      }
    };

    const paintNow = (): void => {
      const active = controller.getActiveScene();
      if (!active) return;
      titleEl.textContent = `${active.kind.toUpperCase()} · ${active.title}`;
      controller.renderActiveToCanvas(canvas, elapsedMs);
    };

    const tick = (ts: number): void => {
      if (!playing) return;
      if (lastTs === 0) lastTs = ts;
      const dt = Math.min(100, Math.max(0, ts - lastTs));
      lastTs = ts;
      elapsedMs += dt;
      const active = controller.getActiveScene();
      if (active) {
        if (elapsedMs > active.durationMs) {
          elapsedMs = active.durationMs;
          paintNow();
          playing = false;
          playBtn.textContent = "播放";
          return;
        }
        paintNow();
      }
      if (win && typeof win.requestAnimationFrame === "function") {
        rafId = win.requestAnimationFrame(tick);
      }
    };

    const startLoop = (): void => {
      if (playing && win && typeof win.requestAnimationFrame === "function") {
        lastTs = 0;
        rafId = win.requestAnimationFrame(tick);
      }
    };

    const onPlayToggle = (): void => {
      playing = !playing;
      playBtn.textContent = playing ? "暂停" : "播放";
      if (playing) {
        const active = controller.getActiveScene();
        if (active && elapsedMs >= active.durationMs) {
          elapsedMs = 0;
        }
        startLoop();
      } else if (rafId && win && typeof win.cancelAnimationFrame === "function") {
        win.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onReplay = (): void => {
      elapsedMs = 0;
      playing = true;
      playBtn.textContent = "暂停";
      paintNow();
      startLoop();
    };

    const onNext = (): void => {
      controller.nextScene();
      elapsedMs = 0;
      paintNow();
    };

    playBtn.addEventListener("click", onPlayToggle);
    replayBtn.addEventListener("click", onReplay);
    nextBtn.addEventListener("click", onNext);

    const unsubBridge = bridge.subscribe(() => {
      syncFromBridge();
      elapsedMs = 0;
      paintNow();
    });

    const unsubController = controller.subscribe(() => {
      elapsedMs = 0;
      paintNow();
    });

    syncFromBridge();
    paintNow();
    startLoop();

    const cleanup = (): void => {
      if (rafId && win && typeof win.cancelAnimationFrame === "function") {
        win.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      playBtn.removeEventListener("click", onPlayToggle);
      replayBtn.removeEventListener("click", onReplay);
      nextBtn.removeEventListener("click", onNext);
      unsubBridge();
      unsubController();
      controller.suite.kernel.releaseCanvas(canvas);
      hostEl.replaceChildren();
    };

    activeCleanup = cleanup;
    return cleanup;
  };

  return {
    id: options.viewId ?? HD2D_STAGE_VIEW_ID,
    pluginId: options.pluginId ?? HD2D_STAGE_PLUGIN_ID,
    slot: "stage",
    title: options.title ?? "HD-2D 像素剧场",
    socketVersion: CUSTOM_VIEW_SOCKET_VERSION,
    mount,
    unmount,
  };
}

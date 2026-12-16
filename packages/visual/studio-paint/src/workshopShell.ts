import {
  DEFAULT_PAINTER_CFG,
  VALID_FACES,
  VALID_HEAD_BASES,
  VALID_POSES,
  buildMockHybridResponse,
  buildMockLlmResponse,
  cloneData,
  createPartLib,
  createRenderer,
  createReservedSlotsStore,
  createWorldAdapterRegistry,
  decompileIsolatedTextToRig,
  exportVisibleRulesText,
  getGridDims,
  lintCqRig,
  normalizeRig,
  parseAndRepairLlmOutput,
  samplePose,
  translateRigToIsolatedText,
  validateRig,
  type CqLayer,
  type CqPixelRenderer,
  type CqRig,
  type Hd2dPalette,
  type NormalizedWorldPackV2,
  type PainterConfig,
  type PartLib,
  type WorldAdapterRegistry,
  type WorldPackAssetEntry,
  type WorldPackAssetType,
} from "@mvu/pixel-core";
import type {
  FreeDrawStudioController,
  StudioDialogApi,
  StudioSpriteBankAdapter,
  StudioSpriteToken,
  StudioWorldPackStoreAdapter,
  WorkshopShellController,
  WorkshopShellOptions,
  WorkshopStateSummary,
  WorkshopTabId,
} from "./types.js";
import {
  buildCharPanel,
  buildFreeDrawPanel,
  buildPartPanel,
  buildWorldPackPanel,
} from "./workshopAssetTabs.js";
import { createFallbackFreeDrawController } from "./workshopFallbackFreeDraw.js";
import { buildImg2RigPanel, buildStagePanel, buildSubApiPanel } from "./workshopStudioTabs.js";
import {
  clearElement,
  createDefaultWorkshopRig,
  createFallbackDialog,
  createInMemorySpriteBank,
  createInMemoryWorldPackStore,
  createSemanticRigLibDeps,
  extractFlatPalette,
  getDefaultPalette,
  makeButton,
  normalizeGridToStrings,
  renderRigToCanvas2D,
} from "./workshopTokenStore.js";
import {
  ALL_TABS,
  WORKSHOP_SHELL_VER,
  type WorkshopLayoutMountResult,
  type WorkshopShellDeps,
  type WorkshopShellDomRefs,
  type WorkshopShellState,
  type WorkshopStatusTone,
  type WorkshopTabContext,
} from "./workshopTypes.js";

export {
  WORKSHOP_SHELL_VER,
  createDefaultWorkshopRig,
  createInMemorySpriteBank,
  createInMemoryWorldPackStore,
  type WorkshopLayoutMountResult,
  type WorkshopShellDeps,
};

export function createWorkshopShell(
  options: WorkshopShellOptions = {},
  deps: WorkshopShellDeps = {},
): WorkshopShellController {
  const activePalette: Hd2dPalette = options.palette ?? getDefaultPalette();
  const initialRig = createDefaultWorkshopRig();

  const worldAdapters: WorldAdapterRegistry = options.worldAdapters ?? createWorldAdapterRegistry();
  const spriteBank: StudioSpriteBankAdapter = options.spriteBank ?? createInMemorySpriteBank();
  const worldPackStore: StudioWorldPackStoreAdapter =
    options.worldPackStore ?? createInMemoryWorldPackStore();
  const partLib: PartLib = createPartLib(options.partStorage);
  const renderer: CqPixelRenderer = createRenderer({ lutCacheSize: 32, frameCacheSize: 96 });
  const reservedSlots = createReservedSlotsStore({
    syntaxRuleSlot: exportVisibleRulesText(null, { includeAesthetics: false }),
    aestheticRuleSlot:
      "1. CQ二头身3/4朝右非对称张力；2. 色块聚类去锯齿；3. 按材质切换rimStyle；4. 4阶明暗零死黑。",
    isolatedRefSlot: "",
  });

  // In-memory only painter configuration — NEVER persisted to localStorage or extension_settings
  const painterConfig: PainterConfig = { ...DEFAULT_PAINTER_CFG };

  const state: WorkshopShellState = {
    disposed: false,
    activeTab: options.initialTab ?? "char",
    currentRig: initialRig,
    activeRigName: initialRig.name || "中性素体",
    activeLayerIndex: 0,
    lastSemantic1D: "",
    lastStatusMessage: "工坊已就绪",
    stageAnimPreset: "idle",
    stagePlaying: true,
    stageTheaterText: "",
    pendingImgRig: null,
    pendingSubRig: null,
    bpHeadBase: VALID_HEAD_BASES[1],
    bpFaceSlot: VALID_FACES[0],
    bpPoseState: VALID_POSES[0],
    bpToneKey: "GOLD",
    subCreationMode: "character_token",
    subSubMode: "full_rig",
    subPromptText: "",
    subExtraPrompt: "",
    subBusy: false,
    activeWorldPackId: worldPackStore.listPacks()[0]?.packId ?? null,
    rafId: 0,
    rafStartMs: 0,
  };

  let mountedContainer: HTMLElement | null = null;
  let layoutResult: WorkshopLayoutMountResult | null = null;
  let dialogApi: StudioDialogApi = createFallbackDialog((msg) => {
    state.lastStatusMessage = msg;
  });
  const domCleanups: Array<() => void> = [];
  const managedCanvases = new Set<HTMLCanvasElement>();
  const tabButtons = new Map<WorkshopTabId, HTMLButtonElement>();
  const tabPanels = new Map<WorkshopTabId, HTMLElement>();

  const dom: WorkshopShellDomRefs = {
    statusBarEl: null,
    charPreviewCanvas: null,
    stagePreviewCanvas: null,
    semanticTextarea: null,
    charInfoEl: null,
    spriteListHost: null,
    partListHost: null,
    worldPackHost: null,
    freeDrawLayerSel: null,
    imgPreviewCanvas: null,
    imgStatsEl: null,
    subPreviewCanvas: null,
    subStatsEl: null,
    subPromptPreviewEl: null,
  };

  const freeDrawFactory = deps.createFreeDraw ?? createFallbackFreeDrawController;
  const freeDraw: FreeDrawStudioController = freeDrawFactory({
    doc: options.doc,
    width: 16,
    height: 16,
    palette: extractFlatPalette(state.currentRig),
    initialGrid: normalizeGridToStrings(state.currentRig.layers[0]?.grid, 16, 16),
  });

  function setStatus(message: string, tone: WorkshopStatusTone = "info"): void {
    state.lastStatusMessage = message;
    if (dom.statusBarEl) {
      dom.statusBarEl.textContent = message;
      dom.statusBarEl.style.color =
        tone === "err"
          ? "#ff9b9b"
          : tone === "warn"
            ? "#ffd97d"
            : tone === "ok"
              ? "#98f0b8"
              : "#d6cee8";
    }
  }

  function exportSemantic1DInternal(): string {
    try {
      const tr = translateRigToIsolatedText(state.currentRig);
      state.lastSemantic1D = tr.isolatedText;
      return state.lastSemantic1D;
    } catch {
      return state.lastSemantic1D;
    }
  }

  function syncFreeDrawFromActiveLayer(): void {
    const layer = state.currentRig.layers[state.activeLayerIndex] ?? state.currentRig.layers[0];
    if (!layer) return;
    const gridRows = normalizeGridToStrings(layer.grid, 16, 16);
    freeDraw.setGrid(gridRows, extractFlatPalette(state.currentRig));
  }

  function commitFreeDrawToActiveLayer(): void {
    const layer = state.currentRig.layers[state.activeLayerIndex];
    if (!layer) return;
    const nextGrid = [...freeDraw.getGrid()];
    const nextLayers: CqLayer[] = state.currentRig.layers.map((l, idx) =>
      idx === state.activeLayerIndex ? { ...l, grid: nextGrid } : l,
    );
    state.currentRig = normalizeRig({ ...state.currentRig, layers: nextLayers });
    renderer.clearCache();
    refreshAllViews();
    setStatus(`已将画板像素写回图层「${layer.name || layer.id}」`, "ok");
  }

  function syncWorldPackToRegistry(pack: NormalizedWorldPackV2): void {
    worldAdapters.unregister(pack.packId);
    if (!pack.enabled) return;
    worldAdapters.register(pack.packId, {
      label: pack.label,
      items: Object.values(pack.items),
      weaponVariants: Object.values(pack.weaponVariants),
      vfx: Object.values(pack.vfx),
    });
    worldAdapters.enablePack(pack.packId);
  }

  function renderCharPreview(timeSec = 0): void {
    if (!dom.charPreviewCanvas || state.disposed) return;
    const posed =
      state.stageAnimPreset === "none"
        ? state.currentRig
        : samplePose(state.currentRig, timeSec, state.stageAnimPreset);
    renderRigToCanvas2D(renderer, posed, dom.charPreviewCanvas, {
      pixelScale: 4,
      outlineMode: state.currentRig.outlineMode,
      outlineRatio: state.currentRig.outlineRatio,
      timeSec,
    });
  }

  function renderStagePreview(elapsedMs: number): void {
    if (!dom.stagePreviewCanvas || state.disposed) return;
    const sp = options.stagePreview;
    if (state.stageTheaterText.trim().length > 0 && sp?.previewTheaterText) {
      if (sp.previewTheaterText(dom.stagePreviewCanvas, state.stageTheaterText, elapsedMs)) {
        return;
      }
    }
    if (sp?.previewRig?.(dom.stagePreviewCanvas, state.currentRig, elapsedMs)) {
      return;
    }
    const timeSec = elapsedMs / 1000;
    const posed =
      state.stageAnimPreset === "none"
        ? state.currentRig
        : samplePose(state.currentRig, timeSec, state.stageAnimPreset);
    renderRigToCanvas2D(renderer, posed, dom.stagePreviewCanvas, {
      pixelScale: 5,
      outlineMode: state.currentRig.outlineMode,
      outlineRatio: state.currentRig.outlineRatio,
      timeSec,
    });
  }

  function stopAnimLoop(): void {
    if (state.rafId !== 0) {
      if (typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(state.rafId);
      }
      state.rafId = 0;
    }
  }

  function startAnimLoopIfNeeded(): void {
    stopAnimLoop();
    if (state.disposed || !mountedContainer || !state.stagePlaying) return;
    if (state.activeTab !== "stage" && state.activeTab !== "char") return;
    if (typeof requestAnimationFrame !== "function") {
      renderCharPreview(0);
      renderStagePreview(0);
      return;
    }
    state.rafStartMs = Date.now();
    const tick = (): void => {
      if (state.disposed || !mountedContainer || !state.stagePlaying) {
        state.rafId = 0;
        return;
      }
      const elapsed = Date.now() - state.rafStartMs;
      if (state.activeTab === "char") {
        renderCharPreview(elapsed / 1000);
      } else if (state.activeTab === "stage") {
        renderStagePreview(elapsed);
      } else {
        state.rafId = 0;
        return;
      }
      state.rafId = requestAnimationFrame(tick);
    };
    state.rafId = requestAnimationFrame(tick);
  }

  function refreshSpriteListUI(): void {
    if (!dom.spriteListHost || !mountedContainer) return;
    const doc = options.doc ?? mountedContainer.ownerDocument;
    if (!doc) return;
    clearElement(dom.spriteListHost);
    const tokens = spriteBank.listTokens();
    if (tokens.length === 0) {
      const empty = doc.createElement("div");
      empty.textContent = "立绘库暂无记录，可点击上方按钮保存当前角色。";
      empty.style.cssText = "font-size:12px;color:#8c83a3;";
      dom.spriteListHost.appendChild(empty);
      return;
    }
    for (const tk of tokens) {
      const row = doc.createElement("div");
      row.style.cssText =
        "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;";
      const title = doc.createElement("span");
      title.textContent = `${tk.name} (${tk.rig.layers.length}层 · ${tk.rig.stageW}×${tk.rig.stageH})`;
      title.style.cssText = "font-size:12px;color:#f7f1e1;";
      const actions = doc.createElement("div");
      actions.style.cssText = "display:flex;gap:6px;";
      actions.appendChild(
        makeButton(
          doc,
          "载入",
          () => {
            controller.setCurrentRig(tk.rig, tk.name);
            setStatus(`已载入立绘「${tk.name}」`, "ok");
          },
          "primary",
          domCleanups,
        ),
      );
      actions.appendChild(
        makeButton(
          doc,
          "删除",
          () => {
            spriteBank.removeToken(tk.id);
            refreshSpriteListUI();
            setStatus(`已移除立绘「${tk.name}」`, "info");
          },
          "danger",
          domCleanups,
        ),
      );
      row.appendChild(title);
      row.appendChild(actions);
      dom.spriteListHost.appendChild(row);
    }
  }

  function refreshPartLibUI(): void {
    if (!dom.partListHost || !mountedContainer) return;
    const doc = options.doc ?? mountedContainer.ownerDocument;
    if (!doc) return;
    clearElement(dom.partListHost);
    const parts = partLib.listParts();
    if (parts.length === 0) {
      const empty = doc.createElement("div");
      empty.textContent = "部件库为空，可点击「拆入当前角色图层」收集可复用部件。";
      empty.style.cssText = "font-size:12px;color:#8c83a3;";
      dom.partListHost.appendChild(empty);
      return;
    }
    for (const p of parts) {
      const row = doc.createElement("div");
      row.style.cssText =
        "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;";
      const dims = getGridDims(p.grid);
      const label = doc.createElement("span");
      label.textContent = `[${partLib.SLOT_LABELS[p.slot]}] ${p.name} (${dims.gw}×${dims.gh})`;
      label.style.cssText = "font-size:12px;color:#f7f1e1;";
      const rmBtn = makeButton(
        doc,
        "删除",
        () => {
          partLib.removePart(p.id);
          refreshPartLibUI();
          setStatus(`已删除部件「${p.name}」`, "info");
        },
        "danger",
        domCleanups,
      );
      row.appendChild(label);
      row.appendChild(rmBtn);
      dom.partListHost.appendChild(row);
    }
  }

  function refreshWorldPackUI(): void {
    if (!dom.worldPackHost || !mountedContainer) return;
    const doc = options.doc ?? mountedContainer.ownerDocument;
    if (!doc) return;
    clearElement(dom.worldPackHost);

    const adaptersHeader = doc.createElement("div");
    adaptersHeader.textContent = `已启用世界观适配器 · 道具:${worldAdapters.getActiveItems().length} · 武器:${worldAdapters.getActiveWeaponVariants().length} · 特效:${worldAdapters.getActiveVfx().length}`;
    adaptersHeader.style.cssText = "font-size:12px;color:#e6b245;margin-bottom:6px;";
    dom.worldPackHost.appendChild(adaptersHeader);

    const adapterRow = doc.createElement("div");
    adapterRow.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;";
    const enabledSet = new Set(worldAdapters.getEnabledPackIds());
    for (const adapter of worldAdapters.list()) {
      const active = enabledSet.has(adapter.id);
      adapterRow.appendChild(
        makeButton(
          doc,
          `${active ? "✓ " : ""}${adapter.label}`,
          () => {
            worldAdapters.togglePack(adapter.id);
            refreshWorldPackUI();
          },
          active ? "primary" : "default",
          domCleanups,
        ),
      );
    }
    dom.worldPackHost.appendChild(adapterRow);

    const packs = worldPackStore.listPacks();
    if (!state.activeWorldPackId && packs[0]) {
      state.activeWorldPackId = packs[0].packId;
    }
    if (packs.length === 0) {
      const empty = doc.createElement("div");
      empty.textContent = "暂无自定义秘宝包，可点击「+ 新建秘宝包」。";
      empty.style.cssText = "font-size:12px;color:#8c83a3;";
      dom.worldPackHost.appendChild(empty);
      return;
    }

    for (const pack of packs) {
      const card = doc.createElement("div");
      card.style.cssText =
        "display:flex;flex-direction:column;gap:6px;padding:8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;margin-bottom:6px;";
      const top = doc.createElement("div");
      top.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;";
      const info = doc.createElement("span");
      const itemCnt = Object.keys(pack.items).length;
      const wepCnt = Object.keys(pack.weaponVariants).length;
      const vfxCnt = Object.keys(pack.vfx).length;
      info.textContent = `${pack.label} · 道具${itemCnt} / 武器${wepCnt} / 特效${vfxCnt}`;
      info.style.cssText = "font-size:12px;color:#f7f1e1;font-weight:600;";
      const btns = doc.createElement("div");
      btns.style.cssText = "display:flex;gap:6px;";
      btns.appendChild(
        makeButton(
          doc,
          pack.enabled ? "已启用" : "已停用",
          () => {
            const updated: NormalizedWorldPackV2 = {
              ...pack,
              enabled: !pack.enabled,
              updatedAt: Date.now(),
            };
            worldPackStore.savePack(updated);
            syncWorldPackToRegistry(updated);
            refreshWorldPackUI();
          },
          pack.enabled ? "primary" : "default",
          domCleanups,
        ),
      );
      btns.appendChild(
        makeButton(
          doc,
          "存入当前Rig为武器",
          () => {
            const entryId = `wep_${Date.now().toString(36)}`;
            const entry: WorldPackAssetEntry = {
              id: entryId,
              label: state.activeRigName,
              name: state.activeRigName,
              matchRegex: state.activeRigName,
              toneKey: state.bpToneKey,
              rig: cloneData(state.currentRig),
              parentWeaponKey: "blade_sword",
              motionPreset: "melee_sweep",
              autoRoute: true,
            };
            const updated: NormalizedWorldPackV2 = {
              ...pack,
              updatedAt: Date.now(),
              weaponVariants: {
                ...pack.weaponVariants,
                [entryId]: entry,
              },
            };
            worldPackStore.savePack(updated);
            syncWorldPackToRegistry(updated);
            refreshWorldPackUI();
            setStatus(`已将「${state.activeRigName}」存入秘宝包「${pack.label}」`, "ok");
          },
          "default",
          domCleanups,
        ),
      );
      btns.appendChild(
        makeButton(
          doc,
          "删除",
          () => {
            worldPackStore.removePack(pack.packId);
            worldAdapters.unregister(pack.packId);
            if (state.activeWorldPackId === pack.packId) state.activeWorldPackId = null;
            refreshWorldPackUI();
            setStatus(`已删除秘宝包「${pack.label}」`, "info");
          },
          "danger",
          domCleanups,
        ),
      );
      top.appendChild(info);
      top.appendChild(btns);
      card.appendChild(top);
      dom.worldPackHost.appendChild(card);
    }
  }

  function refreshFreeDrawLayerSelector(): void {
    if (!dom.freeDrawLayerSel || !mountedContainer) return;
    const doc = options.doc ?? mountedContainer.ownerDocument;
    if (!doc) return;
    clearElement(dom.freeDrawLayerSel);
    state.currentRig.layers.forEach((layer, idx) => {
      const opt = doc.createElement("option");
      opt.value = String(idx);
      const dims = getGridDims(layer.grid);
      opt.textContent = `${idx + 1}. ${layer.name || layer.id} (${dims.gw}×${dims.gh})`;
      if (idx === state.activeLayerIndex) opt.selected = true;
      dom.freeDrawLayerSel?.appendChild(opt);
    });
  }

  function refreshAllViews(): void {
    if (state.activeLayerIndex >= state.currentRig.layers.length) {
      state.activeLayerIndex = Math.max(0, state.currentRig.layers.length - 1);
    }
    const sem1D = exportSemantic1DInternal();
    if (dom.semanticTextarea) {
      dom.semanticTextarea.value = sem1D;
    }
    if (dom.charInfoEl) {
      dom.charInfoEl.textContent = `${state.activeRigName} · ${state.currentRig.stageW}×${state.currentRig.stageH} · ${state.currentRig.layers.length} 图层 · 描边:${state.currentRig.outlineMode}`;
    }
    renderCharPreview(0);
    renderStagePreview(0);
    refreshSpriteListUI();
    refreshPartLibUI();
    refreshWorldPackUI();
    refreshFreeDrawLayerSelector();
  }

  function syncTabVisibility(): void {
    for (const [id, btn] of tabButtons.entries()) {
      const isAct = id === state.activeTab;
      btn.style.background = isAct ? "#4e3e72" : "#221c33";
      btn.style.borderColor = isAct ? "#e6b245" : "#3f3659";
      btn.style.color = isAct ? "#fff4c4" : "#c7bedb";
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
    }
    for (const [id, panel] of tabPanels.entries()) {
      panel.style.display = id === state.activeTab ? "flex" : "none";
    }
    if (state.activeTab === "freedraw") {
      syncFreeDrawFromActiveLayer();
      freeDraw.render();
    } else if (state.activeTab === "part") {
      refreshPartLibUI();
    } else if (state.activeTab === "worldpack") {
      refreshWorldPackUI();
    }
    startAnimLoopIfNeeded();
  }

  function unmountDom(): void {
    stopAnimLoop();
    while (domCleanups.length > 0) {
      const fn = domCleanups.pop();
      if (fn) fn();
    }
    freeDraw.destroy();
    dialogApi.destroy();
    for (const c of managedCanvases) {
      c.width = 0;
      c.height = 0;
    }
    managedCanvases.clear();
    if (layoutResult) {
      if (layoutResult.destroy) layoutResult.destroy();
      if (layoutResult.root.parentNode) {
        layoutResult.root.parentNode.removeChild(layoutResult.root);
      }
      layoutResult = null;
    }
    tabButtons.clear();
    tabPanels.clear();
    dom.statusBarEl = null;
    dom.charPreviewCanvas = null;
    dom.stagePreviewCanvas = null;
    dom.semanticTextarea = null;
    dom.charInfoEl = null;
    dom.spriteListHost = null;
    dom.partListHost = null;
    dom.worldPackHost = null;
    dom.freeDrawLayerSel = null;
    dom.imgPreviewCanvas = null;
    dom.imgStatsEl = null;
    dom.subPreviewCanvas = null;
    dom.subStatsEl = null;
    dom.subPromptPreviewEl = null;
    mountedContainer = null;
  }

  for (const pack of worldPackStore.listPacks()) {
    syncWorldPackToRegistry(pack);
  }
  exportSemantic1DInternal();

  const tabContext: WorkshopTabContext = {
    options,
    activePalette,
    worldAdapters,
    spriteBank,
    worldPackStore,
    partLib,
    renderer,
    reservedSlots,
    painterConfig,
    freeDraw,
    state,
    dom,
    domCleanups,
    managedCanvases,
    getDialogApi: () => dialogApi,
    getController: () => controller,
    setStatus,
    syncFreeDrawFromActiveLayer,
    commitFreeDrawToActiveLayer,
    syncWorldPackToRegistry,
    renderStagePreview,
    stopAnimLoop,
    startAnimLoopIfNeeded,
    refreshPartLibUI,
    refreshWorldPackUI,
    refreshAllViews,
  };

  const controller: WorkshopShellController = {
    mount(container: HTMLElement): () => void {
      if (state.disposed) {
        throw new Error("WorkshopShellController has been disposed");
      }
      unmountDom();
      const doc = options.doc ?? container.ownerDocument;
      if (!doc) {
        throw new Error("WorkshopShell requires a valid DOM Document");
      }
      mountedContainer = container;

      if (deps.createLayout) {
        layoutResult = deps.createLayout(doc, {
          title: "MVU 像素工坊",
          onClose: options.onClose,
        });
      } else {
        const root = doc.createElement("div");
        root.style.cssText =
          "display:flex;flex-direction:column;gap:8px;padding:12px;background:#181425;color:#f7f1e1;font-family:sans-serif;border:1px solid #3c3354;border-radius:6px;";
        const header = doc.createElement("div");
        header.style.cssText =
          "display:flex;justify-content:space-between;align-items:center;gap:8px;";
        const titleEl = doc.createElement("div");
        titleEl.textContent = "MVU 像素工坊";
        titleEl.style.cssText = "font-size:14px;font-weight:700;color:#e6b245;";
        header.appendChild(titleEl);
        if (options.onClose) {
          header.appendChild(
            makeButton(doc, "关闭", () => options.onClose?.(), "default", domCleanups),
          );
        }
        const tabsHost = doc.createElement("div");
        tabsHost.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
        const bodyHost = doc.createElement("div");
        bodyHost.style.cssText = "display:flex;flex-direction:column;gap:10px;";
        const status = doc.createElement("div");
        status.style.cssText =
          "font-size:12px;color:#b8b0cc;padding-top:4px;border-top:1px solid #2c2540;";
        status.textContent = state.lastStatusMessage;
        root.appendChild(header);
        root.appendChild(tabsHost);
        root.appendChild(bodyHost);
        root.appendChild(status);
        layoutResult = { root, tabsHost, bodyHost, statusEl: status };
      }

      container.appendChild(layoutResult.root);
      dom.statusBarEl = layoutResult.statusEl ?? null;
      dialogApi = deps.createDialog
        ? deps.createDialog(doc, layoutResult.root)
        : createFallbackDialog(setStatus);

      const tabsHost = layoutResult.tabsHost ?? layoutResult.root;
      const bodyHost = layoutResult.bodyHost ?? layoutResult.root;

      for (const tab of ALL_TABS) {
        const btn = makeButton(
          doc,
          tab.label,
          () => controller.setActiveTab(tab.id),
          "default",
          domCleanups,
        );
        btn.setAttribute("data-workshop-tab", tab.id);
        tabButtons.set(tab.id, btn);
        tabsHost.appendChild(btn);
      }

      const panels: Record<WorkshopTabId, HTMLElement> = {
        char: buildCharPanel(doc, tabContext),
        part: buildPartPanel(doc, tabContext),
        worldpack: buildWorldPackPanel(doc, tabContext),
        freedraw: buildFreeDrawPanel(doc, tabContext),
        img2rig: buildImg2RigPanel(doc, tabContext),
        subapi: buildSubApiPanel(doc, tabContext),
        stage: buildStagePanel(doc, tabContext),
      };

      for (const tab of ALL_TABS) {
        const el = panels[tab.id];
        el.setAttribute("data-workshop-panel", tab.id);
        tabPanels.set(tab.id, el);
        bodyHost.appendChild(el);
      }

      refreshAllViews();
      syncTabVisibility();

      return () => {
        unmountDom();
      };
    },

    getStateSummary(): WorkshopStateSummary {
      return {
        activeTab: state.activeTab,
        activeRigName: state.activeRigName,
        activeLayerIndex: state.activeLayerIndex,
        layerCount: state.currentRig.layers.length,
        spriteTokenCount: spriteBank.listTokens().length,
        worldPackCount: worldPackStore.listPacks().length,
        semantic1DLength: state.lastSemantic1D.length,
      };
    },

    setActiveTab(tab: WorkshopTabId): void {
      state.activeTab = tab;
      syncTabVisibility();
    },

    getCurrentRig(): CqRig {
      return cloneData(state.currentRig);
    },

    setCurrentRig(rig: CqRig, name?: string): void {
      const normalized = normalizeRig(cloneData(rig));
      if (typeof name === "string" && name.trim().length > 0) {
        normalized.name = name.trim();
      }
      state.currentRig = normalized;
      state.activeRigName = state.currentRig.name || state.activeRigName;
      state.activeLayerIndex = 0;
      renderer.clearCache();
      refreshAllViews();
      if (state.activeTab === "freedraw") {
        syncFreeDrawFromActiveLayer();
      }
    },

    exportSemantic1D(): string {
      return exportSemantic1DInternal();
    },

    importSemantic1D(code: string): { readonly ok: boolean; readonly error?: string } {
      const trimmed = String(code || "").trim();
      if (!trimmed) {
        return { ok: false, error: "1D 语义文本为空" };
      }
      try {
        const rigDeps = createSemanticRigLibDeps(activePalette);
        const dec = decompileIsolatedTextToRig(trimmed, null, { rigLib: rigDeps });
        lintCqRig(dec.rig, { autoFix: true });
        const check = validateRig(dec.rig);
        if (!check.ok) {
          return { ok: false, error: check.errors.join("; ") || "Rig 校验失败" };
        }
        controller.setCurrentRig(dec.rig, dec.rig.name);
        return { ok: true };
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        return { ok: false, error: msg };
      }
    },

    saveCurrentToSpriteBank(name?: string): StudioSpriteToken {
      const resolvedName = (name ?? state.activeRigName).trim() || "未命名角色";
      const id = `sprite_${resolvedName}_${Date.now().toString(36)}`;
      const token: StudioSpriteToken = {
        id,
        name: resolvedName,
        rig: cloneData(state.currentRig),
        toneKey: state.bpToneKey,
        updatedAt: Date.now(),
      };
      spriteBank.saveToken(token);
      refreshSpriteListUI();
      return token;
    },

    runMockAiPaint(prompt: string): {
      readonly ok: boolean;
      readonly rig?: CqRig;
      readonly message: string;
    } {
      const cleanPrompt = String(prompt || "").trim() || "像素旅人";
      try {
        if (state.subCreationMode === "character_token" && state.subSubMode === "full_rig") {
          const mockRaw = buildMockHybridResponse(cleanPrompt, reservedSlots.get().isolatedRefSlot);
          const rigDeps = createSemanticRigLibDeps(activePalette);
          const dec = decompileIsolatedTextToRig(mockRaw, null, { rigLib: rigDeps });
          const lint = lintCqRig(dec.rig, { autoFix: true });
          state.pendingSubRig = dec.rig;
          return {
            ok: true,
            rig: cloneData(dec.rig),
            message: `离线 Mock 验算成功: ${dec.rig.name} (${dec.rig.layers.length}层 · ${lint.summary})`,
          };
        }
        const mockRaw = buildMockLlmResponse(cleanPrompt, state.subCreationMode, state.subSubMode);
        const parsed = parseAndRepairLlmOutput(mockRaw, {
          creationMode: state.subCreationMode,
          subMode: state.subSubMode,
          baseRig: state.subSubMode === "part_patch" ? state.currentRig : null,
        });
        state.pendingSubRig = parsed.rig;
        if ("assetType" in parsed && "entry" in parsed) {
          const assetType: WorldPackAssetType = parsed.assetType;
          return {
            ok: true,
            rig: cloneData(parsed.rig),
            message: `离线 Mock 秘宝资产验算成功 (${assetType}): ${parsed.entry.label}`,
          };
        }
        return {
          ok: true,
          rig: cloneData(parsed.rig),
          message: `离线 Mock 验算成功: ${parsed.rig.name} (${parsed.rig.layers.length}层)`,
        };
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        return { ok: false, message: `离线 Mock 验算失败: ${msg}` };
      }
    },

    getFreeDraw(): FreeDrawStudioController {
      return freeDraw;
    },

    dispose(): void {
      if (state.disposed) return;
      state.disposed = true;
      unmountDom();
      renderer.dispose();
      partLib.destroy();
    },
  };

  return controller;
}

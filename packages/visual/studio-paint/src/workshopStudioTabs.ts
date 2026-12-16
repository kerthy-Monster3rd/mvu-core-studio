import {
  buildHybridDecompilePrompt,
  buildPaintMessages,
  parseAndRepairLlmOutput,
  quantizeAndSplitRgba,
  type PainterCreationMode,
  type PainterSubMode,
  type SplitMode,
} from "@mvu/pixel-core";
import { createSampleTestRgba, makeButton, renderRigToCanvas2D } from "./workshopTokenStore.js";
import type { WorkshopTabContext } from "./workshopTypes.js";

export function buildImg2RigPanel(doc: Document, ctx: WorkshopTabContext): HTMLElement {
  const { state, dom, domCleanups, managedCanvases, renderer } = ctx;
  const panel = doc.createElement("div");
  panel.style.cssText = "display:flex;flex-direction:column;gap:8px;";

  const gridSizeOpt: "auto" | number = "auto";
  const maxColorsOpt: "auto" | number = "auto";
  let splitModeOpt: SplitMode = "semantic_cq";

  const controls = doc.createElement("div");
  controls.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";

  const fileInput = doc.createElement("input");
  fileInput.type = "file";
  fileInput.accept = "image/*";
  fileInput.style.cssText = "font-size:12px;color:#f7f1e1;";

  const runQuantize = (rgba: Uint8ClampedArray, w: number, h: number, label: string): void => {
    const res = quantizeAndSplitRgba(rgba, w, h, {
      gridSize: gridSizeOpt,
      maxColors: maxColorsOpt,
      splitMode: splitModeOpt,
      name: label,
    });
    state.pendingImgRig = res.rig;
    if (dom.imgPreviewCanvas) {
      renderRigToCanvas2D(renderer, res.rig, dom.imgPreviewCanvas, { pixelScale: 3 });
    }
    if (dom.imgStatsEl) {
      dom.imgStatsEl.textContent = `${res.stats.logicalW}×${res.stats.logicalH} · ${res.stats.colorCount}色 · ${res.stats.layerCount}图层 (${res.stats.splitMode})`;
    }
    ctx.setStatus(`已完成图像量化拆分 (${res.stats.layerCount} 层)`, "ok");
  };

  const onFileChange = (): void => {
    const file = fileInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (): void => {
      const img = doc.createElement("img");
      img.onload = (): void => {
        const off = doc.createElement("canvas");
        const w = Math.max(1, img.naturalWidth || img.width || 32);
        const h = Math.max(1, img.naturalHeight || img.height || 32);
        off.width = w;
        off.height = h;
        const offCtx = off.getContext("2d");
        if (offCtx) {
          offCtx.drawImage(img, 0, 0, w, h);
          const data = offCtx.getImageData(0, 0, w, h).data;
          runQuantize(data, w, h, file.name.replace(/\.[^.]+$/, "") || "参考图");
        }
        off.width = 0;
        off.height = 0;
      };
      img.src = String(reader.result ?? "");
    };
    reader.readAsDataURL(file);
  };
  fileInput.addEventListener("change", onFileChange);
  domCleanups.push(() => fileInput.removeEventListener("change", onFileChange));

  const splitSel = doc.createElement("select");
  splitSel.style.cssText =
    "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const splitOptions: readonly SplitMode[] = ["semantic_cq", "skeletal_3", "single"];
  for (const sm of splitOptions) {
    const opt = doc.createElement("option");
    opt.value = sm;
    opt.textContent = sm;
    splitSel.appendChild(opt);
  }
  const onSplitChange = (): void => {
    const found = splitOptions.find((x) => x === splitSel.value);
    if (found) splitModeOpt = found;
  };
  splitSel.addEventListener("change", onSplitChange);
  domCleanups.push(() => splitSel.removeEventListener("change", onSplitChange));

  controls.appendChild(fileInput);
  controls.appendChild(splitSel);
  controls.appendChild(
    makeButton(
      doc,
      "样例像素图测试",
      () => {
        const sample = createSampleTestRgba(24);
        runQuantize(sample.data, sample.width, sample.height, "样例参考图");
      },
      "default",
      domCleanups,
    ),
  );
  controls.appendChild(
    makeButton(
      doc,
      "应用到舞台",
      () => {
        if (!state.pendingImgRig) {
          ctx.setStatus("请先上传参考图或运行样例测试", "warn");
          return;
        }
        ctx.getController().setCurrentRig(state.pendingImgRig, state.pendingImgRig.name);
        ctx.setStatus(`已将「${state.pendingImgRig.name}」设为当前角色`, "ok");
      },
      "primary",
      domCleanups,
    ),
  );
  panel.appendChild(controls);

  const preview = doc.createElement("canvas");
  preview.style.cssText =
    "width:120px;height:120px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;";
  managedCanvases.add(preview);
  dom.imgPreviewCanvas = preview;
  panel.appendChild(preview);

  const stats = doc.createElement("div");
  stats.textContent = "等待上传参考图或运行样例像素图量化。";
  stats.style.cssText = "font-size:12px;color:#b8b0cc;";
  dom.imgStatsEl = stats;
  panel.appendChild(stats);

  return panel;
}

export function buildSubApiPanel(doc: Document, ctx: WorkshopTabContext): HTMLElement {
  const {
    options,
    state,
    dom,
    domCleanups,
    managedCanvases,
    renderer,
    reservedSlots,
    painterConfig,
  } = ctx;
  const panel = doc.createElement("div");
  panel.style.cssText = "display:flex;flex-direction:column;gap:8px;";

  const modeRow = doc.createElement("div");
  modeRow.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";

  const creationSel = doc.createElement("select");
  creationSel.style.cssText =
    "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const creationModes: readonly PainterCreationMode[] = ["character_token", "world_pack_asset"];
  for (const cm of creationModes) {
    const opt = doc.createElement("option");
    opt.value = cm;
    opt.textContent = cm === "character_token" ? "角色立绘" : "世界观秘宝资产";
    creationSel.appendChild(opt);
  }
  const onCreationChange = (): void => {
    const found = creationModes.find((x) => x === creationSel.value);
    if (found) state.subCreationMode = found;
  };
  creationSel.addEventListener("change", onCreationChange);
  domCleanups.push(() => creationSel.removeEventListener("change", onCreationChange));

  const subModeSel = doc.createElement("select");
  subModeSel.style.cssText =
    "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const subModes: readonly PainterSubMode[] = [
    "full_rig",
    "part_patch",
    "weaponVariants",
    "items",
    "vfx",
  ];
  for (const sm of subModes) {
    const opt = doc.createElement("option");
    opt.value = sm;
    opt.textContent = sm;
    subModeSel.appendChild(opt);
  }
  const onSubModeChange = (): void => {
    const found = subModes.find((x) => x === subModeSel.value);
    if (found) state.subSubMode = found;
  };
  subModeSel.addEventListener("change", onSubModeChange);
  domCleanups.push(() => subModeSel.removeEventListener("change", onSubModeChange));

  modeRow.appendChild(creationSel);
  modeRow.appendChild(subModeSel);
  panel.appendChild(modeRow);

  const promptInput = doc.createElement("textarea");
  promptInput.rows = 3;
  promptInput.placeholder = "描述要绘制的角色或道具外观（例如：银发披风女骑士）";
  promptInput.style.cssText =
    "width:100%;box-sizing:border-box;padding:6px;border-radius:4px;border:1px solid #493f63;background:#14111d;color:#f7f1e1;font-size:12px;";
  const onPromptInput = (): void => {
    state.subPromptText = promptInput.value;
  };
  promptInput.addEventListener("input", onPromptInput);
  domCleanups.push(() => promptInput.removeEventListener("input", onPromptInput));
  panel.appendChild(promptInput);

  const btnRow = doc.createElement("div");
  btnRow.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";

  btnRow.appendChild(
    makeButton(
      doc,
      "离线 Mock 验算",
      () => {
        const res = ctx.getController().runMockAiPaint(state.subPromptText || "旅人素体");
        if (res.ok && res.rig) {
          state.pendingSubRig = res.rig;
          if (dom.subPreviewCanvas) {
            renderRigToCanvas2D(renderer, res.rig, dom.subPreviewCanvas, { pixelScale: 3 });
          }
          if (dom.subStatsEl) dom.subStatsEl.textContent = res.message;
          ctx.setStatus(res.message, "ok");
        } else {
          if (dom.subStatsEl) dom.subStatsEl.textContent = res.message;
          ctx.setStatus(res.message, "err");
        }
      },
      "primary",
      domCleanups,
    ),
  );

  btnRow.appendChild(
    makeButton(
      doc,
      "调用 AI 画师",
      async () => {
        if (state.subBusy) return;
        if (!options.painterFetcher) {
          ctx.setStatus(
            "未注入 painterFetcher，请使用「离线 Mock 验算」或在宿主层配置副通道",
            "warn",
          );
          return;
        }
        state.subBusy = true;
        ctx.setStatus("正在请求 AI 画师生成像素结构...", "info");
        try {
          const messages = buildPaintMessages({
            creationMode: state.subCreationMode,
            subMode: state.subSubMode,
            prompt: state.subPromptText || "像素角色",
            extraPrompt: state.subExtraPrompt,
            baseRig: state.subSubMode === "part_patch" ? state.currentRig : null,
            reservedSlots: reservedSlots.get(),
          });
          const rawText = await options.painterFetcher.callLlm(painterConfig, messages);
          const parsed = parseAndRepairLlmOutput(rawText, {
            creationMode: state.subCreationMode,
            subMode: state.subSubMode,
            baseRig: state.subSubMode === "part_patch" ? state.currentRig : null,
          });
          state.pendingSubRig = parsed.rig;
          if (dom.subPreviewCanvas) {
            renderRigToCanvas2D(renderer, parsed.rig, dom.subPreviewCanvas, { pixelScale: 3 });
          }
          const summary = `AI 生成完成: ${parsed.rig.name} (${parsed.rig.layers.length}层)`;
          if (dom.subStatsEl) dom.subStatsEl.textContent = summary;
          ctx.setStatus(summary, "ok");
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          if (dom.subStatsEl) dom.subStatsEl.textContent = `AI 调用失败: ${msg}`;
          ctx.setStatus(`AI 调用失败: ${msg}`, "err");
        } finally {
          state.subBusy = false;
        }
      },
      "default",
      domCleanups,
    ),
  );

  btnRow.appendChild(
    makeButton(
      doc,
      "预览 Prompt",
      () => {
        if (!dom.subPromptPreviewEl) return;
        const isOpen = dom.subPromptPreviewEl.style.display !== "none";
        if (isOpen) {
          dom.subPromptPreviewEl.style.display = "none";
          return;
        }
        const slots = reservedSlots.get();
        const msgs =
          state.subCreationMode === "character_token" && state.subSubMode === "full_rig"
            ? buildHybridDecompilePrompt(state.subPromptText || "创作像素角色", {
                aestheticRuleText: slots.aestheticRuleSlot,
                isolatedRefText: slots.isolatedRefSlot,
                extraPrompt: state.subExtraPrompt,
              })
            : buildPaintMessages({
                creationMode: state.subCreationMode,
                subMode: state.subSubMode,
                prompt: state.subPromptText || "像素资产",
                extraPrompt: state.subExtraPrompt,
                baseRig: state.subSubMode === "part_patch" ? state.currentRig : null,
                reservedSlots: slots,
              });
        dom.subPromptPreviewEl.textContent = msgs
          .map((m) => `[${m.role}]\n${m.content}`)
          .join("\n\n");
        dom.subPromptPreviewEl.style.display = "block";
      },
      "default",
      domCleanups,
    ),
  );

  btnRow.appendChild(
    makeButton(
      doc,
      "应用为当前角色",
      () => {
        if (!state.pendingSubRig) {
          ctx.setStatus("请先执行一次 Mock 或 AI 生成", "warn");
          return;
        }
        ctx.getController().setCurrentRig(state.pendingSubRig, state.pendingSubRig.name);
        ctx.setStatus(`已应用「${state.pendingSubRig.name}」为当前角色`, "ok");
      },
      "primary",
      domCleanups,
    ),
  );
  panel.appendChild(btnRow);

  const preview = doc.createElement("canvas");
  preview.style.cssText =
    "width:120px;height:120px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;";
  managedCanvases.add(preview);
  dom.subPreviewCanvas = preview;
  panel.appendChild(preview);

  const stats = doc.createElement("div");
  stats.textContent = "等待生成预览（配置仅保留在内存中，不落盘任何密钥）。";
  stats.style.cssText = "font-size:12px;color:#b8b0cc;";
  dom.subStatsEl = stats;
  panel.appendChild(stats);

  const promptBox = doc.createElement("pre");
  promptBox.style.cssText =
    "display:none;max-height:180px;overflow:auto;padding:8px;border:1px solid #3c3354;background:#120f1a;color:#c7bedb;font-size:11px;white-space:pre-wrap;margin:0;";
  dom.subPromptPreviewEl = promptBox;
  panel.appendChild(promptBox);

  return panel;
}

export function buildStagePanel(doc: Document, ctx: WorkshopTabContext): HTMLElement {
  const { state, dom, domCleanups, managedCanvases } = ctx;
  const panel = doc.createElement("div");
  panel.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:flex-start;";

  const stageCanvas = doc.createElement("canvas");
  stageCanvas.style.cssText =
    "width:220px;height:220px;image-rendering:pixelated;border:1px solid #e6b245;background:#14111d;border-radius:4px;";
  managedCanvases.add(stageCanvas);
  dom.stagePreviewCanvas = stageCanvas;
  panel.appendChild(stageCanvas);

  const bar = doc.createElement("div");
  bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";

  const animOptions: readonly ("idle" | "float" | "none")[] = ["idle", "float", "none"];
  const animSel = doc.createElement("select");
  animSel.style.cssText =
    "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  for (const a of animOptions) {
    const opt = doc.createElement("option");
    opt.value = a;
    opt.textContent = `姿态:${a}`;
    if (a === state.stageAnimPreset) opt.selected = true;
    animSel.appendChild(opt);
  }
  const onAnimChange = (): void => {
    const found = animOptions.find((x) => x === animSel.value);
    if (found) {
      state.stageAnimPreset = found;
      ctx.renderStagePreview(0);
    }
  };
  animSel.addEventListener("change", onAnimChange);
  domCleanups.push(() => animSel.removeEventListener("change", onAnimChange));

  bar.appendChild(animSel);
  bar.appendChild(
    makeButton(
      doc,
      "播放/暂停",
      () => {
        state.stagePlaying = !state.stagePlaying;
        if (state.stagePlaying) ctx.startAnimLoopIfNeeded();
        else ctx.stopAnimLoop();
        ctx.setStatus(state.stagePlaying ? "舞台动画播放中" : "舞台动画已暂停", "info");
      },
      "primary",
      domCleanups,
    ),
  );
  bar.appendChild(
    makeButton(
      doc,
      "重播",
      () => {
        state.rafStartMs = Date.now();
        state.stagePlaying = true;
        ctx.startAnimLoopIfNeeded();
      },
      "default",
      domCleanups,
    ),
  );
  panel.appendChild(bar);

  const theaterInput = doc.createElement("input");
  theaterInput.type = "text";
  theaterInput.placeholder = "可选：输入演出文本供宿主 stagePreview.previewTheaterText 预览";
  theaterInput.style.cssText =
    "width:100%;max-width:420px;box-sizing:border-box;padding:5px 8px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const onTheaterInput = (): void => {
    state.stageTheaterText = theaterInput.value;
    ctx.renderStagePreview(0);
  };
  theaterInput.addEventListener("input", onTheaterInput);
  domCleanups.push(() => theaterInput.removeEventListener("input", onTheaterInput));
  panel.appendChild(theaterInput);

  return panel;
}

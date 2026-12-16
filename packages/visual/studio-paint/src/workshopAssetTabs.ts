import {
  VALID_FACES,
  VALID_HEAD_BASES,
  VALID_POSES,
  buildHumanRig,
  compileBlueprint,
  decompileIsolatedTextToRig,
  normalizeRig,
  normalizeWorldPack,
  parseImportedPayload,
} from "@mvu/pixel-core";
import {
  createDefaultWorkshopRig,
  createSemanticRigLibDeps,
  makeButton,
} from "./workshopTokenStore.js";
import { OUTLINE_MODES, TONE_KEYS, type WorkshopTabContext } from "./workshopTypes.js";

export function buildCharPanel(doc: Document, ctx: WorkshopTabContext): HTMLElement {
  const { state, dom, domCleanups, managedCanvases, activePalette, renderer } = ctx;
  const panel = doc.createElement("div");
  panel.style.cssText = "display:flex;flex-direction:column;gap:10px;";

  const topRow = doc.createElement("div");
  topRow.style.cssText = "display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;";

  const canvas = doc.createElement("canvas");
  canvas.style.cssText =
    "width:128px;height:128px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;";
  managedCanvases.add(canvas);
  dom.charPreviewCanvas = canvas;

  const metaCol = doc.createElement("div");
  metaCol.style.cssText = "display:flex;flex-direction:column;gap:6px;flex:1;min-width:200px;";

  const infoEl = doc.createElement("div");
  infoEl.style.cssText = "font-size:12px;color:#e6b245;font-weight:600;";
  dom.charInfoEl = infoEl;
  metaCol.appendChild(infoEl);

  const bpRow = doc.createElement("div");
  bpRow.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";

  const makeSelect = <T extends string>(
    items: readonly T[],
    current: T,
    onChange: (val: T) => void,
  ): HTMLSelectElement => {
    const sel = doc.createElement("select");
    sel.style.cssText =
      "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    for (const item of items) {
      const opt = doc.createElement("option");
      opt.value = item;
      opt.textContent = item;
      if (item === current) opt.selected = true;
      sel.appendChild(opt);
    }
    const handler = (): void => {
      const found = items.find((x) => x === sel.value);
      if (found) onChange(found);
    };
    sel.addEventListener("change", handler);
    domCleanups.push(() => sel.removeEventListener("change", handler));
    return sel;
  };

  bpRow.appendChild(
    makeSelect(VALID_HEAD_BASES, state.bpHeadBase, (v) => {
      state.bpHeadBase = v;
    }),
  );
  bpRow.appendChild(
    makeSelect(VALID_FACES, state.bpFaceSlot, (v) => {
      state.bpFaceSlot = v;
    }),
  );
  bpRow.appendChild(
    makeSelect(VALID_POSES, state.bpPoseState, (v) => {
      state.bpPoseState = v;
    }),
  );
  bpRow.appendChild(
    makeSelect(TONE_KEYS, state.bpToneKey, (v) => {
      state.bpToneKey = v;
    }),
  );
  bpRow.appendChild(
    makeButton(
      doc,
      "编译角色素体",
      () => {
        try {
          const rigDeps = createSemanticRigLibDeps(activePalette);
          const compiled = compileBlueprint(
            {
              name: state.activeRigName,
              slots: {
                headBase: state.bpHeadBase,
                faceSlot: state.bpFaceSlot,
                poseState: state.bpPoseState,
                garbSlot: "neutral",
                hairSlot: "none",
                headSlot: "none",
                backSlot: "none",
                handSlot: "none",
                colorTheme: state.bpToneKey,
              },
            },
            null,
            {
              palette: activePalette,
              rigLib: {
                buildHumanRig: (spec, pal, tone, tk) => buildHumanRig(spec, pal, tone, tk),
              },
              semanticCodec: {
                decompileIsolatedTextToRig: (raw) =>
                  decompileIsolatedTextToRig({ ...raw }, null, { rigLib: rigDeps }),
              },
            },
          );
          ctx
            .getController()
            .setCurrentRig(compiled.rig, compiled.blueprint.name || state.activeRigName);
          ctx.setStatus(
            `已编译角色蓝图 (${state.bpHeadBase}/${state.bpFaceSlot}/${state.bpPoseState})`,
            "ok",
          );
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          ctx.setStatus(`蓝图编译失败: ${msg}`, "err");
        }
      },
      "primary",
      domCleanups,
    ),
  );
  metaCol.appendChild(bpRow);

  const actRow = doc.createElement("div");
  actRow.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  actRow.appendChild(
    makeSelect(OUTLINE_MODES, state.currentRig.outlineMode, (mode) => {
      state.currentRig = normalizeRig({ ...state.currentRig, outlineMode: mode });
      renderer.clearCache();
      ctx.refreshAllViews();
    }),
  );
  actRow.appendChild(
    makeButton(
      doc,
      "存入立绘库",
      () => {
        const tk = ctx.getController().saveCurrentToSpriteBank(state.activeRigName);
        ctx.setStatus(`已保存「${tk.name}」到立绘库`, "ok");
      },
      "primary",
      domCleanups,
    ),
  );
  actRow.appendChild(
    makeButton(
      doc,
      "重置素体",
      () => {
        ctx.getController().setCurrentRig(createDefaultWorkshopRig("中性素体"), "中性素体");
        ctx.setStatus("已重置为默认中性素体", "info");
      },
      "default",
      domCleanups,
    ),
  );
  metaCol.appendChild(actRow);

  topRow.appendChild(canvas);
  topRow.appendChild(metaCol);
  panel.appendChild(topRow);

  const codecLabel = doc.createElement("div");
  codecLabel.textContent = "1D 语义编解码编辑器（支持导出、手动编辑、导入卡片/Rig 文本）";
  codecLabel.style.cssText = "font-size:12px;color:#b8b0cc;";
  panel.appendChild(codecLabel);

  const ta = doc.createElement("textarea");
  ta.rows = 6;
  ta.style.cssText =
    "width:100%;box-sizing:border-box;padding:6px;border-radius:4px;border:1px solid #493f63;background:#14111d;color:#f7f1e1;font-family:monospace;font-size:12px;resize:vertical;";
  dom.semanticTextarea = ta;
  panel.appendChild(ta);

  const codecBtns = doc.createElement("div");
  codecBtns.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
  codecBtns.appendChild(
    makeButton(
      doc,
      "刷新导出 1D",
      () => {
        ta.value = ctx.getController().exportSemantic1D();
        ctx.setStatus(`已导出 1D 语义文本 (${ta.value.length} 字符)`, "ok");
      },
      "default",
      domCleanups,
    ),
  );
  codecBtns.appendChild(
    makeButton(
      doc,
      "应用导入 1D",
      () => {
        const res = ctx.getController().importSemantic1D(ta.value);
        if (res.ok) {
          ctx.setStatus("已成功反编译并应用 1D 语义数据", "ok");
        } else {
          ctx.setStatus(`导入失败: ${res.error ?? "格式错误"}`, "err");
        }
      },
      "primary",
      domCleanups,
    ),
  );
  codecBtns.appendChild(
    makeButton(
      doc,
      "解析角色卡/JSON",
      () => {
        try {
          const imported = parseImportedPayload(ta.value);
          if (imported.customRig) {
            ctx.getController().setCurrentRig(imported.customRig, imported.parsed.coreName);
            ctx.setStatus(`已导入角色「${imported.parsed.coreName}」`, "ok");
          } else {
            state.activeRigName = imported.parsed.coreName || state.activeRigName;
            ctx.refreshAllViews();
            ctx.setStatus(`已解析角色名「${state.activeRigName}」`, "ok");
          }
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          ctx.setStatus(`解析失败: ${msg}`, "err");
        }
      },
      "default",
      domCleanups,
    ),
  );
  panel.appendChild(codecBtns);

  const bankTitle = doc.createElement("div");
  bankTitle.textContent = "已封存立绘库";
  bankTitle.style.cssText = "font-size:12px;color:#e6b245;font-weight:600;margin-top:4px;";
  panel.appendChild(bankTitle);

  const bankHost = doc.createElement("div");
  bankHost.style.cssText = "display:flex;flex-direction:column;gap:6px;";
  dom.spriteListHost = bankHost;
  panel.appendChild(bankHost);

  return panel;
}

export function buildPartPanel(doc: Document, ctx: WorkshopTabContext): HTMLElement {
  const { state, dom, domCleanups, partLib } = ctx;
  const panel = doc.createElement("div");
  panel.style.cssText = "display:flex;flex-direction:column;gap:8px;";

  const bar = doc.createElement("div");
  bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
  bar.appendChild(
    makeButton(
      doc,
      "拆入当前角色图层",
      () => {
        const report = partLib.inspectSplittableRig(state.currentRig, state.activeRigName);
        if (!report.splittable) {
          ctx.setStatus(`无法拆分: ${report.reason}`, "warn");
          return;
        }
        const added = partLib.importRigLayersAsParts(state.currentRig, state.activeRigName);
        ctx.refreshPartLibUI();
        ctx.setStatus(`已拆入 ${added.length} 个部件到部件库`, "ok");
      },
      "primary",
      domCleanups,
    ),
  );
  bar.appendChild(
    makeButton(
      doc,
      "切换仅用自定义部件",
      () => {
        const next = !partLib.isBuiltinDisabled();
        partLib.setBuiltinDisabled(next);
        ctx.setStatus(next ? "已开启：仅使用自定义部件" : "已恢复：包含内置基础部件", "info");
      },
      "default",
      domCleanups,
    ),
  );
  bar.appendChild(
    makeButton(
      doc,
      "清空部件库",
      () => {
        partLib.resetToDefault();
        ctx.refreshPartLibUI();
        ctx.setStatus("已清空自定义部件库", "info");
      },
      "danger",
      domCleanups,
    ),
  );
  panel.appendChild(bar);

  const listHost = doc.createElement("div");
  listHost.style.cssText = "display:flex;flex-direction:column;gap:6px;";
  dom.partListHost = listHost;
  panel.appendChild(listHost);
  return panel;
}

export function buildWorldPackPanel(doc: Document, ctx: WorkshopTabContext): HTMLElement {
  const { state, dom, domCleanups, worldPackStore } = ctx;
  const panel = doc.createElement("div");
  panel.style.cssText = "display:flex;flex-direction:column;gap:8px;";

  const bar = doc.createElement("div");
  bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
  bar.appendChild(
    makeButton(
      doc,
      "+ 新建秘宝包",
      async () => {
        const name = await ctx.getDialogApi().prompt("新建世界观秘宝包", "自定义世界观秘宝包");
        const label = (name ?? "").trim() || `秘宝包_${Date.now().toString(36).slice(-4)}`;
        const pack = normalizeWorldPack({
          schema: "MVU_WORLD_PACK_V2",
          packId: `pack_${Date.now().toString(36)}`,
          label,
          description: "工坊创建的自定义秘宝包",
          enabled: true,
          updatedAt: Date.now(),
          items: {},
          weaponVariants: {},
          vfx: {},
        });
        worldPackStore.savePack(pack);
        ctx.syncWorldPackToRegistry(pack);
        state.activeWorldPackId = pack.packId;
        ctx.refreshWorldPackUI();
        ctx.setStatus(`已新建秘宝包「${pack.label}」`, "ok");
      },
      "primary",
      domCleanups,
    ),
  );
  panel.appendChild(bar);

  const host = doc.createElement("div");
  host.style.cssText = "display:flex;flex-direction:column;gap:6px;";
  dom.worldPackHost = host;
  panel.appendChild(host);
  return panel;
}

export function buildFreeDrawPanel(doc: Document, ctx: WorkshopTabContext): HTMLElement {
  const { state, dom, domCleanups, freeDraw } = ctx;
  const panel = doc.createElement("div");
  panel.style.cssText = "display:flex;flex-direction:column;gap:8px;";

  const bar = doc.createElement("div");
  bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";

  const layerSel = doc.createElement("select");
  layerSel.style.cssText =
    "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const onLayerChange = (): void => {
    const idx = Number(layerSel.value);
    if (Number.isInteger(idx) && idx >= 0 && idx < state.currentRig.layers.length) {
      state.activeLayerIndex = idx;
      ctx.syncFreeDrawFromActiveLayer();
    }
  };
  layerSel.addEventListener("change", onLayerChange);
  domCleanups.push(() => layerSel.removeEventListener("change", onLayerChange));
  dom.freeDrawLayerSel = layerSel;

  bar.appendChild(layerSel);
  bar.appendChild(
    makeButton(
      doc,
      "载入当前图层",
      () => ctx.syncFreeDrawFromActiveLayer(),
      "default",
      domCleanups,
    ),
  );
  bar.appendChild(
    makeButton(
      doc,
      "写回当前图层",
      () => ctx.commitFreeDrawToActiveLayer(),
      "primary",
      domCleanups,
    ),
  );
  bar.appendChild(
    makeButton(
      doc,
      "撤销",
      () => {
        freeDraw.undo();
      },
      "default",
      domCleanups,
    ),
  );
  bar.appendChild(
    makeButton(
      doc,
      "重做",
      () => {
        freeDraw.redo();
      },
      "default",
      domCleanups,
    ),
  );
  panel.appendChild(bar);

  const host = doc.createElement("div");
  host.style.cssText = "padding:8px;border:1px solid #3c3354;border-radius:4px;background:#161222;";
  panel.appendChild(host);
  freeDraw.mount(host);
  return panel;
}

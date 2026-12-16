import type { StudioDialogApi, WorkshopTabId } from "./types.js";

export const WORKSHOP_TEMPLATE_VER = "2.0.0";

export interface WorkshopTabMeta {
  readonly id: WorkshopTabId;
  readonly label: string;
  readonly icon: string;
  readonly description: string;
}

export const WORKSHOP_TABS: readonly WorkshopTabMeta[] = Object.freeze([
  Object.freeze({
    id: "char",
    label: "角色装配",
    icon: "✦",
    description: "角色骨骼立绘装配、部位替换与 1D 语义导入导出",
  }),
  Object.freeze({
    id: "part",
    label: "部件工坊",
    icon: "◈",
    description: "自定义骨骼部件管理与局部像素微调",
  }),
  Object.freeze({
    id: "worldpack",
    label: "世界包",
    icon: "❖",
    description: "世界观武器、道具与专属特效资产包管理",
  }),
  Object.freeze({
    id: "freedraw",
    label: "像素画板",
    icon: "✎",
    description: "逐格像素绘制、镜像对称、填充与撤销重做",
  }),
  Object.freeze({
    id: "img2rig",
    label: "图转骨骼",
    icon: "▣",
    description: "参考图量化、像素网格识别与自动分部位拆层",
  }),
  Object.freeze({
    id: "subapi",
    label: "AI 绘像",
    icon: "✧",
    description: "副 API 1D 绘像生成与中性素体离线验算",
  }),
  Object.freeze({
    id: "stage",
    label: "演出舞台",
    icon: "◆",
    description: "角色登场、战斗招式与世界包资产实时舞台预览",
  }),
]);

export const WORKSHOP_CSS_TEXT = `
:host,
.mvu-ws-root {
  --k0: #0a080a;
  --k1: #181418;
  --k2: #6b5434;
  --k3: #f3ebd8;
  --panel: #141114;
  --panel-2: #1d181a;
  --sub: #a99982;
  --red-hi: #ffe0dc;
  --red-mid: #c44545;
  --gold-hi: #fff3c8;
  --gold-mid: #d2a34c;
  --gold-dark: #6e4f1c;
  --cyan-hi: #d6f2f6;
  --cyan-mid: #449eb0;
  --green-hi: #d8fae2;
  --green-mid: #449e68;
  --violet-mid: #9668cc;
  --font-serif: "Noto Serif SC", "Songti SC", "STSong", "PMingLiU", Georgia, serif;
  --font-sans: "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace;
  --octo-frame: inset 0 0 0 1px #070507, inset 0 0 0 2px #7c6137, inset 0 0 0 4px #100d0f, 0 4px 0 #070507;
  --px-bevel: inset 2px 2px 0 rgba(255, 244, 210, 0.14), inset -2px -2px 0 rgba(0, 0, 0, 0.68);
  --px-shadow: 0 3px 0 #070507;
  position: relative;
  display: block;
  width: 100%;
  min-height: 100%;
  color: var(--k3);
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 1.45;
  overflow-x: clip;
  background:
    radial-gradient(ellipse 90% 38% at 50% 0%, rgba(210, 163, 76, 0.14), transparent 64%),
    repeating-linear-gradient(
      0deg,
      rgba(255, 244, 214, 0.012) 0px,
      rgba(255, 244, 214, 0.012) 2px,
      transparent 2px,
      transparent 4px
    ),
    #0b090b;
}

.mvu-ws-root.mvu-ws-embedded {
  background: transparent;
}

.mvu-ws-root,
.mvu-ws-root * {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
  border-radius: 0;
}

.mvu-ws-root *::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

.mvu-ws-root *::-webkit-scrollbar-track {
  background: #0b090b;
}

.mvu-ws-root *::-webkit-scrollbar-thumb {
  background: #4c3b24;
  border: 1px solid #0b090b;
}

.mvu-ws-root *::-webkit-scrollbar-thumb:hover {
  background: #7c6137;
}

.mvu-ws-shell {
  position: relative;
  width: 100%;
  max-width: 780px;
  margin: 0 auto;
  min-height: 100%;
  background: #100d10;
  min-width: 0;
  border-left: 2px solid #3c2f1f;
  border-right: 2px solid #3c2f1f;
  box-shadow:
    inset 1px 0 0 rgba(255, 242, 204, 0.06),
    inset -1px 0 0 rgba(0, 0, 0, 0.6),
    0 0 36px rgba(0, 0, 0, 0.82);
  display: flex;
  flex-direction: column;
}

.mvu-ws-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: linear-gradient(180deg, #1d1719 0%, #120e10 100%);
  border-bottom: 2px solid #7c6137;
  box-shadow: inset 0 -1px 0 #070507, 0 5px 16px rgba(0, 0, 0, 0.72);
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mvu-ws-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
}

.mvu-ws-brand {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.mvu-ws-diamond {
  width: 10px;
  height: 10px;
  flex-shrink: 0;
  background: var(--gold-mid);
  border: 2px solid #090608;
  box-shadow: inset 2px 2px 0 var(--gold-hi), inset -2px -2px 0 var(--gold-dark);
}

.mvu-ws-title {
  font-family: var(--font-serif);
  font-size: 14px;
  font-weight: 900;
  letter-spacing: 0.05em;
  color: var(--gold-hi);
  text-shadow: 2px 2px 0 #070507;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

.mvu-ws-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.mvu-ws-badge {
  font-size: 10px;
  font-weight: 800;
  padding: 2px 7px;
  font-family: var(--font-mono);
  border: 1px solid #9e7736;
  color: var(--gold-hi);
  background: #281e0d;
  flex-shrink: 0;
  box-shadow: inset 1px 1px 0 rgba(255, 255, 255, 0.14);
}

.mvu-ws-tabs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(76px, 1fr));
  gap: 4px;
  background: #090709;
  padding: 4px;
  border: 2px solid #4d3c25;
  box-shadow: inset 2px 2px 0 rgba(0, 0, 0, 0.8);
}

.mvu-ws-tab {
  min-height: 32px;
  min-width: 0;
  padding: 4px 5px;
  font-size: 11px;
  font-weight: 800;
  border: 2px solid #261e16;
  background: #171214;
  color: var(--sub);
  cursor: pointer;
  font-family: var(--font-serif);
  letter-spacing: 0.02em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-shadow:
    inset 1px 1px 0 rgba(255, 242, 204, 0.08),
    inset -1px -1px 0 rgba(0, 0, 0, 0.6);
  transition: transform 0.07s, background 0.12s, color 0.12s;
}

.mvu-ws-tab:hover:not(.active) {
  color: var(--gold-hi);
  background: #241c18;
  border-color: #7c6137;
}

.mvu-ws-tab.active {
  background: linear-gradient(180deg, #e5ba62 0%, #b5802a 100%);
  color: #160e06;
  border-color: #fff2c2;
  box-shadow: inset 2px 2px 0 #fff7dc, inset -2px -2px 0 #6b4812;
}

.mvu-ws-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: 12px;
  padding: 12px;
  flex: 1;
  min-width: 0;
}

.mvu-ws-workspace {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.mvu-ws-preview {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: linear-gradient(180deg, #1a1516 0%, #120e10 100%);
  border: 1px solid #6b5332;
  padding: 10px;
  box-shadow: var(--octo-frame);
  align-self: start;
  min-width: 0;
}

.mvu-ws-preview-title {
  font-family: var(--font-serif);
  font-size: 12px;
  font-weight: 900;
  color: var(--gold-hi);
  letter-spacing: 0.04em;
  text-shadow: 1px 1px 0 #070507;
}

.mvu-ws-preview-well {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  max-height: 196px;
  border: 2px solid var(--gold-mid);
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(ellipse 68% 22% at 50% 88%, rgba(0, 0, 0, 0.75), transparent 70%),
    radial-gradient(circle at 50% 42%, rgba(255, 216, 138, 0.18), rgba(14, 11, 13, 0.95) 75%),
    #110d10;
  box-shadow: inset 0 0 14px rgba(0, 0, 0, 0.8), 0 0 0 2px #070507;
  overflow: hidden;
}

.mvu-ws-preview-canvas {
  display: block;
  max-width: 100%;
  max-height: 100%;
  image-rendering: pixelated;
}

.mvu-ws-preview-meta {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--sub);
  line-height: 1.45;
  word-break: break-word;
}

.mvu-ws-status {
  padding: 7px 12px;
  background: #171213;
  border-top: 2px solid #4d3c25;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--sub);
  line-height: 1.4;
  min-height: 30px;
}

.mvu-ws-status.mvu-ws-status--ok {
  color: var(--green-hi);
  background: #122b1c;
}

.mvu-ws-status.mvu-ws-status--warn {
  color: var(--gold-hi);
  background: #281e0d;
}

.mvu-ws-status.mvu-ws-status--err {
  color: var(--red-hi);
  background: #301313;
}

.mvu-ws-panel {
  background: linear-gradient(180deg, #1a1516 0%, #120e10 100%);
  border: 1px solid #6b5332;
  padding: 12px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: var(--octo-frame);
}

.mvu-ws-btn {
  appearance: none;
  min-height: 30px;
  padding: 5px 9px;
  background: linear-gradient(180deg, #29211b 0%, #191412 100%);
  color: var(--k3);
  border: 2px solid #59462f;
  font-family: inherit;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  white-space: nowrap;
  box-shadow: var(--px-bevel), 0 2px 0 #070507;
  text-shadow: 1px 1px 0 #070507;
}

.mvu-ws-btn:hover:not(:disabled) {
  border-color: var(--gold-mid);
  color: var(--gold-hi);
}

.mvu-ws-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
  box-shadow: none;
}

.mvu-ws-btn.active {
  background: linear-gradient(180deg, #f3e6cb 0%, #cfc09f 100%);
  color: #140d06;
  border-color: #fff8e6;
  text-shadow: none;
}

.mvu-ws-btn.gold {
  background: linear-gradient(180deg, #e8bc63 0%, #b88229 100%);
  color: #160e05;
  border-color: #fff0bc;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.35);
}

.mvu-ws-btn.danger {
  border-color: #dc6666;
  color: var(--red-hi);
  background: linear-gradient(180deg, #682323 0%, #401313 100%);
}

.mvu-ws-input,
.mvu-ws-select,
.mvu-ws-textarea {
  width: 100%;
  min-width: 0;
  font-size: 13px;
  line-height: 1.4;
  padding: 6px 9px;
  min-height: 32px;
  background: #0c090b;
  color: var(--k3);
  border: 2px solid #4d3c25;
  font-family: inherit;
  outline: none;
  box-shadow: inset 2px 2px 0 rgba(0, 0, 0, 0.65);
}

.mvu-ws-input:focus,
.mvu-ws-select:focus,
.mvu-ws-textarea:focus {
  border-color: var(--gold-hi);
}

.mvu-ws-toast-stack {
  position: fixed;
  right: 12px;
  bottom: 14px;
  z-index: 2147483080;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 320px;
  pointer-events: none;
}

.mvu-ws-toast {
  padding: 8px 12px;
  font-size: 12px;
  font-weight: 700;
  border: 2px solid #59462f;
  background: #171213;
  color: var(--k3);
  box-shadow: var(--px-shadow);
  word-break: break-word;
  pointer-events: auto;
}

.mvu-ws-toast--ok {
  background: #122b1c;
  border-color: var(--green-mid);
  color: var(--green-hi);
}

.mvu-ws-toast--warn {
  background: #281e0d;
  border-color: var(--gold-mid);
  color: var(--gold-hi);
}

.mvu-ws-toast--err {
  background: #301313;
  border-color: var(--red-mid);
  color: var(--red-hi);
}

.mvu-ws-dialog-mask {
  position: fixed;
  inset: 0;
  background: rgba(5, 3, 5, 0.88);
  z-index: 2147483099;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 14px;
}

.mvu-ws-dialog-mask.open {
  display: flex;
}

.mvu-ws-dialog-box {
  width: 100%;
  max-width: 360px;
  background: #1b1617;
  border: 2px solid var(--gold-mid);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: var(--octo-frame);
}

.mvu-ws-dialog-title {
  font-family: var(--font-serif);
  font-size: 14px;
  font-weight: 900;
  color: var(--gold-hi);
  letter-spacing: 0.04em;
}

.mvu-ws-dialog-body {
  font-size: 12px;
  color: var(--k3);
  line-height: 1.6;
  white-space: pre-line;
  word-break: break-word;
  background: #0e0b0d;
  border: 2px solid #3a2f24;
  padding: 10px 12px;
  max-height: 240px;
  overflow-y: auto;
}

.mvu-ws-dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;
}

.mvu-fd-root {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.mvu-fd-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
}

.mvu-fd-board {
  border: 2px solid #59462f;
  min-height: 200px;
  max-height: 380px;
  width: 100%;
  overflow: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  background-color: #171315;
  background-image:
    linear-gradient(45deg, #211c1e 25%, transparent 25%),
    linear-gradient(-45deg, #211c1e 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #211c1e 75%),
    linear-gradient(-45deg, transparent 75%, #211c1e 75%);
  background-size: 16px 16px;
  background-position: 0 0, 0 8px, 8px -8px, -8px 0;
}

.mvu-fd-canvas {
  display: block;
  image-rendering: pixelated;
  cursor: crosshair;
  touch-action: none;
}

.mvu-fd-palette {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.mvu-fd-swatch {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 7px;
  background: #0e0b0d;
  border: 2px solid #3a2f24;
  color: var(--k3);
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 800;
  min-height: 28px;
}

.mvu-fd-swatch.active {
  border-color: var(--gold-hi);
  background: #282015;
}

.mvu-fd-swatch-dot {
  width: 12px;
  height: 12px;
  border: 1px solid rgba(255, 243, 201, 0.55);
  display: inline-block;
}

.mvu-fd-probe {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--sub);
}

@media (max-width: 640px) {
  .mvu-ws-body {
    grid-template-columns: minmax(0, 1fr);
    padding: 8px;
    gap: 8px;
  }

  .mvu-ws-preview-well {
    max-width: 160px;
    margin: 0 auto;
  }
}

@media (max-width: 480px) {
  .mvu-ws-shell {
    max-width: 100%;
    border-left: 0;
    border-right: 0;
    box-shadow: none;
  }

  .mvu-ws-title {
    font-size: 13px;
  }

  .mvu-ws-tab {
    min-height: 30px;
    font-size: 10px;
    padding: 3px 3px;
  }
}
`;

type DialogTone = "info" | "ok" | "warn" | "err";

interface ActiveDialogState {
  readonly mode: "alert" | "confirm" | "prompt";
  readonly resolve: (value: string | boolean | null | undefined) => void;
}

const MAX_VISIBLE_TOASTS = 5;
const TOAST_DURATION_MS = 2800;

export function createStudioDialog(doc: Document, container: HTMLElement): StudioDialogApi {
  let destroyed = false;
  const timers = new Set<ReturnType<typeof setTimeout>>();
  let activeDialog: ActiveDialogState | null = null;

  const toastStack = doc.createElement("div");
  toastStack.className = "mvu-ws-toast-stack";
  toastStack.setAttribute("aria-live", "polite");

  const mask = doc.createElement("div");
  mask.className = "mvu-ws-dialog-mask";
  mask.setAttribute("role", "dialog");
  mask.setAttribute("aria-modal", "true");

  const box = doc.createElement("div");
  box.className = "mvu-ws-dialog-box";

  const titleEl = doc.createElement("div");
  titleEl.className = "mvu-ws-dialog-title";

  const bodyEl = doc.createElement("div");
  bodyEl.className = "mvu-ws-dialog-body";

  const inputEl = doc.createElement("input");
  inputEl.className = "mvu-ws-input";
  inputEl.type = "text";
  inputEl.style.display = "none";

  const actionsEl = doc.createElement("div");
  actionsEl.className = "mvu-ws-dialog-actions";

  const cancelBtn = doc.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "mvu-ws-btn";
  cancelBtn.textContent = "取消";

  const okBtn = doc.createElement("button");
  okBtn.type = "button";
  okBtn.className = "mvu-ws-btn gold";
  okBtn.textContent = "确定";

  actionsEl.appendChild(cancelBtn);
  actionsEl.appendChild(okBtn);
  box.appendChild(titleEl);
  box.appendChild(bodyEl);
  box.appendChild(inputEl);
  box.appendChild(actionsEl);
  mask.appendChild(box);

  container.appendChild(toastStack);
  container.appendChild(mask);

  const settleActive = (accepted: boolean): void => {
    const current = activeDialog;
    if (!current) return;
    activeDialog = null;
    mask.classList.remove("open");
    if (current.mode === "alert") {
      current.resolve(undefined);
    } else if (current.mode === "confirm") {
      current.resolve(accepted);
    } else {
      current.resolve(accepted ? inputEl.value : null);
    }
  };

  const onOkClick = (): void => {
    settleActive(true);
  };

  const onCancelClick = (): void => {
    settleActive(false);
  };

  const onMaskClick = (ev: MouseEvent): void => {
    if (ev.target === mask) {
      settleActive(activeDialog?.mode === "alert");
    }
  };

  const onKeyDown = (ev: KeyboardEvent): void => {
    if (!activeDialog) return;
    if (ev.key === "Escape") {
      ev.stopPropagation();
      settleActive(activeDialog.mode === "alert");
    } else if (ev.key === "Enter" && activeDialog.mode === "prompt") {
      ev.stopPropagation();
      settleActive(true);
    }
  };

  okBtn.addEventListener("click", onOkClick);
  cancelBtn.addEventListener("click", onCancelClick);
  mask.addEventListener("click", onMaskClick);
  mask.addEventListener("keydown", onKeyDown);

  const openModal = (
    mode: "alert" | "confirm" | "prompt",
    title: string,
    message: string,
    defaultValue?: string,
  ): Promise<string | boolean | null | undefined> => {
    if (destroyed) {
      if (mode === "confirm") return Promise.resolve(false);
      if (mode === "prompt") return Promise.resolve(null);
      return Promise.resolve(undefined);
    }
    if (activeDialog) {
      settleActive(false);
    }
    return new Promise((resolve) => {
      activeDialog = { mode, resolve };
      titleEl.textContent = title;
      bodyEl.textContent = message;
      bodyEl.style.display = message.length > 0 ? "block" : "none";
      inputEl.style.display = mode === "prompt" ? "block" : "none";
      inputEl.value = defaultValue ?? "";
      cancelBtn.style.display = mode === "alert" ? "none" : "inline-flex";
      okBtn.textContent = mode === "alert" ? "知道了" : "确定";
      mask.classList.add("open");
      if (mode === "prompt") {
        const focusTimer = setTimeout(() => {
          timers.delete(focusTimer);
          if (!destroyed && activeDialog?.mode === "prompt") {
            inputEl.focus();
          }
        }, 20);
        timers.add(focusTimer);
      }
    });
  };

  const toast = (message: string, tone: DialogTone = "info"): void => {
    if (destroyed) return;
    while (toastStack.childElementCount >= MAX_VISIBLE_TOASTS && toastStack.firstElementChild) {
      toastStack.removeChild(toastStack.firstElementChild);
    }
    const item = doc.createElement("div");
    item.className = `mvu-ws-toast mvu-ws-toast--${tone}`;
    item.textContent = message;
    toastStack.appendChild(item);

    const timer = setTimeout(() => {
      timers.delete(timer);
      if (item.parentNode === toastStack) {
        toastStack.removeChild(item);
      }
    }, TOAST_DURATION_MS);
    timers.add(timer);
  };

  const alert = async (title: string, message: string): Promise<void> => {
    await openModal("alert", title, message);
  };

  const confirm = async (title: string, message: string): Promise<boolean> => {
    const result = await openModal("confirm", title, message);
    return result === true;
  };

  const prompt = async (title: string, defaultValue?: string): Promise<string | null> => {
    const result = await openModal("prompt", title, "", defaultValue);
    return typeof result === "string" ? result : null;
  };

  const destroy = (): void => {
    if (destroyed) return;
    destroyed = true;
    settleActive(false);
    for (const timer of timers) {
      clearTimeout(timer);
    }
    timers.clear();
    okBtn.removeEventListener("click", onOkClick);
    cancelBtn.removeEventListener("click", onCancelClick);
    mask.removeEventListener("click", onMaskClick);
    mask.removeEventListener("keydown", onKeyDown);
    if (toastStack.parentNode) {
      toastStack.parentNode.removeChild(toastStack);
    }
    if (mask.parentNode) {
      mask.parentNode.removeChild(mask);
    }
  };

  return {
    toast,
    alert,
    confirm,
    prompt,
    destroy,
  };
}

export interface WorkshopLayoutOptions {
  readonly title?: string;
  readonly badgeText?: string;
  readonly initialTab?: WorkshopTabId;
  readonly tabs?: readonly WorkshopTabMeta[];
  readonly showCloseButton?: boolean;
  readonly embedded?: boolean;
  readonly onTabSelect?: (tab: WorkshopTabId) => void;
  readonly onClose?: () => void;
}

export interface WorkshopLayoutRefs {
  readonly styleEl: HTMLStyleElement;
  readonly root: HTMLDivElement;
  readonly header: HTMLElement;
  readonly titleEl: HTMLDivElement;
  readonly closeBtn: HTMLButtonElement | null;
  readonly tabBar: HTMLElement;
  readonly tabButtons: ReadonlyMap<WorkshopTabId, HTMLButtonElement>;
  readonly workspaceSlot: HTMLDivElement;
  readonly previewPane: HTMLElement;
  readonly previewCanvas: HTMLCanvasElement;
  readonly previewMetaEl: HTMLDivElement;
  readonly statusBar: HTMLDivElement;
  readonly dialog: StudioDialogApi;
  readonly setActiveTab: (tab: WorkshopTabId) => void;
  readonly setStatus: (message: string, tone?: DialogTone) => void;
  readonly destroy: () => void;
}

export function createWorkshopLayout(
  doc: Document,
  opts: WorkshopLayoutOptions = {},
): WorkshopLayoutRefs {
  const tabs = opts.tabs ?? WORKSHOP_TABS;
  const initialTab: WorkshopTabId = opts.initialTab ?? tabs[0]?.id ?? "char";

  const styleEl = doc.createElement("style");
  styleEl.setAttribute("data-mvu-workshop-style", WORKSHOP_TEMPLATE_VER);
  styleEl.textContent = WORKSHOP_CSS_TEXT;

  const root = doc.createElement("div");
  root.className = opts.embedded ? "mvu-ws-root mvu-ws-embedded" : "mvu-ws-root";

  const shell = doc.createElement("div");
  shell.className = "mvu-ws-shell";

  const header = doc.createElement("header");
  header.className = "mvu-ws-header";

  const headerRow = doc.createElement("div");
  headerRow.className = "mvu-ws-header-row";

  const brandWrap = doc.createElement("div");
  brandWrap.className = "mvu-ws-brand";

  const diamond = doc.createElement("span");
  diamond.className = "mvu-ws-diamond";

  const titleEl = doc.createElement("div");
  titleEl.className = "mvu-ws-title";
  titleEl.textContent = opts.title ?? "MVU 像素工坊 · 通用 1D 创作台";

  brandWrap.appendChild(diamond);
  brandWrap.appendChild(titleEl);

  const actions = doc.createElement("div");
  actions.className = "mvu-ws-actions";

  const badge = doc.createElement("span");
  badge.className = "mvu-ws-badge";
  badge.textContent = opts.badgeText ?? "UNIVERSAL 1D";
  actions.appendChild(badge);

  let closeBtn: HTMLButtonElement | null = null;
  const cleanupListeners: (() => void)[] = [];

  if (opts.showCloseButton || opts.onClose) {
    closeBtn = doc.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "mvu-ws-btn danger";
    closeBtn.textContent = "✕ 关闭";
    closeBtn.setAttribute("aria-label", "关闭工坊");
    const onCloseClick = (): void => {
      opts.onClose?.();
    };
    closeBtn.addEventListener("click", onCloseClick);
    cleanupListeners.push(() => {
      closeBtn?.removeEventListener("click", onCloseClick);
    });
    actions.appendChild(closeBtn);
  }

  headerRow.appendChild(brandWrap);
  headerRow.appendChild(actions);

  const tabBar = doc.createElement("nav");
  tabBar.className = "mvu-ws-tabs";
  tabBar.setAttribute("role", "tablist");

  const tabButtons = new Map<WorkshopTabId, HTMLButtonElement>();

  const setActiveTab = (tab: WorkshopTabId): void => {
    for (const [id, btn] of tabButtons) {
      const isActive = id === tab;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    }
  };

  for (const tabMeta of tabs) {
    const btn = doc.createElement("button");
    btn.type = "button";
    btn.className = "mvu-ws-tab";
    btn.setAttribute("role", "tab");
    btn.setAttribute("data-tab-id", tabMeta.id);
    btn.title = tabMeta.description;
    btn.textContent = `${tabMeta.icon} ${tabMeta.label}`;
    const onTabClick = (): void => {
      setActiveTab(tabMeta.id);
      opts.onTabSelect?.(tabMeta.id);
    };
    btn.addEventListener("click", onTabClick);
    cleanupListeners.push(() => {
      btn.removeEventListener("click", onTabClick);
    });
    tabButtons.set(tabMeta.id, btn);
    tabBar.appendChild(btn);
  }

  setActiveTab(initialTab);

  header.appendChild(headerRow);
  header.appendChild(tabBar);

  const body = doc.createElement("main");
  body.className = "mvu-ws-body";

  const workspaceSlot = doc.createElement("div");
  workspaceSlot.className = "mvu-ws-workspace";

  const previewPane = doc.createElement("aside");
  previewPane.className = "mvu-ws-preview";

  const previewTitle = doc.createElement("div");
  previewTitle.className = "mvu-ws-preview-title";
  previewTitle.textContent = "◆ 实时预览";

  const previewWell = doc.createElement("div");
  previewWell.className = "mvu-ws-preview-well";

  const previewCanvas = doc.createElement("canvas");
  previewCanvas.className = "mvu-ws-preview-canvas";
  previewCanvas.width = 128;
  previewCanvas.height = 128;
  previewWell.appendChild(previewCanvas);

  const previewMetaEl = doc.createElement("div");
  previewMetaEl.className = "mvu-ws-preview-meta";
  previewMetaEl.textContent = "准备就绪";

  previewPane.appendChild(previewTitle);
  previewPane.appendChild(previewWell);
  previewPane.appendChild(previewMetaEl);

  body.appendChild(workspaceSlot);
  body.appendChild(previewPane);

  const statusBar = doc.createElement("div");
  statusBar.className = "mvu-ws-status";
  statusBar.textContent = "MVU 像素工坊就绪";

  shell.appendChild(header);
  shell.appendChild(body);
  shell.appendChild(statusBar);
  root.appendChild(shell);

  const dialog = createStudioDialog(doc, root);

  const setStatus = (message: string, tone: DialogTone = "info"): void => {
    statusBar.textContent = message;
    statusBar.className =
      tone === "info" ? "mvu-ws-status" : `mvu-ws-status mvu-ws-status--${tone}`;
  };

  let destroyed = false;
  const destroy = (): void => {
    if (destroyed) return;
    destroyed = true;
    for (const fn of cleanupListeners) {
      fn();
    }
    cleanupListeners.length = 0;
    dialog.destroy();
    previewCanvas.width = 0;
    previewCanvas.height = 0;
    if (root.parentNode) {
      root.parentNode.removeChild(root);
    }
    if (styleEl.parentNode) {
      styleEl.parentNode.removeChild(styleEl);
    }
  };

  return {
    styleEl,
    root,
    header,
    titleEl,
    closeBtn,
    tabBar,
    tabButtons,
    workspaceSlot,
    previewPane,
    previewCanvas,
    previewMetaEl,
    statusBar,
    dialog,
    setActiveTab,
    setStatus,
    destroy,
  };
}

import { CUSTOM_VIEW_SOCKET_VERSION } from "@mvu/protocol";
import type {
  CustomViewBridge,
  CustomViewMountTarget,
  CustomViewRenderer,
  CustomViewSlot
} from "@mvu/protocol";
import type { AtlasCameraState, AtlasViewSnapshot } from "./viewData.js";
import {
  ATLAS_BIOME_VISUALS,
  ATLAS_GRID_STEP_X,
  ATLAS_GRID_STEP_Y,
  buildMapNodeLabels,
  clampAtlasZoom,
  hitTestAtlasNode,
  parseAtlasViewData,
  projectAtlasPoint
} from "./viewData.js";

export const ATLAS_VIEW_ID = "view-atlas-canvas" as const;
export const ATLAS_PLUGIN_ID = "atlas" as const;

export interface AtlasCanvasViewOptions {
  readonly id?: string;
  readonly pluginId?: string;
  readonly slot?: CustomViewSlot;
  readonly title?: string;
}

interface AtlasThemeColors {
  readonly bg: string;
  readonly gold: string;
  readonly goldHi: string;
  readonly cyan: string;
  readonly crimson: string;
  readonly txt: string;
}

function readThemeColors(hostEl: HTMLElement): AtlasThemeColors {
  const win = hostEl.ownerDocument.defaultView;
  if (!win || typeof win.getComputedStyle !== "function") {
    return {
      bg: "#050d08",
      gold: "#ffcc00",
      goldHi: "#ffe97d",
      cyan: "#38f2ff",
      crimson: "#ff2e55",
      txt: "#f4fce8"
    };
  }
  const cs = win.getComputedStyle(hostEl);
  const pick = (key: string, fb: string): string =>
    (cs.getPropertyValue(key) || "").trim() || fb;
  return {
    bg: pick("--mvu-bg", "#050d08"),
    gold: pick("--mvu-gold", "#ffcc00"),
    goldHi: pick("--mvu-gold-hi", "#ffe97d"),
    cyan: pick("--mvu-cyan", "#38f2ff"),
    crimson: pick("--mvu-crimson", "#ff2e55"),
    txt: pick("--mvu-txt", "#f4fce8")
  };
}

/**
 * Releases GPU backing buffers for all canvases under a container.
 */
export function releaseCanvasMemory(root: HTMLElement | null): number {
  if (!root) return 0;
  let released = 0;
  const canvases = root.querySelectorAll("canvas");
  for (const cv of canvases) {
    cv.width = 0;
    cv.height = 0;
    released += 1;
  }
  return released;
}

function drawAtlasCanvas(
  canvas: HTMLCanvasElement,
  hostEl: HTMLElement,
  snapshot: AtlasViewSnapshot,
  camera: AtlasCameraState
): void {
  if (!canvas.isConnected) return;
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return;

  const rect = canvas.getBoundingClientRect();
  const w = Math.max(120, Math.round(rect.width || 300));
  const h = Math.max(120, Math.round(rect.height || 240));
  const win = hostEl.ownerDocument.defaultView;
  const dpr = Math.min(win?.devicePixelRatio || 1, 2);
  const targetW = Math.round(w * dpr);
  const targetH = Math.round(h * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  const tc = readThemeColors(hostEl);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = tc.bg;
  ctx.fillRect(0, 0, w, h);

  // Draw undirected edges
  ctx.save();
  ctx.globalAlpha = 0.45;
  ctx.strokeStyle = tc.gold;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (const edge of snapshot.edges) {
    const a = snapshot.nodes[edge.from];
    const b = snapshot.nodes[edge.to];
    if (!a || !b) continue;
    const [x1, y1] = projectAtlasPoint(a.x, a.y, camera, w, h);
    const [x2, y2] = projectAtlasPoint(b.x, b.y, camera, w, h);
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
  }
  ctx.stroke();
  ctx.restore();

  // Draw topology nodes
  const nodeList = Object.values(snapshot.nodes);
  const labels = buildMapNodeLabels(nodeList);
  ctx.textAlign = "center";

  for (const node of nodeList) {
    const [sx, sy] = projectAtlasPoint(node.x, node.y, camera, w, h);
    if (sx < -90 || sx > w + 90 || sy < -40 || sy > h + 40) continue;

    const isCur = node.name === snapshot.currentLocation;
    const isSel = node.name === camera.selectedLoc;
    const bm = ATLAS_BIOME_VISUALS[node.biome] ?? ATLAS_BIOME_VISUALS.landmark;
    if (!bm) continue;

    if (isSel) {
      ctx.strokeStyle = tc.cyan;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(sx, sy, 12.5, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = isCur
      ? tc.gold
      : node.danger === "danger"
        ? "#2c0b12"
        : bm.fill;
    ctx.strokeStyle = isCur
      ? tc.goldHi
      : node.danger === "danger"
        ? tc.crimson
        : bm.stroke;
    ctx.lineWidth = isCur ? 2.2 : 1.6;
    ctx.beginPath();
    ctx.arc(sx, sy, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.font = "800 9px monospace";
    ctx.fillStyle = isCur
      ? tc.bg
      : node.danger === "danger"
        ? "#ff859d"
        : bm.stroke;
    ctx.fillText(bm.sym, sx, sy + 3);

    ctx.font = "700 11px monospace";
    ctx.fillStyle = isCur ? tc.gold : isSel ? tc.cyan : tc.txt;
    ctx.fillText(labels.get(node.name) ?? node.name, sx, sy + 22);
  }
}

export function createAtlasCanvasViewRenderer(
  options: AtlasCanvasViewOptions = {}
): CustomViewRenderer {
  const id = options.id ?? ATLAS_VIEW_ID;
  const pluginId = options.pluginId ?? ATLAS_PLUGIN_ID;
  const slot: CustomViewSlot = options.slot ?? "drawer_tab";
  const title = options.title ?? "🗺️ 地图与角色志";

  let activeCleanup: (() => void) | null = null;

  return {
    id,
    pluginId,
    slot,
    title,
    socketVersion: CUSTOM_VIEW_SOCKET_VERSION,

    mount(container: CustomViewMountTarget, bridge: CustomViewBridge): () => void {
      if (!(container instanceof HTMLElement)) {
        throw new Error("AtlasCanvasView requires an HTMLElement mount container.");
      }

      if (activeCleanup) {
        activeCleanup();
        activeCleanup = null;
      }

      const doc = container.ownerDocument;
      const win = doc.defaultView;
      const camera: AtlasCameraState = {
        camX: 0,
        camY: 0,
        zoom: 1.0,
        selectedLoc: "",
        hasUserPanned: false
      };

      let mode: "map" | "roster" = "map";
      let rafId: number | null = null;
      let activeCanvas: HTMLCanvasElement | null = null;
      let resizeObserver: ResizeObserver | null = null;
      let armedDeleteLoc = "";
      let armedDeleteChar = "";
      const activeTimers = new Set<number>();
      let disposed = false;

      const scheduleTimer = (fn: () => void, ms: number): void => {
        if (!win) return;
        const tid = win.setTimeout(() => {
          activeTimers.delete(tid);
          if (!disposed) fn();
        }, ms);
        activeTimers.add(tid);
      };

      const cancelScheduledDraw = (): void => {
        if (rafId !== null && win && typeof win.cancelAnimationFrame === "function") {
          win.cancelAnimationFrame(rafId);
        }
        rafId = null;
      };

      const readSnapshot = (): AtlasViewSnapshot =>
        parseAtlasViewData(bridge.getPluginState());

      const centerOnCurrent = (snap: AtlasViewSnapshot): void => {
        const cur = snap.currentLocation ? snap.nodes[snap.currentLocation] : undefined;
        if (cur) {
          camera.camX = cur.x * ATLAS_GRID_STEP_X;
          camera.camY = cur.y * ATLAS_GRID_STEP_Y;
          camera.selectedLoc = cur.name;
        } else {
          camera.camX = 0;
          camera.camY = 0;
          camera.selectedLoc = "";
        }
        camera.zoom = 1.0;
        camera.hasUserPanned = false;
      };

      const root = doc.createElement("div");
      root.setAttribute("data-mvu-atlas-view", "true");
      root.style.cssText =
        "display:flex;flex-direction:column;gap:8px;width:100%;color:var(--mvu-txt,#f4fce8);font-family:monospace;font-size:12px;";

      const tabRail = doc.createElement("div");
      tabRail.style.cssText =
        "display:flex;gap:6px;border-bottom:1px solid rgba(255,204,0,0.25);padding-bottom:6px;";

      const mapTabBtn = doc.createElement("button");
      mapTabBtn.type = "button";
      mapTabBtn.setAttribute("data-atlas-tab", "map");

      const rosterTabBtn = doc.createElement("button");
      rosterTabBtn.type = "button";
      rosterTabBtn.setAttribute("data-atlas-tab", "roster");

      const body = doc.createElement("div");
      body.style.cssText = "display:flex;flex-direction:column;gap:8px;";

      tabRail.append(mapTabBtn, rosterTabBtn);
      root.append(tabRail, body);
      container.replaceChildren(root);

      const styleTabBtn = (btn: HTMLButtonElement, active: boolean): void => {
        btn.style.cssText = active
          ? "flex:1;min-height:32px;border:1px solid var(--mvu-gold,#ffcc00);background:var(--mvu-gold,#ffcc00);color:#050d08;padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;"
          : "flex:1;min-height:32px;border:1px solid rgba(255,204,0,0.28);background:transparent;color:var(--mvu-mid,#9ec4ac);padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;";
      };

      const requestDraw = (): void => {
        if (disposed || mode !== "map" || !activeCanvas) return;
        const canvas = activeCanvas;
        if (win && typeof win.requestAnimationFrame === "function") {
          if (rafId !== null) return;
          rafId = win.requestAnimationFrame(() => {
            rafId = null;
            if (!disposed && mode === "map" && activeCanvas === canvas) {
              drawAtlasCanvas(canvas, root, readSnapshot(), camera);
            }
          });
        } else {
          drawAtlasCanvas(canvas, root, readSnapshot(), camera);
        }
      };

      const mkBtn = (label: string, accent = "default"): HTMLButtonElement => {
        const b = doc.createElement("button");
        b.type = "button";
        b.textContent = label;
        const border =
          accent === "danger"
            ? "var(--mvu-crimson,#ff2e55)"
            : accent === "cyan"
              ? "var(--mvu-cyan,#38f2ff)"
              : "var(--mvu-border,rgba(0,255,102,0.5))";
        const color =
          accent === "danger"
            ? "#ff9eb0"
            : accent === "cyan"
              ? "var(--mvu-cyan,#38f2ff)"
              : "var(--mvu-accent,#00ff66)";
        b.style.cssText = `appearance:none;min-height:30px;display:inline-flex;align-items:center;justify-content:center;background:var(--mvu-card,#0c1d13);color:${color};border:1px solid ${border};padding:4px 9px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:700;touch-action:manipulation;`;
        return b;
      };

      const renderCurrentMode = (): void => {
        if (disposed) return;
        const snap = readSnapshot();
        mapTabBtn.textContent = `🗺️ 探索地图(${Object.keys(snap.nodes).length})`;
        rosterTabBtn.textContent = `♟ 角色志(${Object.keys(snap.roster).length})`;
        styleTabBtn(mapTabBtn, mode === "map");
        styleTabBtn(rosterTabBtn, mode === "roster");

        cancelScheduledDraw();
        if (resizeObserver) {
          resizeObserver.disconnect();
          resizeObserver = null;
        }
        releaseCanvasMemory(body);
        activeCanvas = null;
        body.replaceChildren();

        if (mode === "map") {
          if (
            !camera.hasUserPanned &&
            snap.currentLocation &&
            snap.nodes[snap.currentLocation]
          ) {
            centerOnCurrent(snap);
          }
          if (!camera.selectedLoc || !snap.nodes[camera.selectedLoc]) {
            camera.selectedLoc =
              snap.currentLocation || Object.keys(snap.nodes)[0] || "";
          }

          const ctrl = doc.createElement("div");
          ctrl.style.cssText =
            "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
          const zoomBadge = doc.createElement("span");
          zoomBadge.setAttribute("data-atlas-zoom", "true");
          zoomBadge.style.cssText =
            "color:var(--mvu-mid,#9ec4ac);font-size:11px;font-weight:700;min-width:38px;text-align:center;";
          const syncZoomBadge = (): void => {
            zoomBadge.textContent = `${Math.round(camera.zoom * 100)}%`;
          };
          syncZoomBadge();

          const zoomInBtn = mkBtn("＋ 放大");
          zoomInBtn.addEventListener("click", () => {
            camera.zoom = clampAtlasZoom(camera.zoom * 1.2);
            syncZoomBadge();
            requestDraw();
          });

          const zoomOutBtn = mkBtn("－ 缩小");
          zoomOutBtn.addEventListener("click", () => {
            camera.zoom = clampAtlasZoom(camera.zoom / 1.2);
            syncZoomBadge();
            requestDraw();
          });

          const centerBtn = mkBtn("⌖ 回到当前", "cyan");
          centerBtn.addEventListener("click", () => {
            centerOnCurrent(readSnapshot());
            syncZoomBadge();
            renderDetail();
            requestDraw();
          });

          ctrl.append(zoomInBtn, zoomBadge, zoomOutBtn, centerBtn);

          const canvas = doc.createElement("canvas");
          canvas.setAttribute("data-atlas-canvas", "true");
          canvas.style.cssText =
            "width:100%;height:240px;display:block;border:1px solid var(--mvu-border,rgba(0,255,102,0.28));cursor:grab;touch-action:none;user-select:none;";
          activeCanvas = canvas;

          const legend = doc.createElement("div");
          legend.style.cssText =
            "font-size:10.5px;color:var(--mvu-mid,#9ec4ac);line-height:1.4;";
          legend.textContent =
            "图例：● 金点=当前位置  ● 红框=曾交锋  ○ 蓝圈=已选中  ·  单指拖动 / 双指缩放";

          const detailCard = doc.createElement("div");
          detailCard.setAttribute("data-atlas-detail", "true");
          detailCard.style.cssText =
            "background:var(--mvu-card,#0c1d13);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:7px 9px;font-size:11.5px;line-height:1.45;display:flex;flex-direction:column;gap:6px;";
          const detailText = doc.createElement("div");
          detailText.style.cssText = "white-space:pre-wrap;";
          const detailActions = doc.createElement("div");
          detailActions.style.cssText =
            "display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;";
          const lockLocBtn = mkBtn("📌 锁定", "cyan");
          const delLocBtn = mkBtn("✕ 移除此地标", "danger");
          detailActions.append(lockLocBtn, delLocBtn);
          detailCard.append(detailText, detailActions);

          const renderDetail = (): void => {
            const curSnap = readSnapshot();
            const nd = camera.selectedLoc ? curSnap.nodes[camera.selectedLoc] : undefined;
            if (!nd) {
              armedDeleteLoc = "";
              detailText.textContent =
                "点选地图节点查看地标详情（单指拖动 / 双指缩放）";
              detailActions.style.display = "none";
              return;
            }
            if (armedDeleteLoc && armedDeleteLoc !== nd.name) {
              armedDeleteLoc = "";
            }
            const bm =
              ATLAS_BIOME_VISUALS[nd.biome] ?? ATLAS_BIOME_VISUALS.landmark;
            const tags = [
              nd.name === curSnap.currentLocation ? "当前所在" : "",
              bm?.label ?? "地标",
              nd.danger === "danger" ? "⚠曾发生交锋" : "",
              nd.locked ? "📌已锁定" : ""
            ]
              .filter(Boolean)
              .join(" · ");
            const desc = nd.summary
              ? `\n地点笔记：${nd.summary}`
              : "\n地点笔记：（暂无记录）";
            detailText.textContent = `◈ ${nd.name} [${tags}]\n记录时间：${nd.lastTime || nd.firstTime || "未知"}${desc}`;
            lockLocBtn.textContent = nd.locked ? "🔓 解锁地标" : "📌 锁定地标";
            delLocBtn.textContent =
              armedDeleteLoc === nd.name ? "⚠ 再点确认移除" : "✕ 移除此地标";
            delLocBtn.disabled = nd.locked;
            detailActions.style.display = "flex";
          };

          lockLocBtn.addEventListener("click", () => {
            if (!camera.selectedLoc) return;
            bridge.dispatchAction("toggle_location_lock", {
              location: camera.selectedLoc
            });
            renderDetail();
          });

          delLocBtn.addEventListener("click", () => {
            const target = camera.selectedLoc;
            if (!target) return;
            if (armedDeleteLoc !== target) {
              armedDeleteLoc = target;
              delLocBtn.textContent = "⚠ 再点确认移除";
              scheduleTimer(() => {
                if (armedDeleteLoc === target) {
                  armedDeleteLoc = "";
                  renderDetail();
                }
              }, 3000);
              return;
            }
            armedDeleteLoc = "";
            bridge.dispatchAction("remove_location", { location: target });
            renderCurrentMode();
          });

          // Pointer pan / pinch zoom / click hit-test
          const activePointers = new Map<number, { x: number; y: number }>();
          let dragging = false;
          let moved = false;
          let pinched = false;
          let activePtrId: number | null = null;
          let sx0 = 0;
          let sy0 = 0;
          let lx = 0;
          let ly = 0;
          let pinchStartDist = 0;
          let pinchStartZoom = 1.0;

          const getPinchDist = (): number => {
            const pts = [...activePointers.values()];
            if (pts.length < 2) return 0;
            const p0 = pts[0];
            const p1 = pts[1];
            if (!p0 || !p1) return 0;
            return Math.hypot(p0.x - p1.x, p0.y - p1.y);
          };

          canvas.addEventListener("pointerdown", e => {
            activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (typeof canvas.setPointerCapture === "function") {
              try {
                canvas.setPointerCapture(e.pointerId);
              } catch {
                // Ignore synthetic events in tests
              }
            }
            if (activePointers.size === 1) {
              dragging = true;
              moved = false;
              pinched = false;
              activePtrId = e.pointerId;
              sx0 = lx = e.clientX;
              sy0 = ly = e.clientY;
            } else if (activePointers.size === 2) {
              dragging = false;
              moved = true;
              pinched = true;
              activePtrId = null;
              pinchStartDist = Math.max(10, getPinchDist());
              pinchStartZoom = camera.zoom;
            }
          });

          canvas.addEventListener("pointermove", e => {
            if (!activePointers.has(e.pointerId)) return;
            activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (activePointers.size >= 2) {
              const dist = getPinchDist();
              if (pinchStartDist > 0 && dist > 0) {
                camera.zoom = clampAtlasZoom(
                  pinchStartZoom * (dist / pinchStartDist)
                );
                syncZoomBadge();
                requestDraw();
              }
              return;
            }
            if (!dragging || e.pointerId !== activePtrId) return;
            if (
              !moved &&
              (Math.abs(e.clientX - sx0) > 6 || Math.abs(e.clientY - sy0) > 6)
            ) {
              moved = true;
            }
            if (!moved) return;
            camera.hasUserPanned = true;
            camera.camX -= (e.clientX - lx) / camera.zoom;
            camera.camY -= (e.clientY - ly) / camera.zoom;
            lx = e.clientX;
            ly = e.clientY;
            requestDraw();
          });

          const endDrag = (e: PointerEvent): void => {
            activePointers.delete(e.pointerId);
            if (typeof canvas.releasePointerCapture === "function") {
              try {
                canvas.releasePointerCapture(e.pointerId);
              } catch {
                // Ignore synthetic events
              }
            }
            if (activePointers.size === 1) {
              const first = activePointers.entries().next().value;
              if (first) {
                dragging = true;
                moved = true;
                activePtrId = first[0];
                lx = first[1].x;
                ly = first[1].y;
              }
              return;
            }
            const wasClick =
              !pinched &&
              dragging &&
              !moved &&
              e.type === "pointerup" &&
              e.pointerId === activePtrId;
            dragging = false;
            activePtrId = null;
            if (activePointers.size === 0) pinched = false;

            if (wasClick) {
              const rect = canvas.getBoundingClientRect();
              const px = e.clientX - rect.left;
              const py = e.clientY - rect.top;
              const hit = hitTestAtlasNode(
                px,
                py,
                Object.values(readSnapshot().nodes),
                camera,
                rect.width || 300,
                rect.height || 240
              );
              if (hit) {
                camera.selectedLoc = hit.name;
                renderDetail();
                requestDraw();
              }
            }
          };

          canvas.addEventListener("pointerup", endDrag);
          canvas.addEventListener("pointercancel", endDrag);
          canvas.addEventListener(
            "wheel",
            e => {
              e.preventDefault();
              camera.zoom = clampAtlasZoom(
                camera.zoom * (e.deltaY < 0 ? 1.1 : 0.9)
              );
              syncZoomBadge();
              requestDraw();
            },
            { passive: false }
          );

          if (win && typeof win.ResizeObserver === "function") {
            resizeObserver = new win.ResizeObserver(() => {
              requestDraw();
            });
            resizeObserver.observe(canvas);
          }

          body.append(ctrl, canvas, legend, detailCard);
          renderDetail();
          requestDraw();
        } else {
          const chars = Object.values(snap.roster);
          if (chars.length === 0) {
            const empty = doc.createElement("div");
            empty.style.cssText =
              "color:var(--mvu-mid,#9ec4ac);padding:8px;font-size:11.5px;";
            empty.textContent =
              "暂无已收录角色（重要人物登场并建档后将显示在此）。";
            body.appendChild(empty);
          } else {
            for (const ch of chars) {
              const card = doc.createElement("div");
              card.setAttribute("data-atlas-char", ch.name);
              card.style.cssText = `background:var(--mvu-card,#0c1d13);border-left:3px solid ${ch.locked ? "var(--mvu-gold,#ffcc00)" : "var(--mvu-accent,#00ff66)"};padding:8px;display:flex;flex-direction:column;gap:5px;`;

              const head = doc.createElement("div");
              head.style.cssText =
                "display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;";
              const titleEl = doc.createElement("strong");
              titleEl.style.color = "var(--mvu-gold-hi,#ffe97d)";
              titleEl.textContent = `【${ch.name}】触发词: ${ch.keywords.join(", ")}${ch.locked ? " · 📌永久保留" : ""}`;

              const btnWrap = doc.createElement("div");
              btnWrap.style.cssText = "display:flex;gap:5px;";

              const lockBtn = mkBtn(
                ch.locked ? "🔓 取消保留" : "📌 永久保留",
                "cyan"
              );
              lockBtn.addEventListener("click", () => {
                bridge.dispatchAction("toggle_character_lock", {
                  name: ch.name
                });
                renderCurrentMode();
              });

              const delBtn = mkBtn("✕ 移除", "danger");
              delBtn.disabled = ch.locked;
              delBtn.addEventListener("click", () => {
                if (armedDeleteChar !== ch.name) {
                  armedDeleteChar = ch.name;
                  delBtn.textContent = "⚠ 确认移除?";
                  scheduleTimer(() => {
                    if (armedDeleteChar === ch.name) {
                      armedDeleteChar = "";
                      renderCurrentMode();
                    }
                  }, 3000);
                  return;
                }
                armedDeleteChar = "";
                bridge.dispatchAction("remove_character", { name: ch.name });
                renderCurrentMode();
              });

              btnWrap.append(lockBtn, delBtn);
              head.append(titleEl, btnWrap);

              const dossierEl = doc.createElement("div");
              dossierEl.style.cssText =
                "white-space:pre-wrap;font-size:11.5px;line-height:1.45;";
              dossierEl.textContent = ch.dossier || "（暂无微雕档案）";
              card.append(head, dossierEl);

              if (ch.chronicle.length > 0) {
                const chrEl = doc.createElement("div");
                chrEl.style.cssText =
                  "border-top:1px dashed rgba(255,204,0,0.28);padding-top:5px;color:var(--mvu-cyan,#38f2ff);font-size:11px;white-space:pre-wrap;";
                chrEl.textContent = `【近期经历】\n${ch.chronicle.map(ev => `- [${ev.time || "近期"}] ${ev.text}`).join("\n")}`;
                card.appendChild(chrEl);
              }
              body.appendChild(card);
            }
          }

          if (snap.pendingLoreKeys.length > 0) {
            const pendingCard = doc.createElement("div");
            pendingCard.setAttribute("data-atlas-pending-lore", "true");
            pendingCard.style.cssText =
              "background:var(--mvu-panel-alpha,#08150d);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:8px;color:var(--mvu-mid,#9ec4ac);font-size:11px;";
            pendingCard.textContent = `⏳ 暂存的角色经历（${snap.pendingLoreKeys.join("、")}）—— 待该角色正式建档后自动合并`;
            body.appendChild(pendingCard);
          }
        }
      };

      mapTabBtn.addEventListener("click", () => {
        if (mode !== "map") {
          mode = "map";
          renderCurrentMode();
        }
      });

      rosterTabBtn.addEventListener("click", () => {
        if (mode !== "roster") {
          mode = "roster";
          renderCurrentMode();
        }
      });

      const unsubBridge = bridge.subscribe(() => {
        if (!disposed) {
          renderCurrentMode();
        }
      });

      renderCurrentMode();

      const cleanup = (): void => {
        if (disposed) return;
        disposed = true;
        cancelScheduledDraw();
        if (win) {
          for (const tid of activeTimers) {
            win.clearTimeout(tid);
          }
        }
        activeTimers.clear();
        if (resizeObserver) {
          resizeObserver.disconnect();
          resizeObserver = null;
        }
        unsubBridge();
        releaseCanvasMemory(container);
        activeCanvas = null;
        container.replaceChildren();
        if (activeCleanup === cleanup) {
          activeCleanup = null;
        }
      };

      activeCleanup = cleanup;
      return cleanup;
    },

    unmount(): void {
      if (activeCleanup) {
        activeCleanup();
        activeCleanup = null;
      }
    }
  };
}

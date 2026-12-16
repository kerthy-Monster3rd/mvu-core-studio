import { describe, expect, it } from "vitest";
import { CUSTOM_VIEW_SOCKET_VERSION, STAGE_RENDERER_SOCKET_VERSION } from "@mvu/protocol";
import type { CustomViewBridge, StageRendererFrame } from "@mvu/protocol";
import type { CombatSpriteBankLike } from "./combat/types.js";
import {
  HD2D_STAGE_RENDERER_ID,
  HD2D_STAGE_VIEW_ID,
  createHd2dStageCustomView,
  createHd2dStageRenderer,
  createHd2dTheaterSuite,
  createStageCanvasKernel,
  detectHd2dTheaterTags,
  renderCompiledSceneToCanvas,
} from "./index.js";

interface MockDrawStats {
  fillRectCalls: number;
  strokeRectCalls: number;
  fillTextCalls: number;
  drawImageCalls: number;
  saveCalls: number;
  restoreCalls: number;
  createdCanvases: number;
}

function makeStub<T extends object>(props: Partial<T>): T {
  const target: T = Object.create(null);
  return Object.assign(target, props);
}

function createMockDomEnv(): {
  doc: Document;
  canvas: HTMLCanvasElement;
  hostEl: HTMLElement;
  stats: MockDrawStats;
} {
  const stats: MockDrawStats = {
    fillRectCalls: 0,
    strokeRectCalls: 0,
    fillTextCalls: 0,
    drawImageCalls: 0,
    saveCalls: 0,
    restoreCalls: 0,
    createdCanvases: 0,
  };

  const makeMockCanvas = (initialW = 480, initialH = 240): HTMLCanvasElement => {
    stats.createdCanvases += 1;
    const styleStub = makeStub<CSSStyleDeclaration>({});
    const canvasObj = makeStub<HTMLCanvasElement>({
      tagName: "CANVAS",
      width: initialW,
      height: initialH,
      style: styleStub,
    });

    const gradient = makeStub<CanvasGradient>({
      addColorStop: (): void => {},
    });

    const pattern = makeStub<CanvasPattern>({});

    const ctxObj = makeStub<CanvasRenderingContext2D>({
      canvas: canvasObj,
      fillStyle: "#000000",
      strokeStyle: "#000000",
      lineWidth: 1,
      lineJoin: "miter",
      font: "10px monospace",
      textAlign: "left",
      textBaseline: "alphabetic",
      globalAlpha: 1,
      globalCompositeOperation: "source-over",
      imageSmoothingEnabled: false,
      shadowColor: "transparent",
      shadowBlur: 0,
      save: (): void => {
        stats.saveCalls += 1;
      },
      restore: (): void => {
        stats.restoreCalls += 1;
      },
      scale: (): void => {},
      translate: (): void => {},
      rotate: (): void => {},
      setTransform: (): void => {},
      clearRect: (): void => {},
      fillRect: (): void => {
        stats.fillRectCalls += 1;
      },
      strokeRect: (): void => {
        stats.strokeRectCalls += 1;
      },
      beginPath: (): void => {},
      closePath: (): void => {},
      moveTo: (): void => {},
      lineTo: (): void => {},
      arc: (): void => {},
      ellipse: (): void => {},
      rect: (): void => {},
      clip: (): void => {},
      fill: (): void => {},
      stroke: (): void => {},
      fillText: (): void => {
        stats.fillTextCalls += 1;
      },
      strokeText: (): void => {},
      measureText: (txt: string): TextMetrics =>
        makeStub<TextMetrics>({ width: String(txt).length * 6 }),
      drawImage: (): void => {
        stats.drawImageCalls += 1;
      },
      createPattern: (): CanvasPattern => pattern,
      createLinearGradient: (): CanvasGradient => gradient,
      createRadialGradient: (): CanvasGradient => gradient,
      createImageData: (w: number | ImageData, h?: number): ImageData => {
        const iw = Math.max(1, Math.round(typeof w === "number" ? w : w.width));
        const ih = Math.max(1, Math.round(typeof w === "number" ? (h ?? w) : w.height));
        return makeStub<ImageData>({
          width: iw,
          height: ih,
          data: new Uint8ClampedArray(iw * ih * 4),
        });
      },
      putImageData: (): void => {},
    });

    const getContextFn = (): CanvasRenderingContext2D => ctxObj;
    Object.assign(canvasObj, { getContext: getContextFn });
    return canvasObj;
  };

  const makeMockElement = (tag: string, ownerDoc: Document): HTMLElement => {
    const childrenList: Node[] = [];
    const listeners = new Map<string, Set<() => void>>();
    const styleStub = makeStub<CSSStyleDeclaration>({});
    const childrenStub = makeStub<HTMLCollection>({});
    Object.defineProperty(childrenStub, "length", {
      get: (): number => childrenList.length,
    });
    const el = makeStub<HTMLElement>({
      tagName: tag.toUpperCase(),
      textContent: "",
      style: styleStub,
      ownerDocument: ownerDoc,
      children: childrenStub,
      appendChild: <T extends Node>(child: T): T => {
        childrenList.push(child);
        return child;
      },
      replaceChildren: (...nodes: (Node | string)[]): void => {
        childrenList.length = 0;
        for (const n of nodes) {
          if (typeof n !== "string") childrenList.push(n);
        }
      },
      addEventListener: (ev: string, fn: EventListenerOrEventListenerObject): void => {
        if (typeof fn !== "function") return;
        let set = listeners.get(ev);
        if (!set) {
          set = new Set<() => void>();
          listeners.set(ev, set);
        }
        set.add(() => fn(makeStub<Event>({ type: ev })));
      },
      removeEventListener: (ev: string): void => {
        listeners.delete(ev);
      },
      click: (): void => {
        const set = listeners.get("click");
        if (set) {
          for (const fn of set) fn();
        }
      },
    });
    return el;
  };

  const docObj = makeStub<Document>({
    defaultView: null,
  });
  Object.assign(docObj, {
    createElement: (tag: string): HTMLElement => {
      if (tag.toLowerCase() === "canvas") {
        return makeMockCanvas();
      }
      return makeMockElement(tag, docObj);
    },
  });

  const canvas = makeMockCanvas(480, 240);
  const hostEl = makeMockElement("div", docObj);
  return { doc: docObj, canvas, hostEl, stats };
}

describe("@mvu/stage-hd2d", () => {
  it("renders Canvas 2D HD-2D kernel primitives, caches baked diorama backgrounds, and releases VRAM", () => {
    const { doc, canvas, stats } = createMockDomEnv();
    const kernel = createStageCanvasKernel({ paletteId: "octopath_hd2d" }, doc);
    const ctx = canvas.getContext("2d");
    expect(ctx).not.toBeNull();
    if (!ctx) return;

    const pal = kernel.getPal();
    const tone = kernel.getTone(pal, "GOLD");

    kernel.fillBayer(ctx, 0, 0, 32, 32, 8, pal.K2);
    kernel.drawPxLine(ctx, 2, 2, 20, 14, pal.K3, 1);
    kernel.drawPixelText(ctx, "CRIT 99!", 40, 20, pal.K3, tone.hi, pal.K0, 1, "center");
    kernel.drawPortrait20(
      ctx,
      { shoulder: 1, head: 2, glint: 0, prop: 1 },
      10,
      10,
      false,
      pal,
      tone,
      {},
      "human",
    );
    kernel.drawPortrait20(
      ctx,
      { shoulder: 0, head: 1, glint: 2, prop: 0 },
      40,
      10,
      true,
      pal,
      tone,
      {},
      "slime",
    );
    kernel.drawBeveledCard(ctx, 4, 4, 60, 28, pal, tone, { active: true });
    kernel.drawSegmentedBar(ctx, 8, 22, 48, 6, 0.75, pal);
    kernel.drawPixelDie(ctx, 80, 24, 20, 19, pal, tone, { isCrit: true });
    kernel.drawWeather(ctx, 240, 120, "rain", 1.2, 42, pal);

    const bg1 = kernel.getBakedBg(240, 120, "forest", "night", false, 101, pal);
    const bg2 = kernel.getBakedBg(240, 120, "forest", "night", false, 101, pal);
    expect(bg1).not.toBeNull();
    expect(bg2).toBe(bg1);
    expect(stats.fillRectCalls).toBeGreaterThan(100);

    kernel.destroy();
    expect(bg1?.width).toBe(0);
    expect(bg1?.height).toBe(0);
  });

  it("detects <fight>, <character>, <check>, <loot>, <lvup>, and <vignette> tags in order", () => {
    const sample = [
      "前情提要",
      "<fight>回合 1｜林枫(HP 80/100) 使用【烈焰斩】[斩击/火/连击] 攻击 哥布林(HP 20/40) 命中 伤害 -20</fight>",
      "<character>姓名：林雪薇｜称号：苍蓝药师｜阵营：友方</character>",
      "<check>感知检定 1d20+3=18 vs DC15 成功</check>",
      "<loot>获得【精铸长剑】x1，金币 +50</loot>",
      "<lvup>林枫 升级至 Lv.4</lvup>",
      "<vignette>夜幕降临，众人抵达灰烬港。</vignette>",
    ].join("\n");

    const blocks = detectHd2dTheaterTags(sample);
    expect(blocks.map((b) => b.kind)).toEqual([
      "fight",
      "character",
      "check",
      "loot",
      "loot",
      "vignette",
    ]);
    expect(blocks[0]?.rawBody).toContain("烈焰斩");
    expect(blocks[4]?.tagName).toBe("lvup");
  });

  it("parses and renders a full 7-layer HD-2D combat theater frame", () => {
    const { doc, canvas, stats } = createMockDomEnv();
    const suite = createHd2dTheaterSuite({ doc });

    const fightText = [
      "第1回合｜先攻：主角方",
      "【行动】林枫 对 暗影狼 施放 炎刃连斩 [斩击/火/连击]｜投掷 1d20+5=19 命中｜伤害 28",
      "【状态】林枫 HP 85/100 护盾 10；暗影狼 HP 12/40",
    ].join("\n");

    const parsed = suite.combatParser.parseRawFightBlock(fightText);
    const normalized = suite.combatRenderer.normalizeData("fight", parsed, {
      location: "幽暗森林",
    });

    expect(normalized.roster.allies.length).toBeGreaterThan(0);
    expect(normalized.roster.foes.length).toBeGreaterThan(0);
    expect(normalized.timeline.events.length).toBeGreaterThan(0);

    const durMs = suite.combatRenderer.getDurationMs(normalized);
    expect(durMs).toBeGreaterThan(0);

    const ok = renderCompiledSceneToCanvas(
      suite,
      { kind: "fight", title: "COMBAT", durationMs: durMs, data: normalized },
      canvas,
      Math.round(durMs * 0.4),
    );
    expect(ok).toBe(true);
    expect(stats.fillRectCalls).toBeGreaterThan(50);
    expect(stats.drawImageCalls).toBeGreaterThan(0);

    suite.dispose();
  });

  it("parses and renders all 4 non-combat theaters (character, check, loot, vignette)", () => {
    const { doc, canvas, stats } = createMockDomEnv();
    const controller = createHd2dStageRenderer({ doc });

    const c1 = controller.enqueueScene({
      kind: "character",
      title: "林雪薇",
      rawText: "姓名：林雪薇｜职业：炼金术师｜好感：+10",
    });
    const c2 = controller.enqueueScene({
      kind: "check",
      title: "侦察检定",
      rawText: "侦察检定 1d20+4=19 vs DC14 成功",
    });
    const c3 = controller.enqueueScene({
      kind: "loot",
      title: "战利品",
      rawText: "获得【月银短匕】x1，经验 +120，金币 +80",
    });
    const c4 = controller.enqueueScene({
      kind: "vignette",
      title: "营地休整",
      rawText: "篝火噼啪作响，小队在遗迹边缘短暂休整。",
    });

    expect(controller.getQueue()).toHaveLength(4);
    for (const compiled of [c1, c2, c3, c4]) {
      expect(compiled.durationMs).toBeGreaterThanOrEqual(1200);
      const rendered = renderCompiledSceneToCanvas(controller.suite, compiled, canvas, 500);
      expect(rendered).toBe(true);
    }
    expect(stats.fillRectCalls).toBeGreaterThan(100);
    controller.dispose?.();
  });

  it("implements StageRenderer V1 socket and CustomViewRenderer V2 stage mount/unmount cleanly", () => {
    const { doc, canvas, hostEl } = createMockDomEnv();
    const renderer = createHd2dStageRenderer({ doc });
    expect(renderer.id).toBe(HD2D_STAGE_RENDERER_ID);
    expect(renderer.socketVersion).toBe(STAGE_RENDERER_SOCKET_VERSION);
    expect(renderer.capabilities?.supportsCues).toBe(true);

    const frame: StageRendererFrame = {
      world: {
        worldId: "ash-harbor",
        characterId: "lin-feng",
        loreEntries: ["灰烬港"],
      },
      summary: "<check>潜行检定 1d20+2=17 成功</check>",
      cues: [
        {
          type: "combat.attack",
          actors: ["林枫", "海盗"],
          deltas: { hp: -15 },
          tone: "warning",
        },
      ],
    };

    renderer.onFrame?.(frame);
    expect(renderer.getQueue()).toHaveLength(2);
    expect(renderer.getActiveScene()?.kind).toBe("fight");
    expect(renderer.renderActiveToCanvas(canvas, 300)).toBe(true);

    const next = renderer.nextScene();
    expect(next?.kind).toBe("check");

    const customView = createHd2dStageCustomView({
      controller: renderer,
      doc,
    });
    expect(customView.id).toBe(HD2D_STAGE_VIEW_ID);
    expect(customView.slot).toBe("stage");
    expect(customView.socketVersion).toBe(CUSTOM_VIEW_SOCKET_VERSION);

    const listeners = new Set<() => void>();
    const bridge: CustomViewBridge = {
      pluginId: "stage-hd2d",
      slot: "stage",
      getSnapshot: () => ({}),
      getPluginState: () => ({ rawTheaterText: "<loot>获得【星尘结晶】x2</loot>" }),
      dispatchAction: () => ({ ok: true }),
      subscribe: (fn) => {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
    };

    const cleanup = customView.mount(hostEl, bridge);
    expect(renderer.getQueue()).toHaveLength(3);
    expect(renderer.getActiveScene()?.kind).toBe("loot");
    expect(hostEl.children.length).toBe(1);

    if (typeof cleanup === "function") cleanup();
    expect(hostEl.children.length).toBe(0);

    renderer.reset?.();
    expect(renderer.getQueue()).toHaveLength(0);
    renderer.dispose?.();
  });

  it("keeps Canvas save() and restore() strictly balanced when a bankOverlay drawSprite throws", () => {
    const { doc, canvas, stats } = createMockDomEnv();
    let drawSpriteAttempts = 0;
    const throwingSpriteBank: CombatSpriteBankLike = {
      listSpriteTokens: () => [],
      resolve: () => ({
        drawSprite: () => {
          drawSpriteAttempts += 1;
          throw new Error("simulated drawSprite failure");
        },
      }),
    };
    const suite = createHd2dTheaterSuite({ doc, spriteBank: throwingSpriteBank });

    const fightText = [
      "第1回合｜先攻：主角方",
      "【行动】林枫 对 暗影狼 施放 炎刃连斩 [斩击/火/连击]｜投掷 1d20+5=19 命中｜伤害 28",
      "【状态】林枫 HP 85/100 护盾 10；暗影狼 HP 12/40",
    ].join("\n");

    const parsed = suite.combatParser.parseRawFightBlock(fightText);
    const normalized = suite.combatRenderer.normalizeData("fight", parsed, {
      location: "幽暗森林",
    });
    const durMs = suite.combatRenderer.getDurationMs(normalized);

    const ok = renderCompiledSceneToCanvas(
      suite,
      { kind: "fight", title: "COMBAT", durationMs: durMs, data: normalized },
      canvas,
      Math.round(durMs * 0.4),
    );
    expect(ok).toBe(true);
    expect(drawSpriteAttempts).toBeGreaterThan(0);
    expect(stats.saveCalls).toBeGreaterThan(0);
    expect(stats.saveCalls).toBe(stats.restoreCalls);

    suite.dispose();
  });
});

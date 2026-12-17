import { describe, expect, it } from "vitest";
import { CUSTOM_VIEW_SOCKET_VERSION, STAGE_RENDERER_SOCKET_VERSION } from "@mvu/protocol";
import type {
  CustomViewBridge,
  StageDomainProjectionAdapter,
  StageRendererFrame,
} from "@mvu/protocol";
import type { CombatSpriteBankLike } from "./combat/types.js";
import {
  HD2D_STAGE_RENDERER_ID,
  HD2D_STAGE_VIEW_ID,
  createHd2dStageCustomView,
  createHd2dStageRenderer,
  LEGACY_STAT_PROJECTION_ADAPTER_ID,
  createHd2dTheaterSuite,
  createLegacyStatProjectionAdapter,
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

describe("kernel/portraitAndWidgets, combat tokenPainter/hudAndLayout, and O-05 projectionAdapter", () => {
  it("renders all 5 portrait archetypes x gene variants and beveled/bar/die widgets", () => {
    const { doc, canvas, stats } = createMockDomEnv();
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("expected mock 2d context");
    const kernel = createStageCanvasKernel(undefined, doc);
    const pal = kernel.getPal();

    // slime & spirit across hash/breath/hitFlash variants
    for (const arch of ["slime", "spirit"] as const) {
      for (let i = 0; i < 6; i++) {
        kernel.drawPortrait20(
          ctx,
          { shoulder: i, head: i + 1, glint: i + 2, prop: i + 3 },
          10,
          10,
          i % 2 === 1,
          pal,
          pal.CYAN,
          {
            breath: i % 2 === 0,
            hitFlash: i === 5,
            glintPulse: i === 4,
            ditherLv: i === 3 ? 2 : 0,
          },
          arch,
        );
      }
    }

    // beast & mech across all 4x4x4x4 sub-part branches
    for (const arch of ["beast", "mech"] as const) {
      for (let v = 0; v < 4; v++) {
        kernel.drawPortrait20(
          ctx,
          { shoulder: v, head: v, glint: v, prop: v },
          40,
          10,
          v % 2 === 1,
          pal,
          pal.RED,
          { glintPulse: v % 2 === 0, hitFlash: v === 3 },
          arch,
        );
      }
    }

    // human across all 8 shoulders, 12 heads, 7 glints, 6 props + foe skin variant
    for (let hd = 0; hd < 12; hd++) {
      kernel.drawPortrait20(
        ctx,
        { shoulder: hd % 8, head: hd, glint: hd % 7, prop: hd % 6 },
        70,
        10,
        hd % 2 === 1,
        pal,
        pal.GOLD,
        { isFoe: hd % 3 === 0, glintPulse: hd % 2 === 0 },
        "human",
      );
    }

    // drawBeveledCard variants
    kernel.drawBeveledCard(ctx, 4, 4, 48, 28, pal, pal.GOLD, {
      active: true,
      bevel: true,
      hatch: true,
      reverseHatch: true,
    });
    kernel.drawBeveledCard(ctx, 56, 4, 48, 28, pal, null, {
      active: false,
      bevel: false,
      hatch: false,
      bgHex: "#1c1829",
    });

    // drawSegmentedBar variants
    kernel.drawSegmentedBar(ctx, 4, 40, 60, 8, 0, pal);
    kernel.drawSegmentedBar(ctx, 4, 52, 60, 8, 0.55, pal, {
      segs: 8,
      hiCol: pal.GREEN.hi,
      midCol: pal.GREEN.mid,
    });
    kernel.drawSegmentedBar(ctx, 4, 64, 60, 8, 1, pal, { segs: 4 });

    // drawPixelDie variants (d6, d20, null value, crit, fumble)
    kernel.drawPixelDie(ctx, 140, 40, 6, 5, pal, pal.CYAN, { radius: 9 });
    kernel.drawPixelDie(ctx, 170, 40, 20, 20, pal, pal.GOLD, { isCrit: true, radius: 11 });
    kernel.drawPixelDie(ctx, 200, 40, 20, 1, pal, pal.RED, { isFumble: true });
    kernel.drawPixelDie(ctx, 230, 40, 100, null, pal, null);

    expect(stats.fillRectCalls).toBeGreaterThan(500);
    kernel.destroy();
  });

  it("renders combat tokenPainter and hudAndLayout across boss, shield, vehicle, debuff, KO, and assist states", () => {
    const { doc, canvas, stats } = createMockDomEnv();
    const suite = createHd2dTheaterSuite({ doc });

    const fightText = [
      "类型：战斗｜回合：R04｜先攻：主角先攻",
      "主角动作：破甲重斩｜检定：1d20+8=28 vs AC 15｜结果：暴击｜伤害：26",
      "友方动作：艾琳·圣光护盾援护主角｜结果：成功｜效果：护盾+12",
      "敌方动作：深渊魔龙·烈焰吐息全体｜检定：1d20+6=18 vs AC 14｜结果：命中｜伤害：14",
      "敌方动作：铁甲哨兵·机甲炮击｜检定：1d20+2=3 vs AC 16｜结果：大失败｜伤害：0",
      "我方状态：主角 HP 24/40 护盾 12 载具 15 [灼烧]｜艾琳 HP 18/20",
      "敌方状态：深渊魔龙(Boss) HP 0/120 [破甲]｜铁甲哨兵 HP 15/30 护盾 8",
    ].join("\n");

    const parsed = suite.combatParser.parseRawFightBlock(fightText);
    const normalized = suite.combatRenderer.normalizeData(
      "fight",
      parsed,
      { location: "火山祭坛", weather: "embers" },
      {
        statData: {
          主角: {
            姓名: "主角",
            生命值: 24,
            最大生命值: 40,
            当前武器: "【史诗】炎狱巨剑",
            职业与等级: "圣骑士 Lv.7",
          },
          状态Buff: { 圣光护盾: "护盾 12", 战车装甲: "载具 15", 灼烧: "持续伤害" },
          环境: { 地点: "火山祭坛", 时间: "深夜" },
        },
      },
    );
    const durMs = suite.combatRenderer.getDurationMs(normalized);

    for (const ratio of [0.05, 0.25, 0.48, 0.72, 0.94]) {
      const ok = renderCompiledSceneToCanvas(
        suite,
        { kind: "fight", title: "BOSS FIGHT", durationMs: durMs, data: normalized },
        canvas,
        Math.round(durMs * ratio),
      );
      expect(ok).toBe(true);
    }

    expect(stats.fillRectCalls).toBeGreaterThan(200);
    expect(stats.fillTextCalls).toBeGreaterThan(10);
    expect(stats.drawImageCalls).toBeGreaterThan(0);
    expect(stats.saveCalls).toBe(stats.restoreCalls);

    suite.dispose();
  });

  it("verifies legacyStatProjectionAdapter parity and Hd2dStageRenderer.setProjectionAdapter hot-swap", () => {
    const legacyAdapter = createLegacyStatProjectionAdapter();
    expect(legacyAdapter.adapterId).toBe(LEGACY_STAT_PROJECTION_ADAPTER_ID);

    const legacyStat = {
      环境: { 地点: "银月港口", 地点简记: "雾气弥漫的码头", 时间: "黄昏", 天气: "fog" },
      主角: {
        姓名: "雷恩",
        职业与等级: "游侠 Lv.4",
        当前武器: "猎弓",
        生命值: 6,
        最大生命值: 24,
      },
      角色: {
        艾琳: "白袍药师｜友方｜HP 22 AC 12",
      },
      任务: { 寻找星图: "已完成交付" },
      状态Buff: { 中毒: "每回合掉血" },
    };
    const prevLegacyStat = {
      环境: { 地点: "旧城酒馆" },
      主角: { 姓名: "雷恩", 生命值: 20, 最大生命值: 24 },
      任务: { 寻找星图: "调查码头" },
      状态Buff: {},
    };

    const env = legacyAdapter.projectEnvironment(legacyStat);
    expect(env.location).toBe("银月港口");
    expect(env.locationSummary).toBe("雾气弥漫的码头");
    expect(env.time).toBe("黄昏");

    const actors = legacyAdapter.projectActors(legacyStat);
    expect(actors.find((a) => a.isHero)?.name).toBe("雷恩");
    expect(actors.find((a) => a.name === "艾琳")?.side).toBe("ally");

    const crisisSignal = legacyAdapter.detectVignetteSignal(legacyStat, prevLegacyStat);
    expect(crisisSignal?.kind).toBe("crisis");

    const adapterA: StageDomainProjectionAdapter = {
      adapterId: "preset-a",
      projectEnvironment: () => ({ location: "Arkham Library", time: "23:15", biome: "ruins" }),
      projectActors: () => [
        { id: "hero", name: "Investigator A", side: "ally", isHero: true, roleTitle: "Detective" },
      ],
      detectVignetteSignal: () => ({
        kind: "location",
        title: "Arkham Library",
        currentLocation: "Arkham Library",
        previousLocation: "Miskatonic Gate",
      }),
    };
    const adapterB: StageDomainProjectionAdapter = {
      adapterId: "preset-b",
      projectEnvironment: () => ({ location: "Orbital Station", time: "04:00", biome: "cyber" }),
      projectActors: () => [
        { id: "hero", name: "Pilot B", side: "ally", isHero: true, roleTitle: "Vanguard" },
      ],
      detectVignetteSignal: () => ({
        kind: "quest",
        op: "update",
        title: "Reactor Stabilized",
        subtitle: "Core 82%",
        stamp: "STEP",
      }),
    };

    const { doc } = createMockDomEnv();
    const renderer = createHd2dStageRenderer({ doc, projectionAdapter: adapterA });

    const s1 = renderer.enqueueScene({
      kind: "vignette",
      title: "V1",
      payload: { statData: {}, prevStat: {} },
    });
    expect(s1.kind === "vignette" && s1.data.context.loc).toBe("Arkham Library");
    expect(s1.kind === "vignette" && s1.data.roster.allies[0]?.name).toBe("Investigator A");

    // Hot-swap to adapterB
    renderer.setProjectionAdapter(adapterB);
    expect(renderer.suite.projectionAdapter?.adapterId).toBe("preset-b");
    const s2 = renderer.enqueueScene({
      kind: "vignette",
      title: "V2",
      payload: { statData: {}, prevStat: {} },
    });
    expect(s2.kind === "vignette" && s2.data.context.loc).toBe("Orbital Station");
    expect(s2.kind === "vignette" && s2.data.roster.allies[0]?.name).toBe("Pilot B");

    const s2Char = renderer.enqueueScene({
      kind: "character",
      title: "Pilot B",
      payload: { statData: {} },
    });
    expect(s2Char.kind === "character" && s2Char.data.context.loc).toBe("Orbital Station");

    // Hot-swap back to undefined (legacy fallback)
    renderer.setProjectionAdapter(undefined);
    expect(renderer.suite.projectionAdapter).toBeUndefined();
    const s3 = renderer.enqueueScene({
      kind: "check",
      title: "Legacy Check",
      payload: { statData: legacyStat },
    });
    expect(s3.kind === "check" && s3.data.context.loc).toBe("银月港口");
    expect(s3.kind === "check" && s3.data.roster.allies[0]?.name).toBe("雷恩");

    renderer.dispose?.();
  });

  it("renders HD-2D character mood atmosphere and CQ shatter on frameBreak without #000000", () => {
    const { doc, canvas, stats } = createMockDomEnv();
    const usedFillStyles: string[] = [];
    const origGetContext = canvas.getContext.bind(canvas);
    const wrappedCtx = origGetContext("2d");
    expect(wrappedCtx).not.toBeNull();
    if (!wrappedCtx) return;

    const origFillRect = wrappedCtx.fillRect;
    wrappedCtx.fillRect = (x: number, y: number, w: number, h: number): void => {
      if (typeof wrappedCtx.fillStyle === "string") {
        usedFillStyles.push(wrappedCtx.fillStyle.toLowerCase());
      }
      origFillRect.call(wrappedCtx, x, y, w, h);
    };

    const suite = createHd2dTheaterSuite({ doc });
    const stageData = suite.characterParser.normalizeCharacterScene({
      parsed: {
        target: "夜刃",
        camp: "敌对",
        role: "暗影刺客",
        panel: "HP 12/80 | AC 15",
        details: "情绪：狂躁｜状态：濒死",
      },
      prevParsed: {
        target: "夜刃",
        camp: "中立",
        role: "情报贩子",
        panel: "HP 80/80 | AC 13",
        details: "情绪：冷静｜状态：正常",
      },
      scene: {
        loc: "灰烬港口",
        atmo: "night",
        controlOverrides: { enableFrameBreak: true },
      },
    });

    expect(stageData.timeline.mode).toBe("change");
    const breakEv = stageData.timeline.events.find((e) => e.frameBreak);
    expect(breakEv).toBeDefined();

    const simMs = (breakEv?.startMs ?? 420) + 120;
    const durMs = suite.characterRenderer.getDurationMs(stageData);
    const ok = renderCompiledSceneToCanvas(
      suite,
      { kind: "character", title: "夜刃", durationMs: durMs, data: stageData },
      canvas,
      simMs,
    );

    expect(ok).toBe(true);
    expect(stats.fillRectCalls).toBeGreaterThan(20);
    expect(stats.drawImageCalls).toBeGreaterThan(0);
    expect(usedFillStyles.some((c) => c === "#000000")).toBe(false);

    suite.dispose();
  });
});

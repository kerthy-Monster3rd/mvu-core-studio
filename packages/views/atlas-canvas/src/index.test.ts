import { describe, expect, it } from "vitest";
import { CUSTOM_VIEW_SOCKET_VERSION } from "@mvu/protocol";
import type { CustomViewBridge } from "@mvu/protocol";
import {
  buildMapNodeLabels,
  clampAtlasZoom,
  createAtlasCanvasViewRenderer,
  formatMapNodeLabel,
  hitTestAtlasNode,
  parseAtlasViewData,
  releaseCanvasMemory,
} from "./index.js";

describe("@mvu/view-atlas", () => {
  it("parses duck-typed atlas plugin state without importing plugin packages", () => {
    const snap = parseAtlasViewData({
      currentLocation: "灰烬港·锈锚酒馆",
      nodes: {
        灰烬港·锈锚酒馆: {
          name: "灰烬港·锈锚酒馆",
          x: 0,
          y: 0,
          biome: "port",
          danger: "danger",
          summary: "海盗聚集地",
          firstTime: "Day 1",
          lastTime: "Day 1",
          locked: false,
        },
        白银城·锈锚酒馆: {
          name: "白银城·锈锚酒馆",
          x: 1,
          y: 0,
          biome: "castle",
          danger: "normal",
          summary: "分店",
          firstTime: "Day 2",
          lastTime: "Day 2",
          locked: true,
        },
      },
      edges: [{ from: "灰烬港·锈锚酒馆", to: "白银城·锈锚酒馆" }],
      roster: {
        林雪薇: {
          name: "林雪薇",
          keywords: ["林雪薇", "苍蓝药师"],
          dossier: "炼金师",
          chronicle: [{ time: "Day 1", text: "递出解毒剂" }],
          locked: false,
        },
      },
      pendingLore: {
        神秘船长: [{ time: "Day 1", text: "留下密信" }],
      },
    });

    expect(snap.currentLocation).toBe("灰烬港·锈锚酒馆");
    expect(Object.keys(snap.nodes)).toHaveLength(2);
    expect(snap.edges).toHaveLength(1);
    expect(snap.roster["林雪薇"]?.chronicle).toHaveLength(1);
    expect(snap.pendingLoreKeys).toEqual(["神秘船长"]);

    // Label deduplication disambiguates identical leaf names when full names exceed 10 chars
    const dupLabels = buildMapNodeLabels([
      {
        name: "灰烬港外城区·锈锚酒馆",
        x: 0,
        y: 0,
        biome: "port",
        danger: "normal",
        summary: "",
        firstTime: "Day 1",
        lastTime: "Day 1",
        locked: false,
      },
      {
        name: "白银城下城区·锈锚酒馆",
        x: 1,
        y: 0,
        biome: "castle",
        danger: "normal",
        summary: "",
        firstTime: "Day 2",
        lastTime: "Day 2",
        locked: false,
      },
    ]);
    expect(dupLabels.get("灰烬港外城区·锈锚酒馆")).toBe("灰烬·锈锚酒馆");
    expect(dupLabels.get("白银城下城区·锈锚酒馆")).toBe("白银·锈锚酒馆");
    expect(formatMapNodeLabel("超长区域名·极长地标名称超过十个字测试", 10)).toBe(
      "极长地标名称超过十…",
    );
  });

  it("performs accurate zoom clamping and node hit testing", () => {
    expect(clampAtlasZoom(0.1)).toBe(0.45);
    expect(clampAtlasZoom(5.0)).toBe(2.4);
    expect(clampAtlasZoom(Number.NaN)).toBe(1.0);

    const nodes = [
      {
        name: "起点",
        x: 0,
        y: 0,
        biome: "town",
        danger: "normal" as const,
        summary: "",
        firstTime: "Day 1",
        lastTime: "Day 1",
        locked: false,
      },
      {
        name: "东门",
        x: 1,
        y: 0,
        biome: "castle",
        danger: "danger" as const,
        summary: "",
        firstTime: "Day 1",
        lastTime: "Day 1",
        locked: false,
      },
    ];
    const cam = { camX: 0, camY: 0, zoom: 1.0 };
    // Center of 300x240 viewport is (150, 120) -> hits "起点"
    expect(hitTestAtlasNode(154, 118, nodes, cam, 300, 240)?.name).toBe("起点");
    // 东门 is at (150 + 145, 120) = (295, 120)
    expect(hitTestAtlasNode(292, 122, nodes, cam, 300, 240)?.name).toBe("东门");
    expect(hitTestAtlasNode(10, 10, nodes, cam, 300, 240)).toBeNull();
  });

  it("implements CustomViewRenderer contract and releases canvas VRAM cleanly", () => {
    const renderer = createAtlasCanvasViewRenderer();
    expect(renderer.socketVersion).toBe(CUSTOM_VIEW_SOCKET_VERSION);
    expect(renderer.pluginId).toBe("atlas");
    expect(renderer.slot).toBe("drawer_tab");

    const dummyBridge: CustomViewBridge = {
      pluginId: "atlas",
      slot: "drawer_tab",
      getSnapshot: () => ({}),
      getPluginState: () => ({}),
      dispatchAction: () => ({ ok: true }),
      subscribe: () => () => {},
    };

    // Guard against non-HTMLElement mount targets
    expect(() => renderer.mount({ notDom: true }, dummyBridge)).toThrow();
    expect(releaseCanvasMemory(null)).toBe(0);
  });
});

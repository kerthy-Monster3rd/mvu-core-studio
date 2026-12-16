import { describe, expect, it } from "vitest";
import type { CqLayer, CqRig } from "../types.js";
import {
  buildHybridDecompilePrompt,
  buildMockHybridResponse,
  buildSlotRepairPrompt,
  humanizeLintIssue,
  lintCqRig,
  mergeSlotRepair,
  renderRigToAsciiViewport,
} from "./lintAndPrompt.js";

type PartialLayerInput = Partial<CqLayer> & {
  id: string;
  name: string;
  grid: string[] | string[][];
};

function makeLayer(partial: PartialLayerInput): CqLayer {
  return {
    parentId: null,
    x: 0,
    y: 0,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: 0,
    pivotY: 0,
    flipX: false,
    flipY: false,
    opacity: 1,
    visible: true,
    locked: false,
    blendMode: "normal",
    skipOutline: false,
    ...partial,
  };
}

interface MakeRigOverrides extends Omit<Partial<CqRig>, "layers"> {
  layers?: PartialLayerInput[];
}

function makeRig(overrides: MakeRigOverrides = {}): CqRig {
  const headGrid = Array.from({ length: 8 }, () => "ssssssssssss");
  const torsoGrid = Array.from({ length: 8 }, () => "gggggggggg");
  const defaultLayers: CqLayer[] = [
    makeLayer({
      id: "torso",
      name: "躯干",
      x: 11,
      y: 22,
      zIndex: 10,
      visible: true,
      grid: torsoGrid,
    }),
    makeLayer({
      id: "head_base",
      name: "裸脸",
      x: 10,
      y: 14,
      zIndex: 20,
      visible: true,
      grid: headGrid,
    }),
  ];
  const { layers: overrideLayers, ...rest } = overrides;
  return {
    id: "test_rig",
    name: "测试角色",
    stageW: 32,
    stageH: 32,
    outlineMode: "cq02",
    outlineRatio: 0.45,
    palette: {
      s: { hex: "#f8d8ba", name: "肤色" },
      h: { hex: "#d9480f", name: "发色" },
      g: { hex: "#364fc7", name: "服饰" },
      G: { hex: "#5c7cfa", name: "服饰高光" },
      c: { hex: "#2b3a8c", name: "服饰暗部" },
      b: { hex: "#1e2759", name: "服饰柔边" },
      k: { hex: "#332233", name: "深墨" },
    },
    layers: overrideLayers ? overrideLayers.map((l) => makeLayer(l)) : defaultLayers,
    ...rest,
  };
}

describe("lintAndPrompt", () => {
  describe("lintCqRig", () => {
    it("returns failure for null, undefined, or malformed rig", () => {
      const rNull = lintCqRig(null);
      expect(rNull.ok).toBe(false);
      expect(rNull.score).toBe(0);
      expect(rNull.errors).toContain("无效的 Rig 对象");
      expect(rNull.summary).toBe("校验失败");

      const rUndef = lintCqRig(undefined);
      expect(rUndef.ok).toBe(false);
      expect(rUndef.score).toBe(0);
    });

    it("detects and auto-fixes dead-black colors in palette and paletteOverride", () => {
      const rigAuto = makeRig({
        palette: {
          s: { hex: "#f8d8ba" },
          h: { hex: "#d9480f" },
          g: { hex: "#364fc7" },
          k: { hex: "#000" },
          z: { hex: "#050505" },
        },
        layers: [
          {
            id: "torso",
            name: "躯干",
            x: 11,
            y: 22,
            zIndex: 10,
            visible: true,
            grid: Array.from({ length: 8 }, () => "gggggggggg"),
            paletteOverride: {
              a: "#000000",
              b: { hex: "#050505" },
            },
          },
          {
            id: "head_base",
            name: "裸脸",
            x: 10,
            y: 14,
            zIndex: 20,
            visible: true,
            grid: Array.from({ length: 8 }, () => "ssssssssssss"),
          },
        ],
      });

      const resAuto = lintCqRig(rigAuto, { autoFix: true });
      expect(resAuto.ok).toBe(true);
      expect(rigAuto.palette.k?.hex).toBe("#332233");
      expect(rigAuto.palette.z?.hex).toBe("#332233");
      expect(rigAuto.layers[0]?.paletteOverride?.a).toBe("#332233");
      const overrideB = rigAuto.layers[0]?.paletteOverride?.b;
      expect(typeof overrideB === "object" && overrideB !== null ? overrideB.hex : overrideB).toBe(
        "#332233",
      );
      expect(resAuto.fixes.length).toBe(4);
      expect(resAuto.summary).toContain("自动修复 4");

      const rigWarn = makeRig({
        palette: {
          s: { hex: "#f8d8ba" },
          h: { hex: "#d9480f" },
          g: { hex: "#364fc7" },
          k: { hex: "#000" },
        },
        layers: [
          {
            id: "torso",
            name: "躯干",
            x: 11,
            y: 22,
            zIndex: 10,
            visible: true,
            grid: Array.from({ length: 8 }, () => "gggggggggg"),
            paletteOverride: {
              a: "#050505",
            },
          },
          {
            id: "head_base",
            name: "裸脸",
            x: 10,
            y: 14,
            zIndex: 20,
            visible: true,
            grid: Array.from({ length: 8 }, () => "ssssssssssss"),
          },
        ],
      });

      const resWarn = lintCqRig(rigWarn, { autoFix: false });
      expect(resWarn.ok).toBe(true);
      expect(rigWarn.palette.k?.hex).toBe("#000");
      expect(rigWarn.layers[0]?.paletteOverride?.a).toBe("#050505");
      expect(resWarn.warnings.some((w) => w.includes("色板 [k] 使用了禁用的死黑"))).toBe(true);
      expect(resWarn.warnings.some((w) => w.includes("覆写色 [a] 使用了禁用的死黑"))).toBe(true);
    });

    it("warns on empty/invisible layers and oversized slots", () => {
      const wideRow = "g".repeat(40);
      const rig = makeRig({
        layers: [
          {
            id: "empty_layer",
            name: "空层",
            x: 0,
            y: 0,
            visible: true,
            grid: [],
          },
          {
            id: "hidden_layer",
            name: "隐藏层",
            x: 0,
            y: 0,
            visible: false,
            grid: ["ggg"],
          },
          {
            id: "torso",
            name: "超大躯干",
            x: 0,
            y: 22,
            zIndex: 10,
            visible: true,
            grid: Array.from({ length: 8 }, () => wideRow),
          },
          {
            id: "head_base",
            name: "裸脸",
            x: 10,
            y: 14,
            zIndex: 20,
            visible: true,
            grid: Array.from({ length: 8 }, () => "ssssssssssss"),
          },
        ],
      });

      const res = lintCqRig(rig, { autoFix: false });
      expect(res.warnings.some((w) => w.includes("empty_layer") && w.includes("为空"))).toBe(true);
      expect(res.warnings.some((w) => w.includes("hidden_layer") && w.includes("为空"))).toBe(true);
      expect(res.warnings.some((w) => w.includes("超出协议建议红线"))).toBe(true);
      expect(res.failedSlots).toContain("torso");
    });

    it("prunes isolated 1x1 noise on unprotected string and matrix grids while protecting special layers", () => {
      // String grid with 1 isolated noise pixel at (0, 0) and a connected cluster at bottom-right
      const noisyStringGrid = ["g....", ".....", "..ggg", "..ggg", "..ggg"];
      // Matrix grid with 1 isolated noise pixel at (0, 4)
      const noisyMatrixGrid = [
        [".", ".", ".", ".", "g"],
        [".", ".", ".", ".", "."],
        ["g", "g", "g", ".", "."],
        ["g", "g", "g", ".", "."],
        ["g", "g", "g", ".", "."],
      ];
      const protectedNoiseGrid = ["s....", ".....", "..sss", "..sss", "..sss"];

      const rigAuto = makeRig({
        layers: [
          {
            id: "torso",
            name: "躯干",
            x: 11,
            y: 22,
            zIndex: 10,
            visible: true,
            grid: [...noisyStringGrid],
          },
          {
            id: "accessory",
            name: "挂饰",
            x: 4,
            y: 20,
            zIndex: 15,
            visible: true,
            grid: noisyMatrixGrid.map((r) => [...r]),
          },
          {
            id: "head_base",
            name: "裸脸",
            x: 10,
            y: 14,
            zIndex: 20,
            visible: true,
            grid: [...protectedNoiseGrid],
          },
          {
            id: "glow_layer",
            name: "普通名",
            x: 2,
            y: 2,
            zIndex: 25,
            visible: true,
            blendMode: "add",
            grid: [...noisyStringGrid],
          },
          {
            id: "spark_fx",
            name: "",
            x: 2,
            y: 10,
            zIndex: 26,
            visible: true,
            grid: [...noisyStringGrid],
          },
          {
            id: "rimless_layer",
            name: "无描边层",
            x: 20,
            y: 10,
            zIndex: 27,
            visible: true,
            rimStyle: "none",
            grid: [...noisyStringGrid],
          },
        ],
      });

      const resAuto = lintCqRig(rigAuto, { autoFix: true });
      expect(rigAuto.layers[0]?.grid[0]?.[0]).toBe(".");
      expect(rigAuto.layers[1]?.grid[0]?.[4]).toBe(".");
      // Protected layers must keep their isolated pixel untouched
      expect(rigAuto.layers[2]?.grid[0]?.[0]).toBe("s");
      expect(rigAuto.layers[3]?.grid[0]?.[0]).toBe("g");
      expect(rigAuto.layers[4]?.grid[0]?.[0]).toBe("g");
      expect(rigAuto.layers[5]?.grid[0]?.[0]).toBe("g");
      expect(resAuto.fixes.some((f) => f.includes("torso 自动清理 1 个孤立 1×1 噪点"))).toBe(true);
      expect(resAuto.fixes.some((f) => f.includes("accessory 自动清理 1 个孤立 1×1 噪点"))).toBe(
        true,
      );

      // With autoFix: false, reports warning without mutating
      const rigNoFix = makeRig({
        layers: [
          {
            id: "torso",
            name: "躯干",
            x: 11,
            y: 22,
            zIndex: 10,
            visible: true,
            grid: [...noisyStringGrid],
          },
        ],
      });
      const resNoFix = lintCqRig(rigNoFix, { autoFix: false });
      expect(rigNoFix.layers[0]?.grid[0]?.[0]).toBe("g");
      expect(resNoFix.warnings.some((w) => w.includes("torso 存在 1 个孤立 1×1 噪点"))).toBe(true);
    });

    it("detects headwear and hair_front eye occlusion and nudges headwear up on autoFix", () => {
      // head_base at (10, 14): eyes at world y = 17..18, x = 11,12,13,19,20
      // headwear 2 rows tall placed at y = 16 overlaps y = 16..17 (hits row 3 of head_base)
      const rigNudge = makeRig({
        layers: [
          {
            id: "head_base",
            name: "裸脸",
            x: 10,
            y: 14,
            zIndex: 20,
            visible: true,
            grid: Array.from({ length: 8 }, () => "ssssssssssss"),
          },
          {
            id: "headwear",
            name: "宽檐帽",
            x: 10,
            y: 16,
            zIndex: 30,
            visible: true,
            grid: ["gggggggggggg", "gggggggggggg"],
          },
          {
            id: "hair_front",
            name: "前发",
            x: 10,
            y: 15,
            zIndex: 25,
            visible: true,
            grid: ["hhhhhhhhhhhh", "hhhhhhhhhhhh", "hhhhhhhhhhhh"],
          },
        ],
      });

      const resNudge = lintCqRig(rigNudge, { autoFix: true });
      expect(rigNudge.layers[1]?.y).toBeLessThan(16);
      expect(resNudge.fixes.some((f) => f.includes("headwear 遮挡眼区，已自动上移"))).toBe(true);
      expect(resNudge.warnings.some((w) => w.includes("hair_front 刘海遮挡"))).toBe(true);

      // When autoFix is false, headwear is not nudged and reports occlusion warning
      const rigBlocked = makeRig({
        layers: [
          {
            id: "head_base",
            name: "裸脸",
            x: 10,
            y: 14,
            zIndex: 20,
            visible: true,
            grid: Array.from({ length: 8 }, () => "ssssssssssss"),
          },
          {
            id: "headwear",
            name: "厚重头盔",
            x: 10,
            y: 15,
            zIndex: 30,
            visible: true,
            grid: Array.from({ length: 6 }, () => "gggggggggggg"),
          },
        ],
      });
      const resBlocked = lintCqRig(rigBlocked, { autoFix: false });
      expect(resBlocked.warnings.some((w) => w.includes("headwear 仍遮挡"))).toBe(true);
      expect(resBlocked.failedSlots).toContain("headwear");
    });

    it("adjusts or warns on low hair-vs-garb color contrast", () => {
      const rigDarkClose = makeRig({
        palette: {
          s: { hex: "#f8d8ba" },
          h: { hex: "#303545" },
          g: { hex: "#34394a" },
          G: { hex: "#4a5066" },
          c: { hex: "#202430" },
          b: { hex: "#181b24" },
        },
      });
      const resAuto = lintCqRig(rigDarkClose, { autoFix: true });
      expect(resAuto.fixes.some((f) => f.includes("发色与服饰色距过近"))).toBe(true);
      expect(rigDarkClose.palette.g?.hex).not.toBe("#34394a");

      const rigLightClose = makeRig({
        palette: {
          s: { hex: "#f8d8ba" },
          h: { hex: "#d0d4dc" },
          g: { hex: "#cfd3db" },
          G: { hex: "#eef0f5" },
          c: { hex: "#a0a6b3" },
          b: { hex: "#707785" },
        },
      });
      const resLightAuto = lintCqRig(rigLightClose, { autoFix: true });
      expect(resLightAuto.fixes.some((f) => f.includes("发色与服饰色距过近"))).toBe(true);

      const rigWarn = makeRig({
        palette: {
          s: { hex: "#f8d8ba" },
          h: { hex: "#445566" },
          g: { hex: "#465768" },
        },
      });
      const resWarn = lintCqRig(rigWarn, { autoFix: false });
      expect(resWarn.warnings.some((w) => w.includes("对比度偏低"))).toBe(true);
      expect(resWarn.failedSlots).toContain("colors");
    });

    it("reports topology, visibility occlusion, companion overlap, and headwear off-center warnings", () => {
      const rig = makeRig({
        layers: [
          {
            id: "acc_back",
            name: "背饰",
            x: 10,
            y: 14,
            zIndex: 5,
            visible: true,
            grid: Array.from({ length: 5 }, () => "ggggg"),
          },
          {
            id: "head_base",
            name: "裸脸",
            x: 10,
            y: 14,
            zIndex: 20,
            visible: true,
            // Only 9 pixels (< 20) to trigger head_base sparse warning, while still covering acc_back
            grid: ["sss", "sss", "sss"],
          },
          {
            id: "cover_top",
            name: "遮挡层",
            x: 10,
            y: 14,
            zIndex: 25,
            visible: true,
            grid: Array.from({ length: 5 }, () => "ggggg"),
          },
          {
            id: "hair_front",
            name: "前发",
            x: 10,
            y: 2,
            zIndex: 22,
            visible: true,
            grid: ["hhh", "hhh"],
          },
          {
            id: "hair_back",
            name: "后发",
            x: 10,
            y: 14,
            zIndex: 8,
            visible: true,
            grid: ["hh", "hh"],
          },
          {
            id: "headwear",
            name: "歪帽",
            x: 24,
            y: 2,
            zIndex: 30,
            visible: true,
            grid: ["gggg", "gggg"],
          },
          {
            id: "torso",
            name: "错位躯干",
            x: 10,
            y: 28,
            zIndex: 10,
            visible: true,
            grid: Array.from({ length: 4 }, () => "gggggg"),
          },
          {
            id: "companion",
            name: "伴生灵",
            x: 10,
            y: 14,
            zIndex: 35,
            visible: true,
            grid: ["sss", "sss", "sss"],
          },
        ],
      });

      const res = lintCqRig(rig, { autoFix: false });
      expect(res.warnings.some((w) => w.includes("head_base 有效像素过少"))).toBe(true);
      expect(res.warnings.some((w) => w.includes("hair_front 像素过少"))).toBe(true);
      expect(res.warnings.some((w) => w.includes("hair_front 与 head_base 脱节悬空"))).toBe(true);
      expect(res.warnings.some((w) => w.includes("hair_back 仅剩微小残片"))).toBe(true);
      expect(res.warnings.some((w) => w.includes("torso 与 head_base 颈部衔接错位"))).toBe(true);
      expect(res.warnings.some((w) => w.includes("acc_back 被上层遮挡过多"))).toBe(true);
      expect(res.warnings.some((w) => w.includes("companion 与头部/头饰重叠过多"))).toBe(true);
      expect(res.warnings.some((w) => w.includes("headwear 质心偏离角色中轴"))).toBe(true);
    });
  });

  describe("renderRigToAsciiViewport", () => {
    it("handles null and empty canvas rigs", () => {
      expect(renderRigToAsciiViewport(null)).toEqual({
        text: "",
        width: 0,
        height: 0,
        layerStats: [],
      });

      const emptyRig = makeRig({
        layers: [
          {
            id: "blank",
            name: "空白层",
            x: 0,
            y: 0,
            visible: true,
            grid: ["...", "..."],
          },
        ],
      });
      const emptyRes = renderRigToAsciiViewport(emptyRig);
      expect(emptyRes.text).toBe("(空画布)");
      expect(emptyRes.width).toBe(0);
      expect(emptyRes.height).toBe(0);
    });

    it("renders z-ordered ASCII viewport with ruler, dx stats, and multi-char fallback", () => {
      const rig = makeRig({
        layers: [
          {
            id: "head_base",
            name: "裸脸",
            x: 5,
            y: 5,
            zIndex: 10,
            visible: true,
            grid: ["sss", "sss"],
          },
          {
            id: "prop_front",
            name: "武器",
            x: 8,
            y: 5,
            zIndex: 20,
            visible: true,
            grid: [["W", "MULTI"]],
          },
        ],
      });

      const view = renderRigToAsciiViewport(rig);
      expect(view.width).toBe(7); // x=5..9 plus 1px margin on each side -> 4..10
      expect(view.height).toBe(4); // y=5..6 plus 1px margin -> 4..7
      expect(view.text).toContain("sssW#");
      expect(view.text).toContain("[层位透视摘要]");
      expect(view.text).toContain("相对脸中轴dx=");
      expect(view.layerStats.length).toBe(2);
      expect(view.layerStats[1]?.id).toBe("prop_front");
      expect(view.layerStats[1]?.pxCnt).toBe(2);
    });
  });

  describe("prompt builders and repair helpers", () => {
    it("builds hybrid decompile prompt with optional aesthetic, ref, and extra blocks", () => {
      const defaultMsgs = buildHybridDecompilePrompt("");
      expect(defaultMsgs).toHaveLength(2);
      expect(defaultMsgs[0]?.role).toBe("system");
      expect(defaultMsgs[0]?.content).toContain("MVU_UNIVERSAL_1D_V3");
      expect(defaultMsgs[1]?.content).toContain("二头身像素角色");

      const richMsgs = buildHybridDecompilePrompt("银发女剑士", {
        aestheticRuleText: "自定义美学约束",
        isolatedRefText: "PALETTE hair=#ff0000",
        extraPrompt: "偏冷色调金属质感",
      });
      expect(richMsgs[0]?.content).toContain("自定义美学约束");
      expect(richMsgs[1]?.content).toContain("参考图风格与配色线索");
      expect(richMsgs[1]?.content).toContain("银发女剑士");
      expect(richMsgs[1]?.content).toContain("偏冷色调金属质感");
    });

    it("humanizes every known lint issue pattern and passes unknown messages through", () => {
      expect(humanizeLintIssue("headwear 仍遮挡 3 个眼部像素")).toContain("眼睛完全清晰露出");
      expect(humanizeLintIssue("槽位 headwear 质心偏离角色中轴 8px")).toContain("head_upper");
      expect(humanizeLintIssue("槽位 headwear 悬空脱离头顶")).toContain("head_top");
      expect(humanizeLintIssue("槽位 torso 与 head_base 颈部衔接错位")).toContain("neck_top");
      expect(humanizeLintIssue("槽位 hair_front 与 head_base 脱节悬空")).toContain("hair_crown");
      expect(humanizeLintIssue("发色与服饰主色对比度偏低")).toContain("冷暖色相差");
      expect(humanizeLintIssue("槽位 torso 超出协议建议红线")).toContain("整体尺寸偏大");
      expect(humanizeLintIssue("槽位 acc_back 被上层遮挡过多")).toContain("companion");
      expect(humanizeLintIssue("槽位 companion 与头部/头饰重叠过多")).toContain("side_left");
      expect(humanizeLintIssue("槽位 hair_front 像素过少")).toContain("过于单薄");
      expect(humanizeLintIssue("自定义未知提示")).toBe("自定义未知提示");
    });

    it("builds slot repair prompts and merges color/part patches", () => {
      const repairDefault = buildSlotRepairPrompt(null, null, '{"name":"A"}');
      expect(repairDefault[1]?.content).toContain("headwear");
      expect(repairDefault[1]?.content).toContain("局部比例或配色未达标");

      const repairCustom = buildSlotRepairPrompt(
        ["headwear", "colors"],
        { errors: [], warnings: ["发色与服饰主色对比度偏低"] },
        '{"name":"B"}',
      );
      expect(repairCustom[1]?.content).toContain("headwear, colors");
      expect(repairCustom[1]?.content).toContain("冷暖色相差");

      const mergedStr = mergeSlotRepair(
        JSON.stringify({
          name: "旅人",
          colors: { hair: "#112233", garb: "#445566" },
          customParts: { torso: { rimStyle: "cq_selout" } },
        }),
        JSON.stringify({
          colors: { garb: "#8899aa" },
          customParts: { headwear: { rimStyle: "hard" } },
        }),
      );
      const parsed = JSON.parse(mergedStr);
      expect(parsed.colors.hair).toBe("#112233");
      expect(parsed.colors.garb).toBe("#8899aa");
      expect(parsed.customParts.torso.rimStyle).toBe("cq_selout");
      expect(parsed.customParts.headwear.rimStyle).toBe("hard");

      const mergedObj = mergeSlotRepair(
        { name: "ObjBase" },
        { colors: { eye: "#00ff00" }, customParts: { prop_front: { rimStyle: "hard" } } },
      );
      const parsedObj = JSON.parse(mergedObj);
      expect(parsedObj.colors.eye).toBe("#00ff00");
      expect(parsedObj.customParts.prop_front.rimStyle).toBe("hard");
    });

    it("generates mock hybrid responses for male/female prompts and reference texts", () => {
      const femaleJson = JSON.parse(buildMockHybridResponse("白发法师"));
      expect(femaleJson.schema).toBe("MVU_UNIVERSAL_1D_V3");
      expect(femaleJson.slots.headBase).toBe("female");
      expect(femaleJson.colors.blush).toBe("auto");

      const maleJson = JSON.parse(buildMockHybridResponse("硬汉大叔战士", "invalid-ref-text"));
      expect(maleJson.slots.headBase).toBe("male");
      expect(maleJson.slots.face).toBe("determined");
      expect(maleJson.colors.blush).toBe("none");
      expect(maleJson.name).toBe("硬汉大叔战士");
    });
  });
});

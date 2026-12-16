import { describe, it, expect } from "vitest";
import {
  deriveCQRamp,
  normalizeRig,
  validateRig,
  rasterizePrimitivesToGrid,
  cleanupVectorGrid,
  renderToBuffer,
  createRenderer,
  computeFrameCacheKey,
  hitTest,
  mapToCell,
  samplePose,
  sampleAnimation,
  createSpringState,
  stepSpringPose,
  synthesizeFrames,
  type CqRig,
  type OutlineMode,
} from "./index.js";

function makeTestRig(outlineMode: OutlineMode = "cq02"): CqRig {
  return normalizeRig({
    id: "test_rig",
    name: "Test Rig",
    stageW: 24,
    stageH: 24,
    outlineMode,
    outlineRatio: 0.35,
    palette: {
      A: { hex: "#d95b43", name: "Armor" },
      B: { hex: "#4a90d9", name: "Cape" },
      G: { hex: "#ffd966", name: "Glow" },
    },
    layers: [
      {
        id: "body",
        name: "Body",
        parentId: null,
        x: 8,
        y: 8,
        angle: 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: 0.5,
        pivotY: 0.5,
        flipX: false,
        flipY: false,
        opacity: 1,
        visible: true,
        locked: false,
        blendMode: "normal",
        skipOutline: false,
        boneRole: "body",
        grid: ["..AAAA..", ".AAAAAA.", ".AAAAAA.", ".AAAAAA.", ".AAAAAA.", "..AAAA.."],
      },
      {
        id: "aura",
        name: "Aura",
        parentId: "body",
        x: 2,
        y: -4,
        angle: 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: 0.5,
        pivotY: 0.5,
        flipX: false,
        flipY: false,
        opacity: 0.9,
        visible: true,
        locked: false,
        blendMode: "add",
        skipOutline: true,
        boneRole: "accessory",
        grid: [".GG.", "GGGG", ".GG."],
      },
    ],
  });
}

describe("cqPixelEngine core", () => {
  it("deriveCQRamp produces distinct hi/mid/dark/deep/selout ramp", () => {
    const ramp = deriveCQRamp("#c85a32");
    expect(ramp.hi).toMatch(/^#[0-9a-f]{6}$/i);
    expect(ramp.mid).toMatch(/^#[0-9a-f]{6}$/i);
    expect(ramp.dark).toMatch(/^#[0-9a-f]{6}$/i);
    expect(ramp.deep).toMatch(/^#[0-9a-f]{6}$/i);
    expect(ramp.selout).toMatch(/^#[0-9a-f]{6}$/i);
    expect(ramp.hi).not.toBe(ramp.dark);
    expect(ramp.selout).not.toBe("#000000");
  });

  it("normalizeRig breaks cyclic parentId chains and validateRig catches cycles", () => {
    const rawCyclic = {
      id: "cyclic",
      name: "Cyclic",
      stageW: 16,
      stageH: 16,
      palette: { A: { hex: "#cc4444" } },
      layers: [
        { id: "l1", name: "L1", parentId: "l2", grid: ["AA"] },
        { id: "l2", name: "L2", parentId: "l1", grid: ["AA"] },
      ],
    };
    const report = validateRig(rawCyclic);
    expect(report.ok).toBe(false);
    expect(
      report.errors.some((e) => e.toLowerCase().includes("cyclic") || e.includes("循环")),
    ).toBe(true);

    const normalized = normalizeRig(rawCyclic);
    const afterReport = validateRig(normalized);
    expect(afterReport.ok).toBe(true);
  });

  it("rasterizePrimitivesToGrid supports mirrorX and CSG erase, and cleanupVectorGrid prunes spurs/orphans", () => {
    const grid = rasterizePrimitivesToGrid(
      16,
      16,
      [
        { op: "rect", x: 3, y: 4, w: 10, h: 8, color: "A", filled: true },
        { op: "rect", x: 6, y: 6, w: 4, h: 4, erase: true, filled: true },
        { op: "pixel", x: 2, y: 7, color: "B", mirrorX: true },
      ],
      { mirrorX: false },
    );
    expect(grid.length).toBe(16);
    // Center cutout erased
    expect(grid[7]?.[7]).toBe(".");
    // Mirror pixel plotted on both left (x=2) and right (x=13)
    expect(grid[7]?.[2]).toBe("B");
    expect(grid[7]?.[13]).toBe("B");

    // Cleanup removes isolated 1px orphan
    const dirty = [
      "........",
      ".A......",
      "........",
      "..AAAA..",
      "..AAAA..",
      "..AAAA..",
      "........",
    ];
    const cleaned = cleanupVectorGrid(dirty, { removeOrphans: true, pruneSpurs: true });
    expect(cleaned[1]?.[1]).toBe(".");
    expect(cleaned[4]?.[3]).toBe("A");
  });

  it("renderToBuffer renders all 5 outline modes, respects skipOutline deferral, smooth2x, and caching", () => {
    const modes: OutlineMode[] = ["none", "cq02", "px1", "selout", "rim"];
    const renderer = createRenderer({ frameCacheSize: 16 });
    const nonZeroCounts: Record<string, number> = {};

    for (const mode of modes) {
      const rig = makeTestRig(mode);
      const renderOpts = { outlineMode: mode, pixelScale: 1, padPx: 0 } as const;
      const cacheKey = computeFrameCacheKey(rig, renderOpts);
      const res = renderer.renderToBuffer(rig, { ...renderOpts, cacheKey });
      expect(res.width).toBe(24);
      expect(res.height).toBe(24);
      expect(res.bbox.empty).toBe(false);
      let opaque = 0;
      for (let i = 3; i < res.data.length; i += 4) {
        if ((res.data[i] ?? 0) > 0) opaque++;
      }
      nonZeroCounts[mode] = opaque;

      // Second identical render hits cache
      const cached = renderer.renderToBuffer(rig, { ...renderOpts, cacheKey });
      expect(cached.cacheHit).toBe(true);
      expect(cached.data).toEqual(res.data);
    }

    // Outlined modes add pixels beyond "none"
    const baseCount = nonZeroCounts.none ?? 0;
    expect(nonZeroCounts.px1 ?? 0).toBeGreaterThan(baseCount);
    expect(nonZeroCounts.cq02 ?? 0).toBeGreaterThan(baseCount);
    expect(nonZeroCounts.selout ?? 0).toBeGreaterThan(baseCount);

    // rotQuality: "smooth2x" renders cleanly
    const res2x = renderToBuffer(makeTestRig("cq02"), {
      rotQuality: "smooth2x",
      pixelScale: 1,
      padPx: 0,
    });
    expect(res2x.width).toBe(24);
    expect(res2x.height).toBe(24);
    expect(res2x.bbox.empty).toBe(false);
  });

  it("hitTest, mapToCell, and deterministic animations work cleanly", () => {
    const rig = makeTestRig("cq02");
    const hit = hitTest(rig, 11, 11, { pixelScale: 1, padPx: 0 });
    expect(hit).not.toBeNull();
    expect(hit?.layerId).toBe("body");

    const cell = mapToCell(rig, "body", 11, 11, { pixelScale: 1, padPx: 0 });
    expect(cell).not.toBeNull();
    expect(cell?.inside).toBe(true);

    const p1 = samplePose(rig, 1.25, "idle");
    const p2 = samplePose(rig, 1.25, "idle");
    expect(p1).toEqual(p2);

    const a1 = sampleAnimation(rig, "attack", 0.25);
    const a2 = sampleAnimation(rig, "attack", 0.25);
    expect(a1).toEqual(a2);

    const springState = createSpringState();
    const stepped = stepSpringPose(rig, springState, 1 / 60);
    expect(stepped.layers.length).toBe(rig.layers.length);

    const layer = rig.layers[0];
    expect(layer).toBeDefined();
    if (!layer) throw new Error("Expected at least one layer");
    const synth = synthesizeFrames(layer, "sheen_sweep", { palette: rig.palette, frameCount: 4 });
    expect(synth.length).toBe(4);
  });
});

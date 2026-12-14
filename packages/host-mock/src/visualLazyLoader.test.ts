import { describe, expect, it } from "vitest";
import {
  createCustomViewRegistry,
  createNeutralCardStageRenderer,
  createStageRendererRegistry,
} from "@mvu/ui";
import { createVisualLazyManager } from "./visualLazyLoader.js";

describe("STEP-08d visual lazy wiring (@mvu/host-mock)", () => {
  it("lazily loads @mvu/stage-hd2d and @mvu/studio-paint with deduplication and mounts into V1/V2 registries", async () => {
    const snapshots: string[] = [];
    const manager = createVisualLazyManager((s) => {
      snapshots.push(`${s.stageStatus}:${s.studioStatus}`);
    });

    expect(manager.getState().stageStatus).toBe("idle");
    expect(manager.getState().studioStatus).toBe("idle");

    const p1 = manager.ensureHd2dStage();
    const p2 = manager.ensureHd2dStage();
    expect(p1).toBe(p2);

    const stagePack = await p1;
    expect(stagePack.stageRenderer.id).toBe("hd2d-pixel-theater");
    expect(stagePack.stageView.slot).toBe("stage");
    expect(manager.getState().stageStatus).toBe("ready");

    const stageRegistry = createStageRendererRegistry(createNeutralCardStageRenderer());
    stageRegistry.register(stagePack.stageRenderer);
    expect(stageRegistry.setActive(stagePack.stageRenderer.id)).toBe(true);
    expect(stageRegistry.getActive().id).toBe("hd2d-pixel-theater");

    const studioPack = await manager.ensureStudioPaint();
    expect(studioPack.studioView.id).toBe("view-studio-paint");
    expect(studioPack.studioView.slot).toBe("drawer_tab");
    expect(manager.getState().studioStatus).toBe("ready");

    const viewRegistry = createCustomViewRegistry();
    viewRegistry.register(stagePack.stageView);
    viewRegistry.register(studioPack.studioView);
    expect(viewRegistry.listBySlot("stage").map((v) => v.id)).toContain("view-hd2d-stage");
    expect(viewRegistry.listBySlot("drawer_tab").map((v) => v.id)).toContain("view-studio-paint");
    expect(snapshots.length).toBeGreaterThanOrEqual(4);

    stagePack.stageRenderer.dispose?.();
  });
});

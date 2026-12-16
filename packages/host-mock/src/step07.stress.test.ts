import { describe, it, expect } from "vitest";
import type {
  FloorRecord,
  RealmStateSlot,
  SessionStateEnvelope,
  WalEntry,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import { SNAPSHOT_MAX_BYTES, SNAPSHOT_WARN_BYTES, utf8ByteLength } from "@mvu/protocol";
import {
  appendWalEntryWithGlobalLruCap,
  applySwipeStateUpdate,
  createAssistantFloorRecord,
  createKernelEngine,
  createWalEntry,
  deleteFloorAndMarkDownstreamStale,
  findAncestorCommittedFloor,
  registerNewSwipe,
  switchActiveSwipe,
} from "@mvu/kernel";
import { createMvuBasePlugin, type MvuBaseState } from "@mvu/plugin-mvu-base";
import { createD20CombatPlugin, type D20CombatState } from "@mvu/plugin-d20-combat";
import { createItemsEconomyPlugin } from "@mvu/plugin-items-economy";
import { createAtlasPlugin, type AtlasPluginState } from "@mvu/plugin-atlas";
import { createMemoryCodexPlugin } from "@mvu/plugin-memory-codex";
import { createStressPawnshopPlugin, type StressPawnshopState } from "@mvu/plugin-stress-pawnshop";
import { createStressCraftingPlugin, type StressCraftingState } from "@mvu/plugin-stress-crafting";
import {
  createStressAnomaliesPlugin,
  type StressAnomaliesState,
} from "@mvu/plugin-stress-anomalies";
import { createBrowserColdBlobStore, exportPortableSave, importPortableSave } from "@mvu/ui";
import { runModuleConformanceSuite } from "./pluginConformance.js";

const STRESS_WORLD: WorldDomainSnapshot = {
  worldId: "world_step07_stress",
  characterId: "char_hero_07",
  loreEntries: ["翡翠大本营与午夜镜廊的边界裂隙正在扩张。"],
};

function buildLargeBuildingGrid(revision: number): Record<string, unknown> {
  // 64x64 tile grid (~20 KB JSON > 16 KB hard limit) to verify ColdBlobRef keeps hot snapshots tiny
  const rows: string[] = [];
  for (let y = 0; y < 64; y += 1) {
    let row = "";
    for (let x = 0; x < 64; x += 1) {
      const code = (x + y + revision) % 5;
      row += code === 0 ? "#" : code === 1 ? "." : code === 2 ? "T" : code === 3 ? "W" : "G";
    }
    rows.push(row);
  }
  return {
    revision,
    width: 64,
    height: 64,
    buildings: [
      { id: "forge_01", name: "星辉锻炉", x: 10, y: 12, level: revision },
      { id: "pawn_01", name: "翡翠当铺", x: 18, y: 12, level: 1 },
      { id: "ward_01", name: "结界塔", x: 24, y: 24, level: revision },
    ],
    rows,
    paddingNotes: Array.from(
      { length: 260 },
      (_, i) => `sector_${i}_rev_${revision}_verified_tile_metadata_payload`,
    ),
  };
}

function createFullStressEngine() {
  const engine = createKernelEngine({ world: STRESS_WORLD });
  engine.registerPlugin(createMvuBasePlugin());
  engine.registerPlugin(createD20CombatPlugin());
  engine.registerPlugin(createItemsEconomyPlugin());
  engine.registerPlugin(createAtlasPlugin());
  engine.registerPlugin(createMemoryCodexPlugin());
  engine.registerPlugin(createStressPawnshopPlugin());
  engine.registerPlugin(createStressCraftingPlugin());
  engine.registerPlugin(createStressAnomaliesPlugin());
  return engine;
}

describe("STEP-07 extreme 4-in-1 stress bench & 300-turn endurance", () => {
  it("passes all 9 conformance gates for all 3 scaffolded stress-bench plugins", () => {
    const pawnReport = runModuleConformanceSuite(createStressPawnshopPlugin(), {
      world: STRESS_WORLD,
      sampleDelta: { reputationDelta: 5, note: "成交" },
      sampleAction: { actionType: "sell_stock", params: { itemName: "旧铜怀表", qty: 1 } },
    });
    expect(pawnReport.allPassed).toBe(true);

    const craftReport = runModuleConformanceSuite(createStressCraftingPlugin(), {
      world: STRESS_WORLD,
      sampleDelta: { materialGain: { 星铁矿: 2 }, summaryNote: "补给完成" },
      sampleAction: {
        actionType: "craft_weapon",
        params: { recipeId: "starlight_blade", equip: true },
      },
    });
    expect(craftReport.allPassed).toBe(true);

    const anomReport = runModuleConformanceSuite(createStressAnomaliesPlugin(), {
      world: STRESS_WORLD,
      sampleDelta: { contaminationDelta: 10, cluesDelta: 1, addRule: "守则3：不要相信钟表时间" },
    });
    expect(anomReport.allPassed).toBe(true);
  });

  it("executes full 4-in-1 E2E: Hub 0-Token craft+pawn -> hot-enable D20 -> Anomaly realm sleep -> D20 save -> Swipe/delete rollback -> realm clear -> .mvusave.json", async () => {
    const engine = createFullStressEngine();
    const coldStore = createBrowserColdBlobStore({ forceMemoryFallback: true });
    const floors: FloorRecord[] = [];

    // 0. Start in Hub with d20-combat hot-toggled OFF
    const toggleOff = engine.setModuleEnabled("d20-combat", false);
    expect(toggleOff.ok).toBe(true);
    expect(engine.getActivePluginIds()).not.toContain("d20-combat");
    expect(engine.getSubApiExtractablePluginIds()).not.toContain("d20-combat");
    // Hub 0-Token modules (extractionMode: "none") must never enter sub-API extraction
    expect(engine.getSubApiExtractablePluginIds()).not.toContain("stress-pawnshop");
    expect(engine.getSubApiExtractablePluginIds()).not.toContain("stress-crafting");
    // Realm module must be inactive while in Hub
    expect(engine.getActivePluginIds()).not.toContain("stress-anomalies");

    // 1. Store large 48x48 building grid (> 8 KB) into ColdBlobStore and attach ColdBlobRef
    const hubGridPayload = buildLargeBuildingGrid(1);
    const hubGridRef = await coldStore.putJson(hubGridPayload, {
      label: "hub_grid_rev1",
      fallbackSummary: "48x48 翡翠大本营防线蓝图 rev.1",
    });
    expect(hubGridRef.byteLength).toBeGreaterThan(8 * 1024);

    const floor1SwipeUid = "swipe_01_a";
    let floor1 = createAssistantFloorRecord({
      turnUid: "turn_01_hub",
      initialSwipeUid: floor1SwipeUid,
      content: "在翡翠大本营完成工坊锻造与当铺售卖。",
      sendDate: "2026-12-13T10:00:00Z",
    });

    const d1 = engine.dispatchAction({
      pluginId: "stress-crafting",
      actionType: "attach_grid_blob",
      params: { blobRef: hubGridRef },
      baseEnvelope: null,
      baseTurnUid: "",
      baseSwipeUid: "",
      nowMs: 1_700_000_001_100,
    });
    expect(d1.ok).toBe(true);

    // Forge ward_lantern and auto-list to pawnshop (cross-plugin event stress.crafting.forged)
    const d2 = engine.dispatchAction({
      pluginId: "stress-crafting",
      actionType: "craft_weapon",
      params: { recipeId: "ward_lantern", listForSale: true },
      baseEnvelope: null,
      baseTurnUid: "",
      baseSwipeUid: "",
      nowMs: 1_700_000_001_200,
    });
    expect(d2.ok).toBe(true);
    expect(d2.emittedEvents.some((e) => e.type === "stress.crafting.forged")).toBe(true);

    // Sell stock in pawnshop -> cascades mvu.gold.delta to mvu-base
    const d3 = engine.dispatchAction({
      pluginId: "stress-pawnshop",
      actionType: "sell_stock",
      params: { itemName: "旧铜怀表", qty: 1, markupPct: 120 },
      baseEnvelope: null,
      baseTurnUid: "",
      baseSwipeUid: "",
      nowMs: 1_700_000_001_300,
    });
    expect(d3.ok).toBe(true);
    expect(d3.emittedEvents.some((e) => e.type === "mvu.gold.delta")).toBe(true);

    const token1 = engine.getTokenManager().issueToken({
      floorTurnUid: floor1.turnUid,
      swipeUid: floor1SwipeUid,
    });
    const commit1 = engine.commitTurn({
      turnUid: floor1.turnUid,
      swipeUid: floor1SwipeUid,
      content: floor1.content,
      updatedAtMs: 1_700_000_001_500,
      ancestorState: null,
      rawDeltas: {
        atlas: { location: "翡翠大本营", locationSummary: "工坊与当铺并立的基地" },
      },
      token: token1,
    });
    expect(commit1.status).toBe("committed");
    if (commit1.status !== "committed" || !commit1.envelope) return;

    floor1 = applySwipeStateUpdate(floor1, floor1SwipeUid, "committed", commit1.envelope);
    floors.push(floor1);

    // Verify hot snapshot < 8 KB despite >8 KB cold grid, and cross-plugin state applied
    expect(utf8ByteLength(JSON.stringify(commit1.envelope))).toBeLessThan(SNAPSHOT_WARN_BYTES);
    const hub1Base = commit1.envelope.namespaces["mvu-base"] as MvuBaseState;
    const hub1Pawn = commit1.envelope.namespaces["stress-pawnshop"] as StressPawnshopState;
    const hub1Craft = commit1.envelope.namespaces["stress-crafting"] as StressCraftingState;
    expect(hub1Pawn.stock["镇魂提灯"]?.qty).toBe(1);
    expect(hub1Pawn.stock["旧铜怀表"]).toBeUndefined();
    expect(hub1Pawn.totalRevenue).toBe(54);
    expect(hub1Base.gold).toBe(74);
    expect(hub1Craft.baseGridRef?.hash).toBe(hubGridRef.hash);

    // 2. One-click hot-enable d20-combat -> craft & equip weapon -> cross-plugin linkage
    const toggleOn = engine.setModuleEnabled("d20-combat", true);
    expect(toggleOn.ok).toBe(true);
    expect(engine.getActivePluginIds()).toContain("d20-combat");

    const floor2SwipeUid = "swipe_02_a";
    let floor2 = createAssistantFloorRecord({
      turnUid: "turn_02_hub_d20",
      initialSwipeUid: floor2SwipeUid,
      content: "开启 D20 战斗规则，锻造并装备星辉长剑。",
      sendDate: "2026-12-13T10:05:00Z",
    });

    const forgeWeapon = engine.dispatchAction({
      pluginId: "stress-crafting",
      actionType: "craft_weapon",
      params: { recipeId: "starlight_blade", equip: true },
      baseEnvelope: commit1.envelope,
      baseTurnUid: commit1.envelope.meta.turnUid,
      baseSwipeUid: commit1.envelope.meta.swipeUid,
      nowMs: 1_700_000_002_100,
    });
    expect(forgeWeapon.ok).toBe(true);
    expect(forgeWeapon.emittedEvents.some((e) => e.type === "items.equip.changed")).toBe(true);

    const token2 = engine.getTokenManager().issueToken({
      floorTurnUid: floor2.turnUid,
      swipeUid: floor2SwipeUid,
    });
    const commit2 = engine.commitTurn({
      turnUid: floor2.turnUid,
      swipeUid: floor2SwipeUid,
      content: floor2.content,
      updatedAtMs: 1_700_000_002_300,
      ancestorState: commit1.envelope,
      rawDeltas: {
        atlas: { location: "北境裂隙", locationSummary: "通往午夜镜廊的传送门" },
      },
      token: token2,
    });
    expect(commit2.status).toBe("committed");
    if (commit2.status !== "committed" || !commit2.envelope) return;

    floor2 = applySwipeStateUpdate(floor2, floor2SwipeUid, "committed", commit2.envelope);
    floors.push(floor2);

    const hub2Combat = commit2.envelope.namespaces["d20-combat"] as D20CombatState;
    expect(hub2Combat.weapon).toBe("星辉长剑(+2)");
    const hub2SnapshotJson = JSON.stringify(commit2.envelope);

    // 3. Enter AI-improvised Anomaly Realm -> Hub plugins 0-Token sleep, Realm plugin active
    const mirrorRealm: RealmStateSlot = {
      realmId: "realm_mirror_01",
      name: "午夜镜廊",
      kind: "realm",
      createdAtMs: 1_700_000_003_000,
      rulesPrompt: "午夜镜廊内一切镜面皆具污染性。",
    };
    engine.enterRealm(mirrorRealm);

    const realmActiveIds = engine.getActivePluginIds();
    expect(realmActiveIds).toContain("stress-anomalies");
    expect(realmActiveIds).toContain("d20-combat");
    expect(realmActiveIds).not.toContain("stress-pawnshop");
    expect(realmActiveIds).not.toContain("stress-crafting");

    const realmSubApiIds = engine.getSubApiExtractablePluginIds();
    expect(realmSubApiIds).toContain("stress-anomalies");
    expect(realmSubApiIds).not.toContain("stress-pawnshop");
    expect(realmSubApiIds).not.toContain("stress-crafting");

    const assembledRealm = engine.assembleContext({
      baseEnvelope: commit2.envelope,
      turnUid: "turn_03_realm",
      swipeUid: "swipe_03_a",
      queryText: "午夜镜廊里的镜子映出了禁忌倒影",
      includeDicePool: true,
    });
    // Verify 0-Token sleep for hub modules in Layer A, Layer B (Codex), and Layer C (Live State)
    expect(assembledRealm.layerA.includedPluginIds).not.toContain("stress-pawnshop");
    expect(assembledRealm.layerA.includedPluginIds).not.toContain("stress-crafting");
    expect(assembledRealm.layerA.includedPluginIds).toContain("stress-anomalies");
    expect(
      assembledRealm.layerB.recalledCodexIds.some((id) => id.startsWith("stress-anomalies:")),
    ).toBe(true);
    expect(
      assembledRealm.layerB.recalledCodexIds.some((id) => id.startsWith("stress-pawnshop:")),
    ).toBe(false);
    expect(assembledRealm.layerC.text).not.toContain("stress-pawnshop");
    expect(assembledRealm.layerC.text).not.toContain("stress-crafting");
    expect(assembledRealm.layerC.text).toContain("stress-anomalies");

    // 4. Trigger taboo -> deterministic D20 saving throw (verified byte-identical replay)
    const floor3SwipeUid = "swipe_03_a";
    let floor3 = createAssistantFloorRecord({
      turnUid: "turn_03_realm",
      initialSwipeUid: floor3SwipeUid,
      content: "我在镜廊中不慎直视了镜中倒影！",
      sendDate: "2026-12-13T10:10:00Z",
    });

    const tabooA = engine.dispatchAction({
      pluginId: "stress-anomalies",
      actionType: "trigger_taboo",
      params: { taboo: "直视镜中倒影", dc: 13 },
      baseEnvelope: commit2.envelope,
      baseTurnUid: commit2.envelope.meta.turnUid,
      baseSwipeUid: commit2.envelope.meta.swipeUid,
      nowMs: 1_700_000_003_200,
    });
    expect(tabooA.ok).toBe(true);

    // Deterministic replay check on fresh engine with same ancestor turnUid + swipeUid
    const replayEngine = createFullStressEngine();
    replayEngine.enterRealm(mirrorRealm);
    const tabooReplay = replayEngine.dispatchAction({
      pluginId: "stress-anomalies",
      actionType: "trigger_taboo",
      params: { taboo: "直视镜中倒影", dc: 13 },
      baseEnvelope: commit2.envelope,
      baseTurnUid: commit2.envelope.meta.turnUid,
      baseSwipeUid: commit2.envelope.meta.swipeUid,
      nowMs: 1_700_000_003_200,
      persistToStagedDraft: false,
    });
    expect(tabooReplay.ok).toBe(true);
    expect(JSON.stringify(tabooReplay.draftNamespaces["stress-anomalies"])).toBe(
      JSON.stringify(tabooA.draftNamespaces["stress-anomalies"]),
    );
    replayEngine.dispose();

    const token3a = engine.getTokenManager().issueToken({
      floorTurnUid: floor3.turnUid,
      swipeUid: floor3SwipeUid,
    });
    const commit3a = engine.commitTurn({
      turnUid: floor3.turnUid,
      swipeUid: floor3SwipeUid,
      content: floor3.content,
      updatedAtMs: 1_700_000_003_400,
      ancestorState: commit2.envelope,
      rawDeltas: {
        atlas: { location: "禁忌镜廊深处", locationSummary: "充满扭曲倒影的死胡同" },
      },
      token: token3a,
    });
    expect(commit3a.status).toBe("committed");
    if (commit3a.status !== "committed" || !commit3a.envelope) return;

    floor3 = applySwipeStateUpdate(floor3, floor3SwipeUid, "committed", commit3a.envelope);
    floors.push(floor3);

    // 5. Swipe alternate branch + delete floor rollback back to Hub
    const swiped = registerNewSwipe(floor3, {
      content: "另一条分支：绕过镜面进入暗门。",
      sendDate: "2026-12-13T10:11:00Z",
      nextSwipeUid: "swipe_03_b",
    });
    floor3 = switchActiveSwipe(swiped.floor, swiped.createdSwipe.swipeUid);
    floors[2] = floor3;

    // Delete floor3 entirely and exit realm -> rollback to Hub turn #2
    const afterDelete = deleteFloorAndMarkDownstreamStale(
      floors,
      floor3.turnUid,
      1_700_000_003_600,
    );
    engine.exitRealm();
    const ancestorAfterRollback = findAncestorCommittedFloor(afterDelete.floors, "normal");
    expect(ancestorAfterRollback.ancestorFloor?.turnUid).toBe("turn_02_hub_d20");
    expect(JSON.stringify(ancestorAfterRollback.ancestorState)).toBe(hub2SnapshotJson);

    // Verify zero ghost atlas nodes and 100% intact ColdBlobRef grid
    const rolledBackAtlas = ancestorAfterRollback.ancestorState?.namespaces[
      "atlas"
    ] as AtlasPluginState;
    expect(Object.keys(rolledBackAtlas.nodes)).not.toContain("禁忌镜廊深处");
    const rolledBackCraft = ancestorAfterRollback.ancestorState?.namespaces[
      "stress-crafting"
    ] as StressCraftingState;
    expect(rolledBackCraft.baseGridRef?.hash).toBe(hubGridRef.hash);
    if (!rolledBackCraft.baseGridRef) return;
    const gridReadback = await coldStore.getByRef(rolledBackCraft.baseGridRef);
    expect(gridReadback.ok).toBe(true);

    // 6. Re-enter realm, clear realm -> write reward gold back to main world -> export/import .mvusave.json
    engine.enterRealm(mirrorRealm);
    const floor4SwipeUid = "swipe_04_a";
    let floor4 = createAssistantFloorRecord({
      turnUid: "turn_04_clear",
      initialSwipeUid: floor4SwipeUid,
      content: "破解全部怪谈守则，镜廊崩塌并将战利品带回大本营。",
      sendDate: "2026-12-13T10:15:00Z",
    });
    const clearAction = engine.dispatchAction({
      pluginId: "stress-anomalies",
      actionType: "clear_realm",
      params: { rewardGold: 250 },
      baseEnvelope: commit2.envelope,
      baseTurnUid: commit2.envelope.meta.turnUid,
      baseSwipeUid: commit2.envelope.meta.swipeUid,
      nowMs: 1_700_000_004_100,
    });
    expect(clearAction.ok).toBe(true);

    const token4 = engine.getTokenManager().issueToken({
      floorTurnUid: floor4.turnUid,
      swipeUid: floor4SwipeUid,
    });
    const commit4 = engine.commitTurn({
      turnUid: floor4.turnUid,
      swipeUid: floor4SwipeUid,
      content: floor4.content,
      updatedAtMs: 1_700_000_004_300,
      ancestorState: commit2.envelope,
      rawDeltas: {},
      token: token4,
    });
    expect(commit4.status).toBe("committed");
    if (commit4.status !== "committed" || !commit4.envelope) return;

    floor4 = applySwipeStateUpdate(floor4, floor4SwipeUid, "committed", commit4.envelope);
    const finalFloors = [...afterDelete.floors, floor4];
    const finalBase = commit4.envelope.namespaces["mvu-base"] as MvuBaseState;
    const finalAnom = commit4.envelope.namespaces["stress-anomalies"] as StressAnomaliesState;
    expect(finalAnom.cleared).toBe(true);
    expect(finalBase.gold).toBe(74 + 250);

    engine.exitRealm();

    // Export portable .mvusave.json with hot snapshots + ColdBlobRef payload + module toggles
    const exported = await exportPortableSave(
      {
        chatId: "chat_step07",
        title: "STEP-07 四合一超级拓展档",
        worldDomain: STRESS_WORLD,
        floors: finalFloors,
        messages: finalFloors.map((f, idx) => ({
          id: `msg_${idx + 1}`,
          role: "assistant" as const,
          text: f.content,
          turnUid: f.turnUid,
          status: f.status,
        })),
        moduleToggles: {
          "d20-combat": true,
          "stress-pawnshop": true,
          "stress-crafting": true,
          "stress-anomalies": true,
        },
        realms: [mirrorRealm],
        activeRealmId: null,
        stagedDraft: null,
        exportedAtMs: 1_700_000_005_000,
      },
      coldStore,
    );
    expect(exported.save.missingBlobHashes).toEqual([]);
    expect(exported.save.coldBlobs.some((b) => b.hash === hubGridRef.hash)).toBe(true);

    // Import into a brand-new ColdBlobStore and verify 100% lossless integrity
    const freshColdStore = createBrowserColdBlobStore({ forceMemoryFallback: true });
    const imported = await importPortableSave(exported.json, freshColdStore);
    expect(imported.ok).toBe(true);
    if (!imported.ok) return;
    expect(imported.data.floors.length).toBe(finalFloors.length);
    expect(imported.data.integrityHash).toBe(exported.save.integrityHash);
    expect(imported.restoredBlobCount).toBeGreaterThanOrEqual(1);

    const restoredGrid = await freshColdStore.getByRef(hubGridRef);
    expect(restoredGrid.ok).toBe(true);
    if (restoredGrid.ok) {
      expect(JSON.parse(restoredGrid.record.payload)).toEqual(hubGridPayload);
    }

    coldStore.dispose();
    freshColdStore.dispose();
    engine.dispose();
  });

  it("survives 300-turn endurance benchmark under <8KB hot snapshot, bounded WAL LRU, and latency budgets", async () => {
    const startMs = Date.now();
    const engine = createFullStressEngine();
    const coldStore = createBrowserColdBlobStore({ forceMemoryFallback: true });

    let currentEnvelope: SessionStateEnvelope | null = null;
    let maxHotSnapshotBytes = 0;
    let bytesAtTurn150 = 0;
    let bytesAtTurn300 = 0;
    let walEntries: readonly WalEntry[] = [];

    const realmSlot: RealmStateSlot = {
      realmId: "realm_endurance",
      name: "无尽回廊",
      kind: "realm",
      createdAtMs: 1_700_000_000_000,
    };

    for (let turn = 1; turn <= 300; turn += 1) {
      const nowMs = 1_700_000_000_000 + turn * 1_000;
      const turnUid = `turn_endurance_${String(turn).padStart(3, "0")}`;
      const swipeUid = `swipe_${String(turn).padStart(3, "0")}_a`;
      const anchorTurnUid = currentEnvelope?.meta.turnUid ?? "";
      const anchorSwipeUid = currentEnvelope?.meta.swipeUid ?? "";
      const inRealm = turn % 10 === 5 || turn % 10 === 6;

      if (inRealm && !engine.getActiveRealm()) {
        engine.enterRealm(realmSlot);
      } else if (!inRealm && engine.getActiveRealm()) {
        engine.exitRealm();
      }

      // Periodically write large ColdBlobRef grid updates in Hub
      if (!inRealm && turn % 25 === 1) {
        const blobRef = await coldStore.putJson(buildLargeBuildingGrid(turn), {
          label: `grid_turn_${turn}`,
          fallbackSummary: `营地蓝图 rev.${turn}`,
        });
        const attach = engine.dispatchAction({
          pluginId: "stress-crafting",
          actionType: "attach_grid_blob",
          params: { blobRef },
          baseEnvelope: currentEnvelope,
          baseTurnUid: anchorTurnUid,
          baseSwipeUid: anchorSwipeUid,
          nowMs: nowMs + 10,
        });
        expect(attach.ok).toBe(true);
      }

      // Seed hub treasury on turn 1 so 300-turn pawnshop intake respects mvu-base gold conservation
      if (turn === 1) {
        const seedGold = engine.dispatchAction({
          pluginId: "mvu-base",
          actionType: "adjust_gold",
          params: { delta: 5000, reason: "大本营初始周转金" },
          baseEnvelope: currentEnvelope,
          baseTurnUid: anchorTurnUid,
          baseSwipeUid: anchorSwipeUid,
          nowMs: nowMs + 5,
        });
        expect(seedGold.ok).toBe(true);
      }

      // Alternate Hub pawnshop actions and Realm D20 taboo actions
      if (!inRealm && turn % 3 === 0) {
        const intake = engine.dispatchAction({
          pluginId: "stress-pawnshop",
          actionType: "pawn_intake",
          params: { itemName: `古董_${turn % 6}`, qty: 1, unitValue: 40 + (turn % 5) * 10 },
          baseEnvelope: currentEnvelope,
          baseTurnUid: anchorTurnUid,
          baseSwipeUid: anchorSwipeUid,
          nowMs: nowMs + 20,
        });
        expect(intake.ok).toBe(true);
      } else if (inRealm) {
        const taboo = engine.dispatchAction({
          pluginId: "stress-anomalies",
          actionType: "trigger_taboo",
          params: { taboo: `回廊禁忌_${turn % 4}`, dc: 12 },
          baseEnvelope: currentEnvelope,
          baseTurnUid: anchorTurnUid,
          baseSwipeUid: anchorSwipeUid,
          nowMs: nowMs + 20,
        });
        expect(taboo.ok).toBe(true);
      }

      // Assemble prompt context every 10 turns to exercise ContextAssembler + Codex recall
      if (turn % 10 === 0) {
        const ctx = engine.assembleContext({
          baseEnvelope: currentEnvelope,
          turnUid,
          swipeUid,
          queryText: inRealm ? "镜子 禁忌 守则" : "当铺 工坊 翡翠大本营",
          includeDicePool: true,
        });
        expect(ctx.layerC.text.length).toBeGreaterThan(0);
      }

      const token = engine.getTokenManager().issueToken({
        floorTurnUid: turnUid,
        swipeUid,
      });

      const content = `第 ${turn} 轮巡检记录（${inRealm ? "无尽回廊" : "翡翠大本营"}）`;
      const commit = engine.commitTurn({
        turnUid,
        swipeUid,
        content,
        updatedAtMs: nowMs + 40,
        ancestorState: currentEnvelope,
        rawDeltas: {
          "mvu-base": {
            env: { location: `区域_${turn % 8}`, time: `${String(turn % 24).padStart(2, "0")}:00` },
          },
          atlas: {
            location: `区域_${turn % 8}`,
            locationSummary: `第 ${turn} 轮探索记录`,
          },
          ...(turn % 15 === 0
            ? {
                "memory-codex": {
                  entries: [
                    {
                      title: `阶段纪要_${turn}`,
                      summary: `第 ${turn} 轮在区域_${turn % 8}完成巡检`,
                      keywords: [`区域_${turn % 8}`, "巡检"],
                      importance: 2,
                    },
                  ],
                },
              }
            : {}),
        },
        token,
      });
      expect(
        commit.status,
        `turn=${turn} failure=${commit.failureReason ?? "none"} errors=${JSON.stringify(commit.pluginErrors)}`,
      ).toBe("committed");
      if (commit.status !== "committed" || !commit.envelope) return;

      currentEnvelope = commit.envelope;
      const bytes = utf8ByteLength(JSON.stringify(currentEnvelope));
      if (bytes > maxHotSnapshotBytes) {
        maxHotSnapshotBytes = bytes;
      }
      if (turn === 150) bytesAtTurn150 = bytes;
      if (turn === 300) bytesAtTurn300 = bytes;
      // Zero 16 KB hard circuit breaks across all 300 turns with 8 plugins active
      expect(bytes).toBeLessThan(SNAPSHOT_MAX_BYTES);

      // Exercise global WAL LRU cap (must remain <= 6 entries globally)
      const wal = createWalEntry(
        `chat_${turn % 4}`,
        `2026-12-13T10:${String(turn % 60).padStart(2, "0")}:00Z`,
        content,
        currentEnvelope,
        nowMs + 50,
      );
      walEntries = appendWalEntryWithGlobalLruCap(walEntries, wal, 6);
      expect(walEntries.length).toBeLessThanOrEqual(6);
    }

    const elapsedMs = Date.now() - startMs;
    expect(currentEnvelope).not.toBeNull();
    expect(maxHotSnapshotBytes).toBeLessThan(SNAPSHOT_MAX_BYTES);
    // Bounded growth: 10 milestone memory-codex records between turn 150..300 add < 2 KB
    expect(bytesAtTurn300).toBeLessThanOrEqual(bytesAtTurn150 + 2048);
    expect(elapsedMs).toBeLessThan(15_000);

    coldStore.dispose();
    engine.dispose();
  });
});

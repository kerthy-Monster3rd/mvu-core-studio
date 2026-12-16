import { afterEach, describe, expect, it, vi } from "vitest";
import type { FloorRecord, RealmStateSlot, StagedDraftState } from "@mvu/protocol";
import {
  collectColdBlobRefs,
  computeColdBlobHash,
  createBrowserColdBlobStore,
  exportPortableSave,
  importPortableSave,
} from "./coldBlobStore.js";

describe("@mvu/ui ColdBlobStore & .mvusave.json portable save", () => {
  it("stores, verifies, and retrieves content-addressed cold blobs with deterministic hashes", async () => {
    const store = createBrowserColdBlobStore({ forceMemoryFallback: true });
    expect(store.getBackend()).toBe("memory");

    const gridPayload = { width: 16, height: 16, cells: ["forest", "ruins", "camp"] };
    const ref = await store.putJson(gridPayload, {
      label: "Base Grid",
      fallbackSummary: "16x16 Base Grid (3 tiles)",
    });

    expect(ref.__coldBlob).toBe(true);
    expect(ref.mimeType).toBe("application/json");
    expect(ref.hash).toBe(computeColdBlobHash(JSON.stringify(gridPayload), "application/json"));

    const read = await store.getByRef(ref);
    expect(read.ok).toBe(true);
    if (read.ok) {
      expect(JSON.parse(read.record.payload)).toEqual(gridPayload);
    }

    const hashes = await store.listHashes();
    expect(hashes).toEqual([ref.hash]);

    await store.delete(ref.hash);
    const missing = await store.getByRef(ref);
    expect(missing.ok).toBe(false);
    if (!missing.ok) {
      expect(missing.reason).toBe("MISSING");
      expect(missing.fallbackSummary).toBe("16x16 Base Grid (3 tiles)");
    }

    store.dispose();
  });

  it("exports and imports .mvusave.json losslessly across sessions and detects tampering or missing blobs", async () => {
    const storeA = createBrowserColdBlobStore({ forceMemoryFallback: true });
    const mapBlobRef = await storeA.putJson(
      {
        nodes: [
          { id: "hub", x: 0, y: 0 },
          { id: "crypt", x: 1, y: 0 },
        ],
      },
      { label: "Atlas Grid", fallbackSummary: "Atlas 2 nodes" },
    );
    const missingRef = {
      __coldBlob: true as const,
      hash: "cb_deadbeef_99",
      byteLength: 99,
      mimeType: "application/json",
      label: "Missing Chunk",
      fallbackSummary: "Missing Chunk fallback",
    };

    const floors: FloorRecord[] = [
      {
        turnUid: "turn_1",
        role: "assistant",
        status: "committed",
        content: "You arrive at Sunspire Keep.",
        activeSwipeUid: "swipe_turn_1_0",
        sendDate: "2026-12-13T12:00:00Z",
        state: {
          meta: {
            turnUid: "turn_1",
            swipeUid: "swipe_turn_1_0",
            contentFingerprint: "fp_1",
            status: "committed",
            updatedAtMs: 1000,
            schemaVersions: { "mvu-base": 1 },
          },
          namespaces: {
            "mvu-base": { hp: 95, coldMap: mapBlobRef, missingRef },
          },
        },
      },
    ];

    const realms: RealmStateSlot[] = [
      {
        realmId: "realm_fog",
        name: "黑雾怪谈",
        kind: "realm",
        createdAtMs: 1200,
        rulesPrompt: "切勿直视黑雾中的红灯",
      },
    ];

    const stagedDraft: StagedDraftState = {
      baseTurnUid: "turn_1",
      baseSwipeUid: "swipe_turn_1_0",
      actionSeq: 1,
      updatedAtMs: 1500,
      activeRealmId: "realm_fog",
      logicalClock: { turn: 1, elapsedHours: 1, elapsedMinutes: 15 },
      draftNamespaces: { "mvu-base": { hp: 100, coldMap: mapBlobRef } },
      pendingFacts: [
        {
          factId: "fact_1",
          seq: 1,
          pluginId: "items-economy",
          actionType: "use_potion",
          summary: "使用了回复药水",
          createdAtMs: 1500,
        },
      ],
    };

    const refs = collectColdBlobRefs({ floors, stagedDraft });
    expect(refs.map((r) => r.hash)).toEqual([mapBlobRef.hash, missingRef.hash]);

    const exported = await exportPortableSave(
      {
        chatId: "chat-portable-1",
        title: "晨曦遗迹",
        worldDomain: { worldId: "w1", characterId: "c1", loreEntries: ["Lore A"] },
        floors,
        messages: [
          {
            id: "m1",
            role: "assistant",
            text: "You arrive at Sunspire Keep.",
            turnUid: "turn_1",
            status: "committed",
          },
        ],
        moduleToggles: { "mvu-base": true, "d20-combat": false },
        realms,
        activeRealmId: "realm_fog",
        stagedDraft,
        exportedAtMs: 2000,
      },
      storeA,
    );

    expect(exported.embeddedBlobCount).toBe(1);
    expect(exported.missingBlobHashes).toEqual([missingRef.hash]);

    // Import into a brand-new ColdBlobStore (cross-session restore)
    const storeB = createBrowserColdBlobStore({ forceMemoryFallback: true });
    const imported = await importPortableSave(exported.json, storeB);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.restoredBlobCount).toBe(1);
      expect(imported.missingBlobHashes).toEqual([missingRef.hash]);
      expect(imported.warnings.length).toBeGreaterThanOrEqual(1);
      expect(imported.data.moduleToggles).toEqual({ "mvu-base": true, "d20-combat": false });
      expect(imported.data.activeRealmId).toBe("realm_fog");
      expect(imported.data.stagedDraft?.pendingFacts).toHaveLength(1);
    }

    const restoredBlob = await storeB.getByRef(mapBlobRef);
    expect(restoredBlob.ok).toBe(true);

    // Tampering with JSON must be rejected by integrityHash verification
    const tamperedJson = exported.json.replace("晨曦遗迹", "被篡改标题");
    const tamperedResult = await importPortableSave(tamperedJson, storeB);
    expect(tamperedResult.ok).toBe(false);
    if (!tamperedResult.ok) {
      expect(tamperedResult.reason).toBe("INTEGRITY_MISMATCH");
    }

    storeA.dispose();
    storeB.dispose();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("falls back to memory backend when IndexedDB open fails and supports has/delete/dispose", async () => {
    vi.stubGlobal("indexedDB", {
      open: () => {
        const req: {
          onerror: (() => void) | null;
          onsuccess: (() => void) | null;
          onupgradeneeded: (() => void) | null;
          error: Error;
        } = {
          onerror: null,
          onsuccess: null,
          onupgradeneeded: null,
          error: new Error("IDB blocked"),
        };
        queueMicrotask(() => req.onerror?.());
        return req;
      },
    });

    const store = createBrowserColdBlobStore({ dbName: "test_fallback_db" });
    expect(store.getBackend()).toBe("indexeddb");

    const ref = await store.put("raw-text-payload", { mimeType: "text/plain", label: "Note" });
    expect(store.getBackend()).toBe("memory");
    expect(await store.has(ref.hash)).toBe(true);
    expect((await store.get(ref.hash))?.payload).toBe("raw-text-payload");
    expect(await store.listHashes()).toEqual([ref.hash]);

    await expect(store.putJson(undefined)).rejects.toThrow(TypeError);

    await store.delete(ref.hash);
    expect(await store.has(ref.hash)).toBe(false);
    expect(await store.get(ref.hash)).toBeNull();

    // Re-add and verify dispose clears memory store
    const ref2 = await store.put("ephemeral");
    expect(await store.has(ref2.hash)).toBe(true);
    store.dispose();
    expect(await store.listHashes()).toEqual([]);
  });

  it("detects HASH_MISMATCH on corrupt cold blobs from IndexedDB and returns fallbackSummary", async () => {
    const fakeIdbRecords = new Map<string, Record<string, unknown>>();
    const makeReq = <T>(resolver: () => T) => {
      const req: {
        result: T | undefined;
        error: Error | null;
        onsuccess: (() => void) | null;
        onerror: (() => void) | null;
      } = {
        result: undefined,
        error: null,
        onsuccess: null,
        onerror: null,
      };
      queueMicrotask(() => {
        req.result = resolver();
        req.onsuccess?.();
      });
      return req;
    };

    const fakeDb = {
      objectStoreNames: { contains: () => true },
      createObjectStore: () => undefined,
      close: () => undefined,
      transaction: () => ({
        objectStore: () => ({
          put: (rec: Record<string, unknown>) =>
            makeReq(() => {
              fakeIdbRecords.set(String(rec.hash), rec);
              return undefined;
            }),
          get: (hash: string) => makeReq(() => fakeIdbRecords.get(hash)),
          delete: (hash: string) =>
            makeReq(() => {
              fakeIdbRecords.delete(hash);
              return undefined;
            }),
          getAllKeys: () => makeReq(() => [...fakeIdbRecords.keys()]),
        }),
      }),
    };

    vi.stubGlobal("indexedDB", {
      open: () => {
        const req: {
          result: typeof fakeDb;
          onsuccess: (() => void) | null;
          onerror: (() => void) | null;
          onupgradeneeded: (() => void) | null;
        } = {
          result: fakeDb,
          onsuccess: null,
          onerror: null,
          onupgradeneeded: null,
        };
        queueMicrotask(() => req.onsuccess?.());
        return req;
      },
    });

    const store = createBrowserColdBlobStore({ dbName: "test_corrupt_idb" });
    const ref = await store.putJson({ hp: 100 }, { label: "Stats", fallbackSummary: "HP 100" });
    expect(store.getBackend()).toBe("indexeddb");

    // Corrupt stored payload in-place so recomputed hash no longer matches ref.hash
    const stored = fakeIdbRecords.get(ref.hash);
    if (stored) {
      fakeIdbRecords.set(ref.hash, { ...stored, payload: '{"hp":9999}' });
    }

    const read = await store.getByRef(ref);
    expect(read.ok).toBe(false);
    if (!read.ok) {
      expect(read.reason).toBe("HASH_MISMATCH");
      expect(read.fallbackSummary).toBe("HP 100");
    }

    expect(await store.listHashes()).toEqual([ref.hash]);
    await store.delete(ref.hash);
    expect(await store.listHashes()).toEqual([]);
    store.dispose();
  });

  it("rejects malformed portable saves and degrades corrupted embedded blobs gracefully", async () => {
    expect((await importPortableSave("{not-valid-json")).ok).toBe(false);
    const badFormat = await importPortableSave({ format: "wrong" });
    expect(badFormat.ok).toBe(false);
    if (!badFormat.ok) expect(badFormat.reason).toBe("INVALID_FORMAT");

    const badVersion = await importPortableSave({
      format: "mvu-portable-save",
      schemaVersion: 99,
    });
    expect(badVersion.ok).toBe(false);
    if (!badVersion.ok) expect(badVersion.reason).toBe("UNSUPPORTED_VERSION");

    const badToggles = await importPortableSave({
      format: "mvu-portable-save",
      schemaVersion: 1,
      chatId: "c1",
      title: "t1",
      exportedAtMs: 1,
      worldDomain: { worldId: "w", characterId: "c", loreEntries: [] },
      floors: [],
      messages: [],
      moduleToggles: { a: "not-bool" },
      realms: [],
      activeRealmId: null,
      stagedDraft: null,
      coldBlobs: [],
      missingBlobHashes: [],
      integrityHash: "x",
    });
    expect(badToggles.ok).toBe(false);
    if (!badToggles.ok) expect(badToggles.reason).toBe("INVALID_FORMAT");

    // Export without coldBlobStore records all referenced blobs as missing
    const store = createBrowserColdBlobStore({ forceMemoryFallback: true });
    const ref = await store.put("abc", { label: "BlobA" });
    const exportedNoStore = await exportPortableSave({
      chatId: "c-missing",
      title: "NoStore",
      worldDomain: { worldId: "w", characterId: "c", loreEntries: [] },
      floors: [
        {
          turnUid: "t1",
          role: "assistant",
          status: "committed",
          content: "hi",
          state: {
            meta: {
              turnUid: "t1",
              swipeUid: "s1",
              contentFingerprint: "fp",
              status: "committed",
              updatedAtMs: 1,
              schemaVersions: {},
            },
            namespaces: { test: { ref } },
          },
        },
      ],
      messages: [],
      moduleToggles: {},
      exportedAtMs: 10,
    });
    expect(exportedNoStore.embeddedBlobCount).toBe(0);
    expect(exportedNoStore.missingBlobHashes).toEqual([ref.hash]);

    // collectColdBlobRefs stops at depth > 32 without overflowing
    let deep: Record<string, unknown> = { leaf: ref };
    for (let i = 0; i < 40; i++) {
      deep = { child: deep };
    }
    expect(collectColdBlobRefs(deep)).toEqual([]);
    store.dispose();
  });
});

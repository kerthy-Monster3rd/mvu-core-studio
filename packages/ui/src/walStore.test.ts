import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { HostMessageSnapshot, SessionStateEnvelope, WalEntry } from "@mvu/protocol";
import { computeContentFingerprint, createWalEntry } from "@mvu/kernel";
import {
  WAL_IDB_DB_NAME,
  WAL_IDB_STORE_NAME,
  WAL_LOCALSTORAGE_KEY,
  createBrowserWalStore,
} from "./walStore.js";

function makeWalEntry(chatId: string, seq: number, content?: string): WalEntry {
  const text = content ?? `story ${chatId} turn_${seq}`;
  const envelope: SessionStateEnvelope = {
    meta: {
      turnUid: `turn_${chatId}_${seq}`,
      swipeUid: `swipe_${chatId}_${seq}_0`,
      contentFingerprint: computeContentFingerprint(text),
      status: "committed",
      updatedAtMs: 1_000 * seq,
      schemaVersions: { "core-stats-ref": 2 },
    },
    namespaces: {
      "core-stats-ref": { hp: 100 - seq },
    },
  };
  return createWalEntry(
    chatId,
    `2026-12-15T00:00:${String(seq).padStart(2, "0")}Z`,
    text,
    envelope,
    1_000 * seq,
  );
}

class MockStorage {
  readonly data = new Map<string, string>();
  throwOnGet: Error | null = null;
  throwOnSet: Error | null = null;

  getItem(key: string): string | null {
    if (this.throwOnGet) throw this.throwOnGet;
    return this.data.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    if (this.throwOnSet) throw this.throwOnSet;
    this.data.set(key, value);
  }

  removeItem(key: string): void {
    this.data.delete(key);
  }

  clear(): void {
    this.data.clear();
  }
}

interface MockIdbRequest<T> {
  result: T | undefined;
  error: Error | null;
  onsuccess: (() => void) | null;
  onerror: (() => void) | null;
}

interface MockIdbOpenRequest extends MockIdbRequest<MockIdbDatabase> {
  onupgradeneeded: (() => void) | null;
}

interface MockIdbFailureFlags {
  failOpen: boolean;
  failOpenNullError: boolean;
  failGet: boolean;
  failGetNullError: boolean;
  failPut: boolean;
  failPutNullError: boolean;
  failDelete: boolean;
  failDeleteNullError: boolean;
}

class MockIdbObjectStore {
  private readonly records: Map<string, unknown>;
  private readonly flags: MockIdbFailureFlags;

  constructor(records: Map<string, unknown>, flags: MockIdbFailureFlags) {
    this.records = records;
    this.flags = flags;
  }

  get(key: string): MockIdbRequest<unknown> {
    const req: MockIdbRequest<unknown> = {
      result: undefined,
      error: null,
      onsuccess: null,
      onerror: null,
    };
    queueMicrotask(() => {
      if (this.flags.failGet) {
        req.error = this.flags.failGetNullError ? null : new Error("Simulated IDB get failure");
        req.onerror?.();
        return;
      }
      req.result = this.records.get(key);
      req.onsuccess?.();
    });
    return req;
  }

  put(value: {
    readonly chatId: string;
    readonly entries: readonly WalEntry[];
  }): MockIdbRequest<undefined> {
    const req: MockIdbRequest<undefined> = {
      result: undefined,
      error: null,
      onsuccess: null,
      onerror: null,
    };
    queueMicrotask(() => {
      if (this.flags.failPut) {
        req.error = this.flags.failPutNullError ? null : new Error("Simulated IDB put failure");
        req.onerror?.();
        return;
      }
      this.records.set(value.chatId, value);
      req.onsuccess?.();
    });
    return req;
  }

  delete(key: string): MockIdbRequest<undefined> {
    const req: MockIdbRequest<undefined> = {
      result: undefined,
      error: null,
      onsuccess: null,
      onerror: null,
    };
    queueMicrotask(() => {
      if (this.flags.failDelete) {
        req.error = this.flags.failDeleteNullError
          ? null
          : new Error("Simulated IDB delete failure");
        req.onerror?.();
        return;
      }
      this.records.delete(key);
      req.onsuccess?.();
    });
    return req;
  }
}

class MockIdbDatabase {
  readonly stores = new Map<string, Map<string, unknown>>();
  readonly flags: MockIdbFailureFlags;
  closeCount = 0;
  createStoreCalls = 0;

  readonly objectStoreNames = {
    contains: (name: string): boolean => this.stores.has(name),
  };

  constructor(flags: MockIdbFailureFlags) {
    this.flags = flags;
  }

  createObjectStore(name: string): MockIdbObjectStore {
    this.createStoreCalls += 1;
    const records = new Map<string, unknown>();
    this.stores.set(name, records);
    return new MockIdbObjectStore(records, this.flags);
  }

  transaction(storeName: string): { readonly objectStore: (name: string) => MockIdbObjectStore } {
    return {
      objectStore: (name: string): MockIdbObjectStore => {
        const target = name || storeName;
        const records = this.stores.get(target) ?? new Map<string, unknown>();
        if (!this.stores.has(target)) {
          this.stores.set(target, records);
        }
        return new MockIdbObjectStore(records, this.flags);
      },
    };
  }

  close(): void {
    this.closeCount += 1;
  }
}

class MockIdbFactory {
  readonly databases = new Map<string, MockIdbDatabase>();
  readonly openedNames: string[] = [];
  readonly flags: MockIdbFailureFlags = {
    failOpen: false,
    failOpenNullError: false,
    failGet: false,
    failGetNullError: false,
    failPut: false,
    failPutNullError: false,
    failDelete: false,
    failDeleteNullError: false,
  };

  open(dbName: string): MockIdbOpenRequest {
    this.openedNames.push(dbName);
    const existing = this.databases.get(dbName);
    const db = existing ?? new MockIdbDatabase(this.flags);
    if (!existing) {
      this.databases.set(dbName, db);
    }

    const req: MockIdbOpenRequest = {
      result: db,
      error: null,
      onupgradeneeded: null,
      onsuccess: null,
      onerror: null,
    };

    queueMicrotask(() => {
      if (this.flags.failOpen) {
        req.error = this.flags.failOpenNullError ? null : new Error("Simulated IDB open failure");
        req.onerror?.();
        return;
      }
      req.onupgradeneeded?.();
      req.onsuccess?.();
    });

    return req;
  }
}

describe("@mvu/ui walStore", () => {
  let originalIdbDescriptor: PropertyDescriptor | undefined;
  let originalLsDescriptor: PropertyDescriptor | undefined;

  const installGlobals = (idb: MockIdbFactory | undefined, ls: MockStorage | undefined): void => {
    if (idb !== undefined) {
      Object.defineProperty(globalThis, "indexedDB", {
        value: idb,
        configurable: true,
        writable: true,
      });
    } else {
      Reflect.deleteProperty(globalThis, "indexedDB");
    }

    if (ls !== undefined) {
      Object.defineProperty(globalThis, "localStorage", {
        value: ls,
        configurable: true,
        writable: true,
      });
    } else {
      Reflect.deleteProperty(globalThis, "localStorage");
    }
  };

  beforeEach(() => {
    originalIdbDescriptor = Object.getOwnPropertyDescriptor(globalThis, "indexedDB");
    originalLsDescriptor = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  });

  afterEach(() => {
    if (originalIdbDescriptor) {
      Object.defineProperty(globalThis, "indexedDB", originalIdbDescriptor);
    } else {
      Reflect.deleteProperty(globalThis, "indexedDB");
    }

    if (originalLsDescriptor) {
      Object.defineProperty(globalThis, "localStorage", originalLsDescriptor);
    } else {
      Reflect.deleteProperty(globalThis, "localStorage");
    }
  });

  it("performs IndexedDB roundtrips, enforces maxPerChat, isolates chats, and closes DB on dispose", async () => {
    const mockIdb = new MockIdbFactory();
    const mockLs = new MockStorage();
    installGlobals(mockIdb, mockLs);

    const store = createBrowserWalStore({ maxPerChat: 2 });
    expect(store.getBackend()).toBe("indexeddb");

    await store.append(makeWalEntry("chat-a", 1));
    await store.append(makeWalEntry("chat-a", 2));
    await store.append(makeWalEntry("chat-a", 3));
    await store.append(makeWalEntry("chat-b", 1));

    const listA = await store.listForChat("chat-a");
    expect(listA.map((e) => e.envelope.meta.turnUid)).toEqual(["turn_chat-a_2", "turn_chat-a_3"]);
    const listB = await store.listForChat("chat-b");
    expect(listB).toHaveLength(1);
    expect(await store.listForChat("chat-empty")).toEqual([]);

    // Verify corrupt/non-array bucket in IDB returns [] safely
    const db = mockIdb.databases.get(WAL_IDB_DB_NAME);
    expect(db).toBeDefined();
    expect(db?.createStoreCalls).toBe(1);
    db?.stores
      .get(WAL_IDB_STORE_NAME)
      ?.set("chat-corrupt", { chatId: "chat-corrupt", entries: "bad" });
    expect(await store.listForChat("chat-corrupt")).toEqual([]);

    // Clear chat-a while keeping chat-b intact
    await store.clearChat("chat-a");
    expect(await store.listForChat("chat-a")).toEqual([]);
    expect(await store.listForChat("chat-b")).toHaveLength(1);

    // Reopening against the same DB should not recreate the existing object store
    const store2 = createBrowserWalStore();
    expect(await store2.listForChat("chat-b")).toHaveLength(1);
    expect(db?.createStoreCalls).toBe(1);

    store.dispose();
    store2.dispose();
    expect(db?.closeCount).toBe(2);
    // Double dispose is a safe no-op
    store.dispose();
    expect(db?.closeCount).toBe(2);
  });

  it("downgrades from IndexedDB to localStorage on open/get/put/delete failures", async () => {
    // 1. Open failure (with null error) -> downgrades to localStorage
    const openFailIdb = new MockIdbFactory();
    openFailIdb.flags.failOpen = true;
    openFailIdb.flags.failOpenNullError = true;
    const mockLs = new MockStorage();
    installGlobals(openFailIdb, mockLs);

    const store1 = createBrowserWalStore({ dbName: "db_open_fail" });
    expect(store1.getBackend()).toBe("indexeddb");
    await store1.append(makeWalEntry("chat-1", 1));
    expect(store1.getBackend()).toBe("localstorage");
    expect(await store1.listForChat("chat-1")).toHaveLength(1);
    store1.dispose();

    // 2. Put failure -> downgrades to localStorage and preserves entry
    const putFailIdb = new MockIdbFactory();
    putFailIdb.flags.failPut = true;
    putFailIdb.flags.failPutNullError = true;
    const mockLs2 = new MockStorage();
    installGlobals(putFailIdb, mockLs2);

    const store2 = createBrowserWalStore({ dbName: "db_put_fail" });
    await store2.append(makeWalEntry("chat-2", 1));
    expect(store2.getBackend()).toBe("localstorage");
    expect(await store2.listForChat("chat-2")).toHaveLength(1);
    store2.dispose();

    // 3. Get failure during listForChat -> downgrades to localStorage
    const getFailIdb = new MockIdbFactory();
    const mockLs3 = new MockStorage();
    installGlobals(getFailIdb, mockLs3);

    const store3 = createBrowserWalStore({ dbName: "db_get_fail" });
    await store3.append(makeWalEntry("chat-3", 1));
    getFailIdb.flags.failGet = true;
    getFailIdb.flags.failGetNullError = true;
    expect(await store3.listForChat("chat-3")).toEqual([]);
    expect(store3.getBackend()).toBe("localstorage");
    store3.dispose();

    // 4. Delete failure during clearChat -> downgrades to memory when localStorage is absent
    const delFailIdb = new MockIdbFactory();
    installGlobals(delFailIdb, undefined);

    const store4 = createBrowserWalStore({ dbName: "db_del_fail" });
    await store4.append(makeWalEntry("chat-4", 1));
    delFailIdb.flags.failDelete = true;
    delFailIdb.flags.failDeleteNullError = true;
    await store4.clearChat("chat-4");
    expect(store4.getBackend()).toBe("memory");
    store4.dispose();
  });

  it("uses localStorage fallback with global LRU cap, chat clear isolation, and corrupt JSON resilience", async () => {
    const mockLs = new MockStorage();
    installGlobals(undefined, mockLs);

    const customKey = "custom_wal_test_key";
    const store = createBrowserWalStore({
      localStorageKey: customKey,
      globalLruCap: 3,
    });
    expect(store.getBackend()).toBe("localstorage");

    // Corrupt JSON string -> safely treated as empty
    mockLs.data.set(customKey, "{not-valid-json");
    expect(await store.listForChat("chat-x")).toEqual([]);

    // Valid JSON but non-array -> safely treated as empty
    mockLs.data.set(customKey, JSON.stringify({ unexpected: true }));
    expect(await store.listForChat("chat-x")).toEqual([]);

    // SecurityError on getItem -> safely treated as empty
    mockLs.throwOnGet = new Error("SecurityError");
    expect(await store.listForChat("chat-x")).toEqual([]);
    mockLs.throwOnGet = null;

    // Append 4 entries across 2 chats under globalLruCap = 3 -> oldest entry evicted
    await store.append(makeWalEntry("chat-x", 1));
    await store.append(makeWalEntry("chat-y", 2));
    await store.append(makeWalEntry("chat-x", 3));
    await store.append(makeWalEntry("chat-y", 4));

    const listX = await store.listForChat("chat-x");
    const listY = await store.listForChat("chat-y");
    expect(listX.length + listY.length).toBe(3);
    expect(listX.map((e) => e.envelope.meta.turnUid)).toEqual(["turn_chat-x_3"]);
    expect(listY.map((e) => e.envelope.meta.turnUid)).toEqual(["turn_chat-y_2", "turn_chat-y_4"]);

    // Clear chat-x preserves chat-y in localStorage
    await store.clearChat("chat-x");
    expect(await store.listForChat("chat-x")).toEqual([]);
    expect(await store.listForChat("chat-y")).toHaveLength(2);
    store.dispose();
  });

  it("isolates localStorage quota/write failures and downgrades seamlessly to in-memory backend", async () => {
    const mockIdb = new MockIdbFactory();
    const mockLs = new MockStorage();
    installGlobals(mockIdb, mockLs);

    const store = createBrowserWalStore({ forceLocalStorageFallback: true });
    expect(store.getBackend()).toBe("localstorage");

    await store.append(makeWalEntry("chat-q", 1));
    expect(mockLs.data.has(WAL_LOCALSTORAGE_KEY)).toBe(true);

    // Trigger QuotaExceededError on setItem during append -> must not throw, downgrades to memory
    mockLs.throwOnSet = new Error("QuotaExceededError");
    await store.append(makeWalEntry("chat-q", 2));
    expect(store.getBackend()).toBe("memory");

    const memEntries = await store.listForChat("chat-q");
    expect(memEntries.map((e) => e.envelope.meta.turnUid)).toEqual(["turn_chat-q_2"]);

    // clearChat on memory backend clears the bucket
    await store.clearChat("chat-q");
    expect(await store.listForChat("chat-q")).toEqual([]);
    store.dispose();

    // Quota error during clearChat on localStorage is also swallowed safely
    const store2 = createBrowserWalStore({ forceLocalStorageFallback: true });
    await expect(store2.clearChat("chat-q")).resolves.toBeUndefined();
    store2.dispose();
  });

  it("supports pure in-memory backend when both IndexedDB and localStorage are unavailable", async () => {
    installGlobals(undefined, undefined);

    const store = createBrowserWalStore({ maxPerChat: 2 });
    expect(store.getBackend()).toBe("memory");

    await store.append(makeWalEntry("chat-mem", 1));
    await store.append(makeWalEntry("chat-mem", 2));
    await store.append(makeWalEntry("chat-mem", 3));

    const entries = await store.listForChat("chat-mem");
    expect(entries.map((e) => e.envelope.meta.turnUid)).toEqual([
      "turn_chat-mem_2",
      "turn_chat-mem_3",
    ]);

    store.dispose();
    expect(await store.listForChat("chat-mem")).toEqual([]);
  });

  it("recovers matching floors and auto-clears chat WAL when all entries are discarded", async () => {
    const mockLs = new MockStorage();
    installGlobals(undefined, mockLs);

    const store = createBrowserWalStore({ forceLocalStorageFallback: true });
    await store.append(makeWalEntry("chat-rec", 1, "floor one"));
    await store.append(makeWalEntry("chat-rec", 2, "floor two"));

    const partialHostMessages: readonly HostMessageSnapshot[] = [
      {
        messageIndex: 0,
        role: "assistant",
        sendDate: "2026-12-15T00:00:02Z",
        content: "floor two",
        activeSwipeIndex: 0,
        existingEnvelope: null,
      },
    ];

    // Partial recovery: 1 recovered, 1 discarded -> WAL is NOT auto-cleared
    const partialPlan = await store.recoverForChat("chat-rec", partialHostMessages);
    expect(partialPlan.recoveries).toHaveLength(1);
    expect(partialPlan.discards).toHaveLength(1);
    expect(await store.listForChat("chat-rec")).toHaveLength(2);

    // All entries discarded (empty host messages) -> WAL IS auto-cleared
    const discardAllPlan = await store.recoverForChat("chat-rec", []);
    expect(discardAllPlan.recoveries).toHaveLength(0);
    expect(discardAllPlan.discards).toHaveLength(2);
    expect(await store.listForChat("chat-rec")).toEqual([]);

    // Recovery on empty WAL returns empty plan
    const emptyPlan = await store.recoverForChat("chat-rec", []);
    expect(emptyPlan.recoveries).toEqual([]);
    expect(emptyPlan.discards).toEqual([]);
    store.dispose();
  });

  it("handles runtime disappearance of indexedDB or localStorage after store creation", async () => {
    const mockIdb = new MockIdbFactory();
    const mockLs = new MockStorage();
    installGlobals(mockIdb, mockLs);

    // Created with indexedDB active, then indexedDB disappears before first open
    const storeA = createBrowserWalStore();
    expect(storeA.getBackend()).toBe("indexeddb");
    installGlobals(undefined, mockLs);
    await storeA.append(makeWalEntry("chat-dyn", 1));
    expect(storeA.getBackend()).toBe("localstorage");
    expect(await storeA.listForChat("chat-dyn")).toHaveLength(1);

    // localStorage disappears after store is already on localstorage backend
    installGlobals(undefined, undefined);
    await storeA.append(makeWalEntry("chat-dyn", 2));
    expect(storeA.getBackend()).toBe("memory");
    expect(await storeA.listForChat("chat-dyn")).toHaveLength(1);
    storeA.dispose();
  });

  it("prunes specific recovered/discarded entries across IDB, localStorage, and memory without disturbing newer entries", async () => {
    // 1. IndexedDB backend
    const mockIdb = new MockIdbFactory();
    const mockLs = new MockStorage();
    installGlobals(mockIdb, mockLs);

    const idbStore = createBrowserWalStore({ dbName: "db_prune_test" });
    const e1 = makeWalEntry("chat-p", 1);
    const e2 = makeWalEntry("chat-p", 2);
    const e3 = makeWalEntry("chat-p", 3);
    await idbStore.append(e1);
    await idbStore.append(e2);
    await idbStore.append(e3);

    await idbStore.pruneEntries?.("chat-p", [e1, e2]);
    expect((await idbStore.listForChat("chat-p")).map((e) => e.envelope.meta.turnUid)).toEqual([
      "turn_chat-p_3",
    ]);
    await idbStore.pruneEntries?.("chat-p", [e3]);
    expect(await idbStore.listForChat("chat-p")).toEqual([]);
    idbStore.dispose();

    // 2. localStorage backend
    installGlobals(undefined, mockLs);
    const lsStore = createBrowserWalStore({ forceLocalStorageFallback: true });
    const l1 = makeWalEntry("chat-ls", 1);
    const l2 = makeWalEntry("chat-ls", 2);
    const other = makeWalEntry("chat-other", 1);
    await lsStore.append(l1);
    await lsStore.append(l2);
    await lsStore.append(other);

    await lsStore.pruneEntries?.("chat-ls", [l1]);
    expect((await lsStore.listForChat("chat-ls")).map((e) => e.envelope.meta.turnUid)).toEqual([
      "turn_chat-ls_2",
    ]);
    expect(await lsStore.listForChat("chat-other")).toHaveLength(1);
    lsStore.dispose();

    // 3. Memory backend
    installGlobals(undefined, undefined);
    const memStore = createBrowserWalStore();
    const m1 = makeWalEntry("chat-mem", 1);
    const m2 = makeWalEntry("chat-mem", 2);
    await memStore.append(m1);
    await memStore.append(m2);
    await memStore.pruneEntries?.("chat-mem", [m1, m2]);
    expect(await memStore.listForChat("chat-mem")).toEqual([]);
    memStore.dispose();
  });
});

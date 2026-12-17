import type { HostMessageSnapshot, WalEntry } from "@mvu/protocol";
import { DEFAULT_WAL_LOCALSTORAGE_LRU_CAP, DEFAULT_WAL_MAX_ENTRIES_PER_CHAT } from "@mvu/protocol";
import { appendWalEntry, appendWalEntryWithGlobalLruCap, planWalRecovery } from "@mvu/kernel";
import type { WalRecoveryPlan } from "@mvu/kernel";

export const WAL_IDB_DB_NAME = "mvu_core_studio_wal";
export const WAL_IDB_STORE_NAME = "chat_entries";
export const WAL_LOCALSTORAGE_KEY = "mvu_core_studio_wal_v1";

export type WalStorageBackend = "indexeddb" | "localstorage" | "memory";

export interface BrowserWalStoreOptions {
  readonly dbName?: string;
  readonly localStorageKey?: string;
  readonly maxPerChat?: number;
  readonly globalLruCap?: number;
  readonly forceLocalStorageFallback?: boolean;
}

export interface BrowserWalStore {
  readonly getBackend: () => WalStorageBackend;
  readonly append: (entry: WalEntry) => Promise<void>;
  readonly listForChat: (chatId: string) => Promise<readonly WalEntry[]>;
  readonly clearChat: (chatId: string) => Promise<void>;
  readonly pruneEntries?: (chatId: string, entriesToPrune: readonly WalEntry[]) => Promise<void>;
  readonly recoverForChat: (
    chatId: string,
    hostMessages: readonly HostMessageSnapshot[],
  ) => Promise<WalRecoveryPlan>;
  readonly dispose: () => void;
}

interface StoredChatBucket {
  readonly chatId: string;
  readonly entries: readonly WalEntry[];
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isWalEntryLike(raw: unknown): raw is WalEntry {
  if (!isPlainRecord(raw)) return false;
  if (typeof raw.chatId !== "string" || raw.chatId.length === 0) return false;
  if (typeof raw.sendDate !== "string") return false;
  if (
    typeof raw.normalizedContentFingerprint !== "string" ||
    raw.normalizedContentFingerprint.length === 0
  ) {
    return false;
  }
  if (typeof raw.savedAtMs !== "number" || !Number.isFinite(raw.savedAtMs)) return false;
  if (!isPlainRecord(raw.envelope)) return false;
  const { meta, namespaces } = raw.envelope;
  if (!isPlainRecord(meta) || !isPlainRecord(namespaces)) return false;
  if (typeof meta.turnUid !== "string" || meta.turnUid.length === 0) return false;
  if (typeof meta.swipeUid !== "string" || meta.swipeUid.length === 0) return false;
  if (typeof meta.contentFingerprint !== "string") return false;
  if (typeof meta.status !== "string") return false;
  if (typeof meta.updatedAtMs !== "number" || !Number.isFinite(meta.updatedAtMs)) return false;
  if (!isPlainRecord(meta.schemaVersions)) return false;
  return true;
}

function safeReadLocalStorageAll(key: string): WalEntry[] {
  try {
    if (typeof globalThis.localStorage === "undefined") {
      return [];
    }
    const raw = globalThis.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isWalEntryLike) : [];
  } catch {
    return [];
  }
}

function safeWriteLocalStorageAll(key: string, entries: readonly WalEntry[]): boolean {
  try {
    if (typeof globalThis.localStorage === "undefined") {
      return false;
    }
    globalThis.localStorage.setItem(key, JSON.stringify(entries));
    return true;
  } catch {
    // Isolate QuotaExceededError / SecurityError completely
    return false;
  }
}

function openWalDatabase(dbName: string): Promise<IDBDatabase> {
  return new Promise<IDBDatabase>((resolve, reject) => {
    if (typeof globalThis.indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = globalThis.indexedDB.open(dbName, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(WAL_IDB_STORE_NAME)) {
        db.createObjectStore(WAL_IDB_STORE_NAME, { keyPath: "chatId" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("IndexedDB open failed"));
  });
}

function idbGetBucket(db: IDBDatabase, chatId: string): Promise<readonly WalEntry[]> {
  return new Promise<readonly WalEntry[]>((resolve, reject) => {
    const tx = db.transaction(WAL_IDB_STORE_NAME, "readonly");
    const store = tx.objectStore(WAL_IDB_STORE_NAME);
    const req = store.get(chatId);
    req.onsuccess = () => {
      const bucket = req.result as StoredChatBucket | undefined;
      resolve(bucket && Array.isArray(bucket.entries) ? bucket.entries.filter(isWalEntryLike) : []);
    };
    req.onerror = () => reject(req.error ?? new Error("IndexedDB get failed"));
  });
}

function idbPutBucket(db: IDBDatabase, bucket: StoredChatBucket): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(WAL_IDB_STORE_NAME, "readwrite");
    const store = tx.objectStore(WAL_IDB_STORE_NAME);
    const req = store.put(bucket);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error ?? new Error("IndexedDB put failed"));
  });
}

function idbDeleteBucket(db: IDBDatabase, chatId: string): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(WAL_IDB_STORE_NAME, "readwrite");
    const store = tx.objectStore(WAL_IDB_STORE_NAME);
    const req = store.delete(chatId);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error ?? new Error("IndexedDB delete failed"));
  });
}

/**
 * Browser WAL store per GEMINI.md §5:
 * - Primary: async IndexedDB keeping the latest 3 committed states per chatId.
 * - Fallback: localStorage with strict global LRU cap <= 6 and full try/catch quota isolation.
 * - Final fallback (headless/SSR): in-memory map.
 */
export function createBrowserWalStore(options: BrowserWalStoreOptions = {}): BrowserWalStore {
  const dbName = options.dbName ?? WAL_IDB_DB_NAME;
  const lsKey = options.localStorageKey ?? WAL_LOCALSTORAGE_KEY;
  const maxPerChat = options.maxPerChat ?? DEFAULT_WAL_MAX_ENTRIES_PER_CHAT;
  const globalLruCap = Math.min(
    DEFAULT_WAL_LOCALSTORAGE_LRU_CAP,
    options.globalLruCap ?? DEFAULT_WAL_LOCALSTORAGE_LRU_CAP,
  );

  let backend: WalStorageBackend =
    !options.forceLocalStorageFallback && typeof globalThis.indexedDB !== "undefined"
      ? "indexeddb"
      : typeof globalThis.localStorage !== "undefined"
        ? "localstorage"
        : "memory";

  let dbPromise: Promise<IDBDatabase> | null = null;
  let openedDb: IDBDatabase | null = null;
  const memoryBuckets = new Map<string, readonly WalEntry[]>();

  async function tryGetDb(): Promise<IDBDatabase | null> {
    if (backend !== "indexeddb") return null;
    if (!dbPromise) {
      dbPromise = openWalDatabase(dbName).then((db) => {
        openedDb = db;
        return db;
      });
    }
    try {
      return await dbPromise;
    } catch {
      backend = typeof globalThis.localStorage !== "undefined" ? "localstorage" : "memory";
      dbPromise = null;
      return null;
    }
  }

  async function append(entry: WalEntry): Promise<void> {
    const db = await tryGetDb();
    if (db) {
      try {
        const existing = await idbGetBucket(db, entry.chatId);
        const next = appendWalEntry(existing, entry, maxPerChat);
        await idbPutBucket(db, { chatId: entry.chatId, entries: next });
        return;
      } catch {
        backend = typeof globalThis.localStorage !== "undefined" ? "localstorage" : "memory";
      }
    }

    if (backend === "localstorage") {
      const all = safeReadLocalStorageAll(lsKey);
      const next = appendWalEntryWithGlobalLruCap(all, entry, globalLruCap);
      const ok = safeWriteLocalStorageAll(lsKey, next);
      if (ok) return;
      backend = "memory";
    }

    const memExisting = memoryBuckets.get(entry.chatId) ?? [];
    memoryBuckets.set(entry.chatId, appendWalEntry(memExisting, entry, maxPerChat));
  }

  async function listForChat(chatId: string): Promise<readonly WalEntry[]> {
    const db = await tryGetDb();
    if (db) {
      try {
        return await idbGetBucket(db, chatId);
      } catch {
        backend = typeof globalThis.localStorage !== "undefined" ? "localstorage" : "memory";
      }
    }

    if (backend === "localstorage") {
      return safeReadLocalStorageAll(lsKey).filter((e) => e.chatId === chatId);
    }

    return memoryBuckets.get(chatId) ?? [];
  }

  async function clearChat(chatId: string): Promise<void> {
    const db = await tryGetDb();
    if (db) {
      try {
        await idbDeleteBucket(db, chatId);
        return;
      } catch {
        backend = typeof globalThis.localStorage !== "undefined" ? "localstorage" : "memory";
      }
    }

    if (backend === "localstorage") {
      const remaining = safeReadLocalStorageAll(lsKey).filter((e) => e.chatId !== chatId);
      safeWriteLocalStorageAll(lsKey, remaining);
      return;
    }

    memoryBuckets.delete(chatId);
  }

  function walEntryKey(entry: WalEntry): string {
    return `${entry.chatId}|${entry.envelope.meta.turnUid}|${entry.envelope.meta.swipeUid}|${entry.normalizedContentFingerprint}|${entry.savedAtMs}`;
  }

  async function pruneEntries(chatId: string, entriesToPrune: readonly WalEntry[]): Promise<void> {
    if (entriesToPrune.length === 0) return;
    const pruneKeys = new Set(entriesToPrune.map(walEntryKey));

    const db = await tryGetDb();
    if (db) {
      try {
        const existing = await idbGetBucket(db, chatId);
        const remaining = existing.filter((e) => !pruneKeys.has(walEntryKey(e)));
        if (remaining.length === existing.length) {
          return;
        }
        if (remaining.length === 0) {
          await idbDeleteBucket(db, chatId);
        } else {
          await idbPutBucket(db, { chatId, entries: remaining });
        }
        return;
      } catch {
        backend = typeof globalThis.localStorage !== "undefined" ? "localstorage" : "memory";
      }
    }

    if (backend === "localstorage") {
      const all = safeReadLocalStorageAll(lsKey);
      const remaining = all.filter((e) => e.chatId !== chatId || !pruneKeys.has(walEntryKey(e)));
      const ok = safeWriteLocalStorageAll(lsKey, remaining);
      if (ok) return;
      backend = "memory";
    }

    const memExisting = memoryBuckets.get(chatId) ?? [];
    const remaining = memExisting.filter((e) => !pruneKeys.has(walEntryKey(e)));
    if (remaining.length === 0) {
      memoryBuckets.delete(chatId);
    } else {
      memoryBuckets.set(chatId, remaining);
    }
  }

  async function recoverForChat(
    chatId: string,
    hostMessages: readonly HostMessageSnapshot[],
  ): Promise<WalRecoveryPlan> {
    const entries = await listForChat(chatId);
    const plan = planWalRecovery(entries, chatId, hostMessages);
    // Clean up processed WAL entries for this chat once recovery plan is generated
    if (entries.length > 0 && plan.discards.length === entries.length) {
      await clearChat(chatId);
    }
    return plan;
  }

  function dispose(): void {
    if (openedDb) {
      openedDb.close();
      openedDb = null;
    }
    dbPromise = null;
    memoryBuckets.clear();
  }

  return {
    getBackend: () => backend,
    append,
    listForChat,
    clearChat,
    pruneEntries,
    recoverForChat,
    dispose,
  };
}

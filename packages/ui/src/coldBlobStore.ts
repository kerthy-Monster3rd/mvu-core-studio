import type {
  ColdBlobRef,
  FloorRecord,
  FloorStatus,
  RealmStateSlot,
  StagedDraftState,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import { isColdBlobRef, utf8ByteLength } from "@mvu/protocol";
import { fnv1aHex, isPlainObject } from "@mvu/kernel";

export const COLD_BLOB_IDB_DB_NAME = "mvu_core_studio_cold_blobs";
export const COLD_BLOB_IDB_STORE_NAME = "blobs";
export const MVU_PORTABLE_SAVE_FORMAT = "mvu-portable-save" as const;
export const MVU_PORTABLE_SAVE_SCHEMA_VERSION = 1 as const;

export type ColdBlobStorageBackend = "indexeddb" | "memory";

export interface ColdBlobRecord {
  readonly hash: string;
  readonly mimeType: string;
  readonly byteLength: number;
  readonly payload: string;
  readonly createdAtMs: number;
  readonly label?: string;
  readonly fallbackSummary?: string;
}

export interface PutColdBlobOptions {
  readonly mimeType?: string;
  readonly label?: string;
  readonly fallbackSummary?: string;
  readonly createdAtMs?: number;
}

export type ColdBlobReadResult =
  | {
      readonly ok: true;
      readonly record: ColdBlobRecord;
    }
  | {
      readonly ok: false;
      readonly reason: "MISSING" | "HASH_MISMATCH";
      readonly fallbackSummary: string;
    };

export interface BrowserColdBlobStoreOptions {
  readonly dbName?: string;
  readonly forceMemoryFallback?: boolean;
}

export interface BrowserColdBlobStore {
  readonly getBackend: () => ColdBlobStorageBackend;
  readonly put: (payload: string, options?: PutColdBlobOptions) => Promise<ColdBlobRef>;
  readonly putJson: (
    value: unknown,
    options?: Omit<PutColdBlobOptions, "mimeType">,
  ) => Promise<ColdBlobRef>;
  readonly get: (hash: string) => Promise<ColdBlobRecord | null>;
  readonly getByRef: (ref: ColdBlobRef) => Promise<ColdBlobReadResult>;
  readonly has: (hash: string) => Promise<boolean>;
  readonly delete: (hash: string) => Promise<void>;
  readonly listHashes: () => Promise<readonly string[]>;
  readonly dispose: () => void;
}

export interface PortableSaveChatMessage {
  readonly id: string;
  readonly role: "user" | "assistant" | "system";
  readonly text: string;
  readonly turnUid?: string;
  readonly status?: FloorStatus;
}

export interface PortableSaveColdBlobEntry {
  readonly hash: string;
  readonly mimeType: string;
  readonly byteLength: number;
  readonly payload: string;
  readonly label?: string;
  readonly fallbackSummary?: string;
}

export interface PortableSavePackageBody {
  readonly format: typeof MVU_PORTABLE_SAVE_FORMAT;
  readonly schemaVersion: typeof MVU_PORTABLE_SAVE_SCHEMA_VERSION;
  readonly exportedAtMs: number;
  readonly chatId: string;
  readonly title: string;
  readonly worldDomain: WorldDomainSnapshot;
  readonly floors: readonly FloorRecord[];
  readonly messages: readonly PortableSaveChatMessage[];
  readonly moduleToggles: Readonly<Record<string, boolean>>;
  readonly realms: readonly RealmStateSlot[];
  readonly activeRealmId: string | null;
  readonly stagedDraft: StagedDraftState | null;
  readonly coldBlobs: readonly PortableSaveColdBlobEntry[];
  readonly missingBlobHashes: readonly string[];
}

export interface PortableSavePackage extends PortableSavePackageBody {
  readonly integrityHash: string;
}

export interface ExportPortableSaveInput {
  readonly chatId: string;
  readonly title: string;
  readonly worldDomain: WorldDomainSnapshot;
  readonly floors: readonly FloorRecord[];
  readonly messages: readonly PortableSaveChatMessage[];
  readonly moduleToggles: Readonly<Record<string, boolean>>;
  readonly realms?: readonly RealmStateSlot[];
  readonly activeRealmId?: string | null;
  readonly stagedDraft?: StagedDraftState | null;
  readonly exportedAtMs?: number;
}

export interface ExportPortableSaveResult {
  readonly save: PortableSavePackage;
  readonly json: string;
  readonly byteLength: number;
  readonly embeddedBlobCount: number;
  readonly missingBlobHashes: readonly string[];
}

export type ImportPortableSaveResult =
  | {
      readonly ok: true;
      readonly data: PortableSavePackage;
      readonly restoredBlobCount: number;
      readonly missingBlobHashes: readonly string[];
      readonly warnings: readonly string[];
    }
  | {
      readonly ok: false;
      readonly reason:
        | "INVALID_JSON"
        | "INVALID_FORMAT"
        | "UNSUPPORTED_VERSION"
        | "INTEGRITY_MISMATCH";
      readonly detail: string;
    };

/**
 * Deterministic pure-TS content hash for cold blobs (FNV-1a 32-bit hex + UTF-8 byte length).
 */
export function computeColdBlobHash(payload: string, mimeType = "application/json"): string {
  const bytes = utf8ByteLength(payload);
  const digest = fnv1aHex(`${mimeType}\u0000${bytes}\u0000${payload}`);
  return `cb_${digest}_${bytes}`;
}

/**
 * Recursively discovers all ColdBlobRef pointers nested inside hot snapshots,
 * floors, or staged drafts, deduplicated by hash in deterministic encounter order.
 */
export function collectColdBlobRefs(value: unknown): readonly ColdBlobRef[] {
  const seen = new Set<string>();
  const refs: ColdBlobRef[] = [];

  const visit = (node: unknown, depth: number): void => {
    if (depth > 32 || node === null || node === undefined || typeof node !== "object") {
      return;
    }
    if (isColdBlobRef(node)) {
      if (!seen.has(node.hash)) {
        seen.add(node.hash);
        refs.push(node);
      }
      return;
    }
    if (Array.isArray(node)) {
      for (const item of node) {
        visit(item, depth + 1);
      }
      return;
    }
    const entries = Object.entries(node as Record<string, unknown>);
    for (const [, child] of entries) {
      visit(child, depth + 1);
    }
  };

  visit(value, 0);
  return refs;
}

function openColdBlobDatabase(dbName: string): Promise<IDBDatabase> {
  return new Promise<IDBDatabase>((resolve, reject) => {
    if (typeof globalThis.indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = globalThis.indexedDB.open(dbName, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(COLD_BLOB_IDB_STORE_NAME)) {
        db.createObjectStore(COLD_BLOB_IDB_STORE_NAME, { keyPath: "hash" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("IndexedDB open failed"));
  });
}

function idbPutRecord(db: IDBDatabase, record: ColdBlobRecord): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(COLD_BLOB_IDB_STORE_NAME, "readwrite");
    const store = tx.objectStore(COLD_BLOB_IDB_STORE_NAME);
    const req = store.put(record);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error ?? new Error("IndexedDB put failed"));
  });
}

function idbGetRecord(db: IDBDatabase, hash: string): Promise<ColdBlobRecord | null> {
  return new Promise<ColdBlobRecord | null>((resolve, reject) => {
    const tx = db.transaction(COLD_BLOB_IDB_STORE_NAME, "readonly");
    const store = tx.objectStore(COLD_BLOB_IDB_STORE_NAME);
    const req = store.get(hash);
    req.onsuccess = () => {
      const result = req.result as ColdBlobRecord | undefined;
      resolve(result && typeof result.hash === "string" ? result : null);
    };
    req.onerror = () => reject(req.error ?? new Error("IndexedDB get failed"));
  });
}

function idbDeleteRecord(db: IDBDatabase, hash: string): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(COLD_BLOB_IDB_STORE_NAME, "readwrite");
    const store = tx.objectStore(COLD_BLOB_IDB_STORE_NAME);
    const req = store.delete(hash);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error ?? new Error("IndexedDB delete failed"));
  });
}

function idbListKeys(db: IDBDatabase): Promise<readonly string[]> {
  return new Promise<readonly string[]>((resolve, reject) => {
    const tx = db.transaction(COLD_BLOB_IDB_STORE_NAME, "readonly");
    const store = tx.objectStore(COLD_BLOB_IDB_STORE_NAME);
    const req = store.getAllKeys();
    req.onsuccess = () => {
      const keys = Array.isArray(req.result) ? req.result : [];
      resolve(keys.filter((k): k is string => typeof k === "string"));
    };
    req.onerror = () => reject(req.error ?? new Error("IndexedDB getAllKeys failed"));
  });
}

/**
 * Browser ColdBlobStore:
 * - Primary: IndexedDB content-addressed store for large cold payloads (maps, grids, logs).
 * - Fallback: in-memory Map when IndexedDB is unavailable or fails.
 */
export function createBrowserColdBlobStore(
  options: BrowserColdBlobStoreOptions = {},
): BrowserColdBlobStore {
  const dbName = options.dbName ?? COLD_BLOB_IDB_DB_NAME;
  let backend: ColdBlobStorageBackend =
    !options.forceMemoryFallback && typeof globalThis.indexedDB !== "undefined"
      ? "indexeddb"
      : "memory";

  let dbPromise: Promise<IDBDatabase> | null = null;
  let openedDb: IDBDatabase | null = null;
  const memoryStore = new Map<string, ColdBlobRecord>();

  async function tryGetDb(): Promise<IDBDatabase | null> {
    if (backend !== "indexeddb") return null;
    if (!dbPromise) {
      dbPromise = openColdBlobDatabase(dbName).then((db) => {
        openedDb = db;
        return db;
      });
    }
    try {
      return await dbPromise;
    } catch {
      backend = "memory";
      dbPromise = null;
      return null;
    }
  }

  async function put(payload: string, opts: PutColdBlobOptions = {}): Promise<ColdBlobRef> {
    const mimeType = opts.mimeType?.trim() || "application/json";
    const byteLength = utf8ByteLength(payload);
    const hash = computeColdBlobHash(payload, mimeType);
    const record: ColdBlobRecord = {
      hash,
      mimeType,
      byteLength,
      payload,
      createdAtMs: opts.createdAtMs ?? Date.now(),
      ...(opts.label !== undefined ? { label: opts.label } : {}),
      ...(opts.fallbackSummary !== undefined ? { fallbackSummary: opts.fallbackSummary } : {}),
    };

    const db = await tryGetDb();
    if (db) {
      try {
        await idbPutRecord(db, record);
      } catch {
        backend = "memory";
        memoryStore.set(hash, record);
      }
    } else {
      memoryStore.set(hash, record);
    }

    return {
      __coldBlob: true,
      hash,
      byteLength,
      mimeType,
      ...(opts.label !== undefined ? { label: opts.label } : {}),
      ...(opts.fallbackSummary !== undefined ? { fallbackSummary: opts.fallbackSummary } : {}),
    };
  }

  async function putJson(
    value: unknown,
    opts: Omit<PutColdBlobOptions, "mimeType"> = {},
  ): Promise<ColdBlobRef> {
    const serialized = JSON.stringify(value);
    if (typeof serialized !== "string") {
      throw new TypeError("ColdBlob JSON value is not serializable");
    }
    return put(serialized, { ...opts, mimeType: "application/json" });
  }

  async function get(hash: string): Promise<ColdBlobRecord | null> {
    const db = await tryGetDb();
    if (db) {
      try {
        return await idbGetRecord(db, hash);
      } catch {
        backend = "memory";
      }
    }
    return memoryStore.get(hash) ?? null;
  }

  async function getByRef(ref: ColdBlobRef): Promise<ColdBlobReadResult> {
    const fallbackSummary =
      ref.fallbackSummary ??
      (ref.label ? `[ColdBlob missing: ${ref.label}]` : `[ColdBlob missing: ${ref.hash}]`);
    const record = await get(ref.hash);
    if (!record) {
      return { ok: false, reason: "MISSING", fallbackSummary };
    }
    const recomputed = computeColdBlobHash(record.payload, record.mimeType);
    if (recomputed !== ref.hash || recomputed !== record.hash) {
      return { ok: false, reason: "HASH_MISMATCH", fallbackSummary };
    }
    return { ok: true, record };
  }

  async function has(hash: string): Promise<boolean> {
    return (await get(hash)) !== null;
  }

  async function remove(hash: string): Promise<void> {
    const db = await tryGetDb();
    if (db) {
      try {
        await idbDeleteRecord(db, hash);
        return;
      } catch {
        backend = "memory";
      }
    }
    memoryStore.delete(hash);
  }

  async function listHashes(): Promise<readonly string[]> {
    const db = await tryGetDb();
    if (db) {
      try {
        return await idbListKeys(db);
      } catch {
        backend = "memory";
      }
    }
    return [...memoryStore.keys()];
  }

  function dispose(): void {
    if (openedDb) {
      openedDb.close();
      openedDb = null;
    }
    dbPromise = null;
    memoryStore.clear();
  }

  return {
    getBackend: () => backend,
    put,
    putJson,
    get,
    getByRef,
    has,
    delete: remove,
    listHashes,
    dispose,
  };
}

function computePortableSaveIntegrityHash(body: PortableSavePackageBody): string {
  const canonical = JSON.stringify(body);
  const bytes = utf8ByteLength(canonical);
  return `mvusave_${fnv1aHex(canonical)}_${bytes}`;
}

/**
 * Exports a complete single-file `.mvusave.json` package combining chat messages,
 * hot floor snapshots, referenced cold blobs, module toggle states, dynamic realms,
 * and pending staged draft with integrity hashing and missing-blob graceful tracking.
 */
export async function exportPortableSave(
  input: ExportPortableSaveInput,
  coldBlobStore?: BrowserColdBlobStore,
): Promise<ExportPortableSaveResult> {
  const referencedRefs = collectColdBlobRefs({
    floors: input.floors,
    stagedDraft: input.stagedDraft ?? null,
  });

  const coldBlobs: PortableSaveColdBlobEntry[] = [];
  const missingBlobHashes: string[] = [];

  for (const ref of referencedRefs) {
    if (!coldBlobStore) {
      missingBlobHashes.push(ref.hash);
      continue;
    }
    const read = await coldBlobStore.getByRef(ref);
    if (read.ok) {
      coldBlobs.push({
        hash: read.record.hash,
        mimeType: read.record.mimeType,
        byteLength: read.record.byteLength,
        payload: read.record.payload,
        ...(read.record.label !== undefined ? { label: read.record.label } : {}),
        ...(read.record.fallbackSummary !== undefined
          ? { fallbackSummary: read.record.fallbackSummary }
          : {}),
      });
    } else {
      missingBlobHashes.push(ref.hash);
    }
  }

  const body: PortableSavePackageBody = {
    format: MVU_PORTABLE_SAVE_FORMAT,
    schemaVersion: MVU_PORTABLE_SAVE_SCHEMA_VERSION,
    exportedAtMs: input.exportedAtMs ?? Date.now(),
    chatId: input.chatId,
    title: input.title,
    worldDomain: input.worldDomain,
    floors: [...input.floors],
    messages: [...input.messages],
    moduleToggles: { ...input.moduleToggles },
    realms: [...(input.realms ?? [])],
    activeRealmId: input.activeRealmId ?? null,
    stagedDraft: input.stagedDraft ?? null,
    coldBlobs,
    missingBlobHashes,
  };

  const integrityHash = computePortableSaveIntegrityHash(body);
  const save: PortableSavePackage = {
    ...body,
    integrityHash,
  };
  const json = JSON.stringify(save, null, 2);

  return {
    save,
    json,
    byteLength: utf8ByteLength(json),
    embeddedBlobCount: coldBlobs.length,
    missingBlobHashes,
  };
}

function parseModuleToggles(raw: unknown): Record<string, boolean> | null {
  if (!isPlainObject(raw)) return null;
  const out: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v !== "boolean") return null;
    out[k] = v;
  }
  return out;
}

function isPortableSaveColdBlobEntry(raw: unknown): raw is PortableSaveColdBlobEntry {
  if (!isPlainObject(raw)) return false;
  return (
    typeof raw.hash === "string" &&
    raw.hash.length > 0 &&
    typeof raw.mimeType === "string" &&
    raw.mimeType.length > 0 &&
    typeof raw.byteLength === "number" &&
    Number.isInteger(raw.byteLength) &&
    raw.byteLength >= 0 &&
    typeof raw.payload === "string"
  );
}

/**
 * Imports and validates a `.mvusave.json` portable save package.
 * - Rejects malformed JSON, unsupported schema versions, or tampered integrity hashes.
 * - Verifies each embedded cold blob hash and restores valid blobs into coldBlobStore.
 * - Gracefully reports missing or corrupted cold blobs in `missingBlobHashes` & `warnings`
 *   without blocking hot-state restoration.
 */
export async function importPortableSave(
  rawJsonOrObj: string | unknown,
  coldBlobStore?: BrowserColdBlobStore,
): Promise<ImportPortableSaveResult> {
  let parsed: unknown;
  if (typeof rawJsonOrObj === "string") {
    try {
      parsed = JSON.parse(rawJsonOrObj);
    } catch (err) {
      return {
        ok: false,
        reason: "INVALID_JSON",
        detail: err instanceof Error ? err.message : String(err),
      };
    }
  } else {
    parsed = rawJsonOrObj;
  }

  if (!isPlainObject(parsed)) {
    return { ok: false, reason: "INVALID_FORMAT", detail: "Save payload must be a JSON object" };
  }

  if (parsed.format !== MVU_PORTABLE_SAVE_FORMAT) {
    return {
      ok: false,
      reason: "INVALID_FORMAT",
      detail: `Expected format "${MVU_PORTABLE_SAVE_FORMAT}", got ${String(parsed.format)}`,
    };
  }

  if (parsed.schemaVersion !== MVU_PORTABLE_SAVE_SCHEMA_VERSION) {
    return {
      ok: false,
      reason: "UNSUPPORTED_VERSION",
      detail: `Unsupported schemaVersion: ${String(parsed.schemaVersion)}`,
    };
  }

  if (
    typeof parsed.chatId !== "string" ||
    parsed.chatId.trim().length === 0 ||
    typeof parsed.title !== "string" ||
    typeof parsed.exportedAtMs !== "number" ||
    !Number.isFinite(parsed.exportedAtMs) ||
    !isPlainObject(parsed.worldDomain) ||
    !Array.isArray(parsed.floors) ||
    !Array.isArray(parsed.messages) ||
    !Array.isArray(parsed.realms) ||
    !Array.isArray(parsed.coldBlobs) ||
    !Array.isArray(parsed.missingBlobHashes) ||
    typeof parsed.integrityHash !== "string"
  ) {
    return {
      ok: false,
      reason: "INVALID_FORMAT",
      detail: "Missing or malformed required portable save fields",
    };
  }

  const moduleToggles = parseModuleToggles(parsed.moduleToggles);
  if (!moduleToggles) {
    return {
      ok: false,
      reason: "INVALID_FORMAT",
      detail: "moduleToggles must be a record of booleans",
    };
  }

  const activeRealmId =
    parsed.activeRealmId === null || typeof parsed.activeRealmId === "string"
      ? parsed.activeRealmId
      : null;

  const missingFromExport = parsed.missingBlobHashes.filter(
    (h): h is string => typeof h === "string",
  );

  const validBlobEntries: PortableSaveColdBlobEntry[] = [];
  for (const entry of parsed.coldBlobs) {
    if (!isPortableSaveColdBlobEntry(entry)) {
      return {
        ok: false,
        reason: "INVALID_FORMAT",
        detail: "Invalid coldBlob entry inside portable save",
      };
    }
    validBlobEntries.push(entry);
  }

  function isWorldDomainSnapshot(raw: unknown): raw is WorldDomainSnapshot {
    if (!isPlainObject(raw)) return false;
    return (
      typeof raw.worldId === "string" &&
      typeof raw.characterId === "string" &&
      Array.isArray(raw.loreEntries)
    );
  }

  function isStagedDraftStateShape(raw: unknown): raw is StagedDraftState {
    if (!isPlainObject(raw)) return false;
    return (
      typeof raw.baseTurnUid === "string" &&
      typeof raw.baseSwipeUid === "string" &&
      typeof raw.actionSeq === "number" &&
      typeof raw.updatedAtMs === "number" &&
      (raw.activeRealmId === null || typeof raw.activeRealmId === "string") &&
      isPlainObject(raw.logicalClock) &&
      isPlainObject(raw.draftNamespaces) &&
      Array.isArray(raw.pendingFacts)
    );
  }

  if (!isWorldDomainSnapshot(parsed.worldDomain)) {
    return {
      ok: false,
      reason: "INVALID_FORMAT",
      detail: "worldDomain must have worldId, characterId, and loreEntries",
    };
  }

  const body: PortableSavePackageBody = {
    format: MVU_PORTABLE_SAVE_FORMAT,
    schemaVersion: MVU_PORTABLE_SAVE_SCHEMA_VERSION,
    exportedAtMs: parsed.exportedAtMs,
    chatId: parsed.chatId,
    title: parsed.title,
    worldDomain: parsed.worldDomain,
    floors: parsed.floors as readonly FloorRecord[],
    messages: parsed.messages as readonly PortableSaveChatMessage[],
    moduleToggles,
    realms: parsed.realms as readonly RealmStateSlot[],
    activeRealmId,
    stagedDraft: isStagedDraftStateShape(parsed.stagedDraft) ? parsed.stagedDraft : null,
    coldBlobs: validBlobEntries,
    missingBlobHashes: missingFromExport,
  };

  const expectedHash = computePortableSaveIntegrityHash(body);
  if (expectedHash !== parsed.integrityHash) {
    return {
      ok: false,
      reason: "INTEGRITY_MISMATCH",
      detail: `Integrity hash mismatch: expected ${expectedHash}, got ${parsed.integrityHash}`,
    };
  }

  const warnings: string[] = [];
  const missingSet = new Set<string>(missingFromExport);
  const restoredHashes = new Set<string>();
  let restoredBlobCount = 0;

  for (const entry of validBlobEntries) {
    const computed = computeColdBlobHash(entry.payload, entry.mimeType);
    if (computed !== entry.hash) {
      missingSet.add(entry.hash);
      warnings.push(`ColdBlob ${entry.hash} hash mismatch; degraded to fallbackSummary`);
      continue;
    }
    if (coldBlobStore) {
      await coldBlobStore.put(entry.payload, {
        mimeType: entry.mimeType,
        ...(entry.label !== undefined ? { label: entry.label } : {}),
        ...(entry.fallbackSummary !== undefined ? { fallbackSummary: entry.fallbackSummary } : {}),
      });
    }
    restoredHashes.add(entry.hash);
    restoredBlobCount++;
  }

  // Check if any ColdBlobRef in floors/stagedDraft was neither restored nor already present
  const referencedRefs = collectColdBlobRefs({
    floors: body.floors,
    stagedDraft: body.stagedDraft,
  });
  for (const ref of referencedRefs) {
    if (!restoredHashes.has(ref.hash)) {
      const alreadyStored = coldBlobStore ? await coldBlobStore.has(ref.hash) : false;
      if (!alreadyStored) {
        missingSet.add(ref.hash);
        warnings.push(
          ref.fallbackSummary
            ? `Missing ColdBlob ${ref.hash}: ${ref.fallbackSummary}`
            : `Missing ColdBlob ${ref.hash}`,
        );
      }
    }
  }

  return {
    ok: true,
    data: {
      ...body,
      integrityHash: parsed.integrityHash,
    },
    restoredBlobCount,
    missingBlobHashes: [...missingSet],
    warnings,
  };
}

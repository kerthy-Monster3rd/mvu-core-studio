import type { StagedDraftState } from "@mvu/protocol";
import type { StagedDraftManager } from "@mvu/kernel";

export const STAGED_DRAFT_STORAGE_PREFIX = "mvu_core_studio_staged_draft_v1:";

export interface StagedDraftPersistenceStore {
  save(chatId: string, serializedDraft: string | null): void;
  load(chatId: string): string | null;
  clear(chatId: string): void;
  restoreIntoManager(
    chatId: string,
    manager: StagedDraftManager,
    expectedBaseTurnUid: string,
    expectedBaseSwipeUid: string,
  ): StagedDraftState | null;
}

/**
 * Lightweight browser storage helper for StagedDraft refresh recovery.
 * Stores only serialized gameplay draft state (never API keys or secrets),
 * wrapped in try/catch with in-memory fallback for quota/SSR safety.
 */
export function createStagedDraftPersistenceStore(
  options: { readonly forceMemory?: boolean } = {},
): StagedDraftPersistenceStore {
  const memoryMap = new Map<string, string>();

  const storageKey = (chatId: string): string => `${STAGED_DRAFT_STORAGE_PREFIX}${chatId}`;

  const getBrowserStorage = (): Storage | null => {
    if (options.forceMemory) return null;
    try {
      if (typeof globalThis.sessionStorage !== "undefined") {
        return globalThis.sessionStorage;
      }
      if (typeof globalThis.localStorage !== "undefined") {
        return globalThis.localStorage;
      }
    } catch {
      return null;
    }
    return null;
  };

  const save = (chatId: string, serializedDraft: string | null): void => {
    const key = storageKey(chatId);
    const store = getBrowserStorage();
    if (serializedDraft === null) {
      memoryMap.delete(key);
      if (store) {
        try {
          store.removeItem(key);
        } catch {
          // ignore storage quota/security errors
        }
      }
      return;
    }

    memoryMap.set(key, serializedDraft);
    if (store) {
      try {
        store.setItem(key, serializedDraft);
      } catch {
        // Fallback already stored in memoryMap
      }
    }
  };

  const load = (chatId: string): string | null => {
    const key = storageKey(chatId);
    const store = getBrowserStorage();
    if (store) {
      try {
        const raw = store.getItem(key);
        if (typeof raw === "string" && raw.length > 0) {
          return raw;
        }
      } catch {
        // ignore storage errors
      }
    }
    return memoryMap.get(key) ?? null;
  };

  const clear = (chatId: string): void => {
    save(chatId, null);
  };

  const restoreIntoManager = (
    chatId: string,
    manager: StagedDraftManager,
    expectedBaseTurnUid: string,
    expectedBaseSwipeUid: string,
  ): StagedDraftState | null => {
    const raw = load(chatId);
    if (!raw) return null;
    const restored = manager.restore(raw);
    if (!restored) {
      clear(chatId);
      return null;
    }
    if (!manager.isCompatibleWith(expectedBaseTurnUid, expectedBaseSwipeUid)) {
      manager.discard();
      clear(chatId);
      return null;
    }
    return restored;
  };

  return {
    save,
    load,
    clear,
    restoreIntoManager,
  };
}

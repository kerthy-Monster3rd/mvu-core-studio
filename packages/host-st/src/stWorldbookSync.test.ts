import type { WorldbookSyncEntry } from "@mvu/protocol";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { StWorldbookApi, StWorldbookEntry } from "./stWorldbookSync.js";
import {
  buildBranchWorldbookName,
  parseInitVarBlock,
  resolveStWorldbookApiFromGlobal,
  syncEntriesToStBranchWorldbook,
} from "./stWorldbookSync.js";

const ST_GLOBAL_KEYS = [
  "getWorldbook",
  "createWorldbook",
  "replaceWorldbook",
  "updateWorldbookWith",
  "getChatWorldbookName",
  "rebindChatWorldbook",
] as const;

function makeEntry(overrides: Partial<WorldbookSyncEntry> = {}): WorldbookSyncEntry {
  return {
    keyTag: "[LOC_DOSSIER // Harbor]",
    keys: ["Harbor", "Dock"],
    content: "[LOC_DOSSIER // Harbor]\nFoggy pier.",
    order: 50,
    ...overrides,
  };
}

describe("stWorldbookSync", () => {
  afterEach(() => {
    for (const key of ST_GLOBAL_KEYS) {
      Reflect.deleteProperty(globalThis, key);
    }
    vi.restoreAllMocks();
  });

  describe("buildBranchWorldbookName", () => {
    it("formats sanitized character name with deterministic 8-char branch fingerprint", () => {
      const nameA = buildBranchWorldbookName("Alice Wonder", "chat-branch-1");
      const nameB = buildBranchWorldbookName("Alice Wonder", "chat-branch-1");
      const nameC = buildBranchWorldbookName("Alice Wonder", "chat-branch-2");

      expect(nameA).toBe(nameB);
      expect(nameA).toMatch(/^MVU_Alice_Wonder_[0-9a-z]{8}$/i);
      expect(nameA).not.toBe(nameC);
    });

    it("preserves Unicode letters/digits, truncates safeChar to 24 chars, and falls back on empty inputs", () => {
      const cjkName = buildBranchWorldbookName("  苍白骑士/Alpha#01  ", "branch-cjk");
      expect(cjkName).toMatch(/^MVU_苍白骑士_Alpha_01_[0-9a-z]{8}$/i);

      const longName = buildBranchWorldbookName("ABCDEFGHIJKLMNOPQRSTUVWXYZ123456", "c1");
      expect(longName.startsWith("MVU_ABCDEFGHIJKLMNOPQRSTUVWX_")).toBe(true);

      const emptyChar = buildBranchWorldbookName("", "");
      const spaceChar = buildBranchWorldbookName("   \t\n  ", "default-chat");
      expect(emptyChar).toMatch(/^MVU_Char_[0-9a-z]{8}$/i);
      expect(emptyChar).toBe(spaceChar);
    });
  });

  describe("resolveStWorldbookApiFromGlobal", () => {
    it("returns null when no ST worldbook read/write globals exist or values are non-functions", () => {
      expect(resolveStWorldbookApiFromGlobal()).toBeNull();

      Reflect.set(globalThis, "getWorldbook", "not-a-function");
      Reflect.set(globalThis, "updateWorldbookWith", 42);
      Reflect.set(globalThis, "replaceWorldbook", {});
      Reflect.set(globalThis, "createWorldbook", vi.fn());
      Reflect.set(globalThis, "getChatWorldbookName", vi.fn());
      Reflect.set(globalThis, "rebindChatWorldbook", vi.fn());

      expect(resolveStWorldbookApiFromGlobal()).toBeNull();
    });

    it("resolves partial APIs when only one of getWorldbook, updateWorldbookWith, or replaceWorldbook is present", () => {
      const getWorldbook = vi.fn(() => []);
      Reflect.set(globalThis, "getWorldbook", getWorldbook);
      const apiWithGet = resolveStWorldbookApiFromGlobal();
      expect(apiWithGet).toEqual({ getWorldbook });
      Reflect.deleteProperty(globalThis, "getWorldbook");

      const updateWorldbookWith = vi.fn();
      Reflect.set(globalThis, "updateWorldbookWith", updateWorldbookWith);
      const apiWithUpdate = resolveStWorldbookApiFromGlobal();
      expect(apiWithUpdate).toEqual({ updateWorldbookWith });
      Reflect.deleteProperty(globalThis, "updateWorldbookWith");

      const replaceWorldbook = vi.fn();
      Reflect.set(globalThis, "replaceWorldbook", replaceWorldbook);
      const apiWithReplace = resolveStWorldbookApiFromGlobal();
      expect(apiWithReplace).toEqual({ replaceWorldbook });
    });

    it("resolves all six ST worldbook globals when available", () => {
      const fns = {
        getWorldbook: vi.fn(() => []),
        createWorldbook: vi.fn(),
        replaceWorldbook: vi.fn(),
        updateWorldbookWith: vi.fn(),
        getChatWorldbookName: vi.fn(() => "BookA"),
        rebindChatWorldbook: vi.fn(),
      };
      for (const [key, fn] of Object.entries(fns)) {
        Reflect.set(globalThis, key, fn);
      }

      const resolved = resolveStWorldbookApiFromGlobal();
      expect(resolved).toEqual(fns);
    });
  });

  describe("syncEntriesToStBranchWorldbook", () => {
    it("returns early with upsertedCount 0 when entries are empty or filtered out by blank keyTag/content", async () => {
      const updateWorldbookWith = vi.fn();
      const createWorldbook = vi.fn();
      const api: StWorldbookApi = { updateWorldbookWith, createWorldbook };

      const emptyRes = await syncEntriesToStBranchWorldbook({
        api,
        characterName: "Hero",
        chatId: "chat-empty",
        entries: [],
      });
      expect(emptyRes).toEqual({
        ok: true,
        bookName: buildBranchWorldbookName("Hero", "chat-empty"),
        forkedFrom: null,
        upsertedCount: 0,
      });

      const filteredRes = await syncEntriesToStBranchWorldbook({
        api,
        characterName: "Hero",
        chatId: "chat-empty",
        entries: [
          { keyTag: "   ", keys: ["a"], content: "valid content" },
          { keyTag: "[TAG]", keys: ["a"], content: " \n\t " },
        ],
      });
      expect(filteredRes.ok).toBe(true);
      expect(filteredRes.upsertedCount).toBe(0);
      expect(createWorldbook).not.toHaveBeenCalled();
      expect(updateWorldbookWith).not.toHaveBeenCalled();
    });

    it("upserts entries idempotently via updateWorldbookWith, preserving user entries and matching by name or comment", async () => {
      const expectedBook = buildBranchWorldbookName("Elena", "chat-1");
      let store: StWorldbookEntry[] = [
        { uid: 1, name: "User Lore", content: "Manual note", keys: ["Lore"] },
        { uid: 2, comment: "[LOC_DOSSIER // Harbor]", content: "Old harbor", keys: ["Old"] },
        { uid: 3, content: "Nameless entry" },
      ];

      const createWorldbook = vi.fn();
      const rebindChatWorldbook = vi.fn();
      const updateWorldbookWith = vi.fn(
        (_name: string, updater: (entries: StWorldbookEntry[]) => StWorldbookEntry[]) => {
          store = updater(store);
        },
      );

      const api: StWorldbookApi = {
        getChatWorldbookName: () => expectedBook,
        createWorldbook,
        rebindChatWorldbook,
        updateWorldbookWith,
      };

      const entries: WorldbookSyncEntry[] = [
        {
          keyTag: "  [LOC_DOSSIER // Harbor]  ",
          keys: [" Harbor ", "", "  ", "Pier"],
          content: "  Updated harbor text  ",
        },
        {
          keyTag: "[CHAR_DOSSIER // Aria]",
          keys: ["Aria"],
          content: "Aria dossier",
          order: 0,
        },
      ];

      const first = await syncEntriesToStBranchWorldbook({
        api,
        characterName: "Elena",
        chatId: "chat-1",
        entries,
      });

      expect(first).toEqual({
        ok: true,
        bookName: expectedBook,
        forkedFrom: null,
        upsertedCount: 2,
      });
      expect(createWorldbook).not.toHaveBeenCalled();
      expect(rebindChatWorldbook).not.toHaveBeenCalled();
      expect(store).toHaveLength(4);
      expect(store[0]).toEqual({
        uid: 1,
        name: "User Lore",
        content: "Manual note",
        keys: ["Lore"],
      });
      expect(store[1]).toEqual({
        uid: 2,
        name: "[LOC_DOSSIER // Harbor]",
        comment: "[LOC_DOSSIER // Harbor]",
        keys: ["Harbor", "Pier"],
        key: ["Harbor", "Pier"],
        content: "Updated harbor text",
        enabled: true,
        disable: false,
        constant: false,
        strategy: { type: "selective", keys: ["Harbor", "Pier"] },
        order: 50,
      });
      expect(store[2]).toEqual({ uid: 3, content: "Nameless entry" });
      expect(store[3]).toMatchObject({
        name: "[CHAR_DOSSIER // Aria]",
        order: 0,
      });

      // Re-syncing the same entries updates in place without duplicating
      const second = await syncEntriesToStBranchWorldbook({
        api,
        characterName: "Elena",
        chatId: "chat-1",
        entries: [
          {
            keyTag: "[CHAR_DOSSIER // Aria]",
            keys: ["Aria", "Knight"],
            content: "Aria dossier v2",
            order: 52,
          },
        ],
      });
      expect(second.ok).toBe(true);
      expect(second.upsertedCount).toBe(1);
      expect(store).toHaveLength(4);
      expect(store[3]?.content).toBe("Aria dossier v2");
      expect(store[3]?.keys).toEqual(["Aria", "Knight"]);
    });

    it("forks from parent chat worldbook, copies inherited entries, and rebinds chat worldbook", async () => {
      const expectedBook = buildBranchWorldbookName("Elena", "branch-2");
      const inherited: StWorldbookEntry[] = [
        { uid: 10, name: "Parent Entry", content: "From parent", keys: ["Parent"] },
      ];
      const getWorldbook = vi.fn(async () => inherited);
      const createWorldbook = vi.fn(async () => undefined);
      const rebindChatWorldbook = vi.fn(async () => undefined);
      const updateWorldbookWith = vi.fn(
        async (_name: string, updater: (entries: StWorldbookEntry[]) => StWorldbookEntry[]) =>
          updater([...inherited]),
      );

      const res = await syncEntriesToStBranchWorldbook({
        api: {
          getChatWorldbookName: () => "  Parent_Book  ",
          getWorldbook,
          createWorldbook,
          rebindChatWorldbook,
          updateWorldbookWith,
        },
        characterName: "Elena",
        chatId: "branch-2",
        entries: [makeEntry()],
      });

      expect(res).toEqual({
        ok: true,
        bookName: expectedBook,
        forkedFrom: "Parent_Book",
        upsertedCount: 1,
      });
      expect(getWorldbook).toHaveBeenCalledWith("Parent_Book");
      expect(createWorldbook).toHaveBeenCalledWith(expectedBook, inherited);
      expect(rebindChatWorldbook).toHaveBeenCalledWith(expectedBook);
    });

    it("handles fork failures gracefully when getWorldbook or createWorldbook throws", async () => {
      const expectedBook = buildBranchWorldbookName("Elena", "branch-err");
      const getWorldbook = vi.fn(async () => {
        throw new Error("parent read failed");
      });
      const createWorldbook = vi.fn(async () => {
        throw new Error("already exists");
      });
      const rebindChatWorldbook = vi.fn(async () => undefined);
      const updateWorldbookWith = vi.fn(
        (_name: string, updater: (entries: StWorldbookEntry[]) => StWorldbookEntry[]) =>
          updater([]),
      );

      const res = await syncEntriesToStBranchWorldbook({
        api: {
          getChatWorldbookName: () => "Old_Book",
          getWorldbook,
          createWorldbook,
          rebindChatWorldbook,
          updateWorldbookWith,
        },
        characterName: "Elena",
        chatId: "branch-err",
        entries: [makeEntry()],
      });

      expect(res).toEqual({
        ok: true,
        bookName: expectedBook,
        forkedFrom: null,
        upsertedCount: 1,
      });
      expect(createWorldbook).toHaveBeenCalledWith(expectedBook, []);
      expect(rebindChatWorldbook).toHaveBeenCalledWith(expectedBook);
    });

    it("forks cleanly when getWorldbook and createWorldbook are absent during branch switch", async () => {
      const expectedBook = buildBranchWorldbookName("Elena", "branch-minimal");
      const rebindChatWorldbook = vi.fn();
      const updateWorldbookWith = vi.fn(
        (_name: string, updater: (entries: StWorldbookEntry[]) => StWorldbookEntry[]) =>
          updater([]),
      );

      const res = await syncEntriesToStBranchWorldbook({
        api: {
          getChatWorldbookName: () => "Previous_Book",
          rebindChatWorldbook,
          updateWorldbookWith,
        },
        characterName: "Elena",
        chatId: "branch-minimal",
        entries: [makeEntry()],
      });

      expect(res).toEqual({
        ok: true,
        bookName: expectedBook,
        forkedFrom: null,
        upsertedCount: 1,
      });
      expect(rebindChatWorldbook).toHaveBeenCalledWith(expectedBook);
    });

    it("creates and rebinds a fresh worldbook when chat has no bound worldbook, tolerating createWorldbook errors", async () => {
      const expectedBook = buildBranchWorldbookName("Elena", "fresh-chat");
      const createWorldbook = vi.fn(async () => {
        throw new Error("duplicate book");
      });
      const rebindChatWorldbook = vi.fn(async () => undefined);
      const updateWorldbookWith = vi.fn(
        (_name: string, updater: (entries: StWorldbookEntry[]) => StWorldbookEntry[]) =>
          updater([]),
      );

      const res = await syncEntriesToStBranchWorldbook({
        api: {
          getChatWorldbookName: () => "   ",
          createWorldbook,
          rebindChatWorldbook,
          updateWorldbookWith,
        },
        characterName: "Elena",
        chatId: "fresh-chat",
        entries: [makeEntry()],
      });

      expect(res).toEqual({
        ok: true,
        bookName: expectedBook,
        forkedFrom: null,
        upsertedCount: 1,
      });
      expect(createWorldbook).toHaveBeenCalledWith(expectedBook, []);
      expect(rebindChatWorldbook).toHaveBeenCalledWith(expectedBook);
    });

    it("falls back to getWorldbook + replaceWorldbook when updateWorldbookWith is unavailable", async () => {
      const expectedBook = buildBranchWorldbookName("Elena", "replace-path");
      const existing: StWorldbookEntry[] = [
        { uid: 5, name: "Manual", content: "Keep me", keys: ["Manual"] },
      ];
      const getWorldbook = vi.fn(async () => existing);
      const replaceWorldbook = vi.fn<NonNullable<StWorldbookApi["replaceWorldbook"]>>(
        async () => undefined,
      );

      const res = await syncEntriesToStBranchWorldbook({
        api: {
          getChatWorldbookName: () => expectedBook,
          getWorldbook,
          replaceWorldbook,
        },
        characterName: "Elena",
        chatId: "replace-path",
        entries: [makeEntry()],
      });

      expect(res).toEqual({
        ok: true,
        bookName: expectedBook,
        forkedFrom: null,
        upsertedCount: 1,
      });
      expect(getWorldbook).toHaveBeenCalledWith(expectedBook);
      expect(replaceWorldbook).toHaveBeenCalledTimes(1);
      const writtenEntries = replaceWorldbook.mock.calls[0]?.[1];
      expect(writtenEntries).toHaveLength(2);
      expect(writtenEntries?.[0]).toEqual(existing[0]);
      expect(writtenEntries?.[1]?.name).toBe("[LOC_DOSSIER // Harbor]");
    });

    it("recovers with empty base entries if getWorldbook throws during replaceWorldbook fallback", async () => {
      const expectedBook = buildBranchWorldbookName("Elena", "replace-err");
      const getWorldbook = vi.fn(async () => {
        throw new Error("book not found");
      });
      const replaceWorldbook = vi.fn<NonNullable<StWorldbookApi["replaceWorldbook"]>>(
        async () => undefined,
      );

      const res = await syncEntriesToStBranchWorldbook({
        api: {
          getWorldbook,
          replaceWorldbook,
        },
        characterName: "Elena",
        chatId: "replace-err",
        entries: [makeEntry()],
      });

      expect(res).toEqual({
        ok: true,
        bookName: expectedBook,
        forkedFrom: null,
        upsertedCount: 1,
      });
      expect(replaceWorldbook).toHaveBeenCalledTimes(1);
      expect(replaceWorldbook.mock.calls[0]?.[1]).toHaveLength(1);
    });

    it("returns ok: false with reason when no ST write API is available", async () => {
      const expectedBook = buildBranchWorldbookName("Elena", "no-write");
      const createWorldbook = vi.fn(async () => undefined);

      const res = await syncEntriesToStBranchWorldbook({
        api: {
          getChatWorldbookName: () => null,
          createWorldbook,
          getWorldbook: vi.fn(async () => []),
        },
        characterName: "Elena",
        chatId: "no-write",
        entries: [makeEntry()],
      });

      expect(res).toEqual({
        ok: false,
        bookName: expectedBook,
        forkedFrom: null,
        upsertedCount: 0,
        reason: "No SillyTavern worldbook write API available",
      });
      expect(createWorldbook).toHaveBeenCalledWith(expectedBook, []);
    });
  });

  describe("parseInitVarBlock", () => {
    it("parses valid JSON inside [InitVar]...[/InitVar] case-insensitively and with surrounding noise", () => {
      const text = [
        "Intro lore text",
        "[initvar]",
        "```json",
        '{"环境": {"地点": "雾港"}, "主角": {"金钱": 250}}',
        "```",
        "[/initvar]",
        "Trailing text",
      ].join("\n");

      expect(parseInitVarBlock(text)).toEqual({
        环境: { 地点: "雾港" },
        主角: { 金钱: 250 },
      });
    });

    it("parses unclosed [InitVar] block extending to end of text", () => {
      const text = 'Header\n[InitVar]\n{"flag": true, "count": 3}';
      expect(parseInitVarBlock(text)).toEqual({ flag: true, count: 3 });
    });

    it("returns null for empty input, missing block, missing braces, or malformed JSON", () => {
      expect(parseInitVarBlock("")).toBeNull();
      expect(parseInitVarBlock("no initvar tag here")).toBeNull();
      expect(parseInitVarBlock("[InitVar][/InitVar]")).toBeNull();
      expect(parseInitVarBlock("[InitVar]   [/InitVar]")).toBeNull();
      expect(parseInitVarBlock("[InitVar]plain text without object[/InitVar]")).toBeNull();
      expect(parseInitVarBlock("[InitVar]}reversed{[/InitVar]")).toBeNull();
      expect(parseInitVarBlock("[InitVar]{ broken: json }[/InitVar]")).toBeNull();
      expect(parseInitVarBlock('[InitVar][{"a":1},{"b":2}][/InitVar]')).toBeNull();
    });
  });
});

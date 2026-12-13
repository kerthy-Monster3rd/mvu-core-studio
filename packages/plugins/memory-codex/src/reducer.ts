import type {
  DomainEvent,
  PluginExecutionContext,
  PluginMutationOutput
} from "@mvu/protocol";
import type {
  MemoryCodexDelta,
  MemoryCodexState,
  MemoryEntryDelta,
  MemoryImportance,
  MemoryRecord
} from "./schema.js";
import {
  clampRecentWindow,
  DEFAULT_RECENT_WINDOW,
  isMemoryImportance,
  MAX_MEMORY_RECORDS,
  MAX_SUMMARY_LENGTH,
  MAX_TITLE_LENGTH,
  normalizeMemoryKeywords
} from "./schema.js";

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Deterministic eviction when record count exceeds MAX_MEMORY_RECORDS:
 * removes the oldest non-pinned record with the lowest importance first.
 * Falls back to dropping the oldest record if all records are pinned.
 */
function enforceRecordCap(records: readonly MemoryRecord[]): readonly MemoryRecord[] {
  if (records.length <= MAX_MEMORY_RECORDS) {
    return records;
  }
  const mutable = [...records];
  while (mutable.length > MAX_MEMORY_RECORDS) {
    let evictIdx = -1;
    let lowestImportance = 4;
    for (let i = 0; i < mutable.length; i++) {
      const rec = mutable[i];
      if (!rec || rec.pinned) continue;
      if (rec.importance < lowestImportance) {
        lowestImportance = rec.importance;
        evictIdx = i;
        if (lowestImportance === 1) break;
      }
    }
    if (evictIdx < 0) {
      evictIdx = 0;
    }
    mutable.splice(evictIdx, 1);
  }
  return mutable;
}

function appendMemoryEntry(
  state: MemoryCodexState,
  entry: MemoryEntryDelta,
  turn: number,
  activeRealmId: string | null
): { readonly state: MemoryCodexState; readonly record: MemoryRecord | null } {
  const title = entry.title.trim().slice(0, MAX_TITLE_LENGTH);
  const summary = entry.summary.trim().slice(0, MAX_SUMMARY_LENGTH);
  if (!title || !summary) {
    return { state, record: null };
  }

  const time = entry.time?.trim() || `T${turn}`;
  const importance: MemoryImportance = isMemoryImportance(entry.importance)
    ? entry.importance
    : 2;
  const pinned = entry.pinned === true;
  const keywords = normalizeMemoryKeywords(entry.keywords, title);
  const realmId =
    entry.realmScoped === true && activeRealmId ? activeRealmId : undefined;

  // Dedupe by explicit id or identical (title + summary)
  const existingIdx = state.records.findIndex(
    r =>
      (entry.id !== undefined && r.id === entry.id) ||
      (r.title === title && r.summary === summary)
  );

  if (existingIdx >= 0) {
    const existing = state.records[existingIdx];
    if (!existing) return { state, record: null };
    const updated: MemoryRecord = {
      ...existing,
      time,
      keywords:
        entry.keywords !== undefined
          ? normalizeMemoryKeywords(entry.keywords, title)
          : existing.keywords,
      importance:
        entry.importance !== undefined
          ? entry.importance
          : existing.importance,
      pinned: entry.pinned !== undefined ? entry.pinned : existing.pinned
    };
    const nextRecords = [...state.records];
    nextRecords[existingIdx] = updated;
    return {
      state: { ...state, records: nextRecords },
      record: updated
    };
  }

  const id = entry.id?.trim() || `mem_${state.nextSeq}`;
  const newRecord: MemoryRecord = {
    id,
    turn,
    time,
    title,
    summary,
    keywords,
    importance,
    pinned,
    ...(realmId !== undefined ? { realmId } : {})
  };

  return {
    state: {
      ...state,
      nextSeq: state.nextSeq + 1,
      records: enforceRecordCap([...state.records, newRecord])
    },
    record: newRecord
  };
}

export function createInitialMemoryCodexState(): MemoryCodexState {
  return {
    records: [],
    recentWindow: DEFAULT_RECENT_WINDOW,
    nextSeq: 1
  };
}

export function migrateMemoryCodexState(oldState: unknown): MemoryCodexState {
  if (!isPlainRecord(oldState)) {
    return createInitialMemoryCodexState();
  }
  const records: MemoryRecord[] = [];
  if (Array.isArray(oldState.records)) {
    let fallbackSeq = 1;
    for (const item of oldState.records) {
      if (!isPlainRecord(item)) continue;
      const title =
        typeof item.title === "string" ? item.title.trim().slice(0, MAX_TITLE_LENGTH) : "";
      const summary =
        typeof item.summary === "string"
          ? item.summary.trim().slice(0, MAX_SUMMARY_LENGTH)
          : "";
      if (!title || !summary) continue;
      const id =
        typeof item.id === "string" && item.id.trim().length > 0
          ? item.id.trim()
          : `mem_${fallbackSeq++}`;
      const turn =
        typeof item.turn === "number" && Number.isFinite(item.turn) && item.turn >= 0
          ? Math.floor(item.turn)
          : 0;
      const rawKw = Array.isArray(item.keywords)
        ? item.keywords.filter((x): x is string => typeof x === "string")
        : undefined;
      const realmId =
        typeof item.realmId === "string" && item.realmId.trim().length > 0
          ? item.realmId.trim()
          : undefined;
      records.push({
        id,
        turn,
        time: typeof item.time === "string" ? item.time : `T${turn}`,
        title,
        summary,
        keywords: normalizeMemoryKeywords(rawKw, title),
        importance: isMemoryImportance(item.importance) ? item.importance : 2,
        pinned: item.pinned === true,
        ...(realmId !== undefined ? { realmId } : {})
      });
    }
  }

  const recentWindow =
    typeof oldState.recentWindow === "number"
      ? clampRecentWindow(oldState.recentWindow)
      : DEFAULT_RECENT_WINDOW;
  const nextSeq =
    typeof oldState.nextSeq === "number" &&
    Number.isFinite(oldState.nextSeq) &&
    oldState.nextSeq > records.length
      ? Math.floor(oldState.nextSeq)
      : records.length + 1;

  return {
    records: enforceRecordCap(records),
    recentWindow,
    nextSeq
  };
}

export function reduceMemoryCodexState(
  prev: MemoryCodexState,
  delta: MemoryCodexDelta
): MemoryCodexState {
  let state = prev;
  if (typeof delta.recentWindow === "number") {
    state = {
      ...state,
      recentWindow: clampRecentWindow(delta.recentWindow)
    };
  }
  if (delta.entries) {
    for (const entry of delta.entries) {
      state = appendMemoryEntry(state, entry, state.nextSeq, null).state;
    }
  }
  return state;
}

export function reduceMemoryCodexStateV2(
  prev: MemoryCodexState,
  delta: MemoryCodexDelta,
  ctx: PluginExecutionContext
): PluginMutationOutput<MemoryCodexState> {
  let state = prev;
  if (typeof delta.recentWindow === "number") {
    state = {
      ...state,
      recentWindow: clampRecentWindow(delta.recentWindow)
    };
  }
  if (delta.entries) {
    const activeRealmId = ctx.activeRealm?.realmId ?? null;
    for (const entry of delta.entries) {
      state = appendMemoryEntry(
        state,
        entry,
        ctx.logicalClock.turn,
        activeRealmId
      ).state;
    }
  }
  return { nextState: state };
}

export function handleMemoryCodexAction(
  prev: MemoryCodexState,
  actionType: string,
  params: Readonly<Record<string, unknown>>,
  ctx: PluginExecutionContext
): PluginMutationOutput<MemoryCodexState> {
  switch (actionType) {
    case "add_memory": {
      const title = typeof params.title === "string" ? params.title.trim() : "";
      const summary =
        typeof params.summary === "string" ? params.summary.trim() : "";
      if (!title || !summary) {
        return { rejected: true, reason: "新增记忆需要有效的标题与摘要。" };
      }
      const keywords = Array.isArray(params.keywords)
        ? params.keywords.filter((x): x is string => typeof x === "string")
        : typeof params.keywords === "string"
          ? params.keywords
          : undefined;
      const importance = isMemoryImportance(params.importance)
        ? params.importance
        : 2;
      const pinned = params.pinned === true;
      const time = typeof params.time === "string" ? params.time : undefined;
      const realmScoped = params.realmScoped === true;

      const { state: nextState, record } = appendMemoryEntry(
        prev,
        {
          title,
          summary,
          importance,
          pinned,
          realmScoped,
          ...(keywords !== undefined ? { keywords } : {}),
          ...(time !== undefined ? { time } : {})
        },
        ctx.logicalClock.turn,
        ctx.activeRealm?.realmId ?? null
      );
      if (!record) {
        return { rejected: true, reason: "记忆写入失败。" };
      }
      return {
        nextState,
        actionFacts: [
          {
            summary: `归档记忆「${record.title}」`,
            tags: ["memory", "add"],
            payload: { id: record.id }
          }
        ]
      };
    }

    case "toggle_pin": {
      const id = typeof params.id === "string" ? params.id.trim() : "";
      const idx = prev.records.findIndex(r => r.id === id);
      if (idx < 0) {
        return { rejected: true, reason: `未找到记忆条目: ${id}` };
      }
      const target = prev.records[idx];
      if (!target) {
        return { rejected: true, reason: `未找到记忆条目: ${id}` };
      }
      const nextPinned = !target.pinned;
      const nextRecords = [...prev.records];
      nextRecords[idx] = { ...target, pinned: nextPinned };
      return {
        nextState: { ...prev, records: nextRecords },
        actionFacts: [
          {
            summary: `${nextPinned ? "置顶" : "取消置顶"}记忆「${target.title}」`,
            tags: ["memory", "pin"],
            payload: { id, pinned: nextPinned }
          }
        ]
      };
    }

    case "remove_memory": {
      const id = typeof params.id === "string" ? params.id.trim() : "";
      const target = prev.records.find(r => r.id === id);
      if (!target) {
        return { rejected: true, reason: `未找到记忆条目: ${id}` };
      }
      if (target.pinned) {
        return { rejected: true, reason: `记忆「${target.title}」已置顶，请先取消置顶再删除。` };
      }
      return {
        nextState: {
          ...prev,
          records: prev.records.filter(r => r.id !== id)
        },
        actionFacts: [
          {
            summary: `移除记忆「${target.title}」`,
            tags: ["memory", "remove"],
            payload: { id }
          }
        ]
      };
    }

    case "set_recent_window": {
      const raw = params.recentWindow;
      if (typeof raw !== "number" || !Number.isFinite(raw)) {
        return { rejected: true, reason: "最近窗口大小必须为有限数字。" };
      }
      const nextWindow = clampRecentWindow(raw);
      return {
        nextState: { ...prev, recentWindow: nextWindow },
        actionFacts: [
          {
            summary: `调整近期记忆常驻窗口为 ${nextWindow} 条`,
            tags: ["memory", "config"],
            payload: { recentWindow: nextWindow }
          }
        ]
      };
    }

    default:
      return { rejected: true, reason: `未知的 memory-codex 动作类型: ${actionType}` };
  }
}

export function handleMemoryCodexEvent(
  prev: MemoryCodexState,
  event: DomainEvent,
  ctx: PluginExecutionContext
): PluginMutationOutput<MemoryCodexState> {
  if (event.type === "memory.record") {
    const title =
      typeof event.payload.title === "string" ? event.payload.title.trim() : "";
    const summary =
      typeof event.payload.summary === "string" ? event.payload.summary.trim() : "";
    if (!title || !summary) {
      return { nextState: prev };
    }
    const keywords = Array.isArray(event.payload.keywords)
      ? event.payload.keywords.filter((x): x is string => typeof x === "string")
      : typeof event.payload.keywords === "string"
        ? event.payload.keywords
        : undefined;
    const importance = isMemoryImportance(event.payload.importance)
      ? event.payload.importance
      : 2;
    const pinned = event.payload.pinned === true;
    const realmScoped = event.payload.realmScoped === true;
    const { state } = appendMemoryEntry(
      prev,
      {
        title,
        summary,
        importance,
        pinned,
        realmScoped,
        ...(keywords !== undefined ? { keywords } : {})
      },
      ctx.logicalClock.turn,
      ctx.activeRealm?.realmId ?? null
    );
    return { nextState: state };
  }

  if (event.type === "mvu.baseline.collapsed") {
    const meterName =
      typeof event.payload.displayName === "string"
        ? event.payload.displayName
        : typeof event.payload.key === "string"
          ? event.payload.key
          : "底线";
    const { state } = appendMemoryEntry(
      prev,
      {
        title: `底线崩塌：${meterName}`,
        summary: `第 ${ctx.logicalClock.turn} 回合触发底线「${meterName}」归零崩塌。`,
        keywords: [meterName, "底线崩塌"],
        importance: 3
      },
      ctx.logicalClock.turn,
      ctx.activeRealm?.realmId ?? null
    );
    return { nextState: state };
  }

  return { nextState: prev };
}

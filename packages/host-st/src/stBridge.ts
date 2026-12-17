import type {
  AbortControllerLike,
  AbortSignalLike,
  FloorRecord,
  FloorStatus,
  HostMessageSnapshot,
  MvuPromptOverrideMap,
  MvuPromptSectionOverride,
  SessionStateEnvelope,
  SnapshotStorageCodec,
  SubApiRequest,
  SubApiResponse,
  SwipeSlotRecord,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import type { SubApiCustomPromptEntry, SubApiCustomPromptSlot } from "@mvu/subapi";
import { EXTENSION_SETTINGS_KEY, createLogicalAbortController } from "@mvu/protocol";
import {
  buildIsolatedWorldDomain,
  computeContentFingerprint,
  createDeterministicUid,
  createSwipeExtraMirror,
} from "@mvu/kernel";
import { importCharacterCardJson, importWorldbookJson } from "@mvu/importer-st";
import { resolveUiThemeId } from "@mvu/ui";
import type { MvuUiThemeId, ShellMessage, UiSubApiProfileOption } from "@mvu/ui";

export interface StEventSource {
  on(event: string, listener: (...args: unknown[]) => void): void;
  removeListener?(event: string, listener: (...args: unknown[]) => void): void;
  off?(event: string, listener: (...args: unknown[]) => void): void;
}

export interface StRawSwipeInfo {
  send_date?: string;
  extra?: Record<string, unknown>;
}

export interface StRawMessage {
  name?: string;
  is_user?: boolean;
  is_system?: boolean;
  mes?: string;
  send_date?: string;
  swipe_id?: number;
  swipes?: string[];
  swipe_info?: StRawSwipeInfo[];
  extra?: Record<string, unknown>;
}

export interface StContext {
  readonly chatId?: string;
  readonly characterId?: number | string;
  readonly characters?: ReadonlyArray<Record<string, unknown>>;
  readonly chat?: StRawMessage[];
  readonly eventSource?: StEventSource;
  readonly eventTypes?: Readonly<Record<string, string>>;
  readonly event_types?: Readonly<Record<string, string>>;
  readonly setExtensionPrompt?: (
    key: string,
    value: string,
    position?: number,
    depth?: number,
    scan?: boolean,
    role?: number,
  ) => void;
  readonly saveChat?: () => Promise<void>;
  readonly saveChatConditional?: () => Promise<void>;
  readonly saveSettingsDebounced?: () => void;
  readonly generate?: (
    type?: string,
    options?: Record<string, unknown>,
    dryRun?: boolean,
  ) => Promise<unknown>;
  readonly swipe?: {
    readonly right?: () => void;
    readonly left?: () => void;
  };
  readonly generateQuietPrompt?: (options: Record<string, unknown>) => Promise<string>;
  readonly ConnectionManagerRequestService?: {
    sendRequest: (
      profileId: string,
      prompt: unknown,
      maxTokens: number,
      custom?: Record<string, unknown>,
      overridePayload?: Record<string, unknown>,
    ) => Promise<unknown>;
  };
  readonly extensionPrompts?: Record<string, unknown>;
  readonly extensionSettings?: Record<string, unknown>;
}

export interface SillyTavernGlobal {
  getContext?: () => StContext;
}

declare global {
  interface Window {
    SillyTavern?: SillyTavernGlobal;
  }
}

export interface MvuHostStSettings {
  readonly subApiProfileId: string;
  readonly paintApiProfileId: string;
  readonly expandedByCharacter: Readonly<Record<string, boolean>>;
  readonly externalKeyboardEnterSend: boolean;
  readonly theme: MvuUiThemeId;
  /** Default false: never inject built-in plugin GM prompts into main AI unless explicitly enabled. */
  readonly includePluginGmPrompts: boolean;
  readonly subApiExtraNote: string;
  readonly subApiPromptOverrides: MvuPromptOverrideMap;
  readonly subApiCustomPrompts: readonly SubApiCustomPromptEntry[];
}

export const DEFAULT_HOST_ST_SETTINGS: MvuHostStSettings = {
  subApiProfileId: "",
  paintApiProfileId: "",
  expandedByCharacter: {},
  externalKeyboardEnterSend: false,
  theme: "default",
  includePluginGmPrompts: false,
  subApiExtraNote: "",
  subApiPromptOverrides: {},
  subApiCustomPrompts: [],
};

const nativeSignalRegistry = new WeakMap<AbortSignalLike, AbortSignal>();

export function createNativeAbortControllerAdapter(): AbortControllerLike {
  if (typeof globalThis.AbortController !== "function") {
    return createLogicalAbortController();
  }
  const native = new globalThis.AbortController();
  const listenerMap = new Map<() => void, EventListener>();

  const signal: AbortSignalLike = {
    get aborted(): boolean {
      return native.signal.aborted;
    },
    get reason(): unknown {
      return native.signal.reason;
    },
    addEventListener(_type: "abort", listener: () => void): void {
      if (listenerMap.has(listener)) {
        return;
      }
      const wrapped: EventListener = () => {
        listenerMap.delete(listener);
        listener();
      };
      listenerMap.set(listener, wrapped);
      native.signal.addEventListener("abort", wrapped, { once: true });
    },
    removeEventListener(_type: "abort", listener: () => void): void {
      const wrapped = listenerMap.get(listener);
      if (wrapped) {
        native.signal.removeEventListener("abort", wrapped);
        listenerMap.delete(listener);
      }
    },
  };

  nativeSignalRegistry.set(signal, native.signal);

  return {
    signal,
    abort(reason?: unknown): void {
      native.abort(reason);
    },
  };
}

export function lookupNativeAbortSignal(signal: AbortSignalLike): AbortSignal | undefined {
  return nativeSignalRegistry.get(signal);
}

function asMutableRecord(value: unknown): Record<string, unknown> | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return null;
  }
  return Object.prototype.toString.call(value) === "[object Object]"
    ? (value as Record<string, unknown>)
    : null;
}

function readNonEmptyString(
  record: Record<string, unknown> | null,
  key: string,
): string | undefined {
  if (!record) return undefined;
  const val = record[key];
  return typeof val === "string" && val.trim().length > 0 ? val.trim() : undefined;
}

export function readHostStSettings(ctx: StContext): MvuHostStSettings {
  const root = asMutableRecord(ctx.extensionSettings);
  const raw = asMutableRecord(root?.[EXTENSION_SETTINGS_KEY]);
  if (!raw) return DEFAULT_HOST_ST_SETTINGS;

  const subApiProfileId = typeof raw.subApiProfileId === "string" ? raw.subApiProfileId.trim() : "";
  const externalKeyboardEnterSend = Boolean(raw.externalKeyboardEnterSend);
  const theme = resolveUiThemeId(typeof raw.theme === "string" ? raw.theme : undefined);
  const rawExpanded = asMutableRecord(raw.expandedByCharacter);
  const expandedByCharacter: Record<string, boolean> = {};
  if (rawExpanded) {
    for (const [k, v] of Object.entries(rawExpanded)) {
      if (typeof v === "boolean") {
        expandedByCharacter[k] = v;
      }
    }
  }

  const paintApiProfileId =
    typeof raw.paintApiProfileId === "string" ? raw.paintApiProfileId.trim() : "";
  const includePluginGmPrompts = raw.includePluginGmPrompts === true;
  const subApiExtraNote = typeof raw.subApiExtraNote === "string" ? raw.subApiExtraNote : "";

  const subApiPromptOverrides: Record<string, MvuPromptSectionOverride> = {};
  const rawOverrides = asMutableRecord(raw.subApiPromptOverrides);
  if (rawOverrides) {
    for (const [k, v] of Object.entries(rawOverrides)) {
      const ov = asMutableRecord(v);
      if (!ov) continue;
      const entry: MvuPromptSectionOverride = {
        ...(typeof ov.enabled === "boolean" ? { enabled: ov.enabled } : {}),
        ...(typeof ov.content === "string" ? { content: ov.content } : {}),
      };
      subApiPromptOverrides[k] = entry;
    }
  }

  const validSlots = new Set<SubApiCustomPromptSlot>([
    "slot1_head",
    "slot2_after_dsl",
    "slot3_before_scene",
    "slot4_tail",
  ]);
  const subApiCustomPrompts: SubApiCustomPromptEntry[] = [];
  if (Array.isArray(raw.subApiCustomPrompts)) {
    for (const item of raw.subApiCustomPrompts) {
      const rec = asMutableRecord(item);
      if (!rec) continue;
      const id = readNonEmptyString(rec, "id");
      const slot =
        typeof rec.slot === "string" && validSlots.has(rec.slot as SubApiCustomPromptSlot)
          ? (rec.slot as SubApiCustomPromptSlot)
          : null;
      const content = typeof rec.content === "string" ? rec.content : "";
      if (id && slot) {
        subApiCustomPrompts.push({
          id,
          slot,
          enabled: rec.enabled !== false,
          content,
        });
      }
    }
  }

  return {
    subApiProfileId,
    paintApiProfileId,
    expandedByCharacter,
    externalKeyboardEnterSend,
    theme,
    includePluginGmPrompts,
    subApiExtraNote,
    subApiPromptOverrides,
    subApiCustomPrompts,
  };
}

export function writeHostStSettings(
  ctx: StContext,
  patch: Partial<MvuHostStSettings>,
): MvuHostStSettings {
  const current = readHostStSettings(ctx);
  const next: MvuHostStSettings = {
    subApiProfileId: patch.subApiProfileId ?? current.subApiProfileId,
    paintApiProfileId: patch.paintApiProfileId ?? current.paintApiProfileId,
    expandedByCharacter: patch.expandedByCharacter ?? current.expandedByCharacter,
    externalKeyboardEnterSend: patch.externalKeyboardEnterSend ?? current.externalKeyboardEnterSend,
    theme: patch.theme !== undefined ? resolveUiThemeId(patch.theme) : current.theme,
    includePluginGmPrompts: patch.includePluginGmPrompts ?? current.includePluginGmPrompts,
    subApiExtraNote: patch.subApiExtraNote ?? current.subApiExtraNote,
    subApiPromptOverrides: patch.subApiPromptOverrides ?? current.subApiPromptOverrides,
    subApiCustomPrompts: patch.subApiCustomPrompts ?? current.subApiCustomPrompts,
  };
  const root = asMutableRecord(ctx.extensionSettings);
  if (root) {
    root[EXTENSION_SETTINGS_KEY] = {
      subApiProfileId: next.subApiProfileId,
      paintApiProfileId: next.paintApiProfileId,
      expandedByCharacter: { ...next.expandedByCharacter },
      externalKeyboardEnterSend: next.externalKeyboardEnterSend,
      theme: next.theme,
      includePluginGmPrompts: next.includePluginGmPrompts,
      subApiExtraNote: next.subApiExtraNote,
      subApiPromptOverrides: { ...next.subApiPromptOverrides },
      subApiCustomPrompts: [...next.subApiCustomPrompts],
    };
  }
  if (typeof ctx.saveSettingsDebounced === "function") {
    ctx.saveSettingsDebounced();
  }
  return next;
}

export function listStConnectionProfiles(ctx: StContext): readonly UiSubApiProfileOption[] {
  const root = asMutableRecord(ctx.extensionSettings);
  const cm = asMutableRecord(root?.connectionManager);
  const rawProfiles = cm?.profiles;
  if (!Array.isArray(rawProfiles)) {
    return [];
  }
  const seen = new Set<string>();
  const options: UiSubApiProfileOption[] = [];
  for (const item of rawProfiles) {
    const rec = asMutableRecord(item);
    const id = readNonEmptyString(rec, "id");
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const name = readNonEmptyString(rec, "name") ?? id;
    const model = readNonEmptyString(rec, "model");
    options.push({
      id,
      label: model ? `${name} (${model})` : name,
    });
  }
  return options;
}

export function resolveActiveCharacterKey(ctx: StContext): string {
  if (typeof ctx.characterId === "number" || typeof ctx.characterId === "string") {
    return String(ctx.characterId);
  }
  return "default";
}

export function extractWorldDomainFromStContext(
  ctx: StContext,
  overrideCard?: unknown,
  overrideWorldbook?: unknown,
): WorldDomainSnapshot {
  let rawCard = overrideCard;
  if (rawCard === undefined && Array.isArray(ctx.characters) && ctx.characterId !== undefined) {
    const idx =
      typeof ctx.characterId === "number" ? ctx.characterId : Number.parseInt(ctx.characterId, 10);
    if (Number.isInteger(idx) && idx >= 0 && idx < ctx.characters.length) {
      rawCard = ctx.characters[idx];
    }
  }
  const cardRes = rawCard !== undefined ? importCharacterCardJson(rawCard) : null;
  const wbRes = overrideWorldbook !== undefined ? importWorldbookJson(overrideWorldbook) : null;
  return buildIsolatedWorldDomain({
    ...(cardRes?.ok ? { card: cardRes.data } : {}),
    ...(wbRes?.ok ? { worldbook: wbRes.data } : {}),
  });
}

function decodeStoredEnvelope(
  extra: Record<string, unknown> | null,
  codec: SnapshotStorageCodec,
): SessionStateEnvelope | null {
  const payload = readNonEmptyString(extra, "mvu_state_payload");
  if (!payload) return null;
  return codec.decode(payload);
}

export interface HydratedStChat {
  readonly floors: readonly FloorRecord[];
  readonly hostSnapshots: readonly HostMessageSnapshot[];
  readonly shellMessages: readonly ShellMessage[];
  readonly floorIndexToMessageIndex: ReadonlyMap<string, number>;
  readonly detectedShallowCopyIndices: readonly number[];
}

/**
 * Hydrates SillyTavern's raw ctx.chat[] into immutable FloorRecords, WAL
 * HostMessageSnapshots, and UI ShellMessages.
 * Enforces M0 Probe (c): detects shallow-copied mvu_swipe_uid collisions and
 * assigns unique swipeUids while mirroring turnUid across swipe slots.
 */
export function hydrateFloorsFromStChat(
  chat: readonly StRawMessage[],
  codec: SnapshotStorageCodec,
  chatId: string,
): HydratedStChat {
  const floors: FloorRecord[] = [];
  const hostSnapshots: HostMessageSnapshot[] = [];
  const shellMessages: ShellMessage[] = [];
  const floorIndexToMessageIndex = new Map<string, number>();
  const detectedShallowCopyIndices: number[] = [];

  for (let msgIdx = 0; msgIdx < chat.length; msgIdx++) {
    const msg = chat[msgIdx];
    if (!msg || typeof msg !== "object") continue;

    const role: FloorRecord["role"] = msg.is_system ? "system" : msg.is_user ? "user" : "assistant";
    const sendDate = typeof msg.send_date === "string" ? msg.send_date : "";
    const content = typeof msg.mes === "string" ? msg.mes : "";
    const topExtra = asMutableRecord(msg.extra);

    let turnUid = readNonEmptyString(topExtra, "mvu_turn_uid");
    if (!turnUid && Array.isArray(msg.swipe_info)) {
      for (const info of msg.swipe_info) {
        const swipeExtra = asMutableRecord(info?.extra);
        const mirrored = readNonEmptyString(swipeExtra, "mvu_turn_uid");
        if (mirrored) {
          turnUid = mirrored;
          break;
        }
      }
    }
    if (!turnUid) {
      turnUid = createDeterministicUid("turn", `${chatId}|${msgIdx}|${sendDate}`);
    }

    if (role !== "assistant") {
      const floor: FloorRecord = {
        turnUid,
        role,
        status: "idle",
        content,
        state: null,
        sendDate,
      };
      floors.push(floor);
      floorIndexToMessageIndex.set(turnUid, msgIdx);
      shellMessages.push({
        id: `${turnUid}-${msgIdx}`,
        role,
        text: content,
        turnUid,
      });
      continue;
    }

    const rawSwipes = Array.isArray(msg.swipes) && msg.swipes.length > 0 ? msg.swipes : [content];
    const activeSwipeIdx =
      typeof msg.swipe_id === "number" &&
      Number.isInteger(msg.swipe_id) &&
      msg.swipe_id >= 0 &&
      msg.swipe_id < rawSwipes.length
        ? msg.swipe_id
        : 0;

    const seenSwipeUids = new Set<string>();
    const swipeSlots: SwipeSlotRecord[] = [];
    const walSwipeSnapshots: Array<{
      readonly swipeIndex: number;
      readonly sendDate?: string;
      readonly content: string;
      readonly existingEnvelope: SessionStateEnvelope | null;
    }> = [];

    for (let sIdx = 0; sIdx < rawSwipes.length; sIdx++) {
      const rawSwipe = rawSwipes[sIdx];
      const swipeText = typeof rawSwipe === "string" ? rawSwipe : "";
      const swipeInfo = Array.isArray(msg.swipe_info) ? msg.swipe_info[sIdx] : undefined;
      const swipeExtra =
        asMutableRecord(swipeInfo?.extra) ?? (sIdx === activeSwipeIdx ? topExtra : null);
      const swipeSendDate =
        typeof swipeInfo?.send_date === "string" && swipeInfo.send_date.length > 0
          ? swipeInfo.send_date
          : sendDate;

      const rawSwipeUid = readNonEmptyString(swipeExtra, "mvu_swipe_uid");
      let swipeUid = rawSwipeUid ?? "";
      let shallowCopyLeak = false;
      if (!swipeUid || seenSwipeUids.has(swipeUid)) {
        if (swipeUid && seenSwipeUids.has(swipeUid)) {
          shallowCopyLeak = true;
          detectedShallowCopyIndices.push(msgIdx);
        }
        swipeUid = createDeterministicUid(
          "swipe",
          `${turnUid}|${sIdx}|${swipeSendDate}|${computeContentFingerprint(swipeText)}`,
        );
      }
      seenSwipeUids.add(swipeUid);

      let envelope = shallowCopyLeak ? null : decodeStoredEnvelope(swipeExtra, codec);
      const fingerprint = computeContentFingerprint(swipeText);
      let slotStatus: FloorStatus = "idle";
      if (envelope) {
        if (envelope.meta.contentFingerprint !== fingerprint) {
          slotStatus = "stale";
        } else {
          slotStatus = envelope.meta.status;
        }
      } else if (shallowCopyLeak) {
        slotStatus = "syncing_state";
        envelope = null;
      }

      swipeSlots.push({
        swipeUid,
        mirroredTurnUid: turnUid,
        sendDate: swipeSendDate,
        content: swipeText,
        contentFingerprint: fingerprint,
        status: slotStatus,
        state: envelope,
      });

      walSwipeSnapshots.push({
        swipeIndex: sIdx,
        sendDate: swipeSendDate,
        content: swipeText,
        existingEnvelope: envelope,
      });
    }

    const activeSlot = swipeSlots[activeSwipeIdx] ?? swipeSlots[0];
    const activeContent = activeSlot ? activeSlot.content : content;
    const activeState = activeSlot ? activeSlot.state : null;
    const activeStatus: FloorStatus = activeSlot ? activeSlot.status : "idle";
    const activeSwipeUid = activeSlot ? activeSlot.swipeUid : `${turnUid}_s0`;

    const floor: FloorRecord = {
      turnUid,
      role: "assistant",
      status: activeStatus,
      content: activeContent,
      state: activeState,
      activeSwipeUid,
      sendDate: activeSlot?.sendDate ?? sendDate,
      swipes: swipeSlots,
    };

    floors.push(floor);
    floorIndexToMessageIndex.set(turnUid, msgIdx);
    hostSnapshots.push({
      messageIndex: msgIdx,
      role: "assistant",
      sendDate: activeSlot?.sendDate ?? sendDate,
      content: activeContent,
      activeSwipeIndex: activeSwipeIdx,
      swipes: walSwipeSnapshots,
      existingEnvelope: activeState,
    });
    shellMessages.push({
      id: `${turnUid}-${activeSwipeUid}`,
      role: "assistant",
      text: activeContent,
      turnUid,
      status: activeStatus,
    });
  }

  return {
    floors,
    hostSnapshots,
    shellMessages,
    floorIndexToMessageIndex,
    detectedShallowCopyIndices,
  };
}

/**
 * Writes immutable turnUid mirror across every swipe_info[i].extra and persists
 * the active swipe's encoded snapshot into both msg.extra and swipe_info[activeIdx].extra.
 */
export function persistFloorToStMessage(
  msg: StRawMessage,
  floor: FloorRecord,
  codec: SnapshotStorageCodec,
  targetSwipeIndex?: number,
): { readonly ok: true; readonly bytes: number } | { readonly ok: false; readonly reason: string } {
  let encodedPayload: string | undefined;
  let bytes = 0;
  if (floor.state) {
    const encoded = codec.encode(floor.state);
    if (!encoded.ok) {
      return { ok: false, reason: encoded.detail ?? encoded.reason ?? "ENCODE_FAILED" };
    }
    encodedPayload = encoded.payload;
    bytes = encoded.byteLength;
  }

  const activeSwipeUid = floor.activeSwipeUid ?? `${floor.turnUid}_s0`;
  const mirror = createSwipeExtraMirror(floor.turnUid, activeSwipeUid, encodedPayload);

  const rawSwipesCount = Array.isArray(msg.swipes) ? msg.swipes.length : 0;
  const activeIdx =
    typeof msg.swipe_id === "number" &&
    Number.isInteger(msg.swipe_id) &&
    msg.swipe_id >= 0 &&
    msg.swipe_id <= 10_000
      ? msg.swipe_id
      : 0;

  const isNonActiveTarget =
    targetSwipeIndex !== undefined &&
    Number.isInteger(targetSwipeIndex) &&
    targetSwipeIndex >= 0 &&
    targetSwipeIndex <= 10_000 &&
    targetSwipeIndex !== activeIdx;

  if (!isNonActiveTarget) {
    if (!asMutableRecord(msg.extra)) {
      msg.extra = {};
    }
    const topExtra = asMutableRecord(msg.extra);
    if (topExtra) {
      topExtra.mvu_turn_uid = mirror.mvu_turn_uid;
      topExtra.mvu_swipe_uid = mirror.mvu_swipe_uid;
      if (mirror.mvu_state_payload !== undefined) {
        topExtra.mvu_state_payload = mirror.mvu_state_payload;
      } else {
        delete topExtra.mvu_state_payload;
      }
    }
  }

  const writeSwipeIdx = isNonActiveTarget ? targetSwipeIndex : activeIdx;

  if (isNonActiveTarget || rawSwipesCount > 0 || Array.isArray(msg.swipe_info)) {
    const count = Math.max(rawSwipesCount, msg.swipe_info?.length ?? 0, writeSwipeIdx + 1);
    if (!Array.isArray(msg.swipe_info)) {
      msg.swipe_info = [];
    }
    for (let i = 0; i < count; i++) {
      if (!msg.swipe_info[i]) {
        msg.swipe_info[i] = {};
      }
      const slotInfo = msg.swipe_info[i];
      if (!slotInfo) continue;
      if (!asMutableRecord(slotInfo.extra)) {
        slotInfo.extra = {};
      }
      const slotExtra = asMutableRecord(slotInfo.extra);
      if (!slotExtra) continue;
      slotExtra.mvu_turn_uid = floor.turnUid;
      if (i === writeSwipeIdx) {
        slotExtra.mvu_swipe_uid = mirror.mvu_swipe_uid;
        if (mirror.mvu_state_payload !== undefined) {
          slotExtra.mvu_state_payload = mirror.mvu_state_payload;
        } else {
          delete slotExtra.mvu_state_payload;
        }
      }
    }
  }

  return { ok: true, bytes };
}

function extractTextFromConnectionManagerResponse(res: unknown): string {
  if (typeof res === "string") return res;
  const rec = asMutableRecord(res);
  if (!rec) return "";
  if (typeof rec.content === "string") return rec.content;
  if (typeof rec.text === "string") return rec.text;
  if (Array.isArray(rec.choices) && rec.choices.length > 0) {
    const first = asMutableRecord(rec.choices[0]);
    const message = asMutableRecord(first?.message);
    if (typeof message?.content === "string") return message.content;
    if (typeof first?.text === "string") return first.text;
  }
  return "";
}

export function createStSubApiTransport(options: {
  readonly getFreshContext: () => StContext;
  readonly getSettings: () => MvuHostStSettings;
  readonly runWithQuietReentrancyGuard: <T>(task: () => Promise<T>) => Promise<T>;
}): (req: SubApiRequest) => Promise<SubApiResponse> {
  return async (req: SubApiRequest): Promise<SubApiResponse> => {
    if (req.signal.aborted) {
      throw new Error("Sub-API request aborted before dispatch");
    }

    const freshCtx = options.getFreshContext();
    const settings = options.getSettings();
    const profileId = settings.subApiProfileId;

    if (
      profileId.length > 0 &&
      freshCtx.ConnectionManagerRequestService &&
      typeof freshCtx.ConnectionManagerRequestService.sendRequest === "function"
    ) {
      const nativeSignal = lookupNativeAbortSignal(req.signal);
      const custom: Record<string, unknown> = {
        stream: false,
        extractData: true,
        includePreset: false,
        ...(nativeSignal ? { signal: nativeSignal } : {}),
      };
      const raw = await freshCtx.ConnectionManagerRequestService.sendRequest(
        profileId,
        [
          { role: "system", content: req.systemPrompt },
          { role: "user", content: req.userPrompt },
        ],
        512,
        custom,
      );
      return {
        rawText: extractTextFromConnectionManagerResponse(raw),
        channel: "connection_manager",
      };
    }

    const quietPromptFn = freshCtx.generateQuietPrompt;
    if (typeof quietPromptFn === "function") {
      const rawText = await options.runWithQuietReentrancyGuard(() =>
        quietPromptFn({
          quietPrompt: `${req.systemPrompt}\n\n${req.userPrompt}`,
          quietToLoud: false,
          skipWIAN: true,
        }),
      );
      return {
        rawText: typeof rawText === "string" ? rawText : "",
        channel: "quiet_fallback",
      };
    }

    throw new Error(
      "No SillyTavern sub-API transport available (ConnectionManagerRequestService / generateQuietPrompt missing)",
    );
  };
}

export function createStPainterFetcher(options: {
  readonly getFreshContext: () => StContext;
  readonly getSettings: () => MvuHostStSettings;
  readonly runWithQuietReentrancyGuard: <T>(task: () => Promise<T>) => Promise<T>;
}): {
  readonly callLlm: (
    cfg: { readonly maxTokens?: number; readonly signal?: AbortSignal },
    messages: readonly { readonly role: string; readonly content: string }[],
    signal?: AbortSignal,
  ) => Promise<string>;
} {
  return {
    async callLlm(cfg, messages, signal) {
      const effectiveSignal = signal ?? cfg.signal;
      if (effectiveSignal?.aborted) {
        throw new Error("Paint AI request aborted before dispatch");
      }

      const freshCtx = options.getFreshContext();
      const settings = options.getSettings();
      const profileId = settings.paintApiProfileId || settings.subApiProfileId;
      const maxTokens =
        typeof cfg.maxTokens === "number" && Number.isFinite(cfg.maxTokens) && cfg.maxTokens > 0
          ? Math.min(4096, Math.floor(cfg.maxTokens))
          : 1024;

      if (
        profileId.length > 0 &&
        freshCtx.ConnectionManagerRequestService &&
        typeof freshCtx.ConnectionManagerRequestService.sendRequest === "function"
      ) {
        const custom: Record<string, unknown> = {
          stream: false,
          extractData: true,
          includePreset: false,
          ...(effectiveSignal ? { signal: effectiveSignal } : {}),
        };
        const raw = await freshCtx.ConnectionManagerRequestService.sendRequest(
          profileId,
          messages.map((m) => ({ role: m.role, content: m.content })),
          maxTokens,
          custom,
        );
        return extractTextFromConnectionManagerResponse(raw);
      }

      const quietPromptFn = freshCtx.generateQuietPrompt;
      if (typeof quietPromptFn === "function") {
        const combined = messages.map((m) => `[${m.role}]\n${m.content}`).join("\n\n");
        const rawText = await options.runWithQuietReentrancyGuard(() =>
          quietPromptFn({
            quietPrompt: combined,
            quietToLoud: false,
            skipWIAN: true,
          }),
        );
        return typeof rawText === "string" ? rawText : "";
      }

      throw new Error("No SillyTavern Paint AI transport available");
    },
  };
}

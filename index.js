function jy() {
  let c = !1, v;
  const r = /* @__PURE__ */ new Set();
  return {
    signal: {
      get aborted() {
        return c;
      },
      get reason() {
        return v;
      },
      addEventListener(s, m) {
        if (c) {
          m();
          return;
        }
        r.add(m);
      },
      removeEventListener(s, m) {
        r.delete(m);
      }
    },
    abort(s) {
      if (c) return;
      c = !0, v = s;
      const m = [...r];
      r.clear();
      for (const N of m)
        N();
    }
  };
}
function By(c) {
  let v = 0;
  for (let r = 0; r < c.length; r++) {
    const o = c.charCodeAt(r);
    if (o <= 127)
      v += 1;
    else if (o <= 2047)
      v += 2;
    else if (o >= 55296 && o <= 56319) {
      const s = r + 1 < c.length ? c.charCodeAt(r + 1) : 0;
      s >= 56320 && s <= 57343 ? (v += 4, r++) : v += 3;
    } else o >= 56320 && o <= 57343, v += 3;
  }
  return v;
}
const qy = 8 * 1024, wy = 16 * 1024, Uv = "mvu_core_studio", Yy = 600, Ko = 3, Go = 6, Gy = 1;
function Ly(c, v = 2166136261) {
  let r = v >>> 0;
  for (let o = 0; o < c.length; o++)
    r ^= c.charCodeAt(o), r = Math.imul(r, 16777619);
  return r >>> 0;
}
function hu(c, v = 2166136261) {
  return Ly(c, v).toString(16).padStart(8, "0");
}
function Xy(c) {
  return c.replace(/\r\n?/g, `
`).trim();
}
function Sv(c) {
  const v = Xy(c), r = hu(v, 2166136261), o = hu(`${v.length}${v}`, 2654435769);
  return `${r}${o}`;
}
function fe(c) {
  if (typeof c != "object" || c === null || Array.isArray(c))
    return !1;
  const v = Object.getPrototypeOf(c);
  return v === Object.prototype || v === null;
}
function Jo(c, v = 32) {
  const r = /* @__PURE__ */ new Set(), o = (s, m, N) => {
    if (N > v)
      return {
        ok: !1,
        reason: "MAX_DEPTH_EXCEEDED",
        path: m,
        detail: `Nesting depth exceeded limit (${v})`
      };
    if (s === null)
      return { ok: !0 };
    const D = typeof s;
    if (D === "string" || D === "boolean")
      return { ok: !0 };
    if (D === "number")
      return Number.isFinite(s) ? { ok: !0 } : {
        ok: !1,
        reason: "NON_FINITE_NUMBER",
        path: m,
        detail: `Non-finite number (${String(s)}) is not allowed`
      };
    if (D === "bigint")
      return {
        ok: !1,
        reason: "BIGINT",
        path: m,
        detail: "BigInt values are not JSON-serializable"
      };
    if (D === "symbol")
      return {
        ok: !1,
        reason: "SYMBOL",
        path: m,
        detail: "Symbol values are not JSON-serializable"
      };
    if (D === "function")
      return {
        ok: !1,
        reason: "FUNCTION",
        path: m,
        detail: "Function values are not JSON-serializable"
      };
    if (D === "undefined")
      return {
        ok: !1,
        reason: "UNDEFINED_VALUE",
        path: m,
        detail: "Undefined values are not permitted in persisted state"
      };
    if (typeof s == "object" && s !== null) {
      if (r.has(s))
        return {
          ok: !1,
          reason: "CIRCULAR_REFERENCE",
          path: m,
          detail: "Circular reference detected"
        };
      if (Array.isArray(s)) {
        r.add(s);
        for (let H = 0; H < s.length; H++) {
          const A = o(s[H], `${m}[${H}]`, N + 1);
          if (!A.ok)
            return r.delete(s), A;
        }
        return r.delete(s), { ok: !0 };
      }
      if (!fe(s))
        return {
          ok: !1,
          reason: "UNSUPPORTED_OBJECT",
          path: m,
          detail: "Only plain JSON objects and arrays are allowed"
        };
      r.add(s);
      const C = Object.keys(s);
      for (const H of C) {
        const A = o(s[H], `${m}.${H}`, N + 1);
        if (!A.ok)
          return r.delete(s), A;
      }
      return r.delete(s), { ok: !0 };
    }
    return {
      ok: !1,
      reason: "UNSUPPORTED_OBJECT",
      path: m,
      detail: "Unsupported value type"
    };
  };
  return o(c, "$", 0);
}
function Ze(c) {
  const v = /* @__PURE__ */ new Set(), r = (o) => {
    if (!(typeof o != "object" || o === null) && !v.has(o)) {
      if (v.add(o), Array.isArray(o)) {
        for (const s of o)
          r(s);
        Object.freeze(o);
        return;
      }
      if (fe(o)) {
        for (const s of Object.keys(o))
          r(o[s]);
        Object.freeze(o);
        return;
      }
      Object.freeze(o);
    }
  };
  return r(c), c;
}
function Qy(c, v = 32) {
  const r = Jo(c, v);
  if (!r.ok)
    throw new TypeError(`Cannot clone non-serializable value at ${r.path}: ${r.detail}`);
  const o = (s) => {
    if (s === null || typeof s != "object")
      return s;
    if (Array.isArray(s))
      return s.map((m) => o(m));
    if (fe(s)) {
      const m = {};
      for (const N of Object.keys(s))
        m[N] = o(s[N]);
      return m;
    }
    return s;
  };
  return o(c);
}
const Vy = "mvu-full-snapshot-v1";
function Zy(c) {
  return c === "idle" || c === "streaming" || c === "syncing_state" || c === "committed" || c === "sync_failed" || c === "stale";
}
function Ky(c) {
  if (!fe(c))
    return null;
  const v = {};
  for (const r of Object.keys(c)) {
    if (r.length === 0)
      return null;
    const o = c[r];
    if (typeof o != "number" || !Number.isInteger(o) || o < 1)
      return null;
    v[r] = o;
  }
  return v;
}
function Jy(c) {
  if (!fe(c))
    return null;
  const v = c.turnUid, r = c.swipeUid, o = c.contentFingerprint, s = c.status, m = c.updatedAtMs, N = Ky(c.schemaVersions);
  return typeof v != "string" || v.length === 0 || typeof r != "string" || r.length === 0 || typeof o != "string" || o.length === 0 || !Zy(s) || typeof m != "number" || !Number.isFinite(m) || m < 0 || N === null ? null : {
    turnUid: v,
    swipeUid: r,
    contentFingerprint: o,
    status: s,
    updatedAtMs: m,
    schemaVersions: N
  };
}
function Mo(c) {
  if (!fe(c))
    return null;
  const v = Jy(c.meta);
  if (v === null)
    return null;
  const r = c.namespaces;
  if (!fe(r) || !Jo(r).ok)
    return null;
  const s = {};
  for (const m of Object.keys(r))
    s[m] = Qy(r[m]);
  return Ze({
    meta: v,
    namespaces: s
  });
}
function Hv(c) {
  const v = qy, r = wy;
  if (!Number.isFinite(v) || v <= 0 || !Number.isFinite(r) || r < v)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: Vy,
    encode(o) {
      const s = Jo(o);
      if (!s.ok)
        return {
          ok: !1,
          payload: "",
          byteLength: 0,
          warning: !1,
          exceededHardLimit: !1,
          reason: "NON_SERIALIZABLE",
          detail: `${s.path}: ${s.detail}`
        };
      const m = Mo(o);
      if (m === null)
        return {
          ok: !1,
          payload: "",
          byteLength: 0,
          warning: !1,
          exceededHardLimit: !1,
          reason: "INVALID_ENVELOPE",
          detail: "Envelope failed structural validation"
        };
      const N = JSON.stringify(m), D = By(N);
      return D > r ? {
        ok: !1,
        payload: "",
        byteLength: D,
        warning: !0,
        exceededHardLimit: !0,
        reason: "EXCEEDED_HARD_LIMIT",
        detail: `Snapshot size ${D} bytes exceeds hard limit ${r} bytes`
      } : {
        ok: !0,
        payload: N,
        byteLength: D,
        warning: D > v,
        exceededHardLimit: !1
      };
    },
    decode(o) {
      if (typeof o == "string") {
        if (o.trim().length === 0)
          return null;
        try {
          const s = JSON.parse(o);
          return Mo(s);
        } catch {
          return null;
        }
      }
      return Mo(o);
    }
  };
}
function ky(c) {
  return c.dryRun || c.rawType === "quiet" || c.quietReentrancyDepth > 0;
}
function Lo(c, v, r = Ko) {
  const o = Math.max(1, Math.floor(r)), s = c.filter((D) => D.chatId !== v.chatId), N = c.filter((D) => D.chatId === v.chatId).concat(v).sort((D, C) => D.savedAtMs - C.savedAtMs).slice(-o);
  return [...s, ...N];
}
function $y(c, v, r = Go, o = Ko) {
  const s = Lo(c, v, o), m = Math.max(1, Math.floor(r));
  return [...s].sort((D, C) => D.savedAtMs - C.savedAtMs).slice(-m);
}
function Fy(c, v) {
  return c === null ? !0 : c.meta.updatedAtMs < v.meta.updatedAtMs;
}
function Wy(c, v, r, o) {
  if (c.chatId !== v)
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry: c
    };
  const m = (o ?? Hv()).decode(c.envelope);
  if (m === null || m.meta.status !== "committed")
    return {
      action: "discard",
      reason: "INVALID_ENVELOPE",
      entry: c
    };
  let N = -1, D = -1, C = "active", H = null;
  for (const A of r) {
    if (A.role !== "assistant")
      continue;
    const b = A.swipes && A.activeSwipeIndex >= 0 && A.activeSwipeIndex < A.swipes.length ? A.swipes[A.activeSwipeIndex] : void 0, R = (b == null ? void 0 : b.sendDate) ?? A.sendDate, j = (b == null ? void 0 : b.content) ?? A.content, P = Sv(j);
    if (R === c.sendDate && P === c.normalizedContentFingerprint) {
      N = A.messageIndex, D = A.activeSwipeIndex, C = "active", H = b ? b.existingEnvelope : A.existingEnvelope;
      break;
    }
    if (A.swipes && A.swipes.length > 0) {
      for (let w = 0; w < A.swipes.length; w++) {
        if (w === A.activeSwipeIndex)
          continue;
        const L = A.swipes[w];
        if (!L)
          continue;
        const lt = L.sendDate ?? A.sendDate, Tt = Sv(L.content);
        if (lt === c.sendDate && Tt === c.normalizedContentFingerprint) {
          N = A.messageIndex, D = w, C = "swipe_scan", H = L.existingEnvelope;
          break;
        }
      }
      if (N >= 0)
        break;
    }
  }
  return N < 0 ? {
    action: "discard",
    reason: "NO_MATCHING_ASSISTANT_FLOOR",
    entry: c
  } : Fy(H, m) ? {
    action: "recover",
    messageIndex: N,
    matchedSwipeIndex: D,
    matchedVia: C,
    entry: c
  } : {
    action: "discard",
    reason: "EXISTING_STATE_NEWER_OR_EQUAL",
    entry: c
  };
}
function Iy(c, v, r, o) {
  const s = Hv(), m = [], N = /* @__PURE__ */ new Map();
  for (const D of c) {
    const C = Wy(D, v, r, s);
    if (C.action === "discard") {
      m.push(C);
      continue;
    }
    const H = `${C.messageIndex}:${C.matchedSwipeIndex}`, A = N.get(H);
    A ? C.entry.envelope.meta.updatedAtMs > A.entry.envelope.meta.updatedAtMs ? (m.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: A.entry
    }), N.set(H, C)) : m.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: C.entry
    }) : N.set(H, C);
  }
  return {
    recoveries: [...N.values()],
    discards: m
  };
}
const Py = Ze({
  probeId: "a",
  stVersion: "1.19.1",
  promptPollutionMarker: "MARKER_EXT_PROMPT_FOR_POLLUTION_CHECK",
  isolatedSubChannel: {
    channelName: "connection_manager",
    serverMessageCount: 1,
    roles: ["user"],
    emittedGenStartedCount: 0,
    leakedPromptMarker: !1
  },
  quietFallbackChannel: {
    channelName: "quiet_fallback",
    serverMessageCount: 7,
    emittedEvent: {
      mode: "normal",
      dryRun: !1,
      rawType: "quiet",
      quietReentrancyDepth: 0
    },
    quietPromptSample: "[QUIET_PROBE] extract state delta",
    expectedSkippedByGuard: !0
  },
  concurrencyOverlap: {
    subChannelStartMs: 1797052426814,
    subChannelEndMs: 1797052428101,
    mainGenerateStartMs: 1797052427448,
    mainGenerateEndMs: 1797052427555,
    overlappedClientSide: !0
  },
  abortBehavior: {
    clientAbortTriggerMs: 350,
    clientObservedAbortMs: 351,
    serverAbortedBeforeEnd: !1,
    lockedSwipeDebounceMs: Yy
  }
}), tg = Ze({
  probeId: "b",
  stVersion: "1.19.1",
  matrix: [
    {
      label: "normal_dry_run",
      rawType: "normal",
      mode: "normal",
      quietPromptArg: null,
      dryRun: !0,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: !0,
      expectedShouldWriteBack: !0
    },
    {
      label: "normal_live",
      rawType: "normal",
      mode: "normal",
      quietPromptArg: null,
      dryRun: !1,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: !1,
      expectedShouldWriteBack: !0
    },
    {
      label: "swipe_live",
      rawType: "swipe",
      mode: "swipe",
      quietPromptArg: null,
      dryRun: !1,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: !1,
      expectedShouldWriteBack: !0
    },
    {
      label: "regenerate_live",
      rawType: "regenerate",
      mode: "regenerate",
      quietPromptArg: null,
      dryRun: !1,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: !1,
      expectedShouldWriteBack: !0
    },
    {
      label: "continue_live",
      rawType: "continue",
      mode: "continue",
      quietPromptArg: null,
      dryRun: !1,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: !1,
      expectedShouldWriteBack: !0
    },
    {
      label: "impersonate_live",
      rawType: "impersonate",
      mode: "impersonate",
      quietPromptArg: null,
      dryRun: !1,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: !1,
      expectedShouldWriteBack: !1
    },
    {
      label: "quiet_subapi_fallback",
      rawType: "quiet",
      mode: "normal",
      quietPromptArg: "[QUIET_PROBE] extract state delta",
      dryRun: !1,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: !0,
      expectedShouldWriteBack: !0
    }
  ]
}), eg = Ze({
  probeId: "c",
  chatId: "Seraphina - 2026-12-12@05h16m06s913ms",
  assistantMessageIndex: 2,
  saveApiResolvedFromContext: "saveChat",
  turnUid: "turn-probe-c-001",
  initialSwipe0: {
    swipeUid: "swipe-uid-0",
    sendDate: "2026-12-12T05:16:08.100Z",
    content: "Seraphina draws her lantern as mist rolls over the cobbles."
  },
  newlyGeneratedSwipe1: {
    shallowCopiedSwipeUid: "swipe-uid-0",
    sendDate: "2026-12-12T05:16:10.250Z",
    content: "Seraphina checks the iron gate and listens for approaching boots."
  },
  newlyGeneratedSwipe2: {
    swipeUid: "swipe-uid-2",
    sendDate: "2026-12-12T05:16:12.468Z",
    content: "Seraphina raises her staff, igniting a pale blue ward against the gale."
  },
  roundTripSwitchSequence: [1, 0, 1, 0],
  deletedMiddleSwipeIndex: 1,
  postReloadPersisted: {
    activeSwipeIndex: 1,
    sendDate: "2026-12-12T05:16:12.468Z",
    survivingSwipeCount: 2,
    survivingSwipeUids: ["swipe-uid-0", "swipe-uid-2"]
  }
}), lg = Ze({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), ag = Ze({
  probeId: "e",
  viewportWidthPx: 390,
  viewportHeightPx: 844,
  pointerCoarse: !0,
  overlayScrollWidthPx: 390,
  overlayClientWidthPx: 390,
  hasRemInShadowCss: !1,
  minTouchTargetPx: 44,
  touchInputSequence: ["line1", "Enter", "line2"],
  expectedTouchValue: `line1
line2`,
  docKeydownLeakedCount: 0,
  promptStoreKey: Uv,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), ng = Ze({
  probeId: "f",
  releaseBranch: "st-release",
  v001Files: ["index.js", "legacy-v1.txt", "manifest.json"],
  duplicatePublishSkipped: !0,
  v002Files: ["index.js", "manifest.json"],
  removedLegacyFiles: ["legacy-v1.txt"],
  ffOnlyPullExitCode: 0,
  forcePushUsed: !1
});
Ze({
  environment: {
    stVersion: "1.19.1",
    stCommit: "82b64a4",
    viewport: "390x844",
    consoleErrors: 0,
    pageErrors: 0
  },
  probeA: Py,
  probeB: tg,
  probeC: eg,
  probeD: lg,
  probeE: ag,
  probeF: ng
});
const Xo = 200, ug = 2e3, ig = 4e3;
function Tl(c, v, r = ig) {
  const o = c[v];
  if (typeof o != "string") return "";
  const s = o.trim();
  return s.length <= r ? s : s.slice(0, r);
}
function Qo(c, v, r) {
  if (!Array.isArray(c)) return [];
  const o = [];
  for (const s of c) {
    if (o.length >= v) break;
    if (typeof s == "string") {
      const m = s.trim();
      m.length > 0 && o.push(m.length <= r ? m : m.slice(0, r));
    }
  }
  return o;
}
function jv(c) {
  if (typeof c == "string") {
    const v = c.trim();
    if (!v)
      return { ok: !1, reason: "Empty JSON input" };
    try {
      return { ok: !0, value: JSON.parse(v) };
    } catch (r) {
      return { ok: !1, reason: `JSON parse failed: ${r instanceof Error ? r.message : "Invalid JSON"}` };
    }
  }
  return typeof c == "object" && c !== null ? { ok: !0, value: c } : { ok: !1, reason: "Input must be a JSON string or object" };
}
function Bv(c, v) {
  let r = [];
  if (Array.isArray(c))
    r = c;
  else if (fe(c))
    r = Object.values(c);
  else
    return [];
  const o = [];
  for (let s = 0; s < r.length; s++) {
    if (o.length >= Xo) {
      v.push(`Worldbook entries capped at ${Xo}`);
      break;
    }
    const m = r[s];
    if (!fe(m)) continue;
    const N = Tl(m, "content", ug);
    if (!N) continue;
    const D = Array.isArray(m.keys) ? Qo(m.keys, 32, 64) : Qo(m.key, 32, 64), C = Tl(m, "comment", 128) || Tl(m, "name", 128) || `entry_${s}`, H = m.uid ?? m.id, A = typeof H == "string" || typeof H == "number" ? String(H) : `wb_${hu(`${C}:${N}`).slice(0, 8)}`, b = typeof m.enabled == "boolean" ? m.enabled : typeof m.disable == "boolean" ? !m.disable : !0, R = !!m.constant, j = m.order ?? m.insertion_order, P = typeof j == "number" && Number.isFinite(j) ? Math.floor(j) : s;
    o.push({
      uid: A,
      keys: D,
      comment: C,
      content: N,
      enabled: b,
      constant: R,
      order: P
    });
  }
  return o.sort((s, m) => s.order - m.order), o;
}
function cg(c) {
  const v = jv(c);
  if (!v.ok) return v;
  if (!fe(v.value))
    return { ok: !1, reason: "Character card root must be a plain object" };
  const r = v.value, o = [];
  let s = "legacy_v1", m = r;
  r.spec === "chara_card_v3" && fe(r.data) ? (s = "chara_card_v3", m = r.data) : (r.spec === "chara_card_v2" && fe(r.data) || fe(r.data) && typeof r.data.name == "string") && (s = "chara_card_v2", m = r.data);
  const N = Tl(m, "name", 128);
  if (!N)
    return { ok: !1, reason: "Character card missing required non-empty 'name'" };
  const D = Tl(m, "description"), C = Tl(m, "personality"), H = Tl(m, "scenario"), A = Tl(m, "first_mes"), b = Qo(m.tags, 32, 48);
  let R = [];
  fe(m.character_book) && (R = Bv(m.character_book.entries, o));
  const j = `char_${hu(`${s}:${N}:${D.slice(0, 128)}`)}`;
  return {
    ok: !0,
    data: Ze({
      spec: s,
      characterId: j,
      name: N,
      description: D,
      personality: C,
      scenario: H,
      firstMessage: A,
      tags: b,
      embeddedLoreEntries: R
    }),
    warnings: o
  };
}
function fg(c) {
  const v = jv(c);
  if (!v.ok) return v;
  const r = [];
  let o = "Imported Worldbook", s = null;
  if (Array.isArray(v.value))
    s = v.value;
  else if (fe(v.value)) {
    const C = Tl(v.value, "name", 128);
    C && (o = C), s = v.value.entries;
  } else
    return { ok: !1, reason: "Worldbook root must be an object or entry array" };
  const m = Bv(s, r);
  if (m.length === 0)
    return { ok: !1, reason: "Worldbook contains no valid entries with content" };
  const N = m.map((C) => `${C.uid}:${C.content.slice(0, 64)}`).join("|"), D = `world_${hu(`${o}:${N}`)}`;
  return {
    ok: !0,
    data: Ze({
      worldId: D,
      name: o,
      entries: m
    }),
    warnings: r
  };
}
function Ro(c) {
  var C, H, A, b, R, j, P, w;
  const v = [], r = /* @__PURE__ */ new Set(), o = (L) => {
    if (L)
      for (const lt of L)
        lt.enabled && (r.has(lt.uid) || (r.add(lt.uid), v.push(lt)));
  };
  o((C = c.worldbook) == null ? void 0 : C.entries), o((H = c.card) == null ? void 0 : H.embeddedLoreEntries), v.sort((L, lt) => L.order - lt.order);
  const s = v.slice(0, Xo).map((L) => `${L.keys.length > 0 ? `[${L.keys.join(", ")}] ` : ""}${L.comment}: ${L.content}`), m = c.worldIdOverride ?? ((A = c.worldbook) == null ? void 0 : A.worldId) ?? (c.card ? `world_from_${c.card.characterId}` : "world_default"), N = c.characterIdOverride ?? ((b = c.card) == null ? void 0 : b.characterId) ?? "char_default", D = {
    sourceSpec: ((R = c.card) == null ? void 0 : R.spec) ?? "worldbook_only",
    characterName: ((j = c.card) == null ? void 0 : j.name) ?? "",
    worldbookName: ((P = c.worldbook) == null ? void 0 : P.name) ?? "",
    scenario: ((w = c.card) == null ? void 0 : w.scenario) ?? "",
    tags: c.card ? [...c.card.tags] : [],
    activeLoreCount: s.length
  };
  return Ze({
    worldId: m,
    characterId: N,
    loreEntries: s,
    metadata: D
  });
}
const Ji = 40, Vo = 20, og = 2;
function Pl(c) {
  return typeof c == "object" && c !== null && !Array.isArray(c);
}
function Ht(c, v, r) {
  return typeof c == "number" && Number.isFinite(c) && c >= v && c <= r;
}
function _l(c, v, r) {
  return typeof c == "string" && c.length >= v && c.length <= r;
}
function Zo(c) {
  return c <= -25 ? "hostile" : c >= 70 ? "bonded" : c >= 25 ? "friendly" : "neutral";
}
function pv(c, v, r, o, s) {
  const m = o > s, N = c <= Math.floor(v * 0.2), D = r <= 0, C = [];
  return m && C.push("ENCUMBERED"), N && C.push("CRITICAL_HP"), D && C.push("EXHAUSTED"), { encumbered: m, criticalHp: N, exhausted: D, derivedTags: C };
}
function rg(c) {
  if (!Array.isArray(c)) return [];
  const v = [];
  for (const r of c) {
    if (v.length >= Ji) break;
    if (!Pl(r) || !_l(r.id, 1, 64) || !_l(r.name, 1, 64) || !Ht(r.qty, 1, 9999))
      continue;
    const o = r.weight !== void 0 && Ht(r.weight, 0, 500) ? r.weight : void 0;
    v.push({
      id: r.id,
      name: r.name,
      qty: Math.floor(r.qty),
      ...o !== void 0 ? { weight: o } : {}
    });
  }
  return v;
}
function sg(c) {
  if (!Array.isArray(c)) return [];
  const v = [];
  for (const r of c) {
    if (v.length >= Vo) break;
    if (!Pl(r) || !_l(r.actorId, 1, 64) || !_l(r.name, 1, 64) || !Ht(r.affinity, -100, 100))
      continue;
    const o = Math.round(r.affinity);
    v.push({
      actorId: r.actorId,
      name: r.name,
      affinity: o,
      tier: Zo(o)
    });
  }
  return v;
}
function dg(c) {
  if (!Array.isArray(c))
    return { ok: !1, reason: "inventoryAdd must be an array" };
  if (c.length > 10)
    return { ok: !1, reason: "inventoryAdd exceeds max 10 items per turn" };
  const v = [];
  for (const r of c) {
    if (!Pl(r))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!_l(r.id, 1, 64) || !_l(r.name, 1, 64))
      return { ok: !1, reason: "inventoryAdd id/name must be 1..64 chars" };
    if (!Ht(r.qty, 1, 999))
      return { ok: !1, reason: "inventoryAdd qty out of bounds (1..999)" };
    if (r.weight !== void 0 && !Ht(r.weight, 0, 500))
      return { ok: !1, reason: "inventoryAdd weight out of bounds (0..500)" };
    v.push({
      id: r.id,
      name: r.name,
      qty: Math.floor(r.qty),
      ...r.weight !== void 0 ? { weight: r.weight } : {}
    });
  }
  return { ok: !0, value: v };
}
function mg(c) {
  if (!Array.isArray(c))
    return { ok: !1, reason: "inventoryRemove must be an array" };
  if (c.length > 10)
    return { ok: !1, reason: "inventoryRemove exceeds max 10 items per turn" };
  const v = [];
  for (const r of c) {
    if (!Pl(r))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!_l(r.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!Ht(r.qty, 1, 999))
      return { ok: !1, reason: "inventoryRemove qty out of bounds (1..999)" };
    v.push({ id: r.id, qty: Math.floor(r.qty) });
  }
  return { ok: !0, value: v };
}
function vg(c) {
  if (!Array.isArray(c))
    return { ok: !1, reason: "relationshipDeltas must be an array" };
  if (c.length > 10)
    return { ok: !1, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  const v = [];
  for (const r of c) {
    if (!Pl(r))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!_l(r.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (r.name !== void 0 && !_l(r.name, 1, 64))
      return { ok: !1, reason: "relationshipDeltas name must be 1..64 chars" };
    if (!Ht(r.affinityDelta, -50, 50))
      return { ok: !1, reason: "relationshipDeltas affinityDelta out of bounds (-50..50)" };
    v.push({
      actorId: r.actorId,
      ...r.name !== void 0 ? { name: r.name } : {},
      affinityDelta: r.affinityDelta
    });
  }
  return { ok: !0, value: v };
}
function hg(c) {
  return Pl(c) && typeof c.hp == "number" && typeof c.maxHp == "number" && typeof c.encumbered == "boolean" && typeof c.criticalHp == "boolean" && typeof c.exhausted == "boolean";
}
function yg() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: og,
    initialState: () => ({
      hp: 100,
      maxHp: 100,
      mp: 50,
      maxMp: 50,
      stamina: 100,
      maxStamina: 100,
      gold: 0,
      load: 0,
      maxLoad: 50,
      encumbered: !1,
      criticalHp: !1,
      exhausted: !1,
      derivedTags: [],
      inventory: [],
      relationships: []
    }),
    migrate(c, v) {
      const r = this.initialState();
      if (!Pl(c) || !Ht(c.hp, 0, 9999) || !Ht(c.maxHp, 1, 9999) || !Ht(c.load, 0, 9999) || !Ht(c.maxLoad, 1, 9999))
        return r;
      const o = Math.min(c.hp, c.maxHp), s = c.maxHp, m = Ht(c.maxMp, 1, 9999) ? c.maxMp : r.maxMp, N = Ht(c.mp, 0, m) ? c.mp : Math.min(r.mp, m), D = Ht(c.maxStamina, 1, 9999) ? c.maxStamina : r.maxStamina, C = Ht(c.stamina, 0, D) ? c.stamina : Math.min(r.stamina, D), H = Ht(c.gold, 0, 9999999) ? Math.floor(c.gold) : r.gold, A = c.load, b = c.maxLoad, R = pv(o, s, C, A, b);
      return {
        hp: o,
        maxHp: s,
        mp: N,
        maxMp: m,
        stamina: C,
        maxStamina: D,
        gold: H,
        load: A,
        maxLoad: b,
        ...R,
        inventory: rg(c.inventory),
        relationships: sg(c.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: Ji,
        relationships: Vo
      },
      validate(c) {
        if (!Pl(c))
          return { ok: !1, reason: "Delta must be an object" };
        const v = c.hpDelta, r = c.mpDelta, o = c.staminaDelta, s = c.goldDelta, m = c.loadDelta;
        if (v !== void 0 && !Ht(v, -500, 500))
          return { ok: !1, reason: "hpDelta out of bounds" };
        if (r !== void 0 && !Ht(r, -500, 500))
          return { ok: !1, reason: "mpDelta out of bounds" };
        if (o !== void 0 && !Ht(o, -500, 500))
          return { ok: !1, reason: "staminaDelta out of bounds" };
        if (s !== void 0 && !Ht(s, -1e5, 1e5))
          return { ok: !1, reason: "goldDelta out of bounds" };
        if (m !== void 0 && !Ht(m, -200, 200))
          return { ok: !1, reason: "loadDelta out of bounds" };
        let N;
        if (c.inventoryAdd !== void 0) {
          const H = dg(c.inventoryAdd);
          if (!H.ok) return H;
          N = H.value;
        }
        let D;
        if (c.inventoryRemove !== void 0) {
          const H = mg(c.inventoryRemove);
          if (!H.ok) return H;
          D = H.value;
        }
        let C;
        if (c.relationshipDeltas !== void 0) {
          const H = vg(c.relationshipDeltas);
          if (!H.ok) return H;
          C = H.value;
        }
        return {
          ok: !0,
          value: {
            ...v !== void 0 ? { hpDelta: v } : {},
            ...r !== void 0 ? { mpDelta: r } : {},
            ...o !== void 0 ? { staminaDelta: o } : {},
            ...s !== void 0 ? { goldDelta: s } : {},
            ...m !== void 0 ? { loadDelta: m } : {},
            ...N !== void 0 ? { inventoryAdd: N } : {},
            ...D !== void 0 ? { inventoryRemove: D } : {},
            ...C !== void 0 ? { relationshipDeltas: C } : {}
          }
        };
      }
    },
    reduce(c, v, r) {
      const o = Math.max(0, Math.min(c.maxHp, c.hp + (v.hpDelta ?? 0))), s = Math.max(0, Math.min(c.maxMp, c.mp + (v.mpDelta ?? 0))), m = Math.max(
        0,
        Math.min(c.maxStamina, c.stamina + (v.staminaDelta ?? 0))
      ), N = Math.max(0, Math.floor(c.gold + (v.goldDelta ?? 0))), D = Math.max(0, c.load + (v.loadDelta ?? 0)), C = /* @__PURE__ */ new Map();
      for (const j of c.inventory)
        C.set(j.id, j);
      if (v.inventoryAdd)
        for (const j of v.inventoryAdd) {
          const P = C.get(j.id);
          P ? C.set(j.id, {
            ...P,
            name: j.name,
            qty: Math.min(9999, P.qty + j.qty),
            ...j.weight !== void 0 ? { weight: j.weight } : {}
          }) : C.size < Ji && C.set(j.id, {
            id: j.id,
            name: j.name,
            qty: j.qty,
            ...j.weight !== void 0 ? { weight: j.weight } : {}
          });
        }
      if (v.inventoryRemove)
        for (const j of v.inventoryRemove) {
          const P = C.get(j.id);
          if (!P) continue;
          const w = P.qty - j.qty;
          w <= 0 ? C.delete(j.id) : C.set(j.id, { ...P, qty: w });
        }
      const H = [...C.values()], A = /* @__PURE__ */ new Map();
      for (const j of c.relationships)
        A.set(j.actorId, j);
      if (v.relationshipDeltas)
        for (const j of v.relationshipDeltas) {
          const P = A.get(j.actorId);
          if (P) {
            const w = Math.max(-100, Math.min(100, Math.round(P.affinity + j.affinityDelta)));
            A.set(j.actorId, {
              actorId: P.actorId,
              name: j.name ?? P.name,
              affinity: w,
              tier: Zo(w)
            });
          } else if (A.size < Vo) {
            const w = Math.max(-100, Math.min(100, Math.round(j.affinityDelta)));
            A.set(j.actorId, {
              actorId: j.actorId,
              name: j.name ?? j.actorId,
              affinity: w,
              tier: Zo(w)
            });
          }
        }
      const b = [...A.values()], R = pv(o, c.maxHp, m, D, c.maxLoad);
      return {
        ...c,
        hp: o,
        mp: s,
        stamina: m,
        gold: N,
        load: D,
        ...R,
        inventory: H,
        relationships: b
      };
    },
    formatSummary(c) {
      const v = c.derivedTags.map((m) => `[${m}]`).join(" "), r = v.length > 0 ? ` ${v}` : "", o = c.inventory.length > 0 ? ` | Bag ${c.inventory.length}/${Ji}` : "", s = c.relationships.length > 0 ? ` | Rel ${c.relationships.map((m) => `${m.name}:${m.affinity}(${m.tier})`).join(",")}` : "";
      return `HP ${c.hp}/${c.maxHp} | MP ${c.mp}/${c.maxMp} | STA ${c.stamina}/${c.maxStamina} | Gold ${c.gold} | Load ${c.load}/${c.maxLoad}${o}${s}${r}`;
    },
    postCommit(c, v) {
      const r = c["core-stats-ref"];
      if (!hg(r))
        return [];
      const o = [];
      return r.criticalHp && o.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { hp: r.hp, maxHp: r.maxHp },
        tone: "critical",
        tags: ["CRITICAL_HP"]
      }), r.encumbered && o.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { load: r.load, maxLoad: r.maxLoad },
        tone: "warning",
        tags: ["ENCUMBERED"]
      }), r.exhausted && o.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { stamina: r.stamina },
        tone: "warning",
        tags: ["EXHAUSTED"]
      }), o;
    }
  };
}
function gg(c) {
  return !(c.key !== "Enter" || c.shiftKey || c.isComposing || c.keyCode === 229 || c.isCoarsePointer && !c.externalKeyboardEnterSend);
}
function bg() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(pointer: coarse)").matches;
}
var Uo = { exports: {} }, du = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ev;
function Sg() {
  if (Ev) return du;
  Ev = 1;
  var c = Symbol.for("react.transitional.element"), v = Symbol.for("react.fragment");
  function r(o, s, m) {
    var N = null;
    if (m !== void 0 && (N = "" + m), s.key !== void 0 && (N = "" + s.key), "key" in s) {
      m = {};
      for (var D in s)
        D !== "key" && (m[D] = s[D]);
    } else m = s;
    return s = m.ref, {
      $$typeof: c,
      type: o,
      key: N,
      ref: s !== void 0 ? s : null,
      props: m
    };
  }
  return du.Fragment = v, du.jsx = r, du.jsxs = r, du;
}
var Tv;
function pg() {
  return Tv || (Tv = 1, Uo.exports = Sg()), Uo.exports;
}
var O = pg(), Ho = { exports: {} }, W = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _v;
function Eg() {
  if (_v) return W;
  _v = 1;
  var c = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), m = Symbol.for("react.consumer"), N = Symbol.for("react.context"), D = Symbol.for("react.forward_ref"), C = Symbol.for("react.suspense"), H = Symbol.for("react.memo"), A = Symbol.for("react.lazy"), b = Symbol.for("react.activity"), R = Symbol.for("react.view_transition"), j = Symbol.iterator;
  function P(y) {
    return y === null || typeof y != "object" ? null : (y = j && y[j] || y["@@iterator"], typeof y == "function" ? y : null);
  }
  var w = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, L = Object.assign, lt = {};
  function Tt(y, M, V) {
    this.props = y, this.context = M, this.refs = lt, this.updater = V || w;
  }
  Tt.prototype.isReactComponent = {}, Tt.prototype.setState = function(y, M) {
    if (typeof y != "object" && typeof y != "function" && y != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, y, M, "setState");
  }, Tt.prototype.forceUpdate = function(y) {
    this.updater.enqueueForceUpdate(this, y, "forceUpdate");
  };
  function Yt() {
  }
  Yt.prototype = Tt.prototype;
  function ae(y, M, V) {
    this.props = y, this.context = M, this.refs = lt, this.updater = V || w;
  }
  var he = ae.prototype = new Yt();
  he.constructor = ae, L(he, Tt.prototype), he.isPureReactComponent = !0;
  var gt = Array.isArray;
  function J() {
  }
  var I = { H: null, A: null, T: null, S: null }, Kt = Object.prototype.hasOwnProperty;
  function Lt(y, M, V) {
    var Z = V.ref;
    return {
      $$typeof: c,
      type: y,
      key: M,
      ref: Z !== void 0 ? Z : null,
      props: V
    };
  }
  function Y(y, M) {
    return Lt(y.type, M, y.props);
  }
  function dt(y) {
    return typeof y == "object" && y !== null && y.$$typeof === c;
  }
  function Jt(y) {
    var M = { "=": "=0", ":": "=2" };
    return "$" + y.replace(/[=:]/g, function(V) {
      return M[V];
    });
  }
  var ze = /\/+/g;
  function Ct(y, M) {
    return typeof y == "object" && y !== null && y.key != null ? Jt("" + y.key) : M.toString(36);
  }
  function B(y) {
    switch (y.status) {
      case "fulfilled":
        return y.value;
      case "rejected":
        throw y.reason;
      default:
        switch (typeof y.status == "string" ? y.then(J, J) : (y.status = "pending", y.then(
          function(M) {
            y.status === "pending" && (y.status = "fulfilled", y.value = M);
          },
          function(M) {
            y.status === "pending" && (y.status = "rejected", y.reason = M);
          }
        )), y.status) {
          case "fulfilled":
            return y.value;
          case "rejected":
            throw y.reason;
        }
    }
    throw y;
  }
  function k(y, M, V, Z, ot) {
    var rt = typeof y;
    (rt === "undefined" || rt === "boolean") && (y = null);
    var mt = !1;
    if (y === null) mt = !0;
    else
      switch (rt) {
        case "bigint":
        case "string":
        case "number":
          mt = !0;
          break;
        case "object":
          switch (y.$$typeof) {
            case c:
            case v:
              mt = !0;
              break;
            case A:
              return mt = y._init, k(
                mt(y._payload),
                M,
                V,
                Z,
                ot
              );
          }
      }
    if (mt)
      return ot = ot(y), mt = Z === "" ? "." + Ct(y, 0) : Z, gt(ot) ? (V = "", mt != null && (V = mt.replace(ze, "$&/") + "/"), k(ot, M, V, "", function(il) {
        return il;
      })) : ot != null && (dt(ot) && (ot = Y(
        ot,
        V + (ot.key == null || y && y.key === ot.key ? "" : ("" + ot.key).replace(
          ze,
          "$&/"
        ) + "/") + mt
      )), M.push(ot)), 1;
    mt = 0;
    var X = Z === "" ? "." : Z + ":";
    if (gt(y))
      for (var F = 0; F < y.length; F++)
        Z = y[F], rt = X + Ct(Z, F), mt += k(
          Z,
          M,
          V,
          rt,
          ot
        );
    else if (F = P(y), typeof F == "function")
      for (y = F.call(y), F = 0; !(Z = y.next()).done; )
        Z = Z.value, rt = X + Ct(Z, F++), mt += k(
          Z,
          M,
          V,
          rt,
          ot
        );
    else if (rt === "object") {
      if (typeof y.then == "function")
        return k(
          B(y),
          M,
          V,
          Z,
          ot
        );
      throw M = String(y), Error(
        "Objects are not valid as a React child (found: " + (M === "[object Object]" ? "object with keys {" + Object.keys(y).join(", ") + "}" : M) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return mt;
  }
  function $(y, M, V) {
    if (y == null) return y;
    var Z = [], ot = 0;
    return k(y, Z, "", "", function(rt) {
      return M.call(V, rt, ot++);
    }), Z;
  }
  function _t(y) {
    if (y._status === -1) {
      var M = y._result, V = M();
      V.then(
        function(Z) {
          (y._status === 0 || y._status === -1) && (y._status = 1, y._result = Z, V.status === void 0 && (V.status = "fulfilled", V.value = Z));
        },
        function(Z) {
          (y._status === 0 || y._status === -1) && (y._status = 2, y._result = Z, V.status === void 0 && (V.status = "rejected", V.reason = Z));
        }
      ), y._status === -1 && (y._status = 0, y._result = V);
    }
    if (y._status === 1) return y._result.default;
    throw y._result;
  }
  var ht = typeof reportError == "function" ? reportError : function(y) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var M = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof y == "object" && y !== null && typeof y.message == "string" ? String(y.message) : String(y),
        error: y
      });
      if (!window.dispatchEvent(M)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", y);
      return;
    }
    console.error(y);
  };
  function we(y) {
    var M = I.T, V = {};
    V.types = M !== null ? M.types : null, I.T = V;
    try {
      var Z = y(), ot = I.S;
      ot !== null && ot(V, Z), typeof Z == "object" && Z !== null && typeof Z.then == "function" && Z.then(J, ht);
    } catch (rt) {
      ht(rt);
    } finally {
      M !== null && V.types !== null && (M.types = V.types), I.T = M;
    }
  }
  function ul(y) {
    var M = I.T;
    if (M !== null) {
      var V = M.types;
      V === null ? M.types = [y] : V.indexOf(y) === -1 && V.push(y);
    } else we(ul.bind(null, y));
  }
  var ea = {
    map: $,
    forEach: function(y, M, V) {
      $(
        y,
        function() {
          M.apply(this, arguments);
        },
        V
      );
    },
    count: function(y) {
      var M = 0;
      return $(y, function() {
        M++;
      }), M;
    },
    toArray: function(y) {
      return $(y, function(M) {
        return M;
      }) || [];
    },
    only: function(y) {
      if (!dt(y))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return y;
    }
  };
  return W.Activity = b, W.Children = ea, W.Component = Tt, W.Fragment = r, W.Profiler = s, W.PureComponent = ae, W.StrictMode = o, W.Suspense = C, W.ViewTransition = R, W.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = I, W.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(y) {
      return I.H.useMemoCache(y);
    }
  }, W.addTransitionType = ul, W.cache = function(y) {
    return function() {
      return y.apply(null, arguments);
    };
  }, W.cacheSignal = function() {
    return null;
  }, W.cloneElement = function(y, M, V) {
    if (y == null)
      throw Error(
        "The argument must be a React element, but you passed " + y + "."
      );
    var Z = L({}, y.props), ot = y.key;
    if (M != null)
      for (rt in M.key !== void 0 && (ot = "" + M.key), M)
        !Kt.call(M, rt) || rt === "key" || rt === "__self" || rt === "__source" || rt === "ref" && M.ref === void 0 || (Z[rt] = M[rt]);
    var rt = arguments.length - 2;
    if (rt === 1) Z.children = V;
    else if (1 < rt) {
      for (var mt = Array(rt), X = 0; X < rt; X++)
        mt[X] = arguments[X + 2];
      Z.children = mt;
    }
    return Lt(y.type, ot, Z);
  }, W.createContext = function(y) {
    return y = {
      $$typeof: N,
      _currentValue: y,
      _currentValue2: y,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, y.Provider = y, y.Consumer = {
      $$typeof: m,
      _context: y
    }, y;
  }, W.createElement = function(y, M, V) {
    var Z, ot = {}, rt = null;
    if (M != null)
      for (Z in M.key !== void 0 && (rt = "" + M.key), M)
        Kt.call(M, Z) && Z !== "key" && Z !== "__self" && Z !== "__source" && (ot[Z] = M[Z]);
    var mt = arguments.length - 2;
    if (mt === 1) ot.children = V;
    else if (1 < mt) {
      for (var X = Array(mt), F = 0; F < mt; F++)
        X[F] = arguments[F + 2];
      ot.children = X;
    }
    if (y && y.defaultProps)
      for (Z in mt = y.defaultProps, mt)
        ot[Z] === void 0 && (ot[Z] = mt[Z]);
    return Lt(y, rt, ot);
  }, W.createRef = function() {
    return { current: null };
  }, W.forwardRef = function(y) {
    return { $$typeof: D, render: y };
  }, W.isValidElement = dt, W.lazy = function(y) {
    return {
      $$typeof: A,
      _payload: { _status: -1, _result: y },
      _init: _t
    };
  }, W.memo = function(y, M) {
    return {
      $$typeof: H,
      type: y,
      compare: M === void 0 ? null : M
    };
  }, W.startTransition = we, W.unstable_useCacheRefresh = function() {
    return I.H.useCacheRefresh();
  }, W.use = function(y) {
    return I.H.use(y);
  }, W.useActionState = function(y, M, V) {
    return I.H.useActionState(y, M, V);
  }, W.useCallback = function(y, M) {
    return I.H.useCallback(y, M);
  }, W.useContext = function(y) {
    return I.H.useContext(y);
  }, W.useDebugValue = function() {
  }, W.useDeferredValue = function(y, M) {
    return I.H.useDeferredValue(y, M);
  }, W.useEffect = function(y, M) {
    return I.H.useEffect(y, M);
  }, W.useEffectEvent = function(y) {
    return I.H.useEffectEvent(y);
  }, W.useId = function() {
    return I.H.useId();
  }, W.useImperativeHandle = function(y, M, V) {
    return I.H.useImperativeHandle(y, M, V);
  }, W.useInsertionEffect = function(y, M) {
    return I.H.useInsertionEffect(y, M);
  }, W.useLayoutEffect = function(y, M) {
    return I.H.useLayoutEffect(y, M);
  }, W.useMemo = function(y, M) {
    return I.H.useMemo(y, M);
  }, W.useOptimistic = function(y, M) {
    return I.H.useOptimistic(y, M);
  }, W.useReducer = function(y, M, V) {
    return I.H.useReducer(y, M, V);
  }, W.useRef = function(y) {
    return I.H.useRef(y);
  }, W.useState = function(y) {
    return I.H.useState(y);
  }, W.useSyncExternalStore = function(y, M, V) {
    return I.H.useSyncExternalStore(
      y,
      M,
      V
    );
  }, W.useTransition = function() {
    return I.H.useTransition();
  }, W.version = "19.3.1", W;
}
var Nv;
function ko() {
  return Nv || (Nv = 1, Ho.exports = Eg()), Ho.exports;
}
var qe = ko();
const Tg = 60;
function _g(c) {
  const v = c.trim();
  if (!v) return null;
  try {
    const r = new URL(v);
    return r.protocol === "http:" || r.protocol === "https:" ? r.toString() : null;
  } catch {
    return null;
  }
}
function mu(c) {
  const v = [];
  let r = 0;
  const o = (s) => {
    if (!s) return;
    const m = v[v.length - 1];
    m && m.kind === "text" ? v[v.length - 1] = { kind: "text", value: m.value + s } : v.push({ kind: "text", value: s });
  };
  for (; r < c.length; ) {
    const s = c.charAt(r);
    if (s === "`") {
      const m = c.indexOf("`", r + 1);
      if (m > r + 1) {
        v.push({ kind: "code", value: c.slice(r + 1, m) }), r = m + 1;
        continue;
      }
    }
    if (s === "*" && c.charAt(r + 1) === "*") {
      const m = c.indexOf("**", r + 2);
      if (m > r + 2) {
        v.push({ kind: "strong", value: c.slice(r + 2, m) }), r = m + 2;
        continue;
      }
    }
    if (s === "*") {
      const m = c.indexOf("*", r + 1);
      if (m > r + 1) {
        v.push({ kind: "em", value: c.slice(r + 1, m) }), r = m + 1;
        continue;
      }
    }
    if (s === "[") {
      const m = c.indexOf("]", r + 1);
      if (m > r + 1 && c.charAt(m + 1) === "(") {
        const N = c.indexOf(")", m + 2);
        if (N > m + 2) {
          const D = c.slice(r + 1, m), C = c.slice(m + 2, N), H = _g(C);
          H ? v.push({ kind: "link", label: D, href: H }) : o(D), r = N + 1;
          continue;
        }
      }
    }
    o(s), r++;
  }
  return v;
}
function qv(c) {
  var m;
  const r = c.replace(/\r\n?/g, `
`).split(`
`), o = [];
  let s = 0;
  for (; s < r.length; ) {
    const D = (r[s] ?? "").trim();
    if (D.length === 0) {
      s++;
      continue;
    }
    if (D.startsWith("```")) {
      const A = D.slice(3).trim().slice(0, 24), b = [];
      for (s++; s < r.length; ) {
        const R = r[s] ?? "";
        if (R.trim().startsWith("```")) {
          s++;
          break;
        }
        b.push(R), s++;
      }
      o.push({ kind: "code_block", lang: A, code: b.join(`
`) });
      continue;
    }
    const C = /^(#{1,3})\s+(.+)$/.exec(D);
    if (C) {
      const A = ((m = C[1]) == null ? void 0 : m.length) ?? 1, b = A === 1 ? 1 : A === 2 ? 2 : 3;
      o.push({
        kind: "heading",
        level: b,
        inlines: mu(C[2] ?? "")
      }), s++;
      continue;
    }
    if (D.startsWith(">")) {
      const A = [];
      for (; s < r.length; ) {
        const b = (r[s] ?? "").trim();
        if (!b.startsWith(">")) break;
        A.push(mu(b.replace(/^>\s?/, ""))), s++;
      }
      o.push({ kind: "blockquote", lines: A });
      continue;
    }
    if (/^[-*+]\s+/.test(D)) {
      const A = [];
      for (; s < r.length; ) {
        const b = (r[s] ?? "").trim();
        if (!/^[-*+]\s+/.test(b)) break;
        A.push(mu(b.replace(/^[-*+]\s+/, ""))), s++;
      }
      o.push({ kind: "list", ordered: !1, items: A });
      continue;
    }
    if (/^\d+\.\s+/.test(D)) {
      const A = [];
      for (; s < r.length; ) {
        const b = (r[s] ?? "").trim();
        if (!/^\d+\.\s+/.test(b)) break;
        A.push(mu(b.replace(/^\d+\.\s+/, ""))), s++;
      }
      o.push({ kind: "list", ordered: !0, items: A });
      continue;
    }
    const H = [];
    for (; s < r.length; ) {
      const A = r[s] ?? "", b = A.trim();
      if (b.length === 0 || b.startsWith("```") || b.startsWith(">") || /^(#{1,3})\s+/.test(b) || /^[-*+]\s+/.test(b) || /^\d+\.\s+/.test(b))
        break;
      H.push(mu(A)), s++;
    }
    o.push({ kind: "paragraph", lines: H });
  }
  return o;
}
function Ng(c = Tg) {
  const v = Math.max(1, c), r = /* @__PURE__ */ new Map();
  return {
    parse(o) {
      const s = r.get(o);
      if (s)
        return r.delete(o), r.set(o, s), s;
      const m = qv(o);
      if (r.set(o, m), r.size > v) {
        const N = r.keys().next().value;
        N !== void 0 && r.delete(N);
      }
      return m;
    },
    size() {
      return r.size;
    },
    clear() {
      r.clear();
    }
  };
}
function Aa(c, v) {
  return c.map((r, o) => {
    const s = `${v}-${o}`;
    switch (r.kind) {
      case "text":
        return /* @__PURE__ */ O.jsx(qe.Fragment, { children: r.value }, s);
      case "strong":
        return /* @__PURE__ */ O.jsx("strong", { children: r.value }, s);
      case "em":
        return /* @__PURE__ */ O.jsx("em", { children: r.value }, s);
      case "code":
        return /* @__PURE__ */ O.jsx("code", { className: "mvu-md-code", children: r.value }, s);
      case "link":
        return /* @__PURE__ */ O.jsx(
          "a",
          {
            className: "mvu-md-link",
            href: r.href,
            target: "_blank",
            rel: "noopener noreferrer",
            children: r.label
          },
          s
        );
    }
  });
}
function Ag(c) {
  const v = c.cache ? c.cache.parse(c.text) : qv(c.text);
  return /* @__PURE__ */ O.jsx("div", { className: "mvu-md", children: v.map((r, o) => {
    const s = `b-${o}`;
    switch (r.kind) {
      case "heading":
        return r.level === 1 ? /* @__PURE__ */ O.jsx("h3", { className: "mvu-md-h1", children: Aa(r.inlines, s) }, s) : r.level === 2 ? /* @__PURE__ */ O.jsx("h4", { className: "mvu-md-h2", children: Aa(r.inlines, s) }, s) : /* @__PURE__ */ O.jsx("h5", { className: "mvu-md-h3", children: Aa(r.inlines, s) }, s);
      case "code_block":
        return /* @__PURE__ */ O.jsx("pre", { className: "mvu-md-pre", children: /* @__PURE__ */ O.jsx("code", { children: r.code }) }, s);
      case "blockquote":
        return /* @__PURE__ */ O.jsx("blockquote", { className: "mvu-md-quote", children: r.lines.map((m, N) => /* @__PURE__ */ O.jsx("p", { className: "mvu-md-p", children: Aa(m, `${s}-q-${N}`) }, `${s}-q-${N}`)) }, s);
      case "list":
        return r.ordered ? /* @__PURE__ */ O.jsx("ol", { className: "mvu-md-list", children: r.items.map((m, N) => /* @__PURE__ */ O.jsx("li", { children: Aa(m, `${s}-li-${N}`) }, `${s}-li-${N}`)) }, s) : /* @__PURE__ */ O.jsx("ul", { className: "mvu-md-list", children: r.items.map((m, N) => /* @__PURE__ */ O.jsx("li", { children: Aa(m, `${s}-li-${N}`) }, `${s}-li-${N}`)) }, s);
      case "paragraph":
        return /* @__PURE__ */ O.jsx("p", { className: "mvu-md-p", children: r.lines.map((m, N) => /* @__PURE__ */ O.jsxs(qe.Fragment, { children: [
          N > 0 ? /* @__PURE__ */ O.jsx("br", {}) : null,
          Aa(m, `${s}-l-${N}`)
        ] }, `${s}-l-${N}`)) }, s);
    }
  }) });
}
function xg(c) {
  const v = c.cues ?? [], r = c.summary.split("|").map((o) => o.trim()).filter((o) => o.length > 0);
  return /* @__PURE__ */ O.jsxs("section", { className: "mvu-stage", "data-mvu-stage": "true", "aria-label": "Neutral Card Stage", children: [
    /* @__PURE__ */ O.jsxs("div", { className: "mvu-stage-row", children: [
      /* @__PURE__ */ O.jsx("span", { className: "mvu-stage-label", children: "NeutralCardStage" }),
      c.budgetWarning ? /* @__PURE__ */ O.jsx("span", { className: "mvu-pill mvu-pill-warning", "data-mvu-budget-warn": "true", children: "快照体积预警 (>8KB)" }) : null,
      c.walNotice ? /* @__PURE__ */ O.jsx("span", { className: "mvu-pill mvu-pill-info", "data-mvu-wal-notice": "true", children: c.walNotice }) : null
    ] }),
    /* @__PURE__ */ O.jsx("div", { className: "mvu-stage-chips", children: r.length > 0 ? r.map((o, s) => /* @__PURE__ */ O.jsx("span", { className: "mvu-chip", children: o }, `chip-${s}`)) : /* @__PURE__ */ O.jsx("span", { className: "mvu-chip", children: c.summary || "等待状态同步…" }) }),
    v.length > 0 ? /* @__PURE__ */ O.jsx("div", { className: "mvu-cue-row", "data-mvu-cues": "true", children: v.slice(0, 4).map((o, s) => /* @__PURE__ */ O.jsx("span", { className: `mvu-pill mvu-pill-${o.tone}`, children: o.tags && o.tags.length > 0 ? o.tags.join("/") : o.type }, `cue-${s}`)) }) : null
  ] });
}
function zg(c) {
  if (!c.open) return null;
  const v = Object.entries(c.pluginSummaries ?? {}), r = c.circuitStates ?? [], o = c.diagnostics ?? [];
  return /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: c.onClose, children: /* @__PURE__ */ O.jsxs(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与诊断抽屉",
      onClick: (s) => s.stopPropagation(),
      children: [
        /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-header", children: [
          /* @__PURE__ */ O.jsx("h2", { className: "mvu-drawer-title", children: "状态与诊断" }),
          /* @__PURE__ */ O.jsx(
            "button",
            {
              type: "button",
              className: "mvu-btn",
              "data-mvu-drawer-close": "true",
              onClick: c.onClose,
              children: "关闭"
            }
          )
        ] }),
        /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-body", children: [
          /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "插件状态摘要" }),
            v.length === 0 ? /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : v.map(([s, m]) => /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-item", children: [
              /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-item-title", children: s }),
              /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-item-text", children: m })
            ] }, s))
          ] }),
          /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "插件熔断状态" }),
            r.length === 0 ? /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : r.map((s) => /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": s.pluginId, children: [
              /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-row", children: [
                /* @__PURE__ */ O.jsx("span", { className: "mvu-drawer-item-title", children: s.pluginId }),
                /* @__PURE__ */ O.jsxs(
                  "span",
                  {
                    className: `mvu-pill ${s.status === "circuit_open" ? "mvu-pill-critical" : s.status === "degraded" ? "mvu-pill-warning" : "mvu-pill-positive"}`,
                    children: [
                      s.status,
                      " (",
                      s.consecutiveFailures,
                      "/",
                      s.threshold,
                      ")"
                    ]
                  }
                )
              ] }),
              s.lastError ? /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-item-text", children: s.lastError }) : null,
              s.status === "circuit_open" && c.onResetCircuit ? /* @__PURE__ */ O.jsx(
                "button",
                {
                  type: "button",
                  className: "mvu-btn mvu-btn-sm",
                  onClick: () => {
                    var m;
                    return (m = c.onResetCircuit) == null ? void 0 : m.call(c, s.pluginId);
                  },
                  children: "恢复插件"
                }
              ) : null
            ] }, s.pluginId))
          ] }),
          /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 内存诊断（刷新即清）" }),
              o.length > 0 && c.onClearDiagnostics ? /* @__PURE__ */ O.jsx(
                "button",
                {
                  type: "button",
                  className: "mvu-btn mvu-btn-sm",
                  "data-mvu-clear-diag": "true",
                  onClick: c.onClearDiagnostics,
                  children: "清空"
                }
              ) : null
            ] }),
            o.length === 0 ? /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : o.slice().reverse().map((s) => /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
              /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-row", children: [
                /* @__PURE__ */ O.jsx("span", { className: "mvu-pill mvu-pill-critical", children: s.failureKind }),
                /* @__PURE__ */ O.jsxs("span", { className: "mvu-drawer-meta", children: [
                  "尝试 ",
                  s.attempts,
                  " 次 · ",
                  s.elapsedMs,
                  "ms"
                ] })
              ] }),
              /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-item-text", children: s.reason }),
              s.rawReplyPreview ? /* @__PURE__ */ O.jsx("pre", { className: "mvu-diag-pre", children: s.rawReplyPreview }) : null
            ] }, s.id))
          ] }),
          c.walNotice ? /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "本地 WAL 防丢档" }),
            /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-item-text", children: c.walNotice })
          ] }) : null,
          /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "输入设置" }),
            /* @__PURE__ */ O.jsxs("label", { className: "mvu-toggle-row", children: [
              /* @__PURE__ */ O.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: c.externalKeyboardEnterSend,
                  onChange: (s) => c.onToggleExternalKeyboardEnterSend(s.target.checked)
                }
              ),
              /* @__PURE__ */ O.jsx("span", { children: "触屏外接键盘回车发送（默认回车换行）" })
            ] })
          ] })
        ] })
      ]
    }
  ) });
}
const Og = "mvu_core_studio_wal", ta = "chat_entries", Dg = "mvu_core_studio_wal_v1";
function Cg(c) {
  return Array.isArray(c);
}
function jo(c) {
  try {
    if (typeof globalThis.localStorage > "u")
      return [];
    const v = globalThis.localStorage.getItem(c);
    if (!v) return [];
    const r = JSON.parse(v);
    return Cg(r) ? r : [];
  } catch {
    return [];
  }
}
function Av(c, v) {
  try {
    return typeof globalThis.localStorage > "u" ? !1 : (globalThis.localStorage.setItem(c, JSON.stringify(v)), !0);
  } catch {
    return !1;
  }
}
function Mg(c) {
  return new Promise((v, r) => {
    if (typeof globalThis.indexedDB > "u") {
      r(new Error("IndexedDB unavailable"));
      return;
    }
    const o = globalThis.indexedDB.open(c, 1);
    o.onupgradeneeded = () => {
      const s = o.result;
      s.objectStoreNames.contains(ta) || s.createObjectStore(ta, { keyPath: "chatId" });
    }, o.onsuccess = () => v(o.result), o.onerror = () => r(o.error ?? new Error("IndexedDB open failed"));
  });
}
function xv(c, v) {
  return new Promise((r, o) => {
    const N = c.transaction(ta, "readonly").objectStore(ta).get(v);
    N.onsuccess = () => {
      const D = N.result;
      r(D && Array.isArray(D.entries) ? D.entries : []);
    }, N.onerror = () => o(N.error ?? new Error("IndexedDB get failed"));
  });
}
function Rg(c, v) {
  return new Promise((r, o) => {
    const N = c.transaction(ta, "readwrite").objectStore(ta).put(v);
    N.onsuccess = () => r(), N.onerror = () => o(N.error ?? new Error("IndexedDB put failed"));
  });
}
function Ug(c, v) {
  return new Promise((r, o) => {
    const N = c.transaction(ta, "readwrite").objectStore(ta).delete(v);
    N.onsuccess = () => r(), N.onerror = () => o(N.error ?? new Error("IndexedDB delete failed"));
  });
}
function Hg(c = {}) {
  const v = c.dbName ?? Og, r = c.localStorageKey ?? Dg, o = c.maxPerChat ?? Ko, s = Math.min(
    Go,
    c.globalLruCap ?? Go
  );
  let m = !c.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", N = null, D = null;
  const C = /* @__PURE__ */ new Map();
  async function H() {
    if (m !== "indexeddb") return null;
    N || (N = Mg(v).then((w) => (D = w, w)));
    try {
      return await N;
    } catch {
      return m = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", N = null, null;
    }
  }
  async function A(w) {
    const L = await H();
    if (L)
      try {
        const Tt = await xv(L, w.chatId), Yt = Lo(Tt, w, o);
        await Rg(L, { chatId: w.chatId, entries: Yt });
        return;
      } catch {
        m = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (m === "localstorage") {
      const Tt = jo(r), Yt = $y(Tt, w, s);
      if (Av(r, Yt)) return;
      m = "memory";
    }
    const lt = C.get(w.chatId) ?? [];
    C.set(w.chatId, Lo(lt, w, o));
  }
  async function b(w) {
    const L = await H();
    if (L)
      try {
        return await xv(L, w);
      } catch {
        m = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return m === "localstorage" ? jo(r).filter((lt) => lt.chatId === w) : C.get(w) ?? [];
  }
  async function R(w) {
    const L = await H();
    if (L)
      try {
        await Ug(L, w);
        return;
      } catch {
        m = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (m === "localstorage") {
      const lt = jo(r).filter((Tt) => Tt.chatId !== w);
      Av(r, lt);
      return;
    }
    C.delete(w);
  }
  async function j(w, L) {
    const lt = await b(w), Tt = Iy(lt, w, L);
    return lt.length > 0 && Tt.discards.length === lt.length && await R(w), Tt;
  }
  function P() {
    D && (D.close(), D = null), N = null, C.clear();
  }
  return {
    getBackend: () => m,
    append: A,
    listForChat: b,
    clearChat: R,
    recoverForChat: j,
    dispose: P
  };
}
var Bo = { exports: {} }, vu = {}, qo = { exports: {} }, wo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zv;
function jg() {
  return zv || (zv = 1, (function(c) {
    function v(B, k) {
      var $ = B.length;
      B.push(k);
      t: for (; 0 < $; ) {
        var _t = $ - 1 >>> 1, ht = B[_t];
        if (0 < s(ht, k))
          B[_t] = k, B[$] = ht, $ = _t;
        else break t;
      }
    }
    function r(B) {
      return B.length === 0 ? null : B[0];
    }
    function o(B) {
      if (B.length === 0) return null;
      var k = B[0], $ = B.pop();
      if ($ !== k) {
        B[0] = $;
        t: for (var _t = 0, ht = B.length, we = ht >>> 1; _t < we; ) {
          var ul = 2 * (_t + 1) - 1, ea = B[ul], y = ul + 1, M = B[y];
          if (0 > s(ea, $))
            y < ht && 0 > s(M, ea) ? (B[_t] = M, B[y] = $, _t = y) : (B[_t] = ea, B[ul] = $, _t = ul);
          else if (y < ht && 0 > s(M, $))
            B[_t] = M, B[y] = $, _t = y;
          else break t;
        }
      }
      return k;
    }
    function s(B, k) {
      var $ = B.sortIndex - k.sortIndex;
      return $ !== 0 ? $ : B.id - k.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var m = performance;
      c.unstable_now = function() {
        return m.now();
      };
    } else {
      var N = Date, D = N.now();
      c.unstable_now = function() {
        return N.now() - D;
      };
    }
    var C = [], H = [], A = 1, b = null, R = 3, j = !1, P = !1, w = !1, L = !1, lt = typeof setTimeout == "function" ? setTimeout : null, Tt = typeof clearTimeout == "function" ? clearTimeout : null, Yt = typeof setImmediate < "u" ? setImmediate : null;
    function ae(B) {
      for (var k = r(H); k !== null; ) {
        if (k.callback === null) o(H);
        else if (k.startTime <= B)
          o(H), k.sortIndex = k.expirationTime, v(C, k);
        else break;
        k = r(H);
      }
    }
    function he(B) {
      if (w = !1, ae(B), !P)
        if (r(C) !== null)
          P = !0, gt || (gt = !0, dt());
        else {
          var k = r(H);
          k !== null && Ct(he, k.startTime - B);
        }
    }
    var gt = !1, J = -1, I = 5, Kt = -1;
    function Lt() {
      return L ? !0 : !(c.unstable_now() - Kt < I);
    }
    function Y() {
      if (L = !1, gt) {
        var B = c.unstable_now();
        Kt = B;
        var k = !0;
        try {
          t: {
            P = !1, w && (w = !1, Tt(J), J = -1), j = !0;
            var $ = R;
            try {
              e: {
                for (ae(B), b = r(C); b !== null && !(b.expirationTime > B && Lt()); ) {
                  var _t = b.callback;
                  if (typeof _t == "function") {
                    b.callback = null, R = b.priorityLevel;
                    var ht = _t(
                      b.expirationTime <= B
                    );
                    if (B = c.unstable_now(), typeof ht == "function") {
                      b.callback = ht, ae(B), k = !0;
                      break e;
                    }
                    b === r(C) && o(C), ae(B);
                  } else o(C);
                  b = r(C);
                }
                if (b !== null) k = !0;
                else {
                  var we = r(H);
                  we !== null && Ct(
                    he,
                    we.startTime - B
                  ), k = !1;
                }
              }
              break t;
            } finally {
              b = null, R = $, j = !1;
            }
            k = void 0;
          }
        } finally {
          k ? dt() : gt = !1;
        }
      }
    }
    var dt;
    if (typeof Yt == "function")
      dt = function() {
        Yt(Y);
      };
    else if (typeof MessageChannel < "u") {
      var Jt = new MessageChannel(), ze = Jt.port2;
      Jt.port1.onmessage = Y, dt = function() {
        ze.postMessage(null);
      };
    } else
      dt = function() {
        lt(Y, 0);
      };
    function Ct(B, k) {
      J = lt(function() {
        B(c.unstable_now());
      }, k);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(B) {
      B.callback = null;
    }, c.unstable_forceFrameRate = function(B) {
      0 > B || 125 < B ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : I = 0 < B ? Math.floor(1e3 / B) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return R;
    }, c.unstable_next = function(B) {
      switch (R) {
        case 1:
        case 2:
        case 3:
          var k = 3;
          break;
        default:
          k = R;
      }
      var $ = R;
      R = k;
      try {
        return B();
      } finally {
        R = $;
      }
    }, c.unstable_requestPaint = function() {
      L = !0;
    }, c.unstable_runWithPriority = function(B, k) {
      switch (B) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          B = 3;
      }
      var $ = R;
      R = B;
      try {
        return k();
      } finally {
        R = $;
      }
    }, c.unstable_scheduleCallback = function(B, k, $) {
      var _t = c.unstable_now();
      switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? _t + $ : _t) : $ = _t, B) {
        case 1:
          var ht = -1;
          break;
        case 2:
          ht = 250;
          break;
        case 5:
          ht = 1073741823;
          break;
        case 4:
          ht = 1e4;
          break;
        default:
          ht = 5e3;
      }
      return ht = $ + ht, B = {
        id: A++,
        callback: k,
        priorityLevel: B,
        startTime: $,
        expirationTime: ht,
        sortIndex: -1
      }, $ > _t ? (B.sortIndex = $, v(H, B), r(C) === null && B === r(H) && (w ? (Tt(J), J = -1) : w = !0, Ct(he, $ - _t))) : (B.sortIndex = ht, v(C, B), P || j || (P = !0, gt || (gt = !0, dt()))), B;
    }, c.unstable_shouldYield = Lt, c.unstable_wrapCallback = function(B) {
      var k = R;
      return function() {
        var $ = R;
        R = k;
        try {
          return B.apply(this, arguments);
        } finally {
          R = $;
        }
      };
    };
  })(wo)), wo;
}
var Ov;
function Bg() {
  return Ov || (Ov = 1, qo.exports = jg()), qo.exports;
}
var Yo = { exports: {} }, ee = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Dv;
function qg() {
  if (Dv) return ee;
  Dv = 1;
  var c = ko();
  function v(A) {
    var b = "https://react.dev/errors/" + A;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var R = 2; R < arguments.length; R++)
        b += "&args[]=" + encodeURIComponent(arguments[R]);
    }
    return "Minified React error #" + A + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var o = {
    d: {
      f: r,
      r: function() {
        throw Error(v(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, s = Symbol.for("react.portal"), m = Symbol.for("react.recoverable"), N = Symbol.for("react.optimistic_key");
  function D(A, b, R) {
    var j = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: j == null ? null : j === N ? N : "" + j,
      children: A,
      containerInfo: b,
      implementation: R
    };
  }
  var C = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function H(A, b) {
    if (A === "font") return "";
    if (typeof b == "string")
      return b === "use-credentials" ? b : "";
  }
  return ee.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ee.browser = function(A) {
    return { $$typeof: m, _reason: A };
  }, ee.createPortal = function(A, b) {
    var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
      throw Error(v(299));
    return D(A, b, null, R);
  }, ee.flushSync = function(A) {
    var b = C.T, R = o.p;
    try {
      if (C.T = null, o.p = 2, A) return A();
    } finally {
      C.T = b, o.p = R, o.d.f();
    }
  }, ee.preconnect = function(A, b) {
    typeof A == "string" && (b ? (b = b.crossOrigin, b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null, o.d.C(A, b));
  }, ee.prefetchDNS = function(A) {
    typeof A == "string" && o.d.D(A);
  }, ee.preinit = function(A, b) {
    if (typeof A == "string" && b && typeof b.as == "string") {
      var R = b.as, j = H(R, b.crossOrigin), P = typeof b.integrity == "string" ? b.integrity : void 0, w = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
      R === "style" ? o.d.S(
        A,
        typeof b.precedence == "string" ? b.precedence : void 0,
        {
          crossOrigin: j,
          integrity: P,
          fetchPriority: w
        }
      ) : R === "script" && o.d.X(A, {
        crossOrigin: j,
        integrity: P,
        fetchPriority: w,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0
      });
    }
  }, ee.preinitModule = function(A, b) {
    if (typeof A == "string")
      if (typeof b == "object" && b !== null) {
        if (b.as == null || b.as === "script") {
          var R = H(
            b.as,
            b.crossOrigin
          );
          o.d.M(A, {
            crossOrigin: R,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
            nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
          });
        }
      } else b == null && o.d.M(A);
  }, ee.preload = function(A, b) {
    if (typeof A == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
      var R = b.as, j = H(R, b.crossOrigin);
      o.d.L(A, R, {
        crossOrigin: j,
        integrity: typeof b.integrity == "string" ? b.integrity : void 0,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0,
        type: typeof b.type == "string" ? b.type : void 0,
        fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
        referrerPolicy: typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
        imageSrcSet: typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
        imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
        media: typeof b.media == "string" ? b.media : void 0
      });
    }
  }, ee.preloadModule = function(A, b) {
    if (typeof A == "string")
      if (b) {
        var R = H(b.as, b.crossOrigin);
        o.d.m(A, {
          as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
          crossOrigin: R,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
        });
      } else o.d.m(A);
  }, ee.requestFormReset = function(A) {
    o.d.r(A);
  }, ee.unstable_batchedUpdates = function(A, b) {
    return A(b);
  }, ee.useFormState = function(A, b, R) {
    return C.H.useFormState(A, b, R);
  }, ee.useFormStatus = function() {
    return C.H.useHostTransitionStatus();
  }, ee.version = "19.3.1", ee;
}
var Cv;
function wg() {
  if (Cv) return Yo.exports;
  Cv = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (v) {
        console.error(v);
      }
  }
  return c(), Yo.exports = qg(), Yo.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Mv;
function Yg() {
  if (Mv) return vu;
  Mv = 1;
  var c = Bg(), v = ko(), r = wg();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function m(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function N(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function D(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function C(t) {
    if (m(t) !== t)
      throw Error(o(188));
  }
  function H(t) {
    var e = t.alternate;
    if (!e) {
      if (e = m(t), e === null) throw Error(o(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return C(n), t;
          if (u === a) return C(n), e;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var i = !1, f = n.child; f; ) {
          if (f === l) {
            i = !0, l = n, a = u;
            break;
          }
          if (f === a) {
            i = !0, a = n, l = u;
            break;
          }
          f = f.sibling;
        }
        if (!i) {
          for (f = u.child; f; ) {
            if (f === l) {
              i = !0, l = u, a = n;
              break;
            }
            if (f === a) {
              i = !0, a = u, l = n;
              break;
            }
            f = f.sibling;
          }
          if (!i) throw Error(o(189));
        }
      }
      if (l.alternate !== a) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? t : e;
  }
  function A(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = A(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function b(t, e, l, a, n, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && b(
        t.child,
        e,
        l,
        a,
        n,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function R(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function j(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function P(t) {
    var e = [null, null], l = R(t);
    return l === null || w(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function w(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && w(
        t,
        e,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function L(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var lt = null, Tt = null;
  function Yt(t, e, l) {
    return t === l ? !0 : t === e ? (lt = t, !0) : !1;
  }
  function ae(t, e, l) {
    return t === l ? (Tt = t, !1) : t === e ? (Tt !== null && (lt = t), !0) : !1;
  }
  function he(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function gt(t, e, l) {
    for (var a = 0, n = t; n; n = l(n)) a++;
    n = 0;
    for (var u = e; u; u = l(u)) n++;
    for (; 0 < a - n; ) t = l(t), a--;
    for (; 0 < n - a; ) e = l(e), n--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var J = Object.assign, I = Symbol.for("react.element"), Kt = Symbol.for("react.transitional.element"), Lt = Symbol.for("react.portal"), Y = Symbol.for("react.fragment"), dt = Symbol.for("react.strict_mode"), Jt = Symbol.for("react.profiler"), ze = Symbol.for("react.consumer"), Ct = Symbol.for("react.context"), B = Symbol.for("react.forward_ref"), k = Symbol.for("react.suspense"), $ = Symbol.for("react.suspense_list"), _t = Symbol.for("react.memo"), ht = Symbol.for("react.lazy"), we = Symbol.for("react.activity"), ul = Symbol.for("react.legacy_hidden"), ea = Symbol.for("react.memo_cache_sentinel"), y = Symbol.for("react.view_transition"), M = Symbol.for("react.recoverable"), V = Symbol.iterator;
  function Z(t) {
    return t === null || typeof t != "object" ? null : (t = V && t[V] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var ot = Symbol.for("react.client.reference");
  function rt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === ot ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Y:
        return "Fragment";
      case Jt:
        return "Profiler";
      case dt:
        return "StrictMode";
      case k:
        return "Suspense";
      case $:
        return "SuspenseList";
      case we:
        return "Activity";
      case y:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Lt:
          return "Portal";
        case Ct:
          return t.displayName || "Context";
        case ze:
          return (t._context.displayName || "Context") + ".Consumer";
        case B:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case _t:
          return e = t.displayName || null, e !== null ? e : rt(t.type) || "Memo";
        case ht:
          e = t._payload, t = t._init;
          try {
            return rt(t(e));
          } catch {
          }
      }
    return null;
  }
  var mt = Array.isArray, X = v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, F = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, il = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ki = [], xa = -1;
  function Ke(t) {
    return { current: t };
  }
  function kt(t) {
    0 > xa || (t.current = ki[xa], ki[xa] = null, xa--);
  }
  function At(t, e) {
    xa++, ki[xa] = t.current, t.current = e;
  }
  var Je = Ke(null), bn = Ke(null), Nl = Ke(null), yu = Ke(null);
  function gu(t, e) {
    switch (At(Nl, e), At(bn, t), At(Je, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Om(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Om(e), t = Dm(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    kt(Je), At(Je, t);
  }
  function za() {
    kt(Je), kt(bn), kt(Nl);
  }
  function $i(t) {
    var e = t.memoizedState;
    e !== null && (hn._currentValue = e.memoizedState, At(yu, t)), e = Je.current;
    var l = Dm(e, t.type);
    e !== l && (At(bn, t), At(Je, l));
  }
  function bu(t) {
    bn.current === t && (kt(Je), kt(bn)), yu.current === t && (kt(yu), hn._currentValue = il);
  }
  var Fi, $o;
  function Al(t) {
    if (Fi === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Fi = e && e[1] || "", $o = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Fi + t + $o;
  }
  var Wi = !1;
  function Ii(t, e) {
    if (!t || Wi) return "";
    Wi = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var z = function() {
                throw Error();
              };
              if (Object.defineProperty(z.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(z, []);
                } catch (U) {
                  var g = U;
                }
                Reflect.construct(t, [], z);
              } else {
                try {
                  z.call();
                } catch (U) {
                  g = U;
                }
                z = !1;
                try {
                  var T = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), z = !0, new t();
                } finally {
                  z && (T !== void 0 ? Object.defineProperty(t.prototype, "props", T) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (U) {
                g = U;
              }
              (z = t()) && typeof z.catch == "function" && z.catch(function() {
              });
            }
          } catch (U) {
            if (U && g && typeof U.stack == "string")
              return [U.stack, g.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), i = u[0], f = u[1];
      if (i && f) {
        var d = i.split(`
`), p = f.split(`
`);
        for (n = a = 0; a < d.length && !d[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < p.length && !p[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === d.length || n === p.length)
          for (a = d.length - 1, n = p.length - 1; 1 <= a && 0 <= n && d[a] !== p[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (d[a] !== p[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || d[a] !== p[n]) {
                  var _ = `
` + d[a].replace(" at new ", " at ");
                  return t.displayName && _.includes("<anonymous>") && (_ = _.replace("<anonymous>", t.displayName)), _;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Wi = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Al(l) : "";
  }
  function Yv(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Al(t.type);
      case 16:
        return Al("Lazy");
      case 13:
        return t.child !== e && e !== null ? Al("Suspense Fallback") : Al("Suspense");
      case 19:
        return Al("SuspenseList");
      case 0:
      case 15:
        return Ii(t.type, !1);
      case 11:
        return Ii(t.type.render, !1);
      case 1:
        return Ii(t.type, !0);
      case 31:
        return Al("Activity");
      case 30:
        return Al("ViewTransition");
      default:
        return "";
    }
  }
  function Fo(t) {
    try {
      var e = "", l = null;
      do
        e += Yv(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Pi = Object.prototype.hasOwnProperty, tc = c.unstable_scheduleCallback, ec = c.unstable_cancelCallback, Gv = c.unstable_shouldYield, Lv = c.unstable_requestPaint, ye = c.unstable_now, Xv = c.unstable_getCurrentPriorityLevel, Wo = c.unstable_ImmediatePriority, Io = c.unstable_UserBlockingPriority, Su = c.unstable_NormalPriority, Qv = c.unstable_LowPriority, Po = c.unstable_IdlePriority, Vv = c.log, Zv = c.unstable_setDisableYieldValue, Sn = null, ge = null;
  function xl(t) {
    if (typeof Vv == "function" && Zv(t), ge && typeof ge.setStrictMode == "function")
      try {
        ge.setStrictMode(Sn, t);
      } catch {
      }
  }
  var be = Math.clz32 ? Math.clz32 : kv, Kv = Math.log, Jv = Math.LN2;
  function kv(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Kv(t) / Jv | 0) | 0;
  }
  var pu = 256, Eu = 262144, Tu = 4194304;
  function la(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function _u(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~u, a !== 0 ? n = la(a) : (i &= f, i !== 0 ? n = la(i) : l || (l = f & ~t, l !== 0 && (n = la(l))))) : (f = a & ~u, f !== 0 ? n = la(f) : i !== 0 ? n = la(i) : l || (l = a & ~t, l !== 0 && (n = la(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function pn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function tr(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - be(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function $v(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function er() {
    var t = Tu;
    return Tu <<= 1, (Tu & 62914560) === 0 && (Tu = 4194304), t;
  }
  function lc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function En(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Fv(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var f = t.entanglements, d = t.expirationTimes, p = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var _ = 31 - be(l), z = 1 << _;
      f[_] = 0, d[_] = -1;
      var g = p[_];
      if (g !== null)
        for (p[_] = null, _ = 0; _ < g.length; _++) {
          var T = g[_];
          T !== null && (T.lane &= -536870913);
        }
      l &= ~z;
    }
    a !== 0 && lr(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function lr(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - be(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function ar(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - be(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function nr(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : ac(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function ac(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function nc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ur() {
    var t = F.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : dv(t.type));
  }
  function ir(t, e) {
    var l = F.p;
    try {
      return F.p = t, e();
    } finally {
      F.p = l;
    }
  }
  var cl = Math.random().toString(36).slice(2), $t = "__reactFiber$" + cl, oe = "__reactProps$" + cl, Oa = "__reactContainer$" + cl, cr = "__reactEvents$" + cl, Wv = "__reactListeners$" + cl, Iv = "__reactHandles$" + cl, fr = "__reactResources$" + cl, Tn = "__reactMarker$" + cl, Nu = "__reactLoad$" + cl;
  function Au(t) {
    delete t[$t], delete t[oe], delete t[Wv], delete t[Iv];
  }
  function aa(t) {
    var e;
    if (e = t[$t]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Oa] || l[$t]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Km(t); t !== null; ) {
            if (l = t[$t]) return l;
            t = Km(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Da(t) {
    if (t = t[$t] || t[Oa]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function _n(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Ca(t) {
    var e = t[fr];
    return e || (e = t[fr] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Xt(t) {
    t[Tn] = !0;
  }
  function or(t) {
    t[Nu] = void 0;
  }
  var rr = /* @__PURE__ */ new Set(), sr = {};
  function na(t, e) {
    Ma(t, e), Ma(t + "Capture", e);
  }
  function Ma(t, e) {
    for (sr[t] = e, t = 0; t < e.length; t++)
      rr.add(e[t]);
  }
  var Pv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), dr = {}, mr = {};
  function t0(t) {
    return Pi.call(mr, t) ? !0 : Pi.call(dr, t) ? !1 : Pv.test(t) ? mr[t] = !0 : (dr[t] = !0, !1);
  }
  var st = !1;
  function vr() {
    var t = st;
    return st = !1, t;
  }
  function xu(t, e, l) {
    if (t0(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function zu(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function fl(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, a);
    }
  }
  function Se(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function hr(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function e0(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(i) {
          l = "" + i, u.call(this, i);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(i) {
          l = "" + i;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function uc(t) {
    if (!t._valueTracker) {
      var e = hr(t) ? "checked" : "value";
      t._valueTracker = e0(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function yr(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = hr(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var l0 = /[\n"\\]/g;
  function Oe(t) {
    return t.replace(
      l0,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ic(t, e, l, a, n, u, i, f) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Se(e)) : t.value !== "" + Se(e) && (t.value = "" + Se(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? cc(t, Se(t.value)) : cc(t, Se(e)) : l != null ? cc(t, Se(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.name = "" + Se(f) : t.removeAttribute("name");
  }
  function gr(t, e, l, a, n, u, i, f) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        uc(t);
        return;
      }
      l = l != null ? "" + Se(l) : "", e = e != null ? "" + Se(e) : l, f || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = f ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), uc(t);
  }
  function cc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Ra(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Se(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function br(t, e, l) {
    if (e != null && (e = "" + Se(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Se(l) : "";
  }
  function Sr(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (mt(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = Se(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), uc(t);
  }
  function Ua(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var a0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function pr(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || a0.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Er(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", st = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (pr(t, n, a), st = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && pr(t, u, e[u]);
  }
  function fc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var n0 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), u0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ou(t) {
    return u0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function ke() {
  }
  var oc = null;
  function rc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ha = null, ja = null;
  function Tr(t) {
    var e = Da(t);
    if (e && (t = e.stateNode)) {
      var l = t[oe] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (ic(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + Oe(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[oe] || null;
                if (!n) throw Error(o(90));
                ic(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              a = l[e], a.form === t.form && yr(a);
          }
          break t;
        case "textarea":
          br(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ra(t, !!l.multiple, e, !1);
      }
    }
  }
  var sc = !1;
  function _r(t, e, l) {
    if (sc) return t(e, l);
    sc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (sc = !1, (Ha !== null || ja !== null) && (Oi(), Ha && (e = Ha, t = ja, ja = Ha = null, Tr(e), t)))
        for (e = 0; e < t.length; e++) Tr(t[e]);
    }
  }
  function Nn(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[oe] || null;
    if (a === null) return null;
    l = a[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        o(231, e, typeof l)
      );
    return l;
  }
  var ol = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), dc = !1;
  if (ol)
    try {
      var An = {};
      Object.defineProperty(An, "passive", {
        get: function() {
          dc = !0;
        }
      }), window.addEventListener("test", An, An), window.removeEventListener("test", An, An);
    } catch {
      dc = !1;
    }
  var zl = null, mc = null, Du = null;
  function Nr() {
    if (Du) return Du;
    var t, e = mc, l = e.length, a, n = "value" in zl ? zl.value : zl.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return Du = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Cu(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Mu() {
    return !0;
  }
  function Ar() {
    return !1;
  }
  function ne(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var f in t)
        t.hasOwnProperty(f) && (l = t[f], this[f] = l ? l(u) : u[f]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Mu : Ar, this.isPropagationStopped = Ar, this;
    }
    return J(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Mu);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Mu);
      },
      persist: function() {
      },
      isPersistent: Mu
    }), e;
  }
  var Ol = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ru = ne(Ol), xn = J({}, Ol, { view: 0, detail: 0 }), i0 = ne(xn), vc, hc, zn, Uu = J({}, xn, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: gc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== zn && (zn && t.type === "mousemove" ? (vc = t.screenX - zn.screenX, hc = t.screenY - zn.screenY) : hc = vc = 0, zn = t), vc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : hc;
    }
  }), xr = ne(Uu), c0 = J({}, Uu, { dataTransfer: 0 }), f0 = ne(c0), o0 = J({}, xn, { relatedTarget: 0 }), yc = ne(o0), r0 = J({}, Ol, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), s0 = ne(r0), d0 = J({}, Ol, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), m0 = ne(d0), v0 = J({}, Ol, { data: 0 }), zr = ne(v0), h0 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, y0 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, g0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function b0(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = g0[t]) ? !!e[t] : !1;
  }
  function gc() {
    return b0;
  }
  var S0 = J({}, xn, {
    key: function(t) {
      if (t.key) {
        var e = h0[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Cu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? y0[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: gc,
    charCode: function(t) {
      return t.type === "keypress" ? Cu(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Cu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), p0 = ne(S0), E0 = J({}, Uu, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Or = ne(E0), T0 = J({}, Ol, { submitter: 0 }), _0 = ne(T0), N0 = J({}, xn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: gc
  }), A0 = ne(N0), x0 = J({}, Ol, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), z0 = ne(x0), O0 = J({}, Uu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), D0 = ne(O0), C0 = J({}, Ol, {
    newState: 0,
    oldState: 0,
    source: 0
  }), M0 = ne(C0), R0 = [9, 13, 27, 32], bc = ol && "CompositionEvent" in window, On = null;
  ol && "documentMode" in document && (On = document.documentMode);
  var U0 = ol && "TextEvent" in window && !On, Dr = ol && (!bc || On && 8 < On && 11 >= On), Cr = " ", Mr = !1;
  function Rr(t, e) {
    switch (t) {
      case "keyup":
        return R0.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ur(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ba = !1;
  function H0(t, e) {
    switch (t) {
      case "compositionend":
        return Ur(e);
      case "keypress":
        return e.which !== 32 ? null : (Mr = !0, Cr);
      case "textInput":
        return t = e.data, t === Cr && Mr ? null : t;
      default:
        return null;
    }
  }
  function j0(t, e) {
    if (Ba)
      return t === "compositionend" || !bc && Rr(t, e) ? (t = Nr(), Du = mc = zl = null, Ba = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Dr && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var B0 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Hr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!B0[t.type] : e === "textarea";
  }
  function jr(t, e, l, a) {
    Ha ? ja ? ja.push(a) : ja = [a] : Ha = a, e = Hi(e, "onChange"), 0 < e.length && (l = new Ru(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var Dn = null, Cn = null;
  function q0(t) {
    Tm(t, 0);
  }
  function Hu(t) {
    var e = _n(t);
    if (yr(e)) return t;
  }
  function Br(t, e) {
    if (t === "change") return e;
  }
  var qr = !1;
  if (ol) {
    var Sc;
    if (ol) {
      var pc = "oninput" in document;
      if (!pc) {
        var wr = document.createElement("div");
        wr.setAttribute("oninput", "return;"), pc = typeof wr.oninput == "function";
      }
      Sc = pc;
    } else Sc = !1;
    qr = Sc && (!document.documentMode || 9 < document.documentMode);
  }
  function Yr() {
    Dn && (Dn.detachEvent("onpropertychange", Gr), Cn = Dn = null);
  }
  function Gr(t) {
    if (t.propertyName === "value" && Hu(Cn)) {
      var e = [];
      jr(
        e,
        Cn,
        t,
        rc(t)
      ), _r(q0, e);
    }
  }
  function w0(t, e, l) {
    t === "focusin" ? (Yr(), Dn = e, Cn = l, Dn.attachEvent("onpropertychange", Gr)) : t === "focusout" && Yr();
  }
  function Y0(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Hu(Cn);
  }
  function G0(t, e) {
    if (t === "click") return Hu(e);
  }
  function L0(t, e) {
    if (t === "input" || t === "change")
      return Hu(e);
  }
  function X0(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var pe = typeof Object.is == "function" ? Object.is : X0;
  function Mn(t, e) {
    if (pe(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Pi.call(e, n) || !pe(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function Ec(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Lr(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Xr(t, e) {
    var l = Lr(t);
    t = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = t + l.textContent.length, t <= e && a >= e)
          return { node: l, offset: e - t };
        t = a;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Lr(l);
    }
  }
  function Qr(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Qr(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Vr(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Ec(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Ec(t.document);
    }
    return e;
  }
  function Tc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Q0 = ol && "documentMode" in document && 11 >= document.documentMode, qa = null, _c = null, Rn = null, Nc = !1;
  function Zr(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Nc || qa == null || qa !== Ec(a) || (a = qa, "selectionStart" in a && Tc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Rn && Mn(Rn, a) || (Rn = a, a = Hi(_c, "onSelect"), 0 < a.length && (e = new Ru(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = qa)));
  }
  function ua(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var wa = {
    animationend: ua("Animation", "AnimationEnd"),
    animationiteration: ua("Animation", "AnimationIteration"),
    animationstart: ua("Animation", "AnimationStart"),
    transitionrun: ua("Transition", "TransitionRun"),
    transitionstart: ua("Transition", "TransitionStart"),
    transitioncancel: ua("Transition", "TransitionCancel"),
    transitionend: ua("Transition", "TransitionEnd")
  }, Ac = {}, Kr = {};
  ol && (Kr = document.createElement("div").style, "AnimationEvent" in window || (delete wa.animationend.animation, delete wa.animationiteration.animation, delete wa.animationstart.animation), "TransitionEvent" in window || delete wa.transitionend.transition);
  function ia(t) {
    if (Ac[t]) return Ac[t];
    if (!wa[t]) return t;
    var e = wa[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Kr)
        return Ac[t] = e[l];
    return t;
  }
  var Jr = ia("animationend"), kr = ia("animationiteration"), $r = ia("animationstart"), V0 = ia("transitionrun"), Z0 = ia("transitionstart"), K0 = ia("transitioncancel"), Fr = ia("transitionend"), Wr = /* @__PURE__ */ new Map(), xc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  xc.push("scrollEnd");
  function Ye(t, e) {
    Wr.set(t, e), na(e, [t]);
  }
  var J0 = 0;
  function rl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Qe.identifierPrefix;
    var l = J0++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function Ir(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = nn;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = t[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          e = e == null ? n : e + (" " + n);
        }
      }
    return e ?? t.default;
  }
  function sl(t, e) {
    return t = Ir(t), e = Ir(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var ju = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, De = [], Ya = 0, zc = 0;
  function Bu() {
    for (var t = Ya, e = zc = Ya = 0; e < t; ) {
      var l = De[e];
      De[e++] = null;
      var a = De[e];
      De[e++] = null;
      var n = De[e];
      De[e++] = null;
      var u = De[e];
      if (De[e++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && Pr(l, n, u);
    }
  }
  function qu(t, e, l, a) {
    De[Ya++] = t, De[Ya++] = e, De[Ya++] = l, De[Ya++] = a, zc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Oc(t, e, l, a) {
    return qu(t, e, l, a), wu(t);
  }
  function ca(t, e) {
    return qu(t, null, null, e), wu(t);
  }
  function Pr(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - be(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function wu(t) {
    if (50 < tu)
      throw tu = 0, zi = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ga = {};
  function k0(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function re(t, e, l, a) {
    return new k0(t, e, l, a);
  }
  function Dc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function dl(t, e) {
    var l = t.alternate;
    return l === null ? (l = re(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function ts(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Yu(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof a == "function") Dc(a) && (i = 1);
    else if (typeof a == "string")
      i = Ty(
        t,
        l,
        Je.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case we:
          return t = re(31, l, e, n), t.elementType = we, t.lanes = u, t;
        case Y:
          return fa(l.children, n, u, e);
        case dt:
          i = 8, n |= 24;
          break;
        case Jt:
          return t = re(12, l, e, n | 2), t.elementType = Jt, t.lanes = u, t;
        case k:
          return t = re(13, l, e, n), t.elementType = k, t.lanes = u, t;
        case $:
          return t = re(19, l, e, n), t.elementType = $, t.lanes = u, t;
        case ul:
        case y:
          return t = n | 32, t = re(30, l, e, t), t.elementType = y, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Ct:
                i = 10;
                break t;
              case ze:
                i = 9;
                break t;
              case B:
                i = 11;
                break t;
              case _t:
                i = 14;
                break t;
              case ht:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = re(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function fa(t, e, l, a) {
    return t = re(7, t, a, e), t.lanes = l, t;
  }
  function Cc(t, e, l) {
    return t = re(6, t, null, e), t.lanes = l, t;
  }
  function es(t) {
    var e = re(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Mc(t, e, l) {
    return e = re(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var ls = /* @__PURE__ */ new WeakMap();
  function Ce(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = ls.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Fo(e)
      }, ls.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Fo(e)
    };
  }
  var La = [], Xa = 0, Gu = null, Un = 0, Me = [], Re = 0, Dl = null, $e = 1, Fe = "";
  function ml(t, e) {
    La[Xa++] = Un, La[Xa++] = Gu, Gu = t, Un = e;
  }
  function as(t, e, l) {
    Me[Re++] = $e, Me[Re++] = Fe, Me[Re++] = Dl, Dl = t;
    var a = $e;
    t = Fe;
    var n = 32 - be(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - be(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, $e = 1 << 32 - be(e) + n | l << n | a, Fe = u + t;
    } else
      $e = 1 << u | l << n | a, Fe = t;
  }
  function Lu(t) {
    t.return !== null && (ml(t, 1), as(t, 1, 0));
  }
  function Rc(t) {
    for (; t === Gu; )
      Gu = La[--Xa], La[Xa] = null, Un = La[--Xa], La[Xa] = null;
    for (; t === Dl; )
      Dl = Me[--Re], Me[Re] = null, Fe = Me[--Re], Me[Re] = null, $e = Me[--Re], Me[Re] = null;
  }
  function ns(t, e) {
    Me[Re++] = $e, Me[Re++] = Fe, Me[Re++] = Dl, $e = e.id, Fe = e.overflow, Dl = t;
  }
  var Qt = null, xt = null, at = !1, Cl = null, Ue = !1, Uc = Error(o(519));
  function Ml(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Hn(Ce(e, t)), Uc;
  }
  function us(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[$t] = t, e[oe] = a, l) {
      case "dialog":
        ut("cancel", e), ut("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        ut("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < lu.length; l++)
          ut(lu[l], e);
        break;
      case "source":
        ut("error", e);
        break;
      case "img":
      case "image":
      case "link":
        ut("error", e), ut("load", e);
        break;
      case "details":
        ut("toggle", e);
        break;
      case "input":
        ut("invalid", e), gr(
          e,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        ut("invalid", e);
        break;
      case "textarea":
        ut("invalid", e), Sr(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || xm(e.textContent, l) ? (a.popover != null && (ut("beforetoggle", e), ut("toggle", e)), a.onScroll != null && ut("scroll", e), a.onScrollEnd != null && ut("scrollend", e), a.onClick != null && (e.onclick = ke), e = !0) : e = !1, e || Ml(t, !0);
  }
  function Xu(t) {
    for (Qt = t.return; Qt; )
      switch (Qt.tag) {
        case 5:
        case 31:
        case 13:
          Ue = !1;
          return;
        case 27:
        case 3:
          Ue = !0;
          return;
        default:
          Qt = Qt.return;
      }
  }
  function Qa(t) {
    if (t !== Qt) return !1;
    if (!at) return Xu(t), at = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || ro(t.type, t.memoizedProps)), l = !l), l && xt && Ml(t), Xu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      xt = Zm(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      xt = Zm(t);
    } else
      e === 27 ? (e = xt, Jl(t.type) ? (t = po, po = null, xt = t) : xt = e) : xt = Qt ? je(t.stateNode.nextSibling) : null;
    return !0;
  }
  function oa() {
    xt = Qt = null, at = !1;
  }
  function Hc() {
    var t = Cl;
    return t !== null && (me === null ? me = t : me.push.apply(
      me,
      t
    ), Cl = null), t;
  }
  function Hn(t) {
    Cl === null ? Cl = [t] : Cl.push(t);
  }
  var jc = Ke(null), ra = null, vl = null;
  function Rl(t, e, l) {
    At(jc, e._currentValue), e._currentValue = l;
  }
  function hl(t) {
    t._currentValue = jc.current, kt(jc);
  }
  function Qu(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Bc(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var f = u;
          u = n;
          for (var d = 0; d < e.length; d++)
            if (f.context === e[d]) {
              u.lanes |= l, f = u.alternate, f !== null && (f.lanes |= l), Qu(
                u.return,
                l,
                t
              ), a || (i = null);
              break t;
            }
          u = f.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(o(341));
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), Qu(i, l, t), i = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, i = n.alternate, i !== null && (i.lanes |= l), Qu(
          n.return,
          l,
          t
        ), i = n.child, i = i !== null ? i.sibling : null) : i = n.child;
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (n = i.sibling, n !== null) {
            n.return = i.return, i = n;
            break;
          }
          i = i.return;
        }
      n = i;
    }
  }
  function sa(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(o(387));
        if (i = i.memoizedProps, i !== null) {
          var f = n.type;
          pe(n.pendingProps.value, i.value) || (t !== null ? t.push(f) : t = [f]);
        }
      } else if (n === yu.current) {
        if (i = n.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(hn) : t = [hn]);
      }
      n = n.return;
    }
    return t !== null && Bc(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Vu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!pe(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function da(t) {
    ra = t, vl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Ft(t) {
    return is(ra, t);
  }
  function Zu(t, e) {
    return ra === null && da(t), is(t, e);
  }
  function is(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, vl === null) {
      if (t === null) throw Error(o(308));
      vl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else vl = vl.next = e;
    return l;
  }
  var $0 = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, F0 = c.unstable_scheduleCallback, W0 = c.unstable_NormalPriority, jt = {
    $$typeof: Ct,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function qc() {
    return {
      controller: new $0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function jn(t) {
    t.refCount--, t.refCount === 0 && F0(W0, function() {
      t.controller.abort();
    });
  }
  function cs(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Bn = null;
  function I0(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var qn = null, wc = 0, ma = 0, Va = null;
  function P0(t, e) {
    if (qn === null) {
      var l = qn = [];
      wc = 0, ma = eo(), Va = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return wc++, e.then(fs, fs), e;
  }
  function fs() {
    if (--wc === 0 && (Bn = null, qn !== null)) {
      Va !== null && (Va.status = "fulfilled");
      var t = qn;
      qn = null, ma = 0, Va = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function th(t, e) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var n = 0; n < l.length; n++) (0, l[n])(e);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var os = X.S;
  X.S = function(t, e) {
    if (em = ye(), typeof e == "object" && e !== null && typeof e.then == "function" && P0(t, e), Bn !== null)
      for (var l = on; l !== null; )
        cs(l, Bn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = on; a !== null; )
        cs(a, l), a = a.next;
      if (ma !== 0) {
        a = Bn, a === null && (a = Bn = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    os !== null && os(t, e);
  };
  var va = Ke(null);
  function Yc() {
    var t = va.current;
    return t !== null ? t : Nt.pooledCache;
  }
  function Ku(t, e) {
    e === null ? At(va, va.current) : At(va, e.pool);
  }
  function rs() {
    var t = Yc();
    return t === null ? null : { parent: jt._currentValue, pool: t };
  }
  var Za = Error(o(460)), Gc = Error(o(474)), Ju = Error(o(542)), ku = { then: function() {
  } };
  function ss(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function ds(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(ke, ke), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, vs(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then(ke, ke);
        else {
          if (t = Nt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(o(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, vs(t), t;
        }
        throw ya = e, Za;
    }
  }
  function ha(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (ya = l, Za) : l;
    }
  }
  var ya = null;
  function ms() {
    if (ya === null) throw Error(o(459));
    var t = ya;
    return ya = null, t;
  }
  function vs(t) {
    if (t === Za || t === Ju)
      throw Error(o(483));
  }
  var Ka = null, wn = 0;
  function $u(t) {
    var e = wn;
    return wn += 1, Ka === null && (Ka = []), ds(Ka, t, e);
  }
  function Ul(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Fu(t, e) {
    throw e.$$typeof === I ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function hs(t) {
    function e(S, h) {
      if (t) {
        var E = S.deletions;
        E === null ? (S.deletions = [h], S.flags |= 16) : E.push(h);
      }
    }
    function l(S, h) {
      if (!t) return null;
      for (; h !== null; )
        e(S, h), h = h.sibling;
      return null;
    }
    function a(S) {
      for (var h = /* @__PURE__ */ new Map(); S !== null; )
        S.key === null ? h.set(S.index, S) : h.set(S.key, S), S = S.sibling;
      return h;
    }
    function n(S, h) {
      return S = dl(S, h), S.index = 0, S.sibling = null, S;
    }
    function u(S, h, E) {
      return S.index = E, t ? (E = S.alternate, E !== null ? (E = E.index, E < h ? (S.flags |= 2, h) : E) : (S.flags |= 134217730, h)) : (S.flags |= 1048576, h);
    }
    function i(S) {
      return t && S.alternate === null && (S.flags |= 134217730), S;
    }
    function f(S, h, E, x) {
      return h === null || h.tag !== 6 ? (h = Cc(E, S.mode, x), h.return = S, h) : (h = n(h, E), h.return = S, h);
    }
    function d(S, h, E, x) {
      var q = E.type;
      return q === Y ? (S = _(
        S,
        h,
        E.props.children,
        x,
        E.key
      ), Ul(S, E), S) : h !== null && (h.elementType === q || typeof q == "object" && q !== null && q.$$typeof === ht && ha(q) === h.type) ? (h = n(h, E.props), Ul(h, E), h.return = S, h) : (h = Yu(
        E.type,
        E.key,
        E.props,
        null,
        S.mode,
        x
      ), Ul(h, E), h.return = S, h);
    }
    function p(S, h, E, x) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== E.containerInfo || h.stateNode.implementation !== E.implementation ? (h = Mc(E, S.mode, x), h.return = S, h) : (h = n(h, E.children || []), h.return = S, h);
    }
    function _(S, h, E, x, q) {
      return h === null || h.tag !== 7 ? (h = fa(
        E,
        S.mode,
        x,
        q
      ), h.return = S, h) : (h = n(h, E), h.return = S, h);
    }
    function z(S, h, E) {
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return h = Cc(
          "" + h,
          S.mode,
          E
        ), h.return = S, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Kt:
            return E = Yu(
              h.type,
              h.key,
              h.props,
              null,
              S.mode,
              E
            ), Ul(E, h), E.return = S, E;
          case Lt:
            return h = Mc(
              h,
              S.mode,
              E
            ), h.return = S, h;
          case ht:
            return h = ha(h), z(S, h, E);
        }
        if (mt(h) || Z(h))
          return h = fa(
            h,
            S.mode,
            E,
            null
          ), h.return = S, h;
        if (typeof h.then == "function")
          return z(S, $u(h), E);
        if (h.$$typeof === Ct)
          return z(
            S,
            Zu(S, h),
            E
          );
        Fu(S, h);
      }
      return null;
    }
    function g(S, h, E, x) {
      var q = h !== null ? h.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return q !== null ? null : f(S, h, "" + E, x);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Kt:
            return E.key === q ? d(S, h, E, x) : null;
          case Lt:
            return E.key === q ? p(S, h, E, x) : null;
          case ht:
            return E = ha(E), g(S, h, E, x);
        }
        if (mt(E) || Z(E))
          return q !== null ? null : _(S, h, E, x, null);
        if (typeof E.then == "function")
          return g(
            S,
            h,
            $u(E),
            x
          );
        if (E.$$typeof === Ct)
          return g(
            S,
            h,
            Zu(S, E),
            x
          );
        Fu(S, E);
      }
      return null;
    }
    function T(S, h, E, x, q) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return S = S.get(E) || null, f(h, S, "" + x, q);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Kt:
            return S = S.get(
              x.key === null ? E : x.key
            ) || null, d(h, S, x, q);
          case Lt:
            return S = S.get(
              x.key === null ? E : x.key
            ) || null, p(h, S, x, q);
          case ht:
            return x = ha(x), T(
              S,
              h,
              E,
              x,
              q
            );
        }
        if (mt(x) || Z(x))
          return S = S.get(E) || null, _(h, S, x, q, null);
        if (typeof x.then == "function")
          return T(
            S,
            h,
            E,
            $u(x),
            q
          );
        if (x.$$typeof === Ct)
          return T(
            S,
            h,
            E,
            Zu(h, x),
            q
          );
        Fu(h, x);
      }
      return null;
    }
    function U(S, h, E, x) {
      for (var q = null, ct = null, Q = h, K = h = 0, wt = null; Q !== null && K < E.length; K++) {
        Q.index > K ? (wt = Q, Q = null) : wt = Q.sibling;
        var ft = g(
          S,
          Q,
          E[K],
          x
        );
        if (ft === null) {
          Q === null && (Q = wt);
          break;
        }
        t && Q && ft.alternate === null && e(S, Q), h = u(ft, h, K), ct === null ? q = ft : ct.sibling = ft, ct = ft, Q = wt;
      }
      if (K === E.length)
        return l(S, Q), at && ml(S, K), q;
      if (Q === null) {
        for (; K < E.length; K++)
          Q = z(S, E[K], x), Q !== null && (h = u(
            Q,
            h,
            K
          ), ct === null ? q = Q : ct.sibling = Q, ct = Q);
        return at && ml(S, K), q;
      }
      for (Q = a(Q); K < E.length; K++)
        wt = T(
          Q,
          S,
          K,
          E[K],
          x
        ), wt !== null && (t && (ft = wt.alternate, ft !== null && Q.delete(ft.key === null ? K : ft.key)), h = u(
          wt,
          h,
          K
        ), ct === null ? q = wt : ct.sibling = wt, ct = wt);
      return t && Q.forEach(function(Il) {
        return e(S, Il);
      }), at && ml(S, K), q;
    }
    function G(S, h, E, x) {
      if (E == null) throw Error(o(151));
      for (var q = null, ct = null, Q = h, K = h = 0, wt = null, ft = E.next(); Q !== null && !ft.done; K++, ft = E.next()) {
        Q.index > K ? (wt = Q, Q = null) : wt = Q.sibling;
        var Il = g(S, Q, ft.value, x);
        if (Il === null) {
          Q === null && (Q = wt);
          break;
        }
        t && Q && Il.alternate === null && e(S, Q), h = u(Il, h, K), ct === null ? q = Il : ct.sibling = Il, ct = Il, Q = wt;
      }
      if (ft.done)
        return l(S, Q), at && ml(S, K), q;
      if (Q === null) {
        for (; !ft.done; K++, ft = E.next())
          ft = z(S, ft.value, x), ft !== null && (h = u(ft, h, K), ct === null ? q = ft : ct.sibling = ft, ct = ft);
        return at && ml(S, K), q;
      }
      for (Q = a(Q); !ft.done; K++, ft = E.next())
        ft = T(Q, S, K, ft.value, x), ft !== null && (t && (wt = ft.alternate, wt !== null && Q.delete(
          wt.key === null ? K : wt.key
        )), h = u(ft, h, K), ct === null ? q = ft : ct.sibling = ft, ct = ft);
      return t && Q.forEach(function(Hy) {
        return e(S, Hy);
      }), at && ml(S, K), q;
    }
    function et(S, h, E, x) {
      if (typeof E == "object" && E !== null && E.type === Y && E.key === null && E.props.ref === void 0 && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Kt:
            t: {
              for (var q = E.key; h !== null; ) {
                if (h.key === q) {
                  if (q = E.type, q === Y) {
                    if (h.tag === 7) {
                      l(
                        S,
                        h.sibling
                      ), x = n(
                        h,
                        E.props.children
                      ), Ul(x, E), x.return = S, S = x;
                      break t;
                    }
                  } else if (h.elementType === q || typeof q == "object" && q !== null && q.$$typeof === ht && ha(q) === h.type) {
                    l(
                      S,
                      h.sibling
                    ), x = n(h, E.props), Ul(x, E), x.return = S, S = x;
                    break t;
                  }
                  l(S, h);
                  break;
                } else e(S, h);
                h = h.sibling;
              }
              E.type === Y ? (x = fa(
                E.props.children,
                S.mode,
                x,
                E.key
              ), Ul(x, E), x.return = S, S = x) : (x = Yu(
                E.type,
                E.key,
                E.props,
                null,
                S.mode,
                x
              ), Ul(x, E), x.return = S, S = x);
            }
            return i(S);
          case Lt:
            t: {
              for (q = E.key; h !== null; ) {
                if (h.key === q)
                  if (h.tag === 4 && h.stateNode.containerInfo === E.containerInfo && h.stateNode.implementation === E.implementation) {
                    l(
                      S,
                      h.sibling
                    ), x = n(h, E.children || []), x.return = S, S = x;
                    break t;
                  } else {
                    l(S, h);
                    break;
                  }
                else e(S, h);
                h = h.sibling;
              }
              x = Mc(E, S.mode, x), x.return = S, S = x;
            }
            return i(S);
          case ht:
            return E = ha(E), et(
              S,
              h,
              E,
              x
            );
        }
        if (mt(E))
          return U(
            S,
            h,
            E,
            x
          );
        if (Z(E)) {
          if (q = Z(E), typeof q != "function") throw Error(o(150));
          return E = q.call(E), G(
            S,
            h,
            E,
            x
          );
        }
        if (typeof E.then == "function")
          return et(
            S,
            h,
            $u(E),
            x
          );
        if (E.$$typeof === Ct)
          return et(
            S,
            h,
            Zu(S, E),
            x
          );
        Fu(S, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint" ? (E = "" + E, h !== null && h.tag === 6 ? (l(S, h.sibling), x = n(h, E), x.return = S, S = x) : (l(S, h), x = Cc(E, S.mode, x), x.return = S, S = x), i(S)) : l(S, h);
    }
    return function(S, h, E, x) {
      try {
        wn = 0;
        var q = et(
          S,
          h,
          E,
          x
        );
        return Ka = null, q;
      } catch (Q) {
        if (Q === Za || Q === Ju) throw Q;
        var ct = re(29, Q, null, S.mode);
        return ct.lanes = x, ct.return = S, ct;
      } finally {
      }
    };
  }
  var ga = hs(!0), ys = hs(!1), Hl = !1;
  function Lc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Xc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function jl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Bl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (vt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = wu(t), Pr(t, null, l), e;
    }
    return qu(t, a, e, l), wu(t);
  }
  function Yn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ar(t, l);
    }
  }
  function Qc(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var i = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = i : u = u.next = i, l = l.next;
        } while (l !== null);
        u === null ? n = u = e : u = u.next = e;
      } else n = u = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var Vc = !1;
  function Gn() {
    if (Vc) {
      var t = Va;
      if (t !== null) throw t;
    }
  }
  function Ln(t, e, l, a) {
    Vc = !1;
    var n = t.updateQueue;
    Hl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, f = n.shared.pending;
    if (f !== null) {
      n.shared.pending = null;
      var d = f, p = d.next;
      d.next = null, i === null ? u = p : i.next = p, i = d;
      var _ = t.alternate;
      _ !== null && (_ = _.updateQueue, f = _.lastBaseUpdate, f !== i && (f === null ? _.firstBaseUpdate = p : f.next = p, _.lastBaseUpdate = d));
    }
    if (u !== null) {
      var z = n.baseState;
      i = 0, _ = p = d = null, f = u;
      do {
        var g = f.lane & -536870913, T = g !== f.lane;
        if (T ? (it & g) === g : (a & g) === g) {
          g !== 0 && g === ma && (Vc = !0), _ !== null && (_ = _.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          t: {
            var U = t, G = f;
            g = e;
            var et = l;
            switch (G.tag) {
              case 1:
                if (U = G.payload, typeof U == "function") {
                  z = U.call(et, z, g);
                  break t;
                }
                z = U;
                break t;
              case 3:
                U.flags = U.flags & -65537 | 128;
              case 0:
                if (U = G.payload, g = typeof U == "function" ? U.call(et, z, g) : U, g == null) break t;
                z = J({}, z, g);
                break t;
              case 2:
                Hl = !0;
            }
          }
          g = f.callback, g !== null && (t.flags |= 64, T && (t.flags |= 8192), T = n.callbacks, T === null ? n.callbacks = [g] : T.push(g));
        } else
          T = {
            lane: g,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, _ === null ? (p = _ = T, d = z) : _ = _.next = T, i |= g;
        if (f = f.next, f === null) {
          if (f = n.shared.pending, f === null)
            break;
          T = f, f = T.next, T.next = null, n.lastBaseUpdate = T, n.shared.pending = null;
        }
      } while (!0);
      _ === null && (d = z), n.baseState = d, n.firstBaseUpdate = p, n.lastBaseUpdate = _, u === null && (n.shared.lanes = 0), Ql |= i, t.lanes = i, t.memoizedState = z;
    }
  }
  function gs(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function bs(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        gs(l[t], e);
  }
  var ql = Ke(null), Wu = Ke(0);
  function Ss(t, e) {
    t = pl, At(Wu, t), At(ql, e), pl = t | e.baseLanes;
  }
  function Zc() {
    At(Wu, pl), At(ql, ql.current);
  }
  function Kc() {
    pl = Wu.current, kt(ql), kt(Wu);
  }
  var Wt = Ke(null), le = null;
  function wl(t) {
    var e = t.alternate;
    At(It, It.current & 1), At(Wt, t), le === null && (e === null || ql.current !== null || e.memoizedState !== null) && (le = t);
  }
  function Jc(t) {
    At(It, It.current), At(Wt, t), le === null && (le = t);
  }
  function ps(t) {
    t.tag === 22 ? (At(It, It.current), At(Wt, t), le === null && (le = t)) : Yl();
  }
  function Yl() {
    At(It, It.current), At(Wt, Wt.current);
  }
  function Ee(t) {
    kt(Wt), le === t && (le = null), kt(It);
  }
  var It = Ke(0);
  function Xn(t, e) {
    At(Wt, Wt.current), At(It, e);
  }
  function kc(t) {
    kt(It), kt(Wt), le === t && (le = null);
  }
  function Iu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || bo(l) || So(l)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var yl = 0, tt = null, Et = null, Bt = null, Pu = !1, Ja = !1, ba = !1, ti = 0, Qn = 0, ka = null, eh = 0;
  function Mt() {
    throw Error(o(321));
  }
  function $c(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!pe(t[l], e[l])) return !1;
    return !0;
  }
  function Fc(t, e, l, a, n, u) {
    return yl = u, tt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, X.H = t === null || t.memoizedState === null ? ad : nd, ba = !1, u = l(a, n), ba = !1, Ja && (u = Ts(
      e,
      l,
      a,
      n
    )), Es(t), u;
  }
  function Es(t) {
    X.H = ci;
    var e = Et !== null && Et.next !== null;
    if (yl = 0, Bt = Et = tt = null, Pu = !1, Qn = 0, ka = null, e) throw Error(o(300));
    t === null || qt || (t = t.dependencies, t !== null && Vu(t) && (qt = !0));
  }
  function Ts(t, e, l, a) {
    tt = t;
    var n = 0;
    do {
      if (Ja && (ka = null), Qn = 0, Ja = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Bt = Et = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      X.H = oh, u = e(l, a);
    } while (Ja);
    return u;
  }
  function lh() {
    var t = X.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Vn(e) : e, t = t.useState()[0], (Et !== null ? Et.memoizedState : null) !== t && (tt.flags |= 1024), e;
  }
  function Wc() {
    var t = ti !== 0;
    return ti = 0, t;
  }
  function Ic(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function Pc(t) {
    if (Pu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Pu = !1;
    }
    yl = 0, Bt = Et = tt = null, Ja = !1, Qn = ti = 0, ka = null;
  }
  function ue() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Bt === null ? tt.memoizedState = Bt = t : Bt = Bt.next = t, Bt;
  }
  function Ut() {
    if (Et === null) {
      var t = tt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Et.next;
    var e = Bt === null ? tt.memoizedState : Bt.next;
    if (e !== null)
      Bt = e, Et = t;
    else {
      if (t === null)
        throw tt.alternate === null ? Error(o(467)) : Error(o(310));
      Et = t, t = {
        memoizedState: Et.memoizedState,
        baseState: Et.baseState,
        baseQueue: Et.baseQueue,
        queue: Et.queue,
        next: null
      }, Bt === null ? tt.memoizedState = Bt = t : Bt = Bt.next = t;
    }
    return Bt;
  }
  function ei() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Vn(t) {
    var e = Qn;
    return Qn += 1, ka === null && (ka = []), t = ds(ka, t, e), e = tt, (Bt === null ? e.memoizedState : Bt.next) === null && (e = e.alternate, X.H = e === null || e.memoizedState === null ? ad : nd), t;
  }
  function li(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Vn(t);
      if (t.$$typeof === M) return;
      if (t.$$typeof === Ct) return Ft(t);
    }
    throw Error(o(438, String(t)));
  }
  function tf(t) {
    var e = null, l = tt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = tt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = ei(), tt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = ea;
    return e.index++, l;
  }
  function gl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ai(t) {
    var e = Ut();
    return ef(e, Et, t);
  }
  function ef(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        n.next = u.next, u.next = i;
      }
      e.baseQueue = n = u, a.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      e = n.next;
      var f = i = null, d = null, p = e, _ = !1;
      do {
        var z = p.lane & -536870913;
        if (z !== p.lane ? (it & z) === z : (yl & z) === z) {
          var g = p.revertLane;
          if (g === 0)
            d !== null && (d = d.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }), z === ma && (_ = !0);
          else if ((yl & g) === g) {
            p = p.next, g === ma && (_ = !0);
            continue;
          } else
            z = {
              lane: 0,
              revertLane: p.revertLane,
              gesture: null,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }, d === null ? (f = d = z, i = u) : d = d.next = z, tt.lanes |= g, Ql |= g;
          z = p.action, ba && l(u, z), u = p.hasEagerState ? p.eagerState : l(u, z);
        } else
          g = {
            lane: z,
            revertLane: p.revertLane,
            gesture: p.gesture,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null
          }, d === null ? (f = d = g, i = u) : d = d.next = g, tt.lanes |= z, Ql |= z;
        p = p.next;
      } while (p !== null && p !== e);
      if (d === null ? i = u : d.next = f, !pe(u, t.memoizedState) && (qt = !0, _ && (l = Va, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = d, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function lf(t) {
    var e = Ut(), l = e.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      pe(u, e.memoizedState) || (qt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function _s(t, e, l) {
    var a = tt, n = Ut(), u = at;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = e();
    var i = !pe(
      (Et || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, qt = !0), n = n.queue, uf(xs.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || Bt !== null && (Bt.memoizedState.tag & 1) !== 0, $a(
      t ? 9 : 8,
      { destroy: void 0 },
      As.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Nt === null) throw Error(o(349));
      u || (yl & 127) !== 0 || Ns(a, e, l);
    }
    return l;
  }
  function Ns(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = tt.updateQueue, e === null ? (e = ei(), tt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function As(t, e, l, a) {
    e.value = l, e.getSnapshot = a, zs(e) && Os(t);
  }
  function xs(t, e, l) {
    return l(function() {
      zs(e) && Os(t);
    });
  }
  function zs(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !pe(t, l);
    } catch {
      return !0;
    }
  }
  function Os(t) {
    var e = ca(t, 2);
    e !== null && ve(e, t, 2);
  }
  function af(t) {
    var e = ue();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), ba) {
        xl(!0);
        try {
          l();
        } finally {
          xl(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: gl,
      lastRenderedState: t
    }, e;
  }
  function Ds(t, e, l, a) {
    return t.baseState = l, ef(
      t,
      Et,
      typeof a == "function" ? a : gl
    );
  }
  function ah(t, e, l, a, n) {
    if (ii(t)) throw Error(o(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          u.listeners.push(i);
        }
      };
      X.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Cs(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function Cs(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = X.T, i = {};
      i.types = u !== null ? u.types : null, X.T = i;
      try {
        var f = l(n, a), d = X.S;
        d !== null && d(i, f), Ms(t, e, f);
      } catch (p) {
        nf(t, e, p);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), X.T = u;
      }
    } else
      try {
        u = l(n, a), Ms(t, e, u);
      } catch (p) {
        nf(t, e, p);
      }
  }
  function Ms(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Rs(t, e, a);
      },
      function(a) {
        return nf(t, e, a);
      }
    ) : Rs(t, e, l);
  }
  function Rs(t, e, l) {
    e.status = "fulfilled", e.value = l, Us(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Cs(t, l)));
  }
  function nf(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Us(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Us(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Hs(t, e) {
    return e;
  }
  function js(t, e) {
    if (at) {
      var l = Nt.formState;
      if (l !== null) {
        t: {
          var a = tt;
          if (at) {
            if (xt) {
              e: {
                for (var n = xt, u = Ue; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (n = je(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                xt = je(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            Ml(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = ue(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Hs,
      lastRenderedState: e
    }, l.queue = a, l = td.bind(
      null,
      tt,
      a
    ), a.dispatch = l, a = af(!1), u = sf.bind(
      null,
      tt,
      !1,
      a.queue
    ), a = ue(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = ah.bind(
      null,
      tt,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Bs(t) {
    var e = Ut();
    return qs(e, Et, t);
  }
  function qs(t, e, l) {
    if (e = ef(
      t,
      e,
      Hs
    )[0], t = ai(gl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Vn(e);
      } catch (i) {
        throw i === Za ? Ju : i;
      }
    else a = e;
    e = Ut();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (tt.flags |= 2048, $a(
      9,
      { destroy: void 0 },
      nh.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function nh(t, e) {
    t.action = e;
  }
  function ws(t) {
    var e = Ut(), l = Et;
    if (l !== null)
      return qs(e, l, t);
    Ut(), e = e.memoizedState, l = Ut();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function $a(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = tt.updateQueue, e === null && (e = ei(), tt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Ys() {
    return Ut().memoizedState;
  }
  function ni(t, e, l, a) {
    var n = ue();
    tt.flags |= t, n.memoizedState = $a(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function ui(t, e, l, a) {
    var n = Ut();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Et !== null && a !== null && $c(a, Et.memoizedState.deps) ? n.memoizedState = $a(e, u, l, a) : (tt.flags |= t, n.memoizedState = $a(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Gs(t, e) {
    ni(8390656, 8, t, e);
  }
  function uf(t, e) {
    ui(2048, 8, t, e);
  }
  function uh(t) {
    tt.flags |= 4;
    var e = tt.updateQueue;
    if (e === null)
      e = ei(), tt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Ls(t) {
    var e = Ut().memoizedState;
    return uh({ ref: e, nextImpl: t }), function() {
      if ((vt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Xs(t, e) {
    return ui(4, 2, t, e);
  }
  function Qs(t, e) {
    return ui(4, 4, t, e);
  }
  function Vs(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function Zs(t, e, l) {
    l = l != null ? l.concat([t]) : null, ui(4, 4, Vs.bind(null, e, t), l);
  }
  function cf() {
  }
  function Ks(t, e) {
    var l = Ut();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && $c(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Js(t, e) {
    var l = Ut();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && $c(e, a[1]))
      return a[0];
    if (a = t(), ba) {
      xl(!0);
      try {
        t();
      } finally {
        xl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function ff(t, e, l) {
    return l === void 0 || (yl & 1073741824) !== 0 && (it & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = am(), tt.lanes |= t, Ql |= t, l);
  }
  function ks(t, e, l, a) {
    return pe(l, e) ? l : ql.current !== null ? (t = ff(t, l, a), pe(t, e) || (qt = !0), t) : (yl & 106) === 0 || (yl & 1073741824) !== 0 && (it & 261930) === 0 ? (qt = !0, t.memoizedState = l) : (t = am(), tt.lanes |= t, Ql |= t, e);
  }
  function $s(t, e, l, a, n) {
    var u = F.p;
    F.p = u !== 0 && 8 > u ? u : 8;
    var i = X.T, f = {};
    f.types = i !== null ? i.types : null, X.T = f, sf(t, !1, e, l);
    try {
      var d = n(), p = X.S;
      if (p !== null && p(f, d), d !== null && typeof d == "object" && typeof d.then == "function") {
        var _ = th(
          d,
          a
        );
        Zn(
          t,
          e,
          _,
          Ae(t)
        );
      } else
        Zn(
          t,
          e,
          a,
          Ae(t)
        );
    } catch (z) {
      Zn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: z },
        Ae()
      );
    } finally {
      F.p = u, i !== null && f.types !== null && (i.types = f.types), X.T = i;
    }
  }
  function ih() {
  }
  function of(t, e, l, a) {
    if (t.tag !== 5) throw Error(o(476));
    var n = Fs(t).queue;
    $s(
      t,
      n,
      e,
      il,
      l === null ? ih : function() {
        return Ws(t), l(a);
      }
    );
  }
  function Fs(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: il,
      baseState: il,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: gl,
        lastRenderedState: il
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: gl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Ws(t) {
    var e = Fs(t);
    e.next === null && (e = t.alternate.memoizedState), Zn(
      t,
      e.next.queue,
      {},
      Ae()
    );
  }
  function rf() {
    return Ft(hn);
  }
  function Is() {
    return Ut().memoizedState;
  }
  function Ps() {
    return Ut().memoizedState;
  }
  function ch(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Ae();
          t = jl(l);
          var a = Bl(e, t, l);
          a !== null && (ve(a, e, l), Yn(a, e, l)), e = { cache: qc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function fh(t, e, l) {
    var a = Ae();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ii(t) ? ed(e, l) : (l = Oc(t, e, l, a), l !== null && (ve(l, t, a), ld(l, e, a)));
  }
  function td(t, e, l) {
    var a = Ae();
    Zn(t, e, l, a);
  }
  function Zn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ii(t)) ed(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, f = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = f, pe(f, i))
            return qu(t, e, n, 0), Nt === null && Bu(), !1;
        } catch {
        } finally {
        }
      if (l = Oc(t, e, n, a), l !== null)
        return ve(l, t, a), ld(l, e, a), !0;
    }
    return !1;
  }
  function sf(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: eo(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ii(t)) {
      if (e) throw Error(o(479));
    } else
      e = Oc(
        t,
        l,
        a,
        2
      ), e !== null && ve(e, t, 2);
  }
  function ii(t) {
    var e = t.alternate;
    return t === tt || e !== null && e === tt;
  }
  function ed(t, e) {
    Ja = Pu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function ld(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ar(t, l);
    }
  }
  var ci = {
    readContext: Ft,
    use: li,
    useCallback: Mt,
    useContext: Mt,
    useEffect: Mt,
    useImperativeHandle: Mt,
    useLayoutEffect: Mt,
    useInsertionEffect: Mt,
    useMemo: Mt,
    useReducer: Mt,
    useRef: Mt,
    useState: Mt,
    useDebugValue: Mt,
    useDeferredValue: Mt,
    useTransition: Mt,
    useSyncExternalStore: Mt,
    useId: Mt,
    useHostTransitionStatus: Mt,
    useFormState: Mt,
    useActionState: Mt,
    useOptimistic: Mt,
    useMemoCache: Mt,
    useCacheRefresh: Mt,
    useEffectEvent: Mt
  }, ad = {
    readContext: Ft,
    use: li,
    useCallback: function(t, e) {
      return ue().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Ft,
    useEffect: Gs,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ni(
        4194308,
        4,
        Vs.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return ni(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      ni(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = ue();
      e = e === void 0 ? null : e;
      var a = t();
      if (ba) {
        xl(!0);
        try {
          t();
        } finally {
          xl(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = ue();
      if (l !== void 0) {
        var n = l(e);
        if (ba) {
          xl(!0);
          try {
            l(e);
          } finally {
            xl(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = fh.bind(
        null,
        tt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ue();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = af(t);
      var e = t.queue, l = td.bind(null, tt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: cf,
    useDeferredValue: function(t, e) {
      var l = ue();
      return ff(l, t, e);
    },
    useTransition: function() {
      var t = af(!1);
      return t = $s.bind(
        null,
        tt,
        t.queue,
        !0,
        !1
      ), ue().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = tt, n = ue();
      if (at) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = e(), Nt === null)
          throw Error(o(349));
        (it & 127) !== 0 || Ns(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Gs(xs.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, $a(
        9,
        { destroy: void 0 },
        As.bind(
          null,
          a,
          u,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = ue(), e = Nt.identifierPrefix;
      if (at) {
        var l = Fe, a = $e;
        l = (a & ~(1 << 32 - be(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = ti++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = eh++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: rf,
    useFormState: js,
    useActionState: js,
    useOptimistic: function(t) {
      var e = ue();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = sf.bind(
        null,
        tt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: tf,
    useCacheRefresh: function() {
      return ue().memoizedState = ch.bind(
        null,
        tt
      );
    },
    useEffectEvent: function(t) {
      var e = ue(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((vt & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, nd = {
    readContext: Ft,
    use: li,
    useCallback: Ks,
    useContext: Ft,
    useEffect: uf,
    useImperativeHandle: Zs,
    useInsertionEffect: Xs,
    useLayoutEffect: Qs,
    useMemo: Js,
    useReducer: ai,
    useRef: Ys,
    useState: function() {
      return ai(gl);
    },
    useDebugValue: cf,
    useDeferredValue: function(t, e) {
      var l = Ut();
      return ks(
        l,
        Et.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ai(gl)[0], e = Ut().memoizedState;
      return [
        typeof t == "boolean" ? t : Vn(t),
        e
      ];
    },
    useSyncExternalStore: _s,
    useId: Is,
    useHostTransitionStatus: rf,
    useFormState: Bs,
    useActionState: Bs,
    useOptimistic: function(t, e) {
      var l = Ut();
      return Ds(l, Et, t, e);
    },
    useMemoCache: tf,
    useCacheRefresh: Ps,
    useEffectEvent: Ls
  }, oh = {
    readContext: Ft,
    use: li,
    useCallback: Ks,
    useContext: Ft,
    useEffect: uf,
    useImperativeHandle: Zs,
    useInsertionEffect: Xs,
    useLayoutEffect: Qs,
    useMemo: Js,
    useReducer: lf,
    useRef: Ys,
    useState: function() {
      return lf(gl);
    },
    useDebugValue: cf,
    useDeferredValue: function(t, e) {
      var l = Ut();
      return Et === null ? ff(l, t, e) : ks(
        l,
        Et.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = lf(gl)[0], e = Ut().memoizedState;
      return [
        typeof t == "boolean" ? t : Vn(t),
        e
      ];
    },
    useSyncExternalStore: _s,
    useId: Is,
    useHostTransitionStatus: rf,
    useFormState: ws,
    useActionState: ws,
    useOptimistic: function(t, e) {
      var l = Ut();
      return Et !== null ? Ds(l, Et, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: tf,
    useCacheRefresh: Ps,
    useEffectEvent: Ls
  };
  function df(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : J({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var mf = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Ae(), n = jl(a);
      n.payload = e, l != null && (n.callback = l), e = Bl(t, n, a), e !== null && (ve(e, t, a), Yn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Ae(), n = jl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Bl(t, n, a), e !== null && (ve(e, t, a), Yn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Ae(), a = jl(l);
      a.tag = 2, e != null && (a.callback = e), e = Bl(t, a, l), e !== null && (ve(e, t, l), Yn(e, t, l));
    }
  };
  function ud(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !Mn(l, a) || !Mn(n, u) : !0;
  }
  function id(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && mf.enqueueReplaceState(e, e.state, null);
  }
  function Sa(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = J({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function cd(t) {
    ju(t);
  }
  function fd(t) {
    console.error(t);
  }
  function od(t) {
    ju(t);
  }
  function fi(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function rd(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function vf(t, e, l) {
    return l = jl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      fi(t, e);
    }, l;
  }
  function sd(t) {
    return t = jl(t), t.tag = 3, t;
  }
  function dd(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        rd(e, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      rd(e, l, a), typeof n != "function" && (Vl === null ? Vl = /* @__PURE__ */ new Set([this]) : Vl.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function rh(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && sa(
        e,
        l,
        n,
        !0
      ), l = Wt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return le === null ? Di() : l.alternate === null && Rt === 0 && (Rt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === ku ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), If(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === ku ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), If(t, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return If(t, a, n), Di(), !1;
    }
    if (at)
      return e = Wt.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Uc && (t = Error(o(422), { cause: a }), Hn(Ce(t, l)))) : (a !== Uc && (e = Error(o(423), {
        cause: a
      }), Hn(
        Ce(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Ce(a, l), n = vf(
        t.stateNode,
        a,
        n
      ), Qc(t, n), Rt !== 4 && (Rt = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = Ce(u, l), Pn === null ? Pn = [u] : Pn.push(u), Rt !== 4 && (Rt = 2), e === null) return !0;
    a = Ce(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = vf(l.stateNode, a, t), Qc(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Vl === null || !Vl.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = sd(n), dd(
              n,
              t,
              l,
              a
            ), Qc(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var hf = Error(o(461)), qt = !1;
  function Gt(t, e, l, a) {
    e.child = t === null ? ys(e, null, l, a) : ga(
      e,
      t.child,
      l,
      a
    );
  }
  function md(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var f in a)
        f !== "ref" && (i[f] = a[f]);
    } else i = a;
    return da(e), a = Fc(
      t,
      e,
      l,
      i,
      u,
      n
    ), f = Wc(), t !== null && !qt ? (Ic(t, e, n), bl(t, e, n)) : (at && f && Lu(e), e.flags |= 1, Gt(t, e, a, n), e.child);
  }
  function vd(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Dc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, hd(
        t,
        e,
        u,
        a,
        n
      )) : (t = Yu(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !_f(t, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Mn, l(i, a) && t.ref === e.ref)
        return bl(t, e, n);
    }
    return e.flags |= 1, t = dl(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function hd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Mn(u, a) && t.ref === e.ref)
        if (qt = !1, e.pendingProps = a = u, _f(t, n))
          (t.flags & 131072) !== 0 && (qt = !0);
        else
          return e.lanes = t.lanes, bl(t, e, n);
    }
    return yf(
      t,
      e,
      l,
      a,
      n
    );
  }
  function yd(t, e, l, a) {
    var n = a.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, e.child = null;
        return gd(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Ku(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? Ss(e, u) : Zc(), ps(e);
      else
        return a = e.lanes = 536870912, gd(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Ku(e, u.cachePool), Ss(e, u), Yl(), e.memoizedState = null) : (t !== null && Ku(e, null), Zc(), Yl());
    return Gt(t, e, n, l), e.child;
  }
  function Kn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function gd(t, e, l, a, n) {
    var u = Yc();
    return u = u === null ? null : { parent: jt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Ku(e, null), Zc(), ps(e), t !== null && sa(t, e, a, !0), e.childLanes = n, null;
  }
  function oi(t, e) {
    return e = ri(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function bd(t, e, l) {
    return ga(e, t.child, null, l), t = oi(e, e.pendingProps), t.flags |= 2, Ee(e), e.memoizedState = null, t;
  }
  function sh(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (at) {
        if (a.mode === "hidden")
          return t = oi(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Kn(null, t);
        if (Jc(e), (t = xt) ? (t = Vm(
          t,
          Ue
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Dl !== null ? { id: $e, overflow: Fe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = es(t), l.return = e, e.child = l, Qt = e, xt = null)) : t = null, t === null) throw Ml(e);
        return e.lanes = 536870912, null;
      }
      return oi(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (Jc(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = bd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (qt || sa(t, e, l, !1), n = (l & t.childLanes) !== 0, qt || n) {
        if (ql.current === null) {
          if (a = Nt, a !== null && (i = nr(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, ca(t, i), ve(a, t, i), hf;
          Di();
        }
        e = bd(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, xt = je(i.nextSibling), Qt = e, at = !0, Cl = null, Ue = !1, t !== null && ns(e, t), e = oi(e, a), e.flags |= 134221824;
      return e;
    }
    return t = dl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Fa(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function yf(t, e, l, a, n) {
    return da(e), l = Fc(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = Wc(), t !== null && !qt ? (Ic(t, e, n), bl(t, e, n)) : (at && a && Lu(e), e.flags |= 1, Gt(t, e, l, n), e.child);
  }
  function Sd(t, e, l, a, n, u) {
    return da(e), e.updateQueue = null, l = Ts(
      e,
      a,
      l,
      n
    ), Es(t), a = Wc(), t !== null && !qt ? (Ic(t, e, u), bl(t, e, u)) : (at && a && Lu(e), e.flags |= 1, Gt(t, e, l, u), e.child);
  }
  function pd(t, e, l, a, n) {
    if (da(e), e.stateNode === null) {
      var u = Ga, i = l.contextType;
      typeof i == "object" && i !== null && (u = Ft(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = mf, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, Lc(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? Ft(i) : Ga, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (df(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && mf.enqueueReplaceState(u, u.state, null), Ln(e, a, u, n), Gn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var f = e.memoizedProps, d = Sa(l, f);
      u.props = d;
      var p = u.context, _ = l.contextType;
      i = Ga, typeof _ == "object" && _ !== null && (i = Ft(_));
      var z = l.getDerivedStateFromProps;
      _ = typeof z == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = e.pendingProps !== f, _ || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || p !== i) && id(
        e,
        u,
        a,
        i
      ), Hl = !1;
      var g = e.memoizedState;
      u.state = g, Ln(e, a, u, n), Gn(), p = e.memoizedState, f || g !== p || Hl ? (typeof z == "function" && (df(
        e,
        l,
        z,
        a
      ), p = e.memoizedState), (d = Hl || ud(
        e,
        l,
        d,
        a,
        g,
        p,
        i
      )) ? (_ || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = p), u.props = a, u.state = p, u.context = i, a = d) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Xc(t, e), i = e.memoizedProps, _ = Sa(l, i), u.props = _, z = e.pendingProps, g = u.context, p = l.contextType, d = Ga, typeof p == "object" && p !== null && (d = Ft(p)), f = l.getDerivedStateFromProps, (p = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== z || g !== d) && id(
        e,
        u,
        a,
        d
      ), Hl = !1, g = e.memoizedState, u.state = g, Ln(e, a, u, n), Gn();
      var T = e.memoizedState;
      i !== z || g !== T || Hl || t !== null && t.dependencies !== null && Vu(t.dependencies) ? (typeof f == "function" && (df(
        e,
        l,
        f,
        a
      ), T = e.memoizedState), (_ = Hl || ud(
        e,
        l,
        _,
        a,
        g,
        T,
        d
      ) || t !== null && t.dependencies !== null && Vu(t.dependencies)) ? (p || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, T, d), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        T,
        d
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = T), u.props = a, u.state = T, u.context = d, a = _) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, Fa(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = ga(
      e,
      t.child,
      null,
      n
    ), e.child = ga(
      e,
      null,
      l,
      n
    )) : Gt(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = bl(
      t,
      e,
      n
    ), t;
  }
  function Ed(t, e, l, a) {
    return oa(), e.flags |= 256, Gt(t, e, l, a), e.child;
  }
  var gf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function bf(t) {
    return { baseLanes: t, cachePool: rs() };
  }
  function Sf(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ne), t;
  }
  function Td(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (It.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (at) {
        if (n ? wl(e) : Yl(), (t = xt) ? (t = Vm(
          t,
          Ue
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Dl !== null ? { id: $e, overflow: Fe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = es(t), l.return = e, e.child = l, Qt = e, xt = null)) : t = null, t === null) throw Ml(e);
        return So(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Yl(), n = e.mode, u = ri(
        { mode: "hidden", children: u },
        n
      ), a = fa(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = bf(l), a.childLanes = Sf(
        t,
        i,
        l
      ), e.memoizedState = gf, Kn(null, a)) : (wl(e), pf(e, u));
    }
    var f = t.memoizedState;
    if (f !== null) {
      var d = f.dehydrated;
      if (d !== null)
        return dh(
          t,
          e,
          u,
          i,
          a,
          d,
          f,
          l
        );
    }
    return n ? (Yl(), n = a.fallback, u = e.mode, f = t.child, d = f.sibling, a = dl(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, d !== null ? n = dl(d, n) : (n = fa(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Kn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = bf(l) : (u = n.cachePool, u !== null ? (f = jt._currentValue, u = u.parent !== f ? { parent: f, pool: f } : u) : u = rs(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = Sf(
      t,
      i,
      l
    ), e.memoizedState = gf, Kn(t.child, a)) : (wl(e), l = t.child, t = l.sibling, l = dl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function pf(t, e) {
    return e = ri(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function ri(t, e) {
    return t = re(22, t, null, e), t.lanes = 0, t;
  }
  function si(t, e, l) {
    return ga(e, t.child, null, l), t = pf(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function dh(t, e, l, a, n, u, i, f) {
    if (l)
      return e.flags & 256 ? (wl(e), e.flags &= -257, si(
        t,
        e,
        f
      )) : e.memoizedState !== null ? (Yl(), e.child = t.child, e.flags |= 128, null) : (Yl(), u = n.fallback, i = e.mode, n = ri(
        { mode: "visible", children: n.children },
        i
      ), u = fa(
        u,
        i,
        f,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, ga(e, t.child, null, f), n = e.child, n.memoizedState = bf(f), n.childLanes = Sf(
        t,
        a,
        f
      ), e.memoizedState = gf, Kn(null, n));
    if (wl(e), So(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var d = a.dgst;
      return a = d, a !== "" && (n = Error(o(419)), n.stack = "", n.digest = a, Hn({ value: n, source: null, stack: null })), si(
        t,
        e,
        f
      );
    }
    if (qt || sa(t, e, f, !1), a = (f & t.childLanes) !== 0, qt || a) {
      if (ql.current !== null)
        return si(
          t,
          e,
          f
        );
      if (a = Nt, a !== null && (n = nr(
        a,
        f
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, ca(t, n), ve(a, t, n), hf;
      return bo(u) || Di(), si(
        t,
        e,
        f
      );
    }
    return bo(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, xt = je(u.nextSibling), Qt = e, at = !0, Cl = null, Ue = !1, t !== null && ns(e, t), e = pf(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function _d(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Qu(t.return, e, l);
  }
  function Nd(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Iu(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function di(t, e, l, a, n, u) {
    var i = t.memoizedState;
    i === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (i.isBackwards = e, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = l, i.tailMode = n, i.treeForkCount = u);
  }
  function Ef(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Tf(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = It.current;
    if (e.flags & 128)
      return Xn(e, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Xn(e, i), n === "backwards" && t !== null ? (Ef(t), Gt(t, e, a, l), Ef(t)) : Gt(t, e, a, l), a = at ? Un : 0, !f && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && _d(t, l, e);
        else if (t.tag === 19)
          _d(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (n) {
      case "backwards":
        l = Nd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, Ef(e)), di(
          e,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && Iu(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        di(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        di(
          e,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = Nd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), di(
          e,
          !1,
          n,
          l,
          u,
          a
        );
    }
    return e.child;
  }
  function Ad(t, e, l) {
    var a = e.pendingProps;
    return Rl(e, e.type, a.value), Gt(t, e, a.children, l), e.child;
  }
  function bl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Ql |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (sa(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(o(153));
    if (e.child !== null) {
      for (t = e.child, l = dl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = dl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function _f(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Vu(t)));
  }
  function mh(t, e, l) {
    switch (e.tag) {
      case 3:
        gu(e, e.stateNode.containerInfo), Rl(e, jt, t.memoizedState.cache), oa();
        break;
      case 27:
      case 5:
        $i(e);
        break;
      case 4:
        gu(e, e.stateNode.containerInfo);
        break;
      case 10:
        Rl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Jc(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return wl(e), e.flags |= 128, null;
          a = sa(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? Td(t, e, l) : (wl(e), t = bl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        wl(e);
        break;
      case 19:
        if (e.flags & 128)
          return Tf(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (sa(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return Tf(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Xn(e, It.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, yd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Rl(e, jt, t.memoizedState.cache);
    }
    return bl(t, e, l);
  }
  function xd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        qt = !0;
      else {
        if (!_f(t, l) && (e.flags & 128) === 0)
          return qt = !1, mh(
            t,
            e,
            l
          );
        qt = (t.flags & 131072) !== 0;
      }
    else
      qt = !1, at && (e.flags & 1048576) !== 0 && as(e, Un, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ha(e.elementType), e.type = t, typeof t == "function")
            Dc(t) ? (a = Sa(t, a), e.tag = 1, e = pd(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = yf(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === B) {
                e.tag = 11, e = md(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === _t) {
                e.tag = 14, e = vd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === Ct) {
                e.tag = 10, e.type = t, e = Ad(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = rt(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return yf(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = Sa(
          a,
          e.pendingProps
        ), pd(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (gu(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, Xc(t, e), Ln(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, Rl(e, jt, a), a !== u.cache && Bc(
            e,
            [jt],
            l,
            !0
          ), Gn(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = Ed(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = Ce(
                Error(o(424)),
                e
              ), Hn(n), e = Ed(
                t,
                e,
                a,
                l
              );
              break t;
            } else {
              switch (t = e.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (xt = je(t.firstChild), Qt = e, at = !0, Cl = null, Ue = !0, l = ys(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (oa(), a === n) {
              e = bl(
                t,
                e,
                l
              );
              break t;
            }
            Gt(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Fa(t, e), t === null ? (l = Wm(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : at || (e.stateNode = Cm(
          e.type,
          e.pendingProps,
          Nl.current,
          e
        )) : e.memoizedState = Wm(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return $i(e), t === null && at && (a = e.stateNode = Jm(
          e.type,
          e.pendingProps,
          Nl.current
        ), Qt = e, Ue = !0, n = xt, Jl(e.type) ? (po = n, xt = je(a.firstChild)) : xt = n), Gt(
          t,
          e,
          e.pendingProps.children,
          l
        ), Fa(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && at && ((n = a = xt) && (a = cy(
          a,
          e.type,
          e.pendingProps,
          Ue
        ), a !== null ? (e.stateNode = a, Qt = e, xt = je(a.firstChild), Ue = !1, n = !0) : n = !1), n || Ml(e)), $i(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, ro(n, u) ? a = null : i !== null && ro(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = Fc(
          t,
          e,
          lh,
          null,
          null,
          l
        ), hn._currentValue = n), Fa(t, e), Gt(t, e, a, l), e.child;
      case 6:
        return t === null && at && ((t = l = xt) && (l = fy(
          l,
          e.pendingProps,
          Ue
        ), l !== null ? (e.stateNode = l, Qt = e, xt = null, t = !0) : t = !1), t || Ml(e)), null;
      case 13:
        return Td(t, e, l);
      case 4:
        return gu(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = ga(
          e,
          null,
          a,
          l
        ) : Gt(t, e, a, l), e.child;
      case 11:
        return md(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, Fa(t, e), Gt(t, e, a, l), e.child;
      case 8:
        return Gt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return Gt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Ad(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, da(e), n = Ft(n), a = a(n), e.flags |= 1, Gt(t, e, a, l), e.child;
      case 14:
        return vd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return hd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Tf(t, e, l);
      case 31:
        return sh(t, e, l);
      case 22:
        return yd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return da(e), a = Ft(jt), t === null ? (n = Yc(), n === null && (n = Nt, u = qc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, Lc(e), Rl(e, jt, n)) : ((t.lanes & l) !== 0 && (Xc(t, e), Ln(e, null, null, l), Gn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Rl(e, jt, a)) : (a = u.cache, Rl(e, jt, a), a !== n.cache && Bc(
          e,
          [jt],
          l,
          !0
        ))), Gt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : at && Lu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Fa(t, e), Gt(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function Sl(t) {
    t.flags |= 4;
  }
  function Nf(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? ev(e, a) : ev(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (cm()) t.flags |= 8192;
        else
          throw ya = ku, Gc;
    } else t.flags &= -16777217;
  }
  function zd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !lv(e))
      if (cm()) t.flags |= 8192;
      else
        throw ya = ku, Gc;
  }
  function mi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? er() : 536870912, t.lanes |= e, en |= e);
  }
  function Jn(t, e) {
    if (!at)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function zt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function vh(t, e, l) {
    var a = e.pendingProps;
    switch (Rc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return zt(e), null;
      case 1:
        return zt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), hl(jt), za(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Qa(e) ? Sl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Hc())), zt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (Sl(e), u !== null ? (zt(e), zd(e, u)) : (zt(e), Nf(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (Sl(e), zt(e), zd(e, u)) : (zt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Sl(e), zt(e), Nf(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (bu(e), l = Nl.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Sl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return zt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Je.current, Qa(e) ? us(e) : (t = Jm(n, a, l), e.stateNode = t, Sl(e));
        }
        return zt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (bu(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Sl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return zt(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = Je.current, Qa(e))
            us(e);
          else {
            var i = nu(
              Nl.current
            );
            switch (u) {
              case 1:
                u = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = i.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? i.createElement(n, { is: a.is }) : i.createElement(n);
                }
            }
            u[$t] = e, u[oe] = a;
            t: for (i = e.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                u.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === e) break t;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === e)
                  break t;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            e.stateNode = u;
            t: switch (te(u, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && Sl(e);
          }
        }
        return zt(e), e.subtreeFlags &= -33554433, Nf(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Sl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = Nl.current, Qa(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = Qt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[$t] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || xm(t.nodeValue, l)), t || Ml(e, !0);
          } else
            t = nu(t).createTextNode(
              a
            ), t[$t] = e, e.stateNode = t;
        }
        return zt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Qa(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[$t] = e;
            } else
              oa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            zt(e), t = !1;
          } else
            l = Hc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Ee(e), e) : (Ee(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return zt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Qa(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[$t] = e;
            } else
              oa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            zt(e), n = !1;
          } else
            n = Hc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Ee(e), e) : (Ee(e), null);
        }
        return Ee(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), mi(e, e.updateQueue), zt(e), null);
      case 4:
        return za(), t === null && uo(e.stateNode.containerInfo), e.flags |= 67108864, zt(e), null;
      case 10:
        return hl(e.type), zt(e), null;
      case 19:
        if (kc(e), a = e.memoizedState, a === null) return zt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Jn(a, !1);
          else {
            if (Rt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Iu(t), u !== null) {
                  for (e.flags |= 128, Jn(a, !1), t = u.updateQueue, e.updateQueue = t, mi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    ts(l, t), l = l.sibling;
                  return Xn(
                    e,
                    It.current & 1 | 2
                  ), at && ml(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && ye() > Ai && (e.flags |= 128, n = !0, Jn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Iu(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, mi(e, t), Jn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !at)
                return zt(e), null;
            } else
              2 * ye() - a.renderingStartTime > Ai && l !== 536870912 && (e.flags |= 128, n = !0, Jn(a, !1), e.lanes = 4194304);
          a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = ye(), t.sibling = null, u = It.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || at ? Xn(e, u) : (l = u, At(Wt, e), At(It, l), le === null && (le = e)), at && ml(e, a.treeForkCount), t;
        }
        return zt(e), null;
      case 22:
      case 23:
        return Ee(e), Kc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (zt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : zt(e), l = e.updateQueue, l !== null && mi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && kt(va), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), hl(jt), zt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, zt(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function hh(t, e) {
    switch (Rc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return hl(jt), za(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return bu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ee(e), e.alternate === null)
            throw Error(o(340));
          oa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ee(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          oa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return kc(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return za(), null;
      case 10:
        return hl(e.type), null;
      case 22:
      case 23:
        return Ee(e), Kc(), t !== null && kt(va), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return hl(jt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Od(t, e) {
    switch (Rc(e), e.tag) {
      case 3:
        hl(jt), za();
        break;
      case 26:
      case 27:
      case 5:
        bu(e);
        break;
      case 4:
        za();
        break;
      case 31:
        e.memoizedState !== null && Ee(e);
        break;
      case 13:
        Ee(e);
        break;
      case 19:
        kc(e);
        break;
      case 10:
        hl(e.type);
        break;
      case 22:
      case 23:
        Ee(e), Kc(), t !== null && kt(va);
        break;
      case 24:
        hl(jt);
    }
  }
  function kn(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create, i = l.inst;
            a = u(), i.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (f) {
      St(e, e.return, f);
    }
  }
  function Gl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst, f = i.destroy;
            if (f !== void 0) {
              i.destroy = void 0, n = e;
              var d = l, p = f;
              try {
                p();
              } catch (_) {
                St(
                  n,
                  d,
                  _
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (_) {
      St(e, e.return, _);
    }
  }
  function Dd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        bs(e, l);
      } catch (a) {
        St(t, t.return, a);
      }
    }
  }
  function Cd(t, e, l) {
    l.props = Sa(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      St(t, e, a);
    }
  }
  function We(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var n = t.stateNode, u = rl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = qm(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new xe(t);
              b(
                t.child,
                !1,
                uy,
                i,
                void 0,
                void 0
              ), t.stateNode = i;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(a) : l.current = a;
      }
    } catch (f) {
      St(t, e, f);
    }
  }
  function Pt(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          St(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          St(t, e, n);
        }
      else l.current = null;
  }
  function vi(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        Qm(
          t.stateNode,
          e[l]
        );
  }
  function Md(t) {
    for (var e = t.return; e !== null && (xf(e) && Qm(t.stateNode, e.stateNode), !Af(e)); )
      e = e.return;
  }
  function $n(t) {
    for (var e = t.return; e !== null && (xf(e) && iy(t.stateNode, e.stateNode), !Af(e)); )
      e = e.return;
  }
  function Af(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function xf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function zf(t) {
    var e = t.type, l = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      St(t, t.return, n);
    }
  }
  function Of(t, e, l) {
    try {
      var a = t.stateNode;
      Lh(a, t.type, l, e), a[oe] = e;
    } catch (n) {
      St(t, t.return, n);
    }
  }
  function Rd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Jl(t.type) || t.tag === 4;
  }
  function Df(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Rd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Jl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Cf(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = ke)), vi(t, a), st = !0;
    else if (n !== 4 && (n === 27 && (vi(t, a), a = null, Jl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Cf(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Cf(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function hi(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), vi(t, a), st = !0;
    else if (n !== 4 && (n === 27 && (vi(t, a), a = null, Jl(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (hi(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        hi(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function Ud(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      te(e, a, l), e[$t] = t, e[oe] = l;
    } catch (u) {
      St(t, t.return, u);
    }
  }
  var yi = !1, Te = null;
  function Hd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (yi = !0);
  }
  var Ie = null;
  function jd() {
    var t = Ie;
    return Ie = null, t;
  }
  var se = 0;
  function Wa(t, e, l, a, n) {
    return se = 0, Bd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function Bd(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var f = vo(i);
          a.push(f), f.view && (u = !0);
        } else
          u || vo(i).view && (u = !0);
        yi = !0, jm(
          i,
          se === 0 ? e : e + "_" + se,
          l
        ), se++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Bd(
        t.child,
        e,
        l,
        a,
        n
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function Pe(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Bm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Pe(
        t.child,
        e
      )), t = t.sibling;
  }
  function gi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (gi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(o(544));
          var l = e.name;
          e = sl(e.default, e.share), e !== "none" && (Wa(
            t,
            l,
            e,
            null,
            !1
          ) || Pe(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Mf(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = rl(a, l), u = sl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? Wa(t, n, u, null, !1) ? (gi(t), l.paired || e || un(t, a.onEnter)) : Pe(t.child, !1) : gi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Mf(t, e), t = t.sibling;
    else gi(t);
  }
  function Rf(t) {
    if (Te !== null && Te.size !== 0) {
      var e = Te;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var u = sl(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (Wa(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, un(t, l.onShare)) : Pe(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Rf(t);
          }
          t = t.sibling;
        }
    }
  }
  function Uf(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = rl(e, t.stateNode), a = Te !== null ? Te.get(l) : void 0, n = sl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (Wa(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, Te.delete(l), un(t, e.onShare)) : un(t, e.onExit) : Pe(t.child, !1)), Te !== null && Rf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Uf(t), t = t.sibling;
    else
      Te !== null && Rf(t);
  }
  function qd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = rl(e, t.stateNode);
        e = sl(e.default, e.update), t.flags &= -5, e !== "none" && Wa(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && qd(t);
      t = t.sibling;
    }
  }
  function Hf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, Pe(t.child, !1));
          }
          Hf(t);
        }
        t = t.sibling;
      }
  }
  function bi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Pe(t.child, !1), Hf(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        bi(t), t = t.sibling;
    else Hf(t);
  }
  function wd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Pe(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && wd(t), t = t.sibling;
  }
  function jf(t, e, l, a, n, u, i) {
    for (var f = !1; e !== null; ) {
      if (e.tag === 5) {
        var d = e.stateNode;
        if (u !== null && se < u.length) {
          var p = u[se], _ = vo(d);
          (p.view || _.view) && (f = !0);
          var z;
          if (z = (t.flags & 4) === 0)
            if (_.clip) z = !0;
            else {
              z = p.rect;
              var g = _.rect;
              z = z.y !== g.y || z.x !== g.x || z.height !== g.height || z.width !== g.width;
            }
          z && (t.flags |= 4), _.abs ? _ = !p.abs : (p = p.rect, _ = _.rect, _ = p.height !== _.height || p.width !== _.width), _ && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && jm(
          d,
          se === 0 ? l : l + "_" + se,
          n
        ), f && (t.flags & 4) !== 0 || (Ie === null && (Ie = []), Ie.push(
          d,
          se === 0 ? a : a + "_" + se,
          e.memoizedProps
        )), se++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i ? t.flags |= e.flags & 32 : jf(
        t,
        e.child,
        l,
        a,
        n,
        u,
        i
      ) && (f = !0));
      e = e.sibling;
    }
    return f;
  }
  function Yd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = rl(l, a), u = sl(l.default, l.update), i;
        i = t.memoizedState, t.memoizedState = null, a = t;
        var f = t.child;
        se = 0, n = jf(
          a,
          f,
          n,
          n,
          u,
          i,
          !1
        ), (t.flags & 4) !== 0 && n && un(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Yd(t);
      t = t.sibling;
    }
  }
  var Vt = !1, yt = !1, tl = !1, Bf = !1, Gd = typeof WeakSet == "function" ? WeakSet : Set, Zt = null, el = !1, Fn = !1, Si = !1, qf = !1;
  function yh(t, e, l) {
    if (t = t.containerInfo, fo = yn, t = Vr(t), Tc(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset, i = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break t;
            }
            var f = 0, d = -1, p = -1, _ = 0, z = 0, g = t, T = null;
            e: for (; ; ) {
              for (var U; g !== a || u !== 0 && g.nodeType !== 3 || (d = f + u), g !== i || n !== 0 && g.nodeType !== 3 || (p = f + n), g.nodeType === 3 && (f += g.nodeValue.length), (U = g.firstChild) !== null; )
                T = g, g = U;
              for (; ; ) {
                if (g === t) break e;
                if (T === a && ++_ === u && (d = f), T === i && ++z === n && (p = f), (U = g.nextSibling) !== null) break;
                g = T, T = g.parentNode;
              }
              g = U;
            }
            a = d === -1 || p === -1 ? null : { start: d, end: p };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (oo = { focusedElem: t, selectionRange: a }, yn = !1, l = (l & 335544064) === l, Zt = e, e = l ? 9270 : 1024; Zt !== null; ) {
      if (t = Zt, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && Uf(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Hd(t), pi(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Uf(a), pi(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Hd(t), pi(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Zt = a) : (l && qd(t), pi(l));
      }
    }
    Te = null;
  }
  function pi(t) {
    for (; Zt !== null; ) {
      var e = Zt, l = t, a = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var u = e.stateNode;
            try {
              var i = Sa(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                i,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (f) {
              St(e, e.return, f);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              go(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  go(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && a !== null && (l = rl(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = sl(n.default, n.update), n !== "none" && Wa(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(o(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, Zt = a;
        break;
      }
      Zt = e.return;
    }
  }
  function Ld(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        ll(t, l), a & 4 && kn(5, l);
        break;
      case 1:
        if (ll(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (i) {
              St(l, l.return, i);
            }
          else {
            var n = Sa(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              St(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && Dd(l), a & 512 && We(l, l.return);
        break;
      case 3:
        if (ll(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            bs(t, e);
          } catch (i) {
            St(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Ud(l);
      case 26:
      case 5:
        ll(t, l), e === null && a & 4 && zf(l), a & 512 && We(l, l.return);
        break;
      case 12:
        ll(t, l);
        break;
      case 31:
        ll(t, l), a & 4 && Zd(t, l);
        break;
      case 13:
        ll(t, l), a & 4 && Kd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Oh.bind(
          null,
          l
        ), oy(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || Vt, !a) {
          var u = e !== null && e.memoizedState !== null || yt;
          e = Vt, n = yt, Vt = a, (yt = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Xe(
            t,
            l,
            a
          )) : ll(t, l), Vt = e, yt = n;
        }
        break;
      case 30:
        ll(t, l), a & 512 && We(l, l.return);
        break;
      case 7:
        a & 512 && We(l, l.return);
      default:
        ll(t, l);
    }
  }
  function wf(t, e) {
    for (t = t.child; t !== null; )
      Xd(t, e), t = t.sibling;
  }
  function Xd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, u = t.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (d) {
          St(t, t.return, d);
        }
        Yf(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, st = !0;
        } catch (d) {
          St(t, t.return, d);
        }
        break;
      case 18:
        try {
          var f = t.stateNode;
          e ? Hm(f, !0) : Hm(t.stateNode, !1);
        } catch (d) {
          St(t, t.return, d);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && wf(t, e);
        break;
      default:
        wf(t, e);
    }
  }
  function Yf(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Xd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Yf(l, a);
              break t;
            default:
              Yf(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function Qd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Qd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Au(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ot = null, de = !1;
  function Ge(t, e, l) {
    for (l = l.child; l !== null; )
      Vd(t, e, l), l = l.sibling;
  }
  function Vd(t, e, l) {
    if (ge && typeof ge.onCommitFiberUnmount == "function")
      try {
        ge.onCommitFiberUnmount(Sn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        yt || Pt(l, e), Ge(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !yt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        yt || Pt(l, e), $n(l);
        var a = Ot, n = de;
        Jl(l.type) && (Ot = l.stateNode, de = !1), Ge(
          t,
          e,
          l
        ), km(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Ot = a, de = n;
        break;
      case 5:
        yt || Pt(l, e), $n(l);
      case 6:
        if (l.tag === 6 && $n(l), a = Ot, n = de, Ot = null, Ge(
          t,
          e,
          l
        ), Ot = a, de = n, Ot !== null)
          if (de)
            try {
              (Ot.nodeType === 9 ? Ot.body : Ot.nodeName === "HTML" ? Ot.ownerDocument.body : Ot).removeChild(l.stateNode), st = !0;
            } catch (u) {
              St(
                l,
                e,
                u
              );
            }
          else
            try {
              Ot.removeChild(l.stateNode), st = !0;
            } catch (u) {
              St(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Ot !== null && (de ? (t = Ot, Um(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), gn(t)) : Um(Ot, l.stateNode));
        break;
      case 4:
        a = Ot, n = de, Ot = l.stateNode.containerInfo, de = !0, Ge(
          t,
          e,
          l
        ), Ot = a, de = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Gl(2, l, e), yt || Gl(4, l, e), Ge(
          t,
          e,
          l
        );
        break;
      case 1:
        yt || (Pt(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Cd(
          l,
          e,
          a
        )), Ge(
          t,
          e,
          l
        );
        break;
      case 21:
        Ge(
          t,
          e,
          l
        );
        break;
      case 22:
        yt = (a = yt) || l.memoizedState !== null, Ge(
          t,
          e,
          l
        ), yt = a;
        break;
      case 30:
        Pt(l, e), Ge(
          t,
          e,
          l
        );
        break;
      case 7:
        yt || Pt(l, e), Ge(
          t,
          e,
          l
        );
        break;
      default:
        Ge(
          t,
          e,
          l
        );
    }
  }
  function Zd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        gn(t);
      } catch (l) {
        St(e, e.return, l);
      }
    }
  }
  function Kd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        gn(t);
      } catch (l) {
        St(e, e.return, l);
      }
  }
  function gh(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Gd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Gd()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function Ei(t, e) {
    var l = gh(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Dh.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function ie(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], i = t, f = e, d = f;
        t: for (; d !== null; ) {
          switch (d.tag) {
            case 27:
              if (Jl(d.type)) {
                Ot = d.stateNode, de = !1;
                break t;
              }
              break;
            case 5:
              Ot = d.stateNode, de = !1;
              break t;
            case 3:
            case 4:
              Ot = d.stateNode.containerInfo, de = !0;
              break t;
          }
          d = d.return;
        }
        if (Ot === null) throw Error(o(160));
        Vd(i, f, u), Ot = null, de = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Jd(e, t, l), e = e.sibling;
  }
  var Le = null;
  function Jd(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var i = a[u];
            i.ref.impl = i.nextImpl;
          }
        ie(e, t, l), ce(t), n & 4 && (Gl(3, t, t.return), kn(3, t), Gl(5, t, t.return));
        break;
      case 1:
        ie(e, t, l), ce(t), n & 512 && (yt || a === null || Pt(a, a.return)), n & 64 && Vt && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = Le, ie(e, t, l), ce(t), n & 512 && (yt || a === null || Pt(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (Vt)
                  t.stateNode = Cm(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, n = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[Tn] || a[$t] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), te(a, e, l), a[$t] = t, Xt(a), e = a;
                        break t;
                      case "link":
                        if (u = tv(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), te(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = tv(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), te(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    a[$t] = t, Xt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                Vt || No(u, t.type, t.stateNode);
            else
              t.stateNode = Pm(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || yt || e.parentNode.removeChild(e)) : n.count--, l === null ? Vt || No(u, t.type, t.stateNode) : Pm(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Of(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ie(e, t, l), ce(t), n & 512 && (yt || a === null || Pt(a, a.return)), a !== null && n & 4 && Of(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = tl, tl = !1, ie(e, t, l), tl = u, ce(t), n & 512 && (yt || a === null || Pt(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ua(e, ""), st = !0;
          } catch (_) {
            St(t, t.return, _);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Of(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Bf = !0);
        break;
      case 6:
        if (ie(e, t, l), ce(t), n & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, st = !0;
          } catch (_) {
            St(t, t.return, _);
          }
        }
        break;
      case 3:
        if (st = !1, Bi = null, u = Le, Le = uu(e.containerInfo), ie(e, t, l), Le = u, ce(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            gn(e.containerInfo);
          } catch (_) {
            St(t, t.return, _);
          }
        Bf && (Bf = !1, kd(t)), st = !1;
        break;
      case 4:
        n = tl, tl = Vt, a = vr(), u = Le, Le = uu(
          t.stateNode.containerInfo
        ), ie(e, t, l), ce(t), Le = u, st && Fn && (Si = !0), st = a, tl = n;
        break;
      case 12:
        ie(e, t, l), ce(t);
        break;
      case 31:
        ie(e, t, l), ce(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 13:
        ie(e, t, l), ce(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ni = ye()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var f = Vt, d = yt, p = tl;
        Vt = f || u, tl = p || u, yt = d || i, ie(e, t, l), yt = d, tl = p, Vt = f, ce(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || i || Vt || yt || (e = i || yt, l = Vt, a = yt, Vt = u || Vt, yt = e, Ll(t, 2), Vt = l, yt = a), !u && tl || wf(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Ei(t, l))));
        break;
      case 19:
        ie(e, t, l), ce(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 30:
        n & 512 && (yt || a === null || Pt(a, a.return)), n = vr(), u = Fn, i = (l & 335544064) === l, f = t.memoizedProps, Fn = i && sl(
          f.default,
          f.update
        ) !== "none", ie(e, t, l), ce(t), i && a !== null && st && (t.flags |= 4), Fn = u, st = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (yt || a === null || Pt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        ie(e, t, l), ce(t);
    }
  }
  function ce(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Rd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (xf(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (Af(n)) break;
          n = n.return;
        }
        var i = a;
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var f = l.stateNode, d = Df(t);
            hi(
              t,
              d,
              f,
              i
            );
            break;
          case 5:
            var p = l.stateNode;
            l.flags & 32 && (Ua(p, ""), l.flags &= -33);
            var _ = Df(t);
            hi(
              t,
              _,
              p,
              i
            );
            break;
          case 3:
          case 4:
            var z = l.stateNode.containerInfo, g = Df(t);
            Cf(
              t,
              g,
              z,
              i
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (T) {
        St(t, t.return, T);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function kd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        kd(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, yn = !0, e.reset(), yn = !1), t = t.sibling;
      }
  }
  function Ia(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        $d(e, t), e = e.sibling;
    else Yd(e);
  }
  function $d(t, e) {
    var l = t.alternate;
    if (l === null) Mf(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (qf = el = !1, jd(), Ia(e, t), !el && !Si) {
            if (t = Ie, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                Bm(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), qf = !0;
          }
          Ie = null;
          break;
        case 5:
          Ia(e, t);
          break;
        case 4:
          a = el, el = !1, Ia(e, t), el && (Si = !0), el = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Mf(t, !1) : Ia(e, t));
          break;
        case 30:
          a = el, n = jd(), el = !1, Ia(e, t), el && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          e = rl(u, i), i = rl(l.memoizedProps, i);
          var f = sl(u.default, u.update);
          f === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, se = 0, e = jf(
            t,
            l,
            e,
            i,
            f,
            u,
            !0
          ), se !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (un(
            t,
            t.memoizedProps.onUpdate
          ), Ie = n) : n !== null && (n.push.apply(n, Ie), Ie = n), el = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ia(e, t);
      }
  }
  function ll(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Ld(t, e.alternate, e), e = e.sibling;
  }
  function Ll(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Gl(4, l, l.return), Ll(
            l,
            a
          );
          break;
        case 1:
          Pt(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Cd(
            l,
            l.return,
            n
          ), Ll(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && km(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          Pt(l, l.return), l.tag !== 5 && l.tag !== 27 || $n(l), Ll(
            l,
            a
          );
          break;
        case 6:
          $n(l);
          break;
        case 26:
          Pt(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || yt || n.parentNode.removeChild(n), Ll(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Ll(
            l,
            a
          );
          break;
        case 30:
          Pt(l, l.return), Ll(
            l,
            a
          );
          break;
        case 7:
          Pt(l, l.return);
        default:
          Ll(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Xe(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, i = u.flags, f = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Xe(
            n,
            u,
            l
          ), kn(4, u);
          break;
        case 1:
          if (Xe(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (_) {
              St(a, a.return, _);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var d = a.stateNode;
            try {
              var p = n.shared.hiddenCallbacks;
              if (p !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < p.length; n++)
                  gs(p[n], d);
            } catch (_) {
              St(a, a.return, _);
            }
          }
          f && i & 64 && Dd(u), We(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && Ud(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Md(u), Xe(
            n,
            u,
            l
          ), f && a === null && i & 4 && zf(u), We(u, u.return);
          break;
        case 6:
          Md(u);
          break;
        case 26:
          d = u.stateNode, u.memoizedState !== null || d === null || Vt || No(
            uu(d.ownerDocument),
            u.type,
            d
          ), Xe(
            n,
            u,
            l
          ), f && a === null && i & 4 && zf(u), We(u, u.return);
          break;
        case 12:
          Xe(
            n,
            u,
            l
          );
          break;
        case 31:
          Xe(
            n,
            u,
            l
          ), f && i & 4 && Zd(n, u);
          break;
        case 13:
          Xe(
            n,
            u,
            l
          ), f && i & 4 && Kd(n, u);
          break;
        case 22:
          u.memoizedState === null && Xe(
            n,
            u,
            l
          ), We(u, u.return);
          break;
        case 30:
          Xe(
            n,
            u,
            l
          ), We(u, u.return);
          break;
        case 7:
          We(u, u.return);
        default:
          Xe(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Gf(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && jn(l));
  }
  function Lf(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && jn(t));
  }
  function He(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Fd(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && wd(e);
  }
  function Fd(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && bi(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        He(
          t,
          e,
          l,
          a
        ), u & 2048 && kn(9, e);
        break;
      case 1:
        He(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        He(
          t,
          e,
          l,
          a
        ), n && qf && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && jn(u)));
        break;
      case 12:
        if (u & 2048) {
          He(
            t,
            e,
            l,
            a
          ), u = e.stateNode;
          try {
            var i = e.memoizedProps, f = i.id, d = i.onPostCommit;
            typeof d == "function" && d(
              f,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (p) {
            St(e, e.return, p);
          }
        } else
          He(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        He(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        He(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = e.stateNode, f = e.alternate, e.memoizedState !== null ? (n && f !== null && f.memoizedState === null && bi(f), i._visibility & 2 ? He(
          t,
          e,
          l,
          a
        ) : Wn(
          t,
          e
        )) : (n && f !== null && f.memoizedState !== null && bi(e), i._visibility & 2 ? He(
          t,
          e,
          l,
          a
        ) : (i._visibility |= 2, Pa(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Gf(f, e);
        break;
      case 24:
        He(
          t,
          e,
          l,
          a
        ), u & 2048 && Lf(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (Pe(u.child, !0), Pe(e.child, !0))), He(
          t,
          e,
          l,
          a
        );
        break;
      default:
        He(
          t,
          e,
          l,
          a
        );
    }
  }
  function Pa(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, i = e, f = l, d = a, p = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Pa(
            u,
            i,
            f,
            d,
            n
          ), kn(8, i);
          break;
        case 23:
          break;
        case 22:
          var _ = i.stateNode;
          i.memoizedState !== null ? _._visibility & 2 ? Pa(
            u,
            i,
            f,
            d,
            n
          ) : Wn(
            u,
            i
          ) : (_._visibility |= 2, Pa(
            u,
            i,
            f,
            d,
            n
          )), n && p & 2048 && Gf(
            i.alternate,
            i
          );
          break;
        case 24:
          Pa(
            u,
            i,
            f,
            d,
            n
          ), n && p & 2048 && Lf(i.alternate, i);
          break;
        default:
          Pa(
            u,
            i,
            f,
            d,
            n
          );
      }
      e = e.sibling;
    }
  }
  function Wn(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            Wn(l, a), n & 2048 && Gf(
              a.alternate,
              a
            );
            break;
          case 24:
            Wn(l, a), n & 2048 && Lf(a.alternate, a);
            break;
          default:
            Wn(l, a);
        }
        e = e.sibling;
      }
  }
  var pa = 8192;
  function Ea(t, e, l) {
    if (t.subtreeFlags & pa)
      for (t = t.child; t !== null; )
        Wd(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function Wd(t, e, l) {
    switch (t.tag) {
      case 26:
        Ea(
          t,
          e,
          l
        ), t.flags & pa && (t.memoizedState !== null ? _y(
          l,
          Le,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && nv(l, t)));
        break;
      case 5:
        Ea(
          t,
          e,
          l
        ), t.flags & pa && (t = t.stateNode, (e & 335544128) === e && nv(l, t));
        break;
      case 3:
      case 4:
        var a = Le;
        Le = uu(t.stateNode.containerInfo), Ea(
          t,
          e,
          l
        ), Le = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = pa, pa = 16777216, Ea(
          t,
          e,
          l
        ), pa = a) : Ea(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & pa) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, Te === null && (Te = /* @__PURE__ */ new Map()), Te.set(a, n);
        }
        Ea(
          t,
          e,
          l
        );
        break;
      default:
        Ea(
          t,
          e,
          l
        );
    }
  }
  function Id(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function In(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Zt = a, tm(
            a,
            t
          );
        }
      Id(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Pd(t), t = t.sibling;
  }
  function Pd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        In(t), t.flags & 2048 && Gl(9, t, t.return);
        break;
      case 3:
        In(t);
        break;
      case 12:
        In(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Ti(t)) : In(t);
        break;
      default:
        In(t);
    }
  }
  function Ti(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Zt = a, tm(
            a,
            t
          );
        }
      Id(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Gl(8, e, e.return), Ti(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Ti(e));
          break;
        default:
          Ti(e);
      }
      t = t.sibling;
    }
  }
  function tm(t, e) {
    for (; Zt !== null; ) {
      var l = Zt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Gl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          jn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, Zt = a;
      else
        t: for (l = t; Zt !== null; ) {
          a = Zt;
          var n = a.sibling, u = a.return;
          if (Qd(a), a === l) {
            Zt = null;
            break t;
          }
          if (n !== null) {
            n.return = u, Zt = n;
            break t;
          }
          Zt = u;
        }
    }
  }
  var bh = {
    getCacheForType: function(t) {
      var e = Ft(jt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return Ft(jt).controller.signal;
    }
  }, Sh = typeof WeakMap == "function" ? WeakMap : Map, vt = 0, Nt = null, nt = null, it = 0, bt = 0, _e = null, Xl = !1, tn = !1, Xf = !1, pl = 0, Rt = 0, Ql = 0, Ta = 0, _i = 0, Ne = 0, en = 0, Pn = null, me = null, Qf = !1, Ni = 0, em = 0, Ai = 1 / 0, xi = null, Vl = null, Dt = 0, Qe = null, _a = null, al = 0, Vf = 0, Zf = null, lm = null, ln = null, an = null, nn = null, tu = 0, zi = null;
  function Ae() {
    return (vt & 2) !== 0 && it !== 0 ? it & -it : X.T !== null ? eo() : ur();
  }
  function am() {
    if (Ne === 0)
      if ((it & 536870912) === 0 || at) {
        var t = Eu;
        Eu <<= 1, (Eu & 3932160) === 0 && (Eu = 262144), Ne = t;
      } else Ne = 536870912;
    return t = Wt.current, t !== null && (t.flags |= 32), Ne;
  }
  function un(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = qm(
        rl(t.memoizedProps, l)
      )), an === null && (an = []), an.push(e.bind(null, a));
    }
  }
  function ve(t, e, l) {
    (t === Nt && (bt === 2 || bt === 9) || t.cancelPendingCommit !== null) && (cn(t, 0), Zl(
      t,
      it,
      Ne,
      !1
    )), En(t, l), ((vt & 2) === 0 || t !== Nt) && (t === Nt && ((vt & 2) === 0 && (Ta |= l), Rt === 4 && Zl(
      t,
      it,
      Ne,
      !1
    )), nl(t));
  }
  function nm(t, e, l) {
    if ((vt & 6) !== 0) throw Error(o(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || pn(t, e), n = a ? Th(t, e) : Jf(t, e, !0), u = a;
    do {
      if (n === 0) {
        tn && !a && Zl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !ph(l)) {
          n = Jf(t, e, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var i = 0;
          else
            i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            e = i;
            t: {
              var f = t;
              n = Pn;
              var d = f.current.memoizedState.isDehydrated;
              if (d && (cn(f, i).flags |= 256), i = Jf(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Xf && !d) {
                  f.errorRecoveryDisabledLanes |= u, Ta |= u, n = 4;
                  break t;
                }
                u = me, me = n, u !== null && (me === null ? me = u : me.push.apply(
                  me,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          cn(t, 0), Zl(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Zl(
                a,
                e,
                Ne,
                !Xl
              );
              break t;
            case 2:
              me = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (n = Ni + 300 - ye(), 10 < n)) {
            if (Zl(
              a,
              e,
              Ne,
              !Xl
            ), _u(a, 0, !0) !== 0) break t;
            al = e, a.timeoutHandle = mo(
              um.bind(
                null,
                a,
                l,
                me,
                xi,
                Qf,
                e,
                Ne,
                Ta,
                en,
                Xl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          um(
            a,
            l,
            me,
            xi,
            Qf,
            e,
            Ne,
            Ta,
            en,
            Xl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    nl(t);
  }
  function um(t, e, l, a, n, u, i, f, d, p, _, z, g, T) {
    t.timeoutHandle = -1;
    var U = e.subtreeFlags, G = (u & 335544064) === u;
    if (z = null, (G || U & 8192 || (U & 16785408) === 16785408) && (z = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ke
    }, Te = null, Wd(
      e,
      u,
      z
    ), G && (U = z, G = t.containerInfo, G = (G.nodeType === 9 ? G : G.ownerDocument).__reactViewTransition, G != null && (U.count++, U.waitingForViewTransition = !0, U = fu.bind(U), G.finished.then(U, U))), U = (u & 62914560) === u ? Ni - ye() : (u & 4194048) === u ? em - ye() : 0, U = Ny(
      z,
      U
    ), U !== null)) {
      al = u, t.cancelPendingCommit = U(
        mm.bind(
          null,
          t,
          e,
          u,
          l,
          a,
          n,
          i,
          f,
          d,
          p,
          _,
          z,
          null,
          g,
          T
        )
      ), Zl(t, u, i, !p);
      return;
    }
    mm(
      t,
      e,
      u,
      l,
      a,
      n,
      i,
      f,
      d,
      p,
      _,
      z
    );
  }
  function ph(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!pe(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function Zl(t, e, l, a) {
    e = tr(t, e), e &= ~_i, e &= ~Ta, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - be(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && lr(t, l, e);
  }
  function Oi() {
    return (vt & 6) === 0 ? (eu(0), !1) : !0;
  }
  function Kf() {
    if (nt !== null) {
      if (bt === 0)
        var t = nt.return;
      else
        t = nt, vl = ra = null, Pc(t), Ka = null, wn = 0, t = nt;
      for (; t !== null; )
        Od(t.alternate, t), t = t.return;
      nt = null;
    }
  }
  function cn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, Vh(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), al = 0, Kf(), Nt = t, nt = l = dl(t.current, null), it = e, bt = 0, _e = null, Xl = !1, tn = pn(t, e), Xf = !1, en = Ne = _i = Ta = Ql = Rt = 0, me = Pn = null, Qf = !1, pl = tr(t, e), Bu(), l;
  }
  function im(t, e) {
    tt = null, X.H = ci, e === Za || e === Ju ? (e = ms(), bt = 3) : e === Gc ? (e = ms(), bt = 4) : bt = e === hf ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, _e = e, nt === null && (Rt = 1, fi(
      t,
      Ce(e, t.current)
    ));
  }
  function cm() {
    var t = Wt.current;
    return t === null ? !0 : (it & 4194048) === it ? le === null : (it & 62914560) === it || (it & 536870912) !== 0 ? t === le : !1;
  }
  function fm() {
    var t = X.H;
    return X.H = ci, t === null ? ci : t;
  }
  function om() {
    var t = X.A;
    return X.A = bh, t;
  }
  function Di() {
    Rt = 4, Xl || (it & 4194048) !== it && Wt.current !== null || (tn = !0), (Ql & 134217727) === 0 && (Ta & 134217727) === 0 || Nt === null || Zl(
      Nt,
      it,
      Ne,
      !1
    );
  }
  function Jf(t, e, l) {
    var a = vt;
    vt |= 2;
    var n = fm(), u = om();
    (Nt !== t || it !== e) && (xi = null, cn(t, e)), e = !1;
    var i = Rt;
    t: do
      try {
        if (bt !== 0 && nt !== null) {
          var f = nt, d = _e;
          switch (bt) {
            case 8:
              Kf(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Wt.current === null && (e = !0);
              var p = bt;
              if (bt = 0, _e = null, fn(t, f, d, p), l && tn) {
                i = 0;
                break t;
              }
              break;
            default:
              p = bt, bt = 0, _e = null, fn(t, f, d, p);
          }
        }
        Eh(), i = Rt;
        break;
      } catch (_) {
        im(t, _);
      }
    while (!0);
    return e && t.shellSuspendCounter++, vl = ra = null, vt = a, X.H = n, X.A = u, nt === null && (Nt = null, it = 0, Bu()), i;
  }
  function Eh() {
    for (; nt !== null; ) rm(nt);
  }
  function Th(t, e) {
    var l = vt;
    vt |= 2;
    var a = fm(), n = om();
    Nt !== t || it !== e ? (xi = null, Ai = ye() + 500, cn(t, e)) : tn = pn(
      t,
      e
    );
    t: do
      try {
        if (bt !== 0 && nt !== null) {
          e = nt;
          var u = _e;
          e: switch (bt) {
            case 1:
              bt = 0, _e = null, fn(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (ss(u)) {
                bt = 0, _e = null, sm(e);
                break;
              }
              e = function() {
                bt !== 2 && bt !== 9 || Nt !== t || (bt = 7), nl(t);
              }, u.then(e, e);
              break t;
            case 3:
              bt = 7;
              break t;
            case 4:
              bt = 5;
              break t;
            case 7:
              ss(u) ? (bt = 0, _e = null, sm(e)) : (bt = 0, _e = null, fn(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (nt.tag) {
                case 26:
                  i = nt.memoizedState;
                case 5:
                case 27:
                  var f = nt;
                  if (i ? lv(i) : f.stateNode.complete) {
                    bt = 0, _e = null;
                    var d = f.sibling;
                    if (d !== null) nt = d;
                    else {
                      var p = f.return;
                      p !== null ? (nt = p, Ci(p)) : nt = null;
                    }
                    break e;
                  }
              }
              bt = 0, _e = null, fn(t, e, u, 5);
              break;
            case 6:
              bt = 0, _e = null, fn(t, e, u, 6);
              break;
            case 8:
              Kf(), Rt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        _h();
        break;
      } catch (_) {
        im(t, _);
      }
    while (!0);
    return vl = ra = null, X.H = a, X.A = n, vt = l, nt !== null ? 0 : (Nt = null, it = 0, Bu(), Rt);
  }
  function _h() {
    for (; nt !== null && !Gv(); )
      rm(nt);
  }
  function rm(t) {
    var e = xd(t.alternate, t, pl);
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : nt = e;
  }
  function sm(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Sd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          it
        );
        break;
      case 11:
        e = Sd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          it
        );
        break;
      case 5:
        Pc(e);
        var a = e;
        a === Qt && (at ? (Xu(a), a.tag === 5 && a.stateNode != null && (xt = a.stateNode)) : (Xu(a), at = !0));
      default:
        Od(l, e), e = nt = ts(e, pl), e = xd(l, e, pl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : nt = e;
  }
  function fn(t, e, l, a) {
    vl = ra = null, Pc(e), Ka = null, wn = 0;
    var n = e.return;
    try {
      if (rh(
        t,
        n,
        e,
        l,
        it
      )) {
        Rt = 1, fi(
          t,
          Ce(l, t.current)
        ), nt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw nt = n, u;
      Rt = 1, fi(
        t,
        Ce(l, t.current)
      ), nt = null;
      return;
    }
    e.flags & 32768 ? (at || a === 1 ? t = !0 : tn || (it & 536870912) !== 0 ? t = !1 : (Xl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Wt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), dm(e, t)) : Ci(e);
  }
  function Ci(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        dm(
          e,
          Xl
        );
        return;
      }
      t = e.return;
      var l = vh(
        e.alternate,
        e,
        pl
      );
      if (l !== null) {
        nt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        nt = e;
        return;
      }
      nt = e = t;
    } while (e !== null);
    Rt === 0 && (Rt = 5);
  }
  function dm(t, e) {
    do {
      var l = hh(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, nt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        nt = t;
        return;
      }
      nt = t = l;
    } while (t !== null);
    Rt = 6, nt = null;
  }
  function mm(t, e, l, a, n, u, i, f, d, p, _, z) {
    t.cancelPendingCommit = null;
    do
      Mi();
    while (Dt !== 0);
    if ((vt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === Nt && (nt = Nt = null, it = 0), _a = e, Qe = t, al = l, Zf = n, lm = a, Nh(
        t,
        e,
        l,
        i,
        f,
        d,
        z
      );
    }
  }
  function Nh(t, e, l, a, n, u, i) {
    var f = e.lanes | e.childLanes;
    if (Vf = f, f |= zc, Fv(
      t,
      l,
      f,
      a,
      n,
      u
    ), an = null, (l & 335544064) === l ? (nn = I0(t), a = 10262) : (nn = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Ch(Su, function() {
      return Wf(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), yi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = X.T, X.T = null, n = F.p, F.p = 2, u = vt, vt |= 4;
      try {
        yh(t, e, l);
      } finally {
        vt = u, F.p = n, X.T = a;
      }
    }
    Dt = 1, yi ? ln = Fh(
      i,
      t.containerInfo,
      nn,
      kf,
      $f,
      xh,
      Ff,
      Wf,
      Ah
    ) : (kf(), $f(), Ff());
  }
  function Ah(t) {
    if (Dt !== 0) {
      var e = Qe.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function xh() {
    Dt === 3 && (Dt = 0, $d(_a, Qe), Dt = 4);
  }
  function kf() {
    if (Dt === 1) {
      Dt = 0;
      var t = Qe, e = _a, l = al, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = X.T, X.T = null;
        var n = F.p;
        F.p = 2;
        var u = vt;
        vt |= 4;
        try {
          Fn = Si = !1, Jd(e, t, l), l = oo;
          var i = Vr(t.containerInfo), f = l.focusedElem, d = l.selectionRange;
          if (i !== f && f && f.ownerDocument && Qr(
            f.ownerDocument.documentElement,
            f
          )) {
            if (d !== null && Tc(f)) {
              var p = d.start, _ = d.end;
              if (_ === void 0 && (_ = p), "selectionStart" in f)
                f.selectionStart = p, f.selectionEnd = Math.min(
                  _,
                  f.value.length
                );
              else {
                var z = f.ownerDocument || document, g = z && z.defaultView || window;
                if (g.getSelection) {
                  var T = g.getSelection(), U = f.textContent.length, G = Math.min(d.start, U), et = d.end === void 0 ? G : Math.min(d.end, U);
                  !T.extend && G > et && (i = et, et = G, G = i);
                  var S = Xr(
                    f,
                    G
                  ), h = Xr(
                    f,
                    et
                  );
                  if (S && h && (T.rangeCount !== 1 || T.anchorNode !== S.node || T.anchorOffset !== S.offset || T.focusNode !== h.node || T.focusOffset !== h.offset)) {
                    var E = z.createRange();
                    E.setStart(S.node, S.offset), T.removeAllRanges(), G > et ? (T.addRange(E), T.extend(h.node, h.offset)) : (E.setEnd(h.node, h.offset), T.addRange(E));
                  }
                }
              }
            }
            for (z = [], T = f; T = T.parentNode; )
              T.nodeType === 1 && z.push({
                element: T,
                left: T.scrollLeft,
                top: T.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < z.length; f++) {
              var x = z[f];
              x.element.scrollLeft = x.left, x.element.scrollTop = x.top;
            }
          }
          yn = !!fo, oo = fo = null;
        } finally {
          vt = u, F.p = n, X.T = a;
        }
      }
      t.current = e, Dt = 2;
    }
  }
  function $f() {
    if (Dt === 2) {
      Dt = 0;
      var t = Qe, e = _a, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = X.T, X.T = null;
        var a = F.p;
        F.p = 2;
        var n = vt;
        vt |= 4;
        try {
          Ld(t, e.alternate, e);
        } finally {
          vt = n, F.p = a, X.T = l;
        }
      }
      Dt = 3;
    }
  }
  function Ff() {
    if (Dt === 4 || Dt === 3) {
      Dt = 0;
      var t = ln;
      ln = null, Lv();
      var e = Qe, l = _a, a = al, n = lm, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Dt = 5 : (Dt = 0, _a = Qe = null, vm(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Vl = null), nc(a), l = l.stateNode, ge && typeof ge.onCommitFiberRoot == "function")
        try {
          ge.onCommitFiberRoot(
            Sn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = X.T, u = F.p, F.p = 2, X.T = null;
        try {
          for (var i = e.onRecoverableError, f = 0; f < n.length; f++) {
            var d = n[f];
            i(d.value, {
              componentStack: d.stack
            });
          }
        } finally {
          X.T = l, F.p = u;
        }
      }
      if (n = an, i = nn, nn = null, n !== null && (an = null, i === null && (i = []), t !== null))
        for (d = 0; d < n.length; d++)
          l = (0, n[d])(
            i
          ), l !== void 0 && t.finished.finally(l);
      (al & 3) !== 0 && Mi(), nl(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === zi ? tu++ : (tu = 0, zi = e) : (tu = 0, zi = null), eu(0);
    }
  }
  function vm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, jn(e)));
  }
  function Mi() {
    return ln !== null && (ln.skipTransition(), ln = null), kf(), $f(), Ff(), Wf();
  }
  function Wf() {
    if (Dt !== 5) return !1;
    var t = Qe, e = Vf;
    Vf = 0;
    var l = nc(al), a = X.T, n = F.p;
    try {
      F.p = 32 > l ? 32 : l, X.T = null, l = Zf, Zf = null;
      var u = Qe, i = al;
      if (Dt = 0, _a = Qe = null, al = 0, (vt & 6) !== 0) throw Error(o(331));
      var f = vt;
      if (vt |= 4, Pd(u.current), Fd(
        u,
        u.current,
        i,
        l
      ), vt = f, eu(0, !1), ge && typeof ge.onPostCommitFiberRoot == "function")
        try {
          ge.onPostCommitFiberRoot(Sn, u);
        } catch {
        }
      return !0;
    } finally {
      F.p = n, X.T = a, vm(t, e);
    }
  }
  function hm(t, e, l) {
    e = Ce(l, e), e = vf(t.stateNode, e, 2), t = Bl(t, e, 2), t !== null && (En(t, 2), nl(t));
  }
  function St(t, e, l) {
    if (t.tag === 3)
      hm(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          hm(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Vl === null || !Vl.has(a))) {
            t = Ce(l, t), l = sd(2), a = Bl(e, l, 2), a !== null && (dd(
              l,
              a,
              e,
              t
            ), En(a, 2), nl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function If(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Sh();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Xf = !0, n.add(l), t = zh.bind(null, t, e, l), e.then(t, t));
  }
  function zh(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Nt === t && (it & l) === l && ((Rt === 4 || Rt === 3 && (it & 62914560) === it && 300 > ye() - Ni) && (vt & 2) === 0 ? cn(t, 0) : _i |= l, en === it && (en = 0)), nl(t);
  }
  function ym(t, e) {
    e === 0 && (e = er()), t = ca(t, e), t !== null && (En(t, e), nl(t));
  }
  function Oh(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), ym(t, l);
  }
  function Dh(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(e), ym(t, l);
  }
  function Ch(t, e) {
    return tc(t, e);
  }
  var on = null, rn = null, Pf = !1, Ri = !1, to = !1, Kl = 0;
  function nl(t) {
    t !== rn && t.next === null && (rn === null ? on = rn = t : rn = rn.next = t), Ri = !0, Pf || (Pf = !0, Rh());
  }
  function eu(t, e) {
    if (!to && Ri) {
      to = !0;
      do
        for (var l = !1, a = on; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, f = a.pingedLanes;
              u = (1 << 31 - be(42 | t) + 1) - 1, u &= n & ~(i & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, pm(a, u));
          } else
            u = it, u = _u(
              a,
              a === Nt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || pn(a, u) || (l = !0, pm(a, u));
          a = a.next;
        }
      while (l);
      to = !1;
    }
  }
  function Mh() {
    gm();
  }
  function gm() {
    Ri = Pf = !1;
    var t = 0;
    Kl !== 0 && Qh() && (t = Kl);
    for (var e = ye(), l = null, a = on; a !== null; ) {
      var n = a.next, u = bm(a, e);
      u === 0 ? (a.next = null, l === null ? on = n : l.next = n, n === null && (rn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Ri = !0)), a = n;
    }
    Dt !== 0 && Dt !== 5 || eu(t), Kl !== 0 && (Kl = 0);
  }
  function bm(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - be(u), f = 1 << i, d = n[i];
      d === -1 ? ((f & l) === 0 || (f & a) !== 0) && (n[i] = $v(f, e)) : d <= e && (t.expiredLanes |= f), u &= ~f;
    }
    if (e = Nt, l = it, l = _u(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (bt === 2 || bt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && ec(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || pn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && ec(a), nc(l)) {
        case 2:
        case 8:
          l = Io;
          break;
        case 32:
          l = Su;
          break;
        case 268435456:
          l = Po;
          break;
        default:
          l = Su;
      }
      return a = Sm.bind(null, t), l = tc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && ec(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Sm(t, e) {
    if (Dt !== 0 && Dt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Mi() && t.callbackNode !== l)
      return null;
    var a = it;
    return a = _u(
      t,
      t === Nt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (nm(t, a, e), bm(t, ye()), t.callbackNode != null && t.callbackNode === l ? Sm.bind(null, t) : null);
  }
  function pm(t, e) {
    if (Mi()) return null;
    nm(t, e, !0);
  }
  function Rh() {
    Zh(function() {
      (vt & 6) !== 0 ? tc(
        Wo,
        Mh
      ) : gm();
    });
  }
  function eo() {
    if (Kl === 0) {
      var t = ma;
      t === 0 && (t = pu, pu <<= 1, (pu & 261888) === 0 && (pu = 256)), Kl = t;
    }
    return Kl;
  }
  function Em(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ou(t);
  }
  function Uh(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = Em(
        (n[oe] || null).action
      ), i = a.submitter;
      i && (e = (e = i[oe] || null) ? Em(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var f = new Ru(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Kl !== 0) {
                  var d = new FormData(n, i);
                  of(
                    l,
                    {
                      pending: !0,
                      data: d,
                      method: n.method,
                      action: u
                    },
                    null,
                    d
                  );
                }
              } else
                typeof u == "function" && (f.preventDefault(), d = new FormData(n, i), of(
                  l,
                  {
                    pending: !0,
                    data: d,
                    method: n.method,
                    action: u
                  },
                  u,
                  d
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var lo = 0; lo < xc.length; lo++) {
    var ao = xc[lo], Hh = ao.toLowerCase(), jh = ao[0].toUpperCase() + ao.slice(1);
    Ye(
      Hh,
      "on" + jh
    );
  }
  Ye(Jr, "onAnimationEnd"), Ye(kr, "onAnimationIteration"), Ye($r, "onAnimationStart"), Ye("dblclick", "onDoubleClick"), Ye("focusin", "onFocus"), Ye("focusout", "onBlur"), Ye(V0, "onTransitionRun"), Ye(Z0, "onTransitionStart"), Ye(K0, "onTransitionCancel"), Ye(Fr, "onTransitionEnd"), Ma("onMouseEnter", ["mouseout", "mouseover"]), Ma("onMouseLeave", ["mouseout", "mouseover"]), Ma("onPointerEnter", ["pointerout", "pointerover"]), Ma("onPointerLeave", ["pointerout", "pointerover"]), na(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), na(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), na("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), na(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), na(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), na(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var lu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Bh = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(lu)
  );
  function Tm(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var i = a.length - 1; 0 <= i; i--) {
            var f = a[i], d = f.instance, p = f.currentTarget;
            if (f = f.listener, d !== u && n.isPropagationStopped())
              break t;
            u = f, n.currentTarget = p;
            try {
              u(n);
            } catch (_) {
              ju(_);
            }
            n.currentTarget = null, u = d;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (f = a[i], d = f.instance, p = f.currentTarget, f = f.listener, d !== u && n.isPropagationStopped())
              break t;
            u = f, n.currentTarget = p;
            try {
              u(n);
            } catch (_) {
              ju(_);
            }
            n.currentTarget = null, u = d;
          }
      }
    }
  }
  function ut(t, e) {
    var l = e[cr];
    l === void 0 && (l = e[cr] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (_m(e, t, 2, !1), l.add(a));
  }
  function no(t, e, l) {
    var a = 0;
    e && (a |= 4), _m(
      l,
      t,
      a,
      e
    );
  }
  var Ui = "_reactListening" + Math.random().toString(36).slice(2);
  function uo(t) {
    if (!t[Ui]) {
      t[Ui] = !0, rr.forEach(function(l) {
        l !== "selectionchange" && (Bh.has(l) || no(l, !1, t), no(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ui] || (e[Ui] = !0, no("selectionchange", !1, e));
    }
  }
  function _m(t, e, l, a) {
    switch (dv(e)) {
      case 2:
        var n = Oy;
        break;
      case 8:
        n = Dy;
        break;
      default:
        n = xo;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !dc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function io(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var f = a.stateNode.containerInfo;
          if (f === n) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var d = i.tag;
              if ((d === 3 || d === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; f !== null; ) {
            if (i = aa(f), i === null) return;
            if (d = i.tag, d === 5 || d === 6 || d === 26 || d === 27) {
              a = u = i;
              continue t;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    _r(function() {
      var p = u, _ = rc(l), z = [];
      t: {
        var g = Wr.get(t);
        if (g !== void 0) {
          var T = Ru, U = t;
          switch (t) {
            case "keypress":
              if (Cu(l) === 0) break t;
            case "keydown":
            case "keyup":
              T = p0;
              break;
            case "focusin":
              U = "focus", T = yc;
              break;
            case "focusout":
              U = "blur", T = yc;
              break;
            case "beforeblur":
            case "afterblur":
              T = yc;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              T = xr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              T = f0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              T = A0;
              break;
            case Jr:
            case kr:
            case $r:
              T = s0;
              break;
            case Fr:
              T = z0;
              break;
            case "scroll":
            case "scrollend":
              T = i0;
              break;
            case "wheel":
              T = D0;
              break;
            case "copy":
            case "cut":
            case "paste":
              T = m0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              T = Or;
              break;
            case "submit":
              T = _0;
              break;
            case "toggle":
            case "beforetoggle":
              T = M0;
          }
          var G = (e & 4) !== 0, et = !G && (t === "scroll" || t === "scrollend"), S = G ? g !== null ? g + "Capture" : null : g;
          G = [];
          for (var h = p, E; h !== null; ) {
            var x = h;
            if (E = x.stateNode, x = x.tag, x !== 5 && x !== 26 && x !== 27 || E === null || S === null || (x = Nn(h, S), x != null && G.push(
              au(h, x, E)
            )), et) break;
            h = h.return;
          }
          0 < G.length && (g = new T(
            g,
            U,
            null,
            l,
            _
          ), z.push({ event: g, listeners: G }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (T = t === "mouseover" || t === "pointerover", g = t === "mouseout" || t === "pointerout", T && l !== oc && (U = l.relatedTarget || l.fromElement) && (aa(U) || U[Oa]))
            break t;
          (g || T) && (U = _.window === _ ? _ : (T = _.ownerDocument) ? T.defaultView || T.parentWindow : window, g ? (T = l.relatedTarget || l.toElement, g = p, T = T ? aa(T) : null, T !== null && (et = m(T), G = T.tag, T !== et || G !== 5 && G !== 27 && G !== 6) && (T = null)) : (g = null, T = p), g !== T && (G = xr, x = "onMouseLeave", S = "onMouseEnter", h = "mouse", (t === "pointerout" || t === "pointerover") && (G = Or, x = "onPointerLeave", S = "onPointerEnter", h = "pointer"), et = g == null ? U : _n(g), E = T == null ? U : _n(T), U = new G(
            x,
            h + "leave",
            g,
            l,
            _
          ), U.target = et, U.relatedTarget = E, x = null, aa(_) === p && (G = new G(
            S,
            h + "enter",
            T,
            l,
            _
          ), G.target = E, G.relatedTarget = et, x = G), et = x, G = g && T ? gt(
            g,
            T,
            qh
          ) : null, g !== null && Nm(
            z,
            U,
            g,
            G,
            !1
          ), T !== null && et !== null && Nm(
            z,
            et,
            T,
            G,
            !0
          )));
        }
        t: {
          if (g = p ? _n(p) : window, T = g.nodeName && g.nodeName.toLowerCase(), T === "select" || T === "input" && g.type === "file")
            var q = Br;
          else if (Hr(g))
            if (qr)
              q = L0;
            else {
              q = Y0;
              var ct = w0;
            }
          else
            T = g.nodeName, !T || T.toLowerCase() !== "input" || g.type !== "checkbox" && g.type !== "radio" ? p && fc(p.elementType) && (q = Br) : q = G0;
          if (q && (q = q(t, p))) {
            jr(
              z,
              q,
              l,
              _
            );
            break t;
          }
          ct && ct(t, g, p);
        }
        switch (ct = p ? _n(p) : window, t) {
          case "focusin":
            (Hr(ct) || ct.contentEditable === "true") && (qa = ct, _c = p, Rn = null);
            break;
          case "focusout":
            Rn = _c = qa = null;
            break;
          case "mousedown":
            Nc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Nc = !1, Zr(z, l, _);
            break;
          case "selectionchange":
            if (Q0) break;
          case "keydown":
          case "keyup":
            Zr(z, l, _);
        }
        var Q;
        if (bc)
          t: {
            switch (t) {
              case "compositionstart":
                var K = "onCompositionStart";
                break t;
              case "compositionend":
                K = "onCompositionEnd";
                break t;
              case "compositionupdate":
                K = "onCompositionUpdate";
                break t;
            }
            K = void 0;
          }
        else
          Ba ? Rr(t, l) && (K = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (K = "onCompositionStart");
        K && (Dr && l.locale !== "ko" && (Ba || K !== "onCompositionStart" ? K === "onCompositionEnd" && Ba && (Q = Nr()) : (zl = _, mc = "value" in zl ? zl.value : zl.textContent, Ba = !0)), ct = Hi(p, K), 0 < ct.length && (K = new zr(
          K,
          t,
          null,
          l,
          _
        ), z.push({ event: K, listeners: ct }), Q ? K.data = Q : (Q = Ur(l), Q !== null && (K.data = Q)))), (Q = U0 ? H0(t, l) : j0(t, l)) && (K = Hi(p, "onBeforeInput"), 0 < K.length && (ct = new zr(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          _
        ), z.push({
          event: ct,
          listeners: K
        }), ct.data = Q)), Uh(
          z,
          t,
          p,
          l,
          _
        );
      }
      Tm(z, e);
    });
  }
  function au(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Hi(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Nn(t, l), n != null && a.unshift(
        au(t, n, u)
      ), n = Nn(t, e), n != null && a.push(
        au(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function qh(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Nm(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var f = l, d = f.alternate, p = f.stateNode;
      if (f = f.tag, d !== null && d === a) break;
      f !== 5 && f !== 26 && f !== 27 || p === null || (d = p, n ? (p = Nn(l, u), p != null && i.unshift(
        au(l, p, d)
      )) : n || (p = Nn(l, u), p != null && i.push(
        au(l, p, d)
      ))), l = l.return;
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var wh = /\r\n?/g, Yh = /\u0000|\uFFFD/g;
  function Am(t) {
    return (typeof t == "string" ? t : "" + t).replace(wh, `
`).replace(Yh, "");
  }
  function xm(t, e) {
    return e = Am(e), Am(t) === e;
  }
  function pt(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Ua(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Ua(t, "" + a);
        else return;
        break;
      case "className":
        zu(t, "class", a);
        break;
      case "tabIndex":
        zu(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        zu(t, l, a);
        break;
      case "style":
        Er(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          zu(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Ou(a), t.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (e !== "input" && pt(t, e, "name", n.name, n, null), pt(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), pt(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), pt(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (pt(t, e, "encType", n.encType, n, null), pt(t, e, "method", n.method, n, null), pt(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Ou(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = ke);
        return;
      case "onScroll":
        a != null && ut("scroll", t);
        return;
      case "onScrollEnd":
        a != null && ut("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            (u != null ? u.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = Ou(a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(l) : t.setAttribute(l, a);
        break;
      case "popover":
        ut("beforetoggle", t), ut("toggle", t), xu(t, "popover", a);
        break;
      case "xlinkActuate":
        fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        fl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        fl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        fl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        xu(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = n0.get(l) || l, xu(t, l, a);
        else return;
    }
    st = !0;
  }
  function co(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        Er(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            (u != null ? u.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ua(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ua(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ut("scroll", t);
        return;
      case "onScrollEnd":
        a != null && ut("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = ke);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!sr.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[oe] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            st = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : xu(t, l, a);
          }
        return;
    }
    st = !0;
  }
  function te(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        ut("error", t), ut("load", t);
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var i = l[u];
            if (i != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  pt(t, e, u, i, l, null);
              }
          }
        n && pt(t, e, "srcSet", l.srcSet, l, null), a && pt(t, e, "src", l.src, l, null);
        return;
      case "input":
        ut("invalid", t);
        var f = u = i = n = null, d = null, p = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var _ = l[a];
            if (_ != null)
              switch (a) {
                case "name":
                  n = _;
                  break;
                case "type":
                  i = _;
                  break;
                case "checked":
                  d = _;
                  break;
                case "defaultChecked":
                  p = _;
                  break;
                case "value":
                  u = _;
                  break;
                case "defaultValue":
                  f = _;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (_ != null)
                    throw Error(o(137, e));
                  break;
                default:
                  pt(t, e, a, _, l, null);
              }
          }
        gr(
          t,
          u,
          f,
          d,
          p,
          i,
          n,
          !1
        );
        return;
      case "select":
        ut("invalid", t), a = i = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (f = l[n], f != null))
            switch (n) {
              case "value":
                u = f;
                break;
              case "defaultValue":
                i = f;
                break;
              case "multiple":
                a = f;
              default:
                pt(t, e, n, f, l, null);
            }
        e = u, l = i, t.multiple = !!a, e != null ? Ra(t, !!a, e, !1) : l != null && Ra(t, !!a, l, !0);
        return;
      case "textarea":
        ut("invalid", t), u = n = a = null;
        for (i in l)
          if (l.hasOwnProperty(i) && (f = l[i], f != null))
            switch (i) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                n = f;
                break;
              case "children":
                u = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(o(91));
                break;
              default:
                pt(t, e, i, f, l, null);
            }
        Sr(t, a, n, u);
        return;
      case "option":
        for (d in l)
          if (l.hasOwnProperty(d) && (a = l[d], a != null))
            switch (d) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                pt(t, e, d, a, l, null);
            }
        return;
      case "dialog":
        ut("beforetoggle", t), ut("toggle", t), ut("cancel", t), ut("close", t);
        break;
      case "iframe":
      case "object":
        ut("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < lu.length; a++)
          ut(lu[a], t);
        break;
      case "image":
        ut("error", t), ut("load", t);
        break;
      case "details":
        ut("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ut("error", t), ut("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (p in l)
          if (l.hasOwnProperty(p) && (a = l[p], a != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                pt(t, e, p, a, l, null);
            }
        return;
      default:
        if (fc(e)) {
          for (_ in l)
            l.hasOwnProperty(_) && (a = l[_], a !== void 0 && co(
              t,
              e,
              _,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (f in l)
      l.hasOwnProperty(f) && (a = l[f], a != null && pt(t, e, f, a, l, null));
  }
  var Gh = {};
  function Lh(t, e, l, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, u = null, i = null, f = null, d = null, p = null, _ = null;
        for (T in l) {
          var z = l[T];
          if (l.hasOwnProperty(T) && z != null)
            switch (T) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                d = z;
              default:
                a.hasOwnProperty(T) || pt(t, e, T, null, a, z);
            }
        }
        for (var g in a) {
          var T = a[g];
          if (z = l[g], a.hasOwnProperty(g) && (T != null || z != null))
            switch (g) {
              case "type":
                T !== z && (st = !0), u = T;
                break;
              case "name":
                T !== z && (st = !0), n = T;
                break;
              case "checked":
                T !== z && (st = !0), p = T;
                break;
              case "defaultChecked":
                T !== z && (st = !0), _ = T;
                break;
              case "value":
                T !== z && (st = !0), i = T;
                break;
              case "defaultValue":
                T !== z && (st = !0), f = T;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null)
                  throw Error(o(137, e));
                break;
              default:
                T !== z && pt(
                  t,
                  e,
                  g,
                  T,
                  a,
                  z
                );
            }
        }
        ic(
          t,
          i,
          f,
          d,
          p,
          _,
          u,
          n
        );
        return;
      case "select":
        T = i = f = g = null;
        for (u in l)
          if (d = l[u], l.hasOwnProperty(u) && d != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                T = d;
              default:
                a.hasOwnProperty(u) || pt(
                  t,
                  e,
                  u,
                  null,
                  a,
                  d
                );
            }
        for (n in a)
          if (u = a[n], d = l[n], a.hasOwnProperty(n) && (u != null || d != null))
            switch (n) {
              case "value":
                u !== d && (st = !0), g = u;
                break;
              case "defaultValue":
                u !== d && (st = !0), f = u;
                break;
              case "multiple":
                u !== d && (st = !0), i = u;
              default:
                u !== d && pt(
                  t,
                  e,
                  n,
                  u,
                  a,
                  d
                );
            }
        e = f, l = i, a = T, g != null ? Ra(t, !!l, g, !1) : !!a != !!l && (e != null ? Ra(t, !!l, e, !0) : Ra(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        T = g = null;
        for (f in l)
          if (n = l[f], l.hasOwnProperty(f) && n != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                pt(t, e, f, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                n !== u && (st = !0), g = n;
                break;
              case "defaultValue":
                n !== u && (st = !0), T = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== u && pt(t, e, i, n, a, u);
            }
        br(t, g, T);
        return;
      case "option":
        for (var U in l)
          if (g = l[U], l.hasOwnProperty(U) && g != null && !a.hasOwnProperty(U))
            switch (U) {
              case "selected":
                t.selected = !1;
                break;
              default:
                pt(
                  t,
                  e,
                  U,
                  null,
                  a,
                  g
                );
            }
        for (d in a)
          if (g = a[d], T = l[d], a.hasOwnProperty(d) && g !== T && (g != null || T != null))
            switch (d) {
              case "selected":
                g !== T && (st = !0), t.selected = g && typeof g != "function" && typeof g != "symbol";
                break;
              default:
                pt(
                  t,
                  e,
                  d,
                  g,
                  a,
                  T
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var G in l)
          g = l[G], l.hasOwnProperty(G) && g != null && !a.hasOwnProperty(G) && pt(t, e, G, null, a, g);
        for (p in a)
          if (g = a[p], T = l[p], a.hasOwnProperty(p) && g !== T && (g != null || T != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(o(137, e));
                break;
              default:
                pt(
                  t,
                  e,
                  p,
                  g,
                  a,
                  T
                );
            }
        return;
      default:
        if (fc(e)) {
          for (var et in l)
            g = l[et], l.hasOwnProperty(et) && g !== void 0 && !a.hasOwnProperty(et) && co(
              t,
              e,
              et,
              void 0,
              a,
              g
            );
          for (_ in a)
            g = a[_], T = l[_], !a.hasOwnProperty(_) || g === T || g === void 0 && T === void 0 || co(
              t,
              e,
              _,
              g,
              a,
              T
            );
          return;
        }
    }
    for (var S in l)
      g = l[S], l.hasOwnProperty(S) && g != null && !a.hasOwnProperty(S) && pt(t, e, S, null, a, g);
    for (z in a)
      g = a[z], T = l[z], !a.hasOwnProperty(z) || g === T || g == null && T == null || pt(t, e, z, g, a, T);
  }
  function zm(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Xh() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, f = n.duration;
        if (u && f && zm(i)) {
          for (i = 0, f = n.responseEnd, a += 1; a < l.length; a++) {
            var d = l[a], p = d.startTime;
            if (p > f) break;
            var _ = d.transferSize, z = d.initiatorType;
            _ && zm(z) && (d = d.responseEnd, i += _ * (d < f ? 1 : (f - p) / (d - p)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var fo = null, oo = null;
  function nu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Om(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Dm(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Cm(t, e, l, a) {
    return l = nu(
      l
    ).createElement(t), l[$t] = a, l[oe] = e, te(l, t, e), Xt(l), l;
  }
  function ro(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var so = null;
  function Qh() {
    var t = window.event;
    return t && t.type === "popstate" ? t === so ? !1 : (so = t, !0) : (so = null, !1);
  }
  var mo = typeof setTimeout == "function" ? setTimeout : void 0, Vh = typeof clearTimeout == "function" ? clearTimeout : void 0, Mm = typeof Promise == "function" ? Promise : void 0, Rm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : mo, Zh = typeof queueMicrotask == "function" ? queueMicrotask : typeof Mm < "u" ? function(t) {
    return Mm.resolve(null).then(t).catch(Kh);
  } : mo;
  function Kh(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Jl(t) {
    return t === "head";
  }
  function Um(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), gn(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Eo(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Eo(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, f = u.nodeName;
            u[Tn] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && Eo(t.ownerDocument.body);
      l = n;
    } while (l);
    gn(e);
  }
  function Hm(t, e) {
    var l = t;
    t = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = a;
    } while (l);
  }
  function jm(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var n = a = 0; n < e.length; n++) {
          var u = e[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function Bm(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function Jh(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function vo(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return Jh(e, l, t);
  }
  function kh(t) {
    return t.documentElement.clientHeight;
  }
  function $h(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Fh(t, e, l, a, n, u, i, f, d) {
    var p = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var _ = p.startViewTransition({
        update: function() {
          var g = p.defaultView, T = g.navigation && g.navigation.transition, U = p.fonts.status;
          a();
          var G = [];
          if (U === "loaded" && (kh(p), p.fonts.status === "loading" && G.push(p.fonts.ready)), U = G.length, t !== null)
            for (var et = t.suspenseyImages, S = 0, h = 0; h < et.length; h++) {
              var E = et[h];
              if (!E.complete) {
                var x = E.getBoundingClientRect();
                if (0 < x.bottom && 0 < x.right && x.top < g.innerHeight && x.left < g.innerWidth) {
                  if (S += av(E), S > qi) {
                    G.length = U;
                    break;
                  }
                  E = new Promise(
                    $h.bind(E)
                  ), G.push(E);
                }
              }
            }
          if (0 < G.length)
            return g = Promise.race([
              Promise.all(G),
              new Promise(function(q) {
                return setTimeout(q, 500);
              })
            ]).then(n, n), (T ? Promise.allSettled([T.finished, g]) : g).then(u, u);
          if (n(), T)
            return T.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      p.__reactViewTransition = _;
      var z = [];
      return _.ready.then(
        function() {
          for (var g = p.documentElement.getAnimations({
            subtree: !0
          }), T = 0; T < g.length; T++) {
            var U = g[T], G = U.effect, et = G.pseudoElement;
            if (et != null && et.startsWith("::view-transition")) {
              z.push(U), U = G.getKeyframes();
              for (var S = et = void 0, h = !0, E = 0; E < U.length; E++) {
                var x = U[E], q = x.width;
                if (et === void 0) et = q;
                else if (et !== q) {
                  h = !1;
                  break;
                }
                if (q = x.height, S === void 0) S = q;
                else if (S !== q) {
                  h = !1;
                  break;
                }
                delete x.width, delete x.height, x.transform === "none" && delete x.transform;
              }
              h && et !== void 0 && S !== void 0 && (G.setKeyframes(U), h = getComputedStyle(
                G.target,
                G.pseudoElement
              ), h.width !== et || h.height !== S) && (h = U[0], h.width = et, h.height = S, h = U[U.length - 1], h.width = et, h.height = S, G.setKeyframes(U));
            }
          }
          i();
        },
        function(g) {
          p.__reactViewTransition === _ && (p.__reactViewTransition = null);
          try {
            if (typeof g == "object" && g !== null)
              switch (g.name) {
                case "InvalidStateError":
                  (g.message === "View transition was skipped because document visibility state is hidden." || g.message === "Skipping view transition because document visibility state has become hidden." || g.message === "Skipping view transition because viewport size changed." || g.message === "Transition was aborted because of invalid state") && (g = null);
              }
            g !== null && d(g);
          } finally {
            a(), n(), i();
          }
        }
      ), _.finished.finally(function() {
        for (var g = 0; g < z.length; g++)
          z[g].cancel();
        p.__reactViewTransition === _ && (p.__reactViewTransition = null), f();
      }), _;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function Na(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Na.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : J({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Na.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, Na.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function qm(t) {
    return {
      name: t,
      group: new Na("group", t),
      imagePair: new Na("image-pair", t),
      old: new Na("old", t),
      new: new Na("new", t)
    };
  }
  function xe(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  xe.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Ym(u, t, e, l) === -1) {
        var i = this, f = e;
        l != null && typeof l != "boolean" && l.once === !0 && (f = function(d) {
          i.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, d) : e.handleEvent(d);
        }), a !== null && (n = i.removeEventListener.bind(
          i,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = sn(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: f,
          cleanup: n
        }), b(
          this._fragmentFiber.child,
          !1,
          Wh,
          t,
          f,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function Wh(t, e, l, a) {
    return L(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  xe.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = Ym(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var u = n.cleanup;
      n = sn(n.optionsOrUseCapture), b(
        this._fragmentFiber.child,
        !1,
        Ih,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function Ih(t, e, l, a) {
    return L(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function sn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function wm(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Ym(t, e, l, a) {
    if (t.length === 0) return -1;
    a = wm(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && wm(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  xe.prototype.dispatchEvent = function(t) {
    var e = R(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = L(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            sn(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            sn(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, xe.prototype.focus = function(t) {
    b(
      this._fragmentFiber.child,
      !0,
      Gm,
      t,
      void 0,
      void 0
    );
  };
  function Gm(t, e) {
    return t.tag === 6 ? !1 : (t = L(t), ry(t, e));
  }
  xe.prototype.focusLast = function(t) {
    var e = [];
    b(
      this._fragmentFiber.child,
      !0,
      ho,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !Gm(e[l], t); l--) ;
  };
  function ho(t, e) {
    return e.push(t), !1;
  }
  xe.prototype.blur = function() {
    var t = R(
      this._fragmentFiber
    );
    t !== null && (t = L(t), t = nu(t).activeElement, t !== null && b(
      this._fragmentFiber.child,
      !1,
      Ph,
      t,
      void 0,
      void 0
    ));
  };
  function Ph(t, e) {
    return t.tag === 6 ? !1 : (t = L(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  xe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), b(
      this._fragmentFiber.child,
      !1,
      ty,
      t,
      void 0,
      void 0
    );
  };
  function ty(t, e) {
    return t.tag === 6 || (t = L(t), e.observe(t)), !1;
  }
  xe.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), b(
        this._fragmentFiber.child,
        !1,
        ey,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Ve.length; l++) {
        var a = Ve[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Ve[e++] = a;
      }
      Ve.length = e;
    }
  };
  function ey(t, e) {
    return t.tag === 6 || (t = L(t), e.unobserve(t)), !1;
  }
  var Ve = [], yo = !1;
  function ly(t, e, l) {
    Ve.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), yo || (yo = !0, sy(function() {
      yo = !1;
      var a = Ve;
      Ve = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  xe.prototype.getClientRects = function() {
    var t = [];
    return b(
      this._fragmentFiber.child,
      !1,
      ay,
      t,
      void 0,
      void 0
    ), t;
  };
  function ay(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = L(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  xe.prototype.getRootNode = function(t) {
    var e = R(
      this._fragmentFiber
    );
    return e === null ? this : L(e).getRootNode(t);
  }, xe.prototype.compareDocumentPosition = function(t) {
    var e = R(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    b(
      this._fragmentFiber.child,
      !1,
      ho,
      l,
      void 0,
      void 0
    );
    var a = L(e);
    if (l.length === 0) {
      if (l = a, j(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(t);
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = P(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = L(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = L(l[0]), n = L(l[l.length - 1]);
    var u = j(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = e.compareDocumentPosition(t), f = n.compareDocumentPosition(t), d = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && u && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || d || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || ny(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function ny(t, e, l, a, n) {
    var u = aa(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              l = !0;
              break t;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      t: {
        for (u = e, e = R(e); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = gt(
      l,
      u,
      he
    ), e === null ? e = !1 : (b(
      e,
      !0,
      Yt,
      u,
      l
    ), u = lt, lt = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = gt(
      a,
      u,
      he
    ), e === null ? e = !1 : (b(
      e,
      !0,
      ae,
      u,
      a
    ), u = lt, Tt = lt = null, e = u !== null)), e) : !1;
  }
  function Lm(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  xe.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    b(
      this._fragmentFiber.child,
      !1,
      ho,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = P(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || R(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = L(a), Lm(t, l);
        return;
      }
      if (a = L(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = L(n), Lm(n, l)) : L(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function uy(t, e) {
    return t = L(t), Xm(t, e), !1;
  }
  function Xm(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Qm(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          sn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var i = 0, f = 0; f < Ve.length; f++) {
        var d = Ve[f];
        (d.fragmentInstance !== e || d.observer !== u || d.instance !== t) && (Ve[i++] = d);
      }
      Ve.length = i, u.observe(t);
    }), Xm(t, e));
  }
  function iy(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          sn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? ly(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function go(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          go(l), Au(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function cy(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Tn])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = je(t.nextSibling), t === null) break;
    }
    return null;
  }
  function fy(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = je(t.nextSibling), t === null)) return null;
    return t;
  }
  function Vm(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = je(t.nextSibling), t === null)) return null;
    return t;
  }
  function bo(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function So(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function oy(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var a = function() {
        e(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function je(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var po = null;
  function Zm(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return je(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Km(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function ry(t, e) {
    function l() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function sy(t) {
    Rm(function() {
      Rm(function(e) {
        return t(e);
      });
    });
  }
  function Jm(t, e, l) {
    switch (e = nu(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(o(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(o(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function km(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && pt(t, e, a, null, Gh, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === ke && (t.onclick = null), Au(t);
  }
  function Eo(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Au(t);
  }
  var Be = /* @__PURE__ */ new Map(), $m = /* @__PURE__ */ new Set();
  function uu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var El = F.d;
  F.d = {
    f: dy,
    r: my,
    D: vy,
    C: hy,
    L: yy,
    m: gy,
    X: Sy,
    S: by,
    M: py
  };
  function dy() {
    var t = El.f(), e = Oi();
    return t || e;
  }
  function my(t) {
    var e = Da(t);
    e !== null && e.tag === 5 && e.type === "form" ? Ws(e) : El.r(t);
  }
  var dn = typeof document > "u" ? null : document;
  function Fm(t, e, l) {
    var a = dn;
    if (a && typeof e == "string" && e) {
      var n = Oe(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), $m.has(n) || ($m.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), te(e, "link", t), Xt(e), a.head.appendChild(e)));
    }
  }
  function vy(t) {
    El.D(t), Fm("dns-prefetch", t, null);
  }
  function hy(t, e) {
    El.C(t, e), Fm("preconnect", t, e);
  }
  function yy(t, e, l) {
    El.L(t, e, l);
    var a = dn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Oe(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Oe(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Oe(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Oe(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = mn(t);
          break;
        case "script":
          u = vn(t);
      }
      if (!(Be.has(u) || (t = J(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Be.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(iu(u)) || e === "script" && a.querySelector(cu(u))))) {
        var i = a.createElement("link");
        te(i, "link", t), e === "style" && (i[Nu] = !0, i.onload = i.onerror = function() {
          or(i);
        }), Xt(i), a.head.appendChild(i);
      }
    }
  }
  function gy(t, e) {
    El.m(t, e);
    var l = dn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Oe(a) + '"][href="' + Oe(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = vn(t);
      }
      if (!Be.has(u) && (t = J({ rel: "modulepreload", href: t }, e), Be.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(cu(u)))
              return;
        }
        a = l.createElement("link"), te(a, "link", t), Xt(a), l.head.appendChild(a);
      }
    }
  }
  function by(t, e, l) {
    El.S(t, e, l);
    var a = dn;
    if (a && t) {
      var n = Ca(a).hoistableStyles, u = mn(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = a.querySelector(
          iu(u)
        ))
          f.loading = 5;
        else {
          t = J(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Be.get(u)) && To(t, l);
          var d = i = a.createElement("link");
          Xt(d), te(d, "link", t), d._p = new Promise(function(p, _) {
            d.onload = p, d.onerror = _;
          }), d.addEventListener("load", function() {
            f.loading |= 1;
          }), d.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, ji(i, e, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: f
        }, n.set(u, i);
      }
    }
  }
  function Sy(t, e) {
    El.X(t, e);
    var l = dn;
    if (l && t) {
      var a = Ca(l).hoistableScripts, n = vn(t), u = a.get(n);
      u || (u = l.querySelector(cu(n)), u || (t = J({ src: t, async: !0 }, e), (e = Be.get(n)) && _o(t, e), u = l.createElement("script"), Xt(u), te(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function py(t, e) {
    El.M(t, e);
    var l = dn;
    if (l && t) {
      var a = Ca(l).hoistableScripts, n = vn(t), u = a.get(n);
      u || (u = l.querySelector(cu(n)), u || (t = J({ src: t, async: !0, type: "module" }, e), (e = Be.get(n)) && _o(t, e), u = l.createElement("script"), Xt(u), te(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Wm(t, e, l, a) {
    var n = (n = Nl.current) ? uu(n) : null;
    if (!n) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = mn(l.href), e = Ca(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = mn(l.href);
          var u = Ca(
            n
          ).hoistableStyles, i = u.get(t);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, i), (u = n.querySelector(
            iu(t)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = Be.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Be.set(t, u)), Ey(
            n,
            t,
            u,
            i.state
          ))), e && a === null)
            throw Error(o(528, ""));
          return i;
        }
        if (e && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = vn(l), e = Ca(
          n
        ).hoistableScripts, a = e.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, t));
    }
  }
  function mn(t) {
    return 'href="' + Oe(t) + '"';
  }
  function iu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Im(t) {
    return J({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Ey(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Nu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Nu] = !0, e.onload = e.onerror = or.bind(null, e), te(e, "link", l), Xt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function vn(t) {
    return '[src="' + Oe(t) + '"]';
  }
  function cu(t) {
    return "script[async]" + t;
  }
  function Pm(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Oe(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Xt(a), a;
          var n = J({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Xt(a), te(a, "style", n), ji(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = mn(l.href);
          var u = t.querySelector(
            iu(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Xt(u), u;
          a = Im(l), (n = Be.get(n)) && To(a, n), u = (t.ownerDocument || t).createElement("link"), Xt(u);
          var i = u;
          return i._p = new Promise(function(f, d) {
            i.onload = f, i.onerror = d;
          }), te(u, "link", a), e.state.loading |= 4, ji(u, l.precedence, t), e.instance = u;
        case "script":
          return u = vn(l.src), (n = t.querySelector(
            cu(u)
          )) ? (e.instance = n, Xt(n), n) : (a = l, (n = Be.get(u)) && (a = J({}, l), _o(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Xt(n), te(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, ji(a, l.precedence, t));
    return e.instance;
  }
  function ji(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var f = a[i];
      if (f.dataset.precedence === e) u = f;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function To(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function _o(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Bi = null;
  function tv(t, e, l) {
    if (Bi === null) {
      var a = /* @__PURE__ */ new Map(), n = Bi = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Bi, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[Tn] || u[$t] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(e) || "";
        i = t + i;
        var f = a.get(i);
        f ? f.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function No(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Ty(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        switch (e.rel) {
          case "stylesheet":
            return t = e.disabled, typeof e.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function ev(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function lv(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function av(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function nv(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += av(e), t.suspenseyImages.push(e)), t = Ay.bind(t), e.decode().then(t, t));
  }
  function _y(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = mn(a.href), u = e.querySelector(
          iu(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = fu.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Xt(u);
          return;
        }
        u = e.ownerDocument || e, a = Im(a), (n = Be.get(n)) && To(a, n), u = u.createElement("link"), Xt(u);
        var i = u;
        i._p = new Promise(function(f, d) {
          i.onload = f, i.onerror = d;
        }), te(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = fu.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var qi = 0;
  function Ny(t, e) {
    return t.stylesheets && t.count === 0 && Yi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Yi(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && qi === 0 && (qi = 62500 * Xh());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Yi(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > qi ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function uv(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Yi(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function fu() {
    this.count--, uv(this);
  }
  function Ay() {
    this.imgCount--, uv(this);
  }
  var wi = null;
  function Yi(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, wi = /* @__PURE__ */ new Map(), e.forEach(xy, t), wi = null, fu.call(t));
  }
  function xy(t, e) {
    if (!(e.state.loading & 4)) {
      var l = wi.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), wi.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = e.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = fu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var hn = {
    $$typeof: Ct,
    Provider: null,
    Consumer: null,
    _currentValue: il,
    _currentValue2: il,
    _threadCount: 0
  };
  function zy(t, e, l, a, n, u, i, f, d) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = lc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = lc(0), this.hiddenUpdates = lc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = d, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function iv(t, e, l, a, n, u, i, f, d, p, _, z) {
    return t = new zy(
      t,
      e,
      l,
      i,
      d,
      p,
      _,
      z,
      f
    ), e = 1, u === !0 && (e |= 24), u = re(3, null, null, e), t.current = u, u.stateNode = t, e = qc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Lc(u), t;
  }
  function cv(t) {
    return t ? (t = Ga, t) : Ga;
  }
  function fv(t, e, l, a, n, u) {
    n = cv(n), a.context === null ? a.context = n : a.pendingContext = n, a = jl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Bl(t, a, e), l !== null && (ve(l, t, e), Yn(l, t, e));
  }
  function ov(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Ao(t, e) {
    ov(t, e), (t = t.alternate) && ov(t, e);
  }
  function rv(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ca(t, 67108864);
      e !== null && ve(e, t, 67108864), Ao(t, 67108864);
    }
  }
  function sv(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ae();
      e = ac(e);
      var l = ca(t, e);
      l !== null && ve(l, t, e), Ao(t, e);
    }
  }
  var yn = !0;
  function Oy(t, e, l, a) {
    var n = X.T;
    X.T = null;
    var u = F.p;
    try {
      F.p = 2, xo(t, e, l, a);
    } finally {
      F.p = u, X.T = n;
    }
  }
  function Dy(t, e, l, a) {
    var n = X.T;
    X.T = null;
    var u = F.p;
    try {
      F.p = 8, xo(t, e, l, a);
    } finally {
      F.p = u, X.T = n;
    }
  }
  function xo(t, e, l, a) {
    if (yn) {
      var n = zo(a);
      if (n === null)
        io(
          t,
          e,
          a,
          Gi,
          l
        ), mv(t, a);
      else if (My(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (mv(t, a), e & 4 && -1 < Cy.indexOf(t)) {
        for (; n !== null; ) {
          var u = Da(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = la(u.pendingLanes);
                  if (i !== 0) {
                    var f = u;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var d = 1 << 31 - be(i);
                      f.entanglements[1] |= d, i &= ~d;
                    }
                    nl(u), (vt & 6) === 0 && (Ai = ye() + 500, eu(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = ca(u, 2), f !== null && ve(f, u, 2), Oi(), Ao(u, 2);
            }
          if (u = zo(a), u === null && io(
            t,
            e,
            a,
            Gi,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        io(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function zo(t) {
    return t = rc(t), Oo(t);
  }
  var Gi = null;
  function Oo(t) {
    if (Gi = null, t = aa(t), t !== null) {
      var e = m(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = N(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = D(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Gi = t, null;
  }
  function dv(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Xv()) {
          case Wo:
            return 2;
          case Io:
            return 8;
          case Su:
          case Qv:
            return 32;
          case Po:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Do = !1, kl = null, $l = null, Fl = null, ou = /* @__PURE__ */ new Map(), ru = /* @__PURE__ */ new Map(), Wl = [], Cy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function mv(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        kl = null;
        break;
      case "dragenter":
      case "dragleave":
        $l = null;
        break;
      case "mouseover":
      case "mouseout":
        Fl = null;
        break;
      case "pointerover":
      case "pointerout":
        ou.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ru.delete(e.pointerId);
    }
  }
  function su(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = Da(e), e !== null && rv(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function My(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return kl = su(
          kl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return $l = su(
          $l,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Fl = su(
          Fl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return ou.set(
          u,
          su(
            ou.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, ru.set(
          u,
          su(
            ru.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function vv(t) {
    var e = aa(t.target);
    if (e !== null) {
      var l = m(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = N(l), e !== null) {
            t.blockedOn = e, ir(t.priority, function() {
              sv(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = D(l), e !== null) {
            t.blockedOn = e, ir(t.priority, function() {
              sv(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Li(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = zo(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        oc = a, l.target.dispatchEvent(a), oc = null;
      } else
        return e = Da(l), e !== null && rv(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function hv(t, e, l) {
    Li(t) && l.delete(e);
  }
  function Ry() {
    Do = !1, kl !== null && Li(kl) && (kl = null), $l !== null && Li($l) && ($l = null), Fl !== null && Li(Fl) && (Fl = null), ou.forEach(hv), ru.forEach(hv);
  }
  function Xi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Do || (Do = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      Ry
    )));
  }
  var Qi = null;
  function yv(t) {
    Qi !== t && (Qi = t, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        Qi === t && (Qi = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Oo(a || l) === null)
              continue;
            break;
          }
          var u = Da(l);
          u !== null && (t.splice(e, 3), e -= 3, of(
            u,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function gn(t) {
    function e(d) {
      return Xi(d, t);
    }
    kl !== null && Xi(kl, t), $l !== null && Xi($l, t), Fl !== null && Xi(Fl, t), ou.forEach(e), ru.forEach(e);
    for (var l = 0; l < Wl.length; l++) {
      var a = Wl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Wl.length && (l = Wl[0], l.blockedOn === null); )
      vv(l), l.blockedOn === null && Wl.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[oe] || null;
        if (typeof u == "function")
          i || yv(l);
        else if (i) {
          var f = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[oe] || null)
              f = i.formAction;
            else if (Oo(n) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? l[a + 1] = f : (l.splice(a, 3), a -= 3), yv(l);
        }
      }
  }
  function gv() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(i) {
            return n = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null);
      };
    }
  }
  function Co(t) {
    this._internalRoot = t;
  }
  Vi.prototype.render = Co.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var l = e.current, a = Ae();
    fv(l, a, t, e, null, null);
  }, Vi.prototype.unmount = Co.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      fv(t.current, 2, null, t, null, null), Oi(), e[Oa] = null;
    }
  };
  function Vi(t) {
    this._internalRoot = t;
  }
  Vi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = ur();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Wl.length && e !== 0 && e < Wl[l].priority; l++) ;
      Wl.splice(l, 0, t), l === 0 && vv(t);
    }
  };
  var bv = v.version;
  if (bv !== "19.3.1")
    throw Error(
      o(
        527,
        bv,
        "19.3.1"
      )
    );
  F.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = H(e), t = t !== null ? A(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Uy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: X,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Zi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Zi.isDisabled && Zi.supportsFiber)
      try {
        Sn = Zi.inject(
          Uy
        ), ge = Zi;
      } catch {
      }
  }
  return vu.createRoot = function(t, e) {
    if (!s(t)) throw Error(o(299));
    var l = !1, a = "", n = cd, u = fd, i = od;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = iv(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      u,
      i,
      gv
    ), t[Oa] = e.current, uo(t), new Co(e);
  }, vu.hydrateRoot = function(t, e, l) {
    if (!s(t)) throw Error(o(299));
    var a = !1, n = "", u = cd, i = fd, f = od, d = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (f = l.onRecoverableError), l.formState !== void 0 && (d = l.formState)), e = iv(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      d,
      u,
      i,
      f,
      gv
    ), e.context = cv(null), l = e.current, a = Ae(), a = ac(a), n = jl(a), n.callback = null, Bl(l, n, a), l = a, e.current.lanes = l, En(e, l), nl(e), t[Oa] = e.current, uo(t), new Vi(e);
  }, vu.version = "19.3.1", vu;
}
var Rv;
function Gg() {
  if (Rv) return Bo.exports;
  Rv = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (v) {
        console.error(v);
      }
  }
  return c(), Bo.exports = Yg(), Bo.exports;
}
var Lg = Gg();
const Xg = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-ok: #2ebd85;--mvu-warn: #f0b90b;--mvu-err: #f6465d;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:52px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px #00000059}.mvu-fab-dot{width:8px;height:8px;border-radius:50%;background:var(--mvu-ok);flex-shrink:0}.mvu-fab-dot-warn{background:var(--mvu-warn)}.mvu-fab-dot-err{background:var(--mvu-err)}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}.mvu-title-row{display:flex;align-items:center;gap:6px;min-width:0}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:11px;line-height:15px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-header-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}.mvu-btn{min-width:44px;min-height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-sm{min-width:36px;min-height:30px;padding:0 8px;font-size:12px;border-radius:8px}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-btn-danger{background:#f6465d29;border-color:var(--mvu-err);color:#ff99a8}.mvu-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;line-height:16px;font-weight:600;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);white-space:nowrap}.mvu-pill-neutral,.mvu-pill-info{border-color:var(--mvu-accent);color:#b7cdff}.mvu-pill-positive{border-color:var(--mvu-ok);color:#8ce9c3}.mvu-pill-warning{border-color:var(--mvu-warn);color:#fde18c}.mvu-pill-critical{border-color:var(--mvu-err);color:#ff99a8}.mvu-stage{padding:8px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);display:flex;flex-direction:column;gap:6px}.mvu-stage-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.mvu-stage-label{font-size:11px;font-weight:700;letter-spacing:.4px;color:var(--mvu-muted);text-transform:uppercase}.mvu-stage-chips{display:flex;flex-wrap:wrap;gap:5px}.mvu-chip{padding:3px 8px;border-radius:6px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);font-size:12px;line-height:16px;color:var(--mvu-text)}.mvu-cue-row{display:flex;flex-wrap:wrap;gap:5px}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-fold-bar{display:flex;justify-content:center}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:21px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-user{border-color:#5b8cff73;background:#1a2238}.mvu-card-failed{border-color:var(--mvu-err)}.mvu-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--mvu-muted);margin-bottom:6px}.mvu-md{display:flex;flex-direction:column;gap:6px}.mvu-md-p{margin:0}.mvu-md-h1,.mvu-md-h2,.mvu-md-h3{margin:2px 0;font-weight:700;color:var(--mvu-text)}.mvu-md-h1{font-size:16px}.mvu-md-h2{font-size:15px}.mvu-md-h3{font-size:14px}.mvu-md-quote{margin:0;padding:4px 10px;border-left:3px solid var(--mvu-accent);background:#5b8cff14;color:var(--mvu-muted)}.mvu-md-list{margin:0;padding-left:18px}.mvu-md-code{padding:1px 4px;border-radius:4px;background:var(--mvu-bg);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.mvu-md-pre{margin:0;padding:8px;border-radius:8px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:17px}.mvu-md-link{color:#8ab0ff;text-decoration:underline}.mvu-composer{display:flex;align-items:flex-end;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}.mvu-drawer-backdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:20;background:#0000008c;display:flex;justify-content:flex-end}.mvu-drawer{width:min(320px,88vw);height:100%;background:var(--mvu-surface);border-left:1px solid var(--mvu-border);display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--mvu-border)}.mvu-drawer-title{margin:0;font-size:15px;font-weight:700}.mvu-drawer-body{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:14px}.mvu-drawer-section{display:flex;flex-direction:column;gap:8px}.mvu-drawer-heading{margin:0;font-size:12px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-drawer-empty{margin:0;font-size:13px;color:var(--mvu-muted)}.mvu-drawer-item{padding:8px 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-drawer-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-drawer-item-title{font-size:13px;font-weight:700}.mvu-drawer-item-text{font-size:12px;line-height:18px;color:var(--mvu-text);word-break:break-word}.mvu-drawer-meta{font-size:11px;color:var(--mvu-muted)}.mvu-diag-pre{margin:0;padding:6px;border-radius:6px;background:var(--mvu-surface);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:15px;white-space:pre-wrap;word-break:break-all;max-height:110px;overflow-y:auto}.mvu-toggle-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mvu-text);cursor:pointer}", Qg = 24;
function Vg(c) {
  switch (c) {
    case "committed":
      return { label: "已同步", tone: "positive" };
    case "syncing_state":
      return { label: "同步中…", tone: "neutral" };
    case "streaming":
      return { label: "生成中…", tone: "neutral" };
    case "sync_failed":
      return { label: "同步失败", tone: "critical" };
    case "stale":
      return { label: "待重算", tone: "warning" };
    case "idle":
      return { label: "就绪", tone: "neutral" };
  }
}
function Zg(c) {
  var Lt;
  const [v, r] = qe.useState(c.initialExpanded ?? !1), [o, s] = qe.useState(!1), [m, N] = qe.useState(!1), [D, C] = qe.useState(!1), [H, A] = qe.useState(""), [b, R] = qe.useState(
    c.initialMessages ?? [
      {
        id: "m3-boot",
        role: "system",
        text: "MVU Core Studio Shadow DOM Shell ready."
      }
    ]
  ), j = qe.useMemo(() => Ng(), []), P = qe.useRef(null), w = c.messages ?? b, L = Math.max(4, c.visibleWindowSize ?? Qg), lt = m ? 0 : Math.max(0, w.length - L), Tt = lt > 0 ? w.slice(w.length - L) : w, Yt = c.syncStatus ?? "idle", ae = Vg(Yt), he = Yt === "sync_failed" || w.some((Y) => Y.role === "assistant" && Y.status === "sync_failed"), gt = (Lt = [...w].reverse().find((Y) => Y.role === "assistant" && Y.status === "sync_failed")) == null ? void 0 : Lt.turnUid;
  qe.useEffect(() => {
    c.registerController({
      setExpanded: (Y) => {
        var dt;
        r(Y), (dt = c.onExpandChange) == null || dt.call(c, Y);
      },
      clearMarkdownCache: () => {
        j.clear();
      }
    });
  }, [c.registerController, c.onExpandChange, j]), qe.useEffect(() => {
    if (!v) return;
    const Y = window.visualViewport;
    if (!Y) return;
    let dt = 0;
    const Jt = () => {
      dt = 0;
      const Ct = P.current;
      Ct && (Ct.style.height = `${Math.round(Y.height)}px`, Ct.style.top = `${Math.round(Y.offsetTop)}px`);
    }, ze = () => {
      dt === 0 && (dt = window.requestAnimationFrame(Jt));
    };
    return Jt(), Y.addEventListener("resize", ze), Y.addEventListener("scroll", ze), () => {
      Y.removeEventListener("resize", ze), Y.removeEventListener("scroll", ze), dt !== 0 && window.cancelAnimationFrame(dt);
    };
  }, [v]);
  const J = (Y) => {
    var dt;
    r(Y), Y || s(!1), (dt = c.onExpandChange) == null || dt.call(c, Y);
  }, I = () => {
    var dt;
    const Y = H.trim();
    Y && (c.messages || R((Jt) => [
      ...Jt,
      { id: `msg-${Date.now()}-${Jt.length}`, role: "user", text: Y }
    ]), A(""), (dt = c.onSend) == null || dt.call(c, Y));
  }, Kt = (Y) => {
    gg({
      key: Y.key,
      shiftKey: Y.shiftKey,
      isComposing: Y.nativeEvent.isComposing,
      keyCode: Y.keyCode,
      isCoarsePointer: bg(),
      externalKeyboardEnterSend: D
    }) && (Y.preventDefault(), I());
  };
  if (!v) {
    const Y = Yt === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : Yt === "stale" || Yt === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot";
    return /* @__PURE__ */ O.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-fab",
        "data-mvu-fab": "true",
        "aria-label": "Open MVU Core Studio",
        onClick: () => J(!0),
        children: [
          /* @__PURE__ */ O.jsx("span", { className: Y }),
          /* @__PURE__ */ O.jsx("span", { children: "MVU" })
        ]
      }
    );
  }
  return /* @__PURE__ */ O.jsxs("div", { ref: P, className: "mvu-overlay", "data-mvu-overlay": "true", children: [
    /* @__PURE__ */ O.jsxs("header", { className: "mvu-header", children: [
      /* @__PURE__ */ O.jsxs("div", { className: "mvu-title-group", children: [
        /* @__PURE__ */ O.jsxs("div", { className: "mvu-title-row", children: [
          /* @__PURE__ */ O.jsx("h1", { className: "mvu-title", children: "MVU Core Studio" }),
          /* @__PURE__ */ O.jsx(
            "span",
            {
              className: `mvu-pill mvu-pill-${ae.tone}`,
              "data-mvu-sync-badge": Yt,
              children: ae.label
            }
          )
        ] }),
        /* @__PURE__ */ O.jsx("p", { className: "mvu-subtitle", children: c.hostLabel })
      ] }),
      /* @__PURE__ */ O.jsxs("div", { className: "mvu-header-actions", children: [
        he && c.onRetryFailed ? /* @__PURE__ */ O.jsx(
          "button",
          {
            type: "button",
            className: "mvu-btn mvu-btn-sm mvu-btn-danger",
            "data-mvu-retry-badge": "true",
            onClick: () => {
              var Y;
              return (Y = c.onRetryFailed) == null ? void 0 : Y.call(c, gt);
            },
            children: "重试"
          }
        ) : null,
        /* @__PURE__ */ O.jsx(
          "button",
          {
            type: "button",
            className: "mvu-btn mvu-btn-sm",
            "data-mvu-drawer-open": "true",
            onClick: () => s(!0),
            children: "抽屉"
          }
        ),
        /* @__PURE__ */ O.jsx(
          "button",
          {
            type: "button",
            className: "mvu-btn mvu-btn-sm",
            "data-mvu-collapse": "true",
            onClick: () => J(!1),
            children: "返回酒馆"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ O.jsx(
      xg,
      {
        summary: c.stageSummary ?? "等待状态初始化…",
        ...c.stageCues ? { cues: c.stageCues } : {},
        ...c.budgetWarning !== void 0 ? { budgetWarning: c.budgetWarning } : {},
        ...c.walNotice !== void 0 ? { walNotice: c.walNotice } : {}
      }
    ),
    /* @__PURE__ */ O.jsxs("main", { className: "mvu-feed", "data-mvu-feed": "true", children: [
      lt > 0 ? /* @__PURE__ */ O.jsx("div", { className: "mvu-fold-bar", children: /* @__PURE__ */ O.jsxs(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-btn-sm",
          "data-mvu-expand-history": "true",
          onClick: () => N(!0),
          children: [
            "展开更早 ",
            lt,
            " 条剧情"
          ]
        }
      ) }) : m && w.length > L ? /* @__PURE__ */ O.jsx("div", { className: "mvu-fold-bar", children: /* @__PURE__ */ O.jsxs(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-btn-sm",
          "data-mvu-collapse-history": "true",
          onClick: () => N(!1),
          children: [
            "收起历史剧情（仅看最近 ",
            L,
            " 条）"
          ]
        }
      ) }) : null,
      Tt.map((Y) => {
        const dt = Y.role === "user" ? "mvu-card mvu-card-user" : Y.status === "sync_failed" ? "mvu-card mvu-card-failed" : "mvu-card";
        return /* @__PURE__ */ O.jsxs("article", { className: dt, "data-mvu-msg-role": Y.role, children: [
          /* @__PURE__ */ O.jsxs("div", { className: "mvu-card-meta", children: [
            /* @__PURE__ */ O.jsx("span", { children: Y.role }),
            Y.status && Y.role === "assistant" ? /* @__PURE__ */ O.jsx("span", { children: Y.status === "sync_failed" && c.onRetryFailed ? /* @__PURE__ */ O.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                onClick: () => {
                  var Jt;
                  return (Jt = c.onRetryFailed) == null ? void 0 : Jt.call(c, Y.turnUid);
                },
                children: "同步失败 · 重试"
              }
            ) : Y.status }) : null
          ] }),
          /* @__PURE__ */ O.jsx(Ag, { text: Y.text, cache: j })
        ] }, Y.id);
      })
    ] }),
    /* @__PURE__ */ O.jsxs("footer", { className: "mvu-composer", children: [
      c.onSwipe ? /* @__PURE__ */ O.jsx(
        "button",
        {
          type: "button",
          className: "mvu-btn",
          "data-mvu-swipe": "true",
          onClick: c.onSwipe,
          children: "重刷"
        }
      ) : null,
      /* @__PURE__ */ O.jsx(
        "textarea",
        {
          className: "mvu-textarea",
          "data-mvu-input": "true",
          rows: 2,
          value: H,
          placeholder: "输入行动指令…",
          onChange: (Y) => A(Y.target.value),
          onKeyDown: Kt
        }
      ),
      /* @__PURE__ */ O.jsx(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-btn-primary",
          "data-mvu-send": "true",
          onClick: I,
          children: "发送"
        }
      )
    ] }),
    /* @__PURE__ */ O.jsx(
      zg,
      {
        open: o,
        onClose: () => s(!1),
        ...c.pluginSummaries ? { pluginSummaries: c.pluginSummaries } : {},
        ...c.circuitStates ? { circuitStates: c.circuitStates } : {},
        ...c.onResetCircuit ? { onResetCircuit: c.onResetCircuit } : {},
        ...c.diagnostics ? { diagnostics: c.diagnostics } : {},
        ...c.onClearDiagnostics ? { onClearDiagnostics: c.onClearDiagnostics } : {},
        ...c.walNotice !== void 0 ? { walNotice: c.walNotice } : {},
        externalKeyboardEnterSend: D,
        onToggleExternalKeyboardEnterSend: C
      }
    )
  ] });
}
function Kg(c, v) {
  const r = document.createElement("div");
  r.id = "mvu-core-studio-shadow-host", r.setAttribute("data-mvu-shadow-host", "true"), c.appendChild(r);
  const o = r.attachShadow({ mode: "open" }), s = document.createElement("style");
  s.textContent = Xg, o.appendChild(s);
  const m = document.createElement("div");
  m.setAttribute("data-mvu-root", "true"), o.appendChild(m);
  const N = (R) => {
    R.stopPropagation();
  };
  r.addEventListener("keydown", N, !1), r.addEventListener("keyup", N, !1), r.addEventListener("keypress", N, !1);
  let D = {
    setExpanded: () => {
    },
    clearMarkdownCache: () => {
    }
  }, C = { ...v };
  const H = Lg.createRoot(m), A = () => {
    H.render(
      /* @__PURE__ */ O.jsx(
        Zg,
        {
          ...C,
          registerController: (R) => {
            D = R;
          }
        }
      )
    );
  };
  A();
  let b = !1;
  return {
    hostElement: r,
    shadowRoot: o,
    setExpanded(R) {
      b || D.setExpanded(R);
    },
    update(R) {
      b || (C = { ...C, ...R }, A());
    },
    dispose() {
      b || (b = !0, D.clearMarkdownCache(), r.removeEventListener("keydown", N, !1), r.removeEventListener("keyup", N, !1), r.removeEventListener("keypress", N, !1), H.unmount(), r.remove());
    }
  };
}
const Jg = "neutral-card-stage-v1";
function kg(c) {
  const v = c.tags && c.tags.length > 0 ? `[${c.tags.join("/")}]` : `[${c.type}]`, r = c.actors.length > 0 ? c.actors.join(",") : "scene", o = Object.entries(c.deltas).map(([s, m]) => `${s}=${String(m)}`).join(" ");
  return `${v} ${r}${o ? ` (${o})` : ""}`;
}
function wv(c = 12) {
  const v = Math.max(1, c);
  let r = null;
  const o = [];
  let s = 0;
  return {
    id: Jg,
    name: "Neutral Card Stage (V1)",
    socketVersion: Gy,
    capabilities: {
      supportsCues: !0,
      supportsThemes: !1,
      supportsAnimatedTransitions: !1
    },
    onFrame(m) {
      r = m;
    },
    onCues(m, N) {
      for (const D of m)
        s++, o.push({
          seq: s,
          worldId: N.worldId,
          cue: D,
          headline: kg(D)
        });
      o.length > v && o.splice(0, o.length - v);
    },
    reset() {
      r = null, o.length = 0;
    },
    dispose() {
      r = null, o.length = 0;
    },
    getLatestFrame: () => r,
    getCueLog: () => [...o]
  };
}
function $g(c = wv()) {
  const v = /* @__PURE__ */ new Map();
  v.set(c.id, c);
  let r = c.id;
  const o = () => v.get(r) ?? c;
  return {
    register(s) {
      v.set(s.id, s);
    },
    setActive(s) {
      return v.has(s) ? (r = s, !0) : !1;
    },
    getActive: o,
    listIds() {
      return [...v.keys()];
    },
    dispatchFrame(s) {
      var m, N;
      try {
        (N = (m = o()).onFrame) == null || N.call(m, s);
      } catch {
      }
    },
    dispatchCues(s, m) {
      var N, D;
      if (s.length !== 0)
        try {
          (D = (N = o()).onCues) == null || D.call(N, s, m);
        } catch {
        }
    },
    resetActive() {
      var s, m;
      try {
        (m = (s = o()).reset) == null || m.call(s);
      } catch {
      }
    },
    disposeAll() {
      var s;
      for (const m of v.values())
        try {
          (s = m.dispose) == null || s.call(m);
        } catch {
        }
      v.clear();
    }
  };
}
function Pg() {
  if (typeof globalThis.AbortController != "function")
    return jy();
  const c = new globalThis.AbortController(), v = /* @__PURE__ */ new Map();
  return {
    signal: {
      get aborted() {
        return c.signal.aborted;
      },
      get reason() {
        return c.signal.reason;
      },
      addEventListener(o, s) {
        const m = () => s();
        v.set(s, m), c.signal.addEventListener("abort", m, { once: !0 });
      },
      removeEventListener(o, s) {
        const m = v.get(s);
        m && (c.signal.removeEventListener("abort", m), v.delete(s));
      }
    },
    abort(o) {
      c.abort(o);
    }
  };
}
function Fg(c) {
  return c.eventTypes ?? c.event_types ?? {};
}
function Wg(c, v) {
  const r = Uv, o = [];
  let s = 0, m = !1;
  const N = Hg(), D = $g(wv());
  let C = Ro({});
  const H = yg(), A = H.formatSummary(H.initialState()), b = v ? Kg(v, {
    hostLabel: "SillyTavern · MVU Core Studio (V1)",
    initialExpanded: !1,
    stageSummary: A,
    pluginSummaries: { [H.id]: A },
    syncStatus: "idle",
    walNotice: `WAL 就绪 (${N.getBackend()})`
  }) : null, R = (gt) => {
    typeof c.setExtensionPrompt == "function" && c.setExtensionPrompt(r, gt, 1, 0);
  }, j = (...gt) => {
    const J = typeof gt[0] == "string" ? gt[0] : "normal", I = !!gt[2], Lt = ky({
      dryRun: I,
      rawType: J,
      quietReentrancyDepth: s
    });
    o.push({
      timestampMs: Date.now(),
      rawType: J,
      dryRun: I,
      quietReentrancyDepth: s,
      skippedByGuard: Lt,
      argTypes: gt.map((Y) => Y === null ? "null" : typeof Y)
    }), !Lt && (b == null || b.update({ syncStatus: "streaming" }));
  }, P = () => {
    R(""), C = Ro({}), D.resetActive(), b == null || b.update({
      syncStatus: "idle",
      stageSummary: A,
      stageCues: [],
      walNotice: `切聊已清空注入 (${N.getBackend()})`
    });
  }, w = Fg(c), L = w.GENERATION_STARTED ?? "generation_started", lt = w.CHAT_CHANGED ?? "chat_id_changed";
  return c.eventSource && (c.eventSource.on(L, j), c.eventSource.on(lt, P)), {
    promptKey: r,
    walStore: N,
    stageRendererRegistry: D,
    getWorldDomain: () => C,
    loadWorldDomain: (gt, J) => {
      const I = gt !== void 0 ? cg(gt) : null, Kt = J !== void 0 ? fg(J) : null;
      return C = Ro({
        ...I && I.ok ? { card: I.data } : {},
        ...Kt && Kt.ok ? { worldbook: Kt.data } : {}
      }), D.dispatchFrame({
        world: C,
        summary: A,
        cues: []
      }), C;
    },
    getRecordedGenerations: () => [...o],
    setPromptContext: R,
    runWithQuietReentrancyGuard: async (gt) => {
      s++;
      try {
        return await gt();
      } finally {
        s--;
      }
    },
    recoverChatWal: async (gt, J) => {
      const I = await N.recoverForChat(gt, J);
      return I.recoveries.length > 0 && (b == null || b.update({
        walNotice: `WAL 已补写恢复 ${I.recoveries.length} 条状态`
      })), I;
    },
    dispose: () => {
      m || (m = !0, R(""), c.eventSource && (typeof c.eventSource.removeListener == "function" ? (c.eventSource.removeListener(L, j), c.eventSource.removeListener(lt, P)) : typeof c.eventSource.off == "function" && (c.eventSource.off(L, j), c.eventSource.off(lt, P))), D.disposeAll(), N.dispose(), b == null || b.dispose());
    }
  };
}
let Ki = null;
function Ig() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const c = window.SillyTavern;
  if (!c || typeof c.getContext != "function")
    return null;
  Ki && Ki.dispose();
  const v = c.getContext();
  return Ki = Wg(v, document.body), Ki;
}
if (typeof window < "u" && typeof document < "u") {
  const c = () => {
    Ig();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", c) : c();
}
export {
  Ig as bootHostSt,
  Wg as createHostStRuntime,
  Pg as createNativeAbortControllerAdapter
};

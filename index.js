function Oy() {
  let c = !1, S;
  const r = /* @__PURE__ */ new Set();
  return {
    signal: {
      get aborted() {
        return c;
      },
      get reason() {
        return S;
      },
      addEventListener(d, T) {
        if (c) {
          T();
          return;
        }
        r.add(T);
      },
      removeEventListener(d, T) {
        r.delete(T);
      }
    },
    abort(d) {
      if (c) return;
      c = !0, S = d;
      const T = [...r];
      r.clear();
      for (const A of T)
        A();
    }
  };
}
function Dy(c) {
  let S = 0;
  for (let r = 0; r < c.length; r++) {
    const o = c.charCodeAt(r);
    if (o <= 127)
      S += 1;
    else if (o <= 2047)
      S += 2;
    else if (o >= 55296 && o <= 56319) {
      const d = r + 1 < c.length ? c.charCodeAt(r + 1) : 0;
      d >= 56320 && d <= 57343 ? (S += 4, r++) : S += 3;
    } else o >= 56320 && o <= 57343, S += 3;
  }
  return S;
}
const Cy = 8 * 1024, My = 16 * 1024, Dv = "mvu_core_studio", Ry = 600, Lo = 3, qo = 6;
function Uy(c, S = 2166136261) {
  let r = S >>> 0;
  for (let o = 0; o < c.length; o++)
    r ^= c.charCodeAt(o), r = Math.imul(r, 16777619);
  return r >>> 0;
}
function vv(c, S = 2166136261) {
  return Uy(c, S).toString(16).padStart(8, "0");
}
function Hy(c) {
  return c.replace(/\r\n?/g, `
`).trim();
}
function hv(c) {
  const S = Hy(c), r = vv(S, 2166136261), o = vv(`${S.length}${S}`, 2654435769);
  return `${r}${o}`;
}
function xa(c) {
  if (typeof c != "object" || c === null || Array.isArray(c))
    return !1;
  const S = Object.getPrototypeOf(c);
  return S === Object.prototype || S === null;
}
function Xo(c, S = 32) {
  const r = /* @__PURE__ */ new Set(), o = (d, T, A) => {
    if (A > S)
      return {
        ok: !1,
        reason: "MAX_DEPTH_EXCEEDED",
        path: T,
        detail: `Nesting depth exceeded limit (${S})`
      };
    if (d === null)
      return { ok: !0 };
    const C = typeof d;
    if (C === "string" || C === "boolean")
      return { ok: !0 };
    if (C === "number")
      return Number.isFinite(d) ? { ok: !0 } : {
        ok: !1,
        reason: "NON_FINITE_NUMBER",
        path: T,
        detail: `Non-finite number (${String(d)}) is not allowed`
      };
    if (C === "bigint")
      return {
        ok: !1,
        reason: "BIGINT",
        path: T,
        detail: "BigInt values are not JSON-serializable"
      };
    if (C === "symbol")
      return {
        ok: !1,
        reason: "SYMBOL",
        path: T,
        detail: "Symbol values are not JSON-serializable"
      };
    if (C === "function")
      return {
        ok: !1,
        reason: "FUNCTION",
        path: T,
        detail: "Function values are not JSON-serializable"
      };
    if (C === "undefined")
      return {
        ok: !1,
        reason: "UNDEFINED_VALUE",
        path: T,
        detail: "Undefined values are not permitted in persisted state"
      };
    if (typeof d == "object" && d !== null) {
      if (r.has(d))
        return {
          ok: !1,
          reason: "CIRCULAR_REFERENCE",
          path: T,
          detail: "Circular reference detected"
        };
      if (Array.isArray(d)) {
        r.add(d);
        for (let U = 0; U < d.length; U++) {
          const z = o(d[U], `${T}[${U}]`, A + 1);
          if (!z.ok)
            return r.delete(d), z;
        }
        return r.delete(d), { ok: !0 };
      }
      if (!xa(d))
        return {
          ok: !1,
          reason: "UNSUPPORTED_OBJECT",
          path: T,
          detail: "Only plain JSON objects and arrays are allowed"
        };
      r.add(d);
      const M = Object.keys(d);
      for (const U of M) {
        const z = o(d[U], `${T}.${U}`, A + 1);
        if (!z.ok)
          return r.delete(d), z;
      }
      return r.delete(d), { ok: !0 };
    }
    return {
      ok: !1,
      reason: "UNSUPPORTED_OBJECT",
      path: T,
      detail: "Unsupported value type"
    };
  };
  return o(c, "$", 0);
}
function Ie(c) {
  const S = /* @__PURE__ */ new Set(), r = (o) => {
    if (!(typeof o != "object" || o === null) && !S.has(o)) {
      if (S.add(o), Array.isArray(o)) {
        for (const d of o)
          r(d);
        Object.freeze(o);
        return;
      }
      if (xa(o)) {
        for (const d of Object.keys(o))
          r(o[d]);
        Object.freeze(o);
        return;
      }
      Object.freeze(o);
    }
  };
  return r(c), c;
}
function jy(c, S = 32) {
  const r = Xo(c, S);
  if (!r.ok)
    throw new TypeError(`Cannot clone non-serializable value at ${r.path}: ${r.detail}`);
  const o = (d) => {
    if (d === null || typeof d != "object")
      return d;
    if (Array.isArray(d))
      return d.map((T) => o(T));
    if (xa(d)) {
      const T = {};
      for (const A of Object.keys(d))
        T[A] = o(d[A]);
      return T;
    }
    return d;
  };
  return o(c);
}
const By = "mvu-full-snapshot-v1";
function qy(c) {
  return c === "idle" || c === "streaming" || c === "syncing_state" || c === "committed" || c === "sync_failed" || c === "stale";
}
function wy(c) {
  if (!xa(c))
    return null;
  const S = {};
  for (const r of Object.keys(c)) {
    if (r.length === 0)
      return null;
    const o = c[r];
    if (typeof o != "number" || !Number.isInteger(o) || o < 1)
      return null;
    S[r] = o;
  }
  return S;
}
function Yy(c) {
  if (!xa(c))
    return null;
  const S = c.turnUid, r = c.swipeUid, o = c.contentFingerprint, d = c.status, T = c.updatedAtMs, A = wy(c.schemaVersions);
  return typeof S != "string" || S.length === 0 || typeof r != "string" || r.length === 0 || typeof o != "string" || o.length === 0 || !qy(d) || typeof T != "number" || !Number.isFinite(T) || T < 0 || A === null ? null : {
    turnUid: S,
    swipeUid: r,
    contentFingerprint: o,
    status: d,
    updatedAtMs: T,
    schemaVersions: A
  };
}
function Do(c) {
  if (!xa(c))
    return null;
  const S = Yy(c.meta);
  if (S === null)
    return null;
  const r = c.namespaces;
  if (!xa(r) || !Xo(r).ok)
    return null;
  const d = {};
  for (const T of Object.keys(r))
    d[T] = jy(r[T]);
  return Ie({
    meta: S,
    namespaces: d
  });
}
function Cv(c) {
  const S = Cy, r = My;
  if (!Number.isFinite(S) || S <= 0 || !Number.isFinite(r) || r < S)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: By,
    encode(o) {
      const d = Xo(o);
      if (!d.ok)
        return {
          ok: !1,
          payload: "",
          byteLength: 0,
          warning: !1,
          exceededHardLimit: !1,
          reason: "NON_SERIALIZABLE",
          detail: `${d.path}: ${d.detail}`
        };
      const T = Do(o);
      if (T === null)
        return {
          ok: !1,
          payload: "",
          byteLength: 0,
          warning: !1,
          exceededHardLimit: !1,
          reason: "INVALID_ENVELOPE",
          detail: "Envelope failed structural validation"
        };
      const A = JSON.stringify(T), C = Dy(A);
      return C > r ? {
        ok: !1,
        payload: "",
        byteLength: C,
        warning: !0,
        exceededHardLimit: !0,
        reason: "EXCEEDED_HARD_LIMIT",
        detail: `Snapshot size ${C} bytes exceeds hard limit ${r} bytes`
      } : {
        ok: !0,
        payload: A,
        byteLength: C,
        warning: C > S,
        exceededHardLimit: !1
      };
    },
    decode(o) {
      if (typeof o == "string") {
        if (o.trim().length === 0)
          return null;
        try {
          const d = JSON.parse(o);
          return Do(d);
        } catch {
          return null;
        }
      }
      return Do(o);
    }
  };
}
function Gy(c) {
  return c.dryRun || c.rawType === "quiet" || c.quietReentrancyDepth > 0;
}
function wo(c, S, r = Lo) {
  const o = Math.max(1, Math.floor(r)), d = c.filter((C) => C.chatId !== S.chatId), A = c.filter((C) => C.chatId === S.chatId).concat(S).sort((C, M) => C.savedAtMs - M.savedAtMs).slice(-o);
  return [...d, ...A];
}
function Ly(c, S, r = qo, o = Lo) {
  const d = wo(c, S, o), T = Math.max(1, Math.floor(r));
  return [...d].sort((C, M) => C.savedAtMs - M.savedAtMs).slice(-T);
}
function Xy(c, S) {
  return c === null ? !0 : c.meta.updatedAtMs < S.meta.updatedAtMs;
}
function Qy(c, S, r, o) {
  if (c.chatId !== S)
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry: c
    };
  const T = (o ?? Cv()).decode(c.envelope);
  if (T === null || T.meta.status !== "committed")
    return {
      action: "discard",
      reason: "INVALID_ENVELOPE",
      entry: c
    };
  let A = -1, C = -1, M = "active", U = null;
  for (const z of r) {
    if (z.role !== "assistant")
      continue;
    const b = z.swipes && z.activeSwipeIndex >= 0 && z.activeSwipeIndex < z.swipes.length ? z.swipes[z.activeSwipeIndex] : void 0, H = (b == null ? void 0 : b.sendDate) ?? z.sendDate, Y = (b == null ? void 0 : b.content) ?? z.content, lt = hv(Y);
    if (H === c.sendDate && lt === c.normalizedContentFingerprint) {
      A = z.messageIndex, C = z.activeSwipeIndex, M = "active", U = b ? b.existingEnvelope : z.existingEnvelope;
      break;
    }
    if (z.swipes && z.swipes.length > 0) {
      for (let q = 0; q < z.swipes.length; q++) {
        if (q === z.activeSwipeIndex)
          continue;
        const K = z.swipes[q];
        if (!K)
          continue;
        const yt = K.sendDate ?? z.sendDate, Tt = hv(K.content);
        if (yt === c.sendDate && Tt === c.normalizedContentFingerprint) {
          A = z.messageIndex, C = q, M = "swipe_scan", U = K.existingEnvelope;
          break;
        }
      }
      if (A >= 0)
        break;
    }
  }
  return A < 0 ? {
    action: "discard",
    reason: "NO_MATCHING_ASSISTANT_FLOOR",
    entry: c
  } : Xy(U, T) ? {
    action: "recover",
    messageIndex: A,
    matchedSwipeIndex: C,
    matchedVia: M,
    entry: c
  } : {
    action: "discard",
    reason: "EXISTING_STATE_NEWER_OR_EQUAL",
    entry: c
  };
}
function Vy(c, S, r, o) {
  const d = Cv(), T = [], A = /* @__PURE__ */ new Map();
  for (const C of c) {
    const M = Qy(C, S, r, d);
    if (M.action === "discard") {
      T.push(M);
      continue;
    }
    const U = `${M.messageIndex}:${M.matchedSwipeIndex}`, z = A.get(U);
    z ? M.entry.envelope.meta.updatedAtMs > z.entry.envelope.meta.updatedAtMs ? (T.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: z.entry
    }), A.set(U, M)) : T.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: M.entry
    }) : A.set(U, M);
  }
  return {
    recoveries: [...A.values()],
    discards: T
  };
}
const Zy = Ie({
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
    lockedSwipeDebounceMs: Ry
  }
}), Ky = Ie({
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
}), Jy = Ie({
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
}), ky = Ie({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), $y = Ie({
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
  promptStoreKey: Dv,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), Fy = Ie({
  probeId: "f",
  releaseBranch: "st-release",
  v001Files: ["index.js", "legacy-v1.txt", "manifest.json"],
  duplicatePublishSkipped: !0,
  v002Files: ["index.js", "manifest.json"],
  removedLegacyFiles: ["legacy-v1.txt"],
  ffOnlyPullExitCode: 0,
  forcePushUsed: !1
});
Ie({
  environment: {
    stVersion: "1.19.1",
    stCommit: "82b64a4",
    viewport: "390x844",
    consoleErrors: 0,
    pageErrors: 0
  },
  probeA: Zy,
  probeB: Ky,
  probeC: Jy,
  probeD: ky,
  probeE: $y,
  probeF: Fy
});
const Zi = 40, Yo = 20, Wy = 2;
function Fe(c) {
  return typeof c == "object" && c !== null && !Array.isArray(c);
}
function Ht(c, S, r) {
  return typeof c == "number" && Number.isFinite(c) && c >= S && c <= r;
}
function Ee(c, S, r) {
  return typeof c == "string" && c.length >= S && c.length <= r;
}
function Go(c) {
  return c <= -25 ? "hostile" : c >= 70 ? "bonded" : c >= 25 ? "friendly" : "neutral";
}
function yv(c, S, r, o, d) {
  const T = o > d, A = c <= Math.floor(S * 0.2), C = r <= 0, M = [];
  return T && M.push("ENCUMBERED"), A && M.push("CRITICAL_HP"), C && M.push("EXHAUSTED"), { encumbered: T, criticalHp: A, exhausted: C, derivedTags: M };
}
function Iy(c) {
  if (!Array.isArray(c)) return [];
  const S = [];
  for (const r of c) {
    if (S.length >= Zi) break;
    if (!Fe(r) || !Ee(r.id, 1, 64) || !Ee(r.name, 1, 64) || !Ht(r.qty, 1, 9999))
      continue;
    const o = r.weight !== void 0 && Ht(r.weight, 0, 500) ? r.weight : void 0;
    S.push({
      id: r.id,
      name: r.name,
      qty: Math.floor(r.qty),
      ...o !== void 0 ? { weight: o } : {}
    });
  }
  return S;
}
function Py(c) {
  if (!Array.isArray(c)) return [];
  const S = [];
  for (const r of c) {
    if (S.length >= Yo) break;
    if (!Fe(r) || !Ee(r.actorId, 1, 64) || !Ee(r.name, 1, 64) || !Ht(r.affinity, -100, 100))
      continue;
    const o = Math.round(r.affinity);
    S.push({
      actorId: r.actorId,
      name: r.name,
      affinity: o,
      tier: Go(o)
    });
  }
  return S;
}
function tg(c) {
  if (!Array.isArray(c))
    return { ok: !1, reason: "inventoryAdd must be an array" };
  if (c.length > 10)
    return { ok: !1, reason: "inventoryAdd exceeds max 10 items per turn" };
  const S = [];
  for (const r of c) {
    if (!Fe(r))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!Ee(r.id, 1, 64) || !Ee(r.name, 1, 64))
      return { ok: !1, reason: "inventoryAdd id/name must be 1..64 chars" };
    if (!Ht(r.qty, 1, 999))
      return { ok: !1, reason: "inventoryAdd qty out of bounds (1..999)" };
    if (r.weight !== void 0 && !Ht(r.weight, 0, 500))
      return { ok: !1, reason: "inventoryAdd weight out of bounds (0..500)" };
    S.push({
      id: r.id,
      name: r.name,
      qty: Math.floor(r.qty),
      ...r.weight !== void 0 ? { weight: r.weight } : {}
    });
  }
  return { ok: !0, value: S };
}
function lg(c) {
  if (!Array.isArray(c))
    return { ok: !1, reason: "inventoryRemove must be an array" };
  if (c.length > 10)
    return { ok: !1, reason: "inventoryRemove exceeds max 10 items per turn" };
  const S = [];
  for (const r of c) {
    if (!Fe(r))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!Ee(r.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!Ht(r.qty, 1, 999))
      return { ok: !1, reason: "inventoryRemove qty out of bounds (1..999)" };
    S.push({ id: r.id, qty: Math.floor(r.qty) });
  }
  return { ok: !0, value: S };
}
function eg(c) {
  if (!Array.isArray(c))
    return { ok: !1, reason: "relationshipDeltas must be an array" };
  if (c.length > 10)
    return { ok: !1, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  const S = [];
  for (const r of c) {
    if (!Fe(r))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!Ee(r.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (r.name !== void 0 && !Ee(r.name, 1, 64))
      return { ok: !1, reason: "relationshipDeltas name must be 1..64 chars" };
    if (!Ht(r.affinityDelta, -50, 50))
      return { ok: !1, reason: "relationshipDeltas affinityDelta out of bounds (-50..50)" };
    S.push({
      actorId: r.actorId,
      ...r.name !== void 0 ? { name: r.name } : {},
      affinityDelta: r.affinityDelta
    });
  }
  return { ok: !0, value: S };
}
function ag(c) {
  return Fe(c) && typeof c.hp == "number" && typeof c.maxHp == "number" && typeof c.encumbered == "boolean" && typeof c.criticalHp == "boolean" && typeof c.exhausted == "boolean";
}
function ug() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: Wy,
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
    migrate(c, S) {
      const r = this.initialState();
      if (!Fe(c) || !Ht(c.hp, 0, 9999) || !Ht(c.maxHp, 1, 9999) || !Ht(c.load, 0, 9999) || !Ht(c.maxLoad, 1, 9999))
        return r;
      const o = Math.min(c.hp, c.maxHp), d = c.maxHp, T = Ht(c.maxMp, 1, 9999) ? c.maxMp : r.maxMp, A = Ht(c.mp, 0, T) ? c.mp : Math.min(r.mp, T), C = Ht(c.maxStamina, 1, 9999) ? c.maxStamina : r.maxStamina, M = Ht(c.stamina, 0, C) ? c.stamina : Math.min(r.stamina, C), U = Ht(c.gold, 0, 9999999) ? Math.floor(c.gold) : r.gold, z = c.load, b = c.maxLoad, H = yv(o, d, M, z, b);
      return {
        hp: o,
        maxHp: d,
        mp: A,
        maxMp: T,
        stamina: M,
        maxStamina: C,
        gold: U,
        load: z,
        maxLoad: b,
        ...H,
        inventory: Iy(c.inventory),
        relationships: Py(c.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: Zi,
        relationships: Yo
      },
      validate(c) {
        if (!Fe(c))
          return { ok: !1, reason: "Delta must be an object" };
        const S = c.hpDelta, r = c.mpDelta, o = c.staminaDelta, d = c.goldDelta, T = c.loadDelta;
        if (S !== void 0 && !Ht(S, -500, 500))
          return { ok: !1, reason: "hpDelta out of bounds" };
        if (r !== void 0 && !Ht(r, -500, 500))
          return { ok: !1, reason: "mpDelta out of bounds" };
        if (o !== void 0 && !Ht(o, -500, 500))
          return { ok: !1, reason: "staminaDelta out of bounds" };
        if (d !== void 0 && !Ht(d, -1e5, 1e5))
          return { ok: !1, reason: "goldDelta out of bounds" };
        if (T !== void 0 && !Ht(T, -200, 200))
          return { ok: !1, reason: "loadDelta out of bounds" };
        let A;
        if (c.inventoryAdd !== void 0) {
          const U = tg(c.inventoryAdd);
          if (!U.ok) return U;
          A = U.value;
        }
        let C;
        if (c.inventoryRemove !== void 0) {
          const U = lg(c.inventoryRemove);
          if (!U.ok) return U;
          C = U.value;
        }
        let M;
        if (c.relationshipDeltas !== void 0) {
          const U = eg(c.relationshipDeltas);
          if (!U.ok) return U;
          M = U.value;
        }
        return {
          ok: !0,
          value: {
            ...S !== void 0 ? { hpDelta: S } : {},
            ...r !== void 0 ? { mpDelta: r } : {},
            ...o !== void 0 ? { staminaDelta: o } : {},
            ...d !== void 0 ? { goldDelta: d } : {},
            ...T !== void 0 ? { loadDelta: T } : {},
            ...A !== void 0 ? { inventoryAdd: A } : {},
            ...C !== void 0 ? { inventoryRemove: C } : {},
            ...M !== void 0 ? { relationshipDeltas: M } : {}
          }
        };
      }
    },
    reduce(c, S, r) {
      const o = Math.max(0, Math.min(c.maxHp, c.hp + (S.hpDelta ?? 0))), d = Math.max(0, Math.min(c.maxMp, c.mp + (S.mpDelta ?? 0))), T = Math.max(
        0,
        Math.min(c.maxStamina, c.stamina + (S.staminaDelta ?? 0))
      ), A = Math.max(0, Math.floor(c.gold + (S.goldDelta ?? 0))), C = Math.max(0, c.load + (S.loadDelta ?? 0)), M = /* @__PURE__ */ new Map();
      for (const Y of c.inventory)
        M.set(Y.id, Y);
      if (S.inventoryAdd)
        for (const Y of S.inventoryAdd) {
          const lt = M.get(Y.id);
          lt ? M.set(Y.id, {
            ...lt,
            name: Y.name,
            qty: Math.min(9999, lt.qty + Y.qty),
            ...Y.weight !== void 0 ? { weight: Y.weight } : {}
          }) : M.size < Zi && M.set(Y.id, {
            id: Y.id,
            name: Y.name,
            qty: Y.qty,
            ...Y.weight !== void 0 ? { weight: Y.weight } : {}
          });
        }
      if (S.inventoryRemove)
        for (const Y of S.inventoryRemove) {
          const lt = M.get(Y.id);
          if (!lt) continue;
          const q = lt.qty - Y.qty;
          q <= 0 ? M.delete(Y.id) : M.set(Y.id, { ...lt, qty: q });
        }
      const U = [...M.values()], z = /* @__PURE__ */ new Map();
      for (const Y of c.relationships)
        z.set(Y.actorId, Y);
      if (S.relationshipDeltas)
        for (const Y of S.relationshipDeltas) {
          const lt = z.get(Y.actorId);
          if (lt) {
            const q = Math.max(-100, Math.min(100, Math.round(lt.affinity + Y.affinityDelta)));
            z.set(Y.actorId, {
              actorId: lt.actorId,
              name: Y.name ?? lt.name,
              affinity: q,
              tier: Go(q)
            });
          } else if (z.size < Yo) {
            const q = Math.max(-100, Math.min(100, Math.round(Y.affinityDelta)));
            z.set(Y.actorId, {
              actorId: Y.actorId,
              name: Y.name ?? Y.actorId,
              affinity: q,
              tier: Go(q)
            });
          }
        }
      const b = [...z.values()], H = yv(o, c.maxHp, T, C, c.maxLoad);
      return {
        ...c,
        hp: o,
        mp: d,
        stamina: T,
        gold: A,
        load: C,
        ...H,
        inventory: U,
        relationships: b
      };
    },
    formatSummary(c) {
      const S = c.derivedTags.map((T) => `[${T}]`).join(" "), r = S.length > 0 ? ` ${S}` : "", o = c.inventory.length > 0 ? ` | Bag ${c.inventory.length}/${Zi}` : "", d = c.relationships.length > 0 ? ` | Rel ${c.relationships.map((T) => `${T.name}:${T.affinity}(${T.tier})`).join(",")}` : "";
      return `HP ${c.hp}/${c.maxHp} | MP ${c.mp}/${c.maxMp} | STA ${c.stamina}/${c.maxStamina} | Gold ${c.gold} | Load ${c.load}/${c.maxLoad}${o}${d}${r}`;
    },
    postCommit(c, S) {
      const r = c["core-stats-ref"];
      if (!ag(r))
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
function ng(c) {
  return !(c.key !== "Enter" || c.shiftKey || c.isComposing || c.keyCode === 229 || c.isCoarsePointer && !c.externalKeyboardEnterSend);
}
function ig() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(pointer: coarse)").matches;
}
var Co = { exports: {} }, sn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gv;
function cg() {
  if (gv) return sn;
  gv = 1;
  var c = Symbol.for("react.transitional.element"), S = Symbol.for("react.fragment");
  function r(o, d, T) {
    var A = null;
    if (T !== void 0 && (A = "" + T), d.key !== void 0 && (A = "" + d.key), "key" in d) {
      T = {};
      for (var C in d)
        C !== "key" && (T[C] = d[C]);
    } else T = d;
    return d = T.ref, {
      $$typeof: c,
      type: o,
      key: A,
      ref: d !== void 0 ? d : null,
      props: T
    };
  }
  return sn.Fragment = S, sn.jsx = r, sn.jsxs = r, sn;
}
var Sv;
function fg() {
  return Sv || (Sv = 1, Co.exports = cg()), Co.exports;
}
var O = fg(), Mo = { exports: {} }, F = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var bv;
function og() {
  if (bv) return F;
  bv = 1;
  var c = Symbol.for("react.transitional.element"), S = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), T = Symbol.for("react.consumer"), A = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), M = Symbol.for("react.suspense"), U = Symbol.for("react.memo"), z = Symbol.for("react.lazy"), b = Symbol.for("react.activity"), H = Symbol.for("react.view_transition"), Y = Symbol.iterator;
  function lt(v) {
    return v === null || typeof v != "object" ? null : (v = Y && v[Y] || v["@@iterator"], typeof v == "function" ? v : null);
  }
  var q = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, K = Object.assign, yt = {};
  function Tt(v, D, Q) {
    this.props = v, this.context = D, this.refs = yt, this.updater = Q || q;
  }
  Tt.prototype.isReactComponent = {}, Tt.prototype.setState = function(v, D) {
    if (typeof v != "object" && typeof v != "function" && v != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, v, D, "setState");
  }, Tt.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function gt() {
  }
  gt.prototype = Tt.prototype;
  function Yt(v, D, Q) {
    this.props = v, this.context = D, this.refs = yt, this.updater = Q || q;
  }
  var Gt = Yt.prototype = new gt();
  Gt.constructor = Yt, K(Gt, Tt.prototype), Gt.isPureReactComponent = !0;
  var ll = Array.isArray;
  function W() {
  }
  var et = { H: null, A: null, T: null, S: null }, Nl = Object.prototype.hasOwnProperty;
  function al(v, D, Q) {
    var V = Q.ref;
    return {
      $$typeof: c,
      type: v,
      key: D,
      ref: V !== void 0 ? V : null,
      props: Q
    };
  }
  function G(v, D) {
    return al(v.type, D, v.props);
  }
  function st(v) {
    return typeof v == "object" && v !== null && v.$$typeof === c;
  }
  function Kt(v) {
    var D = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(Q) {
      return D[Q];
    });
  }
  var zl = /\/+/g;
  function Ct(v, D) {
    return typeof v == "object" && v !== null && v.key != null ? Kt("" + v.key) : D.toString(36);
  }
  function j(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (typeof v.status == "string" ? v.then(W, W) : (v.status = "pending", v.then(
          function(D) {
            v.status === "pending" && (v.status = "fulfilled", v.value = D);
          },
          function(D) {
            v.status === "pending" && (v.status = "rejected", v.reason = D);
          }
        )), v.status) {
          case "fulfilled":
            return v.value;
          case "rejected":
            throw v.reason;
        }
    }
    throw v;
  }
  function J(v, D, Q, V, ft) {
    var ot = typeof v;
    (ot === "undefined" || ot === "boolean") && (v = null);
    var dt = !1;
    if (v === null) dt = !0;
    else
      switch (ot) {
        case "bigint":
        case "string":
        case "number":
          dt = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case c:
            case S:
              dt = !0;
              break;
            case z:
              return dt = v._init, J(
                dt(v._payload),
                D,
                Q,
                V,
                ft
              );
          }
      }
    if (dt)
      return ft = ft(v), dt = V === "" ? "." + Ct(v, 0) : V, ll(ft) ? (Q = "", dt != null && (Q = dt.replace(zl, "$&/") + "/"), J(ft, D, Q, "", function(ue) {
        return ue;
      })) : ft != null && (st(ft) && (ft = G(
        ft,
        Q + (ft.key == null || v && v.key === ft.key ? "" : ("" + ft.key).replace(
          zl,
          "$&/"
        ) + "/") + dt
      )), D.push(ft)), 1;
    dt = 0;
    var L = V === "" ? "." : V + ":";
    if (ll(v))
      for (var $ = 0; $ < v.length; $++)
        V = v[$], ot = L + Ct(V, $), dt += J(
          V,
          D,
          Q,
          ot,
          ft
        );
    else if ($ = lt(v), typeof $ == "function")
      for (v = $.call(v), $ = 0; !(V = v.next()).done; )
        V = V.value, ot = L + Ct(V, $++), dt += J(
          V,
          D,
          Q,
          ot,
          ft
        );
    else if (ot === "object") {
      if (typeof v.then == "function")
        return J(
          j(v),
          D,
          Q,
          V,
          ft
        );
      throw D = String(v), Error(
        "Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return dt;
  }
  function k(v, D, Q) {
    if (v == null) return v;
    var V = [], ft = 0;
    return J(v, V, "", "", function(ot) {
      return D.call(Q, ot, ft++);
    }), V;
  }
  function _t(v) {
    if (v._status === -1) {
      var D = v._result, Q = D();
      Q.then(
        function(V) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = V, Q.status === void 0 && (Q.status = "fulfilled", Q.value = V));
        },
        function(V) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = V, Q.status === void 0 && (Q.status = "rejected", Q.reason = V));
        }
      ), v._status === -1 && (v._status = 0, v._result = Q);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var vt = typeof reportError == "function" ? reportError : function(v) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var D = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof v == "object" && v !== null && typeof v.message == "string" ? String(v.message) : String(v),
        error: v
      });
      if (!window.dispatchEvent(D)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", v);
      return;
    }
    console.error(v);
  };
  function ql(v) {
    var D = et.T, Q = {};
    Q.types = D !== null ? D.types : null, et.T = Q;
    try {
      var V = v(), ft = et.S;
      ft !== null && ft(Q, V), typeof V == "object" && V !== null && typeof V.then == "function" && V.then(W, vt);
    } catch (ot) {
      vt(ot);
    } finally {
      D !== null && Q.types !== null && (D.types = Q.types), et.T = D;
    }
  }
  function ae(v) {
    var D = et.T;
    if (D !== null) {
      var Q = D.types;
      Q === null ? D.types = [v] : Q.indexOf(v) === -1 && Q.push(v);
    } else ql(ae.bind(null, v));
  }
  var Pe = {
    map: k,
    forEach: function(v, D, Q) {
      k(
        v,
        function() {
          D.apply(this, arguments);
        },
        Q
      );
    },
    count: function(v) {
      var D = 0;
      return k(v, function() {
        D++;
      }), D;
    },
    toArray: function(v) {
      return k(v, function(D) {
        return D;
      }) || [];
    },
    only: function(v) {
      if (!st(v))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return v;
    }
  };
  return F.Activity = b, F.Children = Pe, F.Component = Tt, F.Fragment = r, F.Profiler = d, F.PureComponent = Yt, F.StrictMode = o, F.Suspense = M, F.ViewTransition = H, F.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = et, F.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return et.H.useMemoCache(v);
    }
  }, F.addTransitionType = ae, F.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, F.cacheSignal = function() {
    return null;
  }, F.cloneElement = function(v, D, Q) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var V = K({}, v.props), ft = v.key;
    if (D != null)
      for (ot in D.key !== void 0 && (ft = "" + D.key), D)
        !Nl.call(D, ot) || ot === "key" || ot === "__self" || ot === "__source" || ot === "ref" && D.ref === void 0 || (V[ot] = D[ot]);
    var ot = arguments.length - 2;
    if (ot === 1) V.children = Q;
    else if (1 < ot) {
      for (var dt = Array(ot), L = 0; L < ot; L++)
        dt[L] = arguments[L + 2];
      V.children = dt;
    }
    return al(v.type, ft, V);
  }, F.createContext = function(v) {
    return v = {
      $$typeof: A,
      _currentValue: v,
      _currentValue2: v,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, v.Provider = v, v.Consumer = {
      $$typeof: T,
      _context: v
    }, v;
  }, F.createElement = function(v, D, Q) {
    var V, ft = {}, ot = null;
    if (D != null)
      for (V in D.key !== void 0 && (ot = "" + D.key), D)
        Nl.call(D, V) && V !== "key" && V !== "__self" && V !== "__source" && (ft[V] = D[V]);
    var dt = arguments.length - 2;
    if (dt === 1) ft.children = Q;
    else if (1 < dt) {
      for (var L = Array(dt), $ = 0; $ < dt; $++)
        L[$] = arguments[$ + 2];
      ft.children = L;
    }
    if (v && v.defaultProps)
      for (V in dt = v.defaultProps, dt)
        ft[V] === void 0 && (ft[V] = dt[V]);
    return al(v, ot, ft);
  }, F.createRef = function() {
    return { current: null };
  }, F.forwardRef = function(v) {
    return { $$typeof: C, render: v };
  }, F.isValidElement = st, F.lazy = function(v) {
    return {
      $$typeof: z,
      _payload: { _status: -1, _result: v },
      _init: _t
    };
  }, F.memo = function(v, D) {
    return {
      $$typeof: U,
      type: v,
      compare: D === void 0 ? null : D
    };
  }, F.startTransition = ql, F.unstable_useCacheRefresh = function() {
    return et.H.useCacheRefresh();
  }, F.use = function(v) {
    return et.H.use(v);
  }, F.useActionState = function(v, D, Q) {
    return et.H.useActionState(v, D, Q);
  }, F.useCallback = function(v, D) {
    return et.H.useCallback(v, D);
  }, F.useContext = function(v) {
    return et.H.useContext(v);
  }, F.useDebugValue = function() {
  }, F.useDeferredValue = function(v, D) {
    return et.H.useDeferredValue(v, D);
  }, F.useEffect = function(v, D) {
    return et.H.useEffect(v, D);
  }, F.useEffectEvent = function(v) {
    return et.H.useEffectEvent(v);
  }, F.useId = function() {
    return et.H.useId();
  }, F.useImperativeHandle = function(v, D, Q) {
    return et.H.useImperativeHandle(v, D, Q);
  }, F.useInsertionEffect = function(v, D) {
    return et.H.useInsertionEffect(v, D);
  }, F.useLayoutEffect = function(v, D) {
    return et.H.useLayoutEffect(v, D);
  }, F.useMemo = function(v, D) {
    return et.H.useMemo(v, D);
  }, F.useOptimistic = function(v, D) {
    return et.H.useOptimistic(v, D);
  }, F.useReducer = function(v, D, Q) {
    return et.H.useReducer(v, D, Q);
  }, F.useRef = function(v) {
    return et.H.useRef(v);
  }, F.useState = function(v) {
    return et.H.useState(v);
  }, F.useSyncExternalStore = function(v, D, Q) {
    return et.H.useSyncExternalStore(
      v,
      D,
      Q
    );
  }, F.useTransition = function() {
    return et.H.useTransition();
  }, F.version = "19.3.1", F;
}
var Ev;
function Qo() {
  return Ev || (Ev = 1, Mo.exports = og()), Mo.exports;
}
var Bl = Qo();
const rg = 60;
function sg(c) {
  const S = c.trim();
  if (!S) return null;
  try {
    const r = new URL(S);
    return r.protocol === "http:" || r.protocol === "https:" ? r.toString() : null;
  } catch {
    return null;
  }
}
function dn(c) {
  const S = [];
  let r = 0;
  const o = (d) => {
    if (!d) return;
    const T = S[S.length - 1];
    T && T.kind === "text" ? S[S.length - 1] = { kind: "text", value: T.value + d } : S.push({ kind: "text", value: d });
  };
  for (; r < c.length; ) {
    const d = c.charAt(r);
    if (d === "`") {
      const T = c.indexOf("`", r + 1);
      if (T > r + 1) {
        S.push({ kind: "code", value: c.slice(r + 1, T) }), r = T + 1;
        continue;
      }
    }
    if (d === "*" && c.charAt(r + 1) === "*") {
      const T = c.indexOf("**", r + 2);
      if (T > r + 2) {
        S.push({ kind: "strong", value: c.slice(r + 2, T) }), r = T + 2;
        continue;
      }
    }
    if (d === "*") {
      const T = c.indexOf("*", r + 1);
      if (T > r + 1) {
        S.push({ kind: "em", value: c.slice(r + 1, T) }), r = T + 1;
        continue;
      }
    }
    if (d === "[") {
      const T = c.indexOf("]", r + 1);
      if (T > r + 1 && c.charAt(T + 1) === "(") {
        const A = c.indexOf(")", T + 2);
        if (A > T + 2) {
          const C = c.slice(r + 1, T), M = c.slice(T + 2, A), U = sg(M);
          U ? S.push({ kind: "link", label: C, href: U }) : o(C), r = A + 1;
          continue;
        }
      }
    }
    o(d), r++;
  }
  return S;
}
function Mv(c) {
  var T;
  const r = c.replace(/\r\n?/g, `
`).split(`
`), o = [];
  let d = 0;
  for (; d < r.length; ) {
    const C = (r[d] ?? "").trim();
    if (C.length === 0) {
      d++;
      continue;
    }
    if (C.startsWith("```")) {
      const z = C.slice(3).trim().slice(0, 24), b = [];
      for (d++; d < r.length; ) {
        const H = r[d] ?? "";
        if (H.trim().startsWith("```")) {
          d++;
          break;
        }
        b.push(H), d++;
      }
      o.push({ kind: "code_block", lang: z, code: b.join(`
`) });
      continue;
    }
    const M = /^(#{1,3})\s+(.+)$/.exec(C);
    if (M) {
      const z = ((T = M[1]) == null ? void 0 : T.length) ?? 1, b = z === 1 ? 1 : z === 2 ? 2 : 3;
      o.push({
        kind: "heading",
        level: b,
        inlines: dn(M[2] ?? "")
      }), d++;
      continue;
    }
    if (C.startsWith(">")) {
      const z = [];
      for (; d < r.length; ) {
        const b = (r[d] ?? "").trim();
        if (!b.startsWith(">")) break;
        z.push(dn(b.replace(/^>\s?/, ""))), d++;
      }
      o.push({ kind: "blockquote", lines: z });
      continue;
    }
    if (/^[-*+]\s+/.test(C)) {
      const z = [];
      for (; d < r.length; ) {
        const b = (r[d] ?? "").trim();
        if (!/^[-*+]\s+/.test(b)) break;
        z.push(dn(b.replace(/^[-*+]\s+/, ""))), d++;
      }
      o.push({ kind: "list", ordered: !1, items: z });
      continue;
    }
    if (/^\d+\.\s+/.test(C)) {
      const z = [];
      for (; d < r.length; ) {
        const b = (r[d] ?? "").trim();
        if (!/^\d+\.\s+/.test(b)) break;
        z.push(dn(b.replace(/^\d+\.\s+/, ""))), d++;
      }
      o.push({ kind: "list", ordered: !0, items: z });
      continue;
    }
    const U = [];
    for (; d < r.length; ) {
      const z = r[d] ?? "", b = z.trim();
      if (b.length === 0 || b.startsWith("```") || b.startsWith(">") || /^(#{1,3})\s+/.test(b) || /^[-*+]\s+/.test(b) || /^\d+\.\s+/.test(b))
        break;
      U.push(dn(z)), d++;
    }
    o.push({ kind: "paragraph", lines: U });
  }
  return o;
}
function dg(c = rg) {
  const S = Math.max(1, c), r = /* @__PURE__ */ new Map();
  return {
    parse(o) {
      const d = r.get(o);
      if (d)
        return r.delete(o), r.set(o, d), d;
      const T = Mv(o);
      if (r.set(o, T), r.size > S) {
        const A = r.keys().next().value;
        A !== void 0 && r.delete(A);
      }
      return T;
    },
    size() {
      return r.size;
    },
    clear() {
      r.clear();
    }
  };
}
function _a(c, S) {
  return c.map((r, o) => {
    const d = `${S}-${o}`;
    switch (r.kind) {
      case "text":
        return /* @__PURE__ */ O.jsx(Bl.Fragment, { children: r.value }, d);
      case "strong":
        return /* @__PURE__ */ O.jsx("strong", { children: r.value }, d);
      case "em":
        return /* @__PURE__ */ O.jsx("em", { children: r.value }, d);
      case "code":
        return /* @__PURE__ */ O.jsx("code", { className: "mvu-md-code", children: r.value }, d);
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
          d
        );
    }
  });
}
function mg(c) {
  const S = c.cache ? c.cache.parse(c.text) : Mv(c.text);
  return /* @__PURE__ */ O.jsx("div", { className: "mvu-md", children: S.map((r, o) => {
    const d = `b-${o}`;
    switch (r.kind) {
      case "heading":
        return r.level === 1 ? /* @__PURE__ */ O.jsx("h3", { className: "mvu-md-h1", children: _a(r.inlines, d) }, d) : r.level === 2 ? /* @__PURE__ */ O.jsx("h4", { className: "mvu-md-h2", children: _a(r.inlines, d) }, d) : /* @__PURE__ */ O.jsx("h5", { className: "mvu-md-h3", children: _a(r.inlines, d) }, d);
      case "code_block":
        return /* @__PURE__ */ O.jsx("pre", { className: "mvu-md-pre", children: /* @__PURE__ */ O.jsx("code", { children: r.code }) }, d);
      case "blockquote":
        return /* @__PURE__ */ O.jsx("blockquote", { className: "mvu-md-quote", children: r.lines.map((T, A) => /* @__PURE__ */ O.jsx("p", { className: "mvu-md-p", children: _a(T, `${d}-q-${A}`) }, `${d}-q-${A}`)) }, d);
      case "list":
        return r.ordered ? /* @__PURE__ */ O.jsx("ol", { className: "mvu-md-list", children: r.items.map((T, A) => /* @__PURE__ */ O.jsx("li", { children: _a(T, `${d}-li-${A}`) }, `${d}-li-${A}`)) }, d) : /* @__PURE__ */ O.jsx("ul", { className: "mvu-md-list", children: r.items.map((T, A) => /* @__PURE__ */ O.jsx("li", { children: _a(T, `${d}-li-${A}`) }, `${d}-li-${A}`)) }, d);
      case "paragraph":
        return /* @__PURE__ */ O.jsx("p", { className: "mvu-md-p", children: r.lines.map((T, A) => /* @__PURE__ */ O.jsxs(Bl.Fragment, { children: [
          A > 0 ? /* @__PURE__ */ O.jsx("br", {}) : null,
          _a(T, `${d}-l-${A}`)
        ] }, `${d}-l-${A}`)) }, d);
    }
  }) });
}
function vg(c) {
  const S = c.cues ?? [], r = c.summary.split("|").map((o) => o.trim()).filter((o) => o.length > 0);
  return /* @__PURE__ */ O.jsxs("section", { className: "mvu-stage", "data-mvu-stage": "true", "aria-label": "Neutral Card Stage", children: [
    /* @__PURE__ */ O.jsxs("div", { className: "mvu-stage-row", children: [
      /* @__PURE__ */ O.jsx("span", { className: "mvu-stage-label", children: "NeutralCardStage" }),
      c.budgetWarning ? /* @__PURE__ */ O.jsx("span", { className: "mvu-pill mvu-pill-warning", "data-mvu-budget-warn": "true", children: "快照体积预警 (>8KB)" }) : null,
      c.walNotice ? /* @__PURE__ */ O.jsx("span", { className: "mvu-pill mvu-pill-info", "data-mvu-wal-notice": "true", children: c.walNotice }) : null
    ] }),
    /* @__PURE__ */ O.jsx("div", { className: "mvu-stage-chips", children: r.length > 0 ? r.map((o, d) => /* @__PURE__ */ O.jsx("span", { className: "mvu-chip", children: o }, `chip-${d}`)) : /* @__PURE__ */ O.jsx("span", { className: "mvu-chip", children: c.summary || "等待状态同步…" }) }),
    S.length > 0 ? /* @__PURE__ */ O.jsx("div", { className: "mvu-cue-row", "data-mvu-cues": "true", children: S.slice(0, 4).map((o, d) => /* @__PURE__ */ O.jsx("span", { className: `mvu-pill mvu-pill-${o.tone}`, children: o.tags && o.tags.length > 0 ? o.tags.join("/") : o.type }, `cue-${d}`)) }) : null
  ] });
}
function hg(c) {
  if (!c.open) return null;
  const S = Object.entries(c.pluginSummaries ?? {}), r = c.circuitStates ?? [], o = c.diagnostics ?? [];
  return /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: c.onClose, children: /* @__PURE__ */ O.jsxs(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与诊断抽屉",
      onClick: (d) => d.stopPropagation(),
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
            S.length === 0 ? /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : S.map(([d, T]) => /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-item", children: [
              /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-item-title", children: d }),
              /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-item-text", children: T })
            ] }, d))
          ] }),
          /* @__PURE__ */ O.jsxs("section", { className: "mvu-drawer-section", children: [
            /* @__PURE__ */ O.jsx("h3", { className: "mvu-drawer-heading", children: "插件熔断状态" }),
            r.length === 0 ? /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : r.map((d) => /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": d.pluginId, children: [
              /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-row", children: [
                /* @__PURE__ */ O.jsx("span", { className: "mvu-drawer-item-title", children: d.pluginId }),
                /* @__PURE__ */ O.jsxs(
                  "span",
                  {
                    className: `mvu-pill ${d.status === "circuit_open" ? "mvu-pill-critical" : d.status === "degraded" ? "mvu-pill-warning" : "mvu-pill-positive"}`,
                    children: [
                      d.status,
                      " (",
                      d.consecutiveFailures,
                      "/",
                      d.threshold,
                      ")"
                    ]
                  }
                )
              ] }),
              d.lastError ? /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-item-text", children: d.lastError }) : null,
              d.status === "circuit_open" && c.onResetCircuit ? /* @__PURE__ */ O.jsx(
                "button",
                {
                  type: "button",
                  className: "mvu-btn mvu-btn-sm",
                  onClick: () => {
                    var T;
                    return (T = c.onResetCircuit) == null ? void 0 : T.call(c, d.pluginId);
                  },
                  children: "恢复插件"
                }
              ) : null
            ] }, d.pluginId))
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
            o.length === 0 ? /* @__PURE__ */ O.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : o.slice().reverse().map((d) => /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
              /* @__PURE__ */ O.jsxs("div", { className: "mvu-drawer-row", children: [
                /* @__PURE__ */ O.jsx("span", { className: "mvu-pill mvu-pill-critical", children: d.failureKind }),
                /* @__PURE__ */ O.jsxs("span", { className: "mvu-drawer-meta", children: [
                  "尝试 ",
                  d.attempts,
                  " 次 · ",
                  d.elapsedMs,
                  "ms"
                ] })
              ] }),
              /* @__PURE__ */ O.jsx("div", { className: "mvu-drawer-item-text", children: d.reason }),
              d.rawReplyPreview ? /* @__PURE__ */ O.jsx("pre", { className: "mvu-diag-pre", children: d.rawReplyPreview }) : null
            ] }, d.id))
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
                  onChange: (d) => c.onToggleExternalKeyboardEnterSend(d.target.checked)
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
const yg = "mvu_core_studio_wal", We = "chat_entries", gg = "mvu_core_studio_wal_v1";
function Sg(c) {
  return Array.isArray(c);
}
function Ro(c) {
  try {
    if (typeof globalThis.localStorage > "u")
      return [];
    const S = globalThis.localStorage.getItem(c);
    if (!S) return [];
    const r = JSON.parse(S);
    return Sg(r) ? r : [];
  } catch {
    return [];
  }
}
function pv(c, S) {
  try {
    return typeof globalThis.localStorage > "u" ? !1 : (globalThis.localStorage.setItem(c, JSON.stringify(S)), !0);
  } catch {
    return !1;
  }
}
function bg(c) {
  return new Promise((S, r) => {
    if (typeof globalThis.indexedDB > "u") {
      r(new Error("IndexedDB unavailable"));
      return;
    }
    const o = globalThis.indexedDB.open(c, 1);
    o.onupgradeneeded = () => {
      const d = o.result;
      d.objectStoreNames.contains(We) || d.createObjectStore(We, { keyPath: "chatId" });
    }, o.onsuccess = () => S(o.result), o.onerror = () => r(o.error ?? new Error("IndexedDB open failed"));
  });
}
function Tv(c, S) {
  return new Promise((r, o) => {
    const A = c.transaction(We, "readonly").objectStore(We).get(S);
    A.onsuccess = () => {
      const C = A.result;
      r(C && Array.isArray(C.entries) ? C.entries : []);
    }, A.onerror = () => o(A.error ?? new Error("IndexedDB get failed"));
  });
}
function Eg(c, S) {
  return new Promise((r, o) => {
    const A = c.transaction(We, "readwrite").objectStore(We).put(S);
    A.onsuccess = () => r(), A.onerror = () => o(A.error ?? new Error("IndexedDB put failed"));
  });
}
function pg(c, S) {
  return new Promise((r, o) => {
    const A = c.transaction(We, "readwrite").objectStore(We).delete(S);
    A.onsuccess = () => r(), A.onerror = () => o(A.error ?? new Error("IndexedDB delete failed"));
  });
}
function Tg(c = {}) {
  const S = c.dbName ?? yg, r = c.localStorageKey ?? gg, o = c.maxPerChat ?? Lo, d = Math.min(
    qo,
    c.globalLruCap ?? qo
  );
  let T = !c.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", A = null, C = null;
  const M = /* @__PURE__ */ new Map();
  async function U() {
    if (T !== "indexeddb") return null;
    A || (A = bg(S).then((q) => (C = q, q)));
    try {
      return await A;
    } catch {
      return T = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", A = null, null;
    }
  }
  async function z(q) {
    const K = await U();
    if (K)
      try {
        const Tt = await Tv(K, q.chatId), gt = wo(Tt, q, o);
        await Eg(K, { chatId: q.chatId, entries: gt });
        return;
      } catch {
        T = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (T === "localstorage") {
      const Tt = Ro(r), gt = Ly(Tt, q, d);
      if (pv(r, gt)) return;
      T = "memory";
    }
    const yt = M.get(q.chatId) ?? [];
    M.set(q.chatId, wo(yt, q, o));
  }
  async function b(q) {
    const K = await U();
    if (K)
      try {
        return await Tv(K, q);
      } catch {
        T = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return T === "localstorage" ? Ro(r).filter((yt) => yt.chatId === q) : M.get(q) ?? [];
  }
  async function H(q) {
    const K = await U();
    if (K)
      try {
        await pg(K, q);
        return;
      } catch {
        T = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (T === "localstorage") {
      const yt = Ro(r).filter((Tt) => Tt.chatId !== q);
      pv(r, yt);
      return;
    }
    M.delete(q);
  }
  async function Y(q, K) {
    const yt = await b(q), Tt = Vy(yt, q, K);
    return yt.length > 0 && Tt.discards.length === yt.length && await H(q), Tt;
  }
  function lt() {
    C && (C.close(), C = null), A = null, M.clear();
  }
  return {
    getBackend: () => T,
    append: z,
    listForChat: b,
    clearChat: H,
    recoverForChat: Y,
    dispose: lt
  };
}
var Uo = { exports: {} }, mn = {}, Ho = { exports: {} }, jo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _v;
function _g() {
  return _v || (_v = 1, (function(c) {
    function S(j, J) {
      var k = j.length;
      j.push(J);
      t: for (; 0 < k; ) {
        var _t = k - 1 >>> 1, vt = j[_t];
        if (0 < d(vt, J))
          j[_t] = J, j[k] = vt, k = _t;
        else break t;
      }
    }
    function r(j) {
      return j.length === 0 ? null : j[0];
    }
    function o(j) {
      if (j.length === 0) return null;
      var J = j[0], k = j.pop();
      if (k !== J) {
        j[0] = k;
        t: for (var _t = 0, vt = j.length, ql = vt >>> 1; _t < ql; ) {
          var ae = 2 * (_t + 1) - 1, Pe = j[ae], v = ae + 1, D = j[v];
          if (0 > d(Pe, k))
            v < vt && 0 > d(D, Pe) ? (j[_t] = D, j[v] = k, _t = v) : (j[_t] = Pe, j[ae] = k, _t = ae);
          else if (v < vt && 0 > d(D, k))
            j[_t] = D, j[v] = k, _t = v;
          else break t;
        }
      }
      return J;
    }
    function d(j, J) {
      var k = j.sortIndex - J.sortIndex;
      return k !== 0 ? k : j.id - J.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var T = performance;
      c.unstable_now = function() {
        return T.now();
      };
    } else {
      var A = Date, C = A.now();
      c.unstable_now = function() {
        return A.now() - C;
      };
    }
    var M = [], U = [], z = 1, b = null, H = 3, Y = !1, lt = !1, q = !1, K = !1, yt = typeof setTimeout == "function" ? setTimeout : null, Tt = typeof clearTimeout == "function" ? clearTimeout : null, gt = typeof setImmediate < "u" ? setImmediate : null;
    function Yt(j) {
      for (var J = r(U); J !== null; ) {
        if (J.callback === null) o(U);
        else if (J.startTime <= j)
          o(U), J.sortIndex = J.expirationTime, S(M, J);
        else break;
        J = r(U);
      }
    }
    function Gt(j) {
      if (q = !1, Yt(j), !lt)
        if (r(M) !== null)
          lt = !0, ll || (ll = !0, st());
        else {
          var J = r(U);
          J !== null && Ct(Gt, J.startTime - j);
        }
    }
    var ll = !1, W = -1, et = 5, Nl = -1;
    function al() {
      return K ? !0 : !(c.unstable_now() - Nl < et);
    }
    function G() {
      if (K = !1, ll) {
        var j = c.unstable_now();
        Nl = j;
        var J = !0;
        try {
          t: {
            lt = !1, q && (q = !1, Tt(W), W = -1), Y = !0;
            var k = H;
            try {
              l: {
                for (Yt(j), b = r(M); b !== null && !(b.expirationTime > j && al()); ) {
                  var _t = b.callback;
                  if (typeof _t == "function") {
                    b.callback = null, H = b.priorityLevel;
                    var vt = _t(
                      b.expirationTime <= j
                    );
                    if (j = c.unstable_now(), typeof vt == "function") {
                      b.callback = vt, Yt(j), J = !0;
                      break l;
                    }
                    b === r(M) && o(M), Yt(j);
                  } else o(M);
                  b = r(M);
                }
                if (b !== null) J = !0;
                else {
                  var ql = r(U);
                  ql !== null && Ct(
                    Gt,
                    ql.startTime - j
                  ), J = !1;
                }
              }
              break t;
            } finally {
              b = null, H = k, Y = !1;
            }
            J = void 0;
          }
        } finally {
          J ? st() : ll = !1;
        }
      }
    }
    var st;
    if (typeof gt == "function")
      st = function() {
        gt(G);
      };
    else if (typeof MessageChannel < "u") {
      var Kt = new MessageChannel(), zl = Kt.port2;
      Kt.port1.onmessage = G, st = function() {
        zl.postMessage(null);
      };
    } else
      st = function() {
        yt(G, 0);
      };
    function Ct(j, J) {
      W = yt(function() {
        j(c.unstable_now());
      }, J);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(j) {
      j.callback = null;
    }, c.unstable_forceFrameRate = function(j) {
      0 > j || 125 < j ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : et = 0 < j ? Math.floor(1e3 / j) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return H;
    }, c.unstable_next = function(j) {
      switch (H) {
        case 1:
        case 2:
        case 3:
          var J = 3;
          break;
        default:
          J = H;
      }
      var k = H;
      H = J;
      try {
        return j();
      } finally {
        H = k;
      }
    }, c.unstable_requestPaint = function() {
      K = !0;
    }, c.unstable_runWithPriority = function(j, J) {
      switch (j) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          j = 3;
      }
      var k = H;
      H = j;
      try {
        return J();
      } finally {
        H = k;
      }
    }, c.unstable_scheduleCallback = function(j, J, k) {
      var _t = c.unstable_now();
      switch (typeof k == "object" && k !== null ? (k = k.delay, k = typeof k == "number" && 0 < k ? _t + k : _t) : k = _t, j) {
        case 1:
          var vt = -1;
          break;
        case 2:
          vt = 250;
          break;
        case 5:
          vt = 1073741823;
          break;
        case 4:
          vt = 1e4;
          break;
        default:
          vt = 5e3;
      }
      return vt = k + vt, j = {
        id: z++,
        callback: J,
        priorityLevel: j,
        startTime: k,
        expirationTime: vt,
        sortIndex: -1
      }, k > _t ? (j.sortIndex = k, S(U, j), r(M) === null && j === r(U) && (q ? (Tt(W), W = -1) : q = !0, Ct(Gt, k - _t))) : (j.sortIndex = vt, S(M, j), lt || Y || (lt = !0, ll || (ll = !0, st()))), j;
    }, c.unstable_shouldYield = al, c.unstable_wrapCallback = function(j) {
      var J = H;
      return function() {
        var k = H;
        H = J;
        try {
          return j.apply(this, arguments);
        } finally {
          H = k;
        }
      };
    };
  })(jo)), jo;
}
var xv;
function xg() {
  return xv || (xv = 1, Ho.exports = _g()), Ho.exports;
}
var Bo = { exports: {} }, tl = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Nv;
function Ng() {
  if (Nv) return tl;
  Nv = 1;
  var c = Qo();
  function S(z) {
    var b = "https://react.dev/errors/" + z;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var H = 2; H < arguments.length; H++)
        b += "&args[]=" + encodeURIComponent(arguments[H]);
    }
    return "Minified React error #" + z + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var o = {
    d: {
      f: r,
      r: function() {
        throw Error(S(522));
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
  }, d = Symbol.for("react.portal"), T = Symbol.for("react.recoverable"), A = Symbol.for("react.optimistic_key");
  function C(z, b, H) {
    var Y = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: Y == null ? null : Y === A ? A : "" + Y,
      children: z,
      containerInfo: b,
      implementation: H
    };
  }
  var M = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function U(z, b) {
    if (z === "font") return "";
    if (typeof b == "string")
      return b === "use-credentials" ? b : "";
  }
  return tl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, tl.browser = function(z) {
    return { $$typeof: T, _reason: z };
  }, tl.createPortal = function(z, b) {
    var H = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
      throw Error(S(299));
    return C(z, b, null, H);
  }, tl.flushSync = function(z) {
    var b = M.T, H = o.p;
    try {
      if (M.T = null, o.p = 2, z) return z();
    } finally {
      M.T = b, o.p = H, o.d.f();
    }
  }, tl.preconnect = function(z, b) {
    typeof z == "string" && (b ? (b = b.crossOrigin, b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null, o.d.C(z, b));
  }, tl.prefetchDNS = function(z) {
    typeof z == "string" && o.d.D(z);
  }, tl.preinit = function(z, b) {
    if (typeof z == "string" && b && typeof b.as == "string") {
      var H = b.as, Y = U(H, b.crossOrigin), lt = typeof b.integrity == "string" ? b.integrity : void 0, q = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
      H === "style" ? o.d.S(
        z,
        typeof b.precedence == "string" ? b.precedence : void 0,
        {
          crossOrigin: Y,
          integrity: lt,
          fetchPriority: q
        }
      ) : H === "script" && o.d.X(z, {
        crossOrigin: Y,
        integrity: lt,
        fetchPriority: q,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0
      });
    }
  }, tl.preinitModule = function(z, b) {
    if (typeof z == "string")
      if (typeof b == "object" && b !== null) {
        if (b.as == null || b.as === "script") {
          var H = U(
            b.as,
            b.crossOrigin
          );
          o.d.M(z, {
            crossOrigin: H,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
            nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
          });
        }
      } else b == null && o.d.M(z);
  }, tl.preload = function(z, b) {
    if (typeof z == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
      var H = b.as, Y = U(H, b.crossOrigin);
      o.d.L(z, H, {
        crossOrigin: Y,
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
  }, tl.preloadModule = function(z, b) {
    if (typeof z == "string")
      if (b) {
        var H = U(b.as, b.crossOrigin);
        o.d.m(z, {
          as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
          crossOrigin: H,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
        });
      } else o.d.m(z);
  }, tl.requestFormReset = function(z) {
    o.d.r(z);
  }, tl.unstable_batchedUpdates = function(z, b) {
    return z(b);
  }, tl.useFormState = function(z, b, H) {
    return M.H.useFormState(z, b, H);
  }, tl.useFormStatus = function() {
    return M.H.useHostTransitionStatus();
  }, tl.version = "19.3.1", tl;
}
var zv;
function zg() {
  if (zv) return Bo.exports;
  zv = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (S) {
        console.error(S);
      }
  }
  return c(), Bo.exports = Ng(), Bo.exports;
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
var Av;
function Ag() {
  if (Av) return mn;
  Av = 1;
  var c = xg(), S = Qo(), r = zg();
  function o(t) {
    var l = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      l += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        l += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + t + "; visit " + l + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function T(t) {
    for (var l = t, e = l; e && !e.alternate; )
      l = e, (l.flags & 4098) !== 0 && (t = l.return), e = l.return;
    for (; l.return; ) l = l.return;
    return l.tag === 3 ? t : null;
  }
  function A(t) {
    if (t.tag === 13) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function C(t) {
    if (t.tag === 31) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function M(t) {
    if (T(t) !== t)
      throw Error(o(188));
  }
  function U(t) {
    var l = t.alternate;
    if (!l) {
      if (l = T(t), l === null) throw Error(o(188));
      return l !== t ? null : t;
    }
    for (var e = t, a = l; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return M(u), t;
          if (n === a) return M(u), l;
          n = n.sibling;
        }
        throw Error(o(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var i = !1, f = u.child; f; ) {
          if (f === e) {
            i = !0, e = u, a = n;
            break;
          }
          if (f === a) {
            i = !0, a = u, e = n;
            break;
          }
          f = f.sibling;
        }
        if (!i) {
          for (f = n.child; f; ) {
            if (f === e) {
              i = !0, e = n, a = u;
              break;
            }
            if (f === a) {
              i = !0, a = n, e = u;
              break;
            }
            f = f.sibling;
          }
          if (!i) throw Error(o(189));
        }
      }
      if (e.alternate !== a) throw Error(o(190));
    }
    if (e.tag !== 3) throw Error(o(188));
    return e.stateNode.current === e ? t : l;
  }
  function z(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t;
    for (t = t.child; t !== null; ) {
      if (l = z(t), l !== null) return l;
      t = t.sibling;
    }
    return null;
  }
  function b(t, l, e, a, u, n) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && e(t, a, u, n) || (t.tag !== 22 || t.memoizedState === null) && (l || t.tag !== 5 && t.tag !== 27) && b(
        t.child,
        l,
        e,
        a,
        u,
        n
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function H(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function Y(t) {
    var l = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (l = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return l;
  }
  function lt(t) {
    var l = [null, null], e = H(t);
    return e === null || q(
      l,
      t,
      e.child,
      { foundSelf: !1 }
    ), l;
  }
  function q(t, l, e, a) {
    for (; e !== null; ) {
      if (e === l) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return t[1] = e, !0;
        t[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && q(
        t,
        l,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function K(t) {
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
  var yt = null, Tt = null;
  function gt(t, l, e) {
    return t === e ? !0 : t === l ? (yt = t, !0) : !1;
  }
  function Yt(t, l, e) {
    return t === e ? (Tt = t, !1) : t === l ? (Tt !== null && (yt = t), !0) : !1;
  }
  function Gt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function ll(t, l, e) {
    for (var a = 0, u = t; u; u = e(u)) a++;
    u = 0;
    for (var n = l; n; n = e(n)) u++;
    for (; 0 < a - u; ) t = e(t), a--;
    for (; 0 < u - a; ) l = e(l), u--;
    for (; a--; ) {
      if (t === l || l !== null && t === l.alternate)
        return t;
      t = e(t), l = e(l);
    }
    return null;
  }
  var W = Object.assign, et = Symbol.for("react.element"), Nl = Symbol.for("react.transitional.element"), al = Symbol.for("react.portal"), G = Symbol.for("react.fragment"), st = Symbol.for("react.strict_mode"), Kt = Symbol.for("react.profiler"), zl = Symbol.for("react.consumer"), Ct = Symbol.for("react.context"), j = Symbol.for("react.forward_ref"), J = Symbol.for("react.suspense"), k = Symbol.for("react.suspense_list"), _t = Symbol.for("react.memo"), vt = Symbol.for("react.lazy"), ql = Symbol.for("react.activity"), ae = Symbol.for("react.legacy_hidden"), Pe = Symbol.for("react.memo_cache_sentinel"), v = Symbol.for("react.view_transition"), D = Symbol.for("react.recoverable"), Q = Symbol.iterator;
  function V(t) {
    return t === null || typeof t != "object" ? null : (t = Q && t[Q] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var ft = Symbol.for("react.client.reference");
  function ot(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === ft ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case G:
        return "Fragment";
      case Kt:
        return "Profiler";
      case st:
        return "StrictMode";
      case J:
        return "Suspense";
      case k:
        return "SuspenseList";
      case ql:
        return "Activity";
      case v:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case al:
          return "Portal";
        case Ct:
          return t.displayName || "Context";
        case zl:
          return (t._context.displayName || "Context") + ".Consumer";
        case j:
          var l = t.render;
          return t = t.displayName, t || (t = l.displayName || l.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case _t:
          return l = t.displayName || null, l !== null ? l : ot(t.type) || "Memo";
        case vt:
          l = t._payload, t = t._init;
          try {
            return ot(t(l));
          } catch {
          }
      }
    return null;
  }
  var dt = Array.isArray, L = S.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $ = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ue = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ki = [], Na = -1;
  function Vl(t) {
    return { current: t };
  }
  function Jt(t) {
    0 > Na || (t.current = Ki[Na], Ki[Na] = null, Na--);
  }
  function Nt(t, l) {
    Na++, Ki[Na] = t.current, t.current = l;
  }
  var Zl = Vl(null), yu = Vl(null), pe = Vl(null), vn = Vl(null);
  function hn(t, l) {
    switch (Nt(pe, l), Nt(yu, t), Nt(Zl, null), l.nodeType) {
      case 9:
      case 11:
        t = (t = l.documentElement) && (t = t.namespaceURI) ? _m(t) : 0;
        break;
      default:
        if (t = l.tagName, l = l.namespaceURI)
          l = _m(l), t = xm(l, t);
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
    Jt(Zl), Nt(Zl, t);
  }
  function za() {
    Jt(Zl), Jt(yu), Jt(pe);
  }
  function Ji(t) {
    var l = t.memoizedState;
    l !== null && (mu._currentValue = l.memoizedState, Nt(vn, t)), l = Zl.current;
    var e = xm(l, t.type);
    l !== e && (Nt(yu, t), Nt(Zl, e));
  }
  function yn(t) {
    yu.current === t && (Jt(Zl), Jt(yu)), vn.current === t && (Jt(vn), mu._currentValue = ue);
  }
  var ki, Vo;
  function Te(t) {
    if (ki === void 0)
      try {
        throw Error();
      } catch (e) {
        var l = e.stack.trim().match(/\n( *(at )?)/);
        ki = l && l[1] || "", Vo = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ki + t + Vo;
  }
  var $i = !1;
  function Fi(t, l) {
    if (!t || $i) return "";
    $i = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (l) {
              var N = function() {
                throw Error();
              };
              if (Object.defineProperty(N.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(N, []);
                } catch (R) {
                  var h = R;
                }
                Reflect.construct(t, [], N);
              } else {
                try {
                  N.call();
                } catch (R) {
                  h = R;
                }
                N = !1;
                try {
                  var p = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), N = !0, new t();
                } finally {
                  N && (p !== void 0 ? Object.defineProperty(t.prototype, "props", p) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (R) {
                h = R;
              }
              (N = t()) && typeof N.catch == "function" && N.catch(function() {
              });
            }
          } catch (R) {
            if (R && h && typeof R.stack == "string")
              return [R.stack, h.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), i = n[0], f = n[1];
      if (i && f) {
        var s = i.split(`
`), g = f.split(`
`);
        for (u = a = 0; a < s.length && !s[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < g.length && !g[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === s.length || u === g.length)
          for (a = s.length - 1, u = g.length - 1; 1 <= a && 0 <= u && s[a] !== g[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (s[a] !== g[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || s[a] !== g[u]) {
                  var _ = `
` + s[a].replace(" at new ", " at ");
                  return t.displayName && _.includes("<anonymous>") && (_ = _.replace("<anonymous>", t.displayName)), _;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      $i = !1, Error.prepareStackTrace = e;
    }
    return (e = t ? t.displayName || t.name : "") ? Te(e) : "";
  }
  function Rv(t, l) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Te(t.type);
      case 16:
        return Te("Lazy");
      case 13:
        return t.child !== l && l !== null ? Te("Suspense Fallback") : Te("Suspense");
      case 19:
        return Te("SuspenseList");
      case 0:
      case 15:
        return Fi(t.type, !1);
      case 11:
        return Fi(t.type.render, !1);
      case 1:
        return Fi(t.type, !0);
      case 31:
        return Te("Activity");
      case 30:
        return Te("ViewTransition");
      default:
        return "";
    }
  }
  function Zo(t) {
    try {
      var l = "", e = null;
      do
        l += Rv(t, e), e = t, t = t.return;
      while (t);
      return l;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Wi = Object.prototype.hasOwnProperty, Ii = c.unstable_scheduleCallback, Pi = c.unstable_cancelCallback, Uv = c.unstable_shouldYield, Hv = c.unstable_requestPaint, vl = c.unstable_now, jv = c.unstable_getCurrentPriorityLevel, Ko = c.unstable_ImmediatePriority, Jo = c.unstable_UserBlockingPriority, gn = c.unstable_NormalPriority, Bv = c.unstable_LowPriority, ko = c.unstable_IdlePriority, qv = c.log, wv = c.unstable_setDisableYieldValue, gu = null, hl = null;
  function _e(t) {
    if (typeof qv == "function" && wv(t), hl && typeof hl.setStrictMode == "function")
      try {
        hl.setStrictMode(gu, t);
      } catch {
      }
  }
  var yl = Math.clz32 ? Math.clz32 : Lv, Yv = Math.log, Gv = Math.LN2;
  function Lv(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Yv(t) / Gv | 0) | 0;
  }
  var Sn = 256, bn = 262144, En = 4194304;
  function ta(t) {
    var l = t & 42;
    if (l !== 0) return l;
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
  function pn(t, l, e) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~n, a !== 0 ? u = ta(a) : (i &= f, i !== 0 ? u = ta(i) : e || (e = f & ~t, e !== 0 && (u = ta(e))))) : (f = a & ~n, f !== 0 ? u = ta(f) : i !== 0 ? u = ta(i) : e || (e = a & ~t, e !== 0 && (u = ta(e)))), u === 0 ? 0 : l !== 0 && l !== u && (l & n) === 0 && (n = u & -u, e = l & -l, n >= e || n === 32 && (e & 4194048) !== 0) ? l : u;
  }
  function Su(t, l) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
  }
  function $o(t, l) {
    (l & 8) !== 0 && (l |= l & 32);
    var e = t.entangledLanes;
    if (e !== 0)
      for (t = t.entanglements, e &= l; 0 < e; ) {
        var a = 31 - yl(e), u = 1 << a;
        l |= t[a], e &= ~u;
      }
    return l;
  }
  function Xv(t, l) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return l + 250;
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
        return l + 5e3;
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
  function Fo() {
    var t = En;
    return En <<= 1, (En & 62914560) === 0 && (En = 4194304), t;
  }
  function tc(t) {
    for (var l = [], e = 0; 31 > e; e++) l.push(t);
    return l;
  }
  function bu(t, l) {
    t.pendingLanes |= l, l !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Qv(t, l, e, a, u, n) {
    var i = t.pendingLanes;
    t.pendingLanes = e, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= e, t.entangledLanes &= e, t.errorRecoveryDisabledLanes &= e, t.shellSuspendCounter = 0;
    var f = t.entanglements, s = t.expirationTimes, g = t.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var _ = 31 - yl(e), N = 1 << _;
      f[_] = 0, s[_] = -1;
      var h = g[_];
      if (h !== null)
        for (g[_] = null, _ = 0; _ < h.length; _++) {
          var p = h[_];
          p !== null && (p.lane &= -536870913);
        }
      e &= ~N;
    }
    a !== 0 && Wo(t, a, 0), n !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= n & ~(i & ~l));
  }
  function Wo(t, l, e) {
    t.pendingLanes |= l, t.suspendedLanes &= ~l;
    var a = 31 - yl(l);
    t.entangledLanes |= l, t.entanglements[a] = t.entanglements[a] | 1073741824 | e & 261930;
  }
  function Io(t, l) {
    var e = t.entangledLanes |= l;
    for (t = t.entanglements; e; ) {
      var a = 31 - yl(e), u = 1 << a;
      u & l | t[a] & l && (t[a] |= l), e &= ~u;
    }
  }
  function Po(t, l) {
    var e = l & -l;
    return e = (e & 42) !== 0 ? 1 : lc(e), (e & (t.suspendedLanes | l)) !== 0 ? 0 : e;
  }
  function lc(t) {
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
  function ec(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function tr() {
    var t = $.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : cv(t.type));
  }
  function lr(t, l) {
    var e = $.p;
    try {
      return $.p = t, l();
    } finally {
      $.p = e;
    }
  }
  var ne = Math.random().toString(36).slice(2), kt = "__reactFiber$" + ne, fl = "__reactProps$" + ne, Aa = "__reactContainer$" + ne, er = "__reactEvents$" + ne, Vv = "__reactListeners$" + ne, Zv = "__reactHandles$" + ne, ar = "__reactResources$" + ne, Eu = "__reactMarker$" + ne, Tn = "__reactLoad$" + ne;
  function _n(t) {
    delete t[kt], delete t[fl], delete t[Vv], delete t[Zv];
  }
  function la(t) {
    var l;
    if (l = t[kt]) return l;
    for (var e = t.parentNode; e; ) {
      if (l = e[Aa] || e[kt]) {
        if (e = l.alternate, l.child !== null || e !== null && e.child !== null)
          for (t = Lm(t); t !== null; ) {
            if (e = t[kt]) return e;
            t = Lm(t);
          }
        return l;
      }
      t = e, e = t.parentNode;
    }
    return null;
  }
  function Oa(t) {
    if (t = t[kt] || t[Aa]) {
      var l = t.tag;
      if (l === 5 || l === 6 || l === 13 || l === 31 || l === 26 || l === 27 || l === 3)
        return t;
    }
    return null;
  }
  function pu(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Da(t) {
    var l = t[ar];
    return l || (l = t[ar] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), l;
  }
  function Xt(t) {
    t[Eu] = !0;
  }
  function ur(t) {
    t[Tn] = void 0;
  }
  var nr = /* @__PURE__ */ new Set(), ir = {};
  function ea(t, l) {
    Ca(t, l), Ca(t + "Capture", l);
  }
  function Ca(t, l) {
    for (ir[t] = l, t = 0; t < l.length; t++)
      nr.add(l[t]);
  }
  var Kv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), cr = {}, fr = {};
  function Jv(t) {
    return Wi.call(fr, t) ? !0 : Wi.call(cr, t) ? !1 : Kv.test(t) ? fr[t] = !0 : (cr[t] = !0, !1);
  }
  var rt = !1;
  function or() {
    var t = rt;
    return rt = !1, t;
  }
  function xn(t, l, e) {
    if (Jv(l))
      if (e === null) t.removeAttribute(l);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(l);
            return;
          case "boolean":
            var a = l.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(l);
              return;
            }
        }
        t.setAttribute(l, e);
      }
  }
  function Nn(t, l, e) {
    if (e === null) t.removeAttribute(l);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttribute(l, e);
    }
  }
  function ie(t, l, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttributeNS(l, e, a);
    }
  }
  function gl(t) {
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
  function rr(t) {
    var l = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (l === "checkbox" || l === "radio");
  }
  function kv(t, l, e) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      l
    );
    if (!t.hasOwnProperty(l) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(t, l, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(t, l, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[l];
        }
      };
    }
  }
  function ac(t) {
    if (!t._valueTracker) {
      var l = rr(t) ? "checked" : "value";
      t._valueTracker = kv(
        t,
        l,
        "" + t[l]
      );
    }
  }
  function sr(t) {
    if (!t) return !1;
    var l = t._valueTracker;
    if (!l) return !0;
    var e = l.getValue(), a = "";
    return t && (a = rr(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== e ? (l.setValue(t), !0) : !1;
  }
  var $v = /[\n"\\]/g;
  function Al(t) {
    return t.replace(
      $v,
      function(l) {
        return "\\" + l.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function uc(t, l, e, a, u, n, i, f) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), l != null ? i === "number" ? (l === 0 && t.value === "" || t.value != l) && (t.value = "" + gl(l)) : t.value !== "" + gl(l) && (t.value = "" + gl(l)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), l != null ? i === "number" && t.value == l ? nc(t, gl(t.value)) : nc(t, gl(l)) : e != null ? nc(t, gl(e)) : a != null && t.removeAttribute("value"), u == null && n != null && (t.defaultChecked = !!n), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.name = "" + gl(f) : t.removeAttribute("name");
  }
  function dr(t, l, e, a, u, n, i, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (t.type = n), l != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || l != null)) {
        ac(t);
        return;
      }
      e = e != null ? "" + gl(e) : "", l = l != null ? "" + gl(l) : e, f || l === t.value || (t.value = l), t.defaultValue = l;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = f ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), ac(t);
  }
  function nc(t, l) {
    t.defaultValue !== "" + l && (t.defaultValue = "" + l);
  }
  function Ma(t, l, e, a) {
    if (t = t.options, l) {
      l = {};
      for (var u = 0; u < e.length; u++)
        l["$" + e[u]] = !0;
      for (e = 0; e < t.length; e++)
        u = l.hasOwnProperty("$" + t[e].value), t[e].selected !== u && (t[e].selected = u), u && a && (t[e].defaultSelected = !0);
    } else {
      for (e = "" + gl(e), l = null, u = 0; u < t.length; u++) {
        if (t[u].value === e) {
          t[u].selected = !0, a && (t[u].defaultSelected = !0);
          return;
        }
        l !== null || t[u].disabled || (l = t[u]);
      }
      l !== null && (l.selected = !0);
    }
  }
  function mr(t, l, e) {
    if (l != null && (l = "" + gl(l), l !== t.value && (t.value = l), e == null)) {
      t.defaultValue !== l && (t.defaultValue = l);
      return;
    }
    t.defaultValue = e != null ? "" + gl(e) : "";
  }
  function vr(t, l, e, a) {
    if (l == null) {
      if (a != null) {
        if (e != null) throw Error(o(92));
        if (dt(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), l = e;
    }
    e = gl(l), t.defaultValue = e, a = t.textContent, a === e && a !== "" && a !== null && (t.value = a), ac(t);
  }
  function Ra(t, l) {
    if (l) {
      var e = t.firstChild;
      if (e && e === t.lastChild && e.nodeType === 3) {
        e.nodeValue = l;
        return;
      }
    }
    t.textContent = l;
  }
  var Fv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function hr(t, l, e) {
    var a = l.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "" : a ? t.setProperty(l, e) : typeof e != "number" || e === 0 || Fv.has(l) ? l === "float" ? t.cssFloat = e : t[l] = ("" + e).trim() : t[l] = e + "px";
  }
  function yr(t, l, e) {
    if (l != null && typeof l != "object")
      throw Error(o(62));
    if (t = t.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || l != null && l.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", rt = !0);
      for (var u in l)
        a = l[u], l.hasOwnProperty(u) && e[u] !== a && (hr(t, u, a), rt = !0);
    } else
      for (var n in l)
        l.hasOwnProperty(n) && hr(t, n, l[n]);
  }
  function ic(t) {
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
  var Wv = /* @__PURE__ */ new Map([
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
  ]), Iv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function zn(t) {
    return Iv.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Kl() {
  }
  var cc = null;
  function fc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ua = null, Ha = null;
  function gr(t) {
    var l = Oa(t);
    if (l && (t = l.stateNode)) {
      var e = t[fl] || null;
      t: switch (t = l.stateNode, l.type) {
        case "input":
          if (uc(
            t,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), l = e.name, e.type === "radio" && l != null) {
            for (e = t; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + Al(
                "" + l
              ) + '"][type="radio"]'
            ), l = 0; l < e.length; l++) {
              var a = e[l];
              if (a !== t && a.form === t.form) {
                var u = a[fl] || null;
                if (!u) throw Error(o(90));
                uc(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (l = 0; l < e.length; l++)
              a = e[l], a.form === t.form && sr(a);
          }
          break t;
        case "textarea":
          mr(t, e.value, e.defaultValue);
          break t;
        case "select":
          l = e.value, l != null && Ma(t, !!e.multiple, l, !1);
      }
    }
  }
  var oc = !1;
  function Sr(t, l, e) {
    if (oc) return t(l, e);
    oc = !0;
    try {
      var a = t(l);
      return a;
    } finally {
      if (oc = !1, (Ua !== null || Ha !== null) && (zi(), Ua && (l = Ua, t = Ha, Ha = Ua = null, gr(l), t)))
        for (l = 0; l < t.length; l++) gr(t[l]);
    }
  }
  function Tu(t, l) {
    var e = t.stateNode;
    if (e === null) return null;
    var a = e[fl] || null;
    if (a === null) return null;
    e = a[l];
    t: switch (l) {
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
    if (e && typeof e != "function")
      throw Error(
        o(231, l, typeof e)
      );
    return e;
  }
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), rc = !1;
  if (ce)
    try {
      var _u = {};
      Object.defineProperty(_u, "passive", {
        get: function() {
          rc = !0;
        }
      }), window.addEventListener("test", _u, _u), window.removeEventListener("test", _u, _u);
    } catch {
      rc = !1;
    }
  var xe = null, sc = null, An = null;
  function br() {
    if (An) return An;
    var t, l = sc, e = l.length, a, u = "value" in xe ? xe.value : xe.textContent, n = u.length;
    for (t = 0; t < e && l[t] === u[t]; t++) ;
    var i = e - t;
    for (a = 1; a <= i && l[e - a] === u[n - a]; a++) ;
    return An = u.slice(t, 1 < a ? 1 - a : void 0);
  }
  function On(t) {
    var l = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && l === 13 && (t = 13)) : t = l, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Dn() {
    return !0;
  }
  function Er() {
    return !1;
  }
  function ul(t) {
    function l(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var f in t)
        t.hasOwnProperty(f) && (e = t[f], this[f] = e ? e(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Dn : Er, this.isPropagationStopped = Er, this;
    }
    return W(l.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Dn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Dn);
      },
      persist: function() {
      },
      isPersistent: Dn
    }), l;
  }
  var Ne = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Cn = ul(Ne), xu = W({}, Ne, { view: 0, detail: 0 }), Pv = ul(xu), dc, mc, Nu, Mn = W({}, xu, {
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
    getModifierState: hc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Nu && (Nu && t.type === "mousemove" ? (dc = t.screenX - Nu.screenX, mc = t.screenY - Nu.screenY) : mc = dc = 0, Nu = t), dc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : mc;
    }
  }), pr = ul(Mn), t0 = W({}, Mn, { dataTransfer: 0 }), l0 = ul(t0), e0 = W({}, xu, { relatedTarget: 0 }), vc = ul(e0), a0 = W({}, Ne, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), u0 = ul(a0), n0 = W({}, Ne, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), i0 = ul(n0), c0 = W({}, Ne, { data: 0 }), Tr = ul(c0), f0 = {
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
  }, o0 = {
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
  }, r0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function s0(t) {
    var l = this.nativeEvent;
    return l.getModifierState ? l.getModifierState(t) : (t = r0[t]) ? !!l[t] : !1;
  }
  function hc() {
    return s0;
  }
  var d0 = W({}, xu, {
    key: function(t) {
      if (t.key) {
        var l = f0[t.key] || t.key;
        if (l !== "Unidentified") return l;
      }
      return t.type === "keypress" ? (t = On(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? o0[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: hc,
    charCode: function(t) {
      return t.type === "keypress" ? On(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? On(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), m0 = ul(d0), v0 = W({}, Mn, {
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
  }), _r = ul(v0), h0 = W({}, Ne, { submitter: 0 }), y0 = ul(h0), g0 = W({}, xu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: hc
  }), S0 = ul(g0), b0 = W({}, Ne, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), E0 = ul(b0), p0 = W({}, Mn, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), T0 = ul(p0), _0 = W({}, Ne, {
    newState: 0,
    oldState: 0,
    source: 0
  }), x0 = ul(_0), N0 = [9, 13, 27, 32], yc = ce && "CompositionEvent" in window, zu = null;
  ce && "documentMode" in document && (zu = document.documentMode);
  var z0 = ce && "TextEvent" in window && !zu, xr = ce && (!yc || zu && 8 < zu && 11 >= zu), Nr = " ", zr = !1;
  function Ar(t, l) {
    switch (t) {
      case "keyup":
        return N0.indexOf(l.keyCode) !== -1;
      case "keydown":
        return l.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Or(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var ja = !1;
  function A0(t, l) {
    switch (t) {
      case "compositionend":
        return Or(l);
      case "keypress":
        return l.which !== 32 ? null : (zr = !0, Nr);
      case "textInput":
        return t = l.data, t === Nr && zr ? null : t;
      default:
        return null;
    }
  }
  function O0(t, l) {
    if (ja)
      return t === "compositionend" || !yc && Ar(t, l) ? (t = br(), An = sc = xe = null, ja = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(l.ctrlKey || l.altKey || l.metaKey) || l.ctrlKey && l.altKey) {
          if (l.char && 1 < l.char.length)
            return l.char;
          if (l.which) return String.fromCharCode(l.which);
        }
        return null;
      case "compositionend":
        return xr && l.locale !== "ko" ? null : l.data;
      default:
        return null;
    }
  }
  var D0 = {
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
  function Dr(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l === "input" ? !!D0[t.type] : l === "textarea";
  }
  function Cr(t, l, e, a) {
    Ua ? Ha ? Ha.push(a) : Ha = [a] : Ua = a, l = Ri(l, "onChange"), 0 < l.length && (e = new Cn(
      "onChange",
      "change",
      null,
      e,
      a
    ), t.push({ event: e, listeners: l }));
  }
  var Au = null, Ou = null;
  function C0(t) {
    gm(t, 0);
  }
  function Rn(t) {
    var l = pu(t);
    if (sr(l)) return t;
  }
  function Mr(t, l) {
    if (t === "change") return l;
  }
  var Rr = !1;
  if (ce) {
    var gc;
    if (ce) {
      var Sc = "oninput" in document;
      if (!Sc) {
        var Ur = document.createElement("div");
        Ur.setAttribute("oninput", "return;"), Sc = typeof Ur.oninput == "function";
      }
      gc = Sc;
    } else gc = !1;
    Rr = gc && (!document.documentMode || 9 < document.documentMode);
  }
  function Hr() {
    Au && (Au.detachEvent("onpropertychange", jr), Ou = Au = null);
  }
  function jr(t) {
    if (t.propertyName === "value" && Rn(Ou)) {
      var l = [];
      Cr(
        l,
        Ou,
        t,
        fc(t)
      ), Sr(C0, l);
    }
  }
  function M0(t, l, e) {
    t === "focusin" ? (Hr(), Au = l, Ou = e, Au.attachEvent("onpropertychange", jr)) : t === "focusout" && Hr();
  }
  function R0(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Rn(Ou);
  }
  function U0(t, l) {
    if (t === "click") return Rn(l);
  }
  function H0(t, l) {
    if (t === "input" || t === "change")
      return Rn(l);
  }
  function j0(t, l) {
    return t === l && (t !== 0 || 1 / t === 1 / l) || t !== t && l !== l;
  }
  var Sl = typeof Object.is == "function" ? Object.is : j0;
  function Du(t, l) {
    if (Sl(t, l)) return !0;
    if (typeof t != "object" || t === null || typeof l != "object" || l === null)
      return !1;
    var e = Object.keys(t), a = Object.keys(l);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Wi.call(l, u) || !Sl(t[u], l[u]))
        return !1;
    }
    return !0;
  }
  function bc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Br(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function qr(t, l) {
    var e = Br(t);
    t = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = t + e.textContent.length, t <= l && a >= l)
          return { node: e, offset: l - t };
        t = a;
      }
      t: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break t;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = Br(e);
    }
  }
  function wr(t, l) {
    return t && l ? t === l ? !0 : t && t.nodeType === 3 ? !1 : l && l.nodeType === 3 ? wr(t, l.parentNode) : "contains" in t ? t.contains(l) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(l) & 16) : !1 : !1;
  }
  function Yr(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var l = bc(t.document); l instanceof t.HTMLIFrameElement; ) {
      try {
        var e = typeof l.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) t = l.contentWindow;
      else break;
      l = bc(t.document);
    }
    return l;
  }
  function Ec(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l && (l === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || l === "textarea" || t.contentEditable === "true");
  }
  var B0 = ce && "documentMode" in document && 11 >= document.documentMode, Ba = null, pc = null, Cu = null, Tc = !1;
  function Gr(t, l, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    Tc || Ba == null || Ba !== bc(a) || (a = Ba, "selectionStart" in a && Ec(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Cu && Du(Cu, a) || (Cu = a, a = Ri(pc, "onSelect"), 0 < a.length && (l = new Cn(
      "onSelect",
      "select",
      null,
      l,
      e
    ), t.push({ event: l, listeners: a }), l.target = Ba)));
  }
  function aa(t, l) {
    var e = {};
    return e[t.toLowerCase()] = l.toLowerCase(), e["Webkit" + t] = "webkit" + l, e["Moz" + t] = "moz" + l, e;
  }
  var qa = {
    animationend: aa("Animation", "AnimationEnd"),
    animationiteration: aa("Animation", "AnimationIteration"),
    animationstart: aa("Animation", "AnimationStart"),
    transitionrun: aa("Transition", "TransitionRun"),
    transitionstart: aa("Transition", "TransitionStart"),
    transitioncancel: aa("Transition", "TransitionCancel"),
    transitionend: aa("Transition", "TransitionEnd")
  }, _c = {}, Lr = {};
  ce && (Lr = document.createElement("div").style, "AnimationEvent" in window || (delete qa.animationend.animation, delete qa.animationiteration.animation, delete qa.animationstart.animation), "TransitionEvent" in window || delete qa.transitionend.transition);
  function ua(t) {
    if (_c[t]) return _c[t];
    if (!qa[t]) return t;
    var l = qa[t], e;
    for (e in l)
      if (l.hasOwnProperty(e) && e in Lr)
        return _c[t] = l[e];
    return t;
  }
  var Xr = ua("animationend"), Qr = ua("animationiteration"), Vr = ua("animationstart"), q0 = ua("transitionrun"), w0 = ua("transitionstart"), Y0 = ua("transitioncancel"), Zr = ua("transitionend"), Kr = /* @__PURE__ */ new Map(), xc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  xc.push("scrollEnd");
  function wl(t, l) {
    Kr.set(t, l), ea(l, [t]);
  }
  var G0 = 0;
  function fe(t, l) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (l.autoName !== null) return l.autoName;
    t = Xl.identifierPrefix;
    var e = G0++;
    return t = "_" + t + "t_" + e.toString(32) + "_", l.autoName = t;
  }
  function Jr(t) {
    if (t == null || typeof t == "string")
      return t;
    var l = null, e = au;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = t[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          l = l == null ? u : l + (" " + u);
        }
      }
    return l ?? t.default;
  }
  function oe(t, l) {
    return t = Jr(t), l = Jr(l), l == null ? t === "auto" ? null : t : l === "auto" ? null : l;
  }
  var Un = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var l = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(l)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Ol = [], wa = 0, Nc = 0;
  function Hn() {
    for (var t = wa, l = Nc = wa = 0; l < t; ) {
      var e = Ol[l];
      Ol[l++] = null;
      var a = Ol[l];
      Ol[l++] = null;
      var u = Ol[l];
      Ol[l++] = null;
      var n = Ol[l];
      if (Ol[l++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && kr(e, u, n);
    }
  }
  function jn(t, l, e, a) {
    Ol[wa++] = t, Ol[wa++] = l, Ol[wa++] = e, Ol[wa++] = a, Nc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function zc(t, l, e, a) {
    return jn(t, l, e, a), Bn(t);
  }
  function na(t, l) {
    return jn(t, null, null, l), Bn(t);
  }
  function kr(t, l, e) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = t.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (t = n.stateNode, t === null || t._visibility & 1 || (u = !0)), t = n, n = n.return;
    return t.tag === 3 ? (n = t.stateNode, u && l !== null && (u = 31 - yl(e), t = n.hiddenUpdates, a = t[u], a === null ? t[u] = [l] : a.push(l), l.lane = e | 536870912), n) : null;
  }
  function Bn(t) {
    if (50 < Iu)
      throw Iu = 0, Ni = null, Error(o(185));
    for (var l = t.return; l !== null; )
      t = l, l = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ya = {};
  function L0(t, l, e, a) {
    this.tag = t, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = l, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ol(t, l, e, a) {
    return new L0(t, l, e, a);
  }
  function Ac(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function re(t, l) {
    var e = t.alternate;
    return e === null ? (e = ol(
      t.tag,
      l,
      t.key,
      t.mode
    ), e.elementType = t.elementType, e.type = t.type, e.stateNode = t.stateNode, e.alternate = t, t.alternate = e) : (e.pendingProps = l, e.type = t.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = t.flags & 1206910976, e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, l = t.dependencies, e.dependencies = l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }, e.sibling = t.sibling, e.index = t.index, e.ref = t.ref, e.refCleanup = t.refCleanup, e;
  }
  function $r(t, l) {
    t.flags &= 1206910978;
    var e = t.alternate;
    return e === null ? (t.childLanes = 0, t.lanes = l, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, t.type = e.type, l = e.dependencies, t.dependencies = l === null ? null : {
      lanes: l.lanes,
      firstContext: l.firstContext
    }), t;
  }
  function qn(t, l, e, a, u, n) {
    var i = 0;
    if (a = t, typeof a == "function") Ac(a) && (i = 1);
    else if (typeof a == "string")
      i = hy(
        t,
        e,
        Zl.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case ql:
          return t = ol(31, e, l, u), t.elementType = ql, t.lanes = n, t;
        case G:
          return ia(e.children, u, n, l);
        case st:
          i = 8, u |= 24;
          break;
        case Kt:
          return t = ol(12, e, l, u | 2), t.elementType = Kt, t.lanes = n, t;
        case J:
          return t = ol(13, e, l, u), t.elementType = J, t.lanes = n, t;
        case k:
          return t = ol(19, e, l, u), t.elementType = k, t.lanes = n, t;
        case ae:
        case v:
          return t = u | 32, t = ol(30, e, l, t), t.elementType = v, t.lanes = n, t.stateNode = {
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
              case zl:
                i = 9;
                break t;
              case j:
                i = 11;
                break t;
              case _t:
                i = 14;
                break t;
              case vt:
                i = 16, a = null;
                break t;
            }
          i = 29, e = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return l = ol(i, e, l, u), l.elementType = t, l.type = a, l.lanes = n, l;
  }
  function ia(t, l, e, a) {
    return t = ol(7, t, a, l), t.lanes = e, t;
  }
  function Oc(t, l, e) {
    return t = ol(6, t, null, l), t.lanes = e, t;
  }
  function Fr(t) {
    var l = ol(18, null, null, 0);
    return l.stateNode = t, l;
  }
  function Dc(t, l, e) {
    return l = ol(
      4,
      t.children !== null ? t.children : [],
      t.key,
      l
    ), l.lanes = e, l.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, l;
  }
  var Wr = /* @__PURE__ */ new WeakMap();
  function Dl(t, l) {
    if (typeof t == "object" && t !== null) {
      var e = Wr.get(t);
      return e !== void 0 ? e : (l = {
        value: t,
        source: l,
        stack: Zo(l)
      }, Wr.set(t, l), l);
    }
    return {
      value: t,
      source: l,
      stack: Zo(l)
    };
  }
  var Ga = [], La = 0, wn = null, Mu = 0, Cl = [], Ml = 0, ze = null, Jl = 1, kl = "";
  function se(t, l) {
    Ga[La++] = Mu, Ga[La++] = wn, wn = t, Mu = l;
  }
  function Ir(t, l, e) {
    Cl[Ml++] = Jl, Cl[Ml++] = kl, Cl[Ml++] = ze, ze = t;
    var a = Jl;
    t = kl;
    var u = 32 - yl(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - yl(l) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, Jl = 1 << 32 - yl(l) + u | e << u | a, kl = n + t;
    } else
      Jl = 1 << n | e << u | a, kl = t;
  }
  function Yn(t) {
    t.return !== null && (se(t, 1), Ir(t, 1, 0));
  }
  function Cc(t) {
    for (; t === wn; )
      wn = Ga[--La], Ga[La] = null, Mu = Ga[--La], Ga[La] = null;
    for (; t === ze; )
      ze = Cl[--Ml], Cl[Ml] = null, kl = Cl[--Ml], Cl[Ml] = null, Jl = Cl[--Ml], Cl[Ml] = null;
  }
  function Pr(t, l) {
    Cl[Ml++] = Jl, Cl[Ml++] = kl, Cl[Ml++] = ze, Jl = l.id, kl = l.overflow, ze = t;
  }
  var Qt = null, zt = null, tt = !1, Ae = null, Rl = !1, Mc = Error(o(519));
  function Oe(t) {
    var l = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ru(Dl(l, t)), Mc;
  }
  function ts(t) {
    var l = t.stateNode, e = t.type, a = t.memoizedProps;
    switch (l[kt] = t, l[fl] = a, e) {
      case "dialog":
        ut("cancel", l), ut("close", l);
        break;
      case "iframe":
      case "object":
      case "embed":
        ut("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < tn.length; e++)
          ut(tn[e], l);
        break;
      case "source":
        ut("error", l);
        break;
      case "img":
      case "image":
      case "link":
        ut("error", l), ut("load", l);
        break;
      case "details":
        ut("toggle", l);
        break;
      case "input":
        ut("invalid", l), dr(
          l,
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
        ut("invalid", l);
        break;
      case "textarea":
        ut("invalid", l), vr(l, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || l.textContent === "" + e || a.suppressHydrationWarning === !0 || pm(l.textContent, e) ? (a.popover != null && (ut("beforetoggle", l), ut("toggle", l)), a.onScroll != null && ut("scroll", l), a.onScrollEnd != null && ut("scrollend", l), a.onClick != null && (l.onclick = Kl), l = !0) : l = !1, l || Oe(t, !0);
  }
  function Gn(t) {
    for (Qt = t.return; Qt; )
      switch (Qt.tag) {
        case 5:
        case 31:
        case 13:
          Rl = !1;
          return;
        case 27:
        case 3:
          Rl = !0;
          return;
        default:
          Qt = Qt.return;
      }
  }
  function Xa(t) {
    if (t !== Qt) return !1;
    if (!tt) return Gn(t), tt = !0, !1;
    var l = t.tag, e;
    if ((e = l !== 3 && l !== 27) && ((e = l === 5) && (e = t.type, e = !(e !== "form" && e !== "button") || fo(t.type, t.memoizedProps)), e = !e), e && zt && Oe(t), Gn(t), l === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      zt = Gm(t);
    } else if (l === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      zt = Gm(t);
    } else
      l === 27 ? (l = zt, Ve(t.type) ? (t = So, So = null, zt = t) : zt = l) : zt = Qt ? Hl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ca() {
    zt = Qt = null, tt = !1;
  }
  function Rc() {
    var t = Ae;
    return t !== null && (dl === null ? dl = t : dl.push.apply(
      dl,
      t
    ), Ae = null), t;
  }
  function Ru(t) {
    Ae === null ? Ae = [t] : Ae.push(t);
  }
  var Uc = Vl(null), fa = null, de = null;
  function De(t, l, e) {
    Nt(Uc, l._currentValue), l._currentValue = e;
  }
  function me(t) {
    t._currentValue = Uc.current, Jt(Uc);
  }
  function Ln(t, l, e) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & l) !== l ? (t.childLanes |= l, a !== null && (a.childLanes |= l)) : a !== null && (a.childLanes & l) !== l && (a.childLanes |= l), t === e) break;
      t = t.return;
    }
  }
  function Hc(t, l, e, a) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        t: for (; n !== null; ) {
          var f = n;
          n = u;
          for (var s = 0; s < l.length; s++)
            if (f.context === l[s]) {
              n.lanes |= e, f = n.alternate, f !== null && (f.lanes |= e), Ln(
                n.return,
                e,
                t
              ), a || (i = null);
              break t;
            }
          n = f.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(o(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Ln(i, e, t), i = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, i = u.alternate, i !== null && (i.lanes |= e), Ln(
          u.return,
          e,
          t
        ), i = u.child, i = i !== null ? i.sibling : null) : i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function oa(t, l, e, a) {
    t = null;
    for (var u = l, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(o(387));
        if (i = i.memoizedProps, i !== null) {
          var f = u.type;
          Sl(u.pendingProps.value, i.value) || (t !== null ? t.push(f) : t = [f]);
        }
      } else if (u === vn.current) {
        if (i = u.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(mu) : t = [mu]);
      }
      u = u.return;
    }
    return t !== null && Hc(
      l,
      t,
      e,
      a
    ), l.flags |= 262144, t !== null;
  }
  function Xn(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Sl(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function ra(t) {
    fa = t, de = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function $t(t) {
    return ls(fa, t);
  }
  function Qn(t, l) {
    return fa === null && ra(t), ls(t, l);
  }
  function ls(t, l) {
    var e = l._currentValue;
    if (l = { context: l, memoizedValue: e, next: null }, de === null) {
      if (t === null) throw Error(o(308));
      de = l, t.dependencies = { lanes: 0, firstContext: l }, t.flags |= 524288;
    } else de = de.next = l;
    return e;
  }
  var X0 = typeof AbortController < "u" ? AbortController : function() {
    var t = [], l = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      l.aborted = !0, t.forEach(function(e) {
        return e();
      });
    };
  }, Q0 = c.unstable_scheduleCallback, V0 = c.unstable_NormalPriority, jt = {
    $$typeof: Ct,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function jc() {
    return {
      controller: new X0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Uu(t) {
    t.refCount--, t.refCount === 0 && Q0(V0, function() {
      t.controller.abort();
    });
  }
  function es(t, l) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var e = t.transitionTypes;
      for (e === null && (e = t.transitionTypes = []), t = 0; t < l.length; t++) {
        var a = l[t];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Hu = null;
  function Z0(t) {
    var l = t.transitionTypes;
    return t.transitionTypes = null, l;
  }
  var ju = null, Bc = 0, sa = 0, Qa = null;
  function K0(t, l) {
    if (ju === null) {
      var e = ju = [];
      Bc = 0, sa = Pf(), Qa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Bc++, l.then(as, as), l;
  }
  function as() {
    if (--Bc === 0 && (Hu = null, ju !== null)) {
      Qa !== null && (Qa.status = "fulfilled");
      var t = ju;
      ju = null, sa = 0, Qa = null;
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
  }
  function J0(t, l) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = l;
        for (var u = 0; u < e.length; u++) (0, e[u])(l);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var us = L.S;
  L.S = function(t, l) {
    if (Fd = vl(), typeof l == "object" && l !== null && typeof l.then == "function" && K0(t, l), Hu !== null)
      for (var e = cu; e !== null; )
        es(e, Hu), e = e.next;
    if (e = t.types, e !== null) {
      for (var a = cu; a !== null; )
        es(a, e), a = a.next;
      if (sa !== 0) {
        a = Hu, a === null && (a = Hu = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    us !== null && us(t, l);
  };
  var da = Vl(null);
  function qc() {
    var t = da.current;
    return t !== null ? t : xt.pooledCache;
  }
  function Vn(t, l) {
    l === null ? Nt(da, da.current) : Nt(da, l.pool);
  }
  function ns() {
    var t = qc();
    return t === null ? null : { parent: jt._currentValue, pool: t };
  }
  var Va = Error(o(460)), wc = Error(o(474)), Zn = Error(o(542)), Kn = { then: function() {
  } };
  function is(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function cs(t, l, e) {
    switch (e = t[e], e === void 0 ? t.push(l) : e !== l && (l.then(Kl, Kl), l = e), l.status) {
      case "fulfilled":
        return l.value;
      case "rejected":
        throw t = l.reason, os(t), t === void 0 && !("reason" in l) ? Error(o(600)) : t;
      default:
        if (typeof l.status == "string") l.then(Kl, Kl);
        else {
          if (t = xt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(o(482));
          t = l, t.status = "pending", t.then(
            function(a) {
              if (l.status === "pending") {
                var u = l;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (l.status === "pending") {
                var u = l;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (l.status) {
          case "fulfilled":
            return l.value;
          case "rejected":
            throw t = l.reason, os(t), t;
        }
        throw va = l, Va;
    }
  }
  function ma(t) {
    try {
      var l = t._init;
      return l(t._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (va = e, Va) : e;
    }
  }
  var va = null;
  function fs() {
    if (va === null) throw Error(o(459));
    var t = va;
    return va = null, t;
  }
  function os(t) {
    if (t === Va || t === Zn)
      throw Error(o(483));
  }
  var Za = null, Bu = 0;
  function Jn(t) {
    var l = Bu;
    return Bu += 1, Za === null && (Za = []), cs(Za, t, l);
  }
  function Ce(t, l) {
    l = l.props.ref, t.ref = l !== void 0 ? l : null;
  }
  function kn(t, l) {
    throw l.$$typeof === et ? Error(o(525)) : (t = Object.prototype.toString.call(l), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(l).join(", ") + "}" : t
      )
    ));
  }
  function rs(t) {
    function l(y, m) {
      if (t) {
        var E = y.deletions;
        E === null ? (y.deletions = [m], y.flags |= 16) : E.push(m);
      }
    }
    function e(y, m) {
      if (!t) return null;
      for (; m !== null; )
        l(y, m), m = m.sibling;
      return null;
    }
    function a(y) {
      for (var m = /* @__PURE__ */ new Map(); y !== null; )
        y.key === null ? m.set(y.index, y) : m.set(y.key, y), y = y.sibling;
      return m;
    }
    function u(y, m) {
      return y = re(y, m), y.index = 0, y.sibling = null, y;
    }
    function n(y, m, E) {
      return y.index = E, t ? (E = y.alternate, E !== null ? (E = E.index, E < m ? (y.flags |= 2, m) : E) : (y.flags |= 134217730, m)) : (y.flags |= 1048576, m);
    }
    function i(y) {
      return t && y.alternate === null && (y.flags |= 134217730), y;
    }
    function f(y, m, E, x) {
      return m === null || m.tag !== 6 ? (m = Oc(E, y.mode, x), m.return = y, m) : (m = u(m, E), m.return = y, m);
    }
    function s(y, m, E, x) {
      var B = E.type;
      return B === G ? (y = _(
        y,
        m,
        E.props.children,
        x,
        E.key
      ), Ce(y, E), y) : m !== null && (m.elementType === B || typeof B == "object" && B !== null && B.$$typeof === vt && ma(B) === m.type) ? (m = u(m, E.props), Ce(m, E), m.return = y, m) : (m = qn(
        E.type,
        E.key,
        E.props,
        null,
        y.mode,
        x
      ), Ce(m, E), m.return = y, m);
    }
    function g(y, m, E, x) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== E.containerInfo || m.stateNode.implementation !== E.implementation ? (m = Dc(E, y.mode, x), m.return = y, m) : (m = u(m, E.children || []), m.return = y, m);
    }
    function _(y, m, E, x, B) {
      return m === null || m.tag !== 7 ? (m = ia(
        E,
        y.mode,
        x,
        B
      ), m.return = y, m) : (m = u(m, E), m.return = y, m);
    }
    function N(y, m, E) {
      if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
        return m = Oc(
          "" + m,
          y.mode,
          E
        ), m.return = y, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case Nl:
            return E = qn(
              m.type,
              m.key,
              m.props,
              null,
              y.mode,
              E
            ), Ce(E, m), E.return = y, E;
          case al:
            return m = Dc(
              m,
              y.mode,
              E
            ), m.return = y, m;
          case vt:
            return m = ma(m), N(y, m, E);
        }
        if (dt(m) || V(m))
          return m = ia(
            m,
            y.mode,
            E,
            null
          ), m.return = y, m;
        if (typeof m.then == "function")
          return N(y, Jn(m), E);
        if (m.$$typeof === Ct)
          return N(
            y,
            Qn(y, m),
            E
          );
        kn(y, m);
      }
      return null;
    }
    function h(y, m, E, x) {
      var B = m !== null ? m.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return B !== null ? null : f(y, m, "" + E, x);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Nl:
            return E.key === B ? s(y, m, E, x) : null;
          case al:
            return E.key === B ? g(y, m, E, x) : null;
          case vt:
            return E = ma(E), h(y, m, E, x);
        }
        if (dt(E) || V(E))
          return B !== null ? null : _(y, m, E, x, null);
        if (typeof E.then == "function")
          return h(
            y,
            m,
            Jn(E),
            x
          );
        if (E.$$typeof === Ct)
          return h(
            y,
            m,
            Qn(y, E),
            x
          );
        kn(y, E);
      }
      return null;
    }
    function p(y, m, E, x, B) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return y = y.get(E) || null, f(m, y, "" + x, B);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Nl:
            return y = y.get(
              x.key === null ? E : x.key
            ) || null, s(m, y, x, B);
          case al:
            return y = y.get(
              x.key === null ? E : x.key
            ) || null, g(m, y, x, B);
          case vt:
            return x = ma(x), p(
              y,
              m,
              E,
              x,
              B
            );
        }
        if (dt(x) || V(x))
          return y = y.get(E) || null, _(m, y, x, B, null);
        if (typeof x.then == "function")
          return p(
            y,
            m,
            E,
            Jn(x),
            B
          );
        if (x.$$typeof === Ct)
          return p(
            y,
            m,
            E,
            Qn(m, x),
            B
          );
        kn(m, x);
      }
      return null;
    }
    function R(y, m, E, x) {
      for (var B = null, it = null, X = m, Z = m = 0, wt = null; X !== null && Z < E.length; Z++) {
        X.index > Z ? (wt = X, X = null) : wt = X.sibling;
        var ct = h(
          y,
          X,
          E[Z],
          x
        );
        if (ct === null) {
          X === null && (X = wt);
          break;
        }
        t && X && ct.alternate === null && l(y, X), m = n(ct, m, Z), it === null ? B = ct : it.sibling = ct, it = ct, X = wt;
      }
      if (Z === E.length)
        return e(y, X), tt && se(y, Z), B;
      if (X === null) {
        for (; Z < E.length; Z++)
          X = N(y, E[Z], x), X !== null && (m = n(
            X,
            m,
            Z
          ), it === null ? B = X : it.sibling = X, it = X);
        return tt && se(y, Z), B;
      }
      for (X = a(X); Z < E.length; Z++)
        wt = p(
          X,
          y,
          Z,
          E[Z],
          x
        ), wt !== null && (t && (ct = wt.alternate, ct !== null && X.delete(ct.key === null ? Z : ct.key)), m = n(
          wt,
          m,
          Z
        ), it === null ? B = wt : it.sibling = wt, it = wt);
      return t && X.forEach(function($e) {
        return l(y, $e);
      }), tt && se(y, Z), B;
    }
    function w(y, m, E, x) {
      if (E == null) throw Error(o(151));
      for (var B = null, it = null, X = m, Z = m = 0, wt = null, ct = E.next(); X !== null && !ct.done; Z++, ct = E.next()) {
        X.index > Z ? (wt = X, X = null) : wt = X.sibling;
        var $e = h(y, X, ct.value, x);
        if ($e === null) {
          X === null && (X = wt);
          break;
        }
        t && X && $e.alternate === null && l(y, X), m = n($e, m, Z), it === null ? B = $e : it.sibling = $e, it = $e, X = wt;
      }
      if (ct.done)
        return e(y, X), tt && se(y, Z), B;
      if (X === null) {
        for (; !ct.done; Z++, ct = E.next())
          ct = N(y, ct.value, x), ct !== null && (m = n(ct, m, Z), it === null ? B = ct : it.sibling = ct, it = ct);
        return tt && se(y, Z), B;
      }
      for (X = a(X); !ct.done; Z++, ct = E.next())
        ct = p(X, y, Z, ct.value, x), ct !== null && (t && (wt = ct.alternate, wt !== null && X.delete(
          wt.key === null ? Z : wt.key
        )), m = n(ct, m, Z), it === null ? B = ct : it.sibling = ct, it = ct);
      return t && X.forEach(function(Ay) {
        return l(y, Ay);
      }), tt && se(y, Z), B;
    }
    function P(y, m, E, x) {
      if (typeof E == "object" && E !== null && E.type === G && E.key === null && E.props.ref === void 0 && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Nl:
            t: {
              for (var B = E.key; m !== null; ) {
                if (m.key === B) {
                  if (B = E.type, B === G) {
                    if (m.tag === 7) {
                      e(
                        y,
                        m.sibling
                      ), x = u(
                        m,
                        E.props.children
                      ), Ce(x, E), x.return = y, y = x;
                      break t;
                    }
                  } else if (m.elementType === B || typeof B == "object" && B !== null && B.$$typeof === vt && ma(B) === m.type) {
                    e(
                      y,
                      m.sibling
                    ), x = u(m, E.props), Ce(x, E), x.return = y, y = x;
                    break t;
                  }
                  e(y, m);
                  break;
                } else l(y, m);
                m = m.sibling;
              }
              E.type === G ? (x = ia(
                E.props.children,
                y.mode,
                x,
                E.key
              ), Ce(x, E), x.return = y, y = x) : (x = qn(
                E.type,
                E.key,
                E.props,
                null,
                y.mode,
                x
              ), Ce(x, E), x.return = y, y = x);
            }
            return i(y);
          case al:
            t: {
              for (B = E.key; m !== null; ) {
                if (m.key === B)
                  if (m.tag === 4 && m.stateNode.containerInfo === E.containerInfo && m.stateNode.implementation === E.implementation) {
                    e(
                      y,
                      m.sibling
                    ), x = u(m, E.children || []), x.return = y, y = x;
                    break t;
                  } else {
                    e(y, m);
                    break;
                  }
                else l(y, m);
                m = m.sibling;
              }
              x = Dc(E, y.mode, x), x.return = y, y = x;
            }
            return i(y);
          case vt:
            return E = ma(E), P(
              y,
              m,
              E,
              x
            );
        }
        if (dt(E))
          return R(
            y,
            m,
            E,
            x
          );
        if (V(E)) {
          if (B = V(E), typeof B != "function") throw Error(o(150));
          return E = B.call(E), w(
            y,
            m,
            E,
            x
          );
        }
        if (typeof E.then == "function")
          return P(
            y,
            m,
            Jn(E),
            x
          );
        if (E.$$typeof === Ct)
          return P(
            y,
            m,
            Qn(y, E),
            x
          );
        kn(y, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint" ? (E = "" + E, m !== null && m.tag === 6 ? (e(y, m.sibling), x = u(m, E), x.return = y, y = x) : (e(y, m), x = Oc(E, y.mode, x), x.return = y, y = x), i(y)) : e(y, m);
    }
    return function(y, m, E, x) {
      try {
        Bu = 0;
        var B = P(
          y,
          m,
          E,
          x
        );
        return Za = null, B;
      } catch (X) {
        if (X === Va || X === Zn) throw X;
        var it = ol(29, X, null, y.mode);
        return it.lanes = x, it.return = y, it;
      } finally {
      }
    };
  }
  var ha = rs(!0), ss = rs(!1), Me = !1;
  function Yc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Gc(t, l) {
    t = t.updateQueue, l.updateQueue === t && (l.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Re(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ue(t, l, e) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (mt & 2) !== 0) {
      var u = a.pending;
      return u === null ? l.next = l : (l.next = u.next, u.next = l), a.pending = l, l = Bn(t), kr(t, null, e), l;
    }
    return jn(t, a, l, e), Bn(t);
  }
  function qu(t, l, e) {
    if (l = l.updateQueue, l !== null && (l = l.shared, (e & 4194048) !== 0)) {
      var a = l.lanes;
      a &= t.pendingLanes, e |= a, l.lanes = e, Io(t, e);
    }
  }
  function Lc(t, l) {
    var e = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? u = n = l : n = n.next = l;
      } else u = n = l;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = e;
      return;
    }
    t = e.lastBaseUpdate, t === null ? e.firstBaseUpdate = l : t.next = l, e.lastBaseUpdate = l;
  }
  var Xc = !1;
  function wu() {
    if (Xc) {
      var t = Qa;
      if (t !== null) throw t;
    }
  }
  function Yu(t, l, e, a) {
    Xc = !1;
    var u = t.updateQueue;
    Me = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, f = u.shared.pending;
    if (f !== null) {
      u.shared.pending = null;
      var s = f, g = s.next;
      s.next = null, i === null ? n = g : i.next = g, i = s;
      var _ = t.alternate;
      _ !== null && (_ = _.updateQueue, f = _.lastBaseUpdate, f !== i && (f === null ? _.firstBaseUpdate = g : f.next = g, _.lastBaseUpdate = s));
    }
    if (n !== null) {
      var N = u.baseState;
      i = 0, _ = g = s = null, f = n;
      do {
        var h = f.lane & -536870913, p = h !== f.lane;
        if (p ? (nt & h) === h : (a & h) === h) {
          h !== 0 && h === sa && (Xc = !0), _ !== null && (_ = _.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          t: {
            var R = t, w = f;
            h = l;
            var P = e;
            switch (w.tag) {
              case 1:
                if (R = w.payload, typeof R == "function") {
                  N = R.call(P, N, h);
                  break t;
                }
                N = R;
                break t;
              case 3:
                R.flags = R.flags & -65537 | 128;
              case 0:
                if (R = w.payload, h = typeof R == "function" ? R.call(P, N, h) : R, h == null) break t;
                N = W({}, N, h);
                break t;
              case 2:
                Me = !0;
            }
          }
          h = f.callback, h !== null && (t.flags |= 64, p && (t.flags |= 8192), p = u.callbacks, p === null ? u.callbacks = [h] : p.push(h));
        } else
          p = {
            lane: h,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, _ === null ? (g = _ = p, s = N) : _ = _.next = p, i |= h;
        if (f = f.next, f === null) {
          if (f = u.shared.pending, f === null)
            break;
          p = f, f = p.next, p.next = null, u.lastBaseUpdate = p, u.shared.pending = null;
        }
      } while (!0);
      _ === null && (s = N), u.baseState = s, u.firstBaseUpdate = g, u.lastBaseUpdate = _, n === null && (u.shared.lanes = 0), Ge |= i, t.lanes = i, t.memoizedState = N;
    }
  }
  function ds(t, l) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(l);
  }
  function ms(t, l) {
    var e = t.callbacks;
    if (e !== null)
      for (t.callbacks = null, t = 0; t < e.length; t++)
        ds(e[t], l);
  }
  var He = Vl(null), $n = Vl(0);
  function vs(t, l) {
    t = Se, Nt($n, t), Nt(He, l), Se = t | l.baseLanes;
  }
  function Qc() {
    Nt($n, Se), Nt(He, He.current);
  }
  function Vc() {
    Se = $n.current, Jt(He), Jt($n);
  }
  var Ft = Vl(null), el = null;
  function je(t) {
    var l = t.alternate;
    Nt(Wt, Wt.current & 1), Nt(Ft, t), el === null && (l === null || He.current !== null || l.memoizedState !== null) && (el = t);
  }
  function Zc(t) {
    Nt(Wt, Wt.current), Nt(Ft, t), el === null && (el = t);
  }
  function hs(t) {
    t.tag === 22 ? (Nt(Wt, Wt.current), Nt(Ft, t), el === null && (el = t)) : Be();
  }
  function Be() {
    Nt(Wt, Wt.current), Nt(Ft, Ft.current);
  }
  function bl(t) {
    Jt(Ft), el === t && (el = null), Jt(Wt);
  }
  var Wt = Vl(0);
  function Gu(t, l) {
    Nt(Ft, Ft.current), Nt(Wt, l);
  }
  function Kc(t) {
    Jt(Wt), Jt(Ft), el === t && (el = null);
  }
  function Fn(t) {
    for (var l = t; l !== null; ) {
      if (l.tag === 13) {
        var e = l.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || yo(e) || go(e)))
          return l;
      } else if (l.tag === 19 && l.memoizedProps.revealOrder !== "independent") {
        if ((l.flags & 128) !== 0) return l;
      } else if (l.child !== null) {
        l.child.return = l, l = l.child;
        continue;
      }
      if (l === t) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === t) return null;
        l = l.return;
      }
      l.sibling.return = l.return, l = l.sibling;
    }
    return null;
  }
  var ve = 0, I = null, pt = null, Bt = null, Wn = !1, Ka = !1, ya = !1, In = 0, Lu = 0, Ja = null, k0 = 0;
  function Mt() {
    throw Error(o(321));
  }
  function Jc(t, l) {
    if (l === null) return !1;
    for (var e = 0; e < l.length && e < t.length; e++)
      if (!Sl(t[e], l[e])) return !1;
    return !0;
  }
  function kc(t, l, e, a, u, n) {
    return ve = n, I = l, l.memoizedState = null, l.updateQueue = null, l.lanes = 0, L.H = t === null || t.memoizedState === null ? Is : Ps, ya = !1, n = e(a, u), ya = !1, Ka && (n = gs(
      l,
      e,
      a,
      u
    )), ys(t), n;
  }
  function ys(t) {
    L.H = ni;
    var l = pt !== null && pt.next !== null;
    if (ve = 0, Bt = pt = I = null, Wn = !1, Lu = 0, Ja = null, l) throw Error(o(300));
    t === null || qt || (t = t.dependencies, t !== null && Xn(t) && (qt = !0));
  }
  function gs(t, l, e, a) {
    I = t;
    var u = 0;
    do {
      if (Ka && (Ja = null), Lu = 0, Ka = !1, 25 <= u) throw Error(o(301));
      if (u += 1, Bt = pt = null, t.updateQueue != null) {
        var n = t.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      L.H = eh, n = l(e, a);
    } while (Ka);
    return n;
  }
  function $0() {
    var t = L.H, l = t.useState()[0];
    return l = typeof l.then == "function" ? Xu(l) : l, t = t.useState()[0], (pt !== null ? pt.memoizedState : null) !== t && (I.flags |= 1024), l;
  }
  function $c() {
    var t = In !== 0;
    return In = 0, t;
  }
  function Fc(t, l, e) {
    l.updateQueue = t.updateQueue, l.flags &= -2053, t.lanes &= ~e;
  }
  function Wc(t) {
    if (Wn) {
      for (t = t.memoizedState; t !== null; ) {
        var l = t.queue;
        l !== null && (l.pending = null), t = t.next;
      }
      Wn = !1;
    }
    ve = 0, Bt = pt = I = null, Ka = !1, Lu = In = 0, Ja = null;
  }
  function nl() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Bt === null ? I.memoizedState = Bt = t : Bt = Bt.next = t, Bt;
  }
  function Ut() {
    if (pt === null) {
      var t = I.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = pt.next;
    var l = Bt === null ? I.memoizedState : Bt.next;
    if (l !== null)
      Bt = l, pt = t;
    else {
      if (t === null)
        throw I.alternate === null ? Error(o(467)) : Error(o(310));
      pt = t, t = {
        memoizedState: pt.memoizedState,
        baseState: pt.baseState,
        baseQueue: pt.baseQueue,
        queue: pt.queue,
        next: null
      }, Bt === null ? I.memoizedState = Bt = t : Bt = Bt.next = t;
    }
    return Bt;
  }
  function Pn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Xu(t) {
    var l = Lu;
    return Lu += 1, Ja === null && (Ja = []), t = cs(Ja, t, l), l = I, (Bt === null ? l.memoizedState : Bt.next) === null && (l = l.alternate, L.H = l === null || l.memoizedState === null ? Is : Ps), t;
  }
  function ti(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Xu(t);
      if (t.$$typeof === D) return;
      if (t.$$typeof === Ct) return $t(t);
    }
    throw Error(o(438, String(t)));
  }
  function Ic(t) {
    var l = null, e = I.updateQueue;
    if (e !== null && (l = e.memoCache), l == null) {
      var a = I.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (l = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (l == null && (l = { data: [], index: 0 }), e === null && (e = Pn(), I.updateQueue = e), e.memoCache = l, e = l.data[l.index], e === void 0)
      for (e = l.data[l.index] = Array(t), a = 0; a < t; a++)
        e[a] = Pe;
    return l.index++, e;
  }
  function he(t, l) {
    return typeof l == "function" ? l(t) : l;
  }
  function li(t) {
    var l = Ut();
    return Pc(l, pt, t);
  }
  function Pc(t, l, e) {
    var a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = e;
    var u = t.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      l.baseQueue = u = n, a.pending = null;
    }
    if (n = t.baseState, u === null) t.memoizedState = n;
    else {
      l = u.next;
      var f = i = null, s = null, g = l, _ = !1;
      do {
        var N = g.lane & -536870913;
        if (N !== g.lane ? (nt & N) === N : (ve & N) === N) {
          var h = g.revertLane;
          if (h === 0)
            s !== null && (s = s.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }), N === sa && (_ = !0);
          else if ((ve & h) === h) {
            g = g.next, h === sa && (_ = !0);
            continue;
          } else
            N = {
              lane: 0,
              revertLane: g.revertLane,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }, s === null ? (f = s = N, i = n) : s = s.next = N, I.lanes |= h, Ge |= h;
          N = g.action, ya && e(n, N), n = g.hasEagerState ? g.eagerState : e(n, N);
        } else
          h = {
            lane: N,
            revertLane: g.revertLane,
            gesture: g.gesture,
            action: g.action,
            hasEagerState: g.hasEagerState,
            eagerState: g.eagerState,
            next: null
          }, s === null ? (f = s = h, i = n) : s = s.next = h, I.lanes |= N, Ge |= N;
        g = g.next;
      } while (g !== null && g !== l);
      if (s === null ? i = n : s.next = f, !Sl(n, t.memoizedState) && (qt = !0, _ && (e = Qa, e !== null)))
        throw e;
      t.memoizedState = n, t.baseState = i, t.baseQueue = s, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function tf(t) {
    var l = Ut(), e = l.queue;
    if (e === null) throw Error(o(311));
    e.lastRenderedReducer = t;
    var a = e.dispatch, u = e.pending, n = l.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = t(n, i.action), i = i.next;
      while (i !== u);
      Sl(n, l.memoizedState) || (qt = !0), l.memoizedState = n, l.baseQueue === null && (l.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function Ss(t, l, e) {
    var a = I, u = Ut(), n = tt;
    if (n) {
      if (e === void 0) throw Error(o(407));
      e = e();
    } else e = l();
    var i = !Sl(
      (pt || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, qt = !0), u = u.queue, af(ps.bind(null, a, u, t), [
      t
    ]), t = u.getSnapshot !== l || i || Bt !== null && (Bt.memoizedState.tag & 1) !== 0, ka(
      t ? 9 : 8,
      { destroy: void 0 },
      Es.bind(null, a, u, e, l),
      null
    ), t) {
      if (a.flags |= 2048, xt === null) throw Error(o(349));
      n || (ve & 127) !== 0 || bs(a, l, e);
    }
    return e;
  }
  function bs(t, l, e) {
    t.flags |= 16384, t = { getSnapshot: l, value: e }, l = I.updateQueue, l === null ? (l = Pn(), I.updateQueue = l, l.stores = [t]) : (e = l.stores, e === null ? l.stores = [t] : e.push(t));
  }
  function Es(t, l, e, a) {
    l.value = e, l.getSnapshot = a, Ts(l) && _s(t);
  }
  function ps(t, l, e) {
    return e(function() {
      Ts(l) && _s(t);
    });
  }
  function Ts(t) {
    var l = t.getSnapshot;
    t = t.value;
    try {
      var e = l();
      return !Sl(t, e);
    } catch {
      return !0;
    }
  }
  function _s(t) {
    var l = na(t, 2);
    l !== null && ml(l, t, 2);
  }
  function lf(t) {
    var l = nl();
    if (typeof t == "function") {
      var e = t;
      if (t = e(), ya) {
        _e(!0);
        try {
          e();
        } finally {
          _e(!1);
        }
      }
    }
    return l.memoizedState = l.baseState = t, l.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: he,
      lastRenderedState: t
    }, l;
  }
  function xs(t, l, e, a) {
    return t.baseState = e, Pc(
      t,
      pt,
      typeof a == "function" ? a : he
    );
  }
  function F0(t, l, e, a, u) {
    if (ui(t)) throw Error(o(485));
    if (t = l.action, t !== null) {
      var n = {
        payload: u,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      L.T !== null ? e(!0) : n.isTransition = !1, a(n), e = l.pending, e === null ? (n.next = l.pending = n, Ns(l, n)) : (n.next = e.next, l.pending = e.next = n);
    }
  }
  function Ns(t, l) {
    var e = l.action, a = l.payload, u = t.state;
    if (l.isTransition) {
      var n = L.T, i = {};
      i.types = n !== null ? n.types : null, L.T = i;
      try {
        var f = e(u, a), s = L.S;
        s !== null && s(i, f), zs(t, l, f);
      } catch (g) {
        ef(t, l, g);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), L.T = n;
      }
    } else
      try {
        n = e(u, a), zs(t, l, n);
      } catch (g) {
        ef(t, l, g);
      }
  }
  function zs(t, l, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        As(t, l, a);
      },
      function(a) {
        return ef(t, l, a);
      }
    ) : As(t, l, e);
  }
  function As(t, l, e) {
    l.status = "fulfilled", l.value = e, Os(l), t.state = e, l = t.pending, l !== null && (e = l.next, e === l ? t.pending = null : (e = e.next, l.next = e, Ns(t, e)));
  }
  function ef(t, l, e) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        l.status = "rejected", l.reason = e, Os(l), l = l.next;
      while (l !== a);
    }
    t.action = null;
  }
  function Os(t) {
    t = t.listeners;
    for (var l = 0; l < t.length; l++) (0, t[l])();
  }
  function Ds(t, l) {
    return l;
  }
  function Cs(t, l) {
    if (tt) {
      var e = xt.formState;
      if (e !== null) {
        t: {
          var a = I;
          if (tt) {
            if (zt) {
              l: {
                for (var u = zt, n = Rl; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break l;
                  }
                  if (u = Hl(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break l;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                zt = Hl(
                  u.nextSibling
                ), a = u.data === "F!";
                break t;
              }
            }
            Oe(a);
          }
          a = !1;
        }
        a && (l = e[0]);
      }
    }
    return e = nl(), e.memoizedState = e.baseState = l, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ds,
      lastRenderedState: l
    }, e.queue = a, e = $s.bind(
      null,
      I,
      a
    ), a.dispatch = e, a = lf(!1), n = of.bind(
      null,
      I,
      !1,
      a.queue
    ), a = nl(), u = {
      state: l,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = u, e = F0.bind(
      null,
      I,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = t, [l, e, !1];
  }
  function Ms(t) {
    var l = Ut();
    return Rs(l, pt, t);
  }
  function Rs(t, l, e) {
    if (l = Pc(
      t,
      l,
      Ds
    )[0], t = li(he)[0], typeof l == "object" && l !== null && typeof l.then == "function")
      try {
        var a = Xu(l);
      } catch (i) {
        throw i === Va ? Zn : i;
      }
    else a = l;
    l = Ut();
    var u = l.queue, n = u.dispatch;
    return e !== l.memoizedState && (I.flags |= 2048, ka(
      9,
      { destroy: void 0 },
      W0.bind(null, u, e),
      null
    )), [a, n, t];
  }
  function W0(t, l) {
    t.action = l;
  }
  function Us(t) {
    var l = Ut(), e = pt;
    if (e !== null)
      return Rs(l, e, t);
    Ut(), l = l.memoizedState, e = Ut();
    var a = e.queue.dispatch;
    return e.memoizedState = t, [l, a, !1];
  }
  function ka(t, l, e, a) {
    return t = { tag: t, create: e, deps: a, inst: l, next: null }, l = I.updateQueue, l === null && (l = Pn(), I.updateQueue = l), e = l.lastEffect, e === null ? l.lastEffect = t.next = t : (a = e.next, e.next = t, t.next = a, l.lastEffect = t), t;
  }
  function Hs() {
    return Ut().memoizedState;
  }
  function ei(t, l, e, a) {
    var u = nl();
    I.flags |= t, u.memoizedState = ka(
      1 | l,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function ai(t, l, e, a) {
    var u = Ut();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    pt !== null && a !== null && Jc(a, pt.memoizedState.deps) ? u.memoizedState = ka(l, n, e, a) : (I.flags |= t, u.memoizedState = ka(
      1 | l,
      n,
      e,
      a
    ));
  }
  function js(t, l) {
    ei(8390656, 8, t, l);
  }
  function af(t, l) {
    ai(2048, 8, t, l);
  }
  function I0(t) {
    I.flags |= 4;
    var l = I.updateQueue;
    if (l === null)
      l = Pn(), I.updateQueue = l, l.events = [t];
    else {
      var e = l.events;
      e === null ? l.events = [t] : e.push(t);
    }
  }
  function Bs(t) {
    var l = Ut().memoizedState;
    return I0({ ref: l, nextImpl: t }), function() {
      if ((mt & 2) !== 0) throw Error(o(440));
      return l.impl.apply(void 0, arguments);
    };
  }
  function qs(t, l) {
    return ai(4, 2, t, l);
  }
  function ws(t, l) {
    return ai(4, 4, t, l);
  }
  function Ys(t, l) {
    if (typeof l == "function") {
      t = t();
      var e = l(t);
      return function() {
        typeof e == "function" ? e() : l(null);
      };
    }
    if (l != null)
      return t = t(), l.current = t, function() {
        l.current = null;
      };
  }
  function Gs(t, l, e) {
    e = e != null ? e.concat([t]) : null, ai(4, 4, Ys.bind(null, l, t), e);
  }
  function uf() {
  }
  function Ls(t, l) {
    var e = Ut();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    return l !== null && Jc(l, a[1]) ? a[0] : (e.memoizedState = [t, l], t);
  }
  function Xs(t, l) {
    var e = Ut();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    if (l !== null && Jc(l, a[1]))
      return a[0];
    if (a = t(), ya) {
      _e(!0);
      try {
        t();
      } finally {
        _e(!1);
      }
    }
    return e.memoizedState = [a, l], a;
  }
  function nf(t, l, e) {
    return e === void 0 || (ve & 1073741824) !== 0 && (nt & 261930) === 0 ? t.memoizedState = l : (t.memoizedState = e, t = Id(), I.lanes |= t, Ge |= t, e);
  }
  function Qs(t, l, e, a) {
    return Sl(e, l) ? e : He.current !== null ? (t = nf(t, e, a), Sl(t, l) || (qt = !0), t) : (ve & 106) === 0 || (ve & 1073741824) !== 0 && (nt & 261930) === 0 ? (qt = !0, t.memoizedState = e) : (t = Id(), I.lanes |= t, Ge |= t, l);
  }
  function Vs(t, l, e, a, u) {
    var n = $.p;
    $.p = n !== 0 && 8 > n ? n : 8;
    var i = L.T, f = {};
    f.types = i !== null ? i.types : null, L.T = f, of(t, !1, l, e);
    try {
      var s = u(), g = L.S;
      if (g !== null && g(f, s), s !== null && typeof s == "object" && typeof s.then == "function") {
        var _ = J0(
          s,
          a
        );
        Qu(
          t,
          l,
          _,
          _l(t)
        );
      } else
        Qu(
          t,
          l,
          a,
          _l(t)
        );
    } catch (N) {
      Qu(
        t,
        l,
        { then: function() {
        }, status: "rejected", reason: N },
        _l()
      );
    } finally {
      $.p = n, i !== null && f.types !== null && (i.types = f.types), L.T = i;
    }
  }
  function P0() {
  }
  function cf(t, l, e, a) {
    if (t.tag !== 5) throw Error(o(476));
    var u = Zs(t).queue;
    Vs(
      t,
      u,
      l,
      ue,
      e === null ? P0 : function() {
        return Ks(t), e(a);
      }
    );
  }
  function Zs(t) {
    var l = t.memoizedState;
    if (l !== null) return l;
    l = {
      memoizedState: ue,
      baseState: ue,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: he,
        lastRenderedState: ue
      },
      next: null
    };
    var e = {};
    return l.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: he,
        lastRenderedState: e
      },
      next: null
    }, t.memoizedState = l, t = t.alternate, t !== null && (t.memoizedState = l), l;
  }
  function Ks(t) {
    var l = Zs(t);
    l.next === null && (l = t.alternate.memoizedState), Qu(
      t,
      l.next.queue,
      {},
      _l()
    );
  }
  function ff() {
    return $t(mu);
  }
  function Js() {
    return Ut().memoizedState;
  }
  function ks() {
    return Ut().memoizedState;
  }
  function th(t) {
    for (var l = t.return; l !== null; ) {
      switch (l.tag) {
        case 24:
        case 3:
          var e = _l();
          t = Re(e);
          var a = Ue(l, t, e);
          a !== null && (ml(a, l, e), qu(a, l, e)), l = { cache: jc() }, t.payload = l;
          return;
      }
      l = l.return;
    }
  }
  function lh(t, l, e) {
    var a = _l();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ui(t) ? Fs(l, e) : (e = zc(t, l, e, a), e !== null && (ml(e, t, a), Ws(e, l, a)));
  }
  function $s(t, l, e) {
    var a = _l();
    Qu(t, l, e, a);
  }
  function Qu(t, l, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ui(t)) Fs(l, u);
    else {
      var n = t.alternate;
      if (t.lanes === 0 && (n === null || n.lanes === 0) && (n = l.lastRenderedReducer, n !== null))
        try {
          var i = l.lastRenderedState, f = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = f, Sl(f, i))
            return jn(t, l, u, 0), xt === null && Hn(), !1;
        } catch {
        } finally {
        }
      if (e = zc(t, l, u, a), e !== null)
        return ml(e, t, a), Ws(e, l, a), !0;
    }
    return !1;
  }
  function of(t, l, e, a) {
    if (a = {
      lane: 2,
      revertLane: Pf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ui(t)) {
      if (l) throw Error(o(479));
    } else
      l = zc(
        t,
        e,
        a,
        2
      ), l !== null && ml(l, t, 2);
  }
  function ui(t) {
    var l = t.alternate;
    return t === I || l !== null && l === I;
  }
  function Fs(t, l) {
    Ka = Wn = !0;
    var e = t.pending;
    e === null ? l.next = l : (l.next = e.next, e.next = l), t.pending = l;
  }
  function Ws(t, l, e) {
    if ((e & 4194048) !== 0) {
      var a = l.lanes;
      a &= t.pendingLanes, e |= a, l.lanes = e, Io(t, e);
    }
  }
  var ni = {
    readContext: $t,
    use: ti,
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
  }, Is = {
    readContext: $t,
    use: ti,
    useCallback: function(t, l) {
      return nl().memoizedState = [
        t,
        l === void 0 ? null : l
      ], t;
    },
    useContext: $t,
    useEffect: js,
    useImperativeHandle: function(t, l, e) {
      e = e != null ? e.concat([t]) : null, ei(
        4194308,
        4,
        Ys.bind(null, l, t),
        e
      );
    },
    useLayoutEffect: function(t, l) {
      return ei(4194308, 4, t, l);
    },
    useInsertionEffect: function(t, l) {
      ei(4, 2, t, l);
    },
    useMemo: function(t, l) {
      var e = nl();
      l = l === void 0 ? null : l;
      var a = t();
      if (ya) {
        _e(!0);
        try {
          t();
        } finally {
          _e(!1);
        }
      }
      return e.memoizedState = [a, l], a;
    },
    useReducer: function(t, l, e) {
      var a = nl();
      if (e !== void 0) {
        var u = e(l);
        if (ya) {
          _e(!0);
          try {
            e(l);
          } finally {
            _e(!1);
          }
        }
      } else u = l;
      return a.memoizedState = a.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, a.queue = t, t = t.dispatch = lh.bind(
        null,
        I,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var l = nl();
      return t = { current: t }, l.memoizedState = t;
    },
    useState: function(t) {
      t = lf(t);
      var l = t.queue, e = $s.bind(null, I, l);
      return l.dispatch = e, [t.memoizedState, e];
    },
    useDebugValue: uf,
    useDeferredValue: function(t, l) {
      var e = nl();
      return nf(e, t, l);
    },
    useTransition: function() {
      var t = lf(!1);
      return t = Vs.bind(
        null,
        I,
        t.queue,
        !0,
        !1
      ), nl().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, l, e) {
      var a = I, u = nl();
      if (tt) {
        if (e === void 0)
          throw Error(o(407));
        e = e();
      } else {
        if (e = l(), xt === null)
          throw Error(o(349));
        (nt & 127) !== 0 || bs(a, l, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: l };
      return u.queue = n, js(ps.bind(null, a, n, t), [
        t
      ]), a.flags |= 2048, ka(
        9,
        { destroy: void 0 },
        Es.bind(
          null,
          a,
          n,
          e,
          l
        ),
        null
      ), e;
    },
    useId: function() {
      var t = nl(), l = xt.identifierPrefix;
      if (tt) {
        var e = kl, a = Jl;
        e = (a & ~(1 << 32 - yl(a) - 1)).toString(32) + e, l = "_" + l + "R_" + e, e = In++, 0 < e && (l += "H" + e.toString(32)), l += "_";
      } else
        e = k0++, l = "_" + l + "r_" + e.toString(32) + "_";
      return t.memoizedState = l;
    },
    useHostTransitionStatus: ff,
    useFormState: Cs,
    useActionState: Cs,
    useOptimistic: function(t) {
      var l = nl();
      l.memoizedState = l.baseState = t;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return l.queue = e, l = of.bind(
        null,
        I,
        !0,
        e
      ), e.dispatch = l, [t, l];
    },
    useMemoCache: Ic,
    useCacheRefresh: function() {
      return nl().memoizedState = th.bind(
        null,
        I
      );
    },
    useEffectEvent: function(t) {
      var l = nl(), e = { impl: t };
      return l.memoizedState = e, function() {
        if ((mt & 2) !== 0)
          throw Error(o(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Ps = {
    readContext: $t,
    use: ti,
    useCallback: Ls,
    useContext: $t,
    useEffect: af,
    useImperativeHandle: Gs,
    useInsertionEffect: qs,
    useLayoutEffect: ws,
    useMemo: Xs,
    useReducer: li,
    useRef: Hs,
    useState: function() {
      return li(he);
    },
    useDebugValue: uf,
    useDeferredValue: function(t, l) {
      var e = Ut();
      return Qs(
        e,
        pt.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = li(he)[0], l = Ut().memoizedState;
      return [
        typeof t == "boolean" ? t : Xu(t),
        l
      ];
    },
    useSyncExternalStore: Ss,
    useId: Js,
    useHostTransitionStatus: ff,
    useFormState: Ms,
    useActionState: Ms,
    useOptimistic: function(t, l) {
      var e = Ut();
      return xs(e, pt, t, l);
    },
    useMemoCache: Ic,
    useCacheRefresh: ks,
    useEffectEvent: Bs
  }, eh = {
    readContext: $t,
    use: ti,
    useCallback: Ls,
    useContext: $t,
    useEffect: af,
    useImperativeHandle: Gs,
    useInsertionEffect: qs,
    useLayoutEffect: ws,
    useMemo: Xs,
    useReducer: tf,
    useRef: Hs,
    useState: function() {
      return tf(he);
    },
    useDebugValue: uf,
    useDeferredValue: function(t, l) {
      var e = Ut();
      return pt === null ? nf(e, t, l) : Qs(
        e,
        pt.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = tf(he)[0], l = Ut().memoizedState;
      return [
        typeof t == "boolean" ? t : Xu(t),
        l
      ];
    },
    useSyncExternalStore: Ss,
    useId: Js,
    useHostTransitionStatus: ff,
    useFormState: Us,
    useActionState: Us,
    useOptimistic: function(t, l) {
      var e = Ut();
      return pt !== null ? xs(e, pt, t, l) : (e.baseState = t, [t, e.queue.dispatch]);
    },
    useMemoCache: Ic,
    useCacheRefresh: ks,
    useEffectEvent: Bs
  };
  function rf(t, l, e, a) {
    l = t.memoizedState, e = e(a, l), e = e == null ? l : W({}, l, e), t.memoizedState = e, t.lanes === 0 && (t.updateQueue.baseState = e);
  }
  var sf = {
    enqueueSetState: function(t, l, e) {
      t = t._reactInternals;
      var a = _l(), u = Re(a);
      u.payload = l, e != null && (u.callback = e), l = Ue(t, u, a), l !== null && (ml(l, t, a), qu(l, t, a));
    },
    enqueueReplaceState: function(t, l, e) {
      t = t._reactInternals;
      var a = _l(), u = Re(a);
      u.tag = 1, u.payload = l, e != null && (u.callback = e), l = Ue(t, u, a), l !== null && (ml(l, t, a), qu(l, t, a));
    },
    enqueueForceUpdate: function(t, l) {
      t = t._reactInternals;
      var e = _l(), a = Re(e);
      a.tag = 2, l != null && (a.callback = l), l = Ue(t, a, e), l !== null && (ml(l, t, e), qu(l, t, e));
    }
  };
  function td(t, l, e, a, u, n, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, n, i) : l.prototype && l.prototype.isPureReactComponent ? !Du(e, a) || !Du(u, n) : !0;
  }
  function ld(t, l, e, a) {
    t = l.state, typeof l.componentWillReceiveProps == "function" && l.componentWillReceiveProps(e, a), typeof l.UNSAFE_componentWillReceiveProps == "function" && l.UNSAFE_componentWillReceiveProps(e, a), l.state !== t && sf.enqueueReplaceState(l, l.state, null);
  }
  function ga(t, l) {
    var e = l;
    if ("ref" in l) {
      e = {};
      for (var a in l)
        a !== "ref" && (e[a] = l[a]);
    }
    if (t = t.defaultProps) {
      e === l && (e = W({}, e));
      for (var u in t)
        e[u] === void 0 && (e[u] = t[u]);
    }
    return e;
  }
  function ed(t) {
    Un(t);
  }
  function ad(t) {
    console.error(t);
  }
  function ud(t) {
    Un(t);
  }
  function ii(t, l) {
    try {
      var e = t.onUncaughtError;
      e(l.value, { componentStack: l.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function nd(t, l, e) {
    try {
      var a = t.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: l.tag === 1 ? l.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function df(t, l, e) {
    return e = Re(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      ii(t, l);
    }, e;
  }
  function id(t) {
    return t = Re(t), t.tag = 3, t;
  }
  function cd(t, l, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      t.payload = function() {
        return u(n);
      }, t.callback = function() {
        nd(l, e, a);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      nd(l, e, a), typeof u != "function" && (Le === null ? Le = /* @__PURE__ */ new Set([this]) : Le.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function ah(t, l, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (l = e.alternate, l !== null && oa(
        l,
        e,
        u,
        !0
      ), e = Ft.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return el === null ? Ai() : e.alternate === null && Rt === 0 && (Rt = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Kn ? e.flags |= 16384 : (l = e.updateQueue, l === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : l.add(a), Ff(t, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Kn ? e.flags |= 16384 : (l = e.updateQueue, l === null ? (l = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = l) : (e = l.retryQueue, e === null ? l.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Ff(t, a, u)), !1;
        }
        throw Error(o(435, e.tag));
      }
      return Ff(t, a, u), Ai(), !1;
    }
    if (tt)
      return l = Ft.current, l !== null ? ((l.flags & 65536) === 0 && (l.flags |= 256), l.flags |= 65536, l.lanes = u, a !== Mc && (t = Error(o(422), { cause: a }), Ru(Dl(t, e)))) : (a !== Mc && (l = Error(o(423), {
        cause: a
      }), Ru(
        Dl(l, e)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, a = Dl(a, e), u = df(
        t.stateNode,
        a,
        u
      ), Lc(t, u), Rt !== 4 && (Rt = 2)), !1;
    var n = Error(o(520), { cause: a });
    if (n = Dl(n, e), Wu === null ? Wu = [n] : Wu.push(n), Rt !== 4 && (Rt = 2), l === null) return !0;
    a = Dl(a, e), e = l;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, t = u & -u, e.lanes |= t, t = df(e.stateNode, a, t), Lc(e, t), !1;
        case 1:
          if (l = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof l.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Le === null || !Le.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = id(u), cd(
              u,
              t,
              e,
              a
            ), Lc(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var mf = Error(o(461)), qt = !1;
  function Lt(t, l, e, a) {
    l.child = t === null ? ss(l, null, e, a) : ha(
      l,
      t.child,
      e,
      a
    );
  }
  function fd(t, l, e, a, u) {
    e = e.render;
    var n = l.ref;
    if ("ref" in a) {
      var i = {};
      for (var f in a)
        f !== "ref" && (i[f] = a[f]);
    } else i = a;
    return ra(l), a = kc(
      t,
      l,
      e,
      i,
      n,
      u
    ), f = $c(), t !== null && !qt ? (Fc(t, l, u), ye(t, l, u)) : (tt && f && Yn(l), l.flags |= 1, Lt(t, l, a, u), l.child);
  }
  function od(t, l, e, a, u) {
    if (t === null) {
      var n = e.type;
      return typeof n == "function" && !Ac(n) && n.defaultProps === void 0 && e.compare === null ? (l.tag = 15, l.type = n, rd(
        t,
        l,
        n,
        a,
        u
      )) : (t = qn(
        e.type,
        null,
        a,
        l,
        l.mode,
        u
      ), t.ref = l.ref, t.return = l, l.child = t);
    }
    if (n = t.child, !pf(t, u)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Du, e(i, a) && t.ref === l.ref)
        return ye(t, l, u);
    }
    return l.flags |= 1, t = re(n, a), t.ref = l.ref, t.return = l, l.child = t;
  }
  function rd(t, l, e, a, u) {
    if (t !== null) {
      var n = t.memoizedProps;
      if (Du(n, a) && t.ref === l.ref)
        if (qt = !1, l.pendingProps = a = n, pf(t, u))
          (t.flags & 131072) !== 0 && (qt = !0);
        else
          return l.lanes = t.lanes, ye(t, l, u);
    }
    return vf(
      t,
      l,
      e,
      a,
      u
    );
  }
  function sd(t, l, e, a) {
    var u = a.children, n = t !== null ? t.memoizedState : null;
    if (t === null && l.stateNode === null && (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((l.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, t !== null) {
          for (a = l.child = t.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, l.child = null;
        return dd(
          t,
          l,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        l.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Vn(
          l,
          n !== null ? n.cachePool : null
        ), n !== null ? vs(l, n) : Qc(), hs(l);
      else
        return a = l.lanes = 536870912, dd(
          t,
          l,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Vn(l, n.cachePool), vs(l, n), Be(), l.memoizedState = null) : (t !== null && Vn(l, null), Qc(), Be());
    return Lt(t, l, u, e), l.child;
  }
  function Vu(t, l) {
    return t !== null && t.tag === 22 || l.stateNode !== null || (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.sibling;
  }
  function dd(t, l, e, a, u) {
    var n = qc();
    return n = n === null ? null : { parent: jt._currentValue, pool: n }, l.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, t !== null && Vn(l, null), Qc(), hs(l), t !== null && oa(t, l, a, !0), l.childLanes = u, null;
  }
  function ci(t, l) {
    return l = fi(
      { mode: l.mode, children: l.children },
      t.mode
    ), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function md(t, l, e) {
    return ha(l, t.child, null, e), t = ci(l, l.pendingProps), t.flags |= 2, bl(l), l.memoizedState = null, t;
  }
  function uh(t, l, e) {
    var a = l.pendingProps, u = (l.flags & 128) !== 0;
    if (l.flags &= -129, t === null) {
      if (tt) {
        if (a.mode === "hidden")
          return t = ci(l, a), l.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Vu(null, t);
        if (Zc(l), (t = zt) ? (t = Ym(
          t,
          Rl
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: ze !== null ? { id: Jl, overflow: kl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Fr(t), e.return = l, l.child = e, Qt = l, zt = null)) : t = null, t === null) throw Oe(l);
        return l.lanes = 536870912, null;
      }
      return ci(l, a);
    }
    var n = t.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Zc(l), u)
        if (l.flags & 256)
          l.flags &= -257, l = md(
            t,
            l,
            e
          );
        else if (l.memoizedState !== null)
          l.child = t.child, l.flags |= 128, l = null;
        else throw Error(o(558));
      else if (qt || oa(t, l, e, !1), u = (e & t.childLanes) !== 0, qt || u) {
        if (He.current === null) {
          if (a = xt, a !== null && (i = Po(a, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, na(t, i), ml(a, t, i), mf;
          Ai();
        }
        l = md(
          t,
          l,
          e
        );
      } else
        t = n.treeContext, zt = Hl(i.nextSibling), Qt = l, tt = !0, Ae = null, Rl = !1, t !== null && Pr(l, t), l = ci(l, a), l.flags |= 134221824;
      return l;
    }
    return t = re(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function $a(t, l) {
    var e = l.ref;
    if (e === null)
      t !== null && t.ref !== null && (l.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(o(284));
      (t === null || t.ref !== e) && (l.flags |= 4194816);
    }
  }
  function vf(t, l, e, a, u) {
    return ra(l), e = kc(
      t,
      l,
      e,
      a,
      void 0,
      u
    ), a = $c(), t !== null && !qt ? (Fc(t, l, u), ye(t, l, u)) : (tt && a && Yn(l), l.flags |= 1, Lt(t, l, e, u), l.child);
  }
  function vd(t, l, e, a, u, n) {
    return ra(l), l.updateQueue = null, e = gs(
      l,
      a,
      e,
      u
    ), ys(t), a = $c(), t !== null && !qt ? (Fc(t, l, n), ye(t, l, n)) : (tt && a && Yn(l), l.flags |= 1, Lt(t, l, e, n), l.child);
  }
  function hd(t, l, e, a, u) {
    if (ra(l), l.stateNode === null) {
      var n = Ya, i = e.contextType;
      typeof i == "object" && i !== null && (n = $t(i)), n = new e(a, n), l.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = sf, l.stateNode = n, n._reactInternals = l, n = l.stateNode, n.props = a, n.state = l.memoizedState, n.refs = {}, Yc(l), i = e.contextType, n.context = typeof i == "object" && i !== null ? $t(i) : Ya, n.state = l.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (rf(
        l,
        e,
        i,
        a
      ), n.state = l.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && sf.enqueueReplaceState(n, n.state, null), Yu(l, a, n, u), wu(), n.state = l.memoizedState), typeof n.componentDidMount == "function" && (l.flags |= 4194308), a = !0;
    } else if (t === null) {
      n = l.stateNode;
      var f = l.memoizedProps, s = ga(e, f);
      n.props = s;
      var g = n.context, _ = e.contextType;
      i = Ya, typeof _ == "object" && _ !== null && (i = $t(_));
      var N = e.getDerivedStateFromProps;
      _ = typeof N == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = l.pendingProps !== f, _ || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || g !== i) && ld(
        l,
        n,
        a,
        i
      ), Me = !1;
      var h = l.memoizedState;
      n.state = h, Yu(l, a, n, u), wu(), g = l.memoizedState, f || h !== g || Me ? (typeof N == "function" && (rf(
        l,
        e,
        N,
        a
      ), g = l.memoizedState), (s = Me || td(
        l,
        e,
        s,
        a,
        h,
        g,
        i
      )) ? (_ || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (l.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), l.memoizedProps = a, l.memoizedState = g), n.props = a, n.state = g, n.context = i, a = s) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), a = !1);
    } else {
      n = l.stateNode, Gc(t, l), i = l.memoizedProps, _ = ga(e, i), n.props = _, N = l.pendingProps, h = n.context, g = e.contextType, s = Ya, typeof g == "object" && g !== null && (s = $t(g)), f = e.getDerivedStateFromProps, (g = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== N || h !== s) && ld(
        l,
        n,
        a,
        s
      ), Me = !1, h = l.memoizedState, n.state = h, Yu(l, a, n, u), wu();
      var p = l.memoizedState;
      i !== N || h !== p || Me || t !== null && t.dependencies !== null && Xn(t.dependencies) ? (typeof f == "function" && (rf(
        l,
        e,
        f,
        a
      ), p = l.memoizedState), (_ = Me || td(
        l,
        e,
        _,
        a,
        h,
        p,
        s
      ) || t !== null && t.dependencies !== null && Xn(t.dependencies)) ? (g || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, p, s), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        p,
        s
      )), typeof n.componentDidUpdate == "function" && (l.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (l.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === t.memoizedProps && h === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && h === t.memoizedState || (l.flags |= 1024), l.memoizedProps = a, l.memoizedState = p), n.props = a, n.state = p, n.context = s, a = _) : (typeof n.componentDidUpdate != "function" || i === t.memoizedProps && h === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && h === t.memoizedState || (l.flags |= 1024), a = !1);
    }
    return n = a, $a(t, l), a = (l.flags & 128) !== 0, n || a ? (n = l.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), l.flags |= 1, t !== null && a ? (l.child = ha(
      l,
      t.child,
      null,
      u
    ), l.child = ha(
      l,
      null,
      e,
      u
    )) : Lt(t, l, e, u), l.memoizedState = n.state, t = l.child) : t = ye(
      t,
      l,
      u
    ), t;
  }
  function yd(t, l, e, a) {
    return ca(), l.flags |= 256, Lt(t, l, e, a), l.child;
  }
  var hf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function yf(t) {
    return { baseLanes: t, cachePool: ns() };
  }
  function gf(t, l, e) {
    return t = t !== null ? t.childLanes & ~e : 0, l && (t |= Tl), t;
  }
  function gd(t, l, e) {
    var a = l.pendingProps, u = !1, n = (l.flags & 128) !== 0, i;
    if ((i = n) || (i = t !== null && t.memoizedState === null ? !1 : (Wt.current & 2) !== 0), i && (u = !0, l.flags &= -129), i = (l.flags & 32) !== 0, l.flags &= -33, t === null) {
      if (tt) {
        if (u ? je(l) : Be(), (t = zt) ? (t = Ym(
          t,
          Rl
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: ze !== null ? { id: Jl, overflow: kl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Fr(t), e.return = l, l.child = e, Qt = l, zt = null)) : t = null, t === null) throw Oe(l);
        return go(t) ? l.lanes = 32 : l.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Be(), u = l.mode, n = fi(
        { mode: "hidden", children: n },
        u
      ), a = ia(
        a,
        u,
        e,
        null
      ), n.return = l, a.return = l, n.sibling = a, l.child = n, a = l.child, a.memoizedState = yf(e), a.childLanes = gf(
        t,
        i,
        e
      ), l.memoizedState = hf, Vu(null, a)) : (je(l), Sf(l, n));
    }
    var f = t.memoizedState;
    if (f !== null) {
      var s = f.dehydrated;
      if (s !== null)
        return nh(
          t,
          l,
          n,
          i,
          a,
          s,
          f,
          e
        );
    }
    return u ? (Be(), u = a.fallback, n = l.mode, f = t.child, s = f.sibling, a = re(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, s !== null ? u = re(s, u) : (u = ia(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = l, a.return = l, a.sibling = u, l.child = a, Vu(null, a), a = l.child, u = t.child.memoizedState, u === null ? u = yf(e) : (n = u.cachePool, n !== null ? (f = jt._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = ns(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = gf(
      t,
      i,
      e
    ), l.memoizedState = hf, Vu(t.child, a)) : (je(l), e = t.child, t = e.sibling, e = re(e, {
      mode: "visible",
      children: a.children
    }), e.return = l, e.sibling = null, t !== null && (i = l.deletions, i === null ? (l.deletions = [t], l.flags |= 16) : i.push(t)), l.child = e, l.memoizedState = null, e);
  }
  function Sf(t, l) {
    return l = fi(
      { mode: "visible", children: l },
      t.mode
    ), l.return = t, t.child = l;
  }
  function fi(t, l) {
    return t = ol(22, t, null, l), t.lanes = 0, t;
  }
  function oi(t, l, e) {
    return ha(l, t.child, null, e), t = Sf(
      l,
      l.pendingProps.children
    ), t.flags |= 2, l.memoizedState = null, t;
  }
  function nh(t, l, e, a, u, n, i, f) {
    if (e)
      return l.flags & 256 ? (je(l), l.flags &= -257, oi(
        t,
        l,
        f
      )) : l.memoizedState !== null ? (Be(), l.child = t.child, l.flags |= 128, null) : (Be(), n = u.fallback, i = l.mode, u = fi(
        { mode: "visible", children: u.children },
        i
      ), n = ia(
        n,
        i,
        f,
        null
      ), n.flags |= 2, u.return = l, n.return = l, u.sibling = n, l.child = u, ha(l, t.child, null, f), u = l.child, u.memoizedState = yf(f), u.childLanes = gf(
        t,
        a,
        f
      ), l.memoizedState = hf, Vu(null, u));
    if (je(l), go(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var s = a.dgst;
      return a = s, a !== "" && (u = Error(o(419)), u.stack = "", u.digest = a, Ru({ value: u, source: null, stack: null })), oi(
        t,
        l,
        f
      );
    }
    if (qt || oa(t, l, f, !1), a = (f & t.childLanes) !== 0, qt || a) {
      if (He.current !== null)
        return oi(
          t,
          l,
          f
        );
      if (a = xt, a !== null && (u = Po(
        a,
        f
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, na(t, u), ml(a, t, u), mf;
      return yo(n) || Ai(), oi(
        t,
        l,
        f
      );
    }
    return yo(n) ? (l.flags |= 192, l.child = t.child, null) : (t = i.treeContext, zt = Hl(n.nextSibling), Qt = l, tt = !0, Ae = null, Rl = !1, t !== null && Pr(l, t), l = Sf(
      l,
      u.children
    ), l.flags |= 134221824, l);
  }
  function Sd(t, l, e) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l), Ln(t.return, l, e);
  }
  function bd(t) {
    for (var l = null; t !== null; ) {
      var e = t.alternate;
      e !== null && Fn(e) === null && (l = t), t = t.sibling;
    }
    return l;
  }
  function ri(t, l, e, a, u, n) {
    var i = t.memoizedState;
    i === null ? t.memoizedState = {
      isBackwards: l,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = l, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = e, i.tailMode = u, i.treeForkCount = n);
  }
  function bf(t) {
    var l = t.child;
    for (t.child = null; l !== null; ) {
      var e = l.sibling;
      l.sibling = t.child, t.child = l, l = e;
    }
  }
  function Ef(t, l, e) {
    var a = l.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = Wt.current;
    if (l.flags & 128)
      return Gu(l, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, l.flags |= 128) : i &= 1, Gu(l, i), u === "backwards" && t !== null ? (bf(t), Lt(t, l, a, e), bf(t)) : Lt(t, l, a, e), a = tt ? Mu : 0, !f && t !== null && (t.flags & 128) !== 0)
      t: for (t = l.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Sd(t, e, l);
        else if (t.tag === 19)
          Sd(t, e, l);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === l) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (u) {
      case "backwards":
        e = bd(l.child), e === null ? (u = l.child, l.child = null) : (u = e.sibling, e.sibling = null, bf(l)), ri(
          l,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = l.child, l.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && Fn(t) === null) {
            l.child = u;
            break;
          }
          t = u.sibling, u.sibling = e, e = u, u = t;
        }
        ri(
          l,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        ri(
          l,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        l.memoizedState = null;
        break;
      default:
        e = bd(l.child), e === null ? (u = l.child, l.child = null) : (u = e.sibling, e.sibling = null), ri(
          l,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return l.child;
  }
  function Ed(t, l, e) {
    var a = l.pendingProps;
    return De(l, l.type, a.value), Lt(t, l, a.children, e), l.child;
  }
  function ye(t, l, e) {
    if (t !== null && (l.dependencies = t.dependencies), Ge |= l.lanes, (e & l.childLanes) === 0)
      if (t !== null) {
        if (oa(
          t,
          l,
          e,
          !1
        ), (e & l.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && l.child !== t.child)
      throw Error(o(153));
    if (l.child !== null) {
      for (t = l.child, e = re(t, t.pendingProps), l.child = e, e.return = l; t.sibling !== null; )
        t = t.sibling, e = e.sibling = re(t, t.pendingProps), e.return = l;
      e.sibling = null;
    }
    return l.child;
  }
  function pf(t, l) {
    return (t.lanes & l) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Xn(t)));
  }
  function ih(t, l, e) {
    switch (l.tag) {
      case 3:
        hn(l, l.stateNode.containerInfo), De(l, jt, t.memoizedState.cache), ca();
        break;
      case 27:
      case 5:
        Ji(l);
        break;
      case 4:
        hn(l, l.stateNode.containerInfo);
        break;
      case 10:
        De(
          l,
          l.type,
          l.memoizedProps.value
        );
        break;
      case 31:
        if (l.memoizedState !== null)
          return l.flags |= 128, Zc(l), null;
        break;
      case 13:
        var a = l.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return je(l), l.flags |= 128, null;
          a = oa(
            t,
            l,
            e,
            !1
          );
          var u = l.child.childLanes;
          return a || (e & u) !== 0 ? gd(t, l, e) : (je(l), t = ye(
            t,
            l,
            e
          ), t !== null ? t.sibling : null);
        }
        je(l);
        break;
      case 19:
        if (l.flags & 128)
          return Ef(
            t,
            l,
            e
          );
        if (u = (t.flags & 128) !== 0, a = (e & l.childLanes) !== 0, a || (oa(
          t,
          l,
          e,
          !1
        ), a = (e & l.childLanes) !== 0), u) {
          if (a)
            return Ef(
              t,
              l,
              e
            );
          l.flags |= 128;
        }
        if (u = l.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Gu(l, Wt.current), a) break;
        return null;
      case 22:
        return l.lanes = 0, sd(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        De(l, jt, t.memoizedState.cache);
    }
    return ye(t, l, e);
  }
  function pd(t, l, e) {
    if (t !== null)
      if (t.memoizedProps !== l.pendingProps)
        qt = !0;
      else {
        if (!pf(t, e) && (l.flags & 128) === 0)
          return qt = !1, ih(
            t,
            l,
            e
          );
        qt = (t.flags & 131072) !== 0;
      }
    else
      qt = !1, tt && (l.flags & 1048576) !== 0 && Ir(l, Mu, l.index);
    switch (l.lanes = 0, l.tag) {
      case 16:
        t: {
          var a = l.pendingProps;
          if (t = ma(l.elementType), l.type = t, typeof t == "function")
            Ac(t) ? (a = ga(t, a), l.tag = 1, l = hd(
              null,
              l,
              t,
              a,
              e
            )) : (l.tag = 0, l = vf(
              null,
              l,
              t,
              a,
              e
            ));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === j) {
                l.tag = 11, l = fd(
                  null,
                  l,
                  t,
                  a,
                  e
                );
                break t;
              } else if (u === _t) {
                l.tag = 14, l = od(
                  null,
                  l,
                  t,
                  a,
                  e
                );
                break t;
              } else if (u === Ct) {
                l.tag = 10, l.type = t, l = Ed(
                  null,
                  l,
                  e
                );
                break t;
              }
            }
            throw l = ot(t) || t, Error(o(306, l, ""));
          }
        }
        return l;
      case 0:
        return vf(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 1:
        return a = l.type, u = ga(
          a,
          l.pendingProps
        ), hd(
          t,
          l,
          a,
          u,
          e
        );
      case 3:
        t: {
          if (hn(
            l,
            l.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          a = l.pendingProps;
          var n = l.memoizedState;
          u = n.element, Gc(t, l), Yu(l, a, null, e);
          var i = l.memoizedState;
          if (a = i.cache, De(l, jt, a), a !== n.cache && Hc(
            l,
            [jt],
            e,
            !0
          ), wu(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, l.updateQueue.baseState = n, l.memoizedState = n, l.flags & 256) {
              l = yd(
                t,
                l,
                a,
                e
              );
              break t;
            } else if (a !== u) {
              u = Dl(
                Error(o(424)),
                l
              ), Ru(u), l = yd(
                t,
                l,
                a,
                e
              );
              break t;
            } else {
              switch (t = l.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (zt = Hl(t.firstChild), Qt = l, tt = !0, Ae = null, Rl = !0, e = ss(
                l,
                null,
                a,
                e
              ), l.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
            }
          else {
            if (ca(), a === u) {
              l = ye(
                t,
                l,
                e
              );
              break t;
            }
            Lt(t, l, a, e);
          }
          l = l.child;
        }
        return l;
      case 26:
        return $a(t, l), t === null ? (e = Km(
          l.type,
          null,
          l.pendingProps,
          null
        )) ? l.memoizedState = e : tt || (l.stateNode = Nm(
          l.type,
          l.pendingProps,
          pe.current,
          l
        )) : l.memoizedState = Km(
          l.type,
          t.memoizedProps,
          l.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Ji(l), t === null && tt && (a = l.stateNode = Xm(
          l.type,
          l.pendingProps,
          pe.current
        ), Qt = l, Rl = !0, u = zt, Ve(l.type) ? (So = u, zt = Hl(a.firstChild)) : zt = u), Lt(
          t,
          l,
          l.pendingProps.children,
          e
        ), $a(t, l), t === null && (l.flags |= 4194304), l.child;
      case 5:
        return t === null && tt && ((u = a = zt) && (a = ty(
          a,
          l.type,
          l.pendingProps,
          Rl
        ), a !== null ? (l.stateNode = a, Qt = l, zt = Hl(a.firstChild), Rl = !1, u = !0) : u = !1), u || Oe(l)), Ji(l), u = l.type, n = l.pendingProps, i = t !== null ? t.memoizedProps : null, a = n.children, fo(u, n) ? a = null : i !== null && fo(u, i) && (l.flags |= 32), l.memoizedState !== null && (u = kc(
          t,
          l,
          $0,
          null,
          null,
          e
        ), mu._currentValue = u), $a(t, l), Lt(t, l, a, e), l.child;
      case 6:
        return t === null && tt && ((t = e = zt) && (e = ly(
          e,
          l.pendingProps,
          Rl
        ), e !== null ? (l.stateNode = e, Qt = l, zt = null, t = !0) : t = !1), t || Oe(l)), null;
      case 13:
        return gd(t, l, e);
      case 4:
        return hn(
          l,
          l.stateNode.containerInfo
        ), a = l.pendingProps, t === null ? l.child = ha(
          l,
          null,
          a,
          e
        ) : Lt(t, l, a, e), l.child;
      case 11:
        return fd(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 7:
        return a = l.pendingProps, $a(t, l), Lt(t, l, a, e), l.child;
      case 8:
        return Lt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 12:
        return Lt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 10:
        return Ed(t, l, e);
      case 9:
        return u = l.type._context, a = l.pendingProps.children, ra(l), u = $t(u), a = a(u), l.flags |= 1, Lt(t, l, a, e), l.child;
      case 14:
        return od(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 15:
        return rd(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 19:
        return Ef(t, l, e);
      case 31:
        return uh(t, l, e);
      case 22:
        return sd(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        return ra(l), a = $t(jt), t === null ? (u = qc(), u === null && (u = xt, n = jc(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), l.memoizedState = { parent: a, cache: u }, Yc(l), De(l, jt, u)) : ((t.lanes & e) !== 0 && (Gc(t, l), Yu(l, null, null, e), wu()), u = t.memoizedState, n = l.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, l.memoizedState = u, l.lanes === 0 && (l.memoizedState = l.updateQueue.baseState = u), De(l, jt, a)) : (a = n.cache, De(l, jt, a), a !== u.cache && Hc(
          l,
          [jt],
          e,
          !0
        ))), Lt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 30:
        return l.stateNode === null && (l.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = l.pendingProps, a.name != null && a.name !== "auto" ? l.flags |= t === null ? 18882560 : 18874368 : tt && Yn(l), t !== null && t.memoizedProps.name !== a.name ? l.flags |= 4194816 : $a(t, l), Lt(t, l, a.children, e), l.child;
      case 29:
        throw l.pendingProps;
    }
    throw Error(o(156, l.tag));
  }
  function ge(t) {
    t.flags |= 4;
  }
  function Tf(t, l, e, a, u) {
    var n;
    if ((n = (t.mode & 32) !== 0) && (n = e === null ? Fm(l, a) : Fm(l, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (em()) t.flags |= 8192;
        else
          throw va = Kn, wc;
    } else t.flags &= -16777217;
  }
  function Td(t, l) {
    if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Wm(l))
      if (em()) t.flags |= 8192;
      else
        throw va = Kn, wc;
  }
  function si(t, l) {
    l !== null && (t.flags |= 4), t.flags & 16384 && (l = t.tag !== 22 ? Fo() : 536870912, t.lanes |= l, tu |= l);
  }
  function Zu(t, l) {
    if (!tt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = t.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? l || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (l = t.tail, e = null; l !== null; )
            l.alternate !== null && (e = l), l = l.sibling;
          e === null ? t.tail = null : e.sibling = null;
      }
  }
  function At(t) {
    var l = t.alternate !== null && t.alternate.child === t.child, e = 0, a = 0;
    if (l)
      for (var u = t.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= a, t.childLanes = e, l;
  }
  function ch(t, l, e) {
    var a = l.pendingProps;
    switch (Cc(l), l.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return At(l), null;
      case 1:
        return At(l), null;
      case 3:
        return e = l.stateNode, a = null, t !== null && (a = t.memoizedState.cache), l.memoizedState.cache !== a && (l.flags |= 2048), me(jt), za(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (t === null || t.child === null) && (Xa(l) ? ge(l) : t === null || t.memoizedState.isDehydrated && (l.flags & 256) === 0 || (l.flags |= 1024, Rc())), At(l), null;
      case 26:
        var u = l.type, n = l.memoizedState;
        return t === null ? (ge(l), n !== null ? (At(l), Td(l, n)) : (At(l), Tf(
          l,
          u,
          null,
          a,
          e
        ))) : n ? n !== t.memoizedState ? (ge(l), At(l), Td(l, n)) : (At(l), l.flags &= -16777217) : (t = t.memoizedProps, t !== a && ge(l), At(l), Tf(
          l,
          u,
          t,
          a,
          e
        )), null;
      case 27:
        if (yn(l), e = pe.current, u = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== a && ge(l);
        else {
          if (!a) {
            if (l.stateNode === null)
              throw Error(o(166));
            return At(l), l.subtreeFlags &= -33554433, null;
          }
          t = Zl.current, Xa(l) ? ts(l) : (t = Xm(u, a, e), l.stateNode = t, ge(l));
        }
        return At(l), l.subtreeFlags &= -33554433, null;
      case 5:
        if (yn(l), u = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== a && ge(l);
        else {
          if (!a) {
            if (l.stateNode === null)
              throw Error(o(166));
            return At(l), l.subtreeFlags &= -33554433, null;
          }
          if (n = Zl.current, Xa(l))
            ts(l);
          else {
            var i = en(
              pe.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? i.createElement(u, { is: a.is }) : i.createElement(u);
                }
            }
            n[kt] = l, n[fl] = a;
            t: for (i = l.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === l) break t;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === l)
                  break t;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            l.stateNode = n;
            t: switch (Pt(n, u, a), u) {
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
            a && ge(l);
          }
        }
        return At(l), l.subtreeFlags &= -33554433, Tf(
          l,
          l.type,
          t === null ? null : t.memoizedProps,
          l.pendingProps,
          e
        ), null;
      case 6:
        if (t && l.stateNode != null)
          t.memoizedProps !== a && ge(l);
        else {
          if (typeof a != "string" && l.stateNode === null)
            throw Error(o(166));
          if (t = pe.current, Xa(l)) {
            if (t = l.stateNode, e = l.memoizedProps, a = null, u = Qt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            t[kt] = l, t = !!(t.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || pm(t.nodeValue, e)), t || Oe(l, !0);
          } else
            t = en(t).createTextNode(
              a
            ), t[kt] = l, l.stateNode = t;
        }
        return At(l), null;
      case 31:
        if (e = l.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Xa(l), e !== null) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (t = l.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[kt] = l;
            } else
              ca(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            At(l), t = !1;
          } else
            e = Rc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = e), t = !0;
          if (!t)
            return l.flags & 256 ? (bl(l), l) : (bl(l), null);
          if ((l.flags & 128) !== 0)
            throw Error(o(558));
        }
        return At(l), null;
      case 13:
        if (a = l.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = Xa(l), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(o(318));
              if (u = l.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[kt] = l;
            } else
              ca(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            At(l), u = !1;
          } else
            u = Rc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return l.flags & 256 ? (bl(l), l) : (bl(l), null);
        }
        return bl(l), (l.flags & 128) !== 0 ? (l.lanes = e, l) : (e = a !== null, t = t !== null && t.memoizedState !== null, e && (a = l.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== t && e && (l.child.flags |= 8192), si(l, l.updateQueue), At(l), null);
      case 4:
        return za(), t === null && ao(l.stateNode.containerInfo), l.flags |= 67108864, At(l), null;
      case 10:
        return me(l.type), At(l), null;
      case 19:
        if (Kc(l), a = l.memoizedState, a === null) return At(l), null;
        if (u = (l.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Zu(a, !1);
          else {
            if (Rt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = l.child; t !== null; ) {
                if (n = Fn(t), n !== null) {
                  for (l.flags |= 128, Zu(a, !1), t = n.updateQueue, l.updateQueue = t, si(l, t), l.subtreeFlags = 0, t = e, e = l.child; e !== null; )
                    $r(e, t), e = e.sibling;
                  return Gu(
                    l,
                    Wt.current & 1 | 2
                  ), tt && se(l, a.treeForkCount), l.child;
                }
                t = t.sibling;
              }
            a.tail !== null && vl() > _i && (l.flags |= 128, u = !0, Zu(a, !1), l.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = Fn(n), t !== null) {
              if (l.flags |= 128, u = !0, t = t.updateQueue, l.updateQueue = t, si(l, t), Zu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !tt)
                return At(l), null;
            } else
              2 * vl() - a.renderingStartTime > _i && e !== 536870912 && (l.flags |= 128, u = !0, Zu(a, !1), l.lanes = 4194304);
          a.isBackwards ? (n.sibling = l.child, l.child = n) : (t = a.last, t !== null ? t.sibling = n : l.child = n, a.last = n);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (e = t; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break t;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = vl(), t.sibling = null, n = Wt.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || tt ? Gu(l, n) : (e = n, Nt(Ft, l), Nt(Wt, e), el === null && (el = l)), tt && se(l, a.treeForkCount), t;
        }
        return At(l), null;
      case 22:
      case 23:
        return bl(l), Vc(), a = l.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (l.flags |= 8192) : a && (l.flags |= 8192), a ? (e & 536870912) !== 0 && (l.flags & 128) === 0 && (At(l), l.subtreeFlags & 6 && (l.flags |= 8192)) : At(l), e = l.updateQueue, e !== null && si(l, e.retryQueue), e = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), a = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), a !== e && (l.flags |= 2048), t !== null && Jt(da), null;
      case 24:
        return e = null, t !== null && (e = t.memoizedState.cache), l.memoizedState.cache !== e && (l.flags |= 2048), me(jt), At(l), null;
      case 25:
        return null;
      case 30:
        return l.flags |= 33554432, At(l), null;
    }
    throw Error(o(156, l.tag));
  }
  function fh(t, l) {
    switch (Cc(l), l.tag) {
      case 1:
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 3:
        return me(jt), za(), t = l.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (l.flags = t & -65537 | 128, l) : null;
      case 26:
      case 27:
      case 5:
        return yn(l), null;
      case 31:
        if (l.memoizedState !== null) {
          if (bl(l), l.alternate === null)
            throw Error(o(340));
          ca();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 13:
        if (bl(l), t = l.memoizedState, t !== null && t.dehydrated !== null) {
          if (l.alternate === null)
            throw Error(o(340));
          ca();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 19:
        return Kc(l), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, t = l.memoizedState, t !== null && (t.rendering = null, t.tail = null), l.flags |= 4, l) : null;
      case 4:
        return za(), null;
      case 10:
        return me(l.type), null;
      case 22:
      case 23:
        return bl(l), Vc(), t !== null && Jt(da), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 24:
        return me(jt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function _d(t, l) {
    switch (Cc(l), l.tag) {
      case 3:
        me(jt), za();
        break;
      case 26:
      case 27:
      case 5:
        yn(l);
        break;
      case 4:
        za();
        break;
      case 31:
        l.memoizedState !== null && bl(l);
        break;
      case 13:
        bl(l);
        break;
      case 19:
        Kc(l);
        break;
      case 10:
        me(l.type);
        break;
      case 22:
      case 23:
        bl(l), Vc(), t !== null && Jt(da);
        break;
      case 24:
        me(jt);
    }
  }
  function Ku(t, l) {
    try {
      var e = l.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & t) === t) {
            a = void 0;
            var n = e.create, i = e.inst;
            a = n(), i.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (f) {
      bt(l, l.return, f);
    }
  }
  function qe(t, l, e) {
    try {
      var a = l.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst, f = i.destroy;
            if (f !== void 0) {
              i.destroy = void 0, u = l;
              var s = e, g = f;
              try {
                g();
              } catch (_) {
                bt(
                  u,
                  s,
                  _
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (_) {
      bt(l, l.return, _);
    }
  }
  function xd(t) {
    var l = t.updateQueue;
    if (l !== null) {
      var e = t.stateNode;
      try {
        ms(l, e);
      } catch (a) {
        bt(t, t.return, a);
      }
    }
  }
  function Nd(t, l, e) {
    e.props = ga(
      t.type,
      t.memoizedProps
    ), e.state = t.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      bt(t, l, a);
    }
  }
  function $l(t, l) {
    try {
      var e = t.ref;
      if (e !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var u = t.stateNode, n = fe(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = Rm(n)), a = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new xl(t);
              b(
                t.child,
                !1,
                Ih,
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
        typeof e == "function" ? t.refCleanup = e(a) : e.current = a;
      }
    } catch (f) {
      bt(t, l, f);
    }
  }
  function It(t, l) {
    var e = t.ref, a = t.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          bt(t, l, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          bt(t, l, u);
        }
      else e.current = null;
  }
  function di(t, l) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && l !== null)
      for (var e = 0; e < l.length; e++)
        wm(
          t.stateNode,
          l[e]
        );
  }
  function zd(t) {
    for (var l = t.return; l !== null && (xf(l) && wm(t.stateNode, l.stateNode), !_f(l)); )
      l = l.return;
  }
  function Ju(t) {
    for (var l = t.return; l !== null && (xf(l) && Ph(t.stateNode, l.stateNode), !_f(l)); )
      l = l.return;
  }
  function _f(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function xf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Nf(t) {
    var l = t.type, e = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (l) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break t;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      bt(t, t.return, u);
    }
  }
  function zf(t, l, e) {
    try {
      var a = t.stateNode;
      Hh(a, t.type, e, l), a[fl] = l;
    } catch (u) {
      bt(t, t.return, u);
    }
  }
  function Ad(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Ve(t.type) || t.tag === 4;
  }
  function Af(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Ad(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Ve(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Of(t, l, e, a) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, l ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, l) : (l = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, l.appendChild(u), e = e._reactRootContainer, e != null || l.onclick !== null || (l.onclick = Kl)), di(t, a), rt = !0;
    else if (u !== 4 && (u === 27 && (di(t, a), a = null, Ve(t.type) && (e = t.stateNode, l = null)), t = t.child, t !== null))
      for (Of(
        t,
        l,
        e,
        a
      ), t = t.sibling; t !== null; )
        Of(
          t,
          l,
          e,
          a
        ), t = t.sibling;
  }
  function mi(t, l, e, a) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, l ? e.insertBefore(u, l) : e.appendChild(u), di(t, a), rt = !0;
    else if (u !== 4 && (u === 27 && (di(t, a), a = null, Ve(t.type) && (e = t.stateNode)), t = t.child, t !== null))
      for (mi(
        t,
        l,
        e,
        a
      ), t = t.sibling; t !== null; )
        mi(
          t,
          l,
          e,
          a
        ), t = t.sibling;
  }
  function Od(t) {
    var l = t.stateNode, e = t.memoizedProps;
    try {
      for (var a = t.type, u = l.attributes; u.length; )
        l.removeAttributeNode(u[0]);
      Pt(l, a, e), l[kt] = t, l[fl] = e;
    } catch (n) {
      bt(t, t.return, n);
    }
  }
  var vi = !1, El = null;
  function Dd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (vi = !0);
  }
  var Fl = null;
  function Cd() {
    var t = Fl;
    return Fl = null, t;
  }
  var rl = 0;
  function Fa(t, l, e, a, u) {
    return rl = 0, Md(
      t.child,
      l,
      e,
      a,
      u
    );
  }
  function Md(t, l, e, a, u) {
    for (var n = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var f = so(i);
          a.push(f), f.view && (n = !0);
        } else
          n || so(i).view && (n = !0);
        vi = !0, Cm(
          i,
          rl === 0 ? l : l + "_" + rl,
          e
        ), rl++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u || Md(
        t.child,
        l,
        e,
        a,
        u
      ) && (n = !0));
      t = t.sibling;
    }
    return n;
  }
  function Wl(t, l) {
    for (; t !== null; )
      t.tag === 5 ? Mm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && l || Wl(
        t.child,
        l
      )), t = t.sibling;
  }
  function hi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (hi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var l = t.memoizedProps;
          if (l.name == null || l.name === "auto")
            throw Error(o(544));
          var e = l.name;
          l = oe(l.default, l.share), l !== "none" && (Fa(
            t,
            e,
            l,
            null,
            !1
          ) || Wl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Df(t, l) {
    if (t.tag === 30) {
      var e = t.stateNode, a = t.memoizedProps, u = fe(a, e), n = oe(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? Fa(t, u, n, null, !1) ? (hi(t), e.paired || l || uu(t, a.onEnter)) : Wl(t.child, !1) : hi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Df(t, l), t = t.sibling;
    else hi(t);
  }
  function Cf(t) {
    if (El !== null && El.size !== 0) {
      var l = El;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var e = t.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = l.get(a);
                if (u !== void 0) {
                  var n = oe(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (Fa(
                    t,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = t.stateNode, u.paired = n, n.paired = u, uu(t, e.onShare)) : Wl(t.child, !1)), l.delete(a), l.size === 0) break;
                }
              }
            }
            Cf(t);
          }
          t = t.sibling;
        }
    }
  }
  function Mf(t) {
    if (t.tag === 30) {
      var l = t.memoizedProps, e = fe(l, t.stateNode), a = El !== null ? El.get(e) : void 0, u = oe(
        l.default,
        a !== void 0 ? l.share : l.exit
      );
      u !== "none" && (Fa(t, e, u, null, !1) ? a !== void 0 ? (u = t.stateNode, a.paired = u, u.paired = a, El.delete(e), uu(t, l.onShare)) : uu(t, l.onExit) : Wl(t.child, !1)), El !== null && Cf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Mf(t), t = t.sibling;
    else
      El !== null && Cf(t);
  }
  function Rd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, e = fe(l, t.stateNode);
        l = oe(l.default, l.update), t.flags &= -5, l !== "none" && Fa(
          t,
          e,
          l,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Rd(t);
      t = t.sibling;
    }
  }
  function Rf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var l = t.stateNode;
            l.paired !== null && (l.paired = null, Wl(t.child, !1));
          }
          Rf(t);
        }
        t = t.sibling;
      }
  }
  function yi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Wl(t.child, !1), Rf(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        yi(t), t = t.sibling;
    else Rf(t);
  }
  function Ud(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Wl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Ud(t), t = t.sibling;
  }
  function Uf(t, l, e, a, u, n, i) {
    for (var f = !1; l !== null; ) {
      if (l.tag === 5) {
        var s = l.stateNode;
        if (n !== null && rl < n.length) {
          var g = n[rl], _ = so(s);
          (g.view || _.view) && (f = !0);
          var N;
          if (N = (t.flags & 4) === 0)
            if (_.clip) N = !0;
            else {
              N = g.rect;
              var h = _.rect;
              N = N.y !== h.y || N.x !== h.x || N.height !== h.height || N.width !== h.width;
            }
          N && (t.flags |= 4), _.abs ? _ = !g.abs : (g = g.rect, _ = _.rect, _ = g.height !== _.height || g.width !== _.width), _ && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Cm(
          s,
          rl === 0 ? e : e + "_" + rl,
          u
        ), f && (t.flags & 4) !== 0 || (Fl === null && (Fl = []), Fl.push(
          s,
          rl === 0 ? a : a + "_" + rl,
          l.memoizedProps
        )), rl++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && i ? t.flags |= l.flags & 32 : Uf(
        t,
        l.child,
        e,
        a,
        u,
        n,
        i
      ) && (f = !0));
      l = l.sibling;
    }
    return f;
  }
  function Hd(t, l) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, a = t.stateNode, u = fe(e, a), n = oe(e.default, e.update), i;
        i = t.memoizedState, t.memoizedState = null, a = t;
        var f = t.child;
        rl = 0, u = Uf(
          a,
          f,
          u,
          u,
          n,
          i,
          !1
        ), (t.flags & 4) !== 0 && u && uu(t, e.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Hd(t);
      t = t.sibling;
    }
  }
  var Vt = !1, ht = !1, Il = !1, Hf = !1, jd = typeof WeakSet == "function" ? WeakSet : Set, Zt = null, Pl = !1, ku = !1, gi = !1, jf = !1;
  function oh(t, l, e) {
    if (t = t.containerInfo, io = vu, t = Yr(t), Ec(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, i = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break t;
            }
            var f = 0, s = -1, g = -1, _ = 0, N = 0, h = t, p = null;
            l: for (; ; ) {
              for (var R; h !== a || n !== 0 && h.nodeType !== 3 || (s = f + n), h !== i || u !== 0 && h.nodeType !== 3 || (g = f + u), h.nodeType === 3 && (f += h.nodeValue.length), (R = h.firstChild) !== null; )
                p = h, h = R;
              for (; ; ) {
                if (h === t) break l;
                if (p === a && ++_ === n && (s = f), p === i && ++N === u && (g = f), (R = h.nextSibling) !== null) break;
                h = p, p = h.parentNode;
              }
              h = R;
            }
            a = s === -1 || g === -1 ? null : { start: s, end: g };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (co = { focusedElem: t, selectionRange: a }, vu = !1, e = (e & 335544064) === e, Zt = l, l = e ? 9270 : 1024; Zt !== null; ) {
      if (t = Zt, e && (a = t.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && Mf(a[n]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        e && Dd(t), Si(e);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && Mf(a), Si(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && Dd(t), Si(e);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & l) !== 0 && a !== null ? (a.return = t, Zt = a) : (e && Rd(t), Si(e));
      }
    }
    El = null;
  }
  function Si(t) {
    for (; Zt !== null; ) {
      var l = Zt, e = t, a = l.alternate, u = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = l.stateNode;
            try {
              var i = ga(
                l.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                i,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (f) {
              bt(l, l.return, f);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = l.stateNode.containerInfo, e = a.nodeType, e === 9)
              ho(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ho(a);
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
          e && a !== null && (e = fe(
            a.memoizedProps,
            a.stateNode
          ), u = l.memoizedProps, u = oe(u.default, u.update), u !== "none" && Fa(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(o(163));
      }
      if (a = l.sibling, a !== null) {
        a.return = l.return, Zt = a;
        break;
      }
      Zt = l.return;
    }
  }
  function Bd(t, l, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        te(t, e), a & 4 && Ku(5, e);
        break;
      case 1:
        if (te(t, e), a & 4)
          if (t = e.stateNode, l === null)
            try {
              t.componentDidMount();
            } catch (i) {
              bt(e, e.return, i);
            }
          else {
            var u = ga(
              e.type,
              l.memoizedProps
            );
            l = l.memoizedState;
            try {
              t.componentDidUpdate(
                u,
                l,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              bt(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && xd(e), a & 512 && $l(e, e.return);
        break;
      case 3:
        if (te(t, e), a & 64 && (t = e.updateQueue, t !== null)) {
          if (l = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                l = e.child.stateNode;
                break;
              case 1:
                l = e.child.stateNode;
            }
          try {
            ms(t, l);
          } catch (i) {
            bt(e, e.return, i);
          }
        }
        break;
      case 27:
        l === null && a & 4 && Od(e);
      case 26:
      case 5:
        te(t, e), l === null && a & 4 && Nf(e), a & 512 && $l(e, e.return);
        break;
      case 12:
        te(t, e);
        break;
      case 31:
        te(t, e), a & 4 && Gd(t, e);
        break;
      case 13:
        te(t, e), a & 4 && Ld(t, e), a & 64 && (t = e.memoizedState, t !== null && (t = t.dehydrated, t !== null && (e = ph.bind(
          null,
          e
        ), ey(t, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Vt, !a) {
          var n = l !== null && l.memoizedState !== null || ht;
          l = Vt, u = ht, Vt = a, (ht = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Ll(
            t,
            e,
            a
          )) : te(t, e), Vt = l, ht = u;
        }
        break;
      case 30:
        te(t, e), a & 512 && $l(e, e.return);
        break;
      case 7:
        a & 512 && $l(e, e.return);
      default:
        te(t, e);
    }
  }
  function Bf(t, l) {
    for (t = t.child; t !== null; )
      qd(t, l), t = t.sibling;
  }
  function qd(t, l) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var e = t.stateNode;
          if (l) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = t.stateNode, n = t.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (s) {
          bt(t, t.return, s);
        }
        qf(t, l);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = l ? "" : t.memoizedProps, rt = !0;
        } catch (s) {
          bt(t, t.return, s);
        }
        break;
      case 18:
        try {
          var f = t.stateNode;
          l ? Dm(f, !0) : Dm(t.stateNode, !1);
        } catch (s) {
          bt(t, t.return, s);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Bf(t, l);
        break;
      default:
        Bf(t, l);
    }
  }
  function qf(t, l) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var e = t, a = l;
          switch (e.tag) {
            case 4:
              qd(e, a);
              break t;
            case 22:
              e.memoizedState === null && qf(e, a);
              break t;
            default:
              qf(e, a);
          }
        }
        t = t.sibling;
      }
  }
  function wd(t) {
    var l = t.alternate;
    l !== null && (t.alternate = null, wd(l)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (l = t.stateNode, l !== null && _n(l)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ot = null, sl = !1;
  function Yl(t, l, e) {
    for (e = e.child; e !== null; )
      Yd(t, l, e), e = e.sibling;
  }
  function Yd(t, l, e) {
    if (hl && typeof hl.onCommitFiberUnmount == "function")
      try {
        hl.onCommitFiberUnmount(gu, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        ht || It(e, l), Yl(
          t,
          l,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !ht && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        ht || It(e, l), Ju(e);
        var a = Ot, u = sl;
        Ve(e.type) && (Ot = e.stateNode, sl = !1), Yl(
          t,
          l,
          e
        ), Qm(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Ot = a, sl = u;
        break;
      case 5:
        ht || It(e, l), Ju(e);
      case 6:
        if (e.tag === 6 && Ju(e), a = Ot, u = sl, Ot = null, Yl(
          t,
          l,
          e
        ), Ot = a, sl = u, Ot !== null)
          if (sl)
            try {
              (Ot.nodeType === 9 ? Ot.body : Ot.nodeName === "HTML" ? Ot.ownerDocument.body : Ot).removeChild(e.stateNode), rt = !0;
            } catch (n) {
              bt(
                e,
                l,
                n
              );
            }
          else
            try {
              Ot.removeChild(e.stateNode), rt = !0;
            } catch (n) {
              bt(
                e,
                l,
                n
              );
            }
        break;
      case 18:
        Ot !== null && (sl ? (t = Ot, Om(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          e.stateNode
        ), hu(t)) : Om(Ot, e.stateNode));
        break;
      case 4:
        a = Ot, u = sl, Ot = e.stateNode.containerInfo, sl = !0, Yl(
          t,
          l,
          e
        ), Ot = a, sl = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        qe(2, e, l), ht || qe(4, e, l), Yl(
          t,
          l,
          e
        );
        break;
      case 1:
        ht || (It(e, l), a = e.stateNode, typeof a.componentWillUnmount == "function" && Nd(
          e,
          l,
          a
        )), Yl(
          t,
          l,
          e
        );
        break;
      case 21:
        Yl(
          t,
          l,
          e
        );
        break;
      case 22:
        ht = (a = ht) || e.memoizedState !== null, Yl(
          t,
          l,
          e
        ), ht = a;
        break;
      case 30:
        It(e, l), Yl(
          t,
          l,
          e
        );
        break;
      case 7:
        ht || It(e, l), Yl(
          t,
          l,
          e
        );
        break;
      default:
        Yl(
          t,
          l,
          e
        );
    }
  }
  function Gd(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        hu(t);
      } catch (e) {
        bt(l, l.return, e);
      }
    }
  }
  function Ld(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        hu(t);
      } catch (e) {
        bt(l, l.return, e);
      }
  }
  function rh(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var l = t.stateNode;
        return l === null && (l = t.stateNode = new jd()), l;
      case 22:
        return t = t.stateNode, l = t._retryCache, l === null && (l = t._retryCache = new jd()), l;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function bi(t, l) {
    var e = rh(t);
    l.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = Th.bind(null, t, a);
        a.then(u, u);
      }
    });
  }
  function il(t, l, e) {
    var a = l.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], i = t, f = l, s = f;
        t: for (; s !== null; ) {
          switch (s.tag) {
            case 27:
              if (Ve(s.type)) {
                Ot = s.stateNode, sl = !1;
                break t;
              }
              break;
            case 5:
              Ot = s.stateNode, sl = !1;
              break t;
            case 3:
            case 4:
              Ot = s.stateNode.containerInfo, sl = !0;
              break t;
          }
          s = s.return;
        }
        if (Ot === null) throw Error(o(160));
        Yd(i, f, n), Ot = null, sl = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (l.subtreeFlags & 13886)
      for (l = l.child; l !== null; )
        Xd(l, t, e), l = l.sibling;
  }
  var Gl = null;
  function Xd(t, l, e) {
    var a = t.alternate, u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var i = a[n];
            i.ref.impl = i.nextImpl;
          }
        il(l, t, e), cl(t), u & 4 && (qe(3, t, t.return), Ku(3, t), qe(5, t, t.return));
        break;
      case 1:
        il(l, t, e), cl(t), u & 512 && (ht || a === null || It(a, a.return)), u & 64 && Vt && (t = t.updateQueue, t !== null && (l = t.callbacks, l !== null && (e = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = e === null ? l : e.concat(l))));
        break;
      case 26:
        if (n = Gl, il(l, t, e), cl(t), u & 512 && (ht || a === null || It(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = t.memoizedState, a === null)
            if (e === null)
              if (t.stateNode === null)
                if (Vt)
                  t.stateNode = Nm(
                    t.type,
                    t.memoizedProps,
                    l.containerInfo,
                    t
                  );
                else {
                  t: {
                    l = t.type, e = t.memoizedProps, u = n.ownerDocument || n;
                    l: switch (l) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[Eu] || a[kt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(l), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Pt(a, l, e), a[kt] = t, Xt(a), l = a;
                        break t;
                      case "link":
                        if (n = $m(
                          "link",
                          "href",
                          u
                        ).get(l + (e.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(i, 1);
                              break l;
                            }
                        }
                        a = u.createElement(l), Pt(a, l, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = $m(
                          "meta",
                          "content",
                          u
                        ).get(l + (e.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(i, 1);
                              break l;
                            }
                        }
                        a = u.createElement(l), Pt(a, l, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, l));
                    }
                    a[kt] = t, Xt(a), l = a;
                  }
                  t.stateNode = l;
                }
              else
                Vt || To(n, t.type, t.stateNode);
            else
              t.stateNode = km(
                n,
                e,
                t.memoizedProps
              );
          else
            u !== e ? (u === null ? (l = a.stateNode, l === null || ht || l.parentNode.removeChild(l)) : u.count--, e === null ? Vt || To(n, t.type, t.stateNode) : km(n, e, t.memoizedProps)) : e === null && t.stateNode !== null && zf(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        il(l, t, e), cl(t), u & 512 && (ht || a === null || It(a, a.return)), a !== null && u & 4 && zf(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Il, Il = !1, il(l, t, e), Il = n, cl(t), u & 512 && (ht || a === null || It(a, a.return)), t.flags & 32) {
          l = t.stateNode;
          try {
            Ra(l, ""), rt = !0;
          } catch (_) {
            bt(t, t.return, _);
          }
        }
        u & 4 && t.stateNode != null && (l = t.memoizedProps, zf(
          t,
          l,
          a !== null ? a.memoizedProps : l
        )), u & 1024 && (Hf = !0);
        break;
      case 6:
        if (il(l, t, e), cl(t), u & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          l = t.memoizedProps, e = t.stateNode;
          try {
            e.nodeValue = l, rt = !0;
          } catch (_) {
            bt(t, t.return, _);
          }
        }
        break;
      case 3:
        if (rt = !1, Hi = null, n = Gl, Gl = an(l.containerInfo), il(l, t, e), Gl = n, cl(t), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            hu(l.containerInfo);
          } catch (_) {
            bt(t, t.return, _);
          }
        Hf && (Hf = !1, Qd(t)), rt = !1;
        break;
      case 4:
        u = Il, Il = Vt, a = or(), n = Gl, Gl = an(
          t.stateNode.containerInfo
        ), il(l, t, e), cl(t), Gl = n, rt && ku && (gi = !0), rt = a, Il = u;
        break;
      case 12:
        il(l, t, e), cl(t);
        break;
      case 31:
        il(l, t, e), cl(t), u & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, bi(t, l)));
        break;
      case 13:
        il(l, t, e), cl(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ti = vl()), u & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, bi(t, l)));
        break;
      case 22:
        n = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var f = Vt, s = ht, g = Il;
        Vt = f || n, Il = g || n, ht = s || i, il(l, t, e), ht = s, Il = g, Vt = f, cl(t), u & 8192 && (l = t.stateNode, l._visibility = n ? l._visibility & -2 : l._visibility | 1, !n || a === null || i || Vt || ht || (l = i || ht, e = Vt, a = ht, Vt = n || Vt, ht = l, we(t, 2), Vt = e, ht = a), !n && Il || Bf(t, n)), u & 4 && (l = t.updateQueue, l !== null && (e = l.retryQueue, e !== null && (l.retryQueue = null, bi(t, e))));
        break;
      case 19:
        il(l, t, e), cl(t), u & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, bi(t, l)));
        break;
      case 30:
        u & 512 && (ht || a === null || It(a, a.return)), u = or(), n = ku, i = (e & 335544064) === e, f = t.memoizedProps, ku = i && oe(
          f.default,
          f.update
        ) !== "none", il(l, t, e), cl(t), i && a !== null && rt && (t.flags |= 4), ku = n, rt = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (ht || a === null || It(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        il(l, t, e), cl(t);
    }
  }
  function cl(t) {
    var l = t.flags;
    if (l & 2) {
      try {
        for (var e, a = t.return; a !== null; ) {
          if (Ad(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = t.return; u !== null; ) {
          if (xf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (_f(u)) break;
          u = u.return;
        }
        var i = a;
        if (e == null) throw Error(o(160));
        switch (e.tag) {
          case 27:
            var f = e.stateNode, s = Af(t);
            mi(
              t,
              s,
              f,
              i
            );
            break;
          case 5:
            var g = e.stateNode;
            e.flags & 32 && (Ra(g, ""), e.flags &= -33);
            var _ = Af(t);
            mi(
              t,
              _,
              g,
              i
            );
            break;
          case 3:
          case 4:
            var N = e.stateNode.containerInfo, h = Af(t);
            Of(
              t,
              h,
              N,
              i
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (p) {
        bt(t, t.return, p);
      }
      t.flags &= -3;
    }
    l & 4096 && (t.flags &= -4097);
  }
  function Qd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var l = t;
        Qd(l), l.tag === 5 && l.flags & 1024 && (l = l.stateNode, vu = !0, l.reset(), vu = !1), t = t.sibling;
      }
  }
  function Wa(t, l) {
    if (l.subtreeFlags & 9270)
      for (l = l.child; l !== null; )
        Vd(l, t), l = l.sibling;
    else Hd(l);
  }
  function Vd(t, l) {
    var e = t.alternate;
    if (e === null) Df(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (jf = Pl = !1, Cd(), Wa(l, t), !Pl && !gi) {
            if (t = Fl, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                e = t[a];
                var u = t[a + 1];
                Mm(e, t[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            t = l.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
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
            )), jf = !0;
          }
          Fl = null;
          break;
        case 5:
          Wa(l, t);
          break;
        case 4:
          a = Pl, Pl = !1, Wa(l, t), Pl && (gi = !0), Pl = a;
          break;
        case 22:
          t.memoizedState === null && (e.memoizedState !== null ? Df(t, !1) : Wa(l, t));
          break;
        case 30:
          a = Pl, u = Cd(), Pl = !1, Wa(l, t), Pl && (t.flags |= 4);
          var n = t.memoizedProps, i = t.stateNode;
          l = fe(n, i), i = fe(e.memoizedProps, i);
          var f = oe(n.default, n.update);
          f === "none" ? l = !1 : (n = e.memoizedState, e.memoizedState = null, e = t.child, rl = 0, l = Uf(
            t,
            e,
            l,
            i,
            f,
            n,
            !0
          ), rl !== (n === null ? 0 : n.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && l ? (uu(
            t,
            t.memoizedProps.onUpdate
          ), Fl = u) : u !== null && (u.push.apply(u, Fl), Fl = u), Pl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Wa(l, t);
      }
  }
  function te(t, l) {
    if (l.subtreeFlags & 8772)
      for (l = l.child; l !== null; )
        Bd(t, l.alternate, l), l = l.sibling;
  }
  function we(t, l) {
    for (t = t.child; t !== null; ) {
      var e = t, a = l;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          qe(4, e, e.return), we(
            e,
            a
          );
          break;
        case 1:
          It(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && Nd(
            e,
            e.return,
            u
          ), we(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Qm(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          It(e, e.return), e.tag !== 5 && e.tag !== 27 || Ju(e), we(
            e,
            a
          );
          break;
        case 6:
          Ju(e);
          break;
        case 26:
          It(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || ht || u.parentNode.removeChild(u), we(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && we(
            e,
            a
          );
          break;
        case 30:
          It(e, e.return), we(
            e,
            a
          );
          break;
        case 7:
          It(e, e.return);
        default:
          we(
            e,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Ll(t, l, e) {
    for (e = (l.subtreeFlags & 8772) !== 0 ? e : e & -2, l = l.child; l !== null; ) {
      var a = l.alternate, u = t, n = l, i = n.flags, f = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Ll(
            u,
            n,
            e
          ), Ku(4, n);
          break;
        case 1:
          if (Ll(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (_) {
              bt(a, a.return, _);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var s = a.stateNode;
            try {
              var g = u.shared.hiddenCallbacks;
              if (g !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < g.length; u++)
                  ds(g[u], s);
            } catch (_) {
              bt(a, a.return, _);
            }
          }
          f && i & 64 && xd(n), $l(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && Od(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || zd(n), Ll(
            u,
            n,
            e
          ), f && a === null && i & 4 && Nf(n), $l(n, n.return);
          break;
        case 6:
          zd(n);
          break;
        case 26:
          s = n.stateNode, n.memoizedState !== null || s === null || Vt || To(
            an(s.ownerDocument),
            n.type,
            s
          ), Ll(
            u,
            n,
            e
          ), f && a === null && i & 4 && Nf(n), $l(n, n.return);
          break;
        case 12:
          Ll(
            u,
            n,
            e
          );
          break;
        case 31:
          Ll(
            u,
            n,
            e
          ), f && i & 4 && Gd(u, n);
          break;
        case 13:
          Ll(
            u,
            n,
            e
          ), f && i & 4 && Ld(u, n);
          break;
        case 22:
          n.memoizedState === null && Ll(
            u,
            n,
            e
          ), $l(n, n.return);
          break;
        case 30:
          Ll(
            u,
            n,
            e
          ), $l(n, n.return);
          break;
        case 7:
          $l(n, n.return);
        default:
          Ll(
            u,
            n,
            e
          );
      }
      l = l.sibling;
    }
  }
  function wf(t, l) {
    var e = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), t = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (t = l.memoizedState.cachePool.pool), t !== e && (t != null && t.refCount++, e != null && Uu(e));
  }
  function Yf(t, l) {
    t = null, l.alternate !== null && (t = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== t && (l.refCount++, t != null && Uu(t));
  }
  function Ul(t, l, e, a) {
    var u = (e & 335544064) === e;
    if (l.subtreeFlags & (u ? 10262 : 10256))
      for (l = l.child; l !== null; )
        Zd(
          t,
          l,
          e,
          a
        ), l = l.sibling;
    else u && Ud(l);
  }
  function Zd(t, l, e, a) {
    var u = (e & 335544064) === e;
    u && l.alternate === null && l.return !== null && l.return.alternate !== null && yi(l);
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Ul(
          t,
          l,
          e,
          a
        ), n & 2048 && Ku(9, l);
        break;
      case 1:
        Ul(
          t,
          l,
          e,
          a
        );
        break;
      case 3:
        Ul(
          t,
          l,
          e,
          a
        ), u && jf && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), n & 2048 && (n = null, l.alternate !== null && (n = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== n && (l.refCount++, n != null && Uu(n)));
        break;
      case 12:
        if (n & 2048) {
          Ul(
            t,
            l,
            e,
            a
          ), n = l.stateNode;
          try {
            var i = l.memoizedProps, f = i.id, s = i.onPostCommit;
            typeof s == "function" && s(
              f,
              l.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (g) {
            bt(l, l.return, g);
          }
        } else
          Ul(
            t,
            l,
            e,
            a
          );
        break;
      case 31:
        Ul(
          t,
          l,
          e,
          a
        );
        break;
      case 13:
        Ul(
          t,
          l,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = l.stateNode, f = l.alternate, l.memoizedState !== null ? (u && f !== null && f.memoizedState === null && yi(f), i._visibility & 2 ? Ul(
          t,
          l,
          e,
          a
        ) : $u(
          t,
          l
        )) : (u && f !== null && f.memoizedState !== null && yi(l), i._visibility & 2 ? Ul(
          t,
          l,
          e,
          a
        ) : (i._visibility |= 2, Ia(
          t,
          l,
          e,
          a,
          (l.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && wf(f, l);
        break;
      case 24:
        Ul(
          t,
          l,
          e,
          a
        ), n & 2048 && Yf(l.alternate, l);
        break;
      case 30:
        u && (n = l.alternate, n !== null && (Wl(n.child, !0), Wl(l.child, !0))), Ul(
          t,
          l,
          e,
          a
        );
        break;
      default:
        Ul(
          t,
          l,
          e,
          a
        );
    }
  }
  function Ia(t, l, e, a, u) {
    for (u = u && ((l.subtreeFlags & 10256) !== 0 || !1), l = l.child; l !== null; ) {
      var n = t, i = l, f = e, s = a, g = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ia(
            n,
            i,
            f,
            s,
            u
          ), Ku(8, i);
          break;
        case 23:
          break;
        case 22:
          var _ = i.stateNode;
          i.memoizedState !== null ? _._visibility & 2 ? Ia(
            n,
            i,
            f,
            s,
            u
          ) : $u(
            n,
            i
          ) : (_._visibility |= 2, Ia(
            n,
            i,
            f,
            s,
            u
          )), u && g & 2048 && wf(
            i.alternate,
            i
          );
          break;
        case 24:
          Ia(
            n,
            i,
            f,
            s,
            u
          ), u && g & 2048 && Yf(i.alternate, i);
          break;
        default:
          Ia(
            n,
            i,
            f,
            s,
            u
          );
      }
      l = l.sibling;
    }
  }
  function $u(t, l) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; ) {
        var e = t, a = l, u = a.flags;
        switch (a.tag) {
          case 22:
            $u(e, a), u & 2048 && wf(
              a.alternate,
              a
            );
            break;
          case 24:
            $u(e, a), u & 2048 && Yf(a.alternate, a);
            break;
          default:
            $u(e, a);
        }
        l = l.sibling;
      }
  }
  var Sa = 8192;
  function ba(t, l, e) {
    if (t.subtreeFlags & Sa)
      for (t = t.child; t !== null; )
        Kd(
          t,
          l,
          e
        ), t = t.sibling;
  }
  function Kd(t, l, e) {
    switch (t.tag) {
      case 26:
        ba(
          t,
          l,
          e
        ), t.flags & Sa && (t.memoizedState !== null ? yy(
          e,
          Gl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (l & 335544128) === l && Pm(e, t)));
        break;
      case 5:
        ba(
          t,
          l,
          e
        ), t.flags & Sa && (t = t.stateNode, (l & 335544128) === l && Pm(e, t));
        break;
      case 3:
      case 4:
        var a = Gl;
        Gl = an(t.stateNode.containerInfo), ba(
          t,
          l,
          e
        ), Gl = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Sa, Sa = 16777216, ba(
          t,
          l,
          e
        ), Sa = a) : ba(
          t,
          l,
          e
        ));
        break;
      case 30:
        if ((t.flags & Sa) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var u = t.stateNode;
          u.paired = null, El === null && (El = /* @__PURE__ */ new Map()), El.set(a, u);
        }
        ba(
          t,
          l,
          e
        );
        break;
      default:
        ba(
          t,
          l,
          e
        );
    }
  }
  function Jd(t) {
    var l = t.alternate;
    if (l !== null && (t = l.child, t !== null)) {
      l.child = null;
      do
        l = t.sibling, t.sibling = null, t = l;
      while (t !== null);
    }
  }
  function Fu(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          Zt = a, $d(
            a,
            t
          );
        }
      Jd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        kd(t), t = t.sibling;
  }
  function kd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Fu(t), t.flags & 2048 && qe(9, t, t.return);
        break;
      case 3:
        Fu(t);
        break;
      case 12:
        Fu(t);
        break;
      case 22:
        var l = t.stateNode;
        t.memoizedState !== null && l._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (l._visibility &= -3, Ei(t)) : Fu(t);
        break;
      default:
        Fu(t);
    }
  }
  function Ei(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          Zt = a, $d(
            a,
            t
          );
        }
      Jd(t);
    }
    for (t = t.child; t !== null; ) {
      switch (l = t, l.tag) {
        case 0:
        case 11:
        case 15:
          qe(8, l, l.return), Ei(l);
          break;
        case 22:
          e = l.stateNode, e._visibility & 2 && (e._visibility &= -3, Ei(l));
          break;
        default:
          Ei(l);
      }
      t = t.sibling;
    }
  }
  function $d(t, l) {
    for (; Zt !== null; ) {
      var e = Zt;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          qe(8, e, l);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Uu(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Zt = a;
      else
        t: for (e = t; Zt !== null; ) {
          a = Zt;
          var u = a.sibling, n = a.return;
          if (wd(a), a === e) {
            Zt = null;
            break t;
          }
          if (u !== null) {
            u.return = n, Zt = u;
            break t;
          }
          Zt = n;
        }
    }
  }
  var sh = {
    getCacheForType: function(t) {
      var l = $t(jt), e = l.data.get(t);
      return e === void 0 && (e = t(), l.data.set(t, e)), e;
    },
    cacheSignal: function() {
      return $t(jt).controller.signal;
    }
  }, dh = typeof WeakMap == "function" ? WeakMap : Map, mt = 0, xt = null, at = null, nt = 0, St = 0, pl = null, Ye = !1, Pa = !1, Gf = !1, Se = 0, Rt = 0, Ge = 0, Ea = 0, pi = 0, Tl = 0, tu = 0, Wu = null, dl = null, Lf = !1, Ti = 0, Fd = 0, _i = 1 / 0, xi = null, Le = null, Dt = 0, Xl = null, pa = null, le = 0, Xf = 0, Qf = null, Wd = null, lu = null, eu = null, au = null, Iu = 0, Ni = null;
  function _l() {
    return (mt & 2) !== 0 && nt !== 0 ? nt & -nt : L.T !== null ? Pf() : tr();
  }
  function Id() {
    if (Tl === 0)
      if ((nt & 536870912) === 0 || tt) {
        var t = bn;
        bn <<= 1, (bn & 3932160) === 0 && (bn = 262144), Tl = t;
      } else Tl = 536870912;
    return t = Ft.current, t !== null && (t.flags |= 32), Tl;
  }
  function uu(t, l) {
    if (l != null) {
      var e = t.stateNode, a = e.ref;
      a === null && (a = e.ref = Rm(
        fe(t.memoizedProps, e)
      )), eu === null && (eu = []), eu.push(l.bind(null, a));
    }
  }
  function ml(t, l, e) {
    (t === xt && (St === 2 || St === 9) || t.cancelPendingCommit !== null) && (nu(t, 0), Xe(
      t,
      nt,
      Tl,
      !1
    )), bu(t, e), ((mt & 2) === 0 || t !== xt) && (t === xt && ((mt & 2) === 0 && (Ea |= e), Rt === 4 && Xe(
      t,
      nt,
      Tl,
      !1
    )), ee(t));
  }
  function Pd(t, l, e) {
    if ((mt & 6) !== 0) throw Error(o(327));
    var a = !e && (l & 127) === 0 && (l & t.expiredLanes) === 0 || Su(t, l), u = a ? hh(t, l) : Zf(t, l, !0), n = a;
    do {
      if (u === 0) {
        Pa && !a && Xe(t, l, 0, !1);
        break;
      } else {
        if (e = t.current.alternate, n && !mh(e)) {
          u = Zf(t, l, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = l, t.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            l = i;
            t: {
              var f = t;
              u = Wu;
              var s = f.current.memoizedState.isDehydrated;
              if (s && (nu(f, i).flags |= 256), i = Zf(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Gf && !s) {
                  f.errorRecoveryDisabledLanes |= n, Ea |= n, u = 4;
                  break t;
                }
                n = dl, dl = u, n !== null && (dl === null ? dl = n : dl.push.apply(
                  dl,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          nu(t, 0), Xe(t, l, 0, !0);
          break;
        }
        t: {
          switch (a = t, n = u, n) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((l & 4194048) !== l && (l & 62914560) !== l)
                break;
            case 6:
              Xe(
                a,
                l,
                Tl,
                !Ye
              );
              break t;
            case 2:
              dl = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((l & 62914560) === l && (u = Ti + 300 - vl(), 10 < u)) {
            if (Xe(
              a,
              l,
              Tl,
              !Ye
            ), pn(a, 0, !0) !== 0) break t;
            le = l, a.timeoutHandle = ro(
              tm.bind(
                null,
                a,
                e,
                dl,
                xi,
                Lf,
                l,
                Tl,
                Ea,
                tu,
                Ye,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break t;
          }
          tm(
            a,
            e,
            dl,
            xi,
            Lf,
            l,
            Tl,
            Ea,
            tu,
            Ye,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ee(t);
  }
  function tm(t, l, e, a, u, n, i, f, s, g, _, N, h, p) {
    t.timeoutHandle = -1;
    var R = l.subtreeFlags, w = (n & 335544064) === n;
    if (N = null, (w || R & 8192 || (R & 16785408) === 16785408) && (N = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Kl
    }, El = null, Kd(
      l,
      n,
      N
    ), w && (R = N, w = t.containerInfo, w = (w.nodeType === 9 ? w : w.ownerDocument).__reactViewTransition, w != null && (R.count++, R.waitingForViewTransition = !0, R = cn.bind(R), w.finished.then(R, R))), R = (n & 62914560) === n ? Ti - vl() : (n & 4194048) === n ? Fd - vl() : 0, R = gy(
      N,
      R
    ), R !== null)) {
      le = n, t.cancelPendingCommit = R(
        fm.bind(
          null,
          t,
          l,
          n,
          e,
          a,
          u,
          i,
          f,
          s,
          g,
          _,
          N,
          null,
          h,
          p
        )
      ), Xe(t, n, i, !g);
      return;
    }
    fm(
      t,
      l,
      n,
      e,
      a,
      u,
      i,
      f,
      s,
      g,
      _,
      N
    );
  }
  function mh(t) {
    for (var l = t; ; ) {
      var e = l.tag;
      if ((e === 0 || e === 11 || e === 15) && l.flags & 16384 && (e = l.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!Sl(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = l.child, l.subtreeFlags & 16384 && e !== null)
        e.return = l, l = e;
      else {
        if (l === t) break;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t) return !0;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    }
    return !0;
  }
  function Xe(t, l, e, a) {
    l = $o(t, l), l &= ~pi, l &= ~Ea, t.suspendedLanes |= l, t.pingedLanes &= ~l, a && (t.warmLanes |= l), a = t.expirationTimes;
    for (var u = l; 0 < u; ) {
      var n = 31 - yl(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && Wo(t, e, l);
  }
  function zi() {
    return (mt & 6) === 0 ? (Pu(0), !1) : !0;
  }
  function Vf() {
    if (at !== null) {
      if (St === 0)
        var t = at.return;
      else
        t = at, de = fa = null, Wc(t), Za = null, Bu = 0, t = at;
      for (; t !== null; )
        _d(t.alternate, t), t = t.return;
      at = null;
    }
  }
  function nu(t, l) {
    var e = t.timeoutHandle;
    return e !== -1 && (t.timeoutHandle = -1, qh(e)), e = t.cancelPendingCommit, e !== null && (t.cancelPendingCommit = null, e()), le = 0, Vf(), xt = t, at = e = re(t.current, null), nt = l, St = 0, pl = null, Ye = !1, Pa = Su(t, l), Gf = !1, tu = Tl = pi = Ea = Ge = Rt = 0, dl = Wu = null, Lf = !1, Se = $o(t, l), Hn(), e;
  }
  function lm(t, l) {
    I = null, L.H = ni, l === Va || l === Zn ? (l = fs(), St = 3) : l === wc ? (l = fs(), St = 4) : St = l === mf ? 8 : l !== null && typeof l == "object" && typeof l.then == "function" ? 6 : 1, pl = l, at === null && (Rt = 1, ii(
      t,
      Dl(l, t.current)
    ));
  }
  function em() {
    var t = Ft.current;
    return t === null ? !0 : (nt & 4194048) === nt ? el === null : (nt & 62914560) === nt || (nt & 536870912) !== 0 ? t === el : !1;
  }
  function am() {
    var t = L.H;
    return L.H = ni, t === null ? ni : t;
  }
  function um() {
    var t = L.A;
    return L.A = sh, t;
  }
  function Ai() {
    Rt = 4, Ye || (nt & 4194048) !== nt && Ft.current !== null || (Pa = !0), (Ge & 134217727) === 0 && (Ea & 134217727) === 0 || xt === null || Xe(
      xt,
      nt,
      Tl,
      !1
    );
  }
  function Zf(t, l, e) {
    var a = mt;
    mt |= 2;
    var u = am(), n = um();
    (xt !== t || nt !== l) && (xi = null, nu(t, l)), l = !1;
    var i = Rt;
    t: do
      try {
        if (St !== 0 && at !== null) {
          var f = at, s = pl;
          switch (St) {
            case 8:
              Vf(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Ft.current === null && (l = !0);
              var g = St;
              if (St = 0, pl = null, iu(t, f, s, g), e && Pa) {
                i = 0;
                break t;
              }
              break;
            default:
              g = St, St = 0, pl = null, iu(t, f, s, g);
          }
        }
        vh(), i = Rt;
        break;
      } catch (_) {
        lm(t, _);
      }
    while (!0);
    return l && t.shellSuspendCounter++, de = fa = null, mt = a, L.H = u, L.A = n, at === null && (xt = null, nt = 0, Hn()), i;
  }
  function vh() {
    for (; at !== null; ) nm(at);
  }
  function hh(t, l) {
    var e = mt;
    mt |= 2;
    var a = am(), u = um();
    xt !== t || nt !== l ? (xi = null, _i = vl() + 500, nu(t, l)) : Pa = Su(
      t,
      l
    );
    t: do
      try {
        if (St !== 0 && at !== null) {
          l = at;
          var n = pl;
          l: switch (St) {
            case 1:
              St = 0, pl = null, iu(t, l, n, 1);
              break;
            case 2:
            case 9:
              if (is(n)) {
                St = 0, pl = null, im(l);
                break;
              }
              l = function() {
                St !== 2 && St !== 9 || xt !== t || (St = 7), ee(t);
              }, n.then(l, l);
              break t;
            case 3:
              St = 7;
              break t;
            case 4:
              St = 5;
              break t;
            case 7:
              is(n) ? (St = 0, pl = null, im(l)) : (St = 0, pl = null, iu(t, l, n, 7));
              break;
            case 5:
              var i = null;
              switch (at.tag) {
                case 26:
                  i = at.memoizedState;
                case 5:
                case 27:
                  var f = at;
                  if (i ? Wm(i) : f.stateNode.complete) {
                    St = 0, pl = null;
                    var s = f.sibling;
                    if (s !== null) at = s;
                    else {
                      var g = f.return;
                      g !== null ? (at = g, Oi(g)) : at = null;
                    }
                    break l;
                  }
              }
              St = 0, pl = null, iu(t, l, n, 5);
              break;
            case 6:
              St = 0, pl = null, iu(t, l, n, 6);
              break;
            case 8:
              Vf(), Rt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        yh();
        break;
      } catch (_) {
        lm(t, _);
      }
    while (!0);
    return de = fa = null, L.H = a, L.A = u, mt = e, at !== null ? 0 : (xt = null, nt = 0, Hn(), Rt);
  }
  function yh() {
    for (; at !== null && !Uv(); )
      nm(at);
  }
  function nm(t) {
    var l = pd(t.alternate, t, Se);
    t.memoizedProps = t.pendingProps, l === null ? Oi(t) : at = l;
  }
  function im(t) {
    var l = t, e = l.alternate;
    switch (l.tag) {
      case 15:
      case 0:
        l = vd(
          e,
          l,
          l.pendingProps,
          l.type,
          void 0,
          nt
        );
        break;
      case 11:
        l = vd(
          e,
          l,
          l.pendingProps,
          l.type.render,
          l.ref,
          nt
        );
        break;
      case 5:
        Wc(l);
        var a = l;
        a === Qt && (tt ? (Gn(a), a.tag === 5 && a.stateNode != null && (zt = a.stateNode)) : (Gn(a), tt = !0));
      default:
        _d(e, l), l = at = $r(l, Se), l = pd(e, l, Se);
    }
    t.memoizedProps = t.pendingProps, l === null ? Oi(t) : at = l;
  }
  function iu(t, l, e, a) {
    de = fa = null, Wc(l), Za = null, Bu = 0;
    var u = l.return;
    try {
      if (ah(
        t,
        u,
        l,
        e,
        nt
      )) {
        Rt = 1, ii(
          t,
          Dl(e, t.current)
        ), at = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw at = u, n;
      Rt = 1, ii(
        t,
        Dl(e, t.current)
      ), at = null;
      return;
    }
    l.flags & 32768 ? (tt || a === 1 ? t = !0 : Pa || (nt & 536870912) !== 0 ? t = !1 : (Ye = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Ft.current, a !== null && a.tag === 13 && (a.flags |= 16384))), cm(l, t)) : Oi(l);
  }
  function Oi(t) {
    var l = t;
    do {
      if ((l.flags & 32768) !== 0) {
        cm(
          l,
          Ye
        );
        return;
      }
      t = l.return;
      var e = ch(
        l.alternate,
        l,
        Se
      );
      if (e !== null) {
        at = e;
        return;
      }
      if (l = l.sibling, l !== null) {
        at = l;
        return;
      }
      at = l = t;
    } while (l !== null);
    Rt === 0 && (Rt = 5);
  }
  function cm(t, l) {
    do {
      var e = fh(t.alternate, t);
      if (e !== null) {
        e.flags &= 32767, at = e;
        return;
      }
      if (e = t.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !l && (t = t.sibling, t !== null)) {
        at = t;
        return;
      }
      at = t = e;
    } while (t !== null);
    Rt = 6, at = null;
  }
  function fm(t, l, e, a, u, n, i, f, s, g, _, N) {
    t.cancelPendingCommit = null;
    do
      Di();
    while (Dt !== 0);
    if ((mt & 6) !== 0) throw Error(o(327));
    if (l !== null) {
      if (l === t.current) throw Error(o(177));
      t === xt && (at = xt = null, nt = 0), pa = l, Xl = t, le = e, Qf = u, Wd = a, gh(
        t,
        l,
        e,
        i,
        f,
        s,
        N
      );
    }
  }
  function gh(t, l, e, a, u, n, i) {
    var f = l.lanes | l.childLanes;
    if (Xf = f, f |= Nc, Qv(
      t,
      e,
      f,
      a,
      u,
      n
    ), eu = null, (e & 335544064) === e ? (au = Z0(t), a = 10262) : (au = null, a = 10256), (l.subtreeFlags & a) !== 0 || (l.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, _h(gn, function() {
      return $f(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), vi = !1, a = (l.flags & 13878) !== 0, (l.subtreeFlags & 13878) !== 0 || a) {
      a = L.T, L.T = null, u = $.p, $.p = 2, n = mt, mt |= 4;
      try {
        oh(t, l, e);
      } finally {
        mt = n, $.p = u, L.T = a;
      }
    }
    Dt = 1, vi ? lu = Qh(
      i,
      t.containerInfo,
      au,
      Kf,
      Jf,
      bh,
      kf,
      $f,
      Sh
    ) : (Kf(), Jf(), kf());
  }
  function Sh(t) {
    if (Dt !== 0) {
      var l = Xl.onRecoverableError;
      l(t, { componentStack: null });
    }
  }
  function bh() {
    Dt === 3 && (Dt = 0, Vd(pa, Xl), Dt = 4);
  }
  function Kf() {
    if (Dt === 1) {
      Dt = 0;
      var t = Xl, l = pa, e = le, a = (l.flags & 13878) !== 0;
      if ((l.subtreeFlags & 13878) !== 0 || a) {
        a = L.T, L.T = null;
        var u = $.p;
        $.p = 2;
        var n = mt;
        mt |= 4;
        try {
          ku = gi = !1, Xd(l, t, e), e = co;
          var i = Yr(t.containerInfo), f = e.focusedElem, s = e.selectionRange;
          if (i !== f && f && f.ownerDocument && wr(
            f.ownerDocument.documentElement,
            f
          )) {
            if (s !== null && Ec(f)) {
              var g = s.start, _ = s.end;
              if (_ === void 0 && (_ = g), "selectionStart" in f)
                f.selectionStart = g, f.selectionEnd = Math.min(
                  _,
                  f.value.length
                );
              else {
                var N = f.ownerDocument || document, h = N && N.defaultView || window;
                if (h.getSelection) {
                  var p = h.getSelection(), R = f.textContent.length, w = Math.min(s.start, R), P = s.end === void 0 ? w : Math.min(s.end, R);
                  !p.extend && w > P && (i = P, P = w, w = i);
                  var y = qr(
                    f,
                    w
                  ), m = qr(
                    f,
                    P
                  );
                  if (y && m && (p.rangeCount !== 1 || p.anchorNode !== y.node || p.anchorOffset !== y.offset || p.focusNode !== m.node || p.focusOffset !== m.offset)) {
                    var E = N.createRange();
                    E.setStart(y.node, y.offset), p.removeAllRanges(), w > P ? (p.addRange(E), p.extend(m.node, m.offset)) : (E.setEnd(m.node, m.offset), p.addRange(E));
                  }
                }
              }
            }
            for (N = [], p = f; p = p.parentNode; )
              p.nodeType === 1 && N.push({
                element: p,
                left: p.scrollLeft,
                top: p.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < N.length; f++) {
              var x = N[f];
              x.element.scrollLeft = x.left, x.element.scrollTop = x.top;
            }
          }
          vu = !!io, co = io = null;
        } finally {
          mt = n, $.p = u, L.T = a;
        }
      }
      t.current = l, Dt = 2;
    }
  }
  function Jf() {
    if (Dt === 2) {
      Dt = 0;
      var t = Xl, l = pa, e = (l.flags & 8772) !== 0;
      if ((l.subtreeFlags & 8772) !== 0 || e) {
        e = L.T, L.T = null;
        var a = $.p;
        $.p = 2;
        var u = mt;
        mt |= 4;
        try {
          Bd(t, l.alternate, l);
        } finally {
          mt = u, $.p = a, L.T = e;
        }
      }
      Dt = 3;
    }
  }
  function kf() {
    if (Dt === 4 || Dt === 3) {
      Dt = 0;
      var t = lu;
      lu = null, Hv();
      var l = Xl, e = pa, a = le, u = Wd, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Dt = 5 : (Dt = 0, pa = Xl = null, om(l, l.pendingLanes)), n = l.pendingLanes, n === 0 && (Le = null), ec(a), e = e.stateNode, hl && typeof hl.onCommitFiberRoot == "function")
        try {
          hl.onCommitFiberRoot(
            gu,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = L.T, n = $.p, $.p = 2, L.T = null;
        try {
          for (var i = l.onRecoverableError, f = 0; f < u.length; f++) {
            var s = u[f];
            i(s.value, {
              componentStack: s.stack
            });
          }
        } finally {
          L.T = e, $.p = n;
        }
      }
      if (u = eu, i = au, au = null, u !== null && (eu = null, i === null && (i = []), t !== null))
        for (s = 0; s < u.length; s++)
          e = (0, u[s])(
            i
          ), e !== void 0 && t.finished.finally(e);
      (le & 3) !== 0 && Di(), ee(l), n = l.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? l === Ni ? Iu++ : (Iu = 0, Ni = l) : (Iu = 0, Ni = null), Pu(0);
    }
  }
  function om(t, l) {
    (t.pooledCacheLanes &= l) === 0 && (l = t.pooledCache, l != null && (t.pooledCache = null, Uu(l)));
  }
  function Di() {
    return lu !== null && (lu.skipTransition(), lu = null), Kf(), Jf(), kf(), $f();
  }
  function $f() {
    if (Dt !== 5) return !1;
    var t = Xl, l = Xf;
    Xf = 0;
    var e = ec(le), a = L.T, u = $.p;
    try {
      $.p = 32 > e ? 32 : e, L.T = null, e = Qf, Qf = null;
      var n = Xl, i = le;
      if (Dt = 0, pa = Xl = null, le = 0, (mt & 6) !== 0) throw Error(o(331));
      var f = mt;
      if (mt |= 4, kd(n.current), Zd(
        n,
        n.current,
        i,
        e
      ), mt = f, Pu(0, !1), hl && typeof hl.onPostCommitFiberRoot == "function")
        try {
          hl.onPostCommitFiberRoot(gu, n);
        } catch {
        }
      return !0;
    } finally {
      $.p = u, L.T = a, om(t, l);
    }
  }
  function rm(t, l, e) {
    l = Dl(e, l), l = df(t.stateNode, l, 2), t = Ue(t, l, 2), t !== null && (bu(t, 2), ee(t));
  }
  function bt(t, l, e) {
    if (t.tag === 3)
      rm(t, t, e);
    else
      for (; l !== null; ) {
        if (l.tag === 3) {
          rm(
            l,
            t,
            e
          );
          break;
        } else if (l.tag === 1) {
          var a = l.stateNode;
          if (typeof l.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Le === null || !Le.has(a))) {
            t = Dl(e, t), e = id(2), a = Ue(l, e, 2), a !== null && (cd(
              e,
              a,
              l,
              t
            ), bu(a, 2), ee(a));
            break;
          }
        }
        l = l.return;
      }
  }
  function Ff(t, l, e) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new dh();
      var u = /* @__PURE__ */ new Set();
      a.set(l, u);
    } else
      u = a.get(l), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(l, u));
    u.has(e) || (Gf = !0, u.add(e), t = Eh.bind(null, t, l, e), l.then(t, t));
  }
  function Eh(t, l, e) {
    var a = t.pingCache;
    a !== null && a.delete(l), t.pingedLanes |= t.suspendedLanes & e, t.warmLanes &= ~e, xt === t && (nt & e) === e && ((Rt === 4 || Rt === 3 && (nt & 62914560) === nt && 300 > vl() - Ti) && (mt & 2) === 0 ? nu(t, 0) : pi |= e, tu === nt && (tu = 0)), ee(t);
  }
  function sm(t, l) {
    l === 0 && (l = Fo()), t = na(t, l), t !== null && (bu(t, l), ee(t));
  }
  function ph(t) {
    var l = t.memoizedState, e = 0;
    l !== null && (e = l.retryLane), sm(t, e);
  }
  function Th(t, l) {
    var e = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, u = t.memoizedState;
        u !== null && (e = u.retryLane);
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
    a !== null && a.delete(l), sm(t, e);
  }
  function _h(t, l) {
    return Ii(t, l);
  }
  var cu = null, fu = null, Wf = !1, Ci = !1, If = !1, Qe = 0;
  function ee(t) {
    t !== fu && t.next === null && (fu === null ? cu = fu = t : fu = fu.next = t), Ci = !0, Wf || (Wf = !0, Nh());
  }
  function Pu(t, l) {
    if (!If && Ci) {
      If = !0;
      do
        for (var e = !1, a = cu; a !== null; ) {
          if (t !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, f = a.pingedLanes;
              n = (1 << 31 - yl(42 | t) + 1) - 1, n &= u & ~(i & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, hm(a, n));
          } else
            n = nt, n = pn(
              a,
              a === xt ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || Su(a, n) || (e = !0, hm(a, n));
          a = a.next;
        }
      while (e);
      If = !1;
    }
  }
  function xh() {
    dm();
  }
  function dm() {
    Ci = Wf = !1;
    var t = 0;
    Qe !== 0 && Bh() && (t = Qe);
    for (var l = vl(), e = null, a = cu; a !== null; ) {
      var u = a.next, n = mm(a, l);
      n === 0 ? (a.next = null, e === null ? cu = u : e.next = u, u === null && (fu = e)) : (e = a, (t !== 0 || (n & 3) !== 0) && (Ci = !0)), a = u;
    }
    Dt !== 0 && Dt !== 5 || Pu(t), Qe !== 0 && (Qe = 0);
  }
  function mm(t, l) {
    for (var e = t.suspendedLanes, a = t.pingedLanes, u = t.expirationTimes, n = t.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - yl(n), f = 1 << i, s = u[i];
      s === -1 ? ((f & e) === 0 || (f & a) !== 0) && (u[i] = Xv(f, l)) : s <= l && (t.expiredLanes |= f), n &= ~f;
    }
    if (l = xt, e = nt, e = pn(
      t,
      t === l ? e : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, e === 0 || t === l && (St === 2 || St === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && Pi(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((e & 3) === 0 || Su(t, e)) {
      if (l = e & -e, l === t.callbackPriority) return l;
      switch (a !== null && Pi(a), ec(e)) {
        case 2:
        case 8:
          e = Jo;
          break;
        case 32:
          e = gn;
          break;
        case 268435456:
          e = ko;
          break;
        default:
          e = gn;
      }
      return a = vm.bind(null, t), e = Ii(e, a), t.callbackPriority = l, t.callbackNode = e, l;
    }
    return a !== null && a !== null && Pi(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function vm(t, l) {
    if (Dt !== 0 && Dt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var e = t.callbackNode;
    if (Di() && t.callbackNode !== e)
      return null;
    var a = nt;
    return a = pn(
      t,
      t === xt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Pd(t, a, l), mm(t, vl()), t.callbackNode != null && t.callbackNode === e ? vm.bind(null, t) : null);
  }
  function hm(t, l) {
    if (Di()) return null;
    Pd(t, l, !0);
  }
  function Nh() {
    wh(function() {
      (mt & 6) !== 0 ? Ii(
        Ko,
        xh
      ) : dm();
    });
  }
  function Pf() {
    if (Qe === 0) {
      var t = sa;
      t === 0 && (t = Sn, Sn <<= 1, (Sn & 261888) === 0 && (Sn = 256)), Qe = t;
    }
    return Qe;
  }
  function ym(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : zn(t);
  }
  function zh(t, l, e, a, u) {
    if (l === "submit" && e && e.stateNode === u) {
      var n = ym(
        (u[fl] || null).action
      ), i = a.submitter;
      i && (l = (l = i[fl] || null) ? ym(l.formAction) : i.getAttribute("formAction"), l !== null && (n = l, i = null));
      var f = new Cn(
        "action",
        "action",
        null,
        a,
        u
      );
      t.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Qe !== 0) {
                  var s = new FormData(u, i);
                  cf(
                    e,
                    {
                      pending: !0,
                      data: s,
                      method: u.method,
                      action: n
                    },
                    null,
                    s
                  );
                }
              } else
                typeof n == "function" && (f.preventDefault(), s = new FormData(u, i), cf(
                  e,
                  {
                    pending: !0,
                    data: s,
                    method: u.method,
                    action: n
                  },
                  n,
                  s
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var to = 0; to < xc.length; to++) {
    var lo = xc[to], Ah = lo.toLowerCase(), Oh = lo[0].toUpperCase() + lo.slice(1);
    wl(
      Ah,
      "on" + Oh
    );
  }
  wl(Xr, "onAnimationEnd"), wl(Qr, "onAnimationIteration"), wl(Vr, "onAnimationStart"), wl("dblclick", "onDoubleClick"), wl("focusin", "onFocus"), wl("focusout", "onBlur"), wl(q0, "onTransitionRun"), wl(w0, "onTransitionStart"), wl(Y0, "onTransitionCancel"), wl(Zr, "onTransitionEnd"), Ca("onMouseEnter", ["mouseout", "mouseover"]), Ca("onMouseLeave", ["mouseout", "mouseover"]), Ca("onPointerEnter", ["pointerout", "pointerover"]), Ca("onPointerLeave", ["pointerout", "pointerover"]), ea(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ea(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ea("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ea(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ea(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ea(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var tn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Dh = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tn)
  );
  function gm(t, l) {
    l = (l & 4) !== 0;
    for (var e = 0; e < t.length; e++) {
      var a = t[e], u = a.event;
      a = a.listeners;
      t: {
        var n = void 0;
        if (l)
          for (var i = a.length - 1; 0 <= i; i--) {
            var f = a[i], s = f.instance, g = f.currentTarget;
            if (f = f.listener, s !== n && u.isPropagationStopped())
              break t;
            n = f, u.currentTarget = g;
            try {
              n(u);
            } catch (_) {
              Un(_);
            }
            u.currentTarget = null, n = s;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (f = a[i], s = f.instance, g = f.currentTarget, f = f.listener, s !== n && u.isPropagationStopped())
              break t;
            n = f, u.currentTarget = g;
            try {
              n(u);
            } catch (_) {
              Un(_);
            }
            u.currentTarget = null, n = s;
          }
      }
    }
  }
  function ut(t, l) {
    var e = l[er];
    e === void 0 && (e = l[er] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    e.has(a) || (Sm(l, t, 2, !1), e.add(a));
  }
  function eo(t, l, e) {
    var a = 0;
    l && (a |= 4), Sm(
      e,
      t,
      a,
      l
    );
  }
  var Mi = "_reactListening" + Math.random().toString(36).slice(2);
  function ao(t) {
    if (!t[Mi]) {
      t[Mi] = !0, nr.forEach(function(e) {
        e !== "selectionchange" && (Dh.has(e) || eo(e, !1, t), eo(e, !0, t));
      });
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      l === null || l[Mi] || (l[Mi] = !0, eo("selectionchange", !1, l));
    }
  }
  function Sm(t, l, e, a) {
    switch (cv(l)) {
      case 2:
        var u = py;
        break;
      case 8:
        u = Ty;
        break;
      default:
        u = xo;
    }
    e = u.bind(
      null,
      l,
      e,
      t
    ), u = void 0, !rc || l !== "touchstart" && l !== "touchmove" && l !== "wheel" || (u = !0), a ? u !== void 0 ? t.addEventListener(l, e, {
      capture: !0,
      passive: u
    }) : t.addEventListener(l, e, !0) : u !== void 0 ? t.addEventListener(l, e, {
      passive: u
    }) : t.addEventListener(l, e, !1);
  }
  function uo(t, l, e, a, u) {
    var n = a;
    if ((l & 1) === 0 && (l & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var f = a.stateNode.containerInfo;
          if (f === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var s = i.tag;
              if ((s === 3 || s === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; f !== null; ) {
            if (i = la(f), i === null) return;
            if (s = i.tag, s === 5 || s === 6 || s === 26 || s === 27) {
              a = n = i;
              continue t;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    Sr(function() {
      var g = n, _ = fc(e), N = [];
      t: {
        var h = Kr.get(t);
        if (h !== void 0) {
          var p = Cn, R = t;
          switch (t) {
            case "keypress":
              if (On(e) === 0) break t;
            case "keydown":
            case "keyup":
              p = m0;
              break;
            case "focusin":
              R = "focus", p = vc;
              break;
            case "focusout":
              R = "blur", p = vc;
              break;
            case "beforeblur":
            case "afterblur":
              p = vc;
              break;
            case "click":
              if (e.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              p = pr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              p = l0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              p = S0;
              break;
            case Xr:
            case Qr:
            case Vr:
              p = u0;
              break;
            case Zr:
              p = E0;
              break;
            case "scroll":
            case "scrollend":
              p = Pv;
              break;
            case "wheel":
              p = T0;
              break;
            case "copy":
            case "cut":
            case "paste":
              p = i0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              p = _r;
              break;
            case "submit":
              p = y0;
              break;
            case "toggle":
            case "beforetoggle":
              p = x0;
          }
          var w = (l & 4) !== 0, P = !w && (t === "scroll" || t === "scrollend"), y = w ? h !== null ? h + "Capture" : null : h;
          w = [];
          for (var m = g, E; m !== null; ) {
            var x = m;
            if (E = x.stateNode, x = x.tag, x !== 5 && x !== 26 && x !== 27 || E === null || y === null || (x = Tu(m, y), x != null && w.push(
              ln(m, x, E)
            )), P) break;
            m = m.return;
          }
          0 < w.length && (h = new p(
            h,
            R,
            null,
            e,
            _
          ), N.push({ event: h, listeners: w }));
        }
      }
      if ((l & 7) === 0) {
        t: {
          if (p = t === "mouseover" || t === "pointerover", h = t === "mouseout" || t === "pointerout", p && e !== cc && (R = e.relatedTarget || e.fromElement) && (la(R) || R[Aa]))
            break t;
          (h || p) && (R = _.window === _ ? _ : (p = _.ownerDocument) ? p.defaultView || p.parentWindow : window, h ? (p = e.relatedTarget || e.toElement, h = g, p = p ? la(p) : null, p !== null && (P = T(p), w = p.tag, p !== P || w !== 5 && w !== 27 && w !== 6) && (p = null)) : (h = null, p = g), h !== p && (w = pr, x = "onMouseLeave", y = "onMouseEnter", m = "mouse", (t === "pointerout" || t === "pointerover") && (w = _r, x = "onPointerLeave", y = "onPointerEnter", m = "pointer"), P = h == null ? R : pu(h), E = p == null ? R : pu(p), R = new w(
            x,
            m + "leave",
            h,
            e,
            _
          ), R.target = P, R.relatedTarget = E, x = null, la(_) === g && (w = new w(
            y,
            m + "enter",
            p,
            e,
            _
          ), w.target = E, w.relatedTarget = P, x = w), P = x, w = h && p ? ll(
            h,
            p,
            Ch
          ) : null, h !== null && bm(
            N,
            R,
            h,
            w,
            !1
          ), p !== null && P !== null && bm(
            N,
            P,
            p,
            w,
            !0
          )));
        }
        t: {
          if (h = g ? pu(g) : window, p = h.nodeName && h.nodeName.toLowerCase(), p === "select" || p === "input" && h.type === "file")
            var B = Mr;
          else if (Dr(h))
            if (Rr)
              B = H0;
            else {
              B = R0;
              var it = M0;
            }
          else
            p = h.nodeName, !p || p.toLowerCase() !== "input" || h.type !== "checkbox" && h.type !== "radio" ? g && ic(g.elementType) && (B = Mr) : B = U0;
          if (B && (B = B(t, g))) {
            Cr(
              N,
              B,
              e,
              _
            );
            break t;
          }
          it && it(t, h, g);
        }
        switch (it = g ? pu(g) : window, t) {
          case "focusin":
            (Dr(it) || it.contentEditable === "true") && (Ba = it, pc = g, Cu = null);
            break;
          case "focusout":
            Cu = pc = Ba = null;
            break;
          case "mousedown":
            Tc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Tc = !1, Gr(N, e, _);
            break;
          case "selectionchange":
            if (B0) break;
          case "keydown":
          case "keyup":
            Gr(N, e, _);
        }
        var X;
        if (yc)
          t: {
            switch (t) {
              case "compositionstart":
                var Z = "onCompositionStart";
                break t;
              case "compositionend":
                Z = "onCompositionEnd";
                break t;
              case "compositionupdate":
                Z = "onCompositionUpdate";
                break t;
            }
            Z = void 0;
          }
        else
          ja ? Ar(t, e) && (Z = "onCompositionEnd") : t === "keydown" && e.keyCode === 229 && (Z = "onCompositionStart");
        Z && (xr && e.locale !== "ko" && (ja || Z !== "onCompositionStart" ? Z === "onCompositionEnd" && ja && (X = br()) : (xe = _, sc = "value" in xe ? xe.value : xe.textContent, ja = !0)), it = Ri(g, Z), 0 < it.length && (Z = new Tr(
          Z,
          t,
          null,
          e,
          _
        ), N.push({ event: Z, listeners: it }), X ? Z.data = X : (X = Or(e), X !== null && (Z.data = X)))), (X = z0 ? A0(t, e) : O0(t, e)) && (Z = Ri(g, "onBeforeInput"), 0 < Z.length && (it = new Tr(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          _
        ), N.push({
          event: it,
          listeners: Z
        }), it.data = X)), zh(
          N,
          t,
          g,
          e,
          _
        );
      }
      gm(N, l);
    });
  }
  function ln(t, l, e) {
    return {
      instance: t,
      listener: l,
      currentTarget: e
    };
  }
  function Ri(t, l) {
    for (var e = l + "Capture", a = []; t !== null; ) {
      var u = t, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = Tu(t, e), u != null && a.unshift(
        ln(t, u, n)
      ), u = Tu(t, l), u != null && a.push(
        ln(t, u, n)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function Ch(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function bm(t, l, e, a, u) {
    for (var n = l._reactName, i = []; e !== null && e !== a; ) {
      var f = e, s = f.alternate, g = f.stateNode;
      if (f = f.tag, s !== null && s === a) break;
      f !== 5 && f !== 26 && f !== 27 || g === null || (s = g, u ? (g = Tu(e, n), g != null && i.unshift(
        ln(e, g, s)
      )) : u || (g = Tu(e, n), g != null && i.push(
        ln(e, g, s)
      ))), e = e.return;
    }
    i.length !== 0 && t.push({ event: l, listeners: i });
  }
  var Mh = /\r\n?/g, Rh = /\u0000|\uFFFD/g;
  function Em(t) {
    return (typeof t == "string" ? t : "" + t).replace(Mh, `
`).replace(Rh, "");
  }
  function pm(t, l) {
    return l = Em(l), Em(t) === l;
  }
  function Et(t, l, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          l === "body" || l === "textarea" && a === "" || Ra(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          l !== "body" && Ra(t, "" + a);
        else return;
        break;
      case "className":
        Nn(t, "class", a);
        break;
      case "tabIndex":
        Nn(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Nn(t, e, a);
        break;
      case "style":
        yr(t, a, n);
        return;
      case "data":
        if (l !== "object") {
          Nn(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (l !== "a" || e !== "href")) {
          t.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        a = zn(a), t.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (l !== "input" && Et(t, l, "name", u.name, u, null), Et(
            t,
            l,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Et(
            t,
            l,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Et(
            t,
            l,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Et(t, l, "encType", u.encType, u, null), Et(t, l, "method", u.method, u, null), Et(t, l, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        a = zn(a), t.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (t.onclick = Kl);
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
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(o(60));
            (n != null ? n.__html : void 0) !== e && (t.innerHTML = e);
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
        e = zn(a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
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
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, a) : t.removeAttribute(e);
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
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, "") : t.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(e) : t.setAttribute(e, a);
        break;
      case "popover":
        ut("beforetoggle", t), ut("toggle", t), xn(t, "popover", a);
        break;
      case "xlinkActuate":
        ie(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ie(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ie(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ie(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ie(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ie(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ie(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ie(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ie(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        xn(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = Wv.get(e) || e, xn(t, e, a);
        else return;
    }
    rt = !0;
  }
  function no(t, l, e, a, u, n) {
    switch (e) {
      case "style":
        yr(t, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(o(60));
            (n != null ? n.__html : void 0) !== e && (t.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ra(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ra(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ut("scroll", t);
        return;
      case "onScrollEnd":
        a != null && ut("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = Kl);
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
        if (!ir.hasOwnProperty(e))
          t: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), l = t[fl] || null, l = l != null ? l[e] : null, typeof l == "function" && t.removeEventListener(n, l, u), typeof a == "function")) {
              typeof l != "function" && l !== null && (e in t ? t[e] = null : t.hasAttribute(e) && t.removeAttribute(e)), t.addEventListener(n, a, u);
              break t;
            }
            rt = !0, e in t ? t[e] = a : a === !0 ? t.setAttribute(e, "") : xn(t, e, a);
          }
        return;
    }
    rt = !0;
  }
  function Pt(t, l, e) {
    switch (l) {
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
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, l));
                default:
                  Et(t, l, n, i, e, null);
              }
          }
        u && Et(t, l, "srcSet", e.srcSet, e, null), a && Et(t, l, "src", e.src, e, null);
        return;
      case "input":
        ut("invalid", t);
        var f = n = i = u = null, s = null, g = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var _ = e[a];
            if (_ != null)
              switch (a) {
                case "name":
                  u = _;
                  break;
                case "type":
                  i = _;
                  break;
                case "checked":
                  s = _;
                  break;
                case "defaultChecked":
                  g = _;
                  break;
                case "value":
                  n = _;
                  break;
                case "defaultValue":
                  f = _;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (_ != null)
                    throw Error(o(137, l));
                  break;
                default:
                  Et(t, l, a, _, e, null);
              }
          }
        dr(
          t,
          n,
          f,
          s,
          g,
          i,
          u,
          !1
        );
        return;
      case "select":
        ut("invalid", t), a = i = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (f = e[u], f != null))
            switch (u) {
              case "value":
                n = f;
                break;
              case "defaultValue":
                i = f;
                break;
              case "multiple":
                a = f;
              default:
                Et(t, l, u, f, e, null);
            }
        l = n, e = i, t.multiple = !!a, l != null ? Ma(t, !!a, l, !1) : e != null && Ma(t, !!a, e, !0);
        return;
      case "textarea":
        ut("invalid", t), n = u = a = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (f = e[i], f != null))
            switch (i) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                u = f;
                break;
              case "children":
                n = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(o(91));
                break;
              default:
                Et(t, l, i, f, e, null);
            }
        vr(t, a, u, n);
        return;
      case "option":
        for (s in e)
          if (e.hasOwnProperty(s) && (a = e[s], a != null))
            switch (s) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Et(t, l, s, a, e, null);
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
        for (a = 0; a < tn.length; a++)
          ut(tn[a], t);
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
        for (g in e)
          if (e.hasOwnProperty(g) && (a = e[g], a != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, l));
              default:
                Et(t, l, g, a, e, null);
            }
        return;
      default:
        if (ic(l)) {
          for (_ in e)
            e.hasOwnProperty(_) && (a = e[_], a !== void 0 && no(
              t,
              l,
              _,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (f in e)
      e.hasOwnProperty(f) && (a = e[f], a != null && Et(t, l, f, a, e, null));
  }
  var Uh = {};
  function Hh(t, l, e, a) {
    switch (l) {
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
        var u = null, n = null, i = null, f = null, s = null, g = null, _ = null;
        for (p in e) {
          var N = e[p];
          if (e.hasOwnProperty(p) && N != null)
            switch (p) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                s = N;
              default:
                a.hasOwnProperty(p) || Et(t, l, p, null, a, N);
            }
        }
        for (var h in a) {
          var p = a[h];
          if (N = e[h], a.hasOwnProperty(h) && (p != null || N != null))
            switch (h) {
              case "type":
                p !== N && (rt = !0), n = p;
                break;
              case "name":
                p !== N && (rt = !0), u = p;
                break;
              case "checked":
                p !== N && (rt = !0), g = p;
                break;
              case "defaultChecked":
                p !== N && (rt = !0), _ = p;
                break;
              case "value":
                p !== N && (rt = !0), i = p;
                break;
              case "defaultValue":
                p !== N && (rt = !0), f = p;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (p != null)
                  throw Error(o(137, l));
                break;
              default:
                p !== N && Et(
                  t,
                  l,
                  h,
                  p,
                  a,
                  N
                );
            }
        }
        uc(
          t,
          i,
          f,
          s,
          g,
          _,
          n,
          u
        );
        return;
      case "select":
        p = i = f = h = null;
        for (n in e)
          if (s = e[n], e.hasOwnProperty(n) && s != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                p = s;
              default:
                a.hasOwnProperty(n) || Et(
                  t,
                  l,
                  n,
                  null,
                  a,
                  s
                );
            }
        for (u in a)
          if (n = a[u], s = e[u], a.hasOwnProperty(u) && (n != null || s != null))
            switch (u) {
              case "value":
                n !== s && (rt = !0), h = n;
                break;
              case "defaultValue":
                n !== s && (rt = !0), f = n;
                break;
              case "multiple":
                n !== s && (rt = !0), i = n;
              default:
                n !== s && Et(
                  t,
                  l,
                  u,
                  n,
                  a,
                  s
                );
            }
        l = f, e = i, a = p, h != null ? Ma(t, !!e, h, !1) : !!a != !!e && (l != null ? Ma(t, !!e, l, !0) : Ma(t, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        p = h = null;
        for (f in e)
          if (u = e[f], e.hasOwnProperty(f) && u != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                Et(t, l, f, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (rt = !0), h = u;
                break;
              case "defaultValue":
                u !== n && (rt = !0), p = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(o(91));
                break;
              default:
                u !== n && Et(t, l, i, u, a, n);
            }
        mr(t, h, p);
        return;
      case "option":
        for (var R in e)
          if (h = e[R], e.hasOwnProperty(R) && h != null && !a.hasOwnProperty(R))
            switch (R) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Et(
                  t,
                  l,
                  R,
                  null,
                  a,
                  h
                );
            }
        for (s in a)
          if (h = a[s], p = e[s], a.hasOwnProperty(s) && h !== p && (h != null || p != null))
            switch (s) {
              case "selected":
                h !== p && (rt = !0), t.selected = h && typeof h != "function" && typeof h != "symbol";
                break;
              default:
                Et(
                  t,
                  l,
                  s,
                  h,
                  a,
                  p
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
        for (var w in e)
          h = e[w], e.hasOwnProperty(w) && h != null && !a.hasOwnProperty(w) && Et(t, l, w, null, a, h);
        for (g in a)
          if (h = a[g], p = e[g], a.hasOwnProperty(g) && h !== p && (h != null || p != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(o(137, l));
                break;
              default:
                Et(
                  t,
                  l,
                  g,
                  h,
                  a,
                  p
                );
            }
        return;
      default:
        if (ic(l)) {
          for (var P in e)
            h = e[P], e.hasOwnProperty(P) && h !== void 0 && !a.hasOwnProperty(P) && no(
              t,
              l,
              P,
              void 0,
              a,
              h
            );
          for (_ in a)
            h = a[_], p = e[_], !a.hasOwnProperty(_) || h === p || h === void 0 && p === void 0 || no(
              t,
              l,
              _,
              h,
              a,
              p
            );
          return;
        }
    }
    for (var y in e)
      h = e[y], e.hasOwnProperty(y) && h != null && !a.hasOwnProperty(y) && Et(t, l, y, null, a, h);
    for (N in a)
      h = a[N], p = e[N], !a.hasOwnProperty(N) || h === p || h == null && p == null || Et(t, l, N, h, a, p);
  }
  function Tm(t) {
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
  function jh() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, l = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, f = u.duration;
        if (n && f && Tm(i)) {
          for (i = 0, f = u.responseEnd, a += 1; a < e.length; a++) {
            var s = e[a], g = s.startTime;
            if (g > f) break;
            var _ = s.transferSize, N = s.initiatorType;
            _ && Tm(N) && (s = s.responseEnd, i += _ * (s < f ? 1 : (f - g) / (s - g)));
          }
          if (--a, l += 8 * (n + i) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return l / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var io = null, co = null;
  function en(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function _m(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function xm(t, l) {
    if (t === 0)
      switch (l) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && l === "foreignObject" ? 0 : t;
  }
  function Nm(t, l, e, a) {
    return e = en(
      e
    ).createElement(t), e[kt] = a, e[fl] = l, Pt(e, t, l), Xt(e), e;
  }
  function fo(t, l) {
    return t === "textarea" || t === "noscript" || typeof l.children == "string" || typeof l.children == "number" || typeof l.children == "bigint" || typeof l.dangerouslySetInnerHTML == "object" && l.dangerouslySetInnerHTML !== null && l.dangerouslySetInnerHTML.__html != null;
  }
  var oo = null;
  function Bh() {
    var t = window.event;
    return t && t.type === "popstate" ? t === oo ? !1 : (oo = t, !0) : (oo = null, !1);
  }
  var ro = typeof setTimeout == "function" ? setTimeout : void 0, qh = typeof clearTimeout == "function" ? clearTimeout : void 0, zm = typeof Promise == "function" ? Promise : void 0, Am = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ro, wh = typeof queueMicrotask == "function" ? queueMicrotask : typeof zm < "u" ? function(t) {
    return zm.resolve(null).then(t).catch(Yh);
  } : ro;
  function Yh(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Ve(t) {
    return t === "head";
  }
  function Om(t, l) {
    var e = l, a = 0;
    do {
      var u = e.nextSibling;
      if (t.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            t.removeChild(u), hu(l);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          bo(
            t.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = t.ownerDocument.head, bo(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, f = n.nodeName;
            n[Eu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && bo(t.ownerDocument.body);
      e = u;
    } while (e);
    hu(l);
  }
  function Dm(t, l) {
    var e = t;
    t = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? l ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (l ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (t === 0) break;
          t--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || t++;
      e = a;
    } while (e);
  }
  function Cm(t, l, e) {
    if (l = CSS.escape(l) !== l ? "r-" + btoa(l).replace(/=/g, "") : l, t.style.viewTransitionName = l, e != null && (t.style.viewTransitionClass = e), e = getComputedStyle(t), e.display === "inline") {
      if (l = t.getClientRects(), l.length === 1) var a = 1;
      else
        for (var u = a = 0; u < l.length; u++) {
          var n = l[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (t = t.style, t.display = l.length === 1 ? "inline-block" : "block", t.marginTop = "-" + e.paddingTop, t.marginBottom = "-" + e.paddingBottom);
    }
  }
  function Mm(t, l) {
    t = t.style, l = l.style;
    var e = l != null ? l.hasOwnProperty("viewTransitionName") ? l.viewTransitionName : l.hasOwnProperty("view-transition-name") ? l["view-transition-name"] : null : null;
    t.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = l != null ? l.hasOwnProperty("viewTransitionClass") ? l.viewTransitionClass : l.hasOwnProperty("view-transition-class") ? l["view-transition-class"] : null : null, t.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), t.display === "inline-block" && (l == null ? t.display = t.margin = "" : (e = l.display, t.display = e == null || typeof e == "boolean" ? "" : e, e = l.margin, e != null ? t.margin = e : (e = l.hasOwnProperty("marginTop") ? l.marginTop : l["margin-top"], t.marginTop = e == null || typeof e == "boolean" ? "" : e, l = l.hasOwnProperty("marginBottom") ? l.marginBottom : l["margin-bottom"], t.marginBottom = l == null || typeof l == "boolean" ? "" : l)));
  }
  function Gh(t, l, e) {
    return e = e.ownerDocument.defaultView, {
      rect: t,
      abs: l.position === "absolute" || l.position === "fixed",
      clip: l.clipPath !== "none" || l.overflow !== "visible" || l.filter !== "none" || l.mask !== "none" || l.mask !== "none" || l.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= e.innerHeight && t.left <= e.innerWidth
    };
  }
  function so(t) {
    var l = t.getBoundingClientRect(), e = getComputedStyle(t);
    return Gh(l, e, t);
  }
  function Lh(t) {
    return t.documentElement.clientHeight;
  }
  function Xh(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Qh(t, l, e, a, u, n, i, f, s) {
    var g = l.nodeType === 9 ? l : l.ownerDocument;
    try {
      var _ = g.startViewTransition({
        update: function() {
          var h = g.defaultView, p = h.navigation && h.navigation.transition, R = g.fonts.status;
          a();
          var w = [];
          if (R === "loaded" && (Lh(g), g.fonts.status === "loading" && w.push(g.fonts.ready)), R = w.length, t !== null)
            for (var P = t.suspenseyImages, y = 0, m = 0; m < P.length; m++) {
              var E = P[m];
              if (!E.complete) {
                var x = E.getBoundingClientRect();
                if (0 < x.bottom && 0 < x.right && x.top < h.innerHeight && x.left < h.innerWidth) {
                  if (y += Im(E), y > ji) {
                    w.length = R;
                    break;
                  }
                  E = new Promise(
                    Xh.bind(E)
                  ), w.push(E);
                }
              }
            }
          if (0 < w.length)
            return h = Promise.race([
              Promise.all(w),
              new Promise(function(B) {
                return setTimeout(B, 500);
              })
            ]).then(u, u), (p ? Promise.allSettled([p.finished, h]) : h).then(n, n);
          if (u(), p)
            return p.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      g.__reactViewTransition = _;
      var N = [];
      return _.ready.then(
        function() {
          for (var h = g.documentElement.getAnimations({
            subtree: !0
          }), p = 0; p < h.length; p++) {
            var R = h[p], w = R.effect, P = w.pseudoElement;
            if (P != null && P.startsWith("::view-transition")) {
              N.push(R), R = w.getKeyframes();
              for (var y = P = void 0, m = !0, E = 0; E < R.length; E++) {
                var x = R[E], B = x.width;
                if (P === void 0) P = B;
                else if (P !== B) {
                  m = !1;
                  break;
                }
                if (B = x.height, y === void 0) y = B;
                else if (y !== B) {
                  m = !1;
                  break;
                }
                delete x.width, delete x.height, x.transform === "none" && delete x.transform;
              }
              m && P !== void 0 && y !== void 0 && (w.setKeyframes(R), m = getComputedStyle(
                w.target,
                w.pseudoElement
              ), m.width !== P || m.height !== y) && (m = R[0], m.width = P, m.height = y, m = R[R.length - 1], m.width = P, m.height = y, w.setKeyframes(R));
            }
          }
          i();
        },
        function(h) {
          g.__reactViewTransition === _ && (g.__reactViewTransition = null);
          try {
            if (typeof h == "object" && h !== null)
              switch (h.name) {
                case "InvalidStateError":
                  (h.message === "View transition was skipped because document visibility state is hidden." || h.message === "Skipping view transition because document visibility state has become hidden." || h.message === "Skipping view transition because viewport size changed." || h.message === "Transition was aborted because of invalid state") && (h = null);
              }
            h !== null && s(h);
          } finally {
            a(), u(), i();
          }
        }
      ), _.finished.finally(function() {
        for (var h = 0; h < N.length; h++)
          N[h].cancel();
        g.__reactViewTransition === _ && (g.__reactViewTransition = null), f();
      }), _;
    } catch {
      return a(), u(), i(), null;
    }
  }
  function Ta(t, l) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + l + ")";
  }
  Ta.prototype.animate = function(t, l) {
    return l = typeof l == "number" ? { duration: l } : W({}, l), l.pseudoElement = this._selector, this._scope.animate(t, l);
  }, Ta.prototype.getAnimations = function() {
    for (var t = this._scope, l = this._selector, e = t.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === t && n.pseudoElement === l && a.push(e[u]);
    }
    return a;
  }, Ta.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Rm(t) {
    return {
      name: t,
      group: new Ta("group", t),
      imagePair: new Ta("image-pair", t),
      old: new Ta("old", t),
      new: new Ta("new", t)
    };
  }
  function xl(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  xl.prototype.addEventListener = function(t, l, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Hm(n, t, l, e) === -1) {
        var i = this, f = l;
        e != null && typeof e != "boolean" && e.once === !0 && (f = function(s) {
          i.removeEventListener(
            t,
            l,
            e
          ), typeof l == "function" ? l.call(this, s) : l.handleEvent(s);
        }), a !== null && (u = i.removeEventListener.bind(
          i,
          t,
          l,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = ou(e), n.push({
          type: t,
          listener: l,
          optionsOrUseCapture: e,
          attachedListener: f,
          cleanup: u
        }), b(
          this._fragmentFiber.child,
          !1,
          Vh,
          t,
          f,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function Vh(t, l, e, a) {
    return K(t).addEventListener(
      l,
      e,
      a
    ), !1;
  }
  xl.prototype.removeEventListener = function(t, l, e) {
    var a = this._eventListeners;
    if (a !== null && (l = Hm(
      a,
      t,
      l,
      e
    ), l !== -1)) {
      var u = a[l];
      e = u.attachedListener;
      var n = u.cleanup;
      u = ou(u.optionsOrUseCapture), b(
        this._fragmentFiber.child,
        !1,
        Zh,
        t,
        e,
        u
      ), a.splice(l, 1), n !== null && n();
    }
  };
  function Zh(t, l, e, a) {
    return K(t).removeEventListener(
      l,
      e,
      a
    ), !1;
  }
  function ou(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Um(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Hm(t, l, e, a) {
    if (t.length === 0) return -1;
    a = Um(a);
    for (var u = 0; u < t.length; u++) {
      var n = t[u];
      if (n.type === l && n.listener === e && Um(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  xl.prototype.dispatchEvent = function(t) {
    var l = H(
      this._fragmentFiber
    );
    if (l === null) return !0;
    l = K(l);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !t.bubbles) {
      var a = l.nodeType === 9 ? l.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            ou(n.optionsOrUseCapture)
          );
        }
      if (l.appendChild(a), t = a.dispatchEvent(t), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            ou(n.optionsOrUseCapture)
          );
      return l.removeChild(a), t;
    }
    return l.dispatchEvent(t);
  }, xl.prototype.focus = function(t) {
    b(
      this._fragmentFiber.child,
      !0,
      jm,
      t,
      void 0,
      void 0
    );
  };
  function jm(t, l) {
    return t.tag === 6 ? !1 : (t = K(t), ay(t, l));
  }
  xl.prototype.focusLast = function(t) {
    var l = [];
    b(
      this._fragmentFiber.child,
      !0,
      mo,
      l,
      void 0,
      void 0
    );
    for (var e = l.length - 1; 0 <= e && !jm(l[e], t); e--) ;
  };
  function mo(t, l) {
    return l.push(t), !1;
  }
  xl.prototype.blur = function() {
    var t = H(
      this._fragmentFiber
    );
    t !== null && (t = K(t), t = en(t).activeElement, t !== null && b(
      this._fragmentFiber.child,
      !1,
      Kh,
      t,
      void 0,
      void 0
    ));
  };
  function Kh(t, l) {
    return t.tag === 6 ? !1 : (t = K(t), t === l || t.contains(l) ? (l.blur(), !0) : !1);
  }
  xl.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), b(
      this._fragmentFiber.child,
      !1,
      Jh,
      t,
      void 0,
      void 0
    );
  };
  function Jh(t, l) {
    return t.tag === 6 || (t = K(t), l.observe(t)), !1;
  }
  xl.prototype.unobserveUsing = function(t) {
    var l = this._observers;
    if (l !== null && l.has(t)) {
      l.delete(t), b(
        this._fragmentFiber.child,
        !1,
        kh,
        t,
        void 0,
        void 0
      );
      for (var e = l = 0; e < Ql.length; e++) {
        var a = Ql[e];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Ql[l++] = a;
      }
      Ql.length = l;
    }
  };
  function kh(t, l) {
    return t.tag === 6 || (t = K(t), l.unobserve(t)), !1;
  }
  var Ql = [], vo = !1;
  function $h(t, l, e) {
    Ql.push({
      fragmentInstance: t,
      observer: l,
      instance: e
    }), vo || (vo = !0, uy(function() {
      vo = !1;
      var a = Ql;
      Ql = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  xl.prototype.getClientRects = function() {
    var t = [];
    return b(
      this._fragmentFiber.child,
      !1,
      Fh,
      t,
      void 0,
      void 0
    ), t;
  };
  function Fh(t, l) {
    if (t.tag === 6) {
      t = t.stateNode;
      var e = t.ownerDocument.createRange();
      e.selectNodeContents(t), l.push.apply(l, e.getClientRects());
    } else
      t = K(t), l.push.apply(l, t.getClientRects());
    return !1;
  }
  xl.prototype.getRootNode = function(t) {
    var l = H(
      this._fragmentFiber
    );
    return l === null ? this : K(l).getRootNode(t);
  }, xl.prototype.compareDocumentPosition = function(t) {
    var l = H(
      this._fragmentFiber
    );
    if (l === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    b(
      this._fragmentFiber.child,
      !1,
      mo,
      e,
      void 0,
      void 0
    );
    var a = K(l);
    if (e.length === 0) {
      if (e = a, Y(this._fragmentFiber)) {
        t: {
          for (l = this._fragmentFiber.return; l !== null; ) {
            if (l.tag === 4) {
              l = l.stateNode.containerInfo;
              break t;
            }
            if (l.tag === 3 || l.tag === 5 || l.tag === 27)
              break;
            l = l.return;
          }
          l = null;
        }
        l != null && (e = l);
      }
      l = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(t);
      return e === t ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = lt(l)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (t = K(e).compareDocumentPosition(
        t
      ), u = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    l = K(e[0]), u = K(e[e.length - 1]);
    var n = Y(this._fragmentFiber) ? l.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = l.compareDocumentPosition(t), f = u.compareDocumentPosition(t), s = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, l = a && l === t || n && u === t || s || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && l === t || !n && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, l & Node.DOCUMENT_POSITION_DISCONNECTED || l & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Wh(
      l,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      t
    ) ? l : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Wh(t, l, e, a, u) {
    var n = la(u);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        t: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === l || n.alternate === l)) {
              e = !0;
              break t;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      t: {
        for (n = l, l = H(l); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== l && n.alternate !== l)) {
            n = !0;
            break t;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((l = !!n) && !(l = n === e) && (l = ll(
      e,
      n,
      Gt
    ), l === null ? l = !1 : (b(
      l,
      !0,
      gt,
      n,
      e
    ), n = yt, yt = null, l = n !== null)), l) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((l = !!n) && !(l = n === a) && (l = ll(
      a,
      n,
      Gt
    ), l === null ? l = !1 : (b(
      l,
      !0,
      Yt,
      n,
      a
    ), n = yt, Tt = yt = null, l = n !== null)), l) : !1;
  }
  function Bm(t, l) {
    var e = t.ownerDocument.createRange();
    e.selectNodeContents(t), t = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      l ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  xl.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var l = [];
    b(
      this._fragmentFiber.child,
      !1,
      mo,
      l,
      void 0,
      void 0
    );
    var e = t !== !1;
    if (l.length === 0) {
      var a = lt(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || H(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = K(a), Bm(t, e);
        return;
      }
      if (a = K(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = e ? l.length - 1 : 0; a !== (e ? -1 : l.length); ) {
      var u = l[a];
      u.tag === 6 ? (u = K(u), Bm(u, e)) : K(u).scrollIntoView(t), a += e ? -1 : 1;
    }
  };
  function Ih(t, l) {
    return t = K(t), qm(t, l), !1;
  }
  function qm(t, l) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(l);
  }
  function wm(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        t.addEventListener(
          u.type,
          u.attachedListener,
          ou(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(n) {
      for (var i = 0, f = 0; f < Ql.length; f++) {
        var s = Ql[f];
        (s.fragmentInstance !== l || s.observer !== n || s.instance !== t) && (Ql[i++] = s);
      }
      Ql.length = i, n.observe(t);
    }), qm(t, l));
  }
  function Ph(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          ou(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? $h(
        l,
        n,
        t
      ) : n.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(l));
  }
  function ho(t) {
    var l = t.firstChild;
    for (l && l.nodeType === 10 && (l = l.nextSibling); l; ) {
      var e = l;
      switch (l = l.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ho(e), _n(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(e);
    }
  }
  function ty(t, l, e, a) {
    for (; t.nodeType === 1; ) {
      var u = e;
      if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Eu])
          switch (l) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (n = t.getAttribute("rel"), n === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (n = t.getAttribute("src"), (n !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (l === "input" && t.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === n)
          return t;
      } else return t;
      if (t = Hl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function ly(t, l, e) {
    if (l === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Hl(t.nextSibling), t === null)) return null;
    return t;
  }
  function Ym(t, l) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Hl(t.nextSibling), t === null)) return null;
    return t;
  }
  function yo(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function go(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function ey(t, l) {
    var e = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = l;
    else if (t.data !== "$?" || e.readyState !== "loading")
      l();
    else {
      var a = function() {
        l(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function Hl(t) {
    for (; t != null; t = t.nextSibling) {
      var l = t.nodeType;
      if (l === 1 || l === 3) break;
      if (l === 8) {
        if (l = t.data, l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&" || l === "F!" || l === "F")
          break;
        if (l === "/$" || l === "/&") return null;
      }
    }
    return t;
  }
  var So = null;
  function Gm(t) {
    t = t.nextSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "/$" || e === "/&") {
          if (l === 0)
            return Hl(t.nextSibling);
          l--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || l++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Lm(t) {
    t = t.previousSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (l === 0) return t;
          l--;
        } else e !== "/$" && e !== "/&" || l++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function ay(t, l) {
    function e() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", e, !0), (t.focus || HTMLElement.prototype.focus).call(t, l);
    } finally {
      t.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function uy(t) {
    Am(function() {
      Am(function(l) {
        return t(l);
      });
    });
  }
  function Xm(t, l, e) {
    switch (l = en(e), t) {
      case "html":
        if (t = l.documentElement, !t) throw Error(o(452));
        return t;
      case "head":
        if (t = l.head, !t) throw Error(o(453));
        return t;
      case "body":
        if (t = l.body, !t) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function Qm(t, l, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && Et(t, l, a, null, Uh, u);
    }
    e.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Kl && (t.onclick = null), _n(t);
  }
  function bo(t) {
    for (var l = t.attributes; l.length; )
      t.removeAttributeNode(l[0]);
    _n(t);
  }
  var jl = /* @__PURE__ */ new Map(), Vm = /* @__PURE__ */ new Set();
  function an(t) {
    if (typeof t.getRootNode == "function") {
      var l = t.getRootNode();
      if (l.nodeType === 9 || l.nodeType === 11) return l;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var be = $.d;
  $.d = {
    f: ny,
    r: iy,
    D: cy,
    C: fy,
    L: oy,
    m: ry,
    X: dy,
    S: sy,
    M: my
  };
  function ny() {
    var t = be.f(), l = zi();
    return t || l;
  }
  function iy(t) {
    var l = Oa(t);
    l !== null && l.tag === 5 && l.type === "form" ? Ks(l) : be.r(t);
  }
  var ru = typeof document > "u" ? null : document;
  function Zm(t, l, e) {
    var a = ru;
    if (a && typeof l == "string" && l) {
      var u = Al(l);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Vm.has(u) || (Vm.add(u), t = { rel: t, crossOrigin: e, href: l }, a.querySelector(u) === null && (l = a.createElement("link"), Pt(l, "link", t), Xt(l), a.head.appendChild(l)));
    }
  }
  function cy(t) {
    be.D(t), Zm("dns-prefetch", t, null);
  }
  function fy(t, l) {
    be.C(t, l), Zm("preconnect", t, l);
  }
  function oy(t, l, e) {
    be.L(t, l, e);
    var a = ru;
    if (a && t && l) {
      var u = 'link[rel="preload"][as="' + Al(l) + '"]';
      l === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + Al(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + Al(
        e.imageSizes
      ) + '"]')) : u += '[href="' + Al(t) + '"]';
      var n = u;
      switch (l) {
        case "style":
          n = su(t);
          break;
        case "script":
          n = du(t);
      }
      if (!(jl.has(n) || (t = W(
        {
          rel: "preload",
          href: l === "image" && e && e.imageSrcSet ? void 0 : t,
          as: l
        },
        e
      ), jl.set(n, t), a.querySelector(u) !== null || l === "style" && a.querySelector(un(n)) || l === "script" && a.querySelector(nn(n))))) {
        var i = a.createElement("link");
        Pt(i, "link", t), l === "style" && (i[Tn] = !0, i.onload = i.onerror = function() {
          ur(i);
        }), Xt(i), a.head.appendChild(i);
      }
    }
  }
  function ry(t, l) {
    be.m(t, l);
    var e = ru;
    if (e && t) {
      var a = l && typeof l.as == "string" ? l.as : "script", u = 'link[rel="modulepreload"][as="' + Al(a) + '"][href="' + Al(t) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = du(t);
      }
      if (!jl.has(n) && (t = W({ rel: "modulepreload", href: t }, l), jl.set(n, t), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(nn(n)))
              return;
        }
        a = e.createElement("link"), Pt(a, "link", t), Xt(a), e.head.appendChild(a);
      }
    }
  }
  function sy(t, l, e) {
    be.S(t, l, e);
    var a = ru;
    if (a && t) {
      var u = Da(a).hoistableStyles, n = su(t);
      l = l || "default";
      var i = u.get(n);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = a.querySelector(
          un(n)
        ))
          f.loading = 5;
        else {
          t = W(
            { rel: "stylesheet", href: t, "data-precedence": l },
            e
          ), (e = jl.get(n)) && Eo(t, e);
          var s = i = a.createElement("link");
          Xt(s), Pt(s, "link", t), s._p = new Promise(function(g, _) {
            s.onload = g, s.onerror = _;
          }), s.addEventListener("load", function() {
            f.loading |= 1;
          }), s.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Ui(i, l, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: f
        }, u.set(n, i);
      }
    }
  }
  function dy(t, l) {
    be.X(t, l);
    var e = ru;
    if (e && t) {
      var a = Da(e).hoistableScripts, u = du(t), n = a.get(u);
      n || (n = e.querySelector(nn(u)), n || (t = W({ src: t, async: !0 }, l), (l = jl.get(u)) && po(t, l), n = e.createElement("script"), Xt(n), Pt(n, "link", t), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function my(t, l) {
    be.M(t, l);
    var e = ru;
    if (e && t) {
      var a = Da(e).hoistableScripts, u = du(t), n = a.get(u);
      n || (n = e.querySelector(nn(u)), n || (t = W({ src: t, async: !0, type: "module" }, l), (l = jl.get(u)) && po(t, l), n = e.createElement("script"), Xt(n), Pt(n, "link", t), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Km(t, l, e, a) {
    var u = (u = pe.current) ? an(u) : null;
    if (!u) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = su(e.href), l = Da(
          u
        ).hoistableStyles, a = l.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          t = su(e.href);
          var n = Da(
            u
          ).hoistableStyles, i = n.get(t);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(t, i), (n = u.querySelector(
            un(t)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = jl.get(t), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, jl.set(t, n)), vy(
            u,
            t,
            n,
            i.state
          ))), l && a === null)
            throw Error(o(528, ""));
          return i;
        }
        if (l && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return l = e.async, e = e.src, typeof e == "string" && l && typeof l != "function" && typeof l != "symbol" ? (e = du(e), l = Da(
          u
        ).hoistableScripts, a = l.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, t));
    }
  }
  function su(t) {
    return 'href="' + Al(t) + '"';
  }
  function un(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Jm(t) {
    return W({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function vy(t, l, e, a) {
    if (l = t.querySelector(
      'link[rel="preload"][as="style"][' + l + "]"
    )) {
      if (l[Tn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      l = t.createElement("link"), l[Tn] = !0, l.onload = l.onerror = ur.bind(null, l), Pt(l, "link", e), Xt(l), t.head.appendChild(l);
    a.preload = l, l.addEventListener("load", function() {
      return a.loading |= 1;
    }), l.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function du(t) {
    return '[src="' + Al(t) + '"]';
  }
  function nn(t) {
    return "script[async]" + t;
  }
  function km(t, l, e) {
    if (l.count++, l.instance === null)
      switch (l.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Al(e.href) + '"]'
          );
          if (a)
            return l.instance = a, Xt(a), a;
          var u = W({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Xt(a), Pt(a, "style", u), Ui(a, e.precedence, t), l.instance = a;
        case "stylesheet":
          u = su(e.href);
          var n = t.querySelector(
            un(u)
          );
          if (n)
            return l.state.loading |= 4, l.instance = n, Xt(n), n;
          a = Jm(e), (u = jl.get(u)) && Eo(a, u), n = (t.ownerDocument || t).createElement("link"), Xt(n);
          var i = n;
          return i._p = new Promise(function(f, s) {
            i.onload = f, i.onerror = s;
          }), Pt(n, "link", a), l.state.loading |= 4, Ui(n, e.precedence, t), l.instance = n;
        case "script":
          return n = du(e.src), (u = t.querySelector(
            nn(n)
          )) ? (l.instance = u, Xt(u), u) : (a = e, (u = jl.get(n)) && (a = W({}, e), po(a, u)), t = t.ownerDocument || t, u = t.createElement("script"), Xt(u), Pt(u, "link", a), t.head.appendChild(u), l.instance = u);
        case "void":
          return null;
        default:
          throw Error(o(443, l.type));
      }
    else
      l.type === "stylesheet" && (l.state.loading & 4) === 0 && (a = l.instance, l.state.loading |= 4, Ui(a, e.precedence, t));
    return l.instance;
  }
  function Ui(t, l, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var f = a[i];
      if (f.dataset.precedence === l) n = f;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(t, n.nextSibling) : (l = e.nodeType === 9 ? e.head : e, l.insertBefore(t, l.firstChild));
  }
  function Eo(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.title == null && (t.title = l.title);
  }
  function po(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.integrity == null && (t.integrity = l.integrity);
  }
  var Hi = null;
  function $m(t, l, e) {
    if (Hi === null) {
      var a = /* @__PURE__ */ new Map(), u = Hi = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Hi, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(t)) return a;
    for (a.set(t, null), e = e.getElementsByTagName(t), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[Eu] || n[kt] || t === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(l) || "";
        i = t + i;
        var f = a.get(i);
        f ? f.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function To(t, l, e) {
    t = t.ownerDocument || t, t.head.insertBefore(
      e,
      l === "title" ? t.querySelector("head > title") : null
    );
  }
  function hy(t, l, e) {
    if (e === 1 || l.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof l.precedence != "string" || typeof l.href != "string" || l.href === "")
          break;
        return !0;
      case "link":
        if (typeof l.rel != "string" || typeof l.href != "string" || l.href === "" || l.onLoad || l.onError)
          break;
        switch (l.rel) {
          case "stylesheet":
            return t = l.disabled, typeof l.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (l.async && typeof l.async != "function" && typeof l.async != "symbol" && !l.onLoad && !l.onError && l.src && typeof l.src == "string")
          return !0;
    }
    return !1;
  }
  function Fm(t, l) {
    return t === "img" && l.src != null && l.src !== "" && l.onLoad == null && l.loading !== "lazy";
  }
  function Wm(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Im(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Pm(t, l) {
    typeof l.decode == "function" && (t.imgCount++, l.complete || (t.imgBytes += Im(l), t.suspenseyImages.push(l)), t = Sy.bind(t), l.decode().then(t, t));
  }
  function yy(t, l, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = su(a.href), n = l.querySelector(
          un(u)
        );
        if (n) {
          l = n._p, l !== null && typeof l == "object" && typeof l.then == "function" && (t.count++, t = cn.bind(t), l.then(t, t)), e.state.loading |= 4, e.instance = n, Xt(n);
          return;
        }
        n = l.ownerDocument || l, a = Jm(a), (u = jl.get(u)) && Eo(a, u), n = n.createElement("link"), Xt(n);
        var i = n;
        i._p = new Promise(function(f, s) {
          i.onload = f, i.onerror = s;
        }), Pt(n, "link", a), e.instance = n;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(e, l), (l = e.state.preload) && (e.state.loading & 3) === 0 && (t.count++, e = cn.bind(t), l.addEventListener("load", e), l.addEventListener("error", e));
    }
  }
  var ji = 0;
  function gy(t, l) {
    return t.stylesheets && t.count === 0 && qi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (t.stylesheets && qi(t, t.stylesheets), t.unsuspend) {
          var n = t.unsuspend;
          t.unsuspend = null, n();
        }
      }, 6e4 + l);
      0 < t.imgBytes && ji === 0 && (ji = 62500 * jh());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && qi(t, t.stylesheets), t.unsuspend)) {
            var n = t.unsuspend;
            t.unsuspend = null, n();
          }
        },
        (t.imgBytes > ji ? 50 : 800) + l
      );
      return t.unsuspend = e, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function tv(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) qi(t, t.stylesheets);
      else if (t.unsuspend) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }
  }
  function cn() {
    this.count--, tv(this);
  }
  function Sy() {
    this.imgCount--, tv(this);
  }
  var Bi = null;
  function qi(t, l) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Bi = /* @__PURE__ */ new Map(), l.forEach(by, t), Bi = null, cn.call(t));
  }
  function by(t, l) {
    if (!(l.state.loading & 4)) {
      var e = Bi.get(t);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Bi.set(t, e);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), a = i);
        }
        a && e.set(null, a);
      }
      u = l.instance, i = u.getAttribute("data-precedence"), n = e.get(i) || a, n === a && e.set(null, u), e.set(i, u), this.count++, a = cn.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), l.state.loading |= 4;
    }
  }
  var mu = {
    $$typeof: Ct,
    Provider: null,
    Consumer: null,
    _currentValue: ue,
    _currentValue2: ue,
    _threadCount: 0
  };
  function Ey(t, l, e, a, u, n, i, f, s) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = tc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = tc(0), this.hiddenUpdates = tc(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function lv(t, l, e, a, u, n, i, f, s, g, _, N) {
    return t = new Ey(
      t,
      l,
      e,
      i,
      s,
      g,
      _,
      N,
      f
    ), l = 1, n === !0 && (l |= 24), n = ol(3, null, null, l), t.current = n, n.stateNode = t, l = jc(), l.refCount++, t.pooledCache = l, l.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: l
    }, Yc(n), t;
  }
  function ev(t) {
    return t ? (t = Ya, t) : Ya;
  }
  function av(t, l, e, a, u, n) {
    u = ev(u), a.context === null ? a.context = u : a.pendingContext = u, a = Re(l), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = Ue(t, a, l), e !== null && (ml(e, t, l), qu(e, t, l));
  }
  function uv(t, l) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var e = t.retryLane;
      t.retryLane = e !== 0 && e < l ? e : l;
    }
  }
  function _o(t, l) {
    uv(t, l), (t = t.alternate) && uv(t, l);
  }
  function nv(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = na(t, 67108864);
      l !== null && ml(l, t, 67108864), _o(t, 67108864);
    }
  }
  function iv(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = _l();
      l = lc(l);
      var e = na(t, l);
      e !== null && ml(e, t, l), _o(t, l);
    }
  }
  var vu = !0;
  function py(t, l, e, a) {
    var u = L.T;
    L.T = null;
    var n = $.p;
    try {
      $.p = 2, xo(t, l, e, a);
    } finally {
      $.p = n, L.T = u;
    }
  }
  function Ty(t, l, e, a) {
    var u = L.T;
    L.T = null;
    var n = $.p;
    try {
      $.p = 8, xo(t, l, e, a);
    } finally {
      $.p = n, L.T = u;
    }
  }
  function xo(t, l, e, a) {
    if (vu) {
      var u = No(a);
      if (u === null)
        uo(
          t,
          l,
          a,
          wi,
          e
        ), fv(t, a);
      else if (xy(
        u,
        t,
        l,
        e,
        a
      ))
        a.stopPropagation();
      else if (fv(t, a), l & 4 && -1 < _y.indexOf(t)) {
        for (; u !== null; ) {
          var n = Oa(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = ta(n.pendingLanes);
                  if (i !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var s = 1 << 31 - yl(i);
                      f.entanglements[1] |= s, i &= ~s;
                    }
                    ee(n), (mt & 6) === 0 && (_i = vl() + 500, Pu(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = na(n, 2), f !== null && ml(f, n, 2), zi(), _o(n, 2);
            }
          if (n = No(a), n === null && uo(
            t,
            l,
            a,
            wi,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        uo(
          t,
          l,
          a,
          null,
          e
        );
    }
  }
  function No(t) {
    return t = fc(t), zo(t);
  }
  var wi = null;
  function zo(t) {
    if (wi = null, t = la(t), t !== null) {
      var l = T(t);
      if (l === null) t = null;
      else {
        var e = l.tag;
        if (e === 13) {
          if (t = A(l), t !== null) return t;
          t = null;
        } else if (e === 31) {
          if (t = C(l), t !== null) return t;
          t = null;
        } else if (e === 3) {
          if (l.stateNode.current.memoizedState.isDehydrated)
            return l.tag === 3 ? l.stateNode.containerInfo : null;
          t = null;
        } else l !== t && (t = null);
      }
    }
    return wi = t, null;
  }
  function cv(t) {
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
        switch (jv()) {
          case Ko:
            return 2;
          case Jo:
            return 8;
          case gn:
          case Bv:
            return 32;
          case ko:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ao = !1, Ze = null, Ke = null, Je = null, fn = /* @__PURE__ */ new Map(), on = /* @__PURE__ */ new Map(), ke = [], _y = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function fv(t, l) {
    switch (t) {
      case "focusin":
      case "focusout":
        Ze = null;
        break;
      case "dragenter":
      case "dragleave":
        Ke = null;
        break;
      case "mouseover":
      case "mouseout":
        Je = null;
        break;
      case "pointerover":
      case "pointerout":
        fn.delete(l.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        on.delete(l.pointerId);
    }
  }
  function rn(t, l, e, a, u, n) {
    return t === null || t.nativeEvent !== n ? (t = {
      blockedOn: l,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, l !== null && (l = Oa(l), l !== null && nv(l)), t) : (t.eventSystemFlags |= a, l = t.targetContainers, u !== null && l.indexOf(u) === -1 && l.push(u), t);
  }
  function xy(t, l, e, a, u) {
    switch (l) {
      case "focusin":
        return Ze = rn(
          Ze,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Ke = rn(
          Ke,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Je = rn(
          Je,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return fn.set(
          n,
          rn(
            fn.get(n) || null,
            t,
            l,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, on.set(
          n,
          rn(
            on.get(n) || null,
            t,
            l,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function ov(t) {
    var l = la(t.target);
    if (l !== null) {
      var e = T(l);
      if (e !== null) {
        if (l = e.tag, l === 13) {
          if (l = A(e), l !== null) {
            t.blockedOn = l, lr(t.priority, function() {
              iv(e);
            });
            return;
          }
        } else if (l === 31) {
          if (l = C(e), l !== null) {
            t.blockedOn = l, lr(t.priority, function() {
              iv(e);
            });
            return;
          }
        } else if (l === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Yi(t) {
    if (t.blockedOn !== null) return !1;
    for (var l = t.targetContainers; 0 < l.length; ) {
      var e = No(t.nativeEvent);
      if (e === null) {
        e = t.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        cc = a, e.target.dispatchEvent(a), cc = null;
      } else
        return l = Oa(e), l !== null && nv(l), t.blockedOn = e, !1;
      l.shift();
    }
    return !0;
  }
  function rv(t, l, e) {
    Yi(t) && e.delete(l);
  }
  function Ny() {
    Ao = !1, Ze !== null && Yi(Ze) && (Ze = null), Ke !== null && Yi(Ke) && (Ke = null), Je !== null && Yi(Je) && (Je = null), fn.forEach(rv), on.forEach(rv);
  }
  function Gi(t, l) {
    t.blockedOn === l && (t.blockedOn = null, Ao || (Ao = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      Ny
    )));
  }
  var Li = null;
  function sv(t) {
    Li !== t && (Li = t, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        Li === t && (Li = null);
        for (var l = 0; l < t.length; l += 3) {
          var e = t[l], a = t[l + 1], u = t[l + 2];
          if (typeof a != "function") {
            if (zo(a || e) === null)
              continue;
            break;
          }
          var n = Oa(e);
          n !== null && (t.splice(l, 3), l -= 3, cf(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function hu(t) {
    function l(s) {
      return Gi(s, t);
    }
    Ze !== null && Gi(Ze, t), Ke !== null && Gi(Ke, t), Je !== null && Gi(Je, t), fn.forEach(l), on.forEach(l);
    for (var e = 0; e < ke.length; e++) {
      var a = ke[e];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < ke.length && (e = ke[0], e.blockedOn === null); )
      ov(e), e.blockedOn === null && ke.shift();
    if (e = (t.ownerDocument || t).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[fl] || null;
        if (typeof n == "function")
          i || sv(e);
        else if (i) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[fl] || null)
              f = i.formAction;
            else if (zo(u) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? e[a + 1] = f : (e.splice(a, 3), a -= 3), sv(e);
        }
      }
  }
  function dv() {
    function t(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return u = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function l() {
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", l), navigation.addEventListener("navigateerror", l), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", l), navigation.removeEventListener("navigateerror", l), u !== null && (u(), u = null);
      };
    }
  }
  function Oo(t) {
    this._internalRoot = t;
  }
  Xi.prototype.render = Oo.prototype.render = function(t) {
    var l = this._internalRoot;
    if (l === null) throw Error(o(409));
    var e = l.current, a = _l();
    av(e, a, t, l, null, null);
  }, Xi.prototype.unmount = Oo.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var l = t.containerInfo;
      av(t.current, 2, null, t, null, null), zi(), l[Aa] = null;
    }
  };
  function Xi(t) {
    this._internalRoot = t;
  }
  Xi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var l = tr();
      t = { blockedOn: null, target: t, priority: l };
      for (var e = 0; e < ke.length && l !== 0 && l < ke[e].priority; e++) ;
      ke.splice(e, 0, t), e === 0 && ov(t);
    }
  };
  var mv = S.version;
  if (mv !== "19.3.1")
    throw Error(
      o(
        527,
        mv,
        "19.3.1"
      )
    );
  $.findDOMNode = function(t) {
    var l = t._reactInternals;
    if (l === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = U(l), t = t !== null ? z(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var zy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: L,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Qi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Qi.isDisabled && Qi.supportsFiber)
      try {
        gu = Qi.inject(
          zy
        ), hl = Qi;
      } catch {
      }
  }
  return mn.createRoot = function(t, l) {
    if (!d(t)) throw Error(o(299));
    var e = !1, a = "", u = ed, n = ad, i = ud;
    return l != null && (l.unstable_strictMode === !0 && (e = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (n = l.onCaughtError), l.onRecoverableError !== void 0 && (i = l.onRecoverableError)), l = lv(
      t,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      i,
      dv
    ), t[Aa] = l.current, ao(t), new Oo(l);
  }, mn.hydrateRoot = function(t, l, e) {
    if (!d(t)) throw Error(o(299));
    var a = !1, u = "", n = ed, i = ad, f = ud, s = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError), e.formState !== void 0 && (s = e.formState)), l = lv(
      t,
      1,
      !0,
      l,
      e ?? null,
      a,
      u,
      s,
      n,
      i,
      f,
      dv
    ), l.context = ev(null), e = l.current, a = _l(), a = lc(a), u = Re(a), u.callback = null, Ue(e, u, a), e = a, l.current.lanes = e, bu(l, e), ee(l), t[Aa] = l.current, ao(t), new Xi(l);
  }, mn.version = "19.3.1", mn;
}
var Ov;
function Og() {
  if (Ov) return Uo.exports;
  Ov = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (S) {
        console.error(S);
      }
  }
  return c(), Uo.exports = Ag(), Uo.exports;
}
var Dg = Og();
const Cg = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-ok: #2ebd85;--mvu-warn: #f0b90b;--mvu-err: #f6465d;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:52px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px #00000059}.mvu-fab-dot{width:8px;height:8px;border-radius:50%;background:var(--mvu-ok);flex-shrink:0}.mvu-fab-dot-warn{background:var(--mvu-warn)}.mvu-fab-dot-err{background:var(--mvu-err)}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}.mvu-title-row{display:flex;align-items:center;gap:6px;min-width:0}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:11px;line-height:15px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-header-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}.mvu-btn{min-width:44px;min-height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-sm{min-width:36px;min-height:30px;padding:0 8px;font-size:12px;border-radius:8px}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-btn-danger{background:#f6465d29;border-color:var(--mvu-err);color:#ff99a8}.mvu-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;line-height:16px;font-weight:600;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);white-space:nowrap}.mvu-pill-neutral,.mvu-pill-info{border-color:var(--mvu-accent);color:#b7cdff}.mvu-pill-positive{border-color:var(--mvu-ok);color:#8ce9c3}.mvu-pill-warning{border-color:var(--mvu-warn);color:#fde18c}.mvu-pill-critical{border-color:var(--mvu-err);color:#ff99a8}.mvu-stage{padding:8px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);display:flex;flex-direction:column;gap:6px}.mvu-stage-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.mvu-stage-label{font-size:11px;font-weight:700;letter-spacing:.4px;color:var(--mvu-muted);text-transform:uppercase}.mvu-stage-chips{display:flex;flex-wrap:wrap;gap:5px}.mvu-chip{padding:3px 8px;border-radius:6px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);font-size:12px;line-height:16px;color:var(--mvu-text)}.mvu-cue-row{display:flex;flex-wrap:wrap;gap:5px}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-fold-bar{display:flex;justify-content:center}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:21px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-user{border-color:#5b8cff73;background:#1a2238}.mvu-card-failed{border-color:var(--mvu-err)}.mvu-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--mvu-muted);margin-bottom:6px}.mvu-md{display:flex;flex-direction:column;gap:6px}.mvu-md-p{margin:0}.mvu-md-h1,.mvu-md-h2,.mvu-md-h3{margin:2px 0;font-weight:700;color:var(--mvu-text)}.mvu-md-h1{font-size:16px}.mvu-md-h2{font-size:15px}.mvu-md-h3{font-size:14px}.mvu-md-quote{margin:0;padding:4px 10px;border-left:3px solid var(--mvu-accent);background:#5b8cff14;color:var(--mvu-muted)}.mvu-md-list{margin:0;padding-left:18px}.mvu-md-code{padding:1px 4px;border-radius:4px;background:var(--mvu-bg);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.mvu-md-pre{margin:0;padding:8px;border-radius:8px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:17px}.mvu-md-link{color:#8ab0ff;text-decoration:underline}.mvu-composer{display:flex;align-items:flex-end;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}.mvu-drawer-backdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:20;background:#0000008c;display:flex;justify-content:flex-end}.mvu-drawer{width:min(320px,88vw);height:100%;background:var(--mvu-surface);border-left:1px solid var(--mvu-border);display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--mvu-border)}.mvu-drawer-title{margin:0;font-size:15px;font-weight:700}.mvu-drawer-body{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:14px}.mvu-drawer-section{display:flex;flex-direction:column;gap:8px}.mvu-drawer-heading{margin:0;font-size:12px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-drawer-empty{margin:0;font-size:13px;color:var(--mvu-muted)}.mvu-drawer-item{padding:8px 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-drawer-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-drawer-item-title{font-size:13px;font-weight:700}.mvu-drawer-item-text{font-size:12px;line-height:18px;color:var(--mvu-text);word-break:break-word}.mvu-drawer-meta{font-size:11px;color:var(--mvu-muted)}.mvu-diag-pre{margin:0;padding:6px;border-radius:6px;background:var(--mvu-surface);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:15px;white-space:pre-wrap;word-break:break-all;max-height:110px;overflow-y:auto}.mvu-toggle-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mvu-text);cursor:pointer}", Mg = 24;
function Rg(c) {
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
function Ug(c) {
  var al;
  const [S, r] = Bl.useState(c.initialExpanded ?? !1), [o, d] = Bl.useState(!1), [T, A] = Bl.useState(!1), [C, M] = Bl.useState(!1), [U, z] = Bl.useState(""), [b, H] = Bl.useState(
    c.initialMessages ?? [
      {
        id: "m3-boot",
        role: "system",
        text: "MVU Core Studio Shadow DOM Shell ready."
      }
    ]
  ), Y = Bl.useMemo(() => dg(), []), lt = Bl.useRef(null), q = c.messages ?? b, K = Math.max(4, c.visibleWindowSize ?? Mg), yt = T ? 0 : Math.max(0, q.length - K), Tt = yt > 0 ? q.slice(q.length - K) : q, gt = c.syncStatus ?? "idle", Yt = Rg(gt), Gt = gt === "sync_failed" || q.some((G) => G.role === "assistant" && G.status === "sync_failed"), ll = (al = [...q].reverse().find((G) => G.role === "assistant" && G.status === "sync_failed")) == null ? void 0 : al.turnUid;
  Bl.useEffect(() => {
    c.registerController({
      setExpanded: (G) => {
        var st;
        r(G), (st = c.onExpandChange) == null || st.call(c, G);
      },
      clearMarkdownCache: () => {
        Y.clear();
      }
    });
  }, [c.registerController, c.onExpandChange, Y]), Bl.useEffect(() => {
    if (!S) return;
    const G = window.visualViewport;
    if (!G) return;
    let st = 0;
    const Kt = () => {
      st = 0;
      const Ct = lt.current;
      Ct && (Ct.style.height = `${Math.round(G.height)}px`, Ct.style.top = `${Math.round(G.offsetTop)}px`);
    }, zl = () => {
      st === 0 && (st = window.requestAnimationFrame(Kt));
    };
    return Kt(), G.addEventListener("resize", zl), G.addEventListener("scroll", zl), () => {
      G.removeEventListener("resize", zl), G.removeEventListener("scroll", zl), st !== 0 && window.cancelAnimationFrame(st);
    };
  }, [S]);
  const W = (G) => {
    var st;
    r(G), G || d(!1), (st = c.onExpandChange) == null || st.call(c, G);
  }, et = () => {
    var st;
    const G = U.trim();
    G && (c.messages || H((Kt) => [
      ...Kt,
      { id: `msg-${Date.now()}-${Kt.length}`, role: "user", text: G }
    ]), z(""), (st = c.onSend) == null || st.call(c, G));
  }, Nl = (G) => {
    ng({
      key: G.key,
      shiftKey: G.shiftKey,
      isComposing: G.nativeEvent.isComposing,
      keyCode: G.keyCode,
      isCoarsePointer: ig(),
      externalKeyboardEnterSend: C
    }) && (G.preventDefault(), et());
  };
  if (!S) {
    const G = gt === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : gt === "stale" || gt === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot";
    return /* @__PURE__ */ O.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-fab",
        "data-mvu-fab": "true",
        "aria-label": "Open MVU Core Studio",
        onClick: () => W(!0),
        children: [
          /* @__PURE__ */ O.jsx("span", { className: G }),
          /* @__PURE__ */ O.jsx("span", { children: "MVU" })
        ]
      }
    );
  }
  return /* @__PURE__ */ O.jsxs("div", { ref: lt, className: "mvu-overlay", "data-mvu-overlay": "true", children: [
    /* @__PURE__ */ O.jsxs("header", { className: "mvu-header", children: [
      /* @__PURE__ */ O.jsxs("div", { className: "mvu-title-group", children: [
        /* @__PURE__ */ O.jsxs("div", { className: "mvu-title-row", children: [
          /* @__PURE__ */ O.jsx("h1", { className: "mvu-title", children: "MVU Core Studio" }),
          /* @__PURE__ */ O.jsx(
            "span",
            {
              className: `mvu-pill mvu-pill-${Yt.tone}`,
              "data-mvu-sync-badge": gt,
              children: Yt.label
            }
          )
        ] }),
        /* @__PURE__ */ O.jsx("p", { className: "mvu-subtitle", children: c.hostLabel })
      ] }),
      /* @__PURE__ */ O.jsxs("div", { className: "mvu-header-actions", children: [
        Gt && c.onRetryFailed ? /* @__PURE__ */ O.jsx(
          "button",
          {
            type: "button",
            className: "mvu-btn mvu-btn-sm mvu-btn-danger",
            "data-mvu-retry-badge": "true",
            onClick: () => {
              var G;
              return (G = c.onRetryFailed) == null ? void 0 : G.call(c, ll);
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
            onClick: () => d(!0),
            children: "抽屉"
          }
        ),
        /* @__PURE__ */ O.jsx(
          "button",
          {
            type: "button",
            className: "mvu-btn mvu-btn-sm",
            "data-mvu-collapse": "true",
            onClick: () => W(!1),
            children: "返回酒馆"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ O.jsx(
      vg,
      {
        summary: c.stageSummary ?? "等待状态初始化…",
        ...c.stageCues ? { cues: c.stageCues } : {},
        ...c.budgetWarning !== void 0 ? { budgetWarning: c.budgetWarning } : {},
        ...c.walNotice !== void 0 ? { walNotice: c.walNotice } : {}
      }
    ),
    /* @__PURE__ */ O.jsxs("main", { className: "mvu-feed", "data-mvu-feed": "true", children: [
      yt > 0 ? /* @__PURE__ */ O.jsx("div", { className: "mvu-fold-bar", children: /* @__PURE__ */ O.jsxs(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-btn-sm",
          "data-mvu-expand-history": "true",
          onClick: () => A(!0),
          children: [
            "展开更早 ",
            yt,
            " 条剧情"
          ]
        }
      ) }) : T && q.length > K ? /* @__PURE__ */ O.jsx("div", { className: "mvu-fold-bar", children: /* @__PURE__ */ O.jsxs(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-btn-sm",
          "data-mvu-collapse-history": "true",
          onClick: () => A(!1),
          children: [
            "收起历史剧情（仅看最近 ",
            K,
            " 条）"
          ]
        }
      ) }) : null,
      Tt.map((G) => {
        const st = G.role === "user" ? "mvu-card mvu-card-user" : G.status === "sync_failed" ? "mvu-card mvu-card-failed" : "mvu-card";
        return /* @__PURE__ */ O.jsxs("article", { className: st, "data-mvu-msg-role": G.role, children: [
          /* @__PURE__ */ O.jsxs("div", { className: "mvu-card-meta", children: [
            /* @__PURE__ */ O.jsx("span", { children: G.role }),
            G.status && G.role === "assistant" ? /* @__PURE__ */ O.jsx("span", { children: G.status === "sync_failed" && c.onRetryFailed ? /* @__PURE__ */ O.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                onClick: () => {
                  var Kt;
                  return (Kt = c.onRetryFailed) == null ? void 0 : Kt.call(c, G.turnUid);
                },
                children: "同步失败 · 重试"
              }
            ) : G.status }) : null
          ] }),
          /* @__PURE__ */ O.jsx(mg, { text: G.text, cache: Y })
        ] }, G.id);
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
          value: U,
          placeholder: "输入行动指令…",
          onChange: (G) => z(G.target.value),
          onKeyDown: Nl
        }
      ),
      /* @__PURE__ */ O.jsx(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-btn-primary",
          "data-mvu-send": "true",
          onClick: et,
          children: "发送"
        }
      )
    ] }),
    /* @__PURE__ */ O.jsx(
      hg,
      {
        open: o,
        onClose: () => d(!1),
        ...c.pluginSummaries ? { pluginSummaries: c.pluginSummaries } : {},
        ...c.circuitStates ? { circuitStates: c.circuitStates } : {},
        ...c.onResetCircuit ? { onResetCircuit: c.onResetCircuit } : {},
        ...c.diagnostics ? { diagnostics: c.diagnostics } : {},
        ...c.onClearDiagnostics ? { onClearDiagnostics: c.onClearDiagnostics } : {},
        ...c.walNotice !== void 0 ? { walNotice: c.walNotice } : {},
        externalKeyboardEnterSend: C,
        onToggleExternalKeyboardEnterSend: M
      }
    )
  ] });
}
function Hg(c, S) {
  const r = document.createElement("div");
  r.id = "mvu-core-studio-shadow-host", r.setAttribute("data-mvu-shadow-host", "true"), c.appendChild(r);
  const o = r.attachShadow({ mode: "open" }), d = document.createElement("style");
  d.textContent = Cg, o.appendChild(d);
  const T = document.createElement("div");
  T.setAttribute("data-mvu-root", "true"), o.appendChild(T);
  const A = (H) => {
    H.stopPropagation();
  };
  r.addEventListener("keydown", A, !1), r.addEventListener("keyup", A, !1), r.addEventListener("keypress", A, !1);
  let C = {
    setExpanded: () => {
    },
    clearMarkdownCache: () => {
    }
  }, M = { ...S };
  const U = Dg.createRoot(T), z = () => {
    U.render(
      /* @__PURE__ */ O.jsx(
        Ug,
        {
          ...M,
          registerController: (H) => {
            C = H;
          }
        }
      )
    );
  };
  z();
  let b = !1;
  return {
    hostElement: r,
    shadowRoot: o,
    setExpanded(H) {
      b || C.setExpanded(H);
    },
    update(H) {
      b || (M = { ...M, ...H }, z());
    },
    dispose() {
      b || (b = !0, C.clearMarkdownCache(), r.removeEventListener("keydown", A, !1), r.removeEventListener("keyup", A, !1), r.removeEventListener("keypress", A, !1), U.unmount(), r.remove());
    }
  };
}
function wg() {
  if (typeof globalThis.AbortController != "function")
    return Oy();
  const c = new globalThis.AbortController(), S = /* @__PURE__ */ new Map();
  return {
    signal: {
      get aborted() {
        return c.signal.aborted;
      },
      get reason() {
        return c.signal.reason;
      },
      addEventListener(o, d) {
        const T = () => d();
        S.set(d, T), c.signal.addEventListener("abort", T, { once: !0 });
      },
      removeEventListener(o, d) {
        const T = S.get(d);
        T && (c.signal.removeEventListener("abort", T), S.delete(d));
      }
    },
    abort(o) {
      c.abort(o);
    }
  };
}
function jg(c) {
  return c.eventTypes ?? c.event_types ?? {};
}
function Bg(c, S) {
  const r = Dv, o = [];
  let d = 0, T = !1;
  const A = Tg(), C = ug(), M = C.formatSummary(C.initialState()), U = S ? Hg(S, {
    hostLabel: "SillyTavern · MVU Core Studio (M3)",
    initialExpanded: !1,
    stageSummary: M,
    pluginSummaries: { [C.id]: M },
    syncStatus: "idle",
    walNotice: `WAL 就绪 (${A.getBackend()})`
  }) : null, z = (gt) => {
    typeof c.setExtensionPrompt == "function" && c.setExtensionPrompt(r, gt, 1, 0);
  }, b = (...gt) => {
    const Yt = typeof gt[0] == "string" ? gt[0] : "normal", Gt = !!gt[2], W = Gy({
      dryRun: Gt,
      rawType: Yt,
      quietReentrancyDepth: d
    });
    o.push({
      timestampMs: Date.now(),
      rawType: Yt,
      dryRun: Gt,
      quietReentrancyDepth: d,
      skippedByGuard: W,
      argTypes: gt.map((et) => et === null ? "null" : typeof et)
    }), !W && (U == null || U.update({ syncStatus: "streaming" }));
  }, H = () => {
    z(""), U == null || U.update({
      syncStatus: "idle",
      stageSummary: M,
      stageCues: [],
      walNotice: `切聊已清空注入 (${A.getBackend()})`
    });
  }, Y = jg(c), lt = Y.GENERATION_STARTED ?? "generation_started", q = Y.CHAT_CHANGED ?? "chat_id_changed";
  return c.eventSource && (c.eventSource.on(lt, b), c.eventSource.on(q, H)), {
    promptKey: r,
    walStore: A,
    getRecordedGenerations: () => [...o],
    setPromptContext: z,
    runWithQuietReentrancyGuard: async (gt) => {
      d++;
      try {
        return await gt();
      } finally {
        d--;
      }
    },
    recoverChatWal: async (gt, Yt) => {
      const Gt = await A.recoverForChat(gt, Yt);
      return Gt.recoveries.length > 0 && (U == null || U.update({
        walNotice: `WAL 已补写恢复 ${Gt.recoveries.length} 条状态`
      })), Gt;
    },
    dispose: () => {
      T || (T = !0, z(""), c.eventSource && (typeof c.eventSource.removeListener == "function" ? (c.eventSource.removeListener(lt, b), c.eventSource.removeListener(q, H)) : typeof c.eventSource.off == "function" && (c.eventSource.off(lt, b), c.eventSource.off(q, H))), A.dispose(), U == null || U.dispose());
    }
  };
}
let Vi = null;
function qg() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const c = window.SillyTavern;
  if (!c || typeof c.getContext != "function")
    return null;
  Vi && Vi.dispose();
  const S = c.getContext();
  return Vi = Bg(S, document.body), Vi;
}
if (typeof window < "u" && typeof document < "u") {
  const c = () => {
    qg();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", c) : c();
}
export {
  qg as bootHostSt,
  Bg as createHostStRuntime,
  wg as createNativeAbortControllerAdapter
};

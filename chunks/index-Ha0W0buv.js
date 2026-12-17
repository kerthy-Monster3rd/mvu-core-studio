var s1 = Object.defineProperty;
var u1 = (n, i, o) => i in n ? s1(n, i, { enumerable: !0, configurable: !0, writable: !0, value: o }) : n[i] = o;
var nv = (n, i, o) => u1(n, typeof i != "symbol" ? i + "" : i, o);
function e0(n, i = 2166136261) {
  let o = i >>> 0;
  for (let r = 0; r < n.length; r++)
    o ^= n.charCodeAt(r), o = Math.imul(o, 16777619);
  return o >>> 0;
}
function av(n, i = 2166136261) {
  return e0(n, i).toString(16).padStart(8, "0");
}
function c1(n) {
  return n.replace(/\r\n?/g, `
`).trim();
}
function rn(n) {
  const i = c1(n), o = av(i, 2166136261), r = av(`${i.length}${i}`, 2654435769);
  return `${o}${r}`;
}
function d1(n) {
  let i = n >>> 0;
  return () => {
    i = i + 1831565813 >>> 0;
    let o = Math.imul(i ^ i >>> 15, 1 | i);
    return o = o + Math.imul(o ^ o >>> 7, 61 | o) ^ o, ((o ^ o >>> 14) >>> 0) / 4294967296;
  };
}
function Do(n, i, o = 0) {
  const r = n.replace(/[^a-zA-Z0-9_-]/g, "") || "uid", u = rn(`${r}:${o}:${i}`);
  return `${r}-${u}`;
}
function dt(n) {
  if (typeof n != "object" || n === null || Array.isArray(n))
    return !1;
  const i = Object.getPrototypeOf(n);
  return i === Object.prototype || i === null;
}
function xt(n, i = 32) {
  const o = /* @__PURE__ */ new Set(), r = (u, d, f) => {
    if (f > i)
      return {
        ok: !1,
        reason: "MAX_DEPTH_EXCEEDED",
        path: d,
        detail: `Nesting depth exceeded limit (${i})`
      };
    if (u === null)
      return { ok: !0 };
    const m = typeof u;
    if (m === "string" || m === "boolean")
      return { ok: !0 };
    if (m === "number")
      return Number.isFinite(u) ? { ok: !0 } : {
        ok: !1,
        reason: "NON_FINITE_NUMBER",
        path: d,
        detail: `Non-finite number (${String(u)}) is not allowed`
      };
    if (m === "bigint")
      return {
        ok: !1,
        reason: "BIGINT",
        path: d,
        detail: "BigInt values are not JSON-serializable"
      };
    if (m === "symbol")
      return {
        ok: !1,
        reason: "SYMBOL",
        path: d,
        detail: "Symbol values are not JSON-serializable"
      };
    if (m === "function")
      return {
        ok: !1,
        reason: "FUNCTION",
        path: d,
        detail: "Function values are not JSON-serializable"
      };
    if (m === "undefined")
      return {
        ok: !1,
        reason: "UNDEFINED_VALUE",
        path: d,
        detail: "Undefined values are not permitted in persisted state"
      };
    if (typeof u == "object" && u !== null) {
      if (o.has(u))
        return {
          ok: !1,
          reason: "CIRCULAR_REFERENCE",
          path: d,
          detail: "Circular reference detected"
        };
      if (Array.isArray(u)) {
        o.add(u);
        for (let p = 0; p < u.length; p++) {
          const h = r(u[p], `${d}[${p}]`, f + 1);
          if (!h.ok)
            return o.delete(u), h;
        }
        return o.delete(u), { ok: !0 };
      }
      if (!dt(u))
        return {
          ok: !1,
          reason: "UNSUPPORTED_OBJECT",
          path: d,
          detail: "Only plain JSON objects and arrays are allowed"
        };
      o.add(u);
      const g = Object.keys(u);
      for (const p of g) {
        const h = r(u[p], `${d}.${p}`, f + 1);
        if (!h.ok)
          return o.delete(u), h;
      }
      return o.delete(u), { ok: !0 };
    }
    return {
      ok: !1,
      reason: "UNSUPPORTED_OBJECT",
      path: d,
      detail: "Unsupported value type"
    };
  };
  return r(n, "$", 0);
}
function be(n) {
  const i = /* @__PURE__ */ new Set(), o = (r) => {
    if (!(typeof r != "object" || r === null) && !i.has(r)) {
      if (i.add(r), Array.isArray(r)) {
        for (const u of r)
          o(u);
        Object.freeze(r);
        return;
      }
      if (dt(r)) {
        for (const u of Object.keys(r))
          o(r[u]);
        Object.freeze(r);
        return;
      }
      Object.freeze(r);
    }
  };
  return o(n), n;
}
function ze(n, i = 32) {
  const o = xt(n, i);
  if (!o.ok)
    throw new TypeError(`Cannot clone non-serializable value at ${o.path}: ${o.detail}`);
  const r = (u) => {
    if (u === null || typeof u != "object")
      return u;
    if (Array.isArray(u))
      return u.map((d) => r(d));
    if (dt(u)) {
      const d = {};
      for (const f of Object.keys(u))
        d[f] = r(u[f]);
      return d;
    }
    return u;
  };
  return r(n);
}
function cf() {
  let n = !1, i;
  const o = /* @__PURE__ */ new Set();
  return {
    signal: {
      get aborted() {
        return n;
      },
      get reason() {
        return i;
      },
      addEventListener(u, d) {
        if (n) {
          d();
          return;
        }
        o.add(d);
      },
      removeEventListener(u, d) {
        o.delete(d);
      }
    },
    abort(u) {
      if (n) return;
      n = !0, i = u;
      const d = [...o];
      o.clear();
      for (const f of d)
        f();
    }
  };
}
function La(n) {
  let i = 0;
  for (let o = 0; o < n.length; o++) {
    const r = n.charCodeAt(o);
    if (r <= 127)
      i += 1;
    else if (r <= 2047)
      i += 2;
    else if (r >= 55296 && r <= 56319) {
      const u = o + 1 < n.length ? n.charCodeAt(o + 1) : 0;
      u >= 56320 && u <= 57343 ? (i += 4, o++) : i += 3;
    } else r >= 56320 && r <= 57343, i += 3;
  }
  return i;
}
const f1 = 8 * 1024, m1 = 16 * 1024, Hs = "mvu_core_studio", g1 = 3, Bs = 600, df = 3, Gd = 6, p1 = 1, lv = 8, ko = "clock.tick", Fd = 100, Yd = 1;
function ff(n, i) {
  const o = i == null ? void 0 : i[n.id], r = (o == null ? void 0 : o.enabled) !== void 0 ? o.enabled : n.defaultEnabled, u = typeof (o == null ? void 0 : o.content) == "string", d = u ? o.content : n.content, f = (o == null ? void 0 : o.enabled) !== void 0 && o.enabled !== n.defaultEnabled || u && o.content !== n.content;
  return { section: n, enabled: r, content: d, isCustomized: f };
}
const h1 = "mvu-full-snapshot-v1";
function v1(n) {
  return n === "idle" || n === "streaming" || n === "syncing_state" || n === "committed" || n === "sync_failed" || n === "stale";
}
function y1(n) {
  if (!dt(n))
    return null;
  const i = {};
  for (const o of Object.keys(n)) {
    if (o.length === 0)
      return null;
    const r = n[o];
    if (typeof r != "number" || !Number.isInteger(r) || r < 1)
      return null;
    i[o] = r;
  }
  return i;
}
function b1(n) {
  if (!dt(n))
    return null;
  const i = n.turn, o = n.elapsedHours, r = n.elapsedMinutes;
  return typeof i != "number" || !Number.isInteger(i) || i < 0 || typeof o != "number" || !Number.isFinite(o) || o < 0 || typeof r != "number" || !Number.isFinite(r) || r < 0 ? null : { turn: i, elapsedHours: o, elapsedMinutes: r };
}
function x1(n) {
  if (!dt(n))
    return null;
  const i = n.turnUid, o = n.swipeUid, r = n.contentFingerprint, u = n.status, d = n.updatedAtMs, f = y1(n.schemaVersions);
  if (typeof i != "string" || i.length === 0 || typeof o != "string" || o.length === 0 || typeof r != "string" || r.length === 0 || !v1(u) || typeof d != "number" || !Number.isFinite(d) || d < 0 || f === null)
    return null;
  let m;
  if (n.activeRealmId !== void 0) {
    if (typeof n.activeRealmId != "string" || n.activeRealmId.trim().length === 0)
      return null;
    m = n.activeRealmId;
  }
  let g;
  if (n.enabledModuleIds !== void 0) {
    if (!Array.isArray(n.enabledModuleIds) || !n.enabledModuleIds.every((h) => typeof h == "string" && h.trim().length > 0))
      return null;
    g = [...n.enabledModuleIds];
  }
  let p;
  if (n.logicalClock !== void 0) {
    const h = b1(n.logicalClock);
    if (h === null)
      return null;
    p = h;
  }
  return {
    turnUid: i,
    swipeUid: o,
    contentFingerprint: r,
    status: u,
    updatedAtMs: d,
    schemaVersions: f,
    ...m !== void 0 ? { activeRealmId: m } : {},
    ...g !== void 0 ? { enabledModuleIds: g } : {},
    ...p !== void 0 ? { logicalClock: p } : {}
  };
}
function Td(n) {
  if (!dt(n))
    return null;
  const i = x1(n.meta);
  if (i === null)
    return null;
  const o = n.namespaces;
  if (!dt(o) || !xt(o).ok)
    return null;
  const u = {};
  for (const d of Object.keys(o))
    u[d] = ze(o[d]);
  return be({
    meta: i,
    namespaces: u
  });
}
function Is(n) {
  const i = f1, o = m1;
  if (!Number.isFinite(i) || i <= 0 || !Number.isFinite(o) || o < i)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: h1,
    encode(r) {
      const u = xt(r);
      if (!u.ok)
        return {
          ok: !1,
          payload: "",
          byteLength: 0,
          warning: !1,
          exceededHardLimit: !1,
          reason: "NON_SERIALIZABLE",
          detail: `${u.path}: ${u.detail}`
        };
      const d = Td(r);
      if (d === null)
        return {
          ok: !1,
          payload: "",
          byteLength: 0,
          warning: !1,
          exceededHardLimit: !1,
          reason: "INVALID_ENVELOPE",
          detail: "Envelope failed structural validation"
        };
      const f = JSON.stringify(d), m = La(f);
      return m > o ? {
        ok: !1,
        payload: "",
        byteLength: m,
        warning: !0,
        exceededHardLimit: !0,
        reason: "EXCEEDED_HARD_LIMIT",
        detail: `Snapshot size ${m} bytes exceeds hard limit ${o} bytes`
      } : {
        ok: !0,
        payload: f,
        byteLength: m,
        warning: m > i,
        exceededHardLimit: !1
      };
    },
    decode(r) {
      if (typeof r == "string") {
        if (r.trim().length === 0)
          return null;
        try {
          const u = JSON.parse(r);
          return Td(u);
        } catch {
          return null;
        }
      }
      return Td(r);
    }
  };
}
function S1(n, i, o) {
  return o !== void 0 ? {
    mvu_turn_uid: n,
    mvu_swipe_uid: i,
    mvu_state_payload: o
  } : {
    mvu_turn_uid: n,
    mvu_swipe_uid: i
  };
}
function gi(n, i, o, r) {
  var g;
  const u = C1(n);
  let d = !1;
  const f = u.map((p) => p.swipeUid !== i ? p : (d = !0, {
    ...p,
    mirroredTurnUid: n.turnUid,
    status: o,
    state: r
  }));
  if (!d)
    throw new Error(`Swipe '${i}' does not exist on floor '${n.turnUid}'`);
  return (n.activeSwipeUid ?? ((g = f[0]) == null ? void 0 : g.swipeUid)) === i ? {
    ...n,
    status: o,
    state: r,
    swipes: f
  } : {
    ...n,
    swipes: f
  };
}
function C1(n) {
  var o, r;
  return n.swipes && n.swipes.length > 0 ? n.swipes : [
    {
      swipeUid: n.activeSwipeUid ?? ((o = n.state) == null ? void 0 : o.meta.swipeUid) ?? `${n.turnUid}-s0`,
      mirroredTurnUid: n.turnUid,
      sendDate: n.sendDate ?? "",
      content: n.content,
      contentFingerprint: ((r = n.state) == null ? void 0 : r.meta.contentFingerprint) ?? rn(n.content),
      status: n.status,
      state: n.state
    }
  ];
}
function A1(n) {
  return n.dryRun || n.rawType === "quiet" || n.quietReentrancyDepth > 0;
}
function yi(n, i, o) {
  var d;
  let r = n.length - 1;
  if (i === "swipe" || i === "regenerate" || i === "continue")
    if (typeof o == "number")
      r = Math.min(o - 1, n.length - 1);
    else {
      let f = -1;
      for (let m = n.length - 1; m >= 0; m--)
        if (((d = n[m]) == null ? void 0 : d.role) === "assistant") {
          f = m;
          break;
        }
      r = f >= 0 ? f - 1 : n.length - 1;
    }
  let u = null;
  for (let f = r; f >= 0; f--) {
    const m = n[f];
    if (m && m.role === "assistant" && m.status === "committed" && m.state !== null) {
      u = m;
      break;
    }
  }
  return {
    mode: i,
    ancestorFloor: u,
    ancestorState: u ? u.state : null,
    shouldWriteBack: i !== "impersonate"
  };
}
function E1(n, i, o) {
  const r = yi(n, i, o);
  let u = null;
  for (let f = n.length - 1; f >= 0; f--) {
    const m = n[f];
    if (m && m.role === "assistant") {
      u = m;
      break;
    }
  }
  const d = (i === "normal" || i === "impersonate") && u !== null && u.status === "sync_failed";
  return {
    mode: i,
    ancestorFloor: r.ancestorFloor,
    ancestorState: r.ancestorState,
    shouldWriteBack: r.shouldWriteBack,
    clearPrompt: r.ancestorFloor === null,
    hasPendingRetryHint: d
  };
}
function t0(n, i) {
  var d;
  if (n.role !== "assistant" || n.status === "idle")
    return n;
  const o = n.state ? {
    meta: {
      ...n.state.meta,
      status: "stale",
      updatedAtMs: i
    },
    namespaces: n.state.namespaces
  } : null, r = n.activeSwipeUid, u = (d = n.swipes) == null ? void 0 : d.map((f) => {
    if (r !== void 0 && f.swipeUid !== r)
      return f;
    const m = f.state ? {
      meta: {
        ...f.state.meta,
        status: "stale",
        updatedAtMs: i
      },
      namespaces: f.state.namespaces
    } : null;
    return {
      ...f,
      status: "stale",
      state: m
    };
  });
  return {
    ...n,
    status: "stale",
    state: o,
    ...u ? { swipes: u } : {}
  };
}
function _1(n, i, o, r) {
  const u = n.findIndex((h) => h.turnUid === i);
  if (u < 0)
    return {
      floors: [...n],
      staleTurnUids: [],
      changed: !1
    };
  const d = n[u];
  if (!d)
    return {
      floors: [...n],
      staleTurnUids: [],
      changed: !1
    };
  const f = rn(d.content), m = rn(o);
  if (f === m)
    return {
      floors: [...n],
      staleTurnUids: [],
      changed: !1
    };
  const g = [];
  return {
    floors: n.map((h, y) => {
      var b;
      if (y < u)
        return h;
      if (y === u) {
        const x = (b = h.swipes) == null ? void 0 : b.map((E) => {
          if (h.activeSwipeUid !== void 0 && E.swipeUid !== h.activeSwipeUid)
            return E;
          const S = E.state ? {
            meta: {
              ...E.state.meta,
              contentFingerprint: m,
              status: h.role === "assistant" ? "stale" : E.state.meta.status,
              updatedAtMs: r
            },
            namespaces: E.state.namespaces
          } : null;
          return {
            ...E,
            content: o,
            contentFingerprint: m,
            status: h.role === "assistant" ? "stale" : E.status,
            state: S
          };
        });
        if (h.role === "assistant") {
          g.push(h.turnUid);
          const E = h.state ? {
            meta: {
              ...h.state.meta,
              contentFingerprint: m,
              status: "stale",
              updatedAtMs: r
            },
            namespaces: h.state.namespaces
          } : null;
          return {
            ...h,
            content: o,
            status: "stale",
            state: E,
            ...x ? { swipes: x } : {}
          };
        }
        return {
          ...h,
          content: o,
          ...x ? { swipes: x } : {}
        };
      }
      return h.role === "assistant" && h.status !== "idle" ? (g.push(h.turnUid), t0(h, r)) : h;
    }),
    staleTurnUids: g,
    changed: !0
  };
}
function N1(n, i, o) {
  const r = n.findIndex((f) => f.turnUid === i);
  if (r < 0)
    return {
      floors: [...n],
      staleTurnUids: [],
      changed: !1
    };
  const u = [], d = [];
  for (let f = 0; f < n.length; f++) {
    const m = n[f];
    !m || f === r || (f > r && m.role === "assistant" && m.status !== "idle" ? (u.push(m.turnUid), d.push(t0(m, o))) : d.push(m));
  }
  return {
    floors: d,
    staleTurnUids: u,
    changed: !0
  };
}
function n0(n) {
  const i = (n == null ? void 0 : n.createAbortController) ?? cf, o = (n == null ? void 0 : n.swipeDebounceMs) ?? Bs;
  let r = 1, u = 0;
  const d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), m = (g) => {
    const p = [...f.values()];
    f.clear();
    for (const h of p)
      h.controller.abort(g);
  };
  return {
    getChatEpoch() {
      return r;
    },
    getLatestGenerationToken() {
      return u;
    },
    getSwipeDebounceMs() {
      return o;
    },
    issueToken(g) {
      if (g.supersedePrior ?? !0)
        m("generation_superseded");
      else
        for (const [b, x] of f.entries())
          x.token.floorTurnUid === g.floorTurnUid && (f.delete(b), x.controller.abort("floor_superseded"));
      u += 1, d.set(g.floorTurnUid, u);
      const h = i(), y = {
        chatEpoch: r,
        generationToken: u,
        floorTurnUid: g.floorTurnUid,
        swipeUid: g.swipeUid,
        signal: h.signal
      };
      return f.set(u, { token: y, controller: h }), y;
    },
    validate(g) {
      if (g.chatEpoch !== r)
        return { valid: !1, reason: "CHAT_EPOCH_MISMATCH" };
      const p = d.get(g.floorTurnUid);
      return p === void 0 || g.generationToken !== p ? { valid: !1, reason: "GENERATION_SUPERSEDED" } : g.signal.aborted ? { valid: !1, reason: "SIGNAL_ABORTED" } : { valid: !0 };
    },
    invalidateFloor(g, p = "floor_invalidated") {
      d.delete(g);
      let h = 0;
      for (const [y, b] of f.entries())
        b.token.floorTurnUid === g && (f.delete(y), b.controller.abort(p), h++);
      return h;
    },
    advanceChatEpoch(g = "chat_changed") {
      return r += 1, u = 0, d.clear(), m(g), r;
    },
    completeToken(g) {
      const p = f.get(g.generationToken);
      p && p.token.chatEpoch === g.chatEpoch && f.delete(g.generationToken);
    },
    dispose() {
      d.clear(), m("disposed");
    }
  };
}
function hl(n) {
  return n instanceof Error ? n.message || n.name : String(n);
}
function T1(n, i) {
  const o = typeof i.turnsDelta == "number" && Number.isFinite(i.turnsDelta) ? Math.max(0, Math.floor(i.turnsDelta)) : 0, r = typeof i.hoursDelta == "number" && Number.isFinite(i.hoursDelta) ? Math.max(0, Math.floor(i.hoursDelta)) : 0, u = typeof i.minutesDelta == "number" && Number.isFinite(i.minutesDelta) ? Math.max(0, Math.floor(i.minutesDelta)) : 0, d = n.elapsedMinutes + u, f = Math.floor(d / 60), m = d % 60;
  return {
    turn: n.turn + o,
    elapsedHours: n.elapsedHours + r + f,
    elapsedMinutes: m
  };
}
function a0(n) {
  return n.turn > 0 || n.elapsedHours > 0 || n.elapsedMinutes > 0;
}
function l0(n) {
  const i = {};
  return n.turnsDelta !== void 0 && (i.turnsDelta = n.turnsDelta), n.hoursDelta !== void 0 && (i.hoursDelta = n.hoursDelta), n.minutesDelta !== void 0 && (i.minutesDelta = n.minutesDelta), n.reason !== void 0 && (i.reason = n.reason), i;
}
function M1(n) {
  return dt(n) ? !!(n.rejected === !0 && typeof n.reason == "string" || Object.hasOwn(n, "nextState")) : !1;
}
function k1(n) {
  const i = xt(n);
  if (!i.ok)
    throw new TypeError(
      `WorldDomainSnapshot is not JSON-serializable at ${i.path}: ${i.detail}`
    );
  const o = n.metadata !== void 0 ? ze(n.metadata) : void 0, r = {
    worldId: n.worldId,
    characterId: n.characterId,
    loreEntries: [...n.loreEntries],
    ...o !== void 0 ? { metadata: o } : {}
  };
  return be(r);
}
function w1(n) {
  return n === "neutral" || n === "positive" || n === "warning" || n === "critical";
}
function Ds(n) {
  if (!Array.isArray(n))
    return { ok: !1, message: "Stage cues must be an array of StageCue objects" };
  const i = [];
  for (let o = 0; o < n.length; o++) {
    const r = n[o];
    if (!dt(r))
      return { ok: !1, message: `StageCue[${o}] must be a plain object` };
    if (typeof r.type != "string" || r.type.trim().length === 0)
      return { ok: !1, message: `StageCue[${o}].type must be a non-empty string` };
    if (!Array.isArray(r.actors) || !r.actors.every((g) => typeof g == "string"))
      return { ok: !1, message: `StageCue[${o}].actors must be a string array` };
    if (!w1(r.tone))
      return { ok: !1, message: `StageCue[${o}].tone is invalid` };
    if (!dt(r.deltas))
      return { ok: !1, message: `StageCue[${o}].deltas must be a plain object` };
    const u = {};
    for (const g of Object.keys(r.deltas)) {
      const p = r.deltas[g];
      if (typeof p == "number") {
        if (!Number.isFinite(p))
          return { ok: !1, message: `StageCue[${o}].deltas.${g} must be finite` };
        u[g] = p;
      } else if (typeof p == "string" || typeof p == "boolean")
        u[g] = p;
      else
        return {
          ok: !1,
          message: `StageCue[${o}].deltas.${g} must be finite number, string, or boolean`
        };
    }
    let d;
    if (r.tags !== void 0) {
      if (!Array.isArray(r.tags) || !r.tags.every((g) => typeof g == "string"))
        return { ok: !1, message: `StageCue[${o}].tags must be a string array` };
      d = [...r.tags];
    }
    let f;
    if (r.payload !== void 0) {
      if (!dt(r.payload))
        return { ok: !1, message: `StageCue[${o}].payload must be a plain object` };
      const g = xt(r.payload);
      if (!g.ok)
        return {
          ok: !1,
          message: `StageCue[${o}].payload is not serializable at ${g.path}: ${g.detail}`
        };
      const p = ze(r.payload);
      if (!dt(p))
        return { ok: !1, message: `StageCue[${o}].payload failed clone validation` };
      f = p;
    }
    const m = {
      type: r.type,
      actors: [...r.actors],
      deltas: u,
      tone: r.tone,
      ...d !== void 0 ? { tags: d } : {},
      ...f !== void 0 ? { payload: f } : {}
    };
    i.push(be(m));
  }
  return { ok: !0, cues: be(i) };
}
function i0(n, i, o, r, u, d, f, m) {
  if (!n || n.length === 0)
    return [];
  const g = [];
  for (let p = 0; p < n.length; p++) {
    const h = n[p];
    if (!h || typeof h.summary != "string")
      continue;
    let y;
    if (h.payload !== void 0 && xt(h.payload).ok) {
      const E = ze(h.payload);
      dt(E) && (y = E);
    }
    const b = {
      factId: Do(
        "fact",
        `${d}:${f}:${r}:${i}:${o}:${h.summary}`,
        m + p
      ),
      seq: r,
      pluginId: i,
      actionType: o,
      summary: h.summary,
      ...h.tags ? { tags: [...h.tags] } : {},
      ...y !== void 0 ? { payload: y } : {},
      createdAtMs: u
    };
    g.push(be(b));
  }
  return g;
}
function o0(n, i) {
  const { plugins: o, circuitBreaker: r, realmManager: u, stateContext: d } = n, {
    initialQueue: f,
    workingNamespaces: m,
    initialClock: g,
    turnUid: p,
    swipeUid: h,
    actionSeq: y,
    nowMs: b,
    factCounterStart: x
  } = i, E = [...f];
  let S = g;
  const _ = [], z = [], I = [];
  let N = 0, M = x;
  for (; E.length > 0; ) {
    const T = E.shift();
    if (!T)
      break;
    if (T.hop > lv)
      return {
        ok: !1,
        failureCode: "MAX_EVENT_HOPS_EXCEEDED",
        reason: `DomainEvent '${T.input.type}' exceeded max hop limit (${lv})`,
        logicalClock: S,
        emittedEvents: _,
        emittedFacts: z,
        stageCues: I
      };
    const $ = xt(T.input.payload);
    if (!$.ok)
      return {
        ok: !1,
        failureCode: "NON_SERIALIZABLE_STATE",
        reason: `DomainEvent '${T.input.type}' payload not serializable at ${$.path}: ${$.detail}`,
        logicalClock: S,
        emittedEvents: _,
        emittedFacts: z,
        stageCues: I
      };
    const D = ze(T.input.payload);
    if (!dt(D))
      return {
        ok: !1,
        failureCode: "NON_SERIALIZABLE_STATE",
        reason: `DomainEvent '${T.input.type}' payload must be a plain object`,
        logicalClock: S,
        emittedEvents: _,
        emittedFacts: z,
        stageCues: I
      };
    const L = be({
      eventId: Do(
        "evt",
        `${p}:${h}:${y}:${T.sourcePluginId}:${T.input.type}:${T.hop}`,
        N++
      ),
      sourcePluginId: T.sourcePluginId,
      hop: T.hop,
      type: T.input.type,
      ...T.input.targetPluginId !== void 0 ? { targetPluginId: T.input.targetPluginId } : {},
      payload: D
    });
    _.push(L), L.type === ko && (S = T1(S, L.payload));
    const P = [];
    if (L.targetPluginId !== void 0) {
      const q = o.get(L.targetPluginId);
      q != null && q.handleEvent && !r.isOpen(L.targetPluginId) && u.isModuleActive(q.id) && P.push(q.id);
    } else {
      const q = [...o.keys()].sort();
      for (const W of q) {
        if (W === L.sourcePluginId)
          continue;
        const ne = o.get(W);
        ne != null && ne.handleEvent && !r.isOpen(W) && u.isModuleActive(W) && P.push(W);
      }
    }
    for (const q of P) {
      const W = o.get(q);
      if (!(W != null && W.handleEvent))
        continue;
      let ne;
      if (Object.hasOwn(m, q))
        ne = m[q];
      else {
        const F = W.resolveBaseState(null);
        ne = F.ok ? F.state : {};
      }
      const te = be(ze(ne)), J = d.makeExecutionContext(
        m,
        S,
        p,
        h,
        y
      );
      let j;
      try {
        j = W.handleEvent(te, L, J);
      } catch (F) {
        return {
          ok: !1,
          failureCode: "PLUGIN_EXCEPTION",
          reason: `Plugin '${q}' threw in handleEvent('${L.type}'): ${hl(F)}`,
          logicalClock: S,
          emittedEvents: _,
          emittedFacts: z,
          stageCues: I
        };
      }
      if (j.rejected === !0)
        return {
          ok: !1,
          failureCode: "TRANSACTION_REJECTED",
          reason: j.reason,
          logicalClock: S,
          emittedEvents: _,
          emittedFacts: z,
          stageCues: I
        };
      const U = xt(j.nextState);
      if (!U.ok)
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `Plugin '${q}' produced non-serializable state at ${U.path}: ${U.detail}`,
          logicalClock: S,
          emittedEvents: _,
          emittedFacts: z,
          stageCues: I
        };
      if (m[q] = be(ze(j.nextState)), j.cues && j.cues.length > 0) {
        const F = Ds(j.cues);
        if (!F.ok)
          return {
            ok: !1,
            failureCode: "NON_SERIALIZABLE_STATE",
            reason: `Plugin '${q}' emitted invalid StageCue: ${F.message}`,
            logicalClock: S,
            emittedEvents: _,
            emittedFacts: z,
            stageCues: I
          };
        I.push(...F.cues);
      }
      if (j.actionFacts && j.actionFacts.length > 0) {
        const F = i0(
          j.actionFacts,
          q,
          `event:${L.type}`,
          y,
          b,
          p,
          h,
          M
        );
        M += F.length, z.push(...F);
      }
      if (j.events && j.events.length > 0)
        for (const F of j.events)
          E.push({
            sourcePluginId: q,
            hop: L.hop + 1,
            input: F
          });
    }
  }
  return {
    ok: !0,
    logicalClock: S,
    emittedEvents: _,
    emittedFacts: z,
    stageCues: I
  };
}
function D1(n) {
  const { plugins: i, circuitBreaker: o, realmManager: r, stagedDraftManager: u, stateContext: d } = n, f = (m) => {
    var W, ne;
    const g = d.resolveEffectiveState(
      m.baseEnvelope,
      m.baseTurnUid,
      m.baseSwipeUid
    ), p = be(
      ze(g.namespaces)
    ), h = be({ ...g.logicalClock }), y = (((W = g.compatibleDraft) == null ? void 0 : W.actionSeq) ?? 0) + 1, b = (te, J) => ({
      ok: !1,
      failureCode: te,
      reason: J,
      draftNamespaces: p,
      logicalClock: h,
      emittedEvents: [],
      emittedFacts: [],
      stageCues: [],
      stagedDraft: u.getDraft()
    }), x = m.params ?? {}, E = xt(x);
    if (!E.ok)
      return b(
        "NON_SERIALIZABLE_STATE",
        `Action params not serializable at ${E.path}: ${E.detail}`
      );
    const S = be(ze(x)), _ = ze(
      g.namespaces
    );
    let z = { ...g.logicalClock };
    const I = [], N = [], M = [];
    if (m.pluginId === "kernel" && m.actionType === ko)
      I.push({
        sourcePluginId: "kernel",
        hop: 1,
        input: {
          type: ko,
          payload: S
        }
      });
    else {
      const te = i.get(m.pluginId);
      if (!te)
        return b("PLUGIN_NOT_FOUND", `Plugin '${m.pluginId}' is not registered`);
      if (o.isOpen(m.pluginId))
        return b("PLUGIN_CIRCUIT_OPEN", `Plugin '${m.pluginId}' circuit breaker is open`);
      if (!r.isModuleActive(m.pluginId))
        return b("PLUGIN_INACTIVE", `Plugin '${m.pluginId}' is currently inactive`);
      if (!te.handleAction)
        return b(
          "ACTION_NOT_SUPPORTED",
          `Plugin '${m.pluginId}' does not implement handleAction`
        );
      const J = be(ze(_[m.pluginId])), j = d.makeExecutionContext(
        _,
        z,
        m.baseTurnUid,
        m.baseSwipeUid,
        y
      );
      let U;
      try {
        U = te.handleAction(J, m.actionType, S, j);
      } catch (H) {
        return b("PLUGIN_EXCEPTION", hl(H));
      }
      if (U.rejected === !0)
        return b("TRANSACTION_REJECTED", U.reason);
      const F = xt(U.nextState);
      if (!F.ok)
        return b(
          "NON_SERIALIZABLE_STATE",
          `Non-serializable action state at ${F.path}: ${F.detail}`
        );
      if (_[m.pluginId] = be(ze(U.nextState)), U.cues && U.cues.length > 0) {
        const H = Ds(U.cues);
        if (!H.ok)
          return b("NON_SERIALIZABLE_STATE", H.message);
        M.push(...H.cues);
      }
      if (U.actionFacts && U.actionFacts.length > 0 && N.push(
        ...i0(
          U.actionFacts,
          m.pluginId,
          m.actionType,
          y,
          m.nowMs,
          m.baseTurnUid,
          m.baseSwipeUid,
          0
        )
      ), U.events && U.events.length > 0)
        for (const H of U.events)
          I.push({
            sourcePluginId: m.pluginId,
            hop: 1,
            input: H
          });
    }
    const T = o0(
      { plugins: i, circuitBreaker: o, realmManager: r, stateContext: d },
      {
        initialQueue: I,
        workingNamespaces: _,
        initialClock: z,
        turnUid: m.baseTurnUid,
        swipeUid: m.baseSwipeUid,
        actionSeq: y,
        nowMs: m.nowMs,
        factCounterStart: N.length
      }
    );
    if (!T.ok)
      return b(
        T.failureCode ?? "TRANSACTION_REJECTED",
        T.reason ?? "Event cascade rejected"
      );
    z = T.logicalClock;
    const $ = be([...N, ...T.emittedFacts]), D = be([...M, ...T.stageCues]), L = be(
      ze(_)
    ), P = be({ ...z });
    let q = u.getDraft();
    return m.persistToStagedDraft !== !1 && (q = u.commitDraftStep({
      baseTurnUid: m.baseTurnUid,
      baseSwipeUid: m.baseSwipeUid,
      updatedAtMs: m.nowMs,
      activeRealmId: ((ne = r.getActiveRealm()) == null ? void 0 : ne.realmId) ?? null,
      logicalClock: P,
      draftNamespaces: L,
      appendedFacts: $
    })), {
      ok: !0,
      draftNamespaces: L,
      logicalClock: P,
      emittedEvents: be(T.emittedEvents),
      emittedFacts: $,
      stageCues: D,
      stagedDraft: q
    };
  };
  return {
    dispatchAction: f,
    tickClock(m) {
      return f({
        pluginId: "kernel",
        actionType: ko,
        params: l0(m.payload),
        baseEnvelope: m.baseEnvelope,
        baseTurnUid: m.baseTurnUid,
        baseSwipeUid: m.baseSwipeUid,
        nowMs: m.nowMs,
        ...m.persistToStagedDraft !== void 0 ? { persistToStagedDraft: m.persistToStagedDraft } : {}
      });
    }
  };
}
function O1(n) {
  if (!Number.isInteger(n) || n < 1)
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  const i = /* @__PURE__ */ new Map();
  return {
    register(o) {
      i.set(o, {
        consecutiveFailures: 0,
        status: "healthy"
      });
    },
    unregister(o) {
      i.delete(o);
    },
    isOpen(o) {
      var r;
      return ((r = i.get(o)) == null ? void 0 : r.status) === "circuit_open";
    },
    getOpenSet() {
      const o = /* @__PURE__ */ new Set();
      for (const [r, u] of i.entries())
        u.status === "circuit_open" && o.add(r);
      return o;
    },
    recordFailure(o, r, u) {
      const d = i.get(o);
      d && (d.consecutiveFailures += 1, d.lastError = r, d.consecutiveFailures >= n ? (d.status = "circuit_open", d.trippedAtMs = u) : d.status = "degraded");
    },
    recordSuccess(o) {
      const r = i.get(o);
      r && (r.consecutiveFailures = 0, r.status = "healthy", delete r.lastError, delete r.trippedAtMs);
    },
    reset(o) {
      const r = i.get(o);
      return r ? (r.consecutiveFailures = 0, r.status = "healthy", delete r.lastError, delete r.trippedAtMs, !0) : !1;
    },
    snapshot() {
      const o = {};
      for (const [r, u] of i.entries())
        o[r] = be({
          pluginId: r,
          consecutiveFailures: u.consecutiveFailures,
          threshold: n,
          status: u.status,
          ...u.lastError !== void 0 ? { lastError: u.lastError } : {},
          ...u.trippedAtMs !== void 0 ? { trippedAtMs: u.trippedAtMs } : {}
        });
      return be(o);
    }
  };
}
function R1(n, i) {
  return {
    id: n.id,
    version: n.version,
    schemaVersion: n.schemaVersion,
    manifest: i,
    ...n.gmPrompt !== void 0 ? { gmPrompt: n.gmPrompt } : {},
    resolveBaseState(o, r) {
      if (r !== void 0 && Object.hasOwn(r, n.id))
        return { ok: !0, state: r[n.id] };
      if (!(o !== null && Object.hasOwn(o.namespaces, n.id)))
        try {
          return { ok: !0, state: n.initialState() };
        } catch (m) {
          return { ok: !1, phase: "initialState", message: hl(m) };
        }
      const d = o.namespaces[n.id], f = o.meta.schemaVersions[n.id];
      if (f !== n.schemaVersion)
        try {
          const m = typeof f == "number" ? f : 0;
          return { ok: !0, state: n.migrate(d, m) };
        } catch (m) {
          return { ok: !1, phase: "migrate", message: hl(m) };
        }
      return { ok: !0, state: d };
    },
    validateDelta(o) {
      const r = n.extractionSpec.validate(o);
      return r.ok ? { ok: !0, value: r.value } : { ok: !1, message: r.reason };
    },
    reduce(o, r, u) {
      const d = o, f = r;
      return n.reduce(d, f, u);
    },
    ...n.reduceV2 ? (() => {
      const o = n.reduceV2;
      return {
        reduceV2(r, u, d) {
          return o(r, u, d);
        }
      };
    })() : {},
    ...n.handleAction ? (() => {
      const o = n.handleAction;
      return {
        handleAction(r, u, d, f) {
          return o(r, u, d, f);
        }
      };
    })() : {},
    ...n.handleEvent ? (() => {
      const o = n.handleEvent;
      return {
        handleEvent(r, u, d) {
          return o(r, u, d);
        }
      };
    })() : {},
    ...n.buildCodexEntries ? (() => {
      const o = n.buildCodexEntries;
      return {
        buildCodexEntries(r, u) {
          return o(r, u);
        }
      };
    })() : {},
    ...n.buildDeclarativePanel ? (() => {
      const o = n.buildDeclarativePanel;
      return {
        buildDeclarativePanel(r, u) {
          return o(r, u);
        }
      };
    })() : {},
    formatSummary(o) {
      const r = o;
      return n.formatSummary(r);
    },
    ...n.postCommit ? { postCommit: n.postCommit } : {}
  };
}
const mf = be([
  { tagName: "think", minDepth: 0, mode: "strip" }
]);
function j1(n, i) {
  const o = /* @__PURE__ */ new Map();
  for (const r of n) {
    const u = r.tagName.trim().toLowerCase();
    u && o.set(u, r);
  }
  for (const r of i) {
    const u = r.tagName.trim().toLowerCase();
    u && o.set(u, r);
  }
  return be([...o.values()]);
}
function U1(n) {
  return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function z1(n, i) {
  const o = U1(i.tagName.trim());
  if (!o)
    return n;
  const r = new RegExp(`<${o}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${o}>`, "gi"), u = i.mode === "collapse" ? i.placeholder ?? "" : "";
  return n.replace(r, u);
}
function $1(n, i, o = mf) {
  let r = n;
  for (const u of o)
    i >= u.minDepth && (r = z1(r, u));
  return r.replace(/\n{3,}/g, `

`).trim();
}
function L1(n, i = mf) {
  const o = n.length;
  return be(
    n.map((r, u) => {
      const d = o - 1 - u;
      return {
        role: r.role,
        content: $1(r.content, d, i)
      };
    })
  );
}
const iv = [
  "INTJ",
  "INTP",
  "ENTJ",
  "ENTP",
  "INFJ",
  "INFP",
  "ENFJ",
  "ENFP",
  "ISTJ",
  "ISFJ",
  "ESTJ",
  "ESFJ",
  "ISTP",
  "ISFP",
  "ESTP",
  "ESFP"
];
function r0(n, i, o = 0, r = "mvu-v2-rng") {
  const u = Number.isInteger(o) && o >= 0 ? o : 0, d = e0(`${r}${n}${i}${u}`), f = d1(d), m = () => f(), g = (y, b) => {
    const x = Math.ceil(Math.min(y, b)), E = Math.floor(Math.max(y, b));
    if (E <= x)
      return x;
    const S = E - x + 1;
    return x + Math.floor(f() * S);
  };
  return {
    nextFloat: m,
    nextInt: g,
    rollDice: (y, b) => {
      const x = Math.max(0, Math.min(64, Math.floor(y))), E = Math.max(2, Math.min(1e3, Math.floor(b))), S = [];
      for (let _ = 0; _ < x; _++)
        S.push(g(1, E));
      return S;
    },
    pick: (y) => {
      if (y.length === 0)
        throw new RangeError("Cannot pick from an empty array");
      const b = g(0, y.length - 1);
      return y[b];
    }
  };
}
function H1(n) {
  var E;
  const i = n.salt ?? "mvu-v2-dice-pool", o = Math.max(0, Math.min(20, Math.floor(n.d20Count ?? 6))), r = Math.max(0, Math.min(20, Math.floor(n.d100Count ?? 3))), u = Math.max(0, Math.min(12, Math.floor(n.damageCountPerDie ?? 4))), d = Math.max(0, Math.min(iv.length, Math.floor(n.mbtiCount ?? 3))), f = r0(n.turnUid, n.swipeUid, 0, i), m = f.rollDice(o, 20), g = f.rollDice(r, 100), p = {
    d4: f.rollDice(u, 4),
    d6: f.rollDice(u, 6),
    d8: f.rollDice(u, 8),
    d10: f.rollDice(u, 10),
    d12: f.rollDice(u, 12)
  }, h = [...iv], y = [];
  for (let S = 0; S < d && h.length > 0; S++) {
    const _ = f.nextInt(0, h.length - 1), z = h[_];
    z !== void 0 && (y.push(z), h.splice(_, 1));
  }
  const b = [];
  if (n.customDice && n.customDice.length > 0)
    for (const S of n.customDice) {
      const _ = Math.max(2, Math.min(1e3, Math.floor(S.sides))), z = Math.max(0, Math.min(20, Math.floor(S.count)));
      if (z === 0) continue;
      const I = ((E = S.label) == null ? void 0 : E.trim()) || `d${_}`;
      b.push({
        label: I,
        sides: _,
        rolls: f.rollDice(z, _)
      });
    }
  const x = {};
  m.length > 0 && (x.d20 = m), g.length > 0 && (x.d100 = g);
  for (const [S, _] of Object.entries(p))
    _.length > 0 && (x[S] = _);
  for (const S of b)
    x[S.label] = S.rolls;
  return be({
    seedKey: `${n.turnUid}:${n.swipeUid}`,
    pools: x,
    d20: m,
    d100: g,
    damageDice: p,
    ...b.length > 0 ? { customDice: b } : {},
    mbtiCandidates: y
  });
}
function B1(n) {
  const i = ["[DETERMINISTIC_DICE_POOL]"];
  n.d20.length > 0 && i.push(`d20: [${n.d20.join(", ")}]`), n.d100.length > 0 && i.push(`d100: [${n.d100.join(", ")}]`);
  const o = [], r = ["d4", "d6", "d8", "d10", "d12"];
  for (const u of r) {
    const d = n.damageDice[u];
    d.length > 0 && o.push(`${u}=[${d.join(",")}]`);
  }
  if (o.length > 0 && i.push(`damage: ${o.join(" ")}`), n.customDice && n.customDice.length > 0) {
    const u = n.customDice.filter((d) => d.rolls.length > 0).map((d) => `${d.label}=[${d.rolls.join(",")}]`);
    u.length > 0 && i.push(`custom: ${u.join(" ")}`);
  }
  return n.mbtiCandidates.length > 0 && i.push(`mbti: [${n.mbtiCandidates.join(", ")}]`), i.join(`
`);
}
const I1 = 4096;
function P1(n) {
  if (!n.enabled)
    return null;
  const i = n.content.trim();
  return i ? {
    id: `wb:${n.uid}`,
    keys: n.keys,
    alwaysOn: n.constant,
    priority: n.order,
    content: i
  } : null;
}
function q1(n, i) {
  return n.scope === "global" ? !0 : n.scope === "hub" ? i === null : !(i === null || n.realmId !== void 0 && n.realmId !== i.realmId);
}
function V1(n, i) {
  for (const o of i) {
    const r = o.trim().toLowerCase();
    if (r.length > 0 && n.includes(r))
      return !0;
  }
  return !1;
}
function G1(n) {
  const i = n.activeRealm ?? null, o = n.includePluginGmPrompts !== !1, r = n.includeDynamicCodex !== !1, u = [], d = [];
  if (o) {
    const j = new Set(n.activeModulePrompts.map((w) => w.pluginId)), U = /* @__PURE__ */ new Set(), F = [];
    for (const w of n.promptPacks ?? [])
      for (const V of w.sections) {
        if (V.target !== "main_gm" || V.linkedPluginId && (U.add(V.linkedPluginId), !j.has(V.linkedPluginId)))
          continue;
        const O = ff(V, n.promptOverrides);
        if (!O.enabled) continue;
        const ie = O.content.trim();
        ie && F.push({
          order: V.order,
          id: V.linkedPluginId ?? V.id,
          content: ie
        });
      }
    const H = [
      ...F.map((w) => ({ ...w, raw: !0 })),
      ...n.activeModulePrompts.filter(
        (w) => !U.has(w.pluginId) && w.gmPrompt.trim().length > 0
      ).map((w) => ({
        order: w.order,
        id: w.pluginId,
        content: w.gmPrompt.trim(),
        raw: !1
      }))
    ].sort((w, V) => w.order !== V.order ? w.order - V.order : w.id < V.id ? -1 : w.id > V.id ? 1 : 0);
    for (const w of H)
      d.push(w.id), u.push(w.raw ? w.content : `[MODULE:${w.id}]
${w.content}`);
  }
  i != null && i.rulesPrompt && i.rulesPrompt.trim().length > 0 && u.push(`[REALM:${i.realmId}]
${i.rulesPrompt.trim()}`);
  const f = u.join(`

`), m = La(f), g = n.recentMessages ?? [], p = [];
  for (const j of n.activeModulePrompts)
    j.denoiseRules && p.push(...j.denoiseRules);
  const h = n.denoiseRules ? n.denoiseRules : j1(mf, p), y = L1(g, h), b = Math.max(1, Math.floor(n.codexScanWindow ?? 4)), E = y.slice(-b).map((j) => j.content);
  n.queryText && n.queryText.trim().length > 0 && E.push(n.queryText), i && E.push(i.name, i.realmId);
  const S = E.join(`
`).toLowerCase(), _ = [];
  if (r)
    for (const j of n.dynamicCodexEntries ?? []) {
      if (!q1(j, i))
        continue;
      const U = j.content.trim();
      U && _.push({
        id: j.id,
        keys: j.keys,
        alwaysOn: !!j.alwaysOn,
        priority: j.priority,
        content: U
      });
    }
  for (const j of n.staticWorldbookEntries ?? []) {
    const U = P1(j);
    U !== null && _.push(U);
  }
  _.sort((j, U) => j.priority !== U.priority ? U.priority - j.priority : j.id < U.id ? -1 : j.id > U.id ? 1 : 0);
  const z = Math.max(0, Math.floor(n.maxCodexBytes ?? I1)), I = [], N = [];
  let M = 0;
  for (const j of _) {
    if (!(j.alwaysOn || V1(S, j.keys)))
      continue;
    const F = `[CODEX:${j.id}]
${j.content}`, H = N.length > 0 ? 2 : 0, w = La(F);
    M + H + w > z || (N.push(F), I.push(j.id), M += H + w);
  }
  const T = N.join(`

`), $ = La(T), D = [];
  n.logicalClock && D.push(
    `[LOGICAL_CLOCK] Turn ${n.logicalClock.turn} | +${n.logicalClock.elapsedHours}h ${n.logicalClock.elapsedMinutes}m`
  );
  const L = Object.entries(n.activeSummaries ?? {}).filter(([, j]) => j.trim().length > 0).sort(([j], [U]) => j < U ? -1 : j > U ? 1 : 0);
  if (L.length > 0) {
    const j = L.map(([U, F]) => `- ${U}: ${F.trim()}`);
    D.push(`[LIVE_STATE]
${j.join(`
`)}`);
  }
  const P = n.pendingFacts ?? [];
  if (P.length > 0) {
    const j = P.map(
      (U) => `- (#${U.seq} ${U.pluginId}.${U.actionType}) ${U.summary}`
    );
    D.push(`[EXECUTED_ACTIONS]
${j.join(`
`)}`);
  }
  const q = n.dicePool ?? null;
  q !== null && D.push(B1(q));
  const W = D.join(`

`), ne = La(W), J = [f, T, W].filter((j) => j.length > 0).join(`

`);
  return be({
    layerA: {
      text: f,
      byteLength: m,
      includedPluginIds: d
    },
    layerB: {
      text: T,
      byteLength: $,
      denoisedMessages: y,
      recalledCodexIds: I
    },
    layerC: {
      text: W,
      byteLength: ne,
      pendingFactCount: P.length,
      dicePool: q
    },
    combinedPrompt: J,
    totalBytes: La(J)
  });
}
const s0 = be({
  turn: 0,
  elapsedHours: 0,
  elapsedMinutes: 0
});
function F1(n) {
  return dt(n) ? typeof n.turn == "number" && Number.isInteger(n.turn) && n.turn >= 0 && typeof n.elapsedHours == "number" && Number.isFinite(n.elapsedHours) && n.elapsedHours >= 0 && typeof n.elapsedMinutes == "number" && Number.isFinite(n.elapsedMinutes) && n.elapsedMinutes >= 0 : !1;
}
function Y1(n) {
  return !(!dt(n) || typeof n.factId != "string" || n.factId.length === 0 || typeof n.seq != "number" || !Number.isInteger(n.seq) || n.seq < 1 || typeof n.pluginId != "string" || n.pluginId.length === 0 || typeof n.actionType != "string" || n.actionType.length === 0 || typeof n.summary != "string" || typeof n.createdAtMs != "number" || !Number.isFinite(n.createdAtMs) || n.createdAtMs < 0 || n.tags !== void 0 && (!Array.isArray(n.tags) || !n.tags.every((i) => typeof i == "string")) || n.payload !== void 0 && !dt(n.payload));
}
function X1(n) {
  if (!dt(n) || typeof n.baseTurnUid != "string" || typeof n.baseSwipeUid != "string" || typeof n.actionSeq != "number" || !Number.isInteger(n.actionSeq) || n.actionSeq < 0 || typeof n.updatedAtMs != "number" || !Number.isFinite(n.updatedAtMs) || n.updatedAtMs < 0 || n.activeRealmId !== null && typeof n.activeRealmId != "string" || !F1(n.logicalClock) || !dt(n.draftNamespaces) || !Array.isArray(n.pendingFacts) || !n.pendingFacts.every(Y1) || !xt(n).ok)
    return null;
  const o = ze(n);
  return be(o);
}
function K1() {
  let n = null;
  const i = (o, r) => n !== null && n.baseTurnUid === o && n.baseSwipeUid === r;
  return {
    getDraft() {
      return n;
    },
    isCompatibleWith: i,
    commitDraftStep(o) {
      const r = xt(o.draftNamespaces);
      if (!r.ok)
        throw new TypeError(
          `StagedDraft namespaces not serializable at ${r.path}: ${r.detail}`
        );
      const u = i(o.baseTurnUid, o.baseSwipeUid) ? n : null, d = ((u == null ? void 0 : u.actionSeq) ?? 0) + 1, f = [
        ...(u == null ? void 0 : u.pendingFacts) ?? [],
        ...o.appendedFacts
      ], m = be({
        baseTurnUid: o.baseTurnUid,
        baseSwipeUid: o.baseSwipeUid,
        actionSeq: d,
        updatedAtMs: o.updatedAtMs,
        activeRealmId: o.activeRealmId,
        logicalClock: {
          turn: o.logicalClock.turn,
          elapsedHours: o.logicalClock.elapsedHours,
          elapsedMinutes: o.logicalClock.elapsedMinutes
        },
        draftNamespaces: ze(o.draftNamespaces),
        pendingFacts: ze(f)
      });
      return n = m, m;
    },
    consumeIfCompatible(o, r) {
      if (!i(o, r))
        return n = null, null;
      const u = n;
      return n = null, u;
    },
    discard() {
      return n === null ? !1 : (n = null, !0);
    },
    serialize() {
      return n === null ? null : JSON.stringify(n);
    },
    restore(o) {
      let r = o;
      if (typeof o == "string") {
        if (o.trim().length === 0)
          return n = null, null;
        try {
          r = JSON.parse(o);
        } catch {
          return null;
        }
      }
      const u = X1(r);
      return u === null ? null : (n = u, u);
    }
  };
}
function Q1(n) {
  const { frozenWorld: i, plugins: o, circuitBreaker: r, realmManager: u, stagedDraftManager: d } = n, f = (p, h) => ({
    world: i,
    activeRealm: u.getActiveRealm(),
    logicalClock: be({ ...h }),
    readNamespace(y) {
      if (Object.hasOwn(p, y))
        return p[y];
    }
  }), m = (p, h, y, b, x) => ({
    ...f(p, h),
    turnUid: y,
    swipeUid: b,
    actionSeq: x,
    rng: r0(y, b, x)
  }), g = (p, h, y) => {
    const b = h ?? (p == null ? void 0 : p.meta.turnUid) ?? "", x = y ?? (p == null ? void 0 : p.meta.swipeUid) ?? "", E = d.isCompatibleWith(b, x) ? d.getDraft() : null, S = {};
    if (p)
      for (const z of Object.keys(p.namespaces))
        S[z] = ze(p.namespaces[z]);
    if (E)
      for (const z of Object.keys(E.draftNamespaces))
        S[z] = ze(E.draftNamespaces[z]);
    for (const [z, I] of o.entries())
      if (!Object.hasOwn(S, z)) {
        const N = I.resolveBaseState(p);
        N.ok && xt(N.state).ok && (S[z] = ze(N.state));
      }
    const _ = E ? { ...E.logicalClock } : p != null && p.meta.logicalClock ? { ...p.meta.logicalClock } : { ...s0 };
    return { namespaces: S, logicalClock: _, compatibleDraft: E };
  };
  return {
    makeReadContext: f,
    makeExecutionContext: m,
    resolveEffectiveState: g,
    formatSummaries(p) {
      const h = {};
      if (!p)
        return h;
      for (const [y, b] of o.entries())
        if (!r.isOpen(y) && u.isModuleActive(y) && Object.hasOwn(p.namespaces, y))
          try {
            h[y] = b.formatSummary(p.namespaces[y]);
          } catch {
          }
      return h;
    },
    assembleEngineContext(p) {
      var z, I, N;
      const h = g(
        p.baseEnvelope,
        ((z = p.baseEnvelope) == null ? void 0 : z.meta.turnUid) ?? "",
        ((I = p.baseEnvelope) == null ? void 0 : I.meta.swipeUid) ?? ""
      ), y = u.getOrderedActiveModuleIds(r.getOpenSet()), b = f(h.namespaces, h.logicalClock), x = [], E = [], S = {};
      for (const M of y) {
        const T = o.get(M);
        if (T && (T.gmPrompt && T.gmPrompt.trim().length > 0 && x.push({
          pluginId: M,
          order: T.manifest.order,
          gmPrompt: T.gmPrompt
        }), Object.hasOwn(h.namespaces, M))) {
          const $ = be(ze(h.namespaces[M]));
          try {
            const D = T.formatSummary($);
            D.trim().length > 0 && (S[M] = D);
          } catch {
          }
          if (T.buildCodexEntries)
            try {
              const D = T.buildCodexEntries($, b);
              Array.isArray(D) && E.push(...D);
            } catch {
            }
        }
      }
      const _ = p.includeDicePool ? H1({
        turnUid: p.turnUid,
        swipeUid: p.swipeUid
      }) : null;
      return G1({
        activeModulePrompts: x,
        activeRealm: u.getActiveRealm(),
        ...p.recentMessages ? { recentMessages: p.recentMessages } : {},
        ...p.queryText !== void 0 ? { queryText: p.queryText } : {},
        dynamicCodexEntries: E,
        ...p.staticWorldbookEntries ? { staticWorldbookEntries: p.staticWorldbookEntries } : {},
        activeSummaries: S,
        pendingFacts: ((N = h.compatibleDraft) == null ? void 0 : N.pendingFacts) ?? [],
        logicalClock: a0(h.logicalClock) ? h.logicalClock : null,
        dicePool: _,
        ...p.denoiseRules ? { denoiseRules: p.denoiseRules } : {},
        ...p.maxCodexBytes !== void 0 ? { maxCodexBytes: p.maxCodexBytes } : {},
        ...p.codexScanWindow !== void 0 ? { codexScanWindow: p.codexScanWindow } : {},
        ...p.promptPacks ? { promptPacks: p.promptPacks } : {},
        ...p.promptOverrides ? { promptOverrides: p.promptOverrides } : {},
        ...p.includePluginGmPrompts !== void 0 ? { includePluginGmPrompts: p.includePluginGmPrompts } : {},
        ...p.includeDynamicCodex !== void 0 ? { includeDynamicCodex: p.includeDynamicCodex } : {}
      });
    },
    buildDeclarativePanels(p) {
      const h = g(
        p,
        (p == null ? void 0 : p.meta.turnUid) ?? "",
        (p == null ? void 0 : p.meta.swipeUid) ?? ""
      ), y = u.getOrderedActiveModuleIds(r.getOpenSet()), b = f(h.namespaces, h.logicalClock), x = [];
      for (const E of y) {
        const S = o.get(E);
        if (S != null && S.buildDeclarativePanel && Object.hasOwn(h.namespaces, E))
          try {
            const _ = be(ze(h.namespaces[E])), z = S.buildDeclarativePanel(_, b);
            if (z !== null && xt(z).ok) {
              const N = be(ze(z));
              x.push({
                spec: N,
                order: z.order ?? S.manifest.order
              });
            }
          } catch {
          }
      }
      return x.sort((E, S) => E.order !== S.order ? E.order - S.order : E.spec.pluginId < S.spec.pluginId ? -1 : E.spec.pluginId > S.spec.pluginId ? 1 : 0), be(x.map((E) => E.spec));
    }
  };
}
function Z1(n) {
  const {
    frozenWorld: i,
    codec: o,
    tokenManager: r,
    realmManager: u,
    stagedDraftManager: d,
    plugins: f,
    circuitBreaker: m,
    stateContext: g
  } = n;
  return {
    commitTurn(p) {
      if (p.token !== void 0) {
        const w = r.validate(p.token);
        if (!w.valid)
          return {
            status: "sync_failed",
            failureReason: "TOKEN_INVALIDATED",
            tokenInvalidationReason: w.reason,
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: [],
            skippedCircuitOpenPlugins: [],
            circuitStates: m.snapshot()
          };
      }
      const h = p.ancestorState ? be({
        meta: {
          ...p.ancestorState.meta,
          schemaVersions: { ...p.ancestorState.meta.schemaVersions }
        },
        namespaces: ze(p.ancestorState.namespaces)
      }) : null, y = (h == null ? void 0 : h.meta.turnUid) ?? "", b = (h == null ? void 0 : h.meta.swipeUid) ?? "", x = d.isCompatibleWith(y, b) ? d.getDraft() : null;
      let E = x ? { ...x.logicalClock } : h != null && h.meta.logicalClock ? { ...h.meta.logicalClock } : { ...s0 };
      const S = [], _ = [], z = p.rawDeltas ?? {}, I = [], N = {}, M = {}, T = [...f.values()];
      for (const w of T) {
        const V = w.manifest.criticality === "optional";
        if (m.isOpen(w.id)) {
          _.push(w.id), x && Object.hasOwn(x.draftNamespaces, w.id) ? (N[w.id] = ze(x.draftNamespaces[w.id]), M[w.id] = w.schemaVersion) : h && Object.hasOwn(h.namespaces, w.id) && (N[w.id] = ze(h.namespaces[w.id]), M[w.id] = h.meta.schemaVersions[w.id] ?? w.schemaVersion);
          continue;
        }
        if (!u.isModuleActive(w.id)) {
          x && Object.hasOwn(x.draftNamespaces, w.id) ? (N[w.id] = ze(x.draftNamespaces[w.id]), M[w.id] = w.schemaVersion) : h && Object.hasOwn(h.namespaces, w.id) && (N[w.id] = ze(h.namespaces[w.id]), M[w.id] = h.meta.schemaVersions[w.id] ?? w.schemaVersion);
          continue;
        }
        const O = w.resolveBaseState(h, x == null ? void 0 : x.draftNamespaces);
        if (!O.ok) {
          S.push({
            pluginId: w.id,
            phase: O.phase,
            message: O.message
          }), m.recordFailure(w.id, O.message, p.updatedAtMs), h && Object.hasOwn(h.namespaces, w.id) && (N[w.id] = ze(h.namespaces[w.id]), M[w.id] = h.meta.schemaVersions[w.id] ?? w.schemaVersion);
          continue;
        }
        const ie = xt(O.state);
        if (!ie.ok) {
          const me = `Non-serializable base state at ${ie.path}: ${ie.detail}`;
          S.push({
            pluginId: w.id,
            phase: "serialize",
            message: me
          }), m.recordFailure(w.id, me, p.updatedAtMs);
          continue;
        }
        const de = be(ze(O.state)), k = Object.hasOwn(z, w.id);
        if (w.manifest.extractionMode === "none" && !k) {
          N[w.id] = de, M[w.id] = w.schemaVersion, I.push({
            entry: w,
            frozenBaseState: de,
            validatedDelta: void 0,
            skipReduce: !0
          });
          continue;
        }
        const K = k ? z[w.id] : {};
        let se;
        try {
          const me = w.validateDelta(K);
          if (!me.ok) {
            if (S.push({
              pluginId: w.id,
              phase: "validate",
              message: me.message
            }), V) {
              m.recordFailure(w.id, me.message, p.updatedAtMs), N[w.id] = de, M[w.id] = w.schemaVersion;
              continue;
            }
            return {
              status: "sync_failed",
              failureReason: "DELTA_VALIDATION_FAILED",
              envelope: null,
              encodeResult: null,
              budgetWarning: !1,
              stageCues: [],
              pluginErrors: S,
              skippedCircuitOpenPlugins: _,
              circuitStates: m.snapshot()
            };
          }
          se = me.value;
        } catch (me) {
          const oe = hl(me);
          S.push({
            pluginId: w.id,
            phase: "validate",
            message: oe
          }), m.recordFailure(w.id, oe, p.updatedAtMs), N[w.id] = de, M[w.id] = w.schemaVersion;
          continue;
        }
        const ue = xt(se);
        if (!ue.ok) {
          const me = `Non-serializable validated delta at ${ue.path}: ${ue.detail}`;
          if (S.push({
            pluginId: w.id,
            phase: "validate",
            message: me
          }), V) {
            m.recordFailure(w.id, me, p.updatedAtMs), N[w.id] = de, M[w.id] = w.schemaVersion;
            continue;
          }
          return {
            status: "sync_failed",
            failureReason: "DELTA_VALIDATION_FAILED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: S,
            skippedCircuitOpenPlugins: _,
            circuitStates: m.snapshot()
          };
        }
        I.push({
          entry: w,
          frozenBaseState: de,
          validatedDelta: be(ze(se)),
          skipReduce: !1
        });
      }
      const $ = /* @__PURE__ */ new Set(), D = [], L = [], P = {};
      for (const w of I)
        P[w.entry.id] = w.frozenBaseState;
      for (const w of I) {
        if (w.skipReduce) {
          $.add(w.entry.id);
          continue;
        }
        const V = w.entry.manifest.criticality === "optional";
        try {
          let O;
          if (w.entry.reduceV2) {
            const de = g.makeExecutionContext(
              P,
              E,
              p.turnUid,
              p.swipeUid,
              0
            ), k = w.entry.reduceV2(w.frozenBaseState, w.validatedDelta, de);
            if (M1(k)) {
              if (k.rejected === !0) {
                if (S.push({
                  pluginId: w.entry.id,
                  phase: "reduce",
                  message: k.reason
                }), V) {
                  m.recordFailure(w.entry.id, k.reason, p.updatedAtMs), N[w.entry.id] = w.frozenBaseState, M[w.entry.id] = w.entry.schemaVersion;
                  continue;
                }
                return {
                  status: "sync_failed",
                  failureReason: "TRANSACTION_REJECTED",
                  envelope: null,
                  encodeResult: null,
                  budgetWarning: !1,
                  stageCues: [],
                  pluginErrors: S,
                  skippedCircuitOpenPlugins: _,
                  circuitStates: m.snapshot()
                };
              }
              if (O = k.nextState, k.cues && k.cues.length > 0) {
                const K = Ds(k.cues);
                K.ok && L.push(...K.cues);
              }
              if (k.events && k.events.length > 0)
                for (const K of k.events)
                  D.push({
                    sourcePluginId: w.entry.id,
                    hop: 1,
                    input: K
                  });
            } else
              O = k;
          } else
            O = w.entry.reduce(
              w.frozenBaseState,
              w.validatedDelta,
              i
            );
          const ie = xt(O);
          if (!ie.ok) {
            const de = `Non-serializable reduced state at ${ie.path}: ${ie.detail}`;
            S.push({
              pluginId: w.entry.id,
              phase: "serialize",
              message: de
            }), m.recordFailure(w.entry.id, de, p.updatedAtMs), N[w.entry.id] = w.frozenBaseState, M[w.entry.id] = w.entry.schemaVersion;
            continue;
          }
          N[w.entry.id] = be(ze(O)), M[w.entry.id] = w.entry.schemaVersion, $.add(w.entry.id);
        } catch (O) {
          const ie = hl(O);
          S.push({
            pluginId: w.entry.id,
            phase: "reduce",
            message: ie
          }), m.recordFailure(w.entry.id, ie, p.updatedAtMs), N[w.entry.id] = w.frozenBaseState, M[w.entry.id] = w.entry.schemaVersion;
        }
      }
      if (p.clockTick && D.push({
        sourcePluginId: "kernel",
        hop: 1,
        input: {
          type: ko,
          payload: l0(p.clockTick)
        }
      }), D.length > 0) {
        const w = o0(
          { plugins: f, circuitBreaker: m, realmManager: u, stateContext: g },
          {
            initialQueue: D,
            workingNamespaces: N,
            initialClock: E,
            turnUid: p.turnUid,
            swipeUid: p.swipeUid,
            actionSeq: 0,
            nowMs: p.updatedAtMs,
            factCounterStart: 0
          }
        );
        if (!w.ok)
          return S.push({
            pluginId: "kernel",
            phase: "handleEvent",
            message: w.reason ?? "DomainEvent cascade failed"
          }), {
            status: "sync_failed",
            failureReason: w.failureCode === "MAX_EVENT_HOPS_EXCEEDED" ? "MAX_EVENT_HOPS_EXCEEDED" : "TRANSACTION_REJECTED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: S,
            skippedCircuitOpenPlugins: _,
            circuitStates: m.snapshot()
          };
        E = w.logicalClock, L.push(...w.stageCues);
      }
      const q = Object.keys(N).sort(), W = {}, ne = {};
      for (const w of q) {
        W[w] = N[w];
        const V = M[w];
        V !== void 0 && (ne[w] = V);
      }
      const te = u.getActiveRealm(), J = [...f.keys()].some(
        (w) => !u.isModuleActive(w)
      ), j = u.getOrderedActiveModuleIds(
        m.getOpenSet()
      ), U = a0(E) || (h == null ? void 0 : h.meta.logicalClock) !== void 0, F = be({
        meta: {
          turnUid: p.turnUid,
          swipeUid: p.swipeUid,
          contentFingerprint: rn(p.content),
          status: "committed",
          updatedAtMs: p.updatedAtMs,
          schemaVersions: ne,
          ...te !== null ? { activeRealmId: te.realmId } : {},
          ...J || te !== null ? { enabledModuleIds: j } : {},
          ...U ? { logicalClock: E } : {}
        },
        namespaces: W
      }), H = o.encode(F);
      if (!H.ok)
        return {
          status: "sync_failed",
          failureReason: "CODEC_REJECTED",
          envelope: null,
          encodeResult: H,
          budgetWarning: H.warning,
          stageCues: [],
          pluginErrors: S,
          skippedCircuitOpenPlugins: _,
          circuitStates: m.snapshot()
        };
      x !== null && d.consumeIfCompatible(y, b);
      for (const w of I) {
        const V = w.entry.id;
        if ($.has(V)) {
          if (!w.entry.postCommit) {
            m.recordSuccess(V);
            continue;
          }
          try {
            const O = w.entry.postCommit(F.namespaces, i), ie = Ds(O);
            if (!ie.ok) {
              S.push({
                pluginId: V,
                phase: "postCommit",
                message: ie.message
              }), m.recordFailure(V, ie.message, p.updatedAtMs);
              continue;
            }
            L.push(...ie.cues), m.recordSuccess(V);
          } catch (O) {
            const ie = hl(O);
            S.push({
              pluginId: V,
              phase: "postCommit",
              message: ie
            }), m.recordFailure(V, ie, p.updatedAtMs);
          }
        }
      }
      return p.token !== void 0 && r.completeToken(p.token), {
        status: "committed",
        envelope: F,
        encodeResult: H,
        budgetWarning: H.warning,
        stageCues: be(L),
        pluginErrors: S,
        skippedCircuitOpenPlugins: _,
        circuitStates: m.snapshot()
      };
    }
  };
}
function W1(n) {
  const i = (n == null ? void 0 : n.scope) ?? "global", o = (n == null ? void 0 : n.criticality) ?? "critical", r = (n == null ? void 0 : n.extractionMode) ?? "subapi", u = (n == null ? void 0 : n.toggleable) ?? !0, d = (n == null ? void 0 : n.defaultEnabled) ?? !0, f = n == null ? void 0 : n.order, m = typeof f == "number" && Number.isFinite(f) ? Math.floor(f) : Fd, g = n != null && n.customViewSlots ? [...n.customViewSlots] : [], p = n != null && n.emits ? [...n.emits] : [], h = n != null && n.listens ? [...n.listens] : [];
  return be({
    scope: i,
    criticality: o,
    extractionMode: r,
    toggleable: u,
    defaultEnabled: d,
    order: m,
    ...(n == null ? void 0 : n.displayName) !== void 0 ? { displayName: n.displayName } : {},
    ...(n == null ? void 0 : n.description) !== void 0 ? { description: n.description } : {},
    customViewSlots: g,
    emits: p,
    listens: h,
    ...(n == null ? void 0 : n.dicePoolSpec) !== void 0 ? { dicePoolSpec: n.dicePoolSpec } : {},
    ...(n == null ? void 0 : n.denoiseRules) !== void 0 ? { denoiseRules: n.denoiseRules } : {}
  });
}
function J1(n) {
  if (!n.realmId || n.realmId.trim().length === 0)
    throw new Error("RealmStateSlot.realmId must be a non-empty string");
  const i = xt(n);
  if (!i.ok)
    throw new TypeError(
      `RealmStateSlot is not JSON-serializable at ${i.path}: ${i.detail}`
    );
  const o = ze(n);
  return be(o);
}
function eS() {
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  let r = null;
  const u = (f) => {
    var h, y;
    const m = n.get(f);
    if (!m || !(i.get(f) ?? m.defaultEnabled))
      return !1;
    const p = r !== null ? o.get(r) ?? null : null;
    return p !== null ? (h = p.disabledModuleIds) != null && h.includes(f) ? !1 : (y = p.enabledModuleIds) != null && y.includes(f) ? !0 : m.scope === "global" || m.scope === "realm" : m.scope === "global" || m.scope === "hub";
  }, d = (f) => {
    const m = [];
    for (const [g, p] of n.entries())
      f != null && f.has(g) || u(g) && m.push({ id: g, order: p.order });
    return m.sort((g, p) => g.order !== p.order ? g.order - p.order : g.id < p.id ? -1 : g.id > p.id ? 1 : 0), m.map((g) => g.id);
  };
  return {
    registerModule(f, m) {
      const g = W1(m);
      return n.set(f, g), i.has(f) || i.set(f, g.defaultEnabled), g;
    },
    unregisterModule(f) {
      return i.delete(f), n.delete(f);
    },
    getManifest(f) {
      return n.get(f) ?? null;
    },
    setModuleEnabled(f, m) {
      const g = n.get(f);
      return g ? !m && !g.toggleable ? {
        ok: !1,
        reason: `Module '${f}' is non-toggleable and cannot be disabled`
      } : (i.set(f, m), { ok: !0 }) : { ok: !1, reason: `Module '${f}' is not registered` };
    },
    isModuleEnabledFlag(f) {
      const m = n.get(f);
      return m ? i.get(f) ?? m.defaultEnabled : !1;
    },
    isModuleActive: u,
    enterRealm(f) {
      const m = J1(f);
      return o.set(m.realmId, m), r = m.kind === "hub" ? null : m.realmId, m;
    },
    exitRealm() {
      r = null;
    },
    getActiveRealm() {
      return r === null ? null : o.get(r) ?? null;
    },
    listRealms() {
      return [...o.values()];
    },
    getOrderedActiveModuleIds: d,
    getSubApiExtractableModuleIds(f) {
      return d(f).filter((m) => {
        const g = n.get(m);
        return g !== void 0 && g.extractionMode !== "none";
      });
    },
    getToggleSnapshot() {
      var g;
      const f = {}, m = [...n.keys()].sort();
      for (const p of m)
        f[p] = i.get(p) ?? ((g = n.get(p)) == null ? void 0 : g.defaultEnabled) ?? !0;
      return be(f);
    },
    restoreToggles(f) {
      for (const [m, g] of Object.entries(f)) {
        const p = n.get(m);
        if (p) {
          if (!g && !p.toggleable) {
            i.set(m, !0);
            continue;
          }
          i.set(m, !!g);
        }
      }
    }
  };
}
function tS(n) {
  const i = k1(n.world), o = n.codec ?? Is(), r = n.circuitBreakerThreshold ?? g1, u = O1(r), d = n.tokenManager ?? n0(), f = n.realmManager ?? eS(), m = n.stagedDraftManager ?? K1(), g = /* @__PURE__ */ new Map(), p = Q1({
    frozenWorld: i,
    plugins: g,
    circuitBreaker: u,
    realmManager: f,
    stagedDraftManager: m
  }), h = D1({
    plugins: g,
    circuitBreaker: u,
    realmManager: f,
    stagedDraftManager: m,
    stateContext: p
  }), y = Z1({
    frozenWorld: i,
    codec: o,
    tokenManager: d,
    realmManager: f,
    stagedDraftManager: m,
    plugins: g,
    circuitBreaker: u,
    stateContext: p
  });
  return {
    getWorldDomain() {
      return i;
    },
    getTokenManager() {
      return d;
    },
    getCodec() {
      return o;
    },
    getRealmManager() {
      return f;
    },
    getStagedDraftManager() {
      return m;
    },
    registerPlugin(b) {
      if (!b.id || b.id.trim().length === 0)
        throw new Error("Plugin id must be a non-empty string");
      if (!Number.isInteger(b.schemaVersion) || b.schemaVersion < 1)
        throw new Error(`Plugin '${b.id}' schemaVersion must be a positive integer`);
      if (g.has(b.id))
        throw new Error(`Plugin '${b.id}' is already registered`);
      const x = f.registerModule(b.id, b.manifest);
      g.set(b.id, R1(b, x)), u.register(b.id);
    },
    unregisterPlugin(b) {
      return u.unregister(b), f.unregisterModule(b), g.delete(b);
    },
    listPluginIds() {
      return [...g.keys()];
    },
    getPluginManifest(b) {
      return f.getManifest(b);
    },
    setModuleEnabled(b, x) {
      return f.setModuleEnabled(b, x);
    },
    enterRealm(b) {
      return f.enterRealm(b);
    },
    exitRealm() {
      f.exitRealm();
    },
    getActiveRealm() {
      return f.getActiveRealm();
    },
    getActivePluginIds() {
      return f.getOrderedActiveModuleIds(u.getOpenSet());
    },
    getSubApiExtractablePluginIds() {
      return f.getSubApiExtractableModuleIds(u.getOpenSet());
    },
    getCircuitStates() {
      return u.snapshot();
    },
    resetPluginCircuit(b) {
      return u.reset(b);
    },
    formatSummaries: p.formatSummaries,
    dispatchAction: h.dispatchAction,
    tickClock: h.tickClock,
    assembleContext: p.assembleEngineContext,
    buildDeclarativePanels: p.buildDeclarativePanels,
    commitTurn: y.commitTurn,
    dispose() {
      m.discard(), d.dispose();
    }
  };
}
function nS(n, i, o, r, u) {
  return {
    chatId: n,
    sendDate: i,
    normalizedContentFingerprint: rn(o),
    envelope: r,
    savedAtMs: u
  };
}
function Xd(n, i, o = df) {
  const r = Math.max(1, Math.floor(o)), u = n.filter((m) => m.chatId !== i.chatId), f = n.filter((m) => m.chatId === i.chatId).concat(i).sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-r);
  return [...u, ...f];
}
function aS(n, i, o = Gd, r = df) {
  const u = Xd(n, i, r), d = Math.max(1, Math.floor(o));
  return [...u].sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-d);
}
function lS(n, i) {
  return n === null ? !0 : n.meta.updatedAtMs < i.meta.updatedAtMs;
}
function iS(n, i, o, r) {
  if (n.chatId !== i)
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry: n
    };
  const d = (r ?? Is()).decode(n.envelope);
  if (d === null || d.meta.status !== "committed")
    return {
      action: "discard",
      reason: "INVALID_ENVELOPE",
      entry: n
    };
  let f = -1, m = -1, g = "active", p = null;
  for (const h of o) {
    if (h.role !== "assistant")
      continue;
    const y = h.swipes && h.activeSwipeIndex >= 0 && h.activeSwipeIndex < h.swipes.length ? h.swipes[h.activeSwipeIndex] : void 0, b = (y == null ? void 0 : y.sendDate) ?? h.sendDate, x = (y == null ? void 0 : y.content) ?? h.content, E = rn(x);
    if (b === n.sendDate && E === n.normalizedContentFingerprint) {
      f = h.messageIndex, m = h.activeSwipeIndex, g = "active", p = y ? y.existingEnvelope : h.existingEnvelope;
      break;
    }
    if (h.swipes && h.swipes.length > 0) {
      for (let S = 0; S < h.swipes.length; S++) {
        if (S === h.activeSwipeIndex)
          continue;
        const _ = h.swipes[S];
        if (!_)
          continue;
        const z = _.sendDate ?? h.sendDate, I = rn(_.content);
        if (z === n.sendDate && I === n.normalizedContentFingerprint) {
          f = h.messageIndex, m = S, g = "swipe_scan", p = _.existingEnvelope;
          break;
        }
      }
      if (f >= 0)
        break;
    }
  }
  return f < 0 ? {
    action: "discard",
    reason: "NO_MATCHING_ASSISTANT_FLOOR",
    entry: n
  } : lS(p, d) ? {
    action: "recover",
    messageIndex: f,
    matchedSwipeIndex: m,
    matchedVia: g,
    entry: n
  } : {
    action: "discard",
    reason: "EXISTING_STATE_NEWER_OR_EQUAL",
    entry: n
  };
}
function oS(n, i, o, r) {
  const u = Is(), d = [], f = /* @__PURE__ */ new Map();
  for (const m of n) {
    const g = iS(m, i, o, u);
    if (g.action === "discard") {
      d.push(g);
      continue;
    }
    const p = `${g.messageIndex}:${g.matchedSwipeIndex}`, h = f.get(p);
    h ? g.entry.envelope.meta.updatedAtMs > h.entry.envelope.meta.updatedAtMs ? (d.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: h.entry
    }), f.set(p, g)) : d.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: g.entry
    }) : f.set(p, g);
  }
  return {
    recoveries: [...f.values()],
    discards: d
  };
}
const rS = be({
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
    lockedSwipeDebounceMs: Bs
  }
}), sS = be({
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
}), uS = be({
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
}), cS = be({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), dS = be({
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
  promptStoreKey: Hs,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), fS = be({
  probeId: "f",
  releaseBranch: "st-release",
  v001Files: ["index.js", "legacy-v1.txt", "manifest.json"],
  duplicatePublishSkipped: !0,
  v002Files: ["index.js", "manifest.json"],
  removedLegacyFiles: ["legacy-v1.txt"],
  ffOnlyPullExitCode: 0,
  forcePushUsed: !1
});
be({
  environment: {
    stVersion: "1.19.1",
    stCommit: "82b64a4",
    viewport: "390x844",
    consoleErrors: 0,
    pageErrors: 0
  },
  probeA: rS,
  probeB: sS,
  probeC: uS,
  probeD: cS,
  probeE: dS,
  probeF: fS
});
const mS = 200;
function gS(n) {
  var g, p, h, y, b, x, E, S;
  const i = [], o = /* @__PURE__ */ new Set(), r = (_) => {
    if (_)
      for (const z of _)
        z.enabled && (o.has(z.uid) || (o.add(z.uid), i.push(z)));
  };
  r((g = n.worldbook) == null ? void 0 : g.entries), r((p = n.card) == null ? void 0 : p.embeddedLoreEntries), i.sort((_, z) => _.order - z.order);
  const u = i.slice(0, mS).map((_) => `${_.keys.length > 0 ? `[${_.keys.join(", ")}] ` : ""}${_.comment}: ${_.content}`), d = n.worldIdOverride ?? ((h = n.worldbook) == null ? void 0 : h.worldId) ?? (n.card ? `world_from_${n.card.characterId}` : "world_default"), f = n.characterIdOverride ?? ((y = n.card) == null ? void 0 : y.characterId) ?? "char_default", m = {
    sourceSpec: ((b = n.card) == null ? void 0 : b.spec) ?? "worldbook_only",
    characterName: ((x = n.card) == null ? void 0 : x.name) ?? "",
    worldbookName: ((E = n.worldbook) == null ? void 0 : E.name) ?? "",
    scenario: ((S = n.card) == null ? void 0 : S.scenario) ?? "",
    tags: n.card ? [...n.card.tags] : [],
    activeLoreCount: u.length
  };
  return be({
    worldId: d,
    characterId: f,
    loreEntries: u,
    metadata: m
  });
}
const pi = "atlas", pS = "1.0.0", hS = 1, vS = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 40,
  displayName: "HD-2D 地图与角色志 (Atlas)",
  description: "拓扑节点自动布点、群系与危险度推断、角色微雕卡与编年史（含 pendingLore 队列）及 [LOC_*]/[CHAR_*] 动态 Codex 召回。",
  customViewSlots: ["drawer_tab"]
}, gf = 64, pf = 128, hf = 48, bl = 6, vf = 32, u0 = 8, ov = 1200, vl = 240, yS = [
  "metro",
  "castle",
  "forest",
  "port",
  "ruin",
  "mountain",
  "town",
  "landmark"
], rv = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function yf(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Tn(n, i) {
  return typeof n == "string" && n.length <= i;
}
function bS(n) {
  return typeof n == "string" && yS.includes(n);
}
function bf(n) {
  return n === "normal" || n === "danger";
}
function xS(n) {
  if (!yf(n) || n.name !== void 0 && !Tn(n.name, vl) || n.dossier !== void 0 && !Tn(n.dossier, ov) || n.rawCard !== void 0 && !Tn(n.rawCard, ov) || n.locked !== void 0 && typeof n.locked != "boolean")
    return !1;
  if (n.keywords !== void 0)
    if (typeof n.keywords == "string") {
      if (n.keywords.length > vl)
        return !1;
    } else if (Array.isArray(n.keywords)) {
      if (n.keywords.length > u0 * 2)
        return !1;
      for (const i of n.keywords)
        if (!Tn(i, 64))
          return !1;
    } else
      return !1;
  return typeof n.name == "string" && n.name.trim().length > 0 || typeof n.rawCard == "string" && n.rawCard.trim().length > 0;
}
function SS(n) {
  return !(!yf(n) || !Tn(n.name, vl) || n.name.trim().length === 0 || !Tn(n.text, vl) || n.text.trim().length === 0 || n.time !== void 0 && !Tn(n.time, 64));
}
function CS(n) {
  if (!yf(n))
    return { ok: !1, reason: "atlas delta must be a plain object." };
  if (n.location !== void 0 && !Tn(n.location, vl))
    return { ok: !1, reason: "atlas.location must be a bounded string." };
  if (n.locationSummary !== void 0 && !Tn(n.locationSummary, vl))
    return { ok: !1, reason: "atlas.locationSummary exceeds max length." };
  if (n.time !== void 0 && !Tn(n.time, 64))
    return { ok: !1, reason: "atlas.time must be a bounded string." };
  if (n.inCombat !== void 0 && typeof n.inCombat != "boolean")
    return { ok: !1, reason: "atlas.inCombat must be boolean." };
  if (n.danger !== void 0 && !bf(n.danger))
    return { ok: !1, reason: "atlas.danger must be 'normal' or 'danger'." };
  if (n.connectedFrom !== void 0 && !Tn(n.connectedFrom, vl))
    return { ok: !1, reason: "atlas.connectedFrom must be a bounded string." };
  let i;
  if (n.characters !== void 0) {
    if (!Array.isArray(n.characters) || n.characters.length > 16)
      return { ok: !1, reason: "atlas.characters must be an array of <= 16 items." };
    i = [];
    for (const r of n.characters) {
      if (!xS(r))
        return { ok: !1, reason: "atlas.characters contains an invalid character entry." };
      i.push(r);
    }
  }
  let o;
  if (n.loreEvents !== void 0) {
    if (!Array.isArray(n.loreEvents) || n.loreEvents.length > 16)
      return { ok: !1, reason: "atlas.loreEvents must be an array of <= 16 items." };
    o = [];
    for (const r of n.loreEvents) {
      if (!SS(r))
        return { ok: !1, reason: "atlas.loreEvents contains an invalid lore entry." };
      o.push(r);
    }
  }
  return {
    ok: !0,
    value: {
      ...n.location !== void 0 ? { location: n.location } : {},
      ...n.locationSummary !== void 0 ? { locationSummary: n.locationSummary } : {},
      ...n.time !== void 0 ? { time: n.time } : {},
      ...n.inCombat !== void 0 ? { inCombat: n.inCombat } : {},
      ...n.danger !== void 0 ? { danger: n.danger } : {},
      ...n.connectedFrom !== void 0 ? { connectedFrom: n.connectedFrom } : {},
      ...i !== void 0 ? { characters: i } : {},
      ...o !== void 0 ? { loreEvents: o } : {}
    }
  };
}
const AS = /* @__PURE__ */ new Set([
  "守卫",
  "护卫",
  "队长",
  "老板",
  "少年",
  "少女",
  "男子",
  "女子",
  "男人",
  "女人",
  "老人",
  "小孩",
  "黑衣",
  "黑衣人",
  "神秘",
  "神秘人",
  "路人",
  "士兵",
  "商人",
  "店主",
  "冒险者",
  "佣兵",
  "刺客",
  "法师",
  "战士",
  "骑士",
  "卫兵",
  "首领",
  "头目",
  "反派",
  "友方",
  "敌方",
  "中立",
  "平民",
  "未知",
  "同伴",
  "队友",
  "敌人",
  "怪物",
  "目标"
]), sv = /* @__PURE__ */ new Set([
  "森林",
  "树林",
  "大厅",
  "大堂",
  "走廊",
  "通道",
  "广场",
  "房间",
  "卧室",
  "客厅",
  "街道",
  "小巷",
  "地下",
  "地上",
  "入口",
  "出口",
  "大门",
  "据点",
  "营地",
  "废墟",
  "酒馆",
  "旅馆",
  "客栈",
  "港口",
  "码头",
  "山洞",
  "洞穴",
  "基地",
  "站台",
  "车站",
  "二楼",
  "一楼",
  "三楼",
  "屋顶",
  "天台",
  "花园",
  "庭院",
  "荒野",
  "山区",
  "海边",
  "河边",
  "村庄",
  "城镇",
  "城市",
  "遗迹",
  "神殿",
  "教堂",
  "商店",
  "集市",
  "市场",
  "未知",
  "区域",
  "地点",
  "附近",
  "深处",
  "内部",
  "外部",
  "中心",
  "边缘",
  "北侧",
  "南侧",
  "东侧",
  "西侧"
]);
function c0(n) {
  let i = 2166136261;
  for (let o = 0; o < n.length; o++)
    i ^= n.charCodeAt(o), i = Math.imul(i, 16777619);
  return (i >>> 0).toString(36).padStart(6, "0").slice(0, 6);
}
function Ba(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", u = o ? i.slice(o[0].length) : i, d = u.replace(/(?:\s*(?:[（(][^）)]*[）)]|[[【][^\]】]*[\]】]))+\s*$/g, "").trim();
  return { raw: i, quality: r, core: d || u.trim() };
}
function ES(n) {
  return n.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function d0(n) {
  const i = n.trim();
  return /地铁|地下|隧道|轨道|下水道|矿洞|地牢|密道|地窟/.test(i) ? "metro" : /城堡|要塞|堡垒|王宫|皇宫|高塔|哨塔|城墙|关隘|军营/.test(i) ? "castle" : /森林|树林|密林|荒野|草原|山谷|沼泽|丛林|原野|林地/.test(i) ? "forest" : /港口|码头|海湾|海岸|船|渡口|河畔|湖畔|群岛|大桥/.test(i) ? "port" : /遗迹|神殿|废墟|古庙|祭坛|墓地|圣所|教堂|古代/.test(i) ? "ruin" : /雪山|山脉|山峰|悬崖|高原|火山|冰原|峡谷/.test(i) ? "mountain" : /据点|营地|集市|酒馆|旅馆|城镇|村|街|商业|广场|驿站|基地|学院/.test(i) ? "town" : "landmark";
}
const ps = [
  [1, 0],
  [0, -1],
  [-1, 0],
  [0, 1],
  [1, -1],
  [-1, -1],
  [1, 1],
  [-1, 1]
];
function _S(n, i, o) {
  const r = n ? Math.round(n.x) : 0, u = n ? Math.round(n.y) : 0, d = new Set(Object.values(o).map((g) => `${Math.round(g.x)},${Math.round(g.y)}`));
  if (!n && !d.has("0,0"))
    return { x: 0, y: 0 };
  const f = i ? parseInt(c0(i), 36) % ps.length : 0, m = f > 0 ? [...ps.slice(f), ...ps.slice(0, f)] : ps;
  for (const [g, p] of m) {
    const h = r + g, y = u + p;
    if (!d.has(`${h},${y}`))
      return { x: h, y };
  }
  for (let g = 2; g <= 64; g++) {
    for (const [p, h] of m) {
      const y = r + p * g, b = u + h * g;
      if (!d.has(`${y},${b}`))
        return { x: y, y: b };
    }
    for (let p = -g + 1; p <= g - 1; p++) {
      if (p === 0) continue;
      const h = [
        [r + g, u + p],
        [r - g, u + p],
        [r + p, u - g],
        [r + p, u + g]
      ];
      for (const [y, b] of h)
        if (!d.has(`${y},${b}`))
          return { x: y, y: b };
    }
  }
  return { x: r + 65, y: u };
}
function NS(n) {
  const i = n.trim();
  if (!i) return [];
  const o = /* @__PURE__ */ new Set(), r = i.split(/[·•]+/).map((d) => d.trim()).filter(Boolean), u = r.length >= 2 ? r.slice(1).join("·") : i;
  (r.length >= 2 || i.length >= 2 && !sv.has(i)) && o.add(i);
  for (const d of u.split(/[·•\-/\\|\s、，,：:]+/).map((f) => f.trim()).filter(Boolean))
    d.length >= 2 && !sv.has(d) && o.add(d);
  return o.size === 0 && (i.length >= 3 || r.length >= 2) && o.add(i), [...o];
}
function Ps(n, i) {
  const o = [], r = /* @__PURE__ */ new Set(), u = Ba(i).core, d = (m, g = !1) => {
    const p = m.replace(/\*\*|__/g, "").replace(/[「」『』"'`]/g, "").trim();
    p && (!g && (p.length < 2 || AS.has(p)) || r.has(p) || (r.add(p), o.push(p)));
  };
  u.length >= 2 && d(u, !0);
  const f = Array.isArray(n) ? n : typeof n == "string" ? n.split(/[,，、/|;；\n]+/) : [];
  for (const m of f)
    d(m, !1);
  return o.length === 0 && u.length > 0 && d(u, !0), o.slice(0, u0);
}
function TS(n, i = "") {
  const o = n.split(/\r?\n/).map((f) => ES(f.trim())).filter(Boolean);
  let r = "", u = "";
  for (const f of o) {
    if (!r) {
      const g = f.match(/^目标[:：]\s*(.+)$/);
      if (g != null && g[1]) {
        const p = g[1].replace(/\*\*|__|`/g, "").trim(), h = p.replace(/\s*[[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
        h ? r = h : r = [...p.matchAll(/[[【（(]([^\]】）)]+)[\]】）)]/g)].map((b) => (b[1] ?? "").trim()).filter((b) => b.length > 0 && !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(b))[0] ?? p.replace(/[[【（(\]】）)]/g, "").trim();
        continue;
      }
    }
    const m = f.match(/^触发词[:：]\s*(.+)$/);
    m != null && m[1] && (u = m[1].replace(/\*\*|__|`/g, "").trim());
  }
  const d = Ba(r || i).core || r || i || `角色_${c0(n)}`;
  return {
    name: d,
    keywords: Ps(u, d),
    dossier: o.join(`
`)
  };
}
function xi(n, i, o = bl) {
  const r = n ? [...n] : [];
  for (const u of i ?? []) {
    const d = u.text.trim();
    if (!d) continue;
    const f = u.time.trim() || "近期";
    r.some((m) => m.time === f && m.text === d) || r.push({ time: f, text: d });
  }
  return r.length > o ? r.slice(-o) : r;
}
function Os(n, i, o = !0) {
  const r = i.trim(), u = Ba(r).core;
  if (!u) return null;
  if (Object.hasOwn(n, r)) return r;
  const d = Object.keys(n), f = d.find((m) => Ba(m).core === u);
  if (f) return f;
  if (o && u.length >= 2) {
    const m = d.filter((g) => {
      const p = Ba(g).core;
      return p.length >= 2 && (p.includes(u) || u.includes(p));
    });
    if (m.length === 1 && m[0] !== void 0)
      return m[0];
  }
  return null;
}
function MS(n, i) {
  const o = [];
  for (const r of Object.values(n.nodes)) {
    const u = NS(r.name);
    if (u.length === 0)
      continue;
    const d = r.summary ? ` ${r.summary}` : " 已探索地标", f = r.danger === "danger" ? " [曾发生交锋]" : "";
    o.push({
      id: `${pi}:loc:${r.name}`,
      pluginId: pi,
      scope: "global",
      keys: u,
      priority: 50,
      content: `[LOC_DOSSIER // ${r.name}]${d}${f}`,
      tags: ["atlas", "location", r.biome, r.danger]
    });
  }
  for (const r of Object.values(n.roster)) {
    const u = Ps(r.keywords, r.name);
    if (u.length === 0)
      continue;
    const d = r.chronicle.length > 0 ? `
【近期经历】
${r.chronicle.map((f) => `- [${f.time || "近期"}] ${f.text}`).join(`
`)}` : "";
    o.push({
      id: `${pi}:char:${r.name}`,
      pluginId: pi,
      scope: "global",
      keys: u,
      priority: 52,
      content: `[CHAR_DOSSIER // ${r.name}]
${r.dossier}${d}`,
      tags: ["atlas", "character"]
    });
  }
  return o;
}
function kS(n, i) {
  const o = Object.values(n.nodes), r = Object.values(n.roster), u = Object.keys(n.pendingLore).length, d = n.currentLocation ? n.nodes[n.currentLocation] : void 0, f = d ? rv[d.biome].label : "未记录", m = o.slice(0, 12).map((p) => ({
    id: p.name,
    label: `${p.name === n.currentLocation ? "★ " : ""}${p.name}`,
    detail: `${rv[p.biome].label}${p.danger === "danger" ? " · ⚠曾交锋" : ""}${p.summary ? ` · ${p.summary.slice(0, 32)}` : ""}`,
    action: {
      label: p.name === n.currentLocation ? "当前" : "前往",
      actionType: "travel_to",
      params: { location: p.name },
      disabled: p.name === n.currentLocation,
      tone: p.name === n.currentLocation ? "default" : "primary"
    }
  })), g = r.slice(0, 12).map((p) => ({
    id: p.name,
    label: `${p.locked ? "📌 " : ""}${p.name}`,
    detail: p.keywords.length > 0 ? `触发词: ${p.keywords.join(", ")} · 经历 ${p.chronicle.length} 条` : `经历 ${p.chronicle.length} 条`,
    action: {
      label: p.locked ? "取消保留" : "永久保留",
      actionType: "toggle_character_lock",
      params: { name: p.name },
      tone: p.locked ? "warning" : "default"
    }
  }));
  return {
    panelId: "atlas-summary",
    pluginId: pi,
    title: "🗺️ 地图与角色志",
    subtitle: n.currentLocation ? `当前位置：${n.currentLocation}（${f}）` : "尚未记录已探索地标",
    order: 40,
    badge: `${o.length} 地标 · ${r.length} 角色`,
    sections: [
      {
        id: "overview",
        title: "探索概况",
        widgets: [
          {
            kind: "key_value",
            label: "当前位置",
            value: n.currentLocation || "尚未记录"
          },
          {
            kind: "key_value",
            label: "已探索地标 / 连线",
            value: `${o.length} 节点 / ${n.edges.length} 路径`
          },
          {
            kind: "key_value",
            label: "角色志 / 待合并经历",
            value: `${r.length} 角色 / ${u} 暂存队列`
          }
        ]
      },
      ...m.length > 0 ? [
        {
          id: "locations",
          title: "已探索地标",
          widgets: [{ kind: "item_list", items: m }]
        }
      ] : [],
      ...g.length > 0 ? [
        {
          id: "roster",
          title: "角色微雕志",
          widgets: [{ kind: "item_list", items: g }]
        }
      ] : []
    ]
  };
}
const wS = [
  "【地图与角色志规范】",
  "- 地点命名采用「大区域·具体场所」（如「灰烬港·锈锚酒馆」），避免仅写泛词（如「大厅」「森林」）。",
  "- 重要人物首次正式登场或身份蜕变时，使用 <character> 块记录「目标」「触发词」与核心微雕设定。",
  "- 角色关键经历与阵营变化在剧情中自然呈现，由副通道沉淀入编年史。"
].join(`
`), DS = [
  "atlas 插件增量 JSON 字段：",
  "- location?: string（当前所在地点名，建议「大区域·具体场所」）",
  "- locationSummary?: string（当前地点的简短风貌/现状笔记，<= 240 字）",
  "- time?: string（当前时间戳文本，如 Day 2 14:30）",
  "- inCombat?: boolean（本轮是否发生战斗；为 true 时将当前地点标记为 danger）",
  "- danger?: 'normal' | 'danger'",
  "- connectedFrom?: string（可选，明确与哪个既有地标连通）",
  "- characters?: Array<{ name?: string; keywords?: string[]; dossier?: string; rawCard?: string; locked?: boolean }>",
  "- loreEvents?: Array<{ name: string; text: string; time?: string }>"
].join(`
`);
function aa(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function qs(n) {
  const i = n.trim();
  return i.length === 0 || i === "无" || i === "未知";
}
function f0(n, i, o) {
  return n.some((r) => r.from === i && r.to === o || r.from === o && r.to === i);
}
function m0(n) {
  var o;
  const i = Object.values(n);
  return i.length === 0 ? "" : (i.sort((r, u) => u.visitCount !== r.visitCount ? u.visitCount - r.visitCount : r.name < u.name ? -1 : r.name > u.name ? 1 : 0), ((o = i[0]) == null ? void 0 : o.name) ?? "");
}
function xf(n, i, o) {
  var b, x;
  const r = i.trim();
  if (qs(r))
    return { state: n, locationChanged: !1 };
  const u = ((b = o.time) == null ? void 0 : b.trim()) || "未知", d = ((x = o.summary) == null ? void 0 : x.trim()) ?? "", f = o.inCombat === !0 || o.danger === "danger", m = { ...n.nodes };
  let g = [...n.edges];
  const p = o.connectedFrom && m[o.connectedFrom.trim()] ? o.connectedFrom.trim() : n.currentLocation && m[n.currentLocation] ? n.currentLocation : null, h = m[r];
  if (h)
    m[r] = {
      ...h,
      danger: f ? "danger" : o.danger ?? h.danger,
      summary: d.length > 0 ? d : h.summary,
      lastTime: u !== "未知" ? u : h.lastTime,
      visitCount: h.visitCount + 1
    };
  else {
    if (Object.keys(m).length >= gf)
      return { state: n, locationChanged: !1 };
    const E = p ? m[p] ?? null : null, S = _S(E, r, m);
    m[r] = {
      name: r,
      x: S.x,
      y: S.y,
      biome: d0(r),
      danger: f ? "danger" : "normal",
      summary: d,
      firstTime: u,
      lastTime: u,
      visitCount: 1,
      locked: !1
    };
  }
  p && p !== r && m[p] && g.length < pf && !f0(g, p, r) && (g = [...g, { from: p, to: r }]);
  const y = n.currentLocation !== r;
  return {
    state: {
      ...n,
      currentLocation: r,
      nodes: m,
      edges: g
    },
    locationChanged: y
  };
}
function g0(n, i) {
  const o = typeof i.rawCard == "string" && i.rawCard.trim().length > 0 ? TS(i.rawCard, i.name ?? "") : null, r = (i.name ?? (o == null ? void 0 : o.name) ?? "").trim();
  if (!r)
    return { state: n, charName: null };
  const u = Ba(r).core || r, f = Os(n.roster, r, !1) ?? u, m = n.roster[f];
  if (!m && Object.keys(n.roster).length >= hf)
    return { state: n, charName: null };
  const g = Ps(
    i.keywords ?? (o == null ? void 0 : o.keywords) ?? (m == null ? void 0 : m.keywords) ?? [],
    f
  ), p = (i.dossier ?? (o == null ? void 0 : o.dossier) ?? (m == null ? void 0 : m.dossier) ?? "").trim(), h = typeof i.locked == "boolean" ? i.locked : (m == null ? void 0 : m.locked) ?? !1, y = {
    ...n.pendingLore
  };
  let b = [];
  const x = Object.keys(n.roster).filter((_) => _ !== f).map((_) => Ba(_).core);
  for (const _ of Object.keys(y)) {
    const z = _ === u || _ === f, I = !z && u.length >= 2 && _.length >= 2 && (u.includes(_) || _.includes(u)) && !x.some((N) => N.length > 0 && (N === _ || N.includes(_) || _.includes(N)));
    (z || I) && (b = xi(b, y[_], bl), delete y[_]);
  }
  const E = xi(
    m == null ? void 0 : m.chronicle,
    b,
    bl
  ), S = {
    ...n.roster,
    [f]: {
      name: f,
      keywords: g,
      dossier: p,
      chronicle: E,
      locked: h
    }
  };
  return {
    state: {
      ...n,
      roster: S,
      pendingLore: y
    },
    charName: f
  };
}
function Sf(n, i) {
  var m;
  const o = i.text.trim(), r = Ba(i.name).core;
  if (!r || !o)
    return n;
  const u = ((m = i.time) == null ? void 0 : m.trim()) || "近期", d = Os(n.roster, i.name, !0);
  if (d) {
    const g = n.roster[d];
    if (!g) return n;
    const p = xi(
      g.chronicle,
      [{ time: u, text: o }],
      bl
    );
    return {
      ...n,
      roster: {
        ...n.roster,
        [d]: {
          ...g,
          chronicle: p
        }
      }
    };
  }
  const f = {
    ...n.pendingLore
  };
  return !Object.hasOwn(f, r) && Object.keys(f).length >= vf ? n : (f[r] = xi(
    f[r],
    [{ time: u, text: o }],
    bl
  ), {
    ...n,
    pendingLore: f
  });
}
function p0() {
  return {
    currentLocation: "",
    nodes: {},
    edges: [],
    roster: {},
    pendingLore: {}
  };
}
function OS(n) {
  if (!aa(n))
    return p0();
  const i = {};
  if (aa(n.nodes))
    for (const [m, g] of Object.entries(n.nodes).slice(0, gf)) {
      if (!aa(g)) continue;
      const p = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!p) continue;
      const h = typeof g.x == "number" && Number.isFinite(g.x) ? Math.round(g.x) : 0, y = typeof g.y == "number" && Number.isFinite(g.y) ? Math.round(g.y) : 0;
      i[p] = {
        name: p,
        x: h,
        y,
        biome: bS(g.biome) ? g.biome : d0(p),
        danger: bf(g.danger) ? g.danger : "normal",
        summary: typeof g.summary == "string" ? g.summary : "",
        firstTime: typeof g.firstTime == "string" ? g.firstTime : "未知",
        lastTime: typeof g.lastTime == "string" ? g.lastTime : "未知",
        visitCount: typeof g.visitCount == "number" && Number.isFinite(g.visitCount) && g.visitCount >= 1 ? Math.floor(g.visitCount) : 1,
        locked: typeof g.locked == "boolean" ? g.locked : !1
      };
    }
  const o = [];
  if (Array.isArray(n.edges))
    for (const m of n.edges) {
      if (o.length >= pf) break;
      if (!aa(m)) continue;
      const g = typeof m.from == "string" ? m.from.trim() : "", p = typeof m.to == "string" ? m.to.trim() : "";
      !g || !p || g === p || !i[g] || !i[p] || f0(o, g, p) || o.push({ from: g, to: p });
    }
  const r = {};
  if (aa(n.roster))
    for (const [m, g] of Object.entries(n.roster).slice(0, hf)) {
      if (!aa(g)) continue;
      const p = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!p) continue;
      const h = Array.isArray(g.keywords) ? g.keywords.filter((b) => typeof b == "string") : [], y = Array.isArray(g.chronicle) ? g.chronicle.filter(aa).map((b) => ({
        time: typeof b.time == "string" ? b.time : "近期",
        text: typeof b.text == "string" ? b.text : ""
      })).filter((b) => b.text.trim().length > 0) : [];
      r[p] = {
        name: p,
        keywords: Ps(h, p),
        dossier: typeof g.dossier == "string" ? g.dossier : "",
        chronicle: xi([], y, bl),
        locked: typeof g.locked == "boolean" ? g.locked : !1
      };
    }
  const u = {};
  if (aa(n.pendingLore))
    for (const [m, g] of Object.entries(n.pendingLore).slice(0, vf)) {
      if (!Array.isArray(g)) continue;
      const p = g.filter(aa).map((h) => ({
        time: typeof h.time == "string" ? h.time : "近期",
        text: typeof h.text == "string" ? h.text : ""
      })).filter((h) => h.text.trim().length > 0);
      p.length > 0 && (u[m] = xi([], p, bl));
    }
  const d = typeof n.currentLocation == "string" ? n.currentLocation.trim() : "";
  return {
    currentLocation: d && i[d] ? d : m0(i),
    nodes: i,
    edges: o,
    roster: r,
    pendingLore: u
  };
}
function h0(n, i) {
  let o = n;
  if (typeof i.location == "string" && !qs(i.location))
    o = xf(o, i.location, {
      ...i.locationSummary !== void 0 ? { summary: i.locationSummary } : {},
      ...i.time !== void 0 ? { time: i.time } : {},
      ...i.inCombat !== void 0 ? { inCombat: i.inCombat } : {},
      ...i.danger !== void 0 ? { danger: i.danger } : {},
      ...i.connectedFrom !== void 0 ? { connectedFrom: i.connectedFrom } : {}
    }).state;
  else if ((i.inCombat === !0 || i.danger === "danger") && o.currentLocation && o.nodes[o.currentLocation]) {
    const r = o.nodes[o.currentLocation];
    r && r.danger !== "danger" && (o = {
      ...o,
      nodes: {
        ...o.nodes,
        [r.name]: { ...r, danger: "danger" }
      }
    });
  }
  if (i.characters)
    for (const r of i.characters)
      o = g0(o, r).state;
  if (i.loreEvents)
    for (const r of i.loreEvents)
      o = Sf(o, r);
  return o;
}
function RS(n, i, o) {
  const r = h0(n, i), u = [];
  return r.currentLocation && r.currentLocation !== n.currentLocation && u.push({
    type: "atlas.location.changed",
    payload: {
      from: n.currentLocation,
      to: r.currentLocation
    }
  }), {
    nextState: r,
    ...u.length > 0 ? { events: u } : {}
  };
}
function jS(n, i, o, r) {
  switch (i) {
    case "travel_to":
    case "select_location": {
      const u = typeof o.location == "string" ? o.location.trim() : "";
      if (qs(u))
        return { rejected: !0, reason: "地点名称不能为空或无效。" };
      const d = typeof o.summary == "string" ? o.summary : void 0, f = typeof o.time == "string" ? o.time : void 0, m = bf(o.danger) ? o.danger : void 0, g = typeof o.connectedFrom == "string" ? o.connectedFrom : void 0, { state: p, locationChanged: h } = xf(n, u, {
        ...d !== void 0 ? { summary: d } : {},
        ...f !== void 0 ? { time: f } : {},
        ...m !== void 0 ? { danger: m } : {},
        ...g !== void 0 ? { connectedFrom: g } : {}
      }), y = [
        {
          summary: `移动到地点「${u}」`,
          tags: ["atlas", "travel"],
          payload: { location: u }
        }
      ], b = h ? [
        {
          type: "atlas.location.changed",
          payload: { from: n.currentLocation, to: u }
        }
      ] : [];
      return {
        nextState: p,
        actionFacts: y,
        ...b.length > 0 ? { events: b } : {}
      };
    }
    case "remove_location": {
      const u = typeof o.location == "string" ? o.location.trim() : "", d = n.nodes[u];
      if (!d)
        return { rejected: !0, reason: `地标「${u}」不存在。` };
      if (d.locked)
        return { rejected: !0, reason: `地标「${u}」已锁定，请先解锁再移除。` };
      const f = { ...n.nodes };
      delete f[u];
      const m = n.edges.filter((p) => p.from !== u && p.to !== u), g = n.currentLocation === u ? m0(f) : n.currentLocation;
      return {
        nextState: {
          ...n,
          currentLocation: g,
          nodes: f,
          edges: m
        },
        actionFacts: [
          {
            summary: `移除地标「${u}」`,
            tags: ["atlas", "remove_location"],
            payload: { location: u }
          }
        ]
      };
    }
    case "toggle_location_lock": {
      const u = typeof o.location == "string" ? o.location.trim() : "", d = n.nodes[u];
      if (!d)
        return { rejected: !0, reason: `地标「${u}」不存在。` };
      const f = !d.locked;
      return {
        nextState: {
          ...n,
          nodes: {
            ...n.nodes,
            [u]: { ...d, locked: f }
          }
        },
        actionFacts: [
          {
            summary: `${f ? "锁定" : "解锁"}地标「${u}」`,
            tags: ["atlas", "lock"],
            payload: { location: u, locked: f }
          }
        ]
      };
    }
    case "upsert_character": {
      const u = typeof o.rawCard == "string" ? o.rawCard : void 0, d = typeof o.name == "string" ? o.name : void 0, f = typeof o.dossier == "string" ? o.dossier : void 0, m = typeof o.locked == "boolean" ? o.locked : void 0, g = Array.isArray(o.keywords) ? o.keywords.filter((y) => typeof y == "string") : typeof o.keywords == "string" ? o.keywords : void 0, { state: p, charName: h } = g0(n, {
        ...u !== void 0 ? { rawCard: u } : {},
        ...d !== void 0 ? { name: d } : {},
        ...f !== void 0 ? { dossier: f } : {},
        ...m !== void 0 ? { locked: m } : {},
        ...g !== void 0 ? { keywords: g } : {}
      });
      return h ? {
        nextState: p,
        actionFacts: [
          {
            summary: `收录角色「${h}」`,
            tags: ["atlas", "roster"],
            payload: { name: h }
          }
        ]
      } : { rejected: !0, reason: "角色建档缺少有效名称或超出角色志上限。" };
    }
    case "append_lore": {
      const u = typeof o.name == "string" ? o.name.trim() : "", d = typeof o.text == "string" ? o.text.trim() : "", f = typeof o.time == "string" ? o.time.trim() : void 0;
      return !u || !d ? { rejected: !0, reason: "追加角色经历需要有效的角色名与内容。" } : {
        nextState: Sf(n, {
          name: u,
          text: d,
          ...f !== void 0 ? { time: f } : {}
        }),
        actionFacts: [
          {
            summary: `记录「${u}」经历：${d.slice(0, 48)}`,
            tags: ["atlas", "lore"],
            payload: { name: u }
          }
        ]
      };
    }
    case "toggle_character_lock": {
      const u = typeof o.name == "string" ? o.name.trim() : "", d = Os(n.roster, u, !1);
      if (!d || !n.roster[d])
        return { rejected: !0, reason: `角色「${u}」不在角色志中。` };
      const f = n.roster[d], m = !f.locked;
      return {
        nextState: {
          ...n,
          roster: {
            ...n.roster,
            [d]: { ...f, locked: m }
          }
        },
        actionFacts: [
          {
            summary: `${m ? "永久保留" : "取消保留"}角色「${d}」`,
            tags: ["atlas", "roster_lock"],
            payload: { name: d, locked: m }
          }
        ]
      };
    }
    case "remove_character": {
      const u = typeof o.name == "string" ? o.name.trim() : "", d = Os(n.roster, u, !1);
      if (!d || !n.roster[d])
        return { rejected: !0, reason: `角色「${u}」不在角色志中。` };
      if (n.roster[d].locked)
        return { rejected: !0, reason: `角色「${d}」已设为永久保留，请先取消保留。` };
      const f = { ...n.roster };
      return delete f[d], {
        nextState: {
          ...n,
          roster: f
        },
        actionFacts: [
          {
            summary: `移除角色「${d}」`,
            tags: ["atlas", "remove_character"],
            payload: { name: d }
          }
        ]
      };
    }
    default:
      return { rejected: !0, reason: `未知的 atlas 动作类型: ${i}` };
  }
}
function US(n, i, o) {
  if (i.type === "mvu.location.changed" || i.type === "atlas.record_location") {
    const r = typeof i.payload.location == "string" ? i.payload.location : typeof i.payload.to == "string" ? i.payload.to : "";
    if (qs(r))
      return { nextState: n };
    const u = typeof i.payload.summary == "string" ? i.payload.summary : void 0, d = typeof i.payload.time == "string" ? i.payload.time : void 0, f = i.payload.inCombat === !0, { state: m } = xf(n, r, {
      ...u !== void 0 ? { summary: u } : {},
      ...d !== void 0 ? { time: d } : {},
      ...f ? { inCombat: !0 } : {}
    });
    return { nextState: m };
  }
  if (i.type === "combat.started" || i.type === "combat.closed" || i.type === "damage_taken") {
    const r = n.currentLocation ? n.nodes[n.currentLocation] : void 0;
    return !r || r.danger === "danger" ? { nextState: n } : {
      nextState: {
        ...n,
        nodes: {
          ...n.nodes,
          [r.name]: { ...r, danger: "danger" }
        }
      }
    };
  }
  if (i.type === "mvu.lore.emitted" || i.type === "atlas.append_lore") {
    const r = typeof i.payload.name == "string" ? i.payload.name : "", u = typeof i.payload.text == "string" ? i.payload.text : "", d = typeof i.payload.time == "string" ? i.payload.time : void 0;
    return !r.trim() || !u.trim() ? { nextState: n } : {
      nextState: Sf(n, {
        name: r,
        text: u,
        ...d !== void 0 ? { time: d } : {}
      })
    };
  }
  return { nextState: n };
}
function zS(n) {
  const i = Object.keys(n.nodes).length, o = Object.keys(n.roster).length, r = n.currentLocation || "未记录", u = n.currentLocation ? n.nodes[n.currentLocation] : void 0, d = (u == null ? void 0 : u.danger) === "danger" ? "(交锋区)" : "";
  return `位置:${r}${d} | 已探:${i}点/${n.edges.length}路 | 角色志:${o}人`;
}
function $S() {
  return {
    id: pi,
    version: pS,
    schemaVersion: hS,
    manifest: vS,
    gmPrompt: wS,
    initialState: p0,
    migrate: (n) => OS(n),
    extractionSpec: {
      promptHint: DS,
      collectionCaps: {
        nodes: gf,
        edges: pf,
        roster: hf,
        pendingLore: vf
      },
      validate: CS
    },
    reduce: h0,
    reduceV2: RS,
    handleAction: jS,
    handleEvent: US,
    buildCodexEntries: MS,
    buildDeclarativePanel: kS,
    formatSummary: zS
  };
}
const Ms = 40, Kd = 20, LS = 2;
function Pa(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function at(n, i, o) {
  return typeof n == "number" && Number.isFinite(n) && n >= i && n <= o;
}
function sa(n, i, o) {
  return typeof n == "string" && n.length >= i && n.length <= o;
}
function Qd(n) {
  return n <= -25 ? "hostile" : n >= 70 ? "bonded" : n >= 25 ? "friendly" : "neutral";
}
function uv(n, i, o, r, u) {
  const d = r > u, f = n <= Math.floor(i * 0.2), m = o <= 0, g = [];
  return d && g.push("ENCUMBERED"), f && g.push("CRITICAL_HP"), m && g.push("EXHAUSTED"), { encumbered: d, criticalHp: f, exhausted: m, derivedTags: g };
}
function HS(n) {
  if (!Array.isArray(n)) return [];
  const i = [];
  for (const o of n) {
    if (i.length >= Ms) break;
    if (!Pa(o) || !sa(o.id, 1, 64) || !sa(o.name, 1, 64) || !at(o.qty, 1, 9999))
      continue;
    const r = o.weight !== void 0 && at(o.weight, 0, 500) ? o.weight : void 0;
    i.push({
      id: o.id,
      name: o.name,
      qty: Math.floor(o.qty),
      ...r !== void 0 ? { weight: r } : {}
    });
  }
  return i;
}
function BS(n) {
  if (!Array.isArray(n)) return [];
  const i = [];
  for (const o of n) {
    if (i.length >= Kd) break;
    if (!Pa(o) || !sa(o.actorId, 1, 64) || !sa(o.name, 1, 64) || !at(o.affinity, -100, 100))
      continue;
    const r = Math.round(o.affinity);
    i.push({
      actorId: o.actorId,
      name: o.name,
      affinity: r,
      tier: Qd(r)
    });
  }
  return i;
}
function IS(n) {
  if (!Array.isArray(n))
    return { ok: !1, reason: "inventoryAdd must be an array" };
  if (n.length > 10)
    return { ok: !1, reason: "inventoryAdd exceeds max 10 items per turn" };
  const i = [];
  for (const o of n) {
    if (!Pa(o))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!sa(o.id, 1, 64) || !sa(o.name, 1, 64))
      return { ok: !1, reason: "inventoryAdd id/name must be 1..64 chars" };
    if (!at(o.qty, 1, 999))
      return { ok: !1, reason: "inventoryAdd qty out of bounds (1..999)" };
    if (o.weight !== void 0 && !at(o.weight, 0, 500))
      return { ok: !1, reason: "inventoryAdd weight out of bounds (0..500)" };
    i.push({
      id: o.id,
      name: o.name,
      qty: Math.floor(o.qty),
      ...o.weight !== void 0 ? { weight: o.weight } : {}
    });
  }
  return { ok: !0, value: i };
}
function PS(n) {
  if (!Array.isArray(n))
    return { ok: !1, reason: "inventoryRemove must be an array" };
  if (n.length > 10)
    return { ok: !1, reason: "inventoryRemove exceeds max 10 items per turn" };
  const i = [];
  for (const o of n) {
    if (!Pa(o))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!sa(o.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!at(o.qty, 1, 999))
      return { ok: !1, reason: "inventoryRemove qty out of bounds (1..999)" };
    i.push({ id: o.id, qty: Math.floor(o.qty) });
  }
  return { ok: !0, value: i };
}
function qS(n) {
  if (!Array.isArray(n))
    return { ok: !1, reason: "relationshipDeltas must be an array" };
  if (n.length > 10)
    return { ok: !1, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  const i = [];
  for (const o of n) {
    if (!Pa(o))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!sa(o.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (o.name !== void 0 && !sa(o.name, 1, 64))
      return { ok: !1, reason: "relationshipDeltas name must be 1..64 chars" };
    if (!at(o.affinityDelta, -50, 50))
      return { ok: !1, reason: "relationshipDeltas affinityDelta out of bounds (-50..50)" };
    i.push({
      actorId: o.actorId,
      ...o.name !== void 0 ? { name: o.name } : {},
      affinityDelta: o.affinityDelta
    });
  }
  return { ok: !0, value: i };
}
function VS(n) {
  return Pa(n) && typeof n.hp == "number" && typeof n.maxHp == "number" && typeof n.encumbered == "boolean" && typeof n.criticalHp == "boolean" && typeof n.exhausted == "boolean";
}
function GS() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: LS,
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
    migrate(n, i) {
      const o = this.initialState();
      if (!Pa(n) || !at(n.hp, 0, 9999) || !at(n.maxHp, 1, 9999) || !at(n.load, 0, 9999) || !at(n.maxLoad, 1, 9999))
        return o;
      const r = Math.min(n.hp, n.maxHp), u = n.maxHp, d = at(n.maxMp, 1, 9999) ? n.maxMp : o.maxMp, f = at(n.mp, 0, d) ? n.mp : Math.min(o.mp, d), m = at(n.maxStamina, 1, 9999) ? n.maxStamina : o.maxStamina, g = at(n.stamina, 0, m) ? n.stamina : Math.min(o.stamina, m), p = at(n.gold, 0, 9999999) ? Math.floor(n.gold) : o.gold, h = n.load, y = n.maxLoad, b = uv(r, u, g, h, y);
      return {
        hp: r,
        maxHp: u,
        mp: f,
        maxMp: d,
        stamina: g,
        maxStamina: m,
        gold: p,
        load: h,
        maxLoad: y,
        ...b,
        inventory: HS(n.inventory),
        relationships: BS(n.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: Ms,
        relationships: Kd
      },
      validate(n) {
        if (!Pa(n))
          return { ok: !1, reason: "Delta must be an object" };
        const i = n.hpDelta, o = n.mpDelta, r = n.staminaDelta, u = n.goldDelta, d = n.loadDelta;
        if (i !== void 0 && !at(i, -500, 500))
          return { ok: !1, reason: "hpDelta out of bounds" };
        if (o !== void 0 && !at(o, -500, 500))
          return { ok: !1, reason: "mpDelta out of bounds" };
        if (r !== void 0 && !at(r, -500, 500))
          return { ok: !1, reason: "staminaDelta out of bounds" };
        if (u !== void 0 && !at(u, -1e5, 1e5))
          return { ok: !1, reason: "goldDelta out of bounds" };
        if (d !== void 0 && !at(d, -200, 200))
          return { ok: !1, reason: "loadDelta out of bounds" };
        let f;
        if (n.inventoryAdd !== void 0) {
          const p = IS(n.inventoryAdd);
          if (!p.ok) return p;
          f = p.value;
        }
        let m;
        if (n.inventoryRemove !== void 0) {
          const p = PS(n.inventoryRemove);
          if (!p.ok) return p;
          m = p.value;
        }
        let g;
        if (n.relationshipDeltas !== void 0) {
          const p = qS(n.relationshipDeltas);
          if (!p.ok) return p;
          g = p.value;
        }
        return {
          ok: !0,
          value: {
            ...i !== void 0 ? { hpDelta: i } : {},
            ...o !== void 0 ? { mpDelta: o } : {},
            ...r !== void 0 ? { staminaDelta: r } : {},
            ...u !== void 0 ? { goldDelta: u } : {},
            ...d !== void 0 ? { loadDelta: d } : {},
            ...f !== void 0 ? { inventoryAdd: f } : {},
            ...m !== void 0 ? { inventoryRemove: m } : {},
            ...g !== void 0 ? { relationshipDeltas: g } : {}
          }
        };
      }
    },
    reduce(n, i, o) {
      const r = Math.max(0, Math.min(n.maxHp, n.hp + (i.hpDelta ?? 0))), u = Math.max(0, Math.min(n.maxMp, n.mp + (i.mpDelta ?? 0))), d = Math.max(
        0,
        Math.min(n.maxStamina, n.stamina + (i.staminaDelta ?? 0))
      ), f = Math.max(0, Math.floor(n.gold + (i.goldDelta ?? 0))), m = Math.max(0, n.load + (i.loadDelta ?? 0)), g = /* @__PURE__ */ new Map();
      for (const x of n.inventory)
        g.set(x.id, x);
      if (i.inventoryAdd)
        for (const x of i.inventoryAdd) {
          const E = g.get(x.id);
          E ? g.set(x.id, {
            ...E,
            name: x.name,
            qty: Math.min(9999, E.qty + x.qty),
            ...x.weight !== void 0 ? { weight: x.weight } : {}
          }) : g.size < Ms && g.set(x.id, {
            id: x.id,
            name: x.name,
            qty: x.qty,
            ...x.weight !== void 0 ? { weight: x.weight } : {}
          });
        }
      if (i.inventoryRemove)
        for (const x of i.inventoryRemove) {
          const E = g.get(x.id);
          if (!E) continue;
          const S = E.qty - x.qty;
          S <= 0 ? g.delete(x.id) : g.set(x.id, { ...E, qty: S });
        }
      const p = [...g.values()], h = /* @__PURE__ */ new Map();
      for (const x of n.relationships)
        h.set(x.actorId, x);
      if (i.relationshipDeltas)
        for (const x of i.relationshipDeltas) {
          const E = h.get(x.actorId);
          if (E) {
            const S = Math.max(
              -100,
              Math.min(100, Math.round(E.affinity + x.affinityDelta))
            );
            h.set(x.actorId, {
              actorId: E.actorId,
              name: x.name ?? E.name,
              affinity: S,
              tier: Qd(S)
            });
          } else if (h.size < Kd) {
            const S = Math.max(-100, Math.min(100, Math.round(x.affinityDelta)));
            h.set(x.actorId, {
              actorId: x.actorId,
              name: x.name ?? x.actorId,
              affinity: S,
              tier: Qd(S)
            });
          }
        }
      const y = [...h.values()], b = uv(r, n.maxHp, d, m, n.maxLoad);
      return {
        ...n,
        hp: r,
        mp: u,
        stamina: d,
        gold: f,
        load: m,
        ...b,
        inventory: p,
        relationships: y
      };
    },
    formatSummary(n) {
      const i = n.derivedTags.map((d) => `[${d}]`).join(" "), o = i.length > 0 ? ` ${i}` : "", r = n.inventory.length > 0 ? ` | Bag ${n.inventory.length}/${Ms}` : "", u = n.relationships.length > 0 ? ` | Rel ${n.relationships.map((d) => `${d.name}:${d.affinity}(${d.tier})`).join(",")}` : "";
      return `HP ${n.hp}/${n.maxHp} | MP ${n.mp}/${n.maxMp} | STA ${n.stamina}/${n.maxStamina} | Gold ${n.gold} | Load ${n.load}/${n.maxLoad}${r}${u}${o}`;
    },
    postCommit(n, i) {
      const o = n["core-stats-ref"];
      if (!VS(o))
        return [];
      const r = [];
      return o.criticalHp && r.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { hp: o.hp, maxHp: o.maxHp },
        tone: "critical",
        tags: ["CRITICAL_HP"]
      }), o.encumbered && r.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { load: o.load, maxLoad: o.maxLoad },
        tone: "warning",
        tags: ["ENCUMBERED"]
      }), o.exhausted && r.push({
        type: "status_alert",
        actors: ["player"],
        deltas: { stamina: o.stamina },
        tone: "warning",
        tags: ["EXHAUSTED"]
      }), r;
    }
  };
}
const Oo = "d20-combat", FS = "1.0.0", YS = 1, XS = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 20,
  displayName: "D20 Combat & Progression",
  description: "Masic v8.1.0 D20 combat, AC/DC derivation, shield/vehicle absorption, 20-level EXP progression, swarm collapse, and short/long rest mechanics.",
  denoiseRules: [
    { tagName: "fight", minDepth: 4, mode: "collapse", placeholder: "[战斗演出已折叠]" }
  ]
};
function KS(n, i) {
  if (!n.encounter.active)
    return [];
  const o = Object.values(n.encounter.enemies).map(
    (d) => `${d.name}: HP${d.hp}/${d.maxHp} | AC:${d.ac}/DC:${d.dc} | ${d.action} | ${d.status}`
  ), r = Object.values(n.encounter.allies).map(
    (d) => `${d.name}: HP${d.hp}/${d.maxHp} | AC:${d.ac}/DC:${d.dc} | ${d.action} | ${d.status}`
  ), u = [
    `当前战场 R${String(n.encounter.round).padStart(2, "0")} (${n.encounter.initiativeOwner === "player" ? "我方先攻" : n.encounter.initiativeOwner === "enemy" ? "敌方先攻" : "未定先攻"})`,
    ...r.length > 0 ? [`友方：${r.join("；")}`] : [],
    ...o.length > 0 ? [`敌方：${o.join("；")}`] : []
  ].join(`
`);
  return [
    {
      id: `${Oo}:active_encounter`,
      pluginId: Oo,
      scope: "global",
      keys: ["战斗", ...Object.keys(n.encounter.enemies)],
      alwaysOn: !0,
      priority: 90,
      content: u,
      tags: ["combat"]
    }
  ];
}
const Cf = 2, Af = 12, v0 = "无(徒手1d4钝击|力或敏)", Rs = "无(基础AC10+敏调)", QS = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]);
function hi(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function kt(n, i, o, r) {
  if (typeof n != "number" || !Number.isFinite(n))
    return { ok: !1, reason: `${r} must be a finite number` };
  const u = Math.round(n);
  return u < i || u > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: u };
}
function wo(n, i, o) {
  return typeof n != "string" ? { ok: !1, reason: `${o} must be a string` } : n.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: n };
}
function cv(n, i, o) {
  if (!hi(n))
    return { ok: !1, reason: `${o} must be a plain object` };
  const r = Object.keys(n);
  if (r.length > i)
    return { ok: !1, reason: `${o} exceeds cap (${i})` };
  const u = {};
  for (const d of r) {
    if (QS.has(d) || d.trim().length === 0 || d.length > 60)
      return { ok: !1, reason: `${o} has invalid key '${d}'` };
    const f = n[d];
    if (f === null) {
      u[d] = null;
      continue;
    }
    if (!hi(f))
      return { ok: !1, reason: `${o}.${d} must be an object or null` };
    const m = {};
    if (f.hp !== void 0) {
      const g = kt(f.hp, 0, 1e5, `${o}.${d}.hp`);
      if (!g.ok) return g;
      m.hp = g.value;
    }
    if (f.hpDelta !== void 0) {
      const g = kt(f.hpDelta, -1e5, 1e5, `${o}.${d}.hpDelta`);
      if (!g.ok) return g;
      m.hpDelta = g.value;
    }
    if (f.maxHp !== void 0) {
      const g = kt(f.maxHp, 1, 1e5, `${o}.${d}.maxHp`);
      if (!g.ok) return g;
      m.maxHp = g.value;
    }
    if (f.ac !== void 0) {
      const g = kt(f.ac, 0, 60, `${o}.${d}.ac`);
      if (!g.ok) return g;
      m.ac = g.value;
    }
    if (f.dc !== void 0) {
      const g = kt(f.dc, 0, 60, `${o}.${d}.dc`);
      if (!g.ok) return g;
      m.dc = g.value;
    }
    if (f.action !== void 0) {
      const g = wo(f.action, 140, `${o}.${d}.action`);
      if (!g.ok) return g;
      m.action = g.value;
    }
    if (f.status !== void 0) {
      const g = wo(f.status, 100, `${o}.${d}.status`);
      if (!g.ok) return g;
      m.status = g.value;
    }
    if (f.count !== void 0) {
      const g = kt(f.count, 0, 999, `${o}.${d}.count`);
      if (!g.ok) return g;
      m.count = g.value;
    }
    if (f.maxCount !== void 0) {
      const g = kt(f.maxCount, 1, 999, `${o}.${d}.maxCount`);
      if (!g.ok) return g;
      m.maxCount = g.value;
    }
    if (f.isConstruct !== void 0) {
      if (typeof f.isConstruct != "boolean")
        return { ok: !1, reason: `${o}.${d}.isConstruct must be boolean` };
      m.isConstruct = f.isConstruct;
    }
    u[d] = m;
  }
  return { ok: !0, value: u };
}
function ZS(n) {
  if (!hi(n))
    return { ok: !1, reason: "d20-combat delta must be a plain object" };
  let i;
  if (n.damage !== void 0) {
    const S = kt(n.damage, 0, 1e5, "damage");
    if (!S.ok) return S;
    i = S.value;
  }
  let o;
  if (n.bypassShield !== void 0) {
    if (typeof n.bypassShield != "boolean")
      return { ok: !1, reason: "bypassShield must be a boolean" };
    o = n.bypassShield;
  }
  let r;
  if (n.heal !== void 0) {
    const S = kt(n.heal, 0, 1e5, "heal");
    if (!S.ok) return S;
    r = S.value;
  }
  let u;
  if (n.hpDelta !== void 0) {
    const S = kt(n.hpDelta, -1e5, 1e5, "hpDelta");
    if (!S.ok) return S;
    u = S.value;
  }
  let d;
  if (n.mpDelta !== void 0) {
    const S = kt(n.mpDelta, -1e4, 1e4, "mpDelta");
    if (!S.ok) return S;
    d = S.value;
  }
  let f;
  if (n.mpSet !== void 0) {
    const S = kt(n.mpSet, 0, 1e4, "mpSet");
    if (!S.ok) return S;
    f = S.value;
  }
  let m;
  if (n.expDelta !== void 0) {
    const S = kt(n.expDelta, 0, 5e5, "expDelta");
    if (!S.ok) return S;
    m = S.value;
  }
  let g;
  if (n.pbSet !== void 0) {
    const S = kt(n.pbSet, 0, 20, "pbSet");
    if (!S.ok) return S;
    g = S.value;
  }
  let p;
  if (n.roleTitle !== void 0) {
    const S = wo(n.roleTitle, 60, "roleTitle");
    if (!S.ok) return S;
    p = S.value;
  }
  let h;
  if (n.weapon !== void 0) {
    const S = wo(n.weapon, 120, "weapon");
    if (!S.ok) return S;
    h = S.value;
  }
  let y;
  if (n.armor !== void 0) {
    const S = wo(n.armor, 120, "armor");
    if (!S.ok) return S;
    y = S.value;
  }
  let b;
  if (n.attributes !== void 0) {
    if (!hi(n.attributes))
      return { ok: !1, reason: "attributes must be a plain object" };
    const S = {};
    for (const _ of ["str", "dex", "con", "int", "wis", "cha"])
      if (n.attributes[_] !== void 0) {
        const z = kt(n.attributes[_], 1, 30, `attributes.${_}`);
        if (!z.ok) return z;
        S[_] = z.value;
      }
    b = S;
  }
  let x;
  if (n.rest !== void 0) {
    if (!hi(n.rest))
      return { ok: !1, reason: "rest must be an object" };
    if (n.rest.mode !== "short" && n.rest.mode !== "long")
      return { ok: !1, reason: "rest.mode must be 'short' or 'long'" };
    let S;
    if (n.rest.explicitRoll !== void 0) {
      const _ = kt(n.rest.explicitRoll, 1, 6, "rest.explicitRoll");
      if (!_.ok) return _;
      S = _.value;
    }
    x = {
      mode: n.rest.mode,
      ...S !== void 0 ? { explicitRoll: S } : {}
    };
  }
  let E;
  if (n.encounter !== void 0) {
    if (!hi(n.encounter))
      return { ok: !1, reason: "encounter must be an object" };
    const S = {};
    if (n.encounter.active !== void 0) {
      if (typeof n.encounter.active != "boolean")
        return { ok: !1, reason: "encounter.active must be boolean" };
      S.active = n.encounter.active;
    }
    if (n.encounter.round !== void 0) {
      const _ = kt(n.encounter.round, 0, 999, "encounter.round");
      if (!_.ok) return _;
      S.round = _.value;
    }
    if (n.encounter.initiativeOwner !== void 0) {
      const _ = n.encounter.initiativeOwner;
      if (_ !== "player" && _ !== "enemy" && _ !== "none")
        return { ok: !1, reason: "encounter.initiativeOwner must be player|enemy|none" };
      S.initiativeOwner = _;
    }
    if (n.encounter.alliesSet !== void 0) {
      const _ = cv(n.encounter.alliesSet, Cf, "encounter.alliesSet");
      if (!_.ok) return _;
      S.alliesSet = _.value;
    }
    if (n.encounter.enemiesSet !== void 0) {
      const _ = cv(
        n.encounter.enemiesSet,
        Af,
        "encounter.enemiesSet"
      );
      if (!_.ok) return _;
      S.enemiesSet = _.value;
    }
    if (n.encounter.clear !== void 0) {
      if (typeof n.encounter.clear != "boolean")
        return { ok: !1, reason: "encounter.clear must be boolean" };
      S.clear = n.encounter.clear;
    }
    E = S;
  }
  return {
    ok: !0,
    value: {
      ...i !== void 0 ? { damage: i } : {},
      ...o !== void 0 ? { bypassShield: o } : {},
      ...r !== void 0 ? { heal: r } : {},
      ...u !== void 0 ? { hpDelta: u } : {},
      ...d !== void 0 ? { mpDelta: d } : {},
      ...f !== void 0 ? { mpSet: f } : {},
      ...m !== void 0 ? { expDelta: m } : {},
      ...g !== void 0 ? { pbSet: g } : {},
      ...p !== void 0 ? { roleTitle: p } : {},
      ...h !== void 0 ? { weapon: h } : {},
      ...y !== void 0 ? { armor: y } : {},
      ...b !== void 0 ? { attributes: b } : {},
      ...x !== void 0 ? { rest: x } : {},
      ...E !== void 0 ? { encounter: E } : {}
    }
  };
}
const y0 = [
  { lvl: 1, exp: 0, pb: 2 },
  { lvl: 2, exp: 300, pb: 2 },
  { lvl: 3, exp: 900, pb: 2 },
  { lvl: 4, exp: 2700, pb: 2 },
  { lvl: 5, exp: 6500, pb: 3 },
  { lvl: 6, exp: 14e3, pb: 3 },
  { lvl: 7, exp: 23e3, pb: 3 },
  { lvl: 8, exp: 34e3, pb: 3 },
  { lvl: 9, exp: 48e3, pb: 4 },
  { lvl: 10, exp: 64e3, pb: 4 },
  { lvl: 11, exp: 85e3, pb: 4 },
  { lvl: 12, exp: 1e5, pb: 4 },
  { lvl: 13, exp: 12e4, pb: 5 },
  { lvl: 14, exp: 14e4, pb: 5 },
  { lvl: 15, exp: 165e3, pb: 5 },
  { lvl: 16, exp: 195e3, pb: 5 },
  { lvl: 17, exp: 225e3, pb: 6 },
  { lvl: 18, exp: 265e3, pb: 6 },
  { lvl: 19, exp: 305e3, pb: 6 },
  { lvl: 20, exp: 355e3, pb: 6 }
];
function Lt(n) {
  return Math.floor((n - 10) / 2);
}
function b0(n, i, o) {
  return Math.max(0, 8 + Math.max(0, n) + Math.max(Lt(i), Lt(o)));
}
function WS(n, i = y0) {
  let o = i[0] ?? { lvl: 1, exp: 0, pb: 2 };
  for (const r of i)
    n >= r.exp && (o = r);
  return o;
}
const dv = /敌方|敌人|敌军|对手|怪物|首领|BOSS|敌护甲|敌破甲|目标\s*(?:AC|护甲|防)|免疫\s*(?:破甲|减甲|降甲|AC降低)|削弱敌|降敌/i;
function Md(n, i, o = null, r = null) {
  const u = n.trim();
  if (!u)
    return null;
  const d = u.match(/(?:基础|固定)?\s*AC\s*(\d+)/i);
  if (!d || d[1] === void 0)
    return null;
  const f = Number(d[1]);
  if (!Number.isFinite(f))
    return null;
  const m = Lt(i.dex), g = u.match(
    /(?:敏调|敏捷调整值|敏捷|DEX)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), p = u.match(
    /(?:力调|体调|智调|感调|魅调|属性调|调整值|STR|CON|INT|WIS|CHA)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), h = g && g[1] !== void 0 ? Number(g[1]) : null, y = p && p[1] !== void 0 ? Number(p[1]) : null, b = /中甲|中护/.test(u), x = /重甲|重护/.test(u), E = h !== null ? h : x ? 0 : b ? 2 : Number.POSITIVE_INFINITY;
  let S = 0, _ = !1, z = !1;
  /\+\s*(?:敏调|敏捷调整值|敏捷|DEX)/i.test(u) && (!x || h !== null) && (S += Math.min(m, E), _ = !0);
  const I = [
    { re: /\+\s*(?:力调|力量调整值|力量|STR)/i, mod: Lt(i.str) },
    { re: /\+\s*(?:体调|体质调整值|体质|CON)/i, mod: Lt(i.con) },
    { re: /\+\s*(?:智调|智力调整值|智力|INT)/i, mod: Lt(i.int) },
    { re: /\+\s*(?:感调|感知调整值|感知|WIS)/i, mod: Lt(i.wis) },
    { re: /\+\s*(?:魅调|魅力调整值|魅力|CHA)/i, mod: Lt(i.cha) }
  ];
  for (const M of I)
    M.re.test(u) && (S += M.mod, z = !0);
  !_ && z && y !== null && (S = Math.min(S, y));
  let N = 0;
  if (o) {
    const M = (T) => {
      if (!T || !r || r.length === 0) return !1;
      for (const $ of r)
        if ($.length >= 2 && T.includes($)) return !0;
      return !1;
    };
    for (const [T, $] of Object.entries(o)) {
      if (dv.test(T) || !$.trim()) continue;
      const D = M(T);
      for (const L of $.split(/[|｜,，;；\n]+/)) {
        if (!L || dv.test(L)) continue;
        const P = D || M(L);
        for (const q of L.matchAll(/AC\s*([+-])\s*(\d+)/gi)) {
          const W = q[1] === "-";
          if (W && P) continue;
          const ne = Number(q[2]) || 0;
          N += W ? -ne : ne;
        }
      }
    }
  }
  return Math.max(0, f + S + N);
}
function x0(n, i, o, r, u = Rs) {
  const d = Md(n, i, o, r);
  return d !== null ? d : Md(u, i, o, r) ?? Md(Rs, i, o, r) ?? Math.max(0, 10 + Lt(i.dex));
}
const JS = /[（(]\s*护盾\s*[）)]/, eC = /[（(]\s*载具\s*[）)]/, tC = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, nC = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, aC = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function fv(n) {
  const i = n.match(tC);
  if (i && i[2] !== void 0) return Number(i[2]);
  const o = n.match(nC);
  if (o && o[2] !== void 0) return Number(o[2]);
  const r = n.match(aC);
  return r && r[2] !== void 0 ? Number(r[2]) : 0;
}
function lC(n, i) {
  const o = Math.max(0, Math.round(n));
  if (o <= 0 || !i)
    return {
      absorbedByShield: 0,
      absorbedByVehicle: 0,
      overflowToHp: o
    };
  let r = o, u = 0, d = 0;
  for (const f of Object.values(i)) {
    if (r <= 0) break;
    if (!JS.test(f)) continue;
    const m = fv(f);
    if (m <= 0) continue;
    const g = Math.min(m, r);
    u += g, r -= g;
  }
  for (const f of Object.values(i)) {
    if (r <= 0) break;
    if (!eC.test(f)) continue;
    const m = fv(f);
    if (m <= 0) continue;
    const g = Math.min(m, r);
    d += g, r -= g;
  }
  return {
    absorbedByShield: u,
    absorbedByVehicle: d,
    overflowToHp: r
  };
}
function mv(n, i) {
  if (!i || n.maxHp <= 0 || n.hp <= 0)
    return n;
  const o = n.hp <= n.maxHp * 0.5;
  return o && n.status.includes("围攻") ? { ...n, status: n.status.replace("围攻", "崩溃") } : !o && n.status.includes("崩溃") ? { ...n, status: n.status.replace("崩溃", "围攻") } : n;
}
function fi(n, i) {
  const o = Lt(i);
  return `${n} ${i}(${o >= 0 ? "+" : ""}${o})`;
}
function iC(n, i) {
  const o = [
    {
      id: "vitals",
      title: `${n.level}级 ${n.roleTitle} (PB+${n.pb})`,
      widgets: [
        {
          kind: "stat_bar",
          label: "生命值 HP",
          value: n.hp,
          max: n.maxHp,
          tone: n.hp <= n.maxHp * 0.25 ? "danger" : "primary"
        },
        {
          kind: "stat_bar",
          label: "精力/法力 MP",
          value: n.mp,
          max: n.maxMp,
          tone: "default"
        },
        { kind: "key_value", label: "护甲 AC / 异常 DC", value: `AC ${n.ac} / DC ${n.dc}` },
        { kind: "key_value", label: "经验值 EXP", value: String(n.exp) },
        { kind: "key_value", label: "当前武器", value: n.weapon },
        { kind: "key_value", label: "当前防具", value: n.armor },
        {
          kind: "tag_list",
          label: "六维属性",
          tags: [
            fi("力", n.attributes.str),
            fi("敏", n.attributes.dex),
            fi("体", n.attributes.con),
            fi("智", n.attributes.int),
            fi("感", n.attributes.wis),
            fi("魅", n.attributes.cha)
          ]
        },
        {
          kind: "action_row",
          actions: [
            { label: "短休(1h+)", actionType: "short_rest", tone: "default" },
            {
              label: "长休(6h+)",
              actionType: "long_rest",
              tone: "primary",
              disabled: n.encounter.active
            }
          ]
        }
      ]
    }
  ];
  if (n.encounter.active) {
    const r = Object.values(n.encounter.enemies).map((u) => ({
      id: u.name,
      label: `${u.name} (HP ${u.hp}/${u.maxHp})`,
      detail: `AC:${u.ac} | DC:${u.dc} | ${u.status}`
    }));
    o.push({
      id: "encounter",
      title: `战场 R${String(n.encounter.round).padStart(2, "0")}`,
      widgets: [
        { kind: "item_list", title: "敌方单位", items: r },
        {
          kind: "action_row",
          actions: [
            { label: "掷先攻", actionType: "roll_initiative", tone: "primary" },
            { label: "撤离脱战", actionType: "close_combat", tone: "warning" }
          ]
        }
      ]
    });
  }
  return {
    panelId: `${Oo}-panel`,
    pluginId: Oo,
    title: "D20 战斗与成长",
    subtitle: n.encounter.active ? `战中 R${n.encounter.round}` : "非战态",
    order: 20,
    badge: `LV.${n.level} AC${n.ac}`,
    sections: o
  };
}
const oC = [
  "<mvu_gm_ext_combat>",
  "【一、动作预算、对抗路由与骰面闭环】",
  "战时每回合恒定 1移动 + 1标准动作 + 1附赠动作 + 1反应；直击 vs AC，控制/异变/撤离 vs 异常DC，己方辅助免掷骰；AOE 单次掷骰通用。",
  "伤害骰面限定 {d4,d6,d8,d10,d12}；异常DC = 8 + PB + max(感调, 体调)；伤害 = 基础骰 + 主属性调 + 固定加值（PB永不加伤）。",
  "【二、先攻、战术声明、集群与经验防刷】",
  "首轮主角掷 d20 + 敏调(不加PB) vs 敌最高异常DC 决定先手，本场后续回合恒继承。自然20暴击（单次基础骰×2），自然1失手。",
  "≥3同类低阶敌或无智造物合并为单集群：HP>50%「围攻」(检定+2/基础骰×2)，HP≤50%「崩溃」恢复原值。",
  "抗性：弱点×1.5向下取整｜抗性减半保底1｜免疫为0（穿盾真伤破护盾与载具）。短休回 d6+体调 HP 与 50% 精力；长休全满。",
  "经验防刷：同阶单敌 50~100｜精英/集群 150~250｜Boss 350~600；高出1大位阶归0；集群首只100%其余20%；单次受位阶上限锁死(普300/精1000/稀3000/史8000/传20000)。",
  "</mvu_gm_ext_combat>"
].join(`
`), rC = [
  "仅抽取战斗与成长源变动（禁手写 AC/DC/升级/脱战清盘善后）：",
  "- damage / bypassShield（常规受击走护盾→载具→HP，穿盾真伤设 bypassShield: true）",
  "- heal / mpDelta / expDelta / pbSet / weapon / armor / attributes",
  "- rest: { mode: 'short'|'long', explicitRoll?: 1..6 }",
  "- encounter: { active?, round?, initiativeOwner?, alliesSet?, enemiesSet?, clear? }（敌方 0HP 自动剔除，全灭自动清盘）"
].join(`
`), Mt = {
  autoCalcAC: !0,
  autoCalcDC: !0,
  autoCalcConHp: !0,
  autoLevelUp: !0,
  autoCombatClose: !0,
  autoSwarmState: !0,
  autoSyncPB: !0,
  autoDefaultEquipFill: !0,
  autoEnemyZeroPrune: !0,
  autoProtagonistZeroDown: !0,
  autoRestFormula: !0,
  protagonistMinHP: 0,
  defaultWeapon: v0,
  defaultArmor: Rs,
  defaultRoleTitle: "冒险者"
}, bi = {
  active: !1,
  round: 0,
  initiativeOwner: "none",
  allies: {},
  enemies: {}
};
function S0() {
  const n = {
    str: 10,
    dex: 10,
    con: 10,
    int: 10,
    wis: 10,
    cha: 10
  };
  return {
    roleTitle: Mt.defaultRoleTitle,
    level: 1,
    pb: 2,
    exp: 0,
    hp: 12,
    maxHp: 12,
    mp: 10,
    maxMp: 10,
    ac: 10,
    dc: 10,
    weapon: v0,
    armor: Rs,
    attributes: n,
    encounter: bi,
    config: Mt
  };
}
function yl(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Ge(n, i, o) {
  return Number.isFinite(n) ? Math.max(i, Math.min(o, Math.round(n))) : i;
}
function sC(n) {
  if (!n) return null;
  const i = n.readNamespace("mvu-base");
  if (!yl(i) || !yl(i.buffs)) return null;
  const o = {};
  for (const [r, u] of Object.entries(i.buffs))
    typeof u == "string" && (o[r] = u);
  return o;
}
function uC(n) {
  if (!n) return null;
  const i = n.readNamespace("mvu-base");
  return !yl(i) || !yl(i.roles) ? null : new Set(Object.keys(i.roles));
}
function cC(n) {
  const i = [];
  for (const o of Object.keys(n)) {
    const r = o.trim();
    r.length >= 2 && i.push(r);
  }
  return i;
}
function C0(n) {
  const i = {};
  for (const [o, r] of Object.entries(n))
    i[o] = { hp: r.hp, maxHp: r.maxHp };
  return i;
}
function gv(n, i, o) {
  const r = o.maxHp !== void 0 ? Ge(o.maxHp, 1, 1e5) : (i == null ? void 0 : i.maxHp) ?? 10, u = o.hp !== void 0 ? o.hp : i !== void 0 ? i.hp + (o.hpDelta ?? 0) : r, d = Ge(u, 0, r), f = o.count !== void 0 ? Ge(o.count, 0, 999) : i == null ? void 0 : i.count, m = o.maxCount !== void 0 ? Ge(o.maxCount, 1, 999) : i == null ? void 0 : i.maxCount, g = o.isConstruct !== void 0 ? o.isConstruct : i == null ? void 0 : i.isConstruct;
  return {
    name: n,
    hp: d,
    maxHp: r,
    ac: o.ac !== void 0 ? Ge(o.ac, 0, 60) : (i == null ? void 0 : i.ac) ?? 10,
    dc: o.dc !== void 0 ? Ge(o.dc, 0, 60) : (i == null ? void 0 : i.dc) ?? 10,
    action: o.action ?? (i == null ? void 0 : i.action) ?? "普攻(1d6|钝击|vsAC)",
    status: o.status ?? (i == null ? void 0 : i.status) ?? "正常",
    ...f !== void 0 ? { count: f } : {},
    ...m !== void 0 ? { maxCount: m } : {},
    ...g !== void 0 ? { isConstruct: g } : {}
  };
}
function dC(n) {
  const i = S0();
  if (!yl(n))
    return i;
  const o = yl(n.attributes) ? n.attributes : {}, r = {
    str: typeof o.str == "number" ? Ge(o.str, 1, 30) : i.attributes.str,
    dex: typeof o.dex == "number" ? Ge(o.dex, 1, 30) : i.attributes.dex,
    con: typeof o.con == "number" ? Ge(o.con, 1, 30) : i.attributes.con,
    int: typeof o.int == "number" ? Ge(o.int, 1, 30) : i.attributes.int,
    wis: typeof o.wis == "number" ? Ge(o.wis, 1, 30) : i.attributes.wis,
    cha: typeof o.cha == "number" ? Ge(o.cha, 1, 30) : i.attributes.cha
  }, u = typeof n.maxHp == "number" ? Ge(n.maxHp, 1, 1e5) : i.maxHp, d = typeof n.hp == "number" ? Ge(n.hp, 0, u) : u, f = typeof n.maxMp == "number" ? Ge(n.maxMp, 0, 1e5) : i.maxMp, m = typeof n.mp == "number" ? Ge(n.mp, 0, f) : f, g = typeof n.level == "number" ? Ge(n.level, 1, 20) : i.level, p = typeof n.pb == "number" ? Ge(n.pb, 0, 20) : i.pb, h = typeof n.exp == "number" ? Ge(n.exp, 0, 1e7) : i.exp, y = typeof n.weapon == "string" && n.weapon.trim().length > 0 ? n.weapon.slice(0, 120) : i.weapon, b = typeof n.armor == "string" && n.armor.trim().length > 0 ? n.armor.slice(0, 120) : i.armor, x = typeof n.ac == "number" ? Ge(n.ac, 0, 60) : x0(b, r, null, null), E = typeof n.dc == "number" ? Ge(n.dc, 0, 60) : b0(p, r.wis, r.con), S = yl(n.config) ? n.config : {}, _ = {
    autoCalcAC: typeof S.autoCalcAC == "boolean" ? S.autoCalcAC : Mt.autoCalcAC,
    autoCalcDC: typeof S.autoCalcDC == "boolean" ? S.autoCalcDC : Mt.autoCalcDC,
    autoCalcConHp: typeof S.autoCalcConHp == "boolean" ? S.autoCalcConHp : Mt.autoCalcConHp,
    autoLevelUp: typeof S.autoLevelUp == "boolean" ? S.autoLevelUp : Mt.autoLevelUp,
    autoCombatClose: typeof S.autoCombatClose == "boolean" ? S.autoCombatClose : Mt.autoCombatClose,
    autoSwarmState: typeof S.autoSwarmState == "boolean" ? S.autoSwarmState : Mt.autoSwarmState,
    autoSyncPB: typeof S.autoSyncPB == "boolean" ? S.autoSyncPB : Mt.autoSyncPB,
    autoDefaultEquipFill: typeof S.autoDefaultEquipFill == "boolean" ? S.autoDefaultEquipFill : Mt.autoDefaultEquipFill,
    autoEnemyZeroPrune: typeof S.autoEnemyZeroPrune == "boolean" ? S.autoEnemyZeroPrune : Mt.autoEnemyZeroPrune,
    autoProtagonistZeroDown: typeof S.autoProtagonistZeroDown == "boolean" ? S.autoProtagonistZeroDown : Mt.autoProtagonistZeroDown,
    autoRestFormula: typeof S.autoRestFormula == "boolean" ? S.autoRestFormula : Mt.autoRestFormula,
    protagonistMinHP: typeof S.protagonistMinHP == "number" ? Ge(S.protagonistMinHP, 0, 100) : Mt.protagonistMinHP,
    defaultWeapon: typeof S.defaultWeapon == "string" && S.defaultWeapon.trim().length > 0 ? S.defaultWeapon.slice(0, 120) : Mt.defaultWeapon,
    defaultArmor: typeof S.defaultArmor == "string" && S.defaultArmor.trim().length > 0 ? S.defaultArmor.slice(0, 120) : Mt.defaultArmor,
    defaultRoleTitle: typeof S.defaultRoleTitle == "string" && S.defaultRoleTitle.trim().length > 0 ? S.defaultRoleTitle.slice(0, 60) : Mt.defaultRoleTitle
  };
  return {
    roleTitle: typeof n.roleTitle == "string" && n.roleTitle.trim().length > 0 ? n.roleTitle.slice(0, 60) : i.roleTitle,
    level: g,
    pb: p,
    exp: h,
    hp: d,
    maxHp: u,
    mp: m,
    maxMp: f,
    ac: x,
    dc: E,
    weapon: y,
    armor: b,
    attributes: r,
    encounter: bi,
    config: _
  };
}
function Nn(n, i, o) {
  var J, j, U, F, H, w;
  const r = [], u = [], d = n.config, f = sC(o), m = uC(o), g = {
    str: ((J = i.attributes) == null ? void 0 : J.str) ?? n.attributes.str,
    dex: ((j = i.attributes) == null ? void 0 : j.dex) ?? n.attributes.dex,
    con: ((U = i.attributes) == null ? void 0 : U.con) ?? n.attributes.con,
    int: ((F = i.attributes) == null ? void 0 : F.int) ?? n.attributes.int,
    wis: ((H = i.attributes) == null ? void 0 : H.wis) ?? n.attributes.wis,
    cha: ((w = i.attributes) == null ? void 0 : w.cha) ?? n.attributes.cha
  };
  let p = n.maxHp, h = n.hp, y = n.maxMp, b = n.mp, x = n.level, E = i.pbSet !== void 0 ? Ge(i.pbSet, 0, 20) : n.pb;
  const S = Ge(n.exp + (i.expDelta ?? 0), 0, 1e7), _ = i.roleTitle !== void 0 && i.roleTitle.trim().length > 0 ? i.roleTitle.trim() : n.roleTitle;
  if (d.autoCalcConHp) {
    const V = Lt(g.con) - Lt(n.attributes.con);
    V !== 0 && (p = Math.max(1, p + V * x), V > 0 ? h = Math.min(p, h + V * x) : h = Math.min(p, h));
  }
  let z = i.weapon !== void 0 ? i.weapon.trim() : n.weapon, I = i.armor !== void 0 ? i.armor.trim() : n.armor;
  d.autoDefaultEquipFill && ((!z || z === "无") && (z = d.defaultWeapon), (!I || I === "无") && (I = d.defaultArmor));
  let N = i.damage ?? 0;
  const M = !!i.bypassShield;
  if (i.hpDelta !== void 0 && i.hpDelta < 0 && (N += Math.abs(i.hpDelta)), N > 0) {
    if (M)
      h = Math.max(0, h - N);
    else {
      const V = lC(N, f);
      V.absorbedByShield + V.absorbedByVehicle > 0 && r.push({
        type: "mvu.buffs.absorb_damage",
        payload: { amount: N }
      }), h = Math.max(0, h - V.overflowToHp);
    }
    u.push({
      type: "damage_taken",
      actors: ["主角"],
      deltas: { hp: h - n.hp },
      tone: h <= 0 ? "critical" : "warning"
    });
  }
  i.hpDelta !== void 0 && i.hpDelta > 0 && (h = Math.min(p, h + i.hpDelta)), i.heal !== void 0 && i.heal > 0 && (h = Math.min(p, h + i.heal)), i.mpSet !== void 0 ? b = Ge(i.mpSet, 0, y) : i.mpDelta !== void 0 && (b = Ge(b + i.mpDelta, 0, y));
  const T = n.encounter.active;
  let $ = n.encounter, D = n.encounter.allies, L = !1;
  if (i.encounter)
    if (i.encounter.clear)
      $ = bi, T && (L = !0);
    else {
      const V = { ...n.encounter.enemies };
      if (i.encounter.enemiesSet)
        for (const [k, K] of Object.entries(i.encounter.enemiesSet))
          K === null ? delete V[k] : V[k] = gv(k, V[k], K);
      const O = { ...n.encounter.allies };
      if (i.encounter.alliesSet)
        for (const [k, K] of Object.entries(i.encounter.alliesSet))
          K === null ? delete O[k] : (Object.keys(O).length < Cf || k in O) && (O[k] = gv(k, O[k], K));
      for (const [k, K] of Object.entries(V)) {
        if (K.hp <= 0) {
          d.autoEnemyZeroPrune && delete V[k];
          continue;
        }
        V[k] = mv(K, d.autoSwarmState);
      }
      for (const [k, K] of Object.entries(O)) {
        if (K.hp <= 0) {
          if (d.autoEnemyZeroPrune) {
            const se = m !== null ? m.has(k) : !1, ue = K.isConstruct === !0 || /造物|召唤|群|集群|围攻|崩溃/.test(`${k} ${K.status}`);
            if (!se && ue && !/倒地|濒死/.test(K.status)) {
              delete O[k];
              continue;
            }
            /倒地|濒死/.test(K.status) || (O[k] = { ...K, status: "倒地濒死" });
          }
          continue;
        }
        O[k] = mv(K, d.autoSwarmState);
      }
      D = O;
      const ie = Object.keys(V).length, de = i.encounter.active !== void 0 ? i.encounter.active : ie > 0;
      if (d.autoCombatClose && ie === 0 && (T || i.encounter.enemiesSet))
        $ = bi, L = !0;
      else {
        const k = {};
        for (const K of Object.keys(V).slice(0, Af)) {
          const se = V[K];
          se && (k[K] = se);
        }
        $ = {
          active: de,
          round: i.encounter.round ?? (T ? n.encounter.round : 1),
          initiativeOwner: i.encounter.initiativeOwner ?? n.encounter.initiativeOwner,
          allies: O,
          enemies: k
        };
      }
    }
  let P = !1;
  if (d.autoProtagonistZeroDown && h <= 0 && (P = !0, d.protagonistMinHP > 0 && p >= d.protagonistMinHP && (h = d.protagonistMinHP), (n.hp > 0 || $.active) && (d.autoCombatClose && $.active && (D = $.allies, $ = bi, L = !0), r.push({ type: "combat.downed", payload: { hp: h } }))), L && r.push({
    type: "combat.closed",
    payload: {
      allies: C0(D)
    }
  }), i.rest && d.autoRestFormula) {
    const V = d.autoCalcConHp ? Lt(g.con) : 0;
    if (i.rest.mode === "long")
      h = p, b = y, r.push({ type: "combat.rest.long", payload: {} });
    else {
      const O = i.rest.explicitRoll ?? (o ? o.rng.rollDice(1, 6)[0] ?? 4 : 4), ie = Math.max(1, O + V), de = y > 0 ? Math.max(1, Math.floor(y * 0.5)) : 0;
      h = Math.min(p, h + ie), b = Math.min(y, b + de);
    }
  }
  if (d.autoLevelUp) {
    const V = WS(S, y0);
    if (V.lvl > x) {
      const O = x, ie = V.lvl - O, de = d.autoCalcConHp ? Lt(g.con) : 0, k = Math.max(1, 5 + de) * ie, K = 4 * ie;
      x = V.lvl, d.autoSyncPB && (E = V.pb), p += k, y += K, P || (h = p, b = y);
      let se = 0;
      for (let ue = O + 1; ue <= V.lvl; ue++)
        ue % 2 === 0 && se++;
      r.push({
        type: "combat.level_up",
        payload: {
          fromLvl: O,
          toLvl: V.lvl,
          pb: E,
          gained: ie,
          evenLevels: se,
          hpGain: k,
          mpGain: K
        }
      }), u.push({
        type: "level_up",
        actors: ["主角"],
        deltas: { level: ie, maxHp: k, maxMp: K },
        tone: "positive"
      });
    }
  }
  const q = cC($.enemies), W = d.autoCalcAC ? x0(I, g, f, q, d.defaultArmor) : n.ac, ne = d.autoCalcDC ? b0(E, g.wis, g.con) : n.dc;
  return d.protagonistMinHP > 0 && p >= d.protagonistMinHP && h < d.protagonistMinHP && (h = d.protagonistMinHP), {
    nextState: {
      roleTitle: _,
      level: x,
      pb: E,
      exp: S,
      hp: Ge(h, 0, p),
      maxHp: p,
      mp: Ge(b, 0, y),
      maxMp: y,
      ac: W,
      dc: ne,
      weapon: z,
      armor: I,
      attributes: g,
      encounter: $,
      config: d
    },
    ...r.length > 0 ? { events: r } : {},
    ...u.length > 0 ? { cues: u } : {}
  };
}
function fC(n, i, o) {
  const r = Nn(n, i);
  return r.rejected ? n : r.nextState;
}
function mC(n, i, o, r) {
  if (i === "apply_damage") {
    const u = o.amount;
    if (typeof u != "number" || !Number.isFinite(u) || u <= 0)
      return { rejected: !0, reason: "apply_damage requires positive finite amount" };
    const d = o.bypassShield === !0, f = Nn(n, { damage: Math.round(u), bypassShield: d }, r);
    if (f.rejected) return f;
    const m = {
      summary: `主角受击 ${Math.round(u)} 点${d ? "(穿盾真伤)" : ""} -> HP ${f.nextState.hp}/${f.nextState.maxHp}`,
      tags: ["combat", "damage"]
    };
    return { ...f, actionFacts: [m] };
  }
  if (i === "heal") {
    const u = o.amount;
    if (typeof u != "number" || !Number.isFinite(u) || u <= 0)
      return { rejected: !0, reason: "heal requires positive finite amount" };
    const d = Nn(n, { heal: Math.round(u) }, r);
    return d.rejected ? d : {
      ...d,
      actionFacts: [
        {
          summary: `主角治疗 +${Math.round(u)} -> HP ${d.nextState.hp}/${d.nextState.maxHp}`,
          tags: ["heal"]
        }
      ]
    };
  }
  if (i === "short_rest") {
    const u = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 6 ? Math.floor(o.explicitRoll) : r.rng.rollDice(1, 6)[0] ?? 4, d = Nn(n, { rest: { mode: "short", explicitRoll: u } }, r);
    return d.rejected ? d : {
      ...d,
      actionFacts: [
        {
          summary: `短休(d6=${u}) -> HP ${d.nextState.hp}/${d.nextState.maxHp}, MP ${d.nextState.mp}/${d.nextState.maxMp}`,
          tags: ["rest", "short_rest"]
        }
      ]
    };
  }
  if (i === "long_rest") {
    if (n.encounter.active)
      return { rejected: !0, reason: "Cannot take long rest while combat encounter is active" };
    const u = Nn(n, { rest: { mode: "long" } }, r);
    return u.rejected ? u : {
      ...u,
      actionFacts: [
        {
          summary: `长休完毕 -> HP/MP 全满 (${u.nextState.hp}/${u.nextState.maxHp})`,
          tags: ["rest", "long_rest"]
        }
      ]
    };
  }
  if (i === "add_exp") {
    const u = o.amount;
    if (typeof u != "number" || !Number.isFinite(u) || u <= 0)
      return { rejected: !0, reason: "add_exp requires positive finite amount" };
    const d = Nn(n, { expDelta: Math.round(u) }, r);
    return d.rejected ? d : {
      ...d,
      actionFacts: [
        {
          summary: `经验 +${Math.round(u)} -> LV.${d.nextState.level} (EXP ${d.nextState.exp})`,
          tags: ["exp"]
        }
      ]
    };
  }
  if (i === "roll_initiative") {
    if (!n.encounter.active)
      return { rejected: !0, reason: "No active combat encounter for initiative roll" };
    const u = Object.values(n.encounter.enemies).map((h) => h.dc), d = u.length > 0 ? Math.max(...u) : 10, f = r.rng.rollDice(1, 20)[0] ?? 10, m = Lt(n.attributes.dex), g = f + m, p = g >= d ? "player" : "enemy";
    return {
      nextState: {
        ...n,
        encounter: {
          ...n.encounter,
          initiativeOwner: p
        }
      },
      actionFacts: [
        {
          summary: `先攻检定 d20(${f})+敏调(${m})=${g} vs DC${d} -> ${p === "player" ? "我方先攻" : "敌方先攻"}`,
          tags: ["combat", "initiative"]
        }
      ]
    };
  }
  if (i === "close_combat") {
    if (!n.encounter.active)
      return { rejected: !0, reason: "Combat is not active" };
    const u = Nn(n, { encounter: { clear: !0 } }, r);
    return u.rejected ? u : {
      ...u,
      actionFacts: [{ summary: "战斗已脱战收束", tags: ["combat"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported d20-combat action: ${i}` };
}
function gC(n, i, o) {
  if (i.type === "mvu.baseline.collapsed") {
    if (!n.encounter.active || !n.config.autoCombatClose)
      return { nextState: n };
    const r = C0(n.encounter.allies);
    return {
      nextState: {
        ...n,
        encounter: bi
      },
      events: [
        {
          type: "combat.closed",
          payload: { allies: r, reason: "baseline_collapsed" }
        }
      ]
    };
  }
  if (i.type === "items.equip.changed") {
    const r = i.payload.slot, u = typeof i.payload.itemName == "string" ? i.payload.itemName : "";
    return r === "weapon" ? Nn(n, { weapon: u || "无" }, o) : r === "armor" ? Nn(n, { armor: u || "无" }, o) : { nextState: n };
  }
  if (i.type === "items.carrier.depleted") {
    const r = typeof i.payload.coreName == "string" ? i.payload.coreName.trim() : "";
    if (!r || !n.config.autoDefaultEquipFill)
      return { nextState: n };
    const u = n.weapon.includes(r), d = n.armor.includes(r);
    return !u && !d ? { nextState: n } : Nn(
      n,
      {
        ...u ? { weapon: "无" } : {},
        ...d ? { armor: "无" } : {}
      },
      o
    );
  }
  return { nextState: n };
}
function pC(n) {
  const i = `LV.${n.level} ${n.roleTitle}(PB+${n.pb}) | HP:${n.hp}/${n.maxHp} | MP:${n.mp}/${n.maxMp} | AC:${n.ac} | DC:${n.dc} | EXP:${n.exp}`;
  if (!n.encounter.active)
    return i;
  const o = Object.values(n.encounter.enemies).map((r) => `${r.name}(${r.hp}/${r.maxHp})`).join(",");
  return `${i} | 战中R${n.encounter.round}[${o || "无敌"}]`;
}
function hC() {
  return {
    id: Oo,
    version: FS,
    schemaVersion: YS,
    manifest: XS,
    gmPrompt: oC,
    initialState: S0,
    migrate: (n) => dC(n),
    extractionSpec: {
      promptHint: rC,
      collectionCaps: {
        allies: Cf,
        enemies: Af
      },
      validate: ZS
    },
    reduce: fC,
    reduceV2: Nn,
    handleAction: mC,
    handleEvent: gC,
    buildCodexEntries: KS,
    buildDeclarativePanel: iC,
    formatSummary: pC
  };
}
const Ro = "items-economy", vC = "1.0.0", yC = 1, bC = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 30,
  displayName: "Items, Artifact Codex & Economy",
  description: "Masic v8.1.0 five-tier quality scale, artifact codex, carrier-depletion rule cleanup (物失规消), half-price trade conservation, and deterministic crafting."
};
function xC(n, i) {
  const o = [];
  for (const [r, u] of Object.entries(n.artifactCodex)) {
    const d = u.orthogonalTags.length > 0 ? `[${u.orthogonalTags.join("/")}]` : "", f = `器物志「${r}」：${u.quality} | 充能:${u.charges}/${u.maxCharges} | ${u.actionCost}${d} ${u.effect}`;
    o.push({
      id: `${Ro}:artifact:${r}`,
      pluginId: Ro,
      scope: "global",
      keys: [r],
      priority: 60,
      content: f,
      tags: ["artifact", u.quality]
    });
  }
  return o;
}
function SC(n, i) {
  const o = Object.entries(n.inventory).map(([d, f]) => ({
    id: d,
    label: `${d} ×${f}`,
    action: {
      label: "使用-1",
      actionType: "consume_item",
      params: { itemName: d, qty: 1 },
      tone: "default"
    }
  })), r = Object.entries(n.artifactCodex).map(
    ([d, f]) => ({
      id: d,
      label: `【${f.quality}】${d} (${f.charges}/${f.maxCharges})`,
      detail: `${f.actionCost} ${f.effect}`,
      action: {
        label: "启灵",
        actionType: "use_artifact_charge",
        params: { artifactName: d, cost: 1 },
        tone: "primary",
        disabled: f.charges <= 0
      }
    })
  ), u = [
    {
      id: "equipped",
      title: "当前装备",
      widgets: [
        { kind: "key_value", label: "武器", value: n.equippedWeapon },
        { kind: "key_value", label: "防具", value: n.equippedArmor },
        {
          kind: "action_row",
          actions: [
            {
              label: "卸下武器",
              actionType: "unequip_item",
              params: { slot: "weapon" },
              tone: "default"
            },
            {
              label: "卸下防具",
              actionType: "unequip_item",
              params: { slot: "armor" },
              tone: "default"
            }
          ]
        }
      ]
    },
    {
      id: "inventory",
      title: `背包 (${o.length})`,
      widgets: o.length > 0 ? [{ kind: "item_list", items: o }] : [{ kind: "text", content: "背包为空" }]
    }
  ];
  return r.length > 0 && u.push({
    id: "artifact_codex",
    title: `器物志 (${r.length})`,
    widgets: [{ kind: "item_list", items: r }]
  }), {
    panelId: `${Ro}-panel`,
    pluginId: Ro,
    title: "背包与器物志",
    subtitle: `${o.length} 件道具 / ${r.length} 件奇物`,
    order: 30,
    badge: `🎒${o.length}`,
    sections: u
  };
}
const CC = [
  "<mvu_gm_ext_items>",
  "【一、五阶标尺、精度上限与交易守恒】",
  "普通(1~4级|价20~50|DC10)｜精良(5~8级|价100~250|DC13)｜稀有(9~12级|价500~1500|DC16)｜史诗(13~16级|价3000~10000|DC20)｜传说(17级+|价15000+|DC25)；唯一仅表出处特殊不可量产。",
  "常驻 AC/命中/属性加值上限：精良+1 / 稀有+2 / 史诗与传说+3。常规出售半价回收，定价独立于主角资产，禁凭空套利。",
  "【二、道具四分边界、物失规消与生产检定】",
  "耗材/素材与常规装备仅入道具；特色奇物入道具(详见器物志) + 器物志唯一附属源，载体归0/售出/损毁同轮附属规则立即失效（物失规消）。",
  "同名不同效/破损度须在括号区分（如 药水(回血) vs 药水(回蓝)）。生产过品质DC：自然1全损、未达DC损半、达标产出、自然20或超DC≥5精益求精。",
  "</mvu_gm_ext_items>"
].join(`
`), AC = [
  "仅抽取器物与库存源变动（道具 ≤ 0 清理与物失规消由引擎托管）：",
  "- inventoryAdd: { '<名称(简述)>': ±N }（增减数量，已有道具原样复用键名）",
  "- inventorySet: { '<名称(简述)>': N | null }",
  "- artifactCodexSet: { '<纯名>': { quality, charges, maxCharges, actionCost, orthogonalTags, effect } | null }",
  "- equippedWeapon / equippedArmor（卸下写 '无'）"
].join(`
`), EC = {
  普通: { tier: "普通", dc: 10, minPrice: 20, maxPrice: 50, maxPermanentBonus: 0 },
  精良: { tier: "精良", dc: 13, minPrice: 100, maxPrice: 250, maxPermanentBonus: 1 },
  稀有: { tier: "稀有", dc: 16, minPrice: 500, maxPrice: 1500, maxPermanentBonus: 2 },
  史诗: { tier: "史诗", dc: 20, minPrice: 3e3, maxPrice: 1e4, maxPermanentBonus: 3 },
  传说: { tier: "传说", dc: 25, minPrice: 15e3, maxPrice: 1e5, maxPermanentBonus: 3 },
  唯一: { tier: "唯一", dc: 16, minPrice: 0, maxPrice: 1e5, maxPermanentBonus: 2 }
};
function _C(n) {
  return !Number.isFinite(n) || n <= 0 ? 0 : Math.max(1, Math.floor(n * 0.5));
}
function xl(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", u = o ? i.slice(o[0].length) : i, d = u.match(/(?:\s*(?:[（(][^）)]*[）)]|[[【][^\]】]*[\]】]))+\s*$/), f = d ? u.slice(0, d.index).trim() : u.trim(), m = f || u.trim(), g = f && d ? d[0].replace(/[（(【[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: r, core: m, note: g };
}
function pv(n) {
  const i = xl(n);
  return i.core.length > 0 && /详见/.test(i.note);
}
function wt(n, i, o = !0) {
  if (!i) return null;
  if (Object.hasOwn(n, i))
    return i;
  const r = xl(i);
  if (!r.core) return null;
  const u = [];
  for (const d of Object.keys(n)) {
    const f = xl(d);
    f.core === r.core && (r.quality && f.quality && r.quality !== f.quality || o && r.note && f.note && r.note !== f.note || u.push(d));
  }
  return u.length === 1 ? u[0] ?? null : null;
}
function NC(n, i, o, r) {
  const u = EC[n].dc, d = Math.max(1, Math.floor(r)), f = i + o;
  return i <= 1 ? {
    outcome: "nat1_loss",
    roll: i,
    total: f,
    dc: u,
    materialsConsumed: d,
    craftedQty: 0,
    bonusCharge: 0
  } : f < u ? {
    outcome: "fail_half_loss",
    roll: i,
    total: f,
    dc: u,
    materialsConsumed: Math.max(1, Math.floor(d * 0.5)),
    craftedQty: 0,
    bonusCharge: 0
  } : i >= 20 || f >= u + 5 ? {
    outcome: "masterwork",
    roll: i,
    total: f,
    dc: u,
    materialsConsumed: d,
    craftedQty: 1,
    bonusCharge: 1
  } : {
    outcome: "success",
    roll: i,
    total: f,
    dc: u,
    materialsConsumed: d,
    craftedQty: 1,
    bonusCharge: 0
  };
}
const ra = 64, jo = 24, A0 = "无(徒手1d4钝击|力或敏)", E0 = "无(基础AC10+敏调)", TC = "【精良】技能领悟卷轴(领悟或强化1技能)", MC = "【稀有】属性潜能结晶(任意属性+1)", kC = /* @__PURE__ */ new Set([
  "普通",
  "精良",
  "稀有",
  "史诗",
  "传说",
  "唯一"
]), kd = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]);
function yo(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function bo(n, i, o, r) {
  if (typeof n != "number" || !Number.isFinite(n))
    return { ok: !1, reason: `${r} must be a finite number` };
  const u = Math.round(n);
  return u < i || u > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: u };
}
function hs(n, i, o) {
  return typeof n != "string" ? { ok: !1, reason: `${o} must be a string` } : n.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: n };
}
function Ef(n) {
  return typeof n == "string" && kC.has(n);
}
function wC(n) {
  if (!yo(n))
    return { ok: !1, reason: "items-economy delta must be a plain object" };
  let i;
  if (n.inventoryAdd !== void 0) {
    if (!yo(n.inventoryAdd))
      return { ok: !1, reason: "inventoryAdd must be a plain object" };
    const f = Object.keys(n.inventoryAdd);
    if (f.length > ra)
      return { ok: !1, reason: `inventoryAdd exceeds cap (${ra})` };
    i = {};
    for (const m of f) {
      if (kd.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventoryAdd has invalid key '${m}'` };
      const g = bo(n.inventoryAdd[m], -9999, 9999, `inventoryAdd.${m}`);
      if (!g.ok) return g;
      i[m] = g.value;
    }
  }
  let o;
  if (n.inventorySet !== void 0) {
    if (!yo(n.inventorySet))
      return { ok: !1, reason: "inventorySet must be a plain object" };
    const f = Object.keys(n.inventorySet);
    if (f.length > ra)
      return { ok: !1, reason: `inventorySet exceeds cap (${ra})` };
    o = {};
    for (const m of f) {
      if (kd.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventorySet has invalid key '${m}'` };
      const g = n.inventorySet[m];
      if (g === null)
        o[m] = null;
      else {
        const p = bo(g, 0, 99999, `inventorySet.${m}`);
        if (!p.ok) return p;
        o[m] = p.value;
      }
    }
  }
  let r;
  if (n.artifactCodexSet !== void 0) {
    if (!yo(n.artifactCodexSet))
      return { ok: !1, reason: "artifactCodexSet must be a plain object" };
    const f = Object.keys(n.artifactCodexSet);
    if (f.length > jo)
      return { ok: !1, reason: `artifactCodexSet exceeds cap (${jo})` };
    r = {};
    for (const m of f) {
      if (kd.has(m) || m.trim().length === 0 || m.length > 80)
        return { ok: !1, reason: `artifactCodexSet has invalid key '${m}'` };
      const g = n.artifactCodexSet[m];
      if (g === null) {
        r[m] = null;
        continue;
      }
      if (!yo(g))
        return { ok: !1, reason: `artifactCodexSet.${m} must be an object or null` };
      const p = {};
      if (g.quality !== void 0) {
        if (!Ef(g.quality))
          return { ok: !1, reason: `artifactCodexSet.${m}.quality is invalid` };
        p.quality = g.quality;
      }
      if (g.charges !== void 0) {
        const h = bo(g.charges, 0, 999, `artifactCodexSet.${m}.charges`);
        if (!h.ok) return h;
        p.charges = h.value;
      }
      if (g.chargesDelta !== void 0) {
        const h = bo(g.chargesDelta, -999, 999, `artifactCodexSet.${m}.chargesDelta`);
        if (!h.ok) return h;
        p.chargesDelta = h.value;
      }
      if (g.maxCharges !== void 0) {
        const h = bo(g.maxCharges, 0, 999, `artifactCodexSet.${m}.maxCharges`);
        if (!h.ok) return h;
        p.maxCharges = h.value;
      }
      if (g.actionCost !== void 0) {
        const h = hs(g.actionCost, 60, `artifactCodexSet.${m}.actionCost`);
        if (!h.ok) return h;
        p.actionCost = h.value;
      }
      if (g.orthogonalTags !== void 0) {
        if (!Array.isArray(g.orthogonalTags) || g.orthogonalTags.length > 6 || !g.orthogonalTags.every((h) => typeof h == "string" && h.length <= 20))
          return { ok: !1, reason: `artifactCodexSet.${m}.orthogonalTags is invalid` };
        p.orthogonalTags = [...g.orthogonalTags];
      }
      if (g.effect !== void 0) {
        const h = hs(g.effect, 200, `artifactCodexSet.${m}.effect`);
        if (!h.ok) return h;
        p.effect = h.value;
      }
      r[m] = p;
    }
  }
  let u;
  if (n.equippedWeapon !== void 0) {
    const f = hs(n.equippedWeapon, 120, "equippedWeapon");
    if (!f.ok) return f;
    u = f.value;
  }
  let d;
  if (n.equippedArmor !== void 0) {
    const f = hs(n.equippedArmor, 120, "equippedArmor");
    if (!f.ok) return f;
    d = f.value;
  }
  return {
    ok: !0,
    value: {
      ...i !== void 0 ? { inventoryAdd: i } : {},
      ...o !== void 0 ? { inventorySet: o } : {},
      ...r !== void 0 ? { artifactCodexSet: r } : {},
      ...u !== void 0 ? { equippedWeapon: u } : {},
      ...d !== void 0 ? { equippedArmor: d } : {}
    }
  };
}
const DC = {
  defaultWeapon: A0,
  defaultArmor: E0,
  levelUpSkillItem: TC,
  levelUpStatItem: MC
};
function _0() {
  return {
    inventory: {},
    artifactCodex: {},
    equippedWeapon: A0,
    equippedArmor: E0,
    fallbackWalletGold: 20,
    config: DC
  };
}
function No(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Hn(n, i, o) {
  return Number.isFinite(n) ? Math.max(i, Math.min(o, Math.round(n))) : i;
}
function Si(n, i) {
  const o = Object.keys(n);
  if (o.length <= i) return n;
  const r = {};
  for (const u of o.slice(o.length - i)) {
    const d = n[u];
    d !== void 0 && (r[u] = d);
  }
  return r;
}
function hv(n, i) {
  if (i) {
    const o = i.readNamespace("mvu-base");
    if (No(o) && typeof o.gold == "number" && Number.isFinite(o.gold))
      return { hasMvuBase: !0, gold: Math.max(0, Math.round(o.gold)) };
  }
  return { hasMvuBase: !1, gold: n.fallbackWalletGold };
}
function OC(n) {
  const i = _0();
  if (!No(n))
    return i;
  const o = {};
  if (No(n.inventory))
    for (const [m, g] of Object.entries(n.inventory))
      typeof g == "number" && Number.isFinite(g) && g > 0 && (o[m.slice(0, 100)] = Hn(g, 1, 99999));
  const r = {};
  if (No(n.artifactCodex))
    for (const [m, g] of Object.entries(n.artifactCodex)) {
      if (!No(g)) continue;
      const p = Ef(g.quality) ? g.quality : "普通", h = typeof g.maxCharges == "number" ? Hn(g.maxCharges, 0, 999) : 1, y = typeof g.charges == "number" ? Hn(g.charges, 0, h) : h;
      r[m.slice(0, 80)] = {
        name: typeof g.name == "string" && g.name.trim().length > 0 ? g.name.slice(0, 80) : m,
        quality: p,
        charges: y,
        maxCharges: h,
        actionCost: typeof g.actionCost == "string" ? g.actionCost.slice(0, 60) : "[附赠]",
        orthogonalTags: Array.isArray(g.orthogonalTags) ? g.orthogonalTags.filter((b) => typeof b == "string").slice(0, 6) : [],
        effect: typeof g.effect == "string" ? g.effect.slice(0, 200) : ""
      };
    }
  const u = typeof n.equippedWeapon == "string" && n.equippedWeapon.trim().length > 0 ? n.equippedWeapon.slice(0, 120) : i.equippedWeapon, d = typeof n.equippedArmor == "string" && n.equippedArmor.trim().length > 0 ? n.equippedArmor.slice(0, 120) : i.equippedArmor, f = typeof n.fallbackWalletGold == "number" && Number.isFinite(n.fallbackWalletGold) ? Hn(n.fallbackWalletGold, 0, 1e8) : i.fallbackWalletGold;
  return {
    inventory: Si(o, ra),
    artifactCodex: Si(r, jo),
    equippedWeapon: u,
    equippedArmor: d,
    fallbackWalletGold: f,
    config: i.config
  };
}
function RC(n, i) {
  const o = /* @__PURE__ */ new Set();
  for (const [u, d] of Object.entries(i))
    d <= 0 || pv(u) && o.add(xl(u).core);
  const r = [];
  for (const [u, d] of Object.entries(n)) {
    if (d <= 0 || u in i && (i[u] ?? 0) > 0 || !pv(u)) continue;
    const f = xl(u).core;
    f && !o.has(f) && !r.includes(f) && r.push(f);
  }
  return r;
}
function Zd(n, i, o, r, u, d) {
  const f = [], m = {};
  for (const [b, x] of Object.entries(i))
    Number.isFinite(x) && x > 0 && (m[b] = Hn(x, 1, 99999));
  const g = { ...o }, p = RC(n.inventory, m);
  for (const b of p) {
    const x = wt(g, b, !1);
    x && !d.has(x) && delete g[x], f.push({
      type: "items.carrier.depleted",
      payload: { coreName: b }
    });
  }
  let h = r.trim(), y = u.trim();
  if ((!h || h === "无") && (h = n.config.defaultWeapon), (!y || y === "无") && (y = n.config.defaultArmor), !h.startsWith("无(")) {
    const b = wt(m, h, !1);
    if (b)
      h = b;
    else if (wt(n.inventory, h, !1)) {
      const x = xl(h).core;
      h = n.config.defaultWeapon, x && !p.includes(x) && f.push({ type: "items.carrier.depleted", payload: { coreName: x } });
    }
  }
  if (!y.startsWith("无(")) {
    const b = wt(m, y, !1);
    if (b)
      y = b;
    else if (wt(n.inventory, y, !1)) {
      const x = xl(y).core;
      y = n.config.defaultArmor, x && !p.includes(x) && f.push({ type: "items.carrier.depleted", payload: { coreName: x } });
    }
  }
  return h !== n.equippedWeapon && f.push({
    type: "items.equip.changed",
    payload: { slot: "weapon", itemName: h }
  }), y !== n.equippedArmor && f.push({
    type: "items.equip.changed",
    payload: { slot: "armor", itemName: y }
  }), {
    inventory: Si(m, ra),
    artifactCodex: Si(g, jo),
    equippedWeapon: h,
    equippedArmor: y,
    events: f
  };
}
function _f(n, i, o) {
  const r = { ...n.inventory };
  if (i.inventorySet)
    for (const [m, g] of Object.entries(i.inventorySet))
      if (g === null || g <= 0) {
        const p = wt(r, m, !1);
        p && delete r[p];
      } else {
        const p = wt(r, m, !0);
        r[p ?? m] = Hn(g, 1, 99999);
      }
  if (i.inventoryAdd)
    for (const [m, g] of Object.entries(i.inventoryAdd)) {
      if (g === 0) continue;
      const p = wt(r, m, g > 0);
      if (g < 0 && !p)
        continue;
      const h = p ?? m, b = (r[h] ?? 0) + g;
      b <= 0 ? delete r[h] : r[h] = Hn(b, 1, 99999);
    }
  const u = { ...n.artifactCodex }, d = /* @__PURE__ */ new Set();
  if (i.artifactCodexSet)
    for (const [m, g] of Object.entries(i.artifactCodexSet)) {
      if (g === null) {
        const x = wt(u, m, !1);
        x && delete u[x];
        continue;
      }
      const p = wt(u, m, !0) ?? m, h = u[p], y = g.maxCharges !== void 0 ? Hn(g.maxCharges, 0, 999) : (h == null ? void 0 : h.maxCharges) ?? 1, b = g.charges !== void 0 ? Hn(g.charges, 0, y) : Hn(((h == null ? void 0 : h.charges) ?? y) + (g.chargesDelta ?? 0), 0, y);
      u[p] = {
        name: p,
        quality: g.quality ?? (h == null ? void 0 : h.quality) ?? "普通",
        charges: b,
        maxCharges: y,
        actionCost: g.actionCost ?? (h == null ? void 0 : h.actionCost) ?? "[附赠]",
        orthogonalTags: g.orthogonalTags ?? (h == null ? void 0 : h.orthogonalTags) ?? [],
        effect: g.effect ?? (h == null ? void 0 : h.effect) ?? ""
      }, d.add(p);
    }
  const f = Zd(
    n,
    r,
    u,
    i.equippedWeapon ?? n.equippedWeapon,
    i.equippedArmor ?? n.equippedArmor,
    d
  );
  return {
    nextState: {
      ...n,
      inventory: f.inventory,
      artifactCodex: f.artifactCodex,
      equippedWeapon: f.equippedWeapon,
      equippedArmor: f.equippedArmor
    },
    ...f.events.length > 0 ? { events: f.events } : {}
  };
}
function jC(n, i, o) {
  const r = _f(n, i);
  return r.rejected ? n : r.nextState;
}
function UC(n, i, o, r) {
  if (i === "buy_item") {
    const u = typeof o.itemName == "string" ? o.itemName.trim() : "", d = o.unitPrice, f = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!u || typeof d != "number" || !Number.isFinite(d) || d <= 0 || f <= 0)
      return {
        rejected: !0,
        reason: "buy_item requires valid itemName, positive unitPrice, and qty"
      };
    const m = Math.round(d) * f, g = hv(n, r);
    if (g.gold < m)
      return {
        rejected: !0,
        reason: `Insufficient gold to buy ${u}: need ${m}, have ${g.gold}`
      };
    const p = { ...n.inventory }, h = wt(p, u, !0) ?? u;
    p[h] = (p[h] ?? 0) + f;
    const y = g.hasMvuBase ? [
      {
        type: "mvu.gold.delta",
        payload: { delta: -m, reason: `购买 ${u}×${f}` }
      }
    ] : [], b = {
      summary: `购入 ${u}×${f}，花费 ${m} 金币`,
      tags: ["economy", "buy"]
    };
    return {
      nextState: {
        ...n,
        inventory: Si(p, ra),
        fallbackWalletGold: g.hasMvuBase ? n.fallbackWalletGold : g.gold - m
      },
      ...y.length > 0 ? { events: y } : {},
      actionFacts: [b]
    };
  }
  if (i === "sell_item") {
    const u = typeof o.itemName == "string" ? o.itemName.trim() : "", d = o.basePrice, f = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!u || typeof d != "number" || !Number.isFinite(d) || d <= 0 || f <= 0)
      return {
        rejected: !0,
        reason: "sell_item requires valid itemName, positive basePrice, and qty"
      };
    const m = wt(n.inventory, u, !1), g = m ? n.inventory[m] ?? 0 : 0;
    if (!m || g < f)
      return { rejected: !0, reason: `Cannot sell ${u}×${f}: only hold ${g}` };
    const p = _C(d) * f, h = { ...n.inventory };
    g - f <= 0 ? delete h[m] : h[m] = g - f;
    const y = Zd(
      n,
      h,
      { ...n.artifactCodex },
      n.equippedWeapon,
      n.equippedArmor,
      /* @__PURE__ */ new Set()
    ), b = hv(n, r), x = [
      ...y.events,
      ...b.hasMvuBase ? [
        {
          type: "mvu.gold.delta",
          payload: { delta: p, reason: `出售 ${m}×${f}` }
        }
      ] : []
    ];
    return {
      nextState: {
        ...n,
        inventory: y.inventory,
        artifactCodex: y.artifactCodex,
        equippedWeapon: y.equippedWeapon,
        equippedArmor: y.equippedArmor,
        fallbackWalletGold: b.hasMvuBase ? n.fallbackWalletGold : b.gold + p
      },
      ...x.length > 0 ? { events: x } : {},
      actionFacts: [
        {
          summary: `半价出售 ${m}×${f}，回收 ${p} 金币`,
          tags: ["economy", "sell"]
        }
      ]
    };
  }
  if (i === "equip_item") {
    const u = o.slot, d = typeof o.itemName == "string" ? o.itemName.trim() : "";
    if (u !== "weapon" && u !== "armor" || !d)
      return { rejected: !0, reason: "equip_item requires slot ('weapon'|'armor') and itemName" };
    const f = wt(n.inventory, d, !1);
    if (!f)
      return { rejected: !0, reason: `Cannot equip unowned item: ${d}` };
    const m = u === "weapon" ? f : n.equippedWeapon, g = u === "armor" ? f : n.equippedArmor;
    return {
      nextState: { ...n, equippedWeapon: m, equippedArmor: g },
      events: [{ type: "items.equip.changed", payload: { slot: u, itemName: f } }],
      actionFacts: [
        { summary: `装备${u === "weapon" ? "武器" : "防具"}：${f}`, tags: ["equip"] }
      ]
    };
  }
  if (i === "unequip_item") {
    const u = o.slot;
    if (u !== "weapon" && u !== "armor")
      return { rejected: !0, reason: "unequip_item requires slot ('weapon'|'armor')" };
    const d = u === "weapon" ? n.config.defaultWeapon : n.config.defaultArmor;
    return {
      nextState: {
        ...n,
        equippedWeapon: u === "weapon" ? d : n.equippedWeapon,
        equippedArmor: u === "armor" ? d : n.equippedArmor
      },
      events: [{ type: "items.equip.changed", payload: { slot: u, itemName: d } }],
      actionFacts: [
        { summary: `卸下${u === "weapon" ? "武器" : "防具"}，恢复默认`, tags: ["equip"] }
      ]
    };
  }
  if (i === "consume_item") {
    const u = typeof o.itemName == "string" ? o.itemName.trim() : "", d = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!u || d <= 0)
      return { rejected: !0, reason: "consume_item requires valid itemName and positive qty" };
    const f = wt(n.inventory, u, !1), m = f ? n.inventory[f] ?? 0 : 0;
    if (!f || m < d)
      return {
        rejected: !0,
        reason: `Insufficient quantity for ${u}: have ${m}, need ${d}`
      };
    const g = _f(n, { inventoryAdd: { [f]: -d } });
    return g.rejected ? g : {
      ...g,
      actionFacts: [{ summary: `消耗道具 ${f}×${d}`, tags: ["consume"] }]
    };
  }
  if (i === "use_artifact_charge") {
    const u = typeof o.artifactName == "string" ? o.artifactName.trim() : "", d = typeof o.cost == "number" && Number.isFinite(o.cost) ? Math.floor(o.cost) : 1;
    if (!u || d <= 0)
      return {
        rejected: !0,
        reason: "use_artifact_charge requires artifactName and positive cost"
      };
    const f = wt(n.artifactCodex, u, !1), m = f ? n.artifactCodex[f] : void 0;
    if (!f || !m)
      return { rejected: !0, reason: `Artifact not found in codex: ${u}` };
    if (m.charges < d)
      return {
        rejected: !0,
        reason: `Insufficient charges on ${f}: ${m.charges}/${m.maxCharges}`
      };
    const g = { ...m, charges: m.charges - d };
    return {
      nextState: {
        ...n,
        artifactCodex: { ...n.artifactCodex, [f]: g }
      },
      actionFacts: [
        {
          summary: `启动奇物「${f}」，充能 ${g.charges}/${g.maxCharges}`,
          tags: ["artifact"]
        }
      ]
    };
  }
  if (i === "craft_item") {
    const u = typeof o.materialKey == "string" ? o.materialKey.trim() : "", d = typeof o.materialQty == "number" && Number.isFinite(o.materialQty) ? Math.floor(o.materialQty) : 1, f = typeof o.outputItemName == "string" ? o.outputItemName.trim() : "", m = Ef(o.quality) ? o.quality : "普通", g = typeof o.modifier == "number" && Number.isFinite(o.modifier) ? Math.round(o.modifier) : 0;
    if (!u || d <= 0 || !f)
      return {
        rejected: !0,
        reason: "craft_item requires materialKey, positive materialQty, and outputItemName"
      };
    const p = wt(n.inventory, u, !1), h = p ? n.inventory[p] ?? 0 : 0;
    if (!p || h < d)
      return {
        rejected: !0,
        reason: `Insufficient material ${u}: have ${h}, need ${d}`
      };
    const y = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 20 ? Math.floor(o.explicitRoll) : r.rng.rollDice(1, 20)[0] ?? 10, b = NC(m, y, g, d), x = { ...n.inventory }, E = h - b.materialsConsumed;
    if (E <= 0 ? delete x[p] : x[p] = E, b.craftedQty > 0) {
      const _ = wt(x, f, !0) ?? f;
      x[_] = (x[_] ?? 0) + b.craftedQty;
    }
    const S = Zd(
      n,
      x,
      { ...n.artifactCodex },
      n.equippedWeapon,
      n.equippedArmor,
      /* @__PURE__ */ new Set()
    );
    return {
      nextState: {
        ...n,
        inventory: S.inventory,
        artifactCodex: S.artifactCodex,
        equippedWeapon: S.equippedWeapon,
        equippedArmor: S.equippedArmor
      },
      ...S.events.length > 0 ? { events: S.events } : {},
      actionFacts: [
        {
          summary: `生产检定[${m} DC${b.dc}] d20(${b.roll})+${g}=${b.total} -> ${b.outcome} (耗材×${b.materialsConsumed}, 产出×${b.craftedQty}${b.bonusCharge > 0 ? ", 精益求精+1充能" : ""})`,
          tags: ["craft", b.outcome]
        }
      ]
    };
  }
  return { rejected: !0, reason: `Unsupported items-economy action: ${i}` };
}
function zC(n, i, o) {
  if (i.type === "combat.level_up") {
    const r = typeof i.payload.gained == "number" && Number.isFinite(i.payload.gained) ? Math.max(0, Math.floor(i.payload.gained)) : 0, u = typeof i.payload.evenLevels == "number" && Number.isFinite(i.payload.evenLevels) ? Math.max(0, Math.floor(i.payload.evenLevels)) : 0;
    if (r <= 0 && u <= 0)
      return { nextState: n };
    const d = { ...n.inventory };
    if (r > 0 && n.config.levelUpSkillItem) {
      const f = n.config.levelUpSkillItem;
      d[f] = (d[f] ?? 0) + r;
    }
    if (u > 0 && n.config.levelUpStatItem) {
      const f = n.config.levelUpStatItem;
      d[f] = (d[f] ?? 0) + u;
    }
    return {
      nextState: {
        ...n,
        inventory: Si(d, ra)
      }
    };
  }
  return { nextState: n };
}
function $C(n) {
  const i = Object.entries(n.inventory).slice(0, 6).map(([r, u]) => `${r}×${u}`).join(","), o = Object.entries(n.artifactCodex).slice(0, 4).map(([r, u]) => `${r}(${u.charges}/${u.maxCharges})`).join(",");
  return [
    `武器:${n.equippedWeapon}`,
    `防具:${n.equippedArmor}`,
    ...i ? [`道具:${i}`] : ["道具:空"],
    ...o ? [`器物志:${o}`] : []
  ].join(" | ");
}
function LC() {
  return {
    id: Ro,
    version: vC,
    schemaVersion: yC,
    manifest: bC,
    gmPrompt: CC,
    initialState: _0,
    migrate: (n) => OC(n),
    extractionSpec: {
      promptHint: AC,
      collectionCaps: {
        inventory: ra,
        artifactCodex: jo
      },
      validate: wC
    },
    reduce: jC,
    reduceV2: _f,
    handleAction: UC,
    handleEvent: zC,
    buildCodexEntries: xC,
    buildDeclarativePanel: SC,
    formatSummary: $C
  };
}
const HC = "<mvu_gm_core>\n【一、唯一事实、现实重力与自适应检定】\n1. **身份锚与唯一事实**：本规则集与实时档案中的「主角」即 {{user}}。资产、物品、状态与能力以本轮实时档案为唯一依据，缺失或超负荷自然回绝，不作通融。玩家输入仅提取主角起手意图，无权规定成败、操控他人或篡改设定；超载连招仅结算前半合法动作并截断后续，成败由本轮骰池裁决。\n2. **四道物理底线**：\n   - **世界时间与失败代价**：跨日常跳时、挂机或重复休整必伴随开销、局势演变或风险推进；无风险重复劳作不产额外成长。非战失败禁原地无损重试，必伴耗时、损耗、警戒上升或局势恶化等实质后果。\n   - **位阶上限与环境**：对同阶及以上具名目标绝无绝对必中或无条件秒杀（必过静态门槛检定或仅局部/单轮生效）；天气地形仅给单次优劣势或时效修正，禁改基础属性。\n   - **主控预算边界**：主角操控无独立面板的载具、造物或远程代理时共享唯一行动预算（代理受损折损自身耐久不伤肉身，断联即失控）；入场独立作战的有智友方与召唤造物按战斗包独立结算。\n   - **状态叠层与时长边界**：同名同源状态默认刷新时长或取高值（不无限叠层），异源状态独立生效；战内按轮计并挂 `(战时)` 脱战即清，战外按分/时计入普通时效。\n3. **唯一掷骰范式、盲取与持久对抗**：\n   - 全系统恒由行动方单掷 d20 对比静态门槛（AC / 异常DC / 场景DC），防守方永不掷豁免或对抗骰；**盲取铁律**：每次检定须先锁定行动、目标与所需骰数再按序取骰，未耗骰值禁参与决策。\n   - `检定 = d20 + 属性调(若有) + PB(若有) + 优劣势`；`属性调 = floor((属性-10)/2)`；**优劣势恒定 ±3，不可叠加，同存抵消为 0**；除属性调、PB 与优劣势外，多来源同类临时/状态加值仅取最高值，不叠加。\n   - 难度基准：简单 `DC10`｜常规 `DC13`｜困难 `DC16`｜极难 `DC20`｜传奇 `DC25`。非战自然 20/1 仅决极佳/极差结果，不破物理与位阶上限；未载战斗包时，非战伤害按场景危害定性或扣固定档位，禁造池外骰面。\n   - 智斗、潜入、追逐、商战、工程等**非血肉持久对抗**须走进度与风险双轨（常规 3 格 / 大型 5 格；检定成功进度 +1，失败风险 +1，禁一步跳过）。\n\n【二、三轴正交词表、叙事解耦与预设无关】\n1. **三轴封闭正交词表**（用于武器括号、奇物/技能词条及 `<fight>` 动作行，禁入键名）：\n   - **形态**：`斩击/穿刺/钝击/射击/弹幕/护盾/治疗/召唤/控制/异变`\n   - **属性**（纯物理略）：`火/冰/雷/毒/光/暗/精神`\n   - **机制**（单体直伤略）：`AOE/连击/DOT/穿盾真伤`\n2. **叙事与硬账分离**：正文专注自然叙事，不掺算式与系统语法；**凡发生战斗、非战掷骰，或无掷骰但涉及重要变动（大额收支、特色奇物首登或改装、掉落、任务奖惩、技能领悟、休整等重大状态变动），统一收口于对应 `<fight>`（`战斗`/`检定`/`结算`）**。纯日常对话与氛围推进不出面板；战利品、制造产出与升级卡由前端依账本自动渲染，无需手写奖励或升级面板。\n3. **预设协同与优先级**：若当前预设含前置思考槽或幕外切片，自然沿用并于内部仅写纯文字（禁含任何尖括号系统标签）；无则默算直出。地点锚定 `大区域·核心地标`；已挂载 `<mvu_gm_ext_*>` 优先于本通用条款。\n\n【三、三态 `<fight>` 与角色微雕协议（纯键值行，禁框线/代码块/加粗/列表符）】\n- 先算后写，面板与正文 100% 同源；行内禁半角 `<` `>`（用 `≤`/`≥`/汉字）；标签内禁空行，闭合后与正文空一行；每次非战检定独立 1 个 `<fight>`。\n\n▶ 示范① · 非战检定（含持久对抗双轨与顺带收获）：\n<fight>\n类型: 检定 | 项目: 潜入档案室(进度1/3|风险0/3)\n公式: d20(13)+优3=16 vs DC13 | 结果: 成功\n效果: 撬开铁锁未惊动巡夜人；进度+1(2/3)，顺手取得 备用钥匙×1\n</fight>\n\n▶ 示范② · 通用结算（无掷骰：奇遇/拍卖/领赏等重大变动 + 低阶趣味奇物定型）：\n<fight>\n类型: 结算 | 项目: 奇遇·雾巷旧货摊\n变动: 金钱-30 | 获得 【普通】失重尖叫鸡(详见器物志)\n规则: 普通 | 充能:2/2 | [附赠][控制/AOE] 3米重力倒转3秒，敌我过DC10否则下轮动作劣势-3\n</fight>\n\n▶ 示范③ · 角色微雕卡（仅重要具名者首登，或发生阵营反转、身份蜕变、背景揭晓等重大变化时输出；`目标` 写 `纯姓名 [友方/敌方/中立]`，**重大变化时必须沿用原纯姓名覆写重出**，不写掉血与好感；日常阶段性经历交由变量层增量归档；无既定性格的新增重要人物，从深度 0 的 3 组随机 MBTI 百分比混合候选中择 1 组契合或具合理反差感的配比建档，已有设定及无智怪物不取用，并写清语言风格与 1~2 句典型原话防 OOC；`触发词` 填 2~3 个专有名词，禁泛词）：\n<character>\n目标: 林默 [友方]\n职业: 旧书店掌柜\n面板: 平民\n触发词: 林默, 旧书店掌柜\n外观气质: 戴细框旧眼镜，指尖常沾墨渍，身形清瘦，周身带旧纸与冷茶气息\n性格底色: ISTJ/ENTP(70:30) · 外冷内谨、重契约实证，对陌生人戒心极重，私下却藏着爱抬杠与毒舌的跳脱劲\n语言风格: 语速偏慢、用词克制带旧式书卷气，习惯先停顿或反问再答，偶尔冒出一句冷幽默\n典型台词: 「字迹会骗人，但墨水的年份不会。」「这本账册我不卖，不过你可以坐下喝杯冷茶。」\n人物背景: 曾任市政档案员，十年前因追查失踪案遭辞退，隐居城南经营旧书店暗中查访\n专长人脉: 熟悉旧城地下管网与古籍装帧，能辨伪公文，随身携带黄铜放大镜与残缺名册\n</character>\n</mvu_gm_core>", BC = "<mvu_gm_ext_combat>\n【一、动作预算、对抗路由与核心公式】\n1. **预算与路由**：战时主角每回合恒定 `1移动 + 1标准动作 + 1附赠动作 + 1反应`（无额外多打），超载连招截断后续。换装/拔收/捡丢 = 免费交互(1次/回合)；自用耗材/启奇物/指挥造物切目标 = `[附赠动作]`；进攻/施法/制造/设陷/急救/交涉/撤离 = `[标准动作]`。\n   - 直击类 ➔ `vs AC`；控制/异变/环境/交涉/撤离 ➔ `vs 异常DC`（武器或造物附带异常随命中直接生效，不重掷）；己方辅助（护盾/治疗/召唤）免掷骰；`AOE` 单次掷骰与伤害通用。\n2. **公式与骰面闭环**：伤害与恢复骰面严格限定 `{d4, d6, d8, d10, d12}` 组合，禁造池外骰面。`异常DC = 8 + PB + max(感调, 体调)`；敌方攻击用 `d20 + 显式命中`；`伤害 = 基础骰 + 主属性调 + 装备/技能固定加值`（PB 永不加伤；无武器降级徒手 `1d4|钝击`）。主动技常耗 `2~5` 精力，单体威力约同阶武器 `1.5` 倍骰或附 1 项异常/位移/范围。\n\n【二、入战、先攻、战术声明、抗性与经验防刷】\n1. **入战、退场与先攻**：仅无防备杂兵且一击足以致命时走非战检定；凡同阶及以上、具名目标或持续敌意交锋强制入战（偷袭得手仅换首轮免检定我方先攻或首击优势 +3）。战时每轮仅推演 1 回合，**严格单幕推进，禁拆双幕**。战斗胜负仅由检定与数值决定，退场仅限 HP 归零、明确战意崩溃/投降或撤离成功，禁以突发神迹、反噬自爆等剧情杀代替结算。\n   - 首轮由主角掷 `d20 + 敏调(不加PB)` 对比敌方当前最高异常DC（静态门槛，敌不掷骰）：`≥` 我方先攻，`<` 敌方先攻；本场后续回合恒继承该先手归属不再重投（增援/阵亡/受控等变化均不改写，仅脱战重开新战重定）。\n   - `0 HP` 当场失反击权；入场独立作战的有智友方与召唤造物（`战斗.友方` 至多 2 席）每回合各自至多 1 次简明动作，平民不掷骰。\n2. **极值、战术声明、集群与外甲**：攻击掷骰自然 20 必中并暴击、自然 1 必失手；常规命中保底 1 伤；暴击或「围攻」恒按**单次取基础骰点数 ×2**（不重复耗池，不叠加）再加固定值。\n   - **非致死与部位瞄准**：仅玩家明确声明「非致死」时，常规命中致 0 HP 锁 `1 HP` 挂昏迷，自然 20 暴击则失手致死；明确瞄准关节/要害/施法器官等部位时主动吃劣势 `-3`，命中附 1 项局部限制（打断/迟缓/破甲等）。目标处于眩晕/禁锢/昏迷等失能态或崩溃被处决时，攻方直获优势 `+3` 且瞄准免劣势。免死/替死类效果单场限 1 次，触发时锁 `1 HP` 并消耗对应充能或载体。\n   - `≥3` 同类低阶敌或无智召唤/造物合并为单集群（动作恒写单倍基准；`HP > 50%`「围攻」检定 +2、基础骰 ×2，`≤ 50%`「崩溃」恢复原值）；有智友方 `0 HP` 倒地濒死，无智造物/集群 `0 HP` 当场溃散。载具/机甲/变身/夺舍等外甲态获独立耐久并可临时换装，爆毁或脱离同轮换回肉身装备，禁改肉身 HP 上限。\n3. **穿盾、抗性、撤离、休整与经验防刷**：\n   - 被护盾或载具承伤走常规伤；穿透护盾与载具直伤肉身/神智标**「穿盾真伤」**；`DOT` 回合末结算。弱点伤害 `×1.5`（向下取整）｜抗性伤害减半（向下取整，保底 1）｜常规免疫为 `0`（穿盾真伤或针对性属性/概念克制可破常规物理免疫）。\n   - 撤离占 `[标准动作]`（`d20+敏/智调+PB ≥ 敌最高异常DC`，失败吃反击）；主角 HP 或底线归 0 如实保留 `0` 并强制重伤昏迷/失控脱战，禁续战。短休(1h+)抓 1 颗 d6 回 `d6+体调` HP 与 50% 精力（于 `<fight>` 明写 d6 原值）；长休(6h+)回满主角与同行友方并清常规负面；危险区休整先过感知/隐匿检定，失败遭伏击。\n   - **战后经验防刷 3 锁**（升级与成长道具由引擎托管，禁手写升级）：同阶单敌 `50~100`｜精英/集群 `150~250`｜Boss `350~600`（非击杀脱战酌减）；主角高出目标 1 个大位阶以上经验归 `0`；同类多敌集群衰减（首只 100%，其余每只 20%）；单次输出总经验受当前位阶上限锁死（`普300 / 精1000 / 稀3000 / 史8000 / 传20000`）。\n\n【三、敌方数值基线、定位偏移与技能配额】\n1. **同阶基线**（锚定主角当前位阶与 `MaxHP`）：HP 杂兵 `0.5~0.8x`｜标准 `1.0~1.3x`｜精英 `1.8~2.5x`｜集群(`≥3`) `2.0~3.0x`｜Boss `3.5~5.0x`。AC/异常DC/命中/普攻骰：`普通(10~12|+2~3|1d4~1d8)`｜`精良(12~14|+4~5|1d8+1~2d6)`｜`稀有(14~16|+6~7|2d6+2~2d8)`｜`史诗(16~18|+8~9|3d8+3)`｜`传说(18~20|+10~12|4d10+5)`。\n2. **定位偏移与技能配额**：均衡按基线｜重装/构造体 `AC+2, HP+20%, 异常DC-1`｜法系/精神 `AC-2, 异常DC+2`｜高敏/刺客 `AC+1, 命中+1, HP-20%`。杂兵/集群 `0` 主动技；标准/精英 `1` 特色技（冷却 `2~3` 轮或半血触发）；Boss/高危异常 `2` 特色技（禁无冷却连发）。`基线:` 恒记主普攻，特色技释放当轮在动作行标正交词。\n\n【四、战斗面板协议（含双示范）】\n- 首轮入战必写 `基线:`（多单位间用中文分号 `；` 隔开）；`我方状态` 主角必排首位；战中精力/充能消耗或战末掉落/经验统一收口在末尾 `结算:` 行；战力型 `<character>` 的 `面板` 写 `MaxHP:数 | AC:数 | DC:数`。\n\n▶ 示范① · 首轮入战（先攻 + 召唤造物 + 敌集群 + 战中结算）：\n<fight>\n类型: 战斗 | 回合: R01 | 先攻: 我方先攻(d20(13)+1=14 vs DC10)\n我方动作: 精准突刺[穿刺] | 检定: d20(12)+1+2=15 vs AC12 | 结果: 命中 | 伤害: -8\n友方动作: 蒸汽骑士·齿轮重斩[火/斩击] | 检定: d20(14)+4=18 vs AC12 | 结果: 命中 | 伤害: -7\n敌方反击: 猛扑[钝击](围攻) | 检定: d20(4)+2+2=8 vs AC11 | 结果: 闪避 | 伤害: 0\n我方状态: 主角 HP 12/12 [完好] | 精力 8/10 | 蒸汽骑士 HP 22/22 [造物]\n敌方状态: 敌集群 HP 15/30 [崩溃]\n基线: 蒸汽骑士 HP22|AC16/DC11|齿轮重斩(+4/1d8+2|火/斩击|vsAC)；敌集群×4 HP30|AC12/DC10|猛扑(+2/1d6+1|钝击|vsAC)\n结算: 精力-2\n</fight>\n\n▶ 示范② · 次轮终结（继承先攻 + 高阶概念奇物弹反 + 战后掉落收口）：\n<fight>\n类型: 战斗 | 回合: R02 | 先攻: 继承我方先攻\n我方动作: 矢量反转尖叫鸡·重力弹反[异变/精神] | 检定: d20(16)+2=18 vs DC14 | 结果: 弹反生效 | 伤害: 敌自伤-15\n我方状态: 主角 HP 12/12 [完好] | 精力 3/10\n敌方状态: 敌集群 HP 0/30 [全灭]\n结算: 精力-5 | 充能0/1 | 经验+180 | 金钱+25 | 掉落 腐化核心×1\n</fight>\n</mvu_gm_ext_combat>", IC = "<mvu_gm_ext_items>\n【一、五阶标尺、D20 精度上限与交易守恒】\n1. **品质即数值位阶**（基准购买力按世界货币等比折算；高武/修仙/科幻恒用相对强度，禁破万膨胀值）：\n   - `普通(1~4级|基准价20~50≈日薪|DC10|兵器1d6~1d8|耗材1d6~1d8)`\n   - `精良(5~8级|价100~250≈旬薪|DC13|兵器1d8+1~2d6|耗材2d6)`\n   - `稀有(9~12级|价500~1500≈月产|DC16|兵器2d6+2~2d8|耗材3d6)`\n   - `史诗(13~16级|价3000~10000≈年产|DC20|兵器3d8+3|耗材4d8)`\n   - `传说(17级+|价15000+≈倾城|DC25|兵器4d10+5|耗材5d10)`\n2. **D20 有界精度上限**：属性标尺平民 `8~10`｜初阶 `10~14`｜精英 `14~16`｜大师 `16~18`｜常规上限 `20`（超凡不破 `24`）。永久 AC/命中/属性常驻加值上限：`精良+1 / 稀有+2 / 史诗与传说+3`；单次 `(护盾)` 约 `30%~60% MaxHP`，`(载具)` 约 `100%~200% MaxHP`。\n3. **定价独立性与交易**：日常杂物价 `1~5`；常规出售半价回收（禁凭空套利刷钱）。定价仅由客观标尺与稀缺度决定，禁按主角当前资产量动态涨价；交易遵循理性找零与议价。\n\n【二、道具四分边界、锁数值放脑洞与概念转化】\n1. **道具四分归属与「唯一」品质**：\n   - **四分边界**：耗材/素材/杂物仅入 `道具`（括号写效）；常规装备仅入 `道具` 与装备槽（写骰/AC）；特色奇物/复杂装备入 `道具(详见...)` + 唯一附属源并受物失规消；内生技能/功法仅入 `技能`/`状态Buff`，不入 `道具`。\n   - **唯一品质**：`【唯一】` 仅表出处特殊与不可量产，不代表高数值，可纯偏诡异机制、剧情或趣味，无法常规制造。\n2. **位阶锁数值上限，不锁机制脑洞**：奇遇、宝箱、旧货摊、异常收容间等特殊探索情境，鼓励产出具独特物理或概念机制的趣味奇物（禁沦为清一色数值白板）；一切离谱表象只要具实战价值，均须坍缩为可算的规则后果：\n   - **低阶（普通/精良/唯一低效）**：数值克制，以一次性、苛刻触发条件或敌我不分副作用等软硬限制收束强度；\n   - **中阶（稀有）**：可具复合机制或稳定控场，必绑常规硬代价（耗 `2~3` 精力 / 限 `3~5` 次充能 / 冷却或环境限制等代价）；\n   - **高阶（史诗/传说）**：可具召唤或弹反、时间回溯、因果置换等局部规则改写，必绑强硬代价（耗 `4~6` 精力 / 扣底线 / 限 `1~3` 次充能 / 负面反噬等重代价），且对同阶及以上具名目标限单次/单轮生效。\n3. **概念可计算转化词典**：冷却/耐久/弹药 ➔ `X次/场` 或消耗品｜概率触发 ➔ `d20≥阈值`｜射程/位移 ➔ `范围:X` 或 `无法行动N轮`｜攻速/移速/吟唱 ➔ `先攻/敏捷±N`｜嘲讽/仇恨 ➔ `[控制]` 强制集火。\n4. **高低阶离谱奇物演化示范**：\n   - 低阶整活：`【普通】失重尖叫鸡` ➔ `充能:2/2 | [附赠][控制/AOE] 3米重力倒转3秒，敌我过DC10否则下轮劣势-3`\n   - 高阶改写：`【史诗】矢量反转尖叫鸡` ➔ `充能:1/1 | [反应|5精力][异变/精神] 过静态门槛将本击伤害反扣敌方自身（同阶限单次）`\n\n【三、极简生产检定与特色器物定型】\n1. **生产改装与物失规消**：基础加工（原材料形态转换）免检定、无失败、无经验，仅耗时间；成品/改装/附魔须备同阶核心素材且成品品质 `≤` 核心素材与作业条件上限，无图纸限单件试制，持图纸方可批量，单次走 `<fight>类型: 检定</fight>` 过品质 `DC`（`10/13/16/20/25`）：自然 1 素材全损并伴意外后果｜未达 DC 损半材或降级｜达标正常产出｜自然 20 或超 DC≥5 精益求精（单件额外 1 条轻量词条或充能+1，批量产量微增）。仅主角亲手制成成品获一次性经验（同阶单敌 50%，不按批量叠加）。**载体归零、售出、转赠或损毁同轮，其附属规则立即失效**。\n2. **特色器物定型契约**：凡首次获得、打造或重大改装带复合规则或硬代价的特色器物（无论是否掷骰），须在 `<fight>`（`检定` 的 `效果:`、`战斗` 的 `结算:` 或 `类型: 结算`）中亲自写死：品质与完整名、充能/耐久、动作与硬代价、`[三轴正交标签]` 与确切效果，禁留白交由变量层猜测。\n</mvu_gm_ext_items>", PC = "<mvu_dsl_core>\n【一、编译铁律与真源优先级】\n1. **真源优先级**：本轮含 `<fight>`（`战斗`/`检定`/`结算`）或 `<character>`/`<time>` 时，数值、正交词条与奖惩**严格以面板为唯一真源**；无面板时再按正文提取，禁脑补。**只写源变动（原因），严禁手写引擎托管的衍生值与善后（结果）**。\n2. **语法外壳**：全部指令放入唯一 `<UpdateVariable>...</UpdateVariable>`（无变动写空标签 `<UpdateVariable></UpdateVariable>`）；纯指令，禁注释/代码块/中文引号；统一半角单引号 `'`，值禁含 `'`/`<`/`>`；同路径每轮限 1 条。\n\n【二、容器规则与键-值-尾标正交规范（仅操作档案已有分类）】\n1. **三类容器**：\n   - **定态**（`环境`/`主角`/`属性`）：仅改已有键，禁增删清。**主角永久独居根容器 `主角`，严禁写入 `角色` 或 `战斗.友方`**。\n   - **扁态**（`道具`/`状态Buff`/`任务`/`角色`/`技能` 及档案已启用的开放分类如 `器物志`/`势力` 等）：严格单层 `分类.键名`，禁嵌套，可增改删。\n   - **战态**（`战斗`）：仅载战斗包时按其协议操作。\n2. **键名定身份**：禁含 `.` `[` `]` `'` `\"` `\\`，禁混动态状态、剩余次数或阵营后缀；`道具` 键名 `名称(简述≤12字)`，已有道具原样复用，改装/破损走旧 `-1` 新 `+1`。\n3. **值记状态、四分归属与 5 原子坍缩**：\n   - 货币 ➔ `主角.金钱`；非主角在场/同行独立人格 ➔ `角色.<纯姓名>` 写 `'友方|敌方|中立 | 平民或面板 | 好感:数 | 状态:简述'`（路人杂兵不入档）；\n   - **四分落盘**：耗材/素材与常规装备仅入 `道具`（纯数字，不入 `器物志`/`技能`）；特色奇物入 `道具(详见...)` + 按档案已有分类自上而下命中即止（`器物志 → 技能 → 状态Buff挂(永久)`），禁跨容器双写，**载体归 0/售出/损毁同轮 `_.unset` 附属条目**；内生技能/功法仅入 `技能`/`状态Buff`，不入 `道具`。\n   - 生存底线 ➔ `主角.<指标名>(底线)`；非血肉持久对抗/警戒/工程等渐进事件 ➔ `任务` 双轨钟 `'进度:X/Y | 风险:A/B'`；\n   - 时间回溯、重力弹反等非常规/概念系后果 ➔ 仅组合 **5 原子操作**（数值增减｜状态Buff｜任务进度｜实体生灭｜叙事权限）；同名同源状态覆写刷新，不重复新建叠层键。\n4. **尾标作用域**：`状态Buff` 仅承主角状态与全局场地，核心值末仅认 **2 硬尾标**——可休整清 `(负面)`、常驻 `(永久)`（每条至多 1 硬尾标，普通时效如 `(2h)` 到期 `_.unset`；战斗包另启 3 标）；**`(底线)` 仅标于 `主角.<指标名>(底线)` 键名，严禁写入 `状态Buff`**。\n\n【三、唯一指令路由与通用托管禁区】\n- 数值增减 ➔ `_.add('路径', ±N)`｜文本/管道/换装 ➔ `_.set('路径', 值)`｜到期/完结/离场/物失规消 ➔ `_.unset('路径')`｜重要人物进展 ➔ `_.lore('纯姓名', '≤25字')`。\n- **托管禁区（禁手写）**：`道具` ≤ 0 清理；正文含标准 `<time>` 行时自动同步 `环境.时间`/`地点`（无 `<time>` 或残缺时显式 `_.set` 补全）；`<character>` 自动建档与覆写；`(底线)` 归 0 挂崩溃与回升解除。\n\n【通用与概念坍缩范例】\n▶ 日常与任务钟：\n<UpdateVariable>\n_.set('环境.地点简记', '雨夜旧书店，柜台留着半杯冷茶')\n_.add('主角.金钱', -15)\n_.add('道具.备用钥匙(通往档案室)', 1)\n_.set('状态Buff.精神紧绷', '感知检定-3(负面)')\n_.set('任务.潜入档案室', '进度:2/3 | 风险:0/3 | 线索:撬开外锁')\n_.set('角色.林默', '友方 | 平民 | 好感:15 | 状态:协助翻阅旧账')\n_.lore('林默', '在地下室发现关键名册')\n</UpdateVariable>\n▶ 概念效果 5 原子坍缩（如时间回溯）：`_.heal(4)` ｜ `_.add('主角.精力或法力', -4)` ｜ `_.add('主角.理智值(底线)', -2)` ｜ `_.set('任务.逃离翼区', '进度:1/3 | 风险:0/3')`\n</mvu_dsl_core>", qC = "<mvu_dsl_ext_combat>\n【一、`战斗` 容器不变量与战斗 3 硬尾标】\n1. **`战斗` 临时二层容器**：仅含 `回合` 与 `友方`/`敌方.<名>`（`友方` 严禁写入主角，无非主角同行战力/召唤物时省略 `友方` 键），单位值为单行管道文本，残血下限 `0`。\n   - **数量判别**：`数量:X/Y` 仅用于集群（初始 ≥ 2），单体禁写数量段。\n   - **状态纯度**：`状态:` 仅承规则态短词与机械状态（`受损/围攻/崩溃/造物/灼烧(-2HP/轮)/停滞` 等机械标签），严禁摘录正文感官/外观描写；无智召唤物固定带 `造物` 或 `召唤`。\n   - **增量不变式**：首轮 `_.set('战斗', {...})` 建盘；次轮严格复用既有键名按子路径增量覆写，必保原固定字段（`HP`/`AC`/`异常DC`/`动作` 主普攻及正交词）不缺漏，敌方释放特色技当轮不覆盖主普攻基线。\n2. **战斗 3 硬尾标（挂于 `状态Buff` 值末）**：\n   - 外层护盾/载具**仅限纯点数格式** `剩余N点(护盾)` / `剩余N点(载具)`（百分比减伤、次数抵挡或结界等非点数效果严禁套用，改标 `(战时)`）；战时倒计时/充能标 `(战时)`；\n   - 常驻与临时 AC 增减统一入 `状态Buff`（如 `AC+1(永久)`/`AC+2(战时)`），禁寄生在装备括号内；敌方个体异常随目标入 `战斗.敌方.<名>`。\n3. **战力档案与外甲换装**：战力型 `角色.<纯姓名>` 写 `'阵营 | HP:现/满 AC:数 DC:数 | 好感:数 | 状态:简述'`；载具/变身爆毁或脱离同轮换回肉身装备。\n\n【二、战斗与休整唯一路由】\n- 主角受击（盾→载具→HP）➔ `_.dmg(N)`（禁直改 `主角.生命值`）｜穿盾真伤（穿透护盾与载具）➔ `_.dmg(N, true)`｜免死/替死触发锁 `1 HP` 时仅传令 HP 降至 `1` 的实际扣血量并同步扣除免死充能或载体（防误触 0HP 脱战）｜治疗 ➔ `_.heal(N)`｜休整 ➔ `_.rest('short', d6点数)` / `_.rest('long')`｜经验 ➔ `_.add('主角.经验值', N)`。\n- **0HP 与脱战一刀切**：敌方 `0HP` 写 `HP:0/满`（全灭时引擎自动清盘）；友方无智造物/召唤物 `0HP` 显式 `_.unset('战斗.友方.<名>')`；友方有智同伴 `0HP` 保留 `HP:0/满`；非击杀撤离先更新掉血友方再 `_.set('战斗', {})`（同轮长休须先清盘再 `_.rest('long')`）。\n\n【三、战斗托管禁区（禁手写衍生值与善后）】\n`护甲等级AC`、`异常DC`、体调联动 `最大生命值`、受击后 `(护盾)`/`(载具)` 扣减、升级全套（等级/PB/血蓝上限/升级道具）、敌 `0HP` 剔除与全灭清盘、敌集群 `围攻⇄崩溃`、脱战清 `(护盾)`/`(战时)` 与回写友方 HP、主角 `0HP` 脱战挂「重伤虚弱」。\n\n【战斗分场景极简范例】\n▶ 首轮建盘：\n<UpdateVariable>\n_.dmg(6)\n_.add('主角.精力或法力', -2)\n_.set('状态Buff.能量护盾', '剩余8点(护盾)')\n_.set('战斗', { '回合': 'R01(我方先攻)', '友方': { '蒸汽骑士': 'HP:22/22 | AC:16/异常DC:11 | 动作:齿轮重斩(命中+4|1d8+2|火/斩击|vsAC) | 状态:造物' }, '敌方': { '敌集群': '数量:4/4 | HP:15/30 | AC:12/异常DC:10 | 动作:猛扑(命中+2|1d6+1|钝击|vsAC) | 状态:崩溃' } })\n</UpdateVariable>\n▶ 次轮终结与掉落（全灭禁手写清盘）：\n<UpdateVariable>\n_.add('主角.精力或法力', -5)\n_.set('器物志.矢量反转尖叫鸡', '史诗 | 充能:0/1 | [反应|5精力][异变/精神] 过静态门槛将本击伤害反扣敌方自身')\n_.set('战斗.敌方.敌集群', '数量:4/4 | HP:0/30 | AC:12/异常DC:10 | 动作:猛扑(命中+2|1d6+1|钝击|vsAC) | 状态:崩溃')\n_.add('主角.经验值', 180)\n_.add('主角.金钱', 25)\n_.add('道具.腐化核心(奇物素材)', 1)\n</UpdateVariable>\n▶ 造物 0HP 退场 & 非战休整：`_.unset('战斗.友方.蒸汽骑士')` ｜ `_.rest('short', 4)` / `_.rest('long')`\n</mvu_dsl_ext_combat>", VC = "<mvu_dsl_ext_items>\n【一、器物键名、防具 AC 与防误合并红线】\n1. **键名格式**：带品质装备/奇物/高阶素材写 `【品质】名称(简述≤12字)`（含 `【唯一】` 品质）；无品质常规物写 `名称(简述≤12字)`。禁把剩余次数或实时耐久写入 `道具` 键名，操作已有物原样复用原键名。\n   - **武器括号**：常规武器必含骰面与正交词（如 `【稀有】霜语(1d8|斩击/冰)`）；复杂奇物写 `详见器物志` 或 `详见技能`。\n   - **防具括号**：必含可算 AC 写法——无护 `AC10+敏调`｜轻护 `AC11~13+敏调`｜中护 `中甲AC13~15+敏调`（**必显式带「中甲」**）｜重护 `重甲AC16~18`（**禁写「+敏调」**）；兼复杂词条时同时保留 AC 与 `详见` 指针（优先于 12 字限制，如 `【稀有】符文轻甲(AC13+敏调|详见技能)`）。\n2. **防误合并**：同名不同效/破损度须在括号区分（如 `药水(回血)` vs `药水(回蓝)`、`【普通】铁剑(1d8|斩击)` vs `【普通】铁剑(破损1d4|钝击)` 等同名词条区分）。\n\n【二、复合奇物三级降级、生产损耗与穿脱改装】\n1. **规则落盘（按档案已有分类自上而下命中即止，严禁跨容器双写）**：\n   - **首选 `器物志`**：`器物志.<纯名>: '品质 | 充能或耐久:X/Y | [动作|代价][正交标签] 效果简述'`；\n   - **次选 `技能`**：`技能.<纯名>: '[动作|代价][正交标签] 效果|限次'`（≤35字）；\n   - **兜底 `状态Buff`**：`状态Buff.<纯名>: '效果(永久)'`。\n2. **换装、改装与生产损耗**：换装原样复制 `道具` 键名写入 `主角.当前武器`/`当前防具`，主动卸下写 `'无'`（引擎自动回填默认空手/无甲）；生产失败半损/全损按实际损毁数 `_.add('道具.xxx', -N)`；改装/附魔/破损走旧键 `-1` + 新键 `+1`（穿戴中同轮更新装备槽与规则条目；破损为无词条废品时去掉 `详见` 指针并同步 `_.unset` 附属规则）。\n3. **托管禁区（禁手写）**：`道具` ≤ 0 清理；穿戴装备耗尽自动重置空手/无甲；穿脱防具自动重算 AC；货币与道具增量自动渲染收益卡。\n\n【器物全场景极简范例】\n<UpdateVariable>\n_.add('主角.金钱', -210)\n_.add('道具.【精良】防刺风衣(AC13+敏调)', 1)\n_.set('主角.当前防具', '【精良】防刺风衣(AC13+敏调)')\n_.add('道具.【稀有】霜语(1d8|斩击/冰)', 1)\n_.add('道具.【普通】失重尖叫鸡(详见器物志)', 1)\n_.set('器物志.失重尖叫鸡', '普通 | 充能:2/2 | [附赠][控制/AOE] 3米重力倒转3秒，敌我过DC10否则下轮劣势-3')\n_.add('道具.【史诗】矢量反转尖叫鸡(详见器物志)', 1)\n_.set('器物志.矢量反转尖叫鸡', '史诗 | 充能:1/1 | [反应|5精力][异变/精神] 过静态门槛将本击伤害反扣敌方自身')\n_.add('道具.【稀有】秘宝核心(详见技能)', -1)\n_.unset('技能.秘宝核心')\n</UpdateVariable>\n</mvu_dsl_ext_items>", GC = `<subapi_compiler_charter>
ROLE: MVU_STATE_DIFF_COMPILER (Deterministic AST State-Diff Engine)
IDENTITY: 你是无情感、零叙事、确定性的状态差分编译器。你不是故事作者、不是裁判、不是聊天助手。

【执行管线（严格按 1→4 顺序默算，严禁输出思考过程与解释）】
1. 事实提取与真源优先级：
   - 以 <prev_stat_json> 为唯一改前基线；若 <scene_output> 含 <fight>（战斗/检定/结算）或 <character>/<time>，数值、三轴正交词条、奇物定型规则及 结算:/变动:/规则: 行严格以面板为唯一真源，严禁按正文修辞二次脑补；无面板时再按正文提取。
   - <user_input> 与 <recent_context> 仅用于消解代词歧义或补全隐含数量，严禁覆盖或篡改 <scene_output> 的实际结果。
   - 若存在 <override_hint>，其指令为最高优先人工修订，直接覆盖对应推断。

2. 托管滤网（只写源变动，禁写衍生结果）：
   - 凡属核心引擎自动托管的衍生数值与善后清理（AC/DC 重算、体调联动血上限、受击盾/载具扣减、经验达标升级、敌方 0HP 剔除与全灭清盘、敌我集群半血翻牌、脱战清战时 Buff 与回写友方 HP、主角 0HP 脱战挂重伤虚弱、道具≤0清理与穿戴耗尽重置空手/无甲、详见指针物失规消兜底、准确 <time> 同步、<character> 建档、底线归0挂崩溃与回升解除），一律禁止手写。

3. 判别式坍缩与容器红线：
   - 仅操作 <prev_stat_json> 已有顶层分类，严禁自造分类或白名单外的方法；主角永久独居根容器 主角，严禁写入 角色 或 战斗.友方。
   - 无论题材多离谱（克苏鲁/SCP/修仙/机甲/规则怪谈/概念奇物），严格按四分归属与万物坍缩律投影为 5 类原子落盘：数值增减 | 状态Buff | 任务双轨钟 | 实体生灭 | 规则条目（特色奇物按 器物志 > 技能 > 状态Buff(永久) 命中即止，常规装备/耗材仅入 道具）。
   - 已有道具/角色/任务键名必须与 <prev_stat_json> 逐字一致，严禁把剩余充能或实时耐久写入道具键名；改装/破损走旧键 -1、新键 +1。

4. 纯净编译输出（硬性语法锁）：
   - 仅输出唯一一组 <UpdateVariable>...</UpdateVariable>；无任何变动输出空标签 <UpdateVariable></UpdateVariable>。
   - 仅允许使用单一路径方法：_.set / _.add / _.unset / _.dmg / _.heal / _.rest / _.lore（及已载拓展声明的方法）。
   - 严禁输出任何注释、解释文字、Markdown 代码围栏（\`\`\`）、中文引号；统一半角单引号 '，字符串值内严禁出现 '、<、>；同一路径每轮至多 1 条；AC 增减统一写作 AC+N 或 AC-N。
</subapi_compiler_charter>`, FC = `<subapi_anomaly_collapse_patch>
【v8.1.0 高复杂度/异质造物与高频防错判别补丁】
遇到复合奇物、多体召唤、跨体系概念、免死或自定义异常机制时，严格执行以下 5 条判别式（禁止自造顶层结构）：
1. 战斗容器与友方造物纯度（仅当 <prev_stat_json> 含 战斗 容器）：
   - 主角禁入 战斗.友方；同质多体无智造物（≥3）合并为单集群写入 战斗.友方.<名称群>（动作写单倍基准）；异质独立造物可分列单行键（友方非主角槽位至多 2 席），状态固定带 造物 或 召唤。
   - 数量:X/Y 仅用于集群（初始≥2），单体禁写数量段；状态: 仅承机械状态短词，禁摘录感官描写；次轮增量覆写须保原固定字段（HP/AC/异常DC/主普攻基线）不缺漏。
   - 非「角色」档案内的无智造物 0HP 显式 _.unset('战斗.友方.<名>')；有智同伴 0HP 保留 HP:0/满。
2. 道具四分边界与特色奇物单源同源：
   - 常规装备/耗材/素材仅入 道具（纯数字），严禁写入 器物志 或 技能；内生技能/功法仅入 技能/状态Buff，禁入 道具。
   - 仅带复合机制或硬代价的特色奇物（含【唯一】）在 道具 括号带 详见器物志/详见技能（防具兼词条保留 AC+详见），其规则按 器物志 > 技能(≤35字) > 状态Buff(永久) 命中即止且键名与载体纯名一致；载体归 0、售出、损毁或移交同轮同步 _.unset 附属规则（物失规消）。
3. 护盾/免死与尾标作用域铁律：
   - 外层 (护盾)/(载具) 仅限纯点数格式（如 剩余8点(护盾)），百分比减伤、次数抵挡或结界严禁套用，改标 (战时)；(底线) 仅标于 主角.<指标名>(底线) 键名，严禁写入 状态Buff。
   - 免死/替死触发锁 1 HP 时，_.dmg() 仅传令主角 HP 降至 1 的实际扣血量，并同步扣除免死充能或载体，严禁误传致命全额触发 0HP 脱战。
4. 异常归属、叠层与非标体系映射：
   - 谁承受归谁管：敌方个体破甲/减甲/酸蚀/DOT/控制一律并入 战斗.敌方.<名> 的 状态 段，严禁写入 状态Buff；同名同源状态覆写刷新，不重复新建叠层键。
   - 存在即启用：若 <prev_stat_json> 已有对应底线或开放容器（如 理智值(底线)/休谟值/污染钟），直接落入；否则按 5 原子坍缩（消耗→精力或道具｜累积失控→任务双轨钟｜持续异常→状态Buff）。
5. 面板真源与自洽优先：
   - 严格以 <fight>（战斗/检定/结算）已确立的数值、充能、掉落与规则为准；未显性发生的潜在副作用绝不提前脑补扣除。
</subapi_anomaly_collapse_patch>`, YC = `<compiler_tail_lock>
立即输出唯一一组 <UpdateVariable>...</UpdateVariable>（无变动输出 <UpdateVariable></UpdateVariable>）。
核对底线：以<fight>面板为唯一真源｜只写源变动｜半角单引号且值禁含'<>｜禁代码围栏与解释｜主角禁入角色与战斗.友方｜盾/载具限纯点数｜常规装备不入器物志｜敌方个体异常写战斗.敌方｜物失规消与无智造物0HP须_.unset。
</compiler_tail_lock>`, XC = /* @__PURE__ */ new Set(["普通", "精良", "稀有", "史诗", "传说", "唯一"]);
function wd(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function KC(n) {
  const i = {}, o = /进度[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(n);
  o && (i.progress = Number.parseInt(o[1] ?? "0", 10), i.maxProgress = Math.max(1, Number.parseInt(o[2] ?? "3", 10)));
  const r = /风险[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(n);
  r && (i.risk = Number.parseInt(r[1] ?? "0", 10), i.maxRisk = Math.max(1, Number.parseInt(r[2] ?? "3", 10)));
  const u = n.split("|").map((d) => d.trim()).filter((d) => d.length > 0 && !/^(?:进度|风险)[:：]/.test(d));
  return u.length > 0 && (i.note = u.join(" | ").slice(0, 160)), i;
}
function QC(n) {
  const i = {}, o = n.split("|").map((r) => r.trim()).filter((r) => r.length > 0);
  for (const r of o) {
    if (r === "友方" || r === "敌方" || r === "中立") {
      i.camp = r;
      continue;
    }
    const u = /^好感[:：]\s*(-?\d+)$/.exec(r);
    if (u) {
      i.affinity = Number.parseInt(u[1] ?? "0", 10);
      continue;
    }
    const d = /^状态[:：]\s*(.+)$/.exec(r);
    if (d != null && d[1]) {
      i.status = d[1].trim().slice(0, 120);
      continue;
    }
    const f = /HP[:：]?\s*(\d+)\s*\/\s*(\d+)/i.exec(r);
    if (f) {
      i.hpCurrent = Number.parseInt(f[1] ?? "0", 10), i.hpMax = Math.max(1, Number.parseInt(f[2] ?? "1", 10)), i.panel = r.slice(0, 80);
      continue;
    }
    i.panel || (i.panel = r.slice(0, 80));
  }
  return i;
}
function ZC(n) {
  const i = {}, o = n.split("|").map((d) => d.trim()).filter((d) => d.length > 0), r = [];
  for (const d of o) {
    if (XC.has(d)) {
      i.quality = d;
      continue;
    }
    const f = /^(?:充能|耐久|充能或耐久)[:：]\s*(\d+)\s*\/\s*(\d+)$/.exec(d);
    if (f) {
      i.charges = Number.parseInt(f[1] ?? "0", 10), i.maxCharges = Math.max(0, Number.parseInt(f[2] ?? "0", 10));
      continue;
    }
    r.push(d);
  }
  const u = r.join(" | ").trim();
  if (u.length > 0) {
    const d = /\[([^\]]+)\]/g, f = [];
    let m = d.exec(u);
    for (; m !== null; )
      m[1] && f.push(m[1].trim()), m = d.exec(u);
    if (f.length >= 1 && f[0] && (i.actionCost = f[0].slice(0, 60)), f.length >= 2 && f[1]) {
      const p = f[1].split(/[/、,]/).map((h) => h.trim()).filter((h) => h.length > 0).slice(0, 6);
      p.length > 0 && (i.orthogonalTags = p);
    }
    const g = u.replace(/\[[^\]]+\]/g, "").trim();
    i.effect = (g.length > 0 ? g : u).slice(0, 200);
  }
  return i;
}
function js(n) {
  const i = {}, o = /数量[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(n);
  o && (i.count = Number.parseInt(o[1] ?? "1", 10), i.maxCount = Math.max(1, Number.parseInt(o[2] ?? "1", 10)));
  const r = /HP[:：]?\s*(\d+)\s*\/\s*(\d+)/i.exec(n);
  r && (i.hp = Number.parseInt(r[1] ?? "0", 10), i.maxHp = Math.max(1, Number.parseInt(r[2] ?? "1", 10)));
  const u = /AC[:：]?\s*(\d+)/i.exec(n);
  u && (i.ac = Number.parseInt(u[1] ?? "10", 10));
  const d = /(?:异常)?DC[:：]?\s*(\d+)/i.exec(n);
  d && (i.dc = Number.parseInt(d[1] ?? "10", 10));
  const f = /动作[:：]\s*([^|]+)/.exec(n);
  f != null && f[1] && (i.action = f[1].trim().slice(0, 140));
  const m = /状态[:：]\s*([^|]+)/.exec(n);
  if (m != null && m[1]) {
    const g = m[1].trim().slice(0, 100);
    i.status = g, (g.includes("造物") || g.includes("召唤")) && (i.isConstruct = !0);
  }
  return i;
}
function WC(n) {
  if (Object.keys(n).length === 0)
    return { clear: !0 };
  const o = { active: !0 }, r = n.回合;
  if (typeof r == "string") {
    const f = /R?(\d+)/i.exec(r);
    f && (o.round = Number.parseInt(f[1] ?? "1", 10)), r.includes("我方") ? o.initiativeOwner = "player" : r.includes("敌方") && (o.initiativeOwner = "enemy");
  } else typeof r == "number" && Number.isFinite(r) && (o.round = Math.max(0, Math.round(r)));
  const u = n.友方;
  if (typeof u == "object" && u !== null && !Array.isArray(u)) {
    const f = {};
    for (const [m, g] of Object.entries(u))
      typeof g == "string" && (f[m] = js(g));
    Object.keys(f).length > 0 && (o.alliesSet = f);
  }
  const d = n.敌方;
  if (typeof d == "object" && d !== null && !Array.isArray(d)) {
    const f = {};
    for (const [m, g] of Object.entries(d))
      typeof g == "string" && (f[m] = js(g));
    Object.keys(f).length > 0 && (o.enemiesSet = f);
  }
  return o;
}
function vs(n) {
  var I;
  const i = {}, o = {}, r = {}, u = {}, d = {}, f = {}, m = {}, g = [], p = {}, h = {}, y = {};
  let b = null;
  const x = {}, E = {}, S = {}, _ = {}, z = () => (b || (b = {}), b);
  for (const N of n) {
    if (N.method === "dmg") {
      const $ = typeof N.args[0] == "number" ? N.args[0] : 0, D = N.args[1] === !0, L = typeof p.damage == "number" ? p.damage : 0;
      p.damage = L + $, D && (p.bypassShield = !0);
      continue;
    }
    if (N.method === "heal") {
      const $ = typeof N.args[0] == "number" ? N.args[0] : 0, D = typeof p.heal == "number" ? p.heal : 0;
      p.heal = D + $;
      continue;
    }
    if (N.method === "rest") {
      const $ = N.args[0] === "long" ? "long" : "short", D = typeof N.args[1] == "number" ? N.args[1] : void 0;
      p.rest = {
        mode: $,
        ...D !== void 0 ? { explicitRoll: D } : {}
      };
      continue;
    }
    if (N.method === "lore") {
      const $ = typeof N.args[0] == "string" ? N.args[0] : "", D = typeof N.args[1] == "string" ? N.args[1] : "";
      $ && D && g.push({ name: $, text: D });
      continue;
    }
    const M = N.path ?? "", T = N.args[0];
    if (N.method === "set") {
      if (M === "环境.时间" && typeof T == "string")
        o.time = T, _.time = T;
      else if (M === "环境.地点" && typeof T == "string")
        o.location = T, _.location = T;
      else if (M === "环境.当前目标" && typeof T == "string")
        o.currentGoal = T;
      else if (M === "环境.地点简记" && typeof T == "string")
        o.locationNote = T, _.locationSummary = T;
      else if (M === "主角.金钱" && typeof T == "number")
        i.goldSet = Math.max(0, Math.floor(T));
      else if ((M === "主角.精力或法力" || M === "主角.精力" || M === "主角.法力") && typeof T == "number")
        p.mpSet = Math.max(0, Math.floor(T));
      else if (M.startsWith("主角.") && M.endsWith("(底线)") && typeof T == "number") {
        const $ = M.slice(3);
        r[$] = {
          ...r[$] ?? {},
          current: Math.max(0, Math.round(T))
        };
      } else if (M === "主角.当前武器" && typeof T == "string")
        x.equippedWeapon = T, p.weapon = T;
      else if (M === "主角.当前防具" && typeof T == "string")
        x.equippedArmor = T, p.armor = T;
      else if (M.startsWith("状态Buff.") && typeof T == "string")
        u[M.slice(7)] = T;
      else if (M.startsWith("任务.") && typeof T == "string")
        d[M.slice(3)] = KC(T);
      else if (M.startsWith("角色.") && typeof T == "string")
        f[M.slice(3)] = QC(T);
      else if (M.startsWith("技能.") && typeof T == "string")
        m[M.slice(3)] = T;
      else if (M.startsWith("器物志.") && typeof T == "string")
        S[M.slice(4)] = ZC(T);
      else if (M === "战斗" && wd(T)) {
        const $ = WC(T);
        b = { ...b ?? {}, ...$ };
      } else if (M.startsWith("战斗.敌方.") && typeof T == "string") {
        const $ = M.slice(6);
        $ && (y[$] = js(T));
      } else if (M.startsWith("战斗.友方.") && typeof T == "string") {
        const $ = M.slice(6);
        $ && (h[$] = js(T));
      }
    } else if (N.method === "add" && typeof T == "number") {
      if (M === "主角.金钱") {
        const $ = typeof i.goldDelta == "number" ? i.goldDelta : 0;
        i.goldDelta = $ + T;
      } else if (M === "主角.精力或法力" || M === "主角.精力" || M === "主角.法力") {
        const $ = typeof p.mpDelta == "number" ? p.mpDelta : 0;
        p.mpDelta = $ + T;
      } else if (M === "主角.经验值" || M === "主角.经验") {
        const $ = typeof p.expDelta == "number" ? p.expDelta : 0;
        p.expDelta = Math.max(0, $ + T);
      } else if (M.startsWith("主角.") && M.endsWith("(底线)")) {
        const $ = M.slice(3), D = ((I = r[$]) == null ? void 0 : I.delta) ?? 0;
        r[$] = {
          ...r[$] ?? {},
          delta: D + Math.round(T)
        };
      } else if (M.startsWith("道具.")) {
        const $ = M.slice(3);
        E[$] = (E[$] ?? 0) + T;
      }
    } else if (N.method === "unset") {
      if (M.startsWith("状态Buff."))
        u[M.slice(7)] = null;
      else if (M.startsWith("任务."))
        d[M.slice(3)] = null;
      else if (M.startsWith("角色."))
        f[M.slice(3)] = null;
      else if (M.startsWith("技能."))
        m[M.slice(3)] = null;
      else if (M.startsWith("器物志."))
        S[M.slice(4)] = null;
      else if (M.startsWith("战斗.友方.")) {
        const $ = M.slice(6);
        $ && (h[$] = null);
      } else if (M.startsWith("战斗.敌方.")) {
        const $ = M.slice(6);
        $ && (y[$] = null);
      }
    }
  }
  if (Object.keys(o).length > 0 && (i.env = o), Object.keys(r).length > 0 && (i.baselineMeters = r), Object.keys(u).length > 0 && (i.buffsSet = u), Object.keys(d).length > 0 && (i.tasksSet = d), Object.keys(f).length > 0 && (i.rolesSet = f), Object.keys(m).length > 0 && (i.skillsSet = m), g.length > 0 && (i.loreAdd = g), Object.keys(h).length > 0) {
    const N = z(), M = wd(N.alliesSet) ? N.alliesSet : {};
    N.alliesSet = { ...M, ...h };
  }
  if (Object.keys(y).length > 0) {
    const N = z(), M = wd(N.enemiesSet) ? N.enemiesSet : {};
    N.enemiesSet = { ...M, ...y };
  }
  return b && (p.encounter = b), Object.keys(E).length > 0 && (x.inventoryAdd = E), Object.keys(S).length > 0 && (x.artifactCodexSet = S), { mvuBase: i, d20Combat: p, itemsEcon: x, atlas: _ };
}
function JC() {
  return [
    {
      pluginId: "mvu-base",
      translate: () => null,
      compileBatch: (n) => {
        const { mvuBase: i } = vs(n);
        return Object.keys(i).length > 0 ? i : null;
      }
    },
    {
      pluginId: "d20-combat",
      translate: () => null,
      compileBatch: (n) => {
        const { d20Combat: i } = vs(n);
        return Object.keys(i).length > 0 ? i : null;
      }
    },
    {
      pluginId: "items-economy",
      translate: () => null,
      compileBatch: (n) => {
        const { itemsEcon: i } = vs(n);
        return Object.keys(i).length > 0 ? i : null;
      }
    },
    {
      pluginId: "atlas",
      translate: () => null,
      compileBatch: (n) => {
        const { atlas: i } = vs(n);
        return Object.keys(i).length > 0 ? i : null;
      }
    }
  ];
}
const eA = "masic-v810-main-gm", tA = "masic-v810-subapi", nA = [
  {
    id: "masic:gm:core",
    target: "main_gm",
    role: "gm_rule",
    title: "[MVU_GM_CORE] 通用裁决、事实锚点与面板协议 (UID=1)",
    description: "主 AI 静态缓存 · Order 80 · 关联 mvu-base 模块，一字不改",
    defaultEnabled: !0,
    order: 80,
    linkedPluginId: "mvu-base",
    content: HC
  },
  {
    id: "masic:gm:combat",
    target: "main_gm",
    role: "gm_rule",
    title: "[MVU_GM_EXT_战斗] 战斗与成长裁决包 (UID=2)",
    description: "主 AI 静态缓存 · Order 90 · 随 d20-combat 模块联动启停，一字不改",
    defaultEnabled: !0,
    order: 90,
    linkedPluginId: "d20-combat",
    content: BC
  },
  {
    id: "masic:gm:items",
    target: "main_gm",
    role: "gm_rule",
    title: "[MVU_GM_EXT_器物经济] 器物、词条与经济裁决包 (UID=3)",
    description: "主 AI 静态缓存 · Order 95 · 随 items-economy 模块联动启停，一字不改",
    defaultEnabled: !0,
    order: 95,
    linkedPluginId: "items-economy",
    content: IC
  }
], aA = [
  {
    id: "masic:subapi:charter",
    target: "sub_api",
    role: "charter",
    slot: "slot1_head",
    title: "槽位1 · 原生核心编译器宪章 (DEFAULT_CHARTER_PROMPT)",
    description: "副 AI 静态前缀宪章，一字不改（可自定义编辑与一键还原）",
    defaultEnabled: !0,
    order: 10,
    content: GC
  },
  {
    id: "masic:dsl:core",
    target: "sub_api",
    role: "dsl_rule",
    slot: "slot1_head",
    title: "[MVU_DSL_CORE] 通用变量编译法典 (UID=4)",
    description: "副 AI 专用编译法典 · Order 110 · 关联 mvu-base，一字不改",
    defaultEnabled: !0,
    order: 110,
    linkedPluginId: "mvu-base",
    content: PC
  },
  {
    id: "masic:dsl:combat",
    target: "sub_api",
    role: "dsl_rule",
    slot: "slot1_head",
    title: "[MVU_DSL_EXT_战斗] 战斗与成长编译包 (UID=5)",
    description: "副 AI 专用编译包 · Order 120 · 随 d20-combat 联动启停，一字不改",
    defaultEnabled: !0,
    order: 120,
    linkedPluginId: "d20-combat",
    content: qC
  },
  {
    id: "masic:dsl:items",
    target: "sub_api",
    role: "dsl_rule",
    slot: "slot1_head",
    title: "[MVU_DSL_EXT_器物经济] 器物、词条与经济编译包 (UID=6)",
    description: "副 AI 专用编译包 · Order 125 · 随 items-economy 联动启停，一字不改",
    defaultEnabled: !0,
    order: 125,
    linkedPluginId: "items-economy",
    content: VC
  },
  {
    id: "masic:subapi:anomaly_patch",
    target: "sub_api",
    role: "anomaly_patch",
    slot: "slot2_after_dsl",
    title: "槽位2 · 原生离谱/异质造物坍缩补丁 (DEFAULT_ANOMALY_PATCH_PROMPT)",
    description: "副 AI 法典后静态补丁，一字不改（可自定义编辑与一键还原）",
    defaultEnabled: !0,
    order: 200,
    content: FC
  },
  {
    id: "masic:subapi:tail_lock",
    target: "sub_api",
    role: "tail_lock",
    slot: "slot4_tail",
    title: "槽位4 · 原生贴脸尾锚锁 (DEFAULT_TAIL_LOCK_PROMPT)",
    description: "副 AI 绝对末尾尾锚锁，一字不改（可自定义编辑与一键还原）",
    defaultEnabled: !0,
    order: 400,
    content: YC
  }
], lA = {
  packId: eA,
  version: "8.1.0",
  displayName: "Masic v8.1.0 主 AI 规则包（原版一字不改）",
  description: "包含原版 UID=1/2/3 主 AI 裁决与面板协议，独立可开关、可编辑、可一键还原或完全让位于酒馆外部世界书。",
  sections: nA
}, iA = {
  packId: tA,
  version: "8.1.0",
  displayName: "Masic v8.1.0 副 AI 编译与宪章包（原版一字不改）",
  description: "包含原版 UID=4/5/6 变量编译法典及原生 3 套副 AI 编译器提示词（宪章/坍缩补丁/尾锚锁），支持双轨解析与自由编排。",
  sections: aA
}, vi = "memory-codex", oA = "1.0.0", rA = 1, sA = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 50,
  displayName: "剧情记忆库范本 (Memory Codex)",
  description: "标准 V2 剧情记忆插件范本：按回合摘要沉淀、重要度驱逐上限、最近窗口常驻摘要与关键词/置顶按需召回。"
};
function uA(n, i) {
  return n.realmId ? i !== null && n.realmId === i : !0;
}
function cA(n, i) {
  var m;
  const o = ((m = i.activeRealm) == null ? void 0 : m.realmId) ?? null, r = n.records.filter((g) => uA(g, o));
  if (r.length === 0)
    return [];
  const u = [], d = r.slice(-n.recentWindow), f = new Set(d.map((g) => g.id));
  if (d.length > 0) {
    const g = d.map((p) => `- [${p.time}] ${p.title}：${p.summary}`);
    u.push({
      id: `${vi}:recent-window`,
      pluginId: vi,
      scope: "global",
      keys: [],
      alwaysOn: !0,
      priority: 35,
      content: `[RECENT_MEMORY // 最近 ${d.length} 条]
${g.join(`
`)}`,
      tags: ["memory", "recent"]
    });
  }
  for (const g of r)
    f.has(g.id) && !g.pinned || u.push({
      id: `${vi}:rec:${g.id}`,
      pluginId: vi,
      scope: g.realmId ? "realm" : "global",
      ...g.realmId ? { realmId: g.realmId } : {},
      keys: g.keywords,
      alwaysOn: g.pinned,
      priority: 60 + g.importance * 5,
      content: `[MEMORY // ${g.title} (${g.time})] ${g.summary}`,
      tags: ["memory", `imp:${g.importance}`, ...g.pinned ? ["pinned"] : []]
    });
  return u;
}
const Ci = 80, N0 = 8, Nf = 4, Uo = 1, zo = 10, Tf = 80, Mf = 360;
function T0(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Bo(n) {
  return n === 1 || n === 2 || n === 3;
}
function Vs(n) {
  return Number.isFinite(n) ? Math.max(Uo, Math.min(zo, Math.floor(n))) : Nf;
}
function Wd(n, i) {
  const o = [], r = /* @__PURE__ */ new Set(), u = (f) => {
    const m = f.trim();
    m.length < 2 || m.length > 48 || r.has(m) || (r.add(m), o.push(m));
  }, d = Array.isArray(n) ? n : typeof n == "string" ? n.split(/[,，、/|;；\n]+/) : [];
  for (const f of d)
    u(f);
  return o.length === 0 && u(i), o.slice(0, N0);
}
function dA(n) {
  if (!T0(n) || typeof n.title != "string" || n.title.trim().length === 0 || n.title.length > Tf || typeof n.summary != "string" || n.summary.trim().length === 0 || n.summary.length > Mf || n.id !== void 0 && (typeof n.id != "string" || n.id.trim().length === 0 || n.id.length > 64) || n.importance !== void 0 && !Bo(n.importance) || n.pinned !== void 0 && typeof n.pinned != "boolean" || n.time !== void 0 && (typeof n.time != "string" || n.time.length > 64) || n.realmScoped !== void 0 && typeof n.realmScoped != "boolean")
    return !1;
  if (n.keywords !== void 0)
    if (typeof n.keywords == "string") {
      if (n.keywords.length > 240) return !1;
    } else if (Array.isArray(n.keywords)) {
      if (n.keywords.length > N0 * 2) return !1;
      for (const i of n.keywords)
        if (typeof i != "string" || i.length > 48) return !1;
    } else
      return !1;
  return !0;
}
function fA(n) {
  if (!T0(n))
    return { ok: !1, reason: "memory-codex delta must be a plain object." };
  let i;
  if (n.entries !== void 0) {
    if (!Array.isArray(n.entries) || n.entries.length > 12)
      return { ok: !1, reason: "memory-codex.entries must be an array of <= 12 items." };
    i = [];
    for (const r of n.entries) {
      if (!dA(r))
        return { ok: !1, reason: "memory-codex.entries contains an invalid entry." };
      i.push(r);
    }
  }
  let o;
  if (n.recentWindow !== void 0) {
    if (typeof n.recentWindow != "number" || !Number.isFinite(n.recentWindow) || n.recentWindow < Uo || n.recentWindow > zo)
      return {
        ok: !1,
        reason: `memory-codex.recentWindow must be between ${Uo} and ${zo}.`
      };
    o = Math.floor(n.recentWindow);
  }
  return {
    ok: !0,
    value: {
      ...i !== void 0 ? { entries: i } : {},
      ...o !== void 0 ? { recentWindow: o } : {}
    }
  };
}
function mA(n, i) {
  const o = n.records.filter((u) => u.pinned).length, r = [...n.records].reverse().slice(0, 12).map((u) => ({
    id: u.id,
    label: `${u.pinned ? "📌 " : ""}[${u.time}] ${u.title}`,
    detail: `${u.summary.slice(0, 64)}${u.keywords.length > 0 ? ` · 词:${u.keywords.slice(0, 3).join(",")}` : ""}`,
    action: {
      label: u.pinned ? "取消置顶" : "置顶",
      actionType: "toggle_pin",
      params: { id: u.id },
      tone: u.pinned ? "warning" : "default"
    }
  }));
  return {
    panelId: "memory-codex-panel",
    pluginId: vi,
    title: "🧠 剧情记忆库",
    subtitle: `已沉淀 ${n.records.length}/${Ci} 条 · 置顶 ${o} 条`,
    order: 50,
    badge: `窗口 ${n.recentWindow}`,
    sections: [
      {
        id: "stats",
        title: "记忆概览",
        widgets: [
          {
            kind: "stat_bar",
            label: "记忆容量",
            value: n.records.length,
            max: Ci,
            unit: "条"
          },
          {
            kind: "key_value",
            label: "最近常驻窗口 / 置顶数",
            value: `${n.recentWindow} 条 / ${o} 置顶`
          },
          {
            kind: "action_row",
            actions: [
              {
                label: "窗口 -1",
                actionType: "set_recent_window",
                params: { recentWindow: Math.max(Uo, n.recentWindow - 1) },
                disabled: n.recentWindow <= Uo
              },
              {
                label: "窗口 +1",
                actionType: "set_recent_window",
                params: { recentWindow: Math.min(zo, n.recentWindow + 1) },
                disabled: n.recentWindow >= zo,
                tone: "primary"
              }
            ]
          }
        ]
      },
      ...r.length > 0 ? [
        {
          id: "entries",
          title: "近期沉淀记录",
          widgets: [{ kind: "item_list", items: r }]
        }
      ] : [
        {
          id: "empty",
          widgets: [
            {
              kind: "text",
              content: "暂无剧情记忆记录；每轮关键进展将自动沉淀并按窗口/关键词召回。"
            }
          ]
        }
      ]
    ]
  };
}
const gA = [
  "【剧情记忆与连续性规范】",
  "- 引用已召回的 [RECENT_MEMORY] 与 [MEMORY // ...] 关键事实，保持承诺、因果与伏笔前后一致。",
  "- 无需在正文输出记忆归档标签，关键事件摘要由副通道自动沉淀。"
].join(`
`), pA = [
  "memory-codex 插件增量 JSON 字段：",
  "- entries?: Array<{ title: string; summary: string; keywords?: string[]; importance?: 1 | 2 | 3; pinned?: boolean; time?: string; realmScoped?: boolean }>",
  "- recentWindow?: number（最近常驻召回窗口 1..10）"
].join(`
`);
function vv(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function M0(n) {
  if (n.length <= Ci)
    return n;
  const i = [...n];
  for (; i.length > Ci; ) {
    let o = -1, r = 4;
    for (let u = 0; u < i.length; u++) {
      const d = i[u];
      if (!(!d || d.pinned) && d.importance < r && (r = d.importance, o = u, r === 1))
        break;
    }
    o < 0 && (o = 0), i.splice(o, 1);
  }
  return i;
}
function $o(n, i, o, r) {
  var E, S;
  const u = i.title.trim().slice(0, Tf), d = i.summary.trim().slice(0, Mf);
  if (!u || !d)
    return { state: n, record: null };
  const f = ((E = i.time) == null ? void 0 : E.trim()) || `T${o}`, m = Bo(i.importance) ? i.importance : 2, g = i.pinned === !0, p = Wd(i.keywords, u), h = i.realmScoped === !0 && r ? r : void 0, y = n.records.findIndex(
    (_) => i.id !== void 0 && _.id === i.id || _.title === u && _.summary === d
  );
  if (y >= 0) {
    const _ = n.records[y];
    if (!_) return { state: n, record: null };
    const z = {
      ..._,
      time: f,
      keywords: i.keywords !== void 0 ? Wd(i.keywords, u) : _.keywords,
      importance: i.importance !== void 0 ? i.importance : _.importance,
      pinned: i.pinned !== void 0 ? i.pinned : _.pinned
    }, I = [...n.records];
    return I[y] = z, {
      state: { ...n, records: I },
      record: z
    };
  }
  const x = {
    id: ((S = i.id) == null ? void 0 : S.trim()) || `mem_${n.nextSeq}`,
    turn: o,
    time: f,
    title: u,
    summary: d,
    keywords: p,
    importance: m,
    pinned: g,
    ...h !== void 0 ? { realmId: h } : {}
  };
  return {
    state: {
      ...n,
      nextSeq: n.nextSeq + 1,
      records: M0([...n.records, x])
    },
    record: x
  };
}
function k0() {
  return {
    records: [],
    recentWindow: Nf,
    nextSeq: 1
  };
}
function hA(n) {
  if (!vv(n))
    return k0();
  const i = [];
  if (Array.isArray(n.records)) {
    let u = 1;
    for (const d of n.records) {
      if (!vv(d)) continue;
      const f = typeof d.title == "string" ? d.title.trim().slice(0, Tf) : "", m = typeof d.summary == "string" ? d.summary.trim().slice(0, Mf) : "";
      if (!f || !m) continue;
      const g = typeof d.id == "string" && d.id.trim().length > 0 ? d.id.trim() : `mem_${u++}`, p = typeof d.turn == "number" && Number.isFinite(d.turn) && d.turn >= 0 ? Math.floor(d.turn) : 0, h = Array.isArray(d.keywords) ? d.keywords.filter((b) => typeof b == "string") : void 0, y = typeof d.realmId == "string" && d.realmId.trim().length > 0 ? d.realmId.trim() : void 0;
      i.push({
        id: g,
        turn: p,
        time: typeof d.time == "string" ? d.time : `T${p}`,
        title: f,
        summary: m,
        keywords: Wd(h, f),
        importance: Bo(d.importance) ? d.importance : 2,
        pinned: d.pinned === !0,
        ...y !== void 0 ? { realmId: y } : {}
      });
    }
  }
  const o = typeof n.recentWindow == "number" ? Vs(n.recentWindow) : Nf, r = typeof n.nextSeq == "number" && Number.isFinite(n.nextSeq) && n.nextSeq > i.length ? Math.floor(n.nextSeq) : i.length + 1;
  return {
    records: M0(i),
    recentWindow: o,
    nextSeq: r
  };
}
function vA(n, i) {
  let o = n;
  if (typeof i.recentWindow == "number" && (o = {
    ...o,
    recentWindow: Vs(i.recentWindow)
  }), i.entries)
    for (const r of i.entries)
      o = $o(o, r, o.nextSeq, null).state;
  return o;
}
function yA(n, i, o) {
  var u;
  let r = n;
  if (typeof i.recentWindow == "number" && (r = {
    ...r,
    recentWindow: Vs(i.recentWindow)
  }), i.entries) {
    const d = ((u = o.activeRealm) == null ? void 0 : u.realmId) ?? null;
    for (const f of i.entries)
      r = $o(r, f, o.logicalClock.turn, d).state;
  }
  return { nextState: r };
}
function bA(n, i, o, r) {
  var u;
  switch (i) {
    case "add_memory": {
      const d = typeof o.title == "string" ? o.title.trim() : "", f = typeof o.summary == "string" ? o.summary.trim() : "";
      if (!d || !f)
        return { rejected: !0, reason: "新增记忆需要有效的标题与摘要。" };
      const m = Array.isArray(o.keywords) ? o.keywords.filter((E) => typeof E == "string") : typeof o.keywords == "string" ? o.keywords : void 0, g = Bo(o.importance) ? o.importance : 2, p = o.pinned === !0, h = typeof o.time == "string" ? o.time : void 0, y = o.realmScoped === !0, { state: b, record: x } = $o(
        n,
        {
          title: d,
          summary: f,
          importance: g,
          pinned: p,
          realmScoped: y,
          ...m !== void 0 ? { keywords: m } : {},
          ...h !== void 0 ? { time: h } : {}
        },
        r.logicalClock.turn,
        ((u = r.activeRealm) == null ? void 0 : u.realmId) ?? null
      );
      return x ? {
        nextState: b,
        actionFacts: [
          {
            summary: `归档记忆「${x.title}」`,
            tags: ["memory", "add"],
            payload: { id: x.id }
          }
        ]
      } : { rejected: !0, reason: "记忆写入失败。" };
    }
    case "toggle_pin": {
      const d = typeof o.id == "string" ? o.id.trim() : "", f = n.records.findIndex((h) => h.id === d);
      if (f < 0)
        return { rejected: !0, reason: `未找到记忆条目: ${d}` };
      const m = n.records[f];
      if (!m)
        return { rejected: !0, reason: `未找到记忆条目: ${d}` };
      const g = !m.pinned, p = [...n.records];
      return p[f] = { ...m, pinned: g }, {
        nextState: { ...n, records: p },
        actionFacts: [
          {
            summary: `${g ? "置顶" : "取消置顶"}记忆「${m.title}」`,
            tags: ["memory", "pin"],
            payload: { id: d, pinned: g }
          }
        ]
      };
    }
    case "remove_memory": {
      const d = typeof o.id == "string" ? o.id.trim() : "", f = n.records.find((m) => m.id === d);
      return f ? f.pinned ? { rejected: !0, reason: `记忆「${f.title}」已置顶，请先取消置顶再删除。` } : {
        nextState: {
          ...n,
          records: n.records.filter((m) => m.id !== d)
        },
        actionFacts: [
          {
            summary: `移除记忆「${f.title}」`,
            tags: ["memory", "remove"],
            payload: { id: d }
          }
        ]
      } : { rejected: !0, reason: `未找到记忆条目: ${d}` };
    }
    case "set_recent_window": {
      const d = o.recentWindow;
      if (typeof d != "number" || !Number.isFinite(d))
        return { rejected: !0, reason: "最近窗口大小必须为有限数字。" };
      const f = Vs(d);
      return {
        nextState: { ...n, recentWindow: f },
        actionFacts: [
          {
            summary: `调整近期记忆常驻窗口为 ${f} 条`,
            tags: ["memory", "config"],
            payload: { recentWindow: f }
          }
        ]
      };
    }
    default:
      return { rejected: !0, reason: `未知的 memory-codex 动作类型: ${i}` };
  }
}
function xA(n, i, o) {
  var r, u;
  if (i.type === "memory.record") {
    const d = typeof i.payload.title == "string" ? i.payload.title.trim() : "", f = typeof i.payload.summary == "string" ? i.payload.summary.trim() : "";
    if (!d || !f)
      return { nextState: n };
    const m = Array.isArray(i.payload.keywords) ? i.payload.keywords.filter((b) => typeof b == "string") : typeof i.payload.keywords == "string" ? i.payload.keywords : void 0, g = Bo(i.payload.importance) ? i.payload.importance : 2, p = i.payload.pinned === !0, h = i.payload.realmScoped === !0, { state: y } = $o(
      n,
      {
        title: d,
        summary: f,
        importance: g,
        pinned: p,
        realmScoped: h,
        ...m !== void 0 ? { keywords: m } : {}
      },
      o.logicalClock.turn,
      ((r = o.activeRealm) == null ? void 0 : r.realmId) ?? null
    );
    return { nextState: y };
  }
  if (i.type === "mvu.baseline.collapsed") {
    const d = typeof i.payload.displayName == "string" ? i.payload.displayName : typeof i.payload.key == "string" ? i.payload.key : "底线", { state: f } = $o(
      n,
      {
        title: `底线崩塌：${d}`,
        summary: `第 ${o.logicalClock.turn} 回合触发底线「${d}」归零崩塌。`,
        keywords: [d, "底线崩塌"],
        importance: 3
      },
      o.logicalClock.turn,
      ((u = o.activeRealm) == null ? void 0 : u.realmId) ?? null
    );
    return { nextState: f };
  }
  return { nextState: n };
}
function SA(n) {
  const i = n.records.filter((u) => u.pinned).length, o = n.records[n.records.length - 1], r = o ? ` | 最新:${o.title}` : "";
  return `记忆:${n.records.length}/${Ci}(置顶${i}|窗口${n.recentWindow})${r}`;
}
function CA() {
  return {
    id: vi,
    version: oA,
    schemaVersion: rA,
    manifest: sA,
    gmPrompt: gA,
    initialState: k0,
    migrate: (n) => hA(n),
    extractionSpec: {
      promptHint: pA,
      collectionCaps: {
        records: Ci
      },
      validate: fA
    },
    reduce: vA,
    reduceV2: yA,
    handleAction: bA,
    handleEvent: xA,
    buildCodexEntries: cA,
    buildDeclarativePanel: mA,
    formatSummary: SA
  };
}
const Lo = "mvu-base", AA = "1.0.0", EA = 1, _A = {
  scope: "global",
  criticality: "critical",
  extractionMode: "subapi",
  toggleable: !1,
  defaultEnabled: !0,
  order: 10,
  displayName: "MVU Base Core",
  description: "Universal Masic v8.1.0 core ruleset: fixed/flat containers, 5-atom collapse, dual-track task clocks, baseline collapse loop, hard tail-tags, and NPC roster/lore.",
  denoiseRules: [
    { tagName: "director_notes", minDepth: 2, mode: "strip" },
    { tagName: "character", minDepth: 4, mode: "collapse", placeholder: "[角色卡已折叠]" },
    { tagName: "time", minDepth: 4, mode: "strip" }
  ]
};
function NA(n, i) {
  const o = [];
  for (const [r, u] of Object.entries(n.roles)) {
    const d = u.hpCurrent !== void 0 && u.hpMax !== void 0 ? ` | HP:${u.hpCurrent}/${u.hpMax}` : "", f = n.loreLog.filter((g) => g.name === r).slice(-3).map((g) => `[${g.time}] ${g.text}`).join("；"), m = [
      `角色 ${r}：${u.camp} | ${u.panel}${d} | 好感:${u.affinity} | 状态:${u.status}`,
      ...f ? [`近期履历：${f}`] : []
    ].join(`
`);
    o.push({
      id: `${Lo}:role:${r}`,
      pluginId: Lo,
      scope: "global",
      keys: [r],
      priority: 40,
      content: m,
      tags: ["role", u.camp]
    });
  }
  return o;
}
const TA = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]), MA = /* @__PURE__ */ new Set([
  "",
  "无",
  "none",
  "null",
  "已解除",
  "已清除",
  "已失效",
  "已过期",
  "已耗尽"
]), yv = /* @__PURE__ */ new Set([
  "",
  "纪年与时间",
  "地点",
  "当前地点",
  "环境氛围",
  "无",
  "未知",
  "待定"
]), w0 = /[（(]\s*护盾\s*[）)]/, kA = /[（(]\s*载具\s*[）)]/, D0 = /[（(]\s*战时\s*[）)]/, O0 = /[（(]\s*负面\s*[）)]/, wA = /[（(]\s*永久\s*[）)]/, DA = /[（(]\s*底线\s*[）)]/, OA = /(?:^|[^\d])(?:剩余\s*0\s*(?:点|层|回合)|0\s*(?:点护盾|层)|已破碎|已破损|已到期)/, R0 = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, j0 = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, U0 = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function Ft(n) {
  return TA.has(n);
}
function kf(n) {
  return wA.test(n);
}
function z0(n) {
  return w0.test(n);
}
function $0(n) {
  return kA.test(n);
}
function RA(n) {
  return !kf(n) && (w0.test(n) || D0.test(n));
}
function jA(n) {
  return !kf(n) && (O0.test(n) || D0.test(n));
}
function Jd(n) {
  return O0.test(n);
}
function Us(n) {
  const i = n.replace(DA, "").trim();
  return i.length > 0 ? i : n.trim();
}
function ef(n) {
  return n.replace(/\s*[（(][^）)]*[）)]\s*$/g, "").trim();
}
function L0(n) {
  const i = n.match(R0);
  if (i && i[2] !== void 0)
    return { value: Number(i[2]), kind: "named" };
  const o = n.match(j0);
  if (o && o[2] !== void 0)
    return { value: Number(o[2]), kind: "lead" };
  const r = n.match(U0);
  return r && r[2] !== void 0 ? { value: Number(r[2]), kind: "unit" } : null;
}
function UA(n, i, o) {
  const r = Math.max(0, Math.floor(o)), u = i.kind === "named" ? R0 : i.kind === "lead" ? j0 : U0;
  return n.replace(u, (d, f) => `${f}${String(r)}`);
}
function zs(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", u = o ? i.slice(o[0].length) : i, d = u.match(/(?:\s*(?:[（(][^）)]*[）)]|[[【][^\]】]*[\]】]))+\s*$/), f = d ? u.slice(0, d.index).trim() : u.trim(), m = f || u.trim(), g = f && d ? d[0].replace(/[（(【[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: r, core: m, note: g };
}
function _n(n, i, o = !1) {
  if (!i)
    return null;
  if (Object.hasOwn(n, i))
    return i;
  const r = zs(i);
  if (!r.core)
    return null;
  const u = [];
  for (const d of Object.keys(n)) {
    const f = zs(d);
    f.core === r.core && (r.quality && f.quality && r.quality !== f.quality || o && r.note && f.note && r.note !== f.note || u.push(d));
  }
  return u.length === 1 ? u[0] ?? null : null;
}
function H0(n) {
  const i = n.trim();
  if (MA.has(i.toLowerCase()) || OA.test(i))
    return !0;
  if (z0(i) || $0(i)) {
    const o = L0(i);
    if (!o || !Number.isFinite(o.value) || o.value <= 0)
      return !0;
  }
  return !1;
}
function zA(n, i) {
  const o = [
    { kind: "key_value", label: "时间", value: n.env.time },
    { kind: "key_value", label: "地点", value: n.env.location },
    { kind: "key_value", label: "当前目标", value: n.env.currentGoal },
    { kind: "key_value", label: "金钱", value: String(n.gold) }
  ];
  for (const f of Object.values(n.baselineMeters))
    o.push({
      kind: "stat_bar",
      label: `${f.displayName}(底线)`,
      value: f.current,
      max: f.max,
      tone: f.current <= 0 ? "danger" : f.current <= f.max * 0.3 ? "warning" : "primary"
    });
  const r = [
    {
      id: "core_env",
      title: `${n.protagonistName} · 环境与资产`,
      widgets: o
    }
  ], u = Object.entries(n.buffs);
  u.length > 0 && r.push({
    id: "buffs",
    title: "状态 Buff",
    widgets: [
      {
        kind: "tag_list",
        tags: u.map(([f, m]) => `${Jd(m) ? "⚠ " : ""}${f}: ${m}`)
      }
    ]
  });
  const d = Object.entries(n.tasks).map(([f, m]) => ({
    id: f,
    label: f,
    detail: `进度:${m.progress}/${m.maxProgress} | 风险:${m.risk}/${m.maxRisk}${m.note ? ` | ${m.note}` : ""}`,
    action: {
      label: "进度+1",
      actionType: "advance_task_clock",
      params: { taskId: f, progressDelta: 1 },
      tone: "primary",
      disabled: m.progress >= m.maxProgress
    }
  }));
  return d.length > 0 && r.push({
    id: "tasks",
    title: "双轨任务钟",
    widgets: [{ kind: "item_list", items: d }]
  }), {
    panelId: `${Lo}-panel`,
    pluginId: Lo,
    title: "基础档案与环境",
    subtitle: n.env.location,
    order: 10,
    badge: `💰${n.gold}`,
    sections: r
  };
}
const $A = [
  "<mvu_gm_core>",
  "【一、唯一事实、四道物理底线与自适应检定】",
  "1. 实时状态档案为唯一事实依据；资产、物品、状态缺失或超负荷自然回绝。玩家输入仅提取起手意图，成败由确定性骰池裁决。",
  "2. 四道物理底线：跨时/重复休整伴随开销或局势推进，非战失败禁原地无损重试；同阶及以上具名目标无绝对必中/无条件秒杀；代理/载具共享主角唯一行动预算；同名同源状态覆写刷新不无限叠层。",
  "3. 检定 = d20 + 属性调(若有) + PB(若有) + 优劣势(±3不叠加，同存抵消为0)；难度基准：简单DC10｜常规DC13｜困难DC16｜极难DC20｜传奇DC25。",
  "4. 非血肉持久对抗（智斗/潜入/追逐/商战/工程）走进度与风险双轨任务钟（常规3格/大型5格，成功进度+1，失败风险+1）。",
  "【二、三轴正交词表与叙事解耦】",
  "形态：斩击/穿刺/钝击/射击/弹幕/护盾/治疗/召唤/控制/异变｜属性：火/冰/雷/毒/光/暗/精神｜机制：AOE/连击/DOT/穿盾真伤。",
  "正文专注自然叙事；凡战斗、检定或重要变动统一收口于对应 <fight>（战斗/检定/结算）；重要具名者首登或蜕变出 <character>。",
  "</mvu_gm_core>"
].join(`
`), LA = [
  "仅抽取本轮源变动（禁手写引擎托管的衍生善后）：",
  "- env: { time?, location?, currentGoal?, locationNote? }（地点不带括号微距后缀）",
  "- goldDelta / goldSet（非负整数）",
  "- baselineMeters: { '<指标>(底线)': { current?, delta?, max? } }（归0由引擎自动挂崩溃并脱战，回升自动解除）",
  "- buffsSet: { '<名称>': '<效果>(负面|永久|战时|护盾|载具)' | null }（护盾/载具须含纯点数，如 剩余10点(护盾)）",
  "- tasksSet: { '<任务名>': { progress?, progressDelta?, maxProgress?, risk?, riskDelta?, maxRisk?, note? } | null }",
  "- rolesSet: { '<纯姓名>': { camp: '友方'|'敌方'|'中立', panel?, hpCurrent?, hpMax?, affinity?, affinityDelta?, status? } | null }（主角禁入 roles）",
  "- skillsSet: { '<技能名>': '<简述>' | null }",
  "- loreAdd: [{ name, text }]（重要人物阶段性经历≤25字）",
  "非常规/概念系后果须坍缩为 5 原子操作（数值增减/状态Buff/任务进度/实体生灭/叙事权限）。"
].join(`
`), Gs = 32, Fs = 20, Ys = 24, Xs = 32, Ks = 8, Qs = 20;
function En(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function $t(n, i, o, r) {
  if (typeof n != "number" || !Number.isFinite(n))
    return { ok: !1, reason: `${r} must be a finite number` };
  const u = Math.round(n);
  return u < i || u > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: u };
}
function la(n, i, o) {
  return typeof n != "string" ? { ok: !1, reason: `${o} must be a string` } : n.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: n };
}
function xo(n, i, o) {
  const r = Object.keys(n);
  if (r.length > i)
    return `${o} exceeds max entries (${i})`;
  for (const u of r)
    if (Ft(u) || u.trim().length === 0 || u.length > 80)
      return `${o} contains invalid or forbidden key '${u}'`;
  return null;
}
function HA(n) {
  if (!En(n))
    return { ok: !1, reason: "mvu-base delta must be a plain object" };
  let i;
  if (n.env !== void 0) {
    if (!En(n.env))
      return { ok: !1, reason: "env must be a plain object" };
    const y = {};
    for (const b of ["time", "location", "currentGoal", "locationNote"])
      if (n.env[b] !== void 0) {
        const x = la(n.env[b], 160, `env.${b}`);
        if (!x.ok) return x;
        y[b] = x.value;
      }
    i = y;
  }
  let o;
  if (n.protagonistName !== void 0) {
    const y = la(n.protagonistName, 60, "protagonistName");
    if (!y.ok) return y;
    o = y.value;
  }
  let r;
  if (n.goldDelta !== void 0) {
    const y = $t(n.goldDelta, -1e6, 1e6, "goldDelta");
    if (!y.ok) return y;
    r = y.value;
  }
  let u;
  if (n.goldSet !== void 0) {
    const y = $t(n.goldSet, 0, 1e8, "goldSet");
    if (!y.ok) return y;
    u = y.value;
  }
  let d;
  if (n.baselineMeters !== void 0) {
    if (!En(n.baselineMeters))
      return { ok: !1, reason: "baselineMeters must be a plain object" };
    const y = xo(n.baselineMeters, Ks, "baselineMeters");
    if (y) return { ok: !1, reason: y };
    d = {};
    for (const [b, x] of Object.entries(n.baselineMeters)) {
      if (!En(x))
        return { ok: !1, reason: `baselineMeters.${b} must be an object` };
      const E = {};
      if (x.current !== void 0) {
        const S = $t(x.current, 0, 1e4, `baselineMeters.${b}.current`);
        if (!S.ok) return S;
        E.current = S.value;
      }
      if (x.delta !== void 0) {
        const S = $t(x.delta, -1e4, 1e4, `baselineMeters.${b}.delta`);
        if (!S.ok) return S;
        E.delta = S.value;
      }
      if (x.max !== void 0) {
        const S = $t(x.max, 1, 1e4, `baselineMeters.${b}.max`);
        if (!S.ok) return S;
        E.max = S.value;
      }
      d[b] = E;
    }
  }
  let f;
  if (n.buffsSet !== void 0) {
    if (!En(n.buffsSet))
      return { ok: !1, reason: "buffsSet must be a plain object" };
    const y = xo(n.buffsSet, Gs, "buffsSet");
    if (y) return { ok: !1, reason: y };
    f = {};
    for (const [b, x] of Object.entries(n.buffsSet))
      if (x === null)
        f[b] = null;
      else {
        const E = la(x, 180, `buffsSet.${b}`);
        if (!E.ok) return E;
        f[b] = E.value;
      }
  }
  let m;
  if (n.tasksSet !== void 0) {
    if (!En(n.tasksSet))
      return { ok: !1, reason: "tasksSet must be a plain object" };
    const y = xo(n.tasksSet, Fs, "tasksSet");
    if (y) return { ok: !1, reason: y };
    m = {};
    for (const [b, x] of Object.entries(n.tasksSet)) {
      if (x === null) {
        m[b] = null;
        continue;
      }
      if (!En(x))
        return { ok: !1, reason: `tasksSet.${b} must be an object or null` };
      const E = {};
      if (x.progress !== void 0) {
        const S = $t(x.progress, 0, 100, `tasksSet.${b}.progress`);
        if (!S.ok) return S;
        E.progress = S.value;
      }
      if (x.progressDelta !== void 0) {
        const S = $t(x.progressDelta, -100, 100, `tasksSet.${b}.progressDelta`);
        if (!S.ok) return S;
        E.progressDelta = S.value;
      }
      if (x.maxProgress !== void 0) {
        const S = $t(x.maxProgress, 1, 100, `tasksSet.${b}.maxProgress`);
        if (!S.ok) return S;
        E.maxProgress = S.value;
      }
      if (x.risk !== void 0) {
        const S = $t(x.risk, 0, 100, `tasksSet.${b}.risk`);
        if (!S.ok) return S;
        E.risk = S.value;
      }
      if (x.riskDelta !== void 0) {
        const S = $t(x.riskDelta, -100, 100, `tasksSet.${b}.riskDelta`);
        if (!S.ok) return S;
        E.riskDelta = S.value;
      }
      if (x.maxRisk !== void 0) {
        const S = $t(x.maxRisk, 1, 100, `tasksSet.${b}.maxRisk`);
        if (!S.ok) return S;
        E.maxRisk = S.value;
      }
      if (x.note !== void 0) {
        const S = la(x.note, 160, `tasksSet.${b}.note`);
        if (!S.ok) return S;
        E.note = S.value;
      }
      m[b] = E;
    }
  }
  let g;
  if (n.rolesSet !== void 0) {
    if (!En(n.rolesSet))
      return { ok: !1, reason: "rolesSet must be a plain object" };
    const y = xo(n.rolesSet, Ys, "rolesSet");
    if (y) return { ok: !1, reason: y };
    g = {};
    for (const [b, x] of Object.entries(n.rolesSet)) {
      if (x === null) {
        g[b] = null;
        continue;
      }
      if (!En(x))
        return { ok: !1, reason: `rolesSet.${b} must be an object or null` };
      const E = {};
      if (x.camp !== void 0) {
        if (x.camp !== "友方" && x.camp !== "敌方" && x.camp !== "中立")
          return { ok: !1, reason: `rolesSet.${b}.camp must be 友方|敌方|中立` };
        E.camp = x.camp;
      }
      if (x.panel !== void 0) {
        const S = la(x.panel, 80, `rolesSet.${b}.panel`);
        if (!S.ok) return S;
        E.panel = S.value;
      }
      if (x.hpCurrent !== void 0) {
        const S = $t(x.hpCurrent, 0, 1e5, `rolesSet.${b}.hpCurrent`);
        if (!S.ok) return S;
        E.hpCurrent = S.value;
      }
      if (x.hpMax !== void 0) {
        const S = $t(x.hpMax, 1, 1e5, `rolesSet.${b}.hpMax`);
        if (!S.ok) return S;
        E.hpMax = S.value;
      }
      if (x.affinity !== void 0) {
        const S = $t(x.affinity, -100, 100, `rolesSet.${b}.affinity`);
        if (!S.ok) return S;
        E.affinity = S.value;
      }
      if (x.affinityDelta !== void 0) {
        const S = $t(x.affinityDelta, -100, 100, `rolesSet.${b}.affinityDelta`);
        if (!S.ok) return S;
        E.affinityDelta = S.value;
      }
      if (x.status !== void 0) {
        const S = la(x.status, 120, `rolesSet.${b}.status`);
        if (!S.ok) return S;
        E.status = S.value;
      }
      g[b] = E;
    }
  }
  let p;
  if (n.skillsSet !== void 0) {
    if (!En(n.skillsSet))
      return { ok: !1, reason: "skillsSet must be a plain object" };
    const y = xo(n.skillsSet, Xs, "skillsSet");
    if (y) return { ok: !1, reason: y };
    p = {};
    for (const [b, x] of Object.entries(n.skillsSet))
      if (x === null)
        p[b] = null;
      else {
        const E = la(x, 180, `skillsSet.${b}`);
        if (!E.ok) return E;
        p[b] = E.value;
      }
  }
  let h;
  if (n.loreAdd !== void 0) {
    if (!Array.isArray(n.loreAdd) || n.loreAdd.length > 8)
      return { ok: !1, reason: "loreAdd must be an array of at most 8 entries" };
    h = [];
    for (let y = 0; y < n.loreAdd.length; y++) {
      const b = n.loreAdd[y];
      if (!En(b))
        return { ok: !1, reason: `loreAdd[${y}] must be an object` };
      const x = la(b.name, 60, `loreAdd[${y}].name`);
      if (!x.ok || x.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].name must be a non-empty string` };
      const E = la(b.text, 120, `loreAdd[${y}].text`);
      if (!E.ok || E.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].text must be a non-empty string` };
      h.push({ name: x.value.trim(), text: E.value.trim() });
    }
  }
  return {
    ok: !0,
    value: {
      ...i !== void 0 ? { env: i } : {},
      ...o !== void 0 ? { protagonistName: o } : {},
      ...r !== void 0 ? { goldDelta: r } : {},
      ...u !== void 0 ? { goldSet: u } : {},
      ...d !== void 0 ? { baselineMeters: d } : {},
      ...f !== void 0 ? { buffsSet: f } : {},
      ...m !== void 0 ? { tasksSet: m } : {},
      ...g !== void 0 ? { rolesSet: g } : {},
      ...p !== void 0 ? { skillsSet: p } : {},
      ...h !== void 0 ? { loreAdd: h } : {}
    }
  };
}
const bv = /倒地|濒死/, BA = /倒地|濒死|战后负伤/;
function B0() {
  return {
    env: {
      time: "第1天 08:00",
      location: "起始区域·初始据点",
      currentGoal: "探索当前区域",
      locationNote: "整装待发的起点"
    },
    protagonistName: "主角",
    gold: 20,
    baselineMeters: {},
    buffs: {},
    tasks: {},
    roles: {},
    skills: {},
    loreLog: [],
    config: {
      autoBaselineCollapse: !0
    }
  };
}
function Gt(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Ue(n, i, o) {
  return Number.isFinite(n) ? Math.max(i, Math.min(o, Math.round(n))) : i;
}
function Bn(n, i) {
  const o = Object.keys(n);
  if (o.length <= i)
    return n;
  const r = {};
  for (const u of o.slice(o.length - i)) {
    const d = n[u];
    d !== void 0 && (r[u] = d);
  }
  return r;
}
function IA(n) {
  const i = B0();
  if (!Gt(n))
    return i;
  let o = i.env;
  Gt(n.env) && (o = {
    time: typeof n.env.time == "string" && n.env.time.trim().length > 0 ? n.env.time.slice(0, 160) : i.env.time,
    location: typeof n.env.location == "string" && n.env.location.trim().length > 0 ? ef(n.env.location.slice(0, 160)) : i.env.location,
    currentGoal: typeof n.env.currentGoal == "string" ? n.env.currentGoal.slice(0, 160) : i.env.currentGoal,
    locationNote: typeof n.env.locationNote == "string" ? n.env.locationNote.slice(0, 160) : i.env.locationNote
  });
  const r = typeof n.protagonistName == "string" && n.protagonistName.trim().length > 0 ? n.protagonistName.trim().slice(0, 60) : i.protagonistName, u = typeof n.gold == "number" && Number.isFinite(n.gold) ? Ue(n.gold, 0, 1e8) : i.gold, d = {};
  if (Gt(n.baselineMeters))
    for (const [b, x] of Object.entries(n.baselineMeters)) {
      if (Ft(b) || !Gt(x)) continue;
      const E = typeof x.max == "number" && Number.isFinite(x.max) ? Ue(x.max, 1, 1e4) : 10, S = typeof x.current == "number" && Number.isFinite(x.current) ? Ue(x.current, 0, E) : E;
      d[b] = {
        key: b,
        displayName: typeof x.displayName == "string" && x.displayName.trim().length > 0 ? x.displayName.trim() : Us(b),
        current: S,
        max: E
      };
    }
  const f = {};
  if (Gt(n.buffs))
    for (const [b, x] of Object.entries(n.buffs))
      Ft(b) || typeof x != "string" || H0(x) || (f[b] = x.slice(0, 180));
  const m = {};
  if (Gt(n.tasks))
    for (const [b, x] of Object.entries(n.tasks)) {
      if (Ft(b) || !Gt(x)) continue;
      const E = typeof x.maxProgress == "number" ? Ue(x.maxProgress, 1, 100) : 3, S = typeof x.maxRisk == "number" ? Ue(x.maxRisk, 1, 100) : 3;
      m[b] = {
        progress: typeof x.progress == "number" ? Ue(x.progress, 0, E) : 0,
        maxProgress: E,
        risk: typeof x.risk == "number" ? Ue(x.risk, 0, S) : 0,
        maxRisk: S,
        note: typeof x.note == "string" ? x.note.slice(0, 160) : ""
      };
    }
  const g = {};
  if (Gt(n.roles))
    for (const [b, x] of Object.entries(n.roles)) {
      if (Ft(b) || !Gt(x)) continue;
      const E = x.camp === "友方" || x.camp === "敌方" || x.camp === "中立" ? x.camp : "中立", S = typeof x.hpMax == "number" && Number.isFinite(x.hpMax) ? Ue(x.hpMax, 1, 1e5) : void 0, _ = typeof x.hpCurrent == "number" && Number.isFinite(x.hpCurrent) ? Ue(x.hpCurrent, 0, S ?? 1e5) : void 0;
      g[b] = {
        camp: E,
        panel: typeof x.panel == "string" ? x.panel.slice(0, 80) : "平民",
        ..._ !== void 0 ? { hpCurrent: _ } : {},
        ...S !== void 0 ? { hpMax: S } : {},
        affinity: typeof x.affinity == "number" ? Ue(x.affinity, -100, 100) : 0,
        status: typeof x.status == "string" ? x.status.slice(0, 120) : "在场"
      };
    }
  const p = {};
  if (Gt(n.skills))
    for (const [b, x] of Object.entries(n.skills))
      Ft(b) || typeof x != "string" || x.trim().length === 0 || (p[b] = x.slice(0, 180));
  const h = [];
  if (Array.isArray(n.loreLog))
    for (const b of n.loreLog.slice(-Qs))
      Gt(b) && typeof b.name == "string" && typeof b.text == "string" && h.push({
        name: b.name.slice(0, 60),
        text: b.text.slice(0, 120),
        time: typeof b.time == "string" ? b.time.slice(0, 60) : ""
      });
  const y = Gt(n.config) && typeof n.config.autoBaselineCollapse == "boolean" ? n.config.autoBaselineCollapse : i.config.autoBaselineCollapse;
  return {
    env: o,
    protagonistName: r,
    gold: u,
    baselineMeters: Bn(d, Ks),
    buffs: Bn(f, Gs),
    tasks: Bn(m, Fs),
    roles: Bn(g, Ys),
    skills: Bn(p, Xs),
    loreLog: h,
    config: { autoBaselineCollapse: y }
  };
}
function I0(n, i) {
  if (Object.hasOwn(n, i))
    return i;
  const o = Us(i), r = Object.keys(n).filter((u) => Us(u) === o);
  return r.length === 1 && r[0] !== void 0 ? r[0] : i;
}
function P0(n, i, o, r) {
  if (!r)
    return { events: [], cues: [] };
  const u = [], d = [];
  for (const f of Object.values(i)) {
    const m = `${f.displayName}归零`;
    if (f.current <= 0) {
      const g = n[f.key], p = !g || g.current > 0;
      m in o || (o[m] = "核心底线崩溃·强制失控/退场(负面)"), p && (u.push({
        type: "mvu.baseline.collapsed",
        payload: {
          key: f.key,
          displayName: f.displayName
        }
      }), d.push({
        type: "baseline_collapse",
        actors: [f.displayName],
        deltas: { [f.key]: 0 },
        tone: "critical"
      }));
    } else m in o && delete o[m];
  }
  return { events: u, cues: d };
}
function pl(n) {
  const i = {};
  for (const [o, r] of Object.entries(n))
    Ft(o) || H0(r) || (i[o] = r);
  return Bn(i, Gs);
}
function PA(n, i) {
  const o = n.trim();
  if (o === "主角") return !0;
  const r = zs(o).core, u = zs(i).core;
  return !!(u && (o === i || r === u));
}
function q0(n, i, o) {
  var E, S, _, z;
  const r = {
    time: ((E = i.env) == null ? void 0 : E.time) !== void 0 && !yv.has(i.env.time.trim()) ? i.env.time.trim() : n.env.time,
    location: ((S = i.env) == null ? void 0 : S.location) !== void 0 && !yv.has(i.env.location.trim()) ? ef(i.env.location) : ef(n.env.location),
    currentGoal: ((_ = i.env) == null ? void 0 : _.currentGoal) !== void 0 ? i.env.currentGoal.trim() : n.env.currentGoal,
    locationNote: ((z = i.env) == null ? void 0 : z.locationNote) !== void 0 ? i.env.locationNote.trim() : n.env.locationNote
  }, u = i.protagonistName !== void 0 && i.protagonistName.trim().length > 0 ? i.protagonistName.trim() : n.protagonistName;
  let d = n.gold;
  i.goldSet !== void 0 ? d = Ue(i.goldSet, 0, 1e8) : i.goldDelta !== void 0 && (d = Ue(n.gold + i.goldDelta, 0, 1e8));
  const f = { ...n.baselineMeters };
  if (i.baselineMeters)
    for (const [I, N] of Object.entries(i.baselineMeters)) {
      if (Ft(I)) continue;
      const M = I0(f, I), T = f[M], $ = N.max !== void 0 ? Ue(N.max, 1, 1e4) : (T == null ? void 0 : T.max) ?? 10;
      let D = (T == null ? void 0 : T.current) ?? $;
      N.current !== void 0 ? D = Ue(N.current, 0, $) : N.delta !== void 0 ? D = Ue(D + N.delta, 0, $) : D = Ue(D, 0, $), f[M] = {
        key: M,
        displayName: (T == null ? void 0 : T.displayName) ?? Us(M),
        current: D,
        max: $
      };
    }
  const m = { ...n.buffs };
  if (i.buffsSet) {
    for (const [I, N] of Object.entries(i.buffsSet))
      if (!Ft(I))
        if (N === null) {
          const M = _n(m, I, !1);
          M && delete m[M];
        } else {
          const M = _n(m, I, !0);
          m[M ?? I] = N;
        }
  }
  const g = P0(
    n.baselineMeters,
    f,
    m,
    n.config.autoBaselineCollapse
  ), p = { ...n.tasks };
  if (i.tasksSet)
    for (const [I, N] of Object.entries(i.tasksSet)) {
      if (Ft(I)) continue;
      if (N === null) {
        const q = _n(p, I, !1);
        q && delete p[q];
        continue;
      }
      const M = _n(p, I, !0) ?? I, T = p[M], $ = N.maxProgress !== void 0 ? Ue(N.maxProgress, 1, 100) : (T == null ? void 0 : T.maxProgress) ?? 3, D = N.maxRisk !== void 0 ? Ue(N.maxRisk, 1, 100) : (T == null ? void 0 : T.maxRisk) ?? 3, L = N.progress !== void 0 ? Ue(N.progress, 0, $) : Ue(((T == null ? void 0 : T.progress) ?? 0) + (N.progressDelta ?? 0), 0, $), P = N.risk !== void 0 ? Ue(N.risk, 0, D) : Ue(((T == null ? void 0 : T.risk) ?? 0) + (N.riskDelta ?? 0), 0, D);
      p[M] = {
        progress: L,
        maxProgress: $,
        risk: P,
        maxRisk: D,
        note: N.note !== void 0 ? N.note : (T == null ? void 0 : T.note) ?? ""
      };
    }
  const h = { ...n.roles };
  if (i.rolesSet)
    for (const [I, N] of Object.entries(i.rolesSet)) {
      if (Ft(I) || PA(I, u)) continue;
      if (N === null) {
        const P = _n(h, I, !1);
        P && delete h[P];
        continue;
      }
      const M = _n(h, I, !0) ?? I, T = h[M], $ = N.hpMax !== void 0 ? Ue(N.hpMax, 1, 1e5) : T == null ? void 0 : T.hpMax, D = N.hpCurrent !== void 0 ? Ue(N.hpCurrent, 0, $ ?? 1e5) : (T == null ? void 0 : T.hpCurrent) !== void 0 && $ !== void 0 ? Ue(T.hpCurrent, 0, $) : T == null ? void 0 : T.hpCurrent, L = N.affinity !== void 0 ? Ue(N.affinity, -100, 100) : Ue(((T == null ? void 0 : T.affinity) ?? 0) + (N.affinityDelta ?? 0), -100, 100);
      h[M] = {
        camp: N.camp ?? (T == null ? void 0 : T.camp) ?? "中立",
        panel: N.panel ?? (T == null ? void 0 : T.panel) ?? "平民",
        ...D !== void 0 ? { hpCurrent: D } : {},
        ...$ !== void 0 ? { hpMax: $ } : {},
        affinity: L,
        status: N.status ?? (T == null ? void 0 : T.status) ?? "在场"
      };
    }
  const y = { ...n.skills };
  if (i.skillsSet) {
    for (const [I, N] of Object.entries(i.skillsSet))
      if (!Ft(I))
        if (N === null || N.trim().length === 0) {
          const M = _n(y, I, !1);
          M && delete y[M];
        } else {
          const M = _n(y, I, !0);
          y[M ?? I] = N;
        }
  }
  const b = [...n.loreLog];
  if (i.loreAdd && i.loreAdd.length > 0)
    for (const I of i.loreAdd)
      b.push({
        name: I.name,
        text: I.text,
        time: r.time
      });
  return {
    nextState: {
      env: r,
      protagonistName: u,
      gold: d,
      baselineMeters: Bn(f, Ks),
      buffs: pl(m),
      tasks: Bn(p, Fs),
      roles: Bn(h, Ys),
      skills: Bn(y, Xs),
      loreLog: b.slice(-Qs),
      config: n.config
    },
    ...g.events.length > 0 ? { events: g.events } : {},
    ...g.cues.length > 0 ? { cues: g.cues } : {}
  };
}
function qA(n, i, o) {
  const r = q0(n, i);
  return r.rejected ? n : r.nextState;
}
function VA(n, i, o, r) {
  if (i === "adjust_gold") {
    const u = o.delta;
    if (typeof u != "number" || !Number.isFinite(u))
      return { rejected: !0, reason: "adjust_gold requires a finite numeric delta" };
    const d = Math.round(n.gold + u);
    if (d < 0)
      return {
        rejected: !0,
        reason: `Insufficient gold: have ${n.gold}, need ${Math.abs(Math.round(u))}`
      };
    const f = typeof o.reason == "string" ? o.reason.trim() : "", m = {
      summary: `Gold ${u >= 0 ? "+" : ""}${String(Math.round(u))} -> ${String(d)}${f ? ` (${f})` : ""}`,
      tags: ["gold"]
    };
    return {
      nextState: { ...n, gold: Ue(d, 0, 1e8) },
      actionFacts: [m]
    };
  }
  if (i === "advance_task_clock") {
    const u = typeof o.taskId == "string" ? o.taskId.trim() : "";
    if (!u || Ft(u))
      return { rejected: !0, reason: "advance_task_clock requires a valid taskId" };
    const d = n.tasks[u];
    if (!d)
      return { rejected: !0, reason: `Task clock not found: ${u}` };
    const f = typeof o.progressDelta == "number" && Number.isFinite(o.progressDelta) ? Math.round(o.progressDelta) : 0, m = typeof o.riskDelta == "number" && Number.isFinite(o.riskDelta) ? Math.round(o.riskDelta) : 0, g = {
      ...d,
      progress: Ue(d.progress + f, 0, d.maxProgress),
      risk: Ue(d.risk + m, 0, d.maxRisk),
      note: typeof o.note == "string" ? o.note.slice(0, 160) : d.note
    };
    return {
      nextState: {
        ...n,
        tasks: { ...n.tasks, [u]: g }
      },
      actionFacts: [
        {
          summary: `Task '${u}' clock -> 进度:${g.progress}/${g.maxProgress} | 风险:${g.risk}/${g.maxRisk}`,
          tags: ["task_clock"]
        }
      ]
    };
  }
  if (i === "adjust_baseline") {
    const u = typeof o.key == "string" ? o.key.trim() : "", d = o.delta;
    if (!u || Ft(u) || typeof d != "number" || !Number.isFinite(d))
      return { rejected: !0, reason: "adjust_baseline requires valid key and finite delta" };
    const f = I0(n.baselineMeters, u), m = n.baselineMeters[f];
    if (!m)
      return { rejected: !0, reason: `Baseline meter not found: ${u}` };
    const g = Ue(m.current + d, 0, m.max), p = {
      ...n.baselineMeters,
      [f]: { ...m, current: g }
    }, h = { ...n.buffs }, y = P0(
      n.baselineMeters,
      p,
      h,
      n.config.autoBaselineCollapse
    );
    return {
      nextState: {
        ...n,
        baselineMeters: p,
        buffs: pl(h)
      },
      ...y.events.length > 0 ? { events: y.events } : {},
      ...y.cues.length > 0 ? { cues: y.cues } : {},
      actionFacts: [
        {
          summary: `Baseline '${m.displayName}' -> ${g}/${m.max}`,
          tags: ["baseline"]
        }
      ]
    };
  }
  if (i === "add_lore") {
    const u = typeof o.name == "string" ? o.name.trim().slice(0, 60) : "", d = typeof o.text == "string" ? o.text.trim().slice(0, 120) : "";
    if (!u || !d)
      return { rejected: !0, reason: "add_lore requires non-empty name and text" };
    const f = [...n.loreLog, { name: u, text: d, time: n.env.time }].slice(-Qs);
    return {
      nextState: { ...n, loreLog: f },
      actionFacts: [{ summary: `Lore(${u}): ${d}`, tags: ["lore"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported mvu-base action: ${i}` };
}
function GA(n, i, o) {
  if (i.type === "mvu.gold.delta") {
    const r = i.payload.delta;
    if (typeof r != "number" || !Number.isFinite(r))
      return { rejected: !0, reason: "mvu.gold.delta requires finite numeric delta" };
    const u = Math.round(n.gold + r);
    return u < 0 ? {
      rejected: !0,
      reason: `Insufficient gold for transaction: have ${n.gold}, delta ${Math.round(r)}`
    } : {
      nextState: { ...n, gold: Ue(u, 0, 1e8) }
    };
  }
  if (i.type === "mvu.buffs.absorb_damage") {
    const r = i.payload.amount;
    if (typeof r != "number" || !Number.isFinite(r) || r <= 0)
      return { nextState: n };
    let u = Math.round(r);
    const d = { ...n.buffs }, f = [], m = (p, h) => {
      for (const [y, b] of Object.entries(d)) {
        if (u <= 0) break;
        if (!p(b)) continue;
        const x = L0(b);
        !x || !Number.isFinite(x.value) || x.value <= 0 || (x.value > u ? (d[y] = UA(b, x, x.value - u), u = 0) : (u -= x.value, delete d[y], h && f.push(y)));
      }
    };
    m(z0, !1), u > 0 && m($0, !0);
    const g = f.length > 0 ? [
      {
        type: "mvu.vehicle.broken",
        payload: { brokenVehicles: f }
      }
    ] : [];
    return {
      nextState: { ...n, buffs: pl(d) },
      ...g.length > 0 ? { events: g } : {}
    };
  }
  if (i.type === "combat.closed") {
    const r = {};
    for (const [f, m] of Object.entries(n.buffs))
      RA(m) || (r[f] = m);
    const u = { ...n.roles }, d = i.payload.allies;
    if (Gt(d))
      for (const [f, m] of Object.entries(d)) {
        if (!Gt(m)) continue;
        const g = _n(u, f, !1);
        if (!g) continue;
        const p = u[g];
        if (!p) continue;
        const h = typeof m.hp == "number" && Number.isFinite(m.hp) ? Math.max(0, Math.round(m.hp)) : void 0, y = typeof m.maxHp == "number" && Number.isFinite(m.maxHp) ? Math.max(1, Math.round(m.maxHp)) : p.hpMax;
        if (h === void 0) continue;
        let b = p.status;
        h <= 0 && !bv.test(b) ? b = "倒地濒死" : h > 0 && bv.test(b) && (b = "战后负伤"), u[g] = {
          ...p,
          hpCurrent: h,
          ...y !== void 0 ? { hpMax: y } : {},
          status: b
        };
      }
    return {
      nextState: {
        ...n,
        buffs: pl(r),
        roles: u
      }
    };
  }
  if (i.type === "combat.downed")
    return "重伤虚弱" in n.buffs ? { nextState: n } : {
      nextState: {
        ...n,
        buffs: pl({ ...n.buffs, 重伤虚弱: "全检定-3(负面)" })
      }
    };
  if (i.type === "combat.rest.long") {
    const r = {};
    for (const [d, f] of Object.entries(n.buffs))
      jA(f) || (r[d] = f);
    const u = { ...n.roles };
    for (const [d, f] of Object.entries(u)) {
      if (f.camp !== "友方" || f.hpMax === void 0) continue;
      const m = BA.test(f.status) ? "休整完毕" : f.status;
      u[d] = {
        ...f,
        hpCurrent: f.hpMax,
        status: m
      };
    }
    return {
      nextState: {
        ...n,
        buffs: pl(r),
        roles: u
      }
    };
  }
  if (i.type === "items.carrier.depleted") {
    const r = typeof i.payload.coreName == "string" ? i.payload.coreName.trim() : "";
    if (!r)
      return { nextState: n };
    const u = { ...n.skills }, d = _n(u, r, !1);
    d && delete u[d];
    const f = { ...n.buffs }, m = _n(f, r, !1);
    return m && f[m] !== void 0 && kf(f[m]) && delete f[m], {
      nextState: {
        ...n,
        skills: u,
        buffs: pl(f)
      }
    };
  }
  return { nextState: n };
}
function FA(n) {
  const i = [
    `${n.env.time} | ${n.env.location}`,
    `目标:${n.env.currentGoal}`,
    `金钱:${n.gold}`
  ], o = Object.values(n.baselineMeters);
  o.length > 0 && i.push(`底线:${o.map((d) => `${d.displayName}${d.current}/${d.max}`).join(",")}`);
  const r = Object.keys(n.buffs);
  r.length > 0 && i.push(`Buff:${r.slice(0, 6).join(",")}`);
  const u = Object.entries(n.tasks);
  return u.length > 0 && i.push(
    `任务:${u.slice(0, 4).map(([d, f]) => `${d}(${f.progress}/${f.maxProgress}|险${f.risk}/${f.maxRisk})`).join(",")}`
  ), i.join(" | ");
}
function YA() {
  return {
    id: Lo,
    version: AA,
    schemaVersion: EA,
    manifest: _A,
    gmPrompt: $A,
    initialState: B0,
    migrate: (n) => IA(n),
    extractionSpec: {
      promptHint: LA,
      collectionCaps: {
        buffs: Gs,
        tasks: Fs,
        roles: Ys,
        skills: Xs,
        baselineMeters: Ks,
        loreLog: Qs
      },
      validate: HA
    },
    reduce: qA,
    reduceV2: q0,
    handleAction: VA,
    handleEvent: GA,
    buildCodexEntries: NA,
    buildDeclarativePanel: zA,
    formatSummary: FA
  };
}
const V0 = 145, G0 = 86, XA = 0.45, KA = 2.4, QA = 30, $s = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function ia(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ZA(n) {
  if (!ia(n))
    return {
      currentLocation: "",
      nodes: {},
      edges: [],
      roster: {},
      pendingLoreKeys: []
    };
  const i = {};
  if (ia(n.nodes))
    for (const [f, m] of Object.entries(n.nodes)) {
      if (!ia(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : f.trim();
      if (!g) continue;
      const p = typeof m.x == "number" && Number.isFinite(m.x) ? m.x : 0, h = typeof m.y == "number" && Number.isFinite(m.y) ? m.y : 0;
      i[g] = {
        name: g,
        x: p,
        y: h,
        biome: typeof m.biome == "string" ? m.biome : "landmark",
        danger: m.danger === "danger" ? "danger" : "normal",
        summary: typeof m.summary == "string" ? m.summary : "",
        firstTime: typeof m.firstTime == "string" ? m.firstTime : "未知",
        lastTime: typeof m.lastTime == "string" ? m.lastTime : "未知",
        locked: m.locked === !0
      };
    }
  const o = [];
  if (Array.isArray(n.edges))
    for (const f of n.edges) {
      if (!ia(f)) continue;
      const m = typeof f.from == "string" ? f.from : "", g = typeof f.to == "string" ? f.to : "";
      m && g && i[m] && i[g] && o.push({ from: m, to: g });
    }
  const r = {};
  if (ia(n.roster))
    for (const [f, m] of Object.entries(n.roster)) {
      if (!ia(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : f.trim();
      if (!g) continue;
      const p = Array.isArray(m.keywords) ? m.keywords.filter((y) => typeof y == "string") : [], h = Array.isArray(m.chronicle) ? m.chronicle.filter(ia).map((y) => ({
        time: typeof y.time == "string" ? y.time : "近期",
        text: typeof y.text == "string" ? y.text : ""
      })).filter((y) => y.text.trim().length > 0) : [];
      r[g] = {
        name: g,
        keywords: p,
        dossier: typeof m.dossier == "string" ? m.dossier : "",
        chronicle: h,
        locked: m.locked === !0
      };
    }
  const u = ia(n.pendingLore) ? Object.keys(n.pendingLore).filter((f) => {
    const m = n.pendingLore && ia(n.pendingLore) ? n.pendingLore[f] : null;
    return Array.isArray(m) && m.length > 0;
  }) : [];
  return {
    currentLocation: typeof n.currentLocation == "string" ? n.currentLocation.trim() : "",
    nodes: i,
    edges: o,
    roster: r,
    pendingLoreKeys: u
  };
}
function WA(n, i = 10) {
  const o = n.trim();
  if (o.length <= i) return o;
  const r = o.split(/[·•]+/).map((u) => u.trim()).filter(Boolean);
  if (r.length >= 2) {
    let u = r[r.length - 1] ?? o;
    for (let d = r.length - 2; d >= 1; d--) {
      const f = r[d];
      if (!f) continue;
      const m = `${f}·${u}`;
      if (m.length <= i)
        u = m;
      else
        break;
    }
    return u.length > i ? `${u.slice(0, i - 1)}…` : u;
  }
  return `${o.slice(0, i - 1)}…`;
}
function JA(n) {
  const i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const r of n) {
    const u = WA(r.name, 10);
    i.set(r.name, u), o.set(u, (o.get(u) ?? 0) + 1);
  }
  for (const r of n) {
    const u = i.get(r.name) ?? r.name;
    if ((o.get(u) ?? 0) <= 1) continue;
    const d = r.name.trim().split(/[·•]+/).map((m) => m.trim()).filter(Boolean), f = d[0];
    if (d.length >= 2 && f) {
      const g = `${f.slice(0, 2)}·${u}`;
      i.set(r.name, g.length > 10 ? `${g.slice(0, 9)}…` : g);
    }
  }
  return i;
}
function ys(n) {
  return Number.isFinite(n) ? Math.min(KA, Math.max(XA, Number(n.toFixed(2)))) : 1;
}
function ks(n, i, o, r, u) {
  const d = r / 2, f = u / 2;
  return [
    d + (n * V0 - o.camX) * o.zoom,
    f + (i * G0 - o.camY) * o.zoom
  ];
}
function eE(n, i, o, r, u, d, f = QA) {
  let m = null, g = f;
  for (const p of o) {
    const [h, y] = ks(p.x, p.y, r, u, d), b = Math.hypot(n - h, i - y);
    b < g && (g = b, m = p);
  }
  return m;
}
const tE = "view-atlas-canvas", nE = "atlas";
function aE(n) {
  const i = n.ownerDocument.defaultView;
  if (!i || typeof i.getComputedStyle != "function")
    return {
      bg: "#050d08",
      gold: "#ffcc00",
      goldHi: "#ffe97d",
      cyan: "#38f2ff",
      crimson: "#ff2e55",
      txt: "#f4fce8"
    };
  const o = i.getComputedStyle(n), r = (u, d) => (o.getPropertyValue(u) || "").trim() || d;
  return {
    bg: r("--mvu-bg", "#050d08"),
    gold: r("--mvu-gold", "#ffcc00"),
    goldHi: r("--mvu-gold-hi", "#ffe97d"),
    cyan: r("--mvu-cyan", "#38f2ff"),
    crimson: r("--mvu-crimson", "#ff2e55"),
    txt: r("--mvu-txt", "#f4fce8")
  };
}
function xv(n) {
  if (!n) return 0;
  let i = 0;
  const o = n.querySelectorAll("canvas");
  for (const r of o)
    r.width = 0, r.height = 0, i += 1;
  return i;
}
function Sv(n, i, o, r) {
  if (!n.isConnected) return;
  const u = n.getContext("2d", { alpha: !1 });
  if (!u) return;
  const d = n.getBoundingClientRect(), f = Math.max(120, Math.round(d.width || 300)), m = Math.max(120, Math.round(d.height || 240)), g = i.ownerDocument.defaultView, p = Math.min((g == null ? void 0 : g.devicePixelRatio) || 1, 2), h = Math.round(f * p), y = Math.round(m * p);
  (n.width !== h || n.height !== y) && (n.width = h, n.height = y);
  const b = aE(i);
  u.setTransform(p, 0, 0, p, 0, 0), u.fillStyle = b.bg, u.fillRect(0, 0, f, m), u.save(), u.globalAlpha = 0.45, u.strokeStyle = b.gold, u.lineWidth = 1.5, u.beginPath();
  for (const S of o.edges) {
    const _ = o.nodes[S.from], z = o.nodes[S.to];
    if (!_ || !z) continue;
    const [I, N] = ks(_.x, _.y, r, f, m), [M, T] = ks(z.x, z.y, r, f, m);
    u.moveTo(I, N), u.lineTo(M, T);
  }
  u.stroke(), u.restore();
  const x = Object.values(o.nodes), E = JA(x);
  u.textAlign = "center";
  for (const S of x) {
    const [_, z] = ks(S.x, S.y, r, f, m);
    if (_ < -90 || _ > f + 90 || z < -40 || z > m + 40) continue;
    const I = S.name === o.currentLocation, N = S.name === r.selectedLoc, M = $s[S.biome] ?? $s.landmark;
    M && (N && (u.strokeStyle = b.cyan, u.lineWidth = 1.5, u.beginPath(), u.arc(_, z, 12.5, 0, Math.PI * 2), u.stroke()), u.fillStyle = I ? b.gold : S.danger === "danger" ? "#2c0b12" : M.fill, u.strokeStyle = I ? b.goldHi : S.danger === "danger" ? b.crimson : M.stroke, u.lineWidth = I ? 2.2 : 1.6, u.beginPath(), u.arc(_, z, 9, 0, Math.PI * 2), u.fill(), u.stroke(), u.font = "800 9px monospace", u.fillStyle = I ? b.bg : S.danger === "danger" ? "#ff859d" : M.stroke, u.fillText(M.sym, _, z + 3), u.font = "700 11px monospace", u.fillStyle = I ? b.gold : N ? b.cyan : b.txt, u.fillText(E.get(S.name) ?? S.name, _, z + 22));
  }
}
function lE(n = {}) {
  const i = n.id ?? tE, o = n.pluginId ?? nE, r = n.slot ?? "drawer_tab", u = n.title ?? "🗺️ 地图与角色志";
  let d = null;
  return {
    id: i,
    pluginId: o,
    slot: r,
    title: u,
    socketVersion: Yd,
    mount(f, m) {
      if (!(f instanceof HTMLElement))
        throw new Error("AtlasCanvasView requires an HTMLElement mount container.");
      d && (d(), d = null);
      const g = f.ownerDocument, p = g.defaultView, h = {
        camX: 0,
        camY: 0,
        zoom: 1,
        selectedLoc: "",
        hasUserPanned: !1
      };
      let y = "map", b = null, x = null, E = null, S = "", _ = "";
      const z = /* @__PURE__ */ new Set();
      let I = !1;
      const N = (H, w) => {
        if (!p) return;
        const V = p.setTimeout(() => {
          z.delete(V), I || H();
        }, w);
        z.add(V);
      }, M = () => {
        b !== null && p && typeof p.cancelAnimationFrame == "function" && p.cancelAnimationFrame(b), b = null;
      }, T = () => ZA(m.getPluginState()), $ = (H) => {
        const w = H.currentLocation ? H.nodes[H.currentLocation] : void 0;
        w ? (h.camX = w.x * V0, h.camY = w.y * G0, h.selectedLoc = w.name) : (h.camX = 0, h.camY = 0, h.selectedLoc = ""), h.zoom = 1, h.hasUserPanned = !1;
      }, D = g.createElement("div");
      D.setAttribute("data-mvu-atlas-view", "true"), D.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%;color:var(--mvu-txt,#f4fce8);font-family:monospace;font-size:12px;";
      const L = g.createElement("div");
      L.style.cssText = "display:flex;gap:6px;border-bottom:1px solid rgba(255,204,0,0.25);padding-bottom:6px;";
      const P = g.createElement("button");
      P.type = "button", P.setAttribute("data-atlas-tab", "map");
      const q = g.createElement("button");
      q.type = "button", q.setAttribute("data-atlas-tab", "roster");
      const W = g.createElement("div");
      W.style.cssText = "display:flex;flex-direction:column;gap:8px;", L.append(P, q), D.append(L, W), f.replaceChildren(D);
      const ne = (H, w) => {
        H.style.cssText = w ? "flex:1;min-height:32px;border:1px solid var(--mvu-gold,#ffcc00);background:var(--mvu-gold,#ffcc00);color:#050d08;padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;" : "flex:1;min-height:32px;border:1px solid rgba(255,204,0,0.28);background:transparent;color:var(--mvu-mid,#9ec4ac);padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;";
      }, te = () => {
        if (I || y !== "map" || !x) return;
        const H = x;
        if (p && typeof p.requestAnimationFrame == "function") {
          if (b !== null) return;
          b = p.requestAnimationFrame(() => {
            b = null, !I && y === "map" && x === H && Sv(H, D, T(), h);
          });
        } else
          Sv(H, D, T(), h);
      }, J = (H, w = "default") => {
        const V = g.createElement("button");
        V.type = "button", V.textContent = H;
        const O = w === "danger" ? "var(--mvu-crimson,#ff2e55)" : w === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-border,rgba(0,255,102,0.5))", ie = w === "danger" ? "#ff9eb0" : w === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-accent,#00ff66)";
        return V.style.cssText = `appearance:none;min-height:30px;display:inline-flex;align-items:center;justify-content:center;background:var(--mvu-card,#0c1d13);color:${ie};border:1px solid ${O};padding:4px 9px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:700;touch-action:manipulation;`, V;
      }, j = () => {
        if (I) return;
        const H = T();
        if (P.textContent = `🗺️ 探索地图(${Object.keys(H.nodes).length})`, q.textContent = `♟ 角色志(${Object.keys(H.roster).length})`, ne(P, y === "map"), ne(q, y === "roster"), M(), E && (E.disconnect(), E = null), xv(W), x = null, W.replaceChildren(), y === "map") {
          !h.hasUserPanned && H.currentLocation && H.nodes[H.currentLocation] && $(H), (!h.selectedLoc || !H.nodes[h.selectedLoc]) && (h.selectedLoc = H.currentLocation || Object.keys(H.nodes)[0] || "");
          const w = g.createElement("div");
          w.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
          const V = g.createElement("span");
          V.setAttribute("data-atlas-zoom", "true"), V.style.cssText = "color:var(--mvu-mid,#9ec4ac);font-size:11px;font-weight:700;min-width:38px;text-align:center;";
          const O = () => {
            V.textContent = `${Math.round(h.zoom * 100)}%`;
          };
          O();
          const ie = J("＋ 放大");
          ie.addEventListener("click", () => {
            h.zoom = ys(h.zoom * 1.2), O(), te();
          });
          const de = J("－ 缩小");
          de.addEventListener("click", () => {
            h.zoom = ys(h.zoom / 1.2), O(), te();
          });
          const k = J("⌖ 回到当前", "cyan");
          k.addEventListener("click", () => {
            $(T()), O(), ge(), te();
          }), w.append(ie, V, de, k);
          const K = g.createElement("canvas");
          K.setAttribute("data-atlas-canvas", "true"), K.style.cssText = "width:100%;height:240px;display:block;border:1px solid var(--mvu-border,rgba(0,255,102,0.28));cursor:grab;touch-action:none;user-select:none;", x = K;
          const se = g.createElement("div");
          se.style.cssText = "font-size:10.5px;color:var(--mvu-mid,#9ec4ac);line-height:1.4;", se.textContent = "图例：● 金点=当前位置  ● 红框=曾交锋  ○ 蓝圈=已选中  ·  单指拖动 / 双指缩放";
          const ue = g.createElement("div");
          ue.setAttribute("data-atlas-detail", "true"), ue.style.cssText = "background:var(--mvu-card,#0c1d13);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:7px 9px;font-size:11.5px;line-height:1.45;display:flex;flex-direction:column;gap:6px;";
          const me = g.createElement("div");
          me.style.cssText = "white-space:pre-wrap;";
          const oe = g.createElement("div");
          oe.style.cssText = "display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;";
          const pe = J("📌 锁定", "cyan"), re = J("✕ 移除此地标", "danger");
          oe.append(pe, re), ue.append(me, oe);
          const ge = () => {
            const xe = T(), Fe = h.selectedLoc ? xe.nodes[h.selectedLoc] : void 0;
            if (!Fe) {
              S = "", me.textContent = "点选地图节点查看地标详情（单指拖动 / 双指缩放）", oe.style.display = "none";
              return;
            }
            S && S !== Fe.name && (S = "");
            const lt = $s[Fe.biome] ?? $s.landmark, sn = [
              Fe.name === xe.currentLocation ? "当前所在" : "",
              (lt == null ? void 0 : lt.label) ?? "地标",
              Fe.danger === "danger" ? "⚠曾发生交锋" : "",
              Fe.locked ? "📌已锁定" : ""
            ].filter(Boolean).join(" · "), Ga = Fe.summary ? `
地点笔记：${Fe.summary}` : `
地点笔记：（暂无记录）`;
            me.textContent = `◈ ${Fe.name} [${sn}]
记录时间：${Fe.lastTime || Fe.firstTime || "未知"}${Ga}`, pe.textContent = Fe.locked ? "🔓 解锁地标" : "📌 锁定地标", re.textContent = S === Fe.name ? "⚠ 再点确认移除" : "✕ 移除此地标", re.disabled = Fe.locked, oe.style.display = "flex";
          };
          pe.addEventListener("click", () => {
            h.selectedLoc && (m.dispatchAction("toggle_location_lock", {
              location: h.selectedLoc
            }), ge());
          }), re.addEventListener("click", () => {
            const xe = h.selectedLoc;
            if (xe) {
              if (S !== xe) {
                S = xe, re.textContent = "⚠ 再点确认移除", N(() => {
                  S === xe && (S = "", ge());
                }, 3e3);
                return;
              }
              S = "", m.dispatchAction("remove_location", { location: xe }), j();
            }
          });
          const Le = /* @__PURE__ */ new Map();
          let pt = !1, ft = !1, Me = !1, Ne = null, Te = 0, Dt = 0, Yt = 0, Xt = 0, ua = 0, Va = 1;
          const In = () => {
            const xe = [...Le.values()];
            if (xe.length < 2) return 0;
            const Fe = xe[0], lt = xe[1];
            return !Fe || !lt ? 0 : Math.hypot(Fe.x - lt.x, Fe.y - lt.y);
          };
          K.addEventListener("pointerdown", (xe) => {
            if (Le.set(xe.pointerId, { x: xe.clientX, y: xe.clientY }), typeof K.setPointerCapture == "function")
              try {
                K.setPointerCapture(xe.pointerId);
              } catch {
              }
            Le.size === 1 ? (pt = !0, ft = !1, Me = !1, Ne = xe.pointerId, Te = Yt = xe.clientX, Dt = Xt = xe.clientY) : Le.size === 2 && (pt = !1, ft = !0, Me = !0, Ne = null, ua = Math.max(10, In()), Va = h.zoom);
          }), K.addEventListener("pointermove", (xe) => {
            if (Le.has(xe.pointerId)) {
              if (Le.set(xe.pointerId, { x: xe.clientX, y: xe.clientY }), Le.size >= 2) {
                const Fe = In();
                ua > 0 && Fe > 0 && (h.zoom = ys(Va * (Fe / ua)), O(), te());
                return;
              }
              !pt || xe.pointerId !== Ne || (!ft && (Math.abs(xe.clientX - Te) > 6 || Math.abs(xe.clientY - Dt) > 6) && (ft = !0), ft && (h.hasUserPanned = !0, h.camX -= (xe.clientX - Yt) / h.zoom, h.camY -= (xe.clientY - Xt) / h.zoom, Yt = xe.clientX, Xt = xe.clientY, te()));
            }
          });
          const Sl = (xe) => {
            if (Le.delete(xe.pointerId), typeof K.releasePointerCapture == "function")
              try {
                K.releasePointerCapture(xe.pointerId);
              } catch {
              }
            if (Le.size === 1) {
              const lt = Le.entries().next().value;
              lt && (pt = !0, ft = !0, Ne = lt[0], Yt = lt[1].x, Xt = lt[1].y);
              return;
            }
            const Fe = !Me && pt && !ft && xe.type === "pointerup" && xe.pointerId === Ne;
            if (pt = !1, Ne = null, Le.size === 0 && (Me = !1), Fe) {
              const lt = K.getBoundingClientRect(), sn = xe.clientX - lt.left, Ga = xe.clientY - lt.top, Cl = eE(
                sn,
                Ga,
                Object.values(T().nodes),
                h,
                lt.width || 300,
                lt.height || 240
              );
              Cl && (h.selectedLoc = Cl.name, ge(), te());
            }
          };
          K.addEventListener("pointerup", Sl), K.addEventListener("pointercancel", Sl), K.addEventListener(
            "wheel",
            (xe) => {
              xe.preventDefault(), h.zoom = ys(h.zoom * (xe.deltaY < 0 ? 1.1 : 0.9)), O(), te();
            },
            { passive: !1 }
          ), p && typeof p.ResizeObserver == "function" && (E = new p.ResizeObserver(() => {
            te();
          }), E.observe(K)), W.append(w, K, se, ue), ge(), te();
        } else {
          const w = Object.values(H.roster);
          if (w.length === 0) {
            const V = g.createElement("div");
            V.style.cssText = "color:var(--mvu-mid,#9ec4ac);padding:8px;font-size:11.5px;", V.textContent = "暂无已收录角色（重要人物登场并建档后将显示在此）。", W.appendChild(V);
          } else
            for (const V of w) {
              const O = g.createElement("div");
              O.setAttribute("data-atlas-char", V.name), O.style.cssText = `background:var(--mvu-card,#0c1d13);border-left:3px solid ${V.locked ? "var(--mvu-gold,#ffcc00)" : "var(--mvu-accent,#00ff66)"};padding:8px;display:flex;flex-direction:column;gap:5px;`;
              const ie = g.createElement("div");
              ie.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;";
              const de = g.createElement("strong");
              de.style.color = "var(--mvu-gold-hi,#ffe97d)", de.textContent = `【${V.name}】触发词: ${V.keywords.join(", ")}${V.locked ? " · 📌永久保留" : ""}`;
              const k = g.createElement("div");
              k.style.cssText = "display:flex;gap:5px;";
              const K = J(V.locked ? "🔓 取消保留" : "📌 永久保留", "cyan");
              K.addEventListener("click", () => {
                m.dispatchAction("toggle_character_lock", {
                  name: V.name
                }), j();
              });
              const se = J("✕ 移除", "danger");
              se.disabled = V.locked, se.addEventListener("click", () => {
                if (_ !== V.name) {
                  _ = V.name, se.textContent = "⚠ 确认移除?", N(() => {
                    _ === V.name && (_ = "", j());
                  }, 3e3);
                  return;
                }
                _ = "", m.dispatchAction("remove_character", { name: V.name }), j();
              }), k.append(K, se), ie.append(de, k);
              const ue = g.createElement("div");
              if (ue.style.cssText = "white-space:pre-wrap;font-size:11.5px;line-height:1.45;", ue.textContent = V.dossier || "（暂无微雕档案）", O.append(ie, ue), V.chronicle.length > 0) {
                const me = g.createElement("div");
                me.style.cssText = "border-top:1px dashed rgba(255,204,0,0.28);padding-top:5px;color:var(--mvu-cyan,#38f2ff);font-size:11px;white-space:pre-wrap;", me.textContent = `【近期经历】
${V.chronicle.map((oe) => `- [${oe.time || "近期"}] ${oe.text}`).join(`
`)}`, O.appendChild(me);
              }
              W.appendChild(O);
            }
          if (H.pendingLoreKeys.length > 0) {
            const V = g.createElement("div");
            V.setAttribute("data-atlas-pending-lore", "true"), V.style.cssText = "background:var(--mvu-panel-alpha,#08150d);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:8px;color:var(--mvu-mid,#9ec4ac);font-size:11px;", V.textContent = `⏳ 暂存的角色经历（${H.pendingLoreKeys.join("、")}）—— 待该角色正式建档后自动合并`, W.appendChild(V);
          }
        }
      };
      P.addEventListener("click", () => {
        y !== "map" && (y = "map", j());
      }), q.addEventListener("click", () => {
        y !== "roster" && (y = "roster", j());
      });
      const U = m.subscribe(() => {
        I || j();
      });
      j();
      const F = () => {
        if (!I) {
          if (I = !0, M(), p)
            for (const H of z)
              p.clearTimeout(H);
          z.clear(), E && (E.disconnect(), E = null), U(), xv(f), x = null, f.replaceChildren(), d === F && (d = null);
        }
      };
      return d = F, F;
    },
    unmount() {
      d && (d(), d = null);
    }
  };
}
function So(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function iE(n) {
  const i = {}, o = {}, r = {}, u = {}, d = {}, f = {}, m = n.环境;
  So(m) && (typeof m.时间 == "string" && m.时间.trim() && (o.time = m.时间.trim(), f.time = m.时间.trim()), typeof m.地点 == "string" && m.地点.trim() && (o.location = m.地点.trim(), f.location = m.地点.trim()), typeof m.当前目标 == "string" && m.当前目标.trim() && (o.currentGoal = m.当前目标.trim()), typeof m.地点简记 == "string" && m.地点简记.trim() && (o.locationNote = m.地点简记.trim(), f.locationSummary = m.地点简记.trim()));
  const g = n.主角;
  if (So(g)) {
    typeof g.金钱 == "number" && Number.isFinite(g.金钱) && (i.goldSet = Math.max(0, Math.floor(g.金钱)));
    const x = g.精力或法力 ?? g.精力 ?? g.法力;
    typeof x == "number" && Number.isFinite(x) && (u.mpSet = Math.max(0, Math.floor(x))), typeof g.当前武器 == "string" && g.当前武器.trim() && (d.equippedWeapon = g.当前武器.trim(), u.weapon = g.当前武器.trim()), typeof g.当前防具 == "string" && g.当前防具.trim() && (d.equippedArmor = g.当前防具.trim(), u.armor = g.当前防具.trim());
    for (const [E, S] of Object.entries(g))
      E.endsWith("(底线)") && typeof S == "number" && Number.isFinite(S) && (r[E] = { current: Math.max(0, Math.round(S)) });
  }
  const p = n.道具;
  if (So(p)) {
    const x = {};
    for (const [E, S] of Object.entries(p))
      typeof S == "number" && Number.isFinite(S) && S > 0 && (x[E] = Math.floor(S));
    Object.keys(x).length > 0 && (d.inventorySet = x);
  }
  const h = n.状态Buff;
  if (So(h)) {
    const x = {};
    for (const [E, S] of Object.entries(h))
      typeof S == "string" && S.trim() && (x[E] = S.trim());
    Object.keys(x).length > 0 && (i.buffsSet = x);
  }
  const y = n.技能;
  if (So(y)) {
    const x = {};
    for (const [E, S] of Object.entries(y))
      typeof S == "string" && S.trim() && (x[E] = S.trim());
    Object.keys(x).length > 0 && (i.skillsSet = x);
  }
  Object.keys(o).length > 0 && (i.env = o), Object.keys(r).length > 0 && (i.baselineMeters = r);
  const b = {};
  return Object.keys(i).length > 0 && (b["mvu-base"] = i), Object.keys(u).length > 0 && (b["d20-combat"] = u), Object.keys(d).length > 0 && (b["items-economy"] = d), Object.keys(f).length > 0 && (b.atlas = f), b;
}
const oE = "masic-v810-stage", To = 0.3, Cv = 4;
function Je(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function We(n) {
  return typeof n == "string" ? n.trim() : "";
}
function Ee(n) {
  return typeof n == "number" && Number.isFinite(n) ? Math.round(n) : void 0;
}
function ws(n, i, o) {
  const r = Math.max(1, i), u = n / r;
  return u <= To ? "danger" : u <= 0.5 ? "warning" : o;
}
function gt(n, i) {
  if (!n || !Je(n)) return null;
  const o = n[i];
  return Je(o) ? o : null;
}
function tf(n) {
  if (!n || !Je(n.baselineMeters)) return [];
  const i = [];
  for (const [o, r] of Object.entries(n.baselineMeters)) {
    if (!Je(r)) continue;
    const u = Ee(r.current), d = Ee(r.max);
    if (u === void 0 || d === void 0 || d <= 0) continue;
    const f = We(r.key) || o, m = We(r.displayName) || f;
    i.push({ key: f, displayName: m, current: u, max: d });
  }
  return i;
}
function nf(n) {
  if (!n || !Je(n.buffs))
    return { statuses: [], debuffs: [] };
  const i = [], o = [];
  for (const [r, u] of Object.entries(n.buffs)) {
    const d = We(u), f = d ? `${r}: ${d}` : r;
    Jd(d) || Jd(r) ? o.push(f) : i.push(f);
  }
  return { statuses: i, debuffs: o };
}
function F0(n, i) {
  if (!n || !Je(n.nodes) || !i) return null;
  const o = n.nodes[i];
  if (Je(o)) return o;
  for (const r of Object.values(n.nodes))
    if (Je(r) && We(r.name) === i)
      return r;
  return null;
}
function af(n, i) {
  const o = n && Je(n.env) ? n.env : null, r = o ? We(o.location) : "", u = i ? We(i.currentLocation) : "", d = r || u, f = F0(i, d), m = o ? We(o.locationNote) : "", g = f ? We(f.summary) : "";
  return {
    location: d,
    summary: m || g
  };
}
function rE(n) {
  return n === "友方" ? "ally" : n === "敌方" ? "enemy" : "neutral";
}
function Av(n, i, o) {
  if (!Je(n)) return [];
  const r = [];
  for (const [u, d] of Object.entries(n)) {
    if (!Je(d)) continue;
    const f = We(d.name) || u.trim();
    if (!f) continue;
    o.add(f);
    const m = Ee(d.hp), g = Ee(d.maxHp), p = Ee(d.ac), h = We(d.status), y = [];
    m !== void 0 && g !== void 0 && g > 0 && y.push({
      id: "hp",
      label: "HP",
      value: m,
      max: g,
      displayText: `${m}/${g}`,
      tone: ws(m, g, i === "ally" ? "success" : "danger")
    }), p !== void 0 && y.push({
      id: "ac",
      label: "AC",
      value: p,
      displayText: `AC ${p}`,
      tone: "default"
    }), r.push({
      id: `${i}:${u}`,
      name: f,
      side: i,
      isHero: !1,
      ...m !== void 0 ? { hp: m } : {},
      ...g !== void 0 ? { maxHp: g } : {},
      ...y.length > 0 ? { metrics: y } : {},
      ...h ? { statuses: [h] } : {}
    });
  }
  return r;
}
function lf(n, i) {
  const o = n ? Ee(n.gold) : void 0;
  return o !== void 0 ? o : i ? Ee(i.fallbackWalletGold) : void 0;
}
function Ev(n) {
  const i = /* @__PURE__ */ new Map();
  if (!n || !Je(n.inventory)) return i;
  for (const [o, r] of Object.entries(n.inventory)) {
    const u = o.trim(), d = Ee(r);
    u && d !== void 0 && d > 0 && i.set(u, d);
  }
  return i;
}
function sE(n) {
  const i = gt(n, "mvu-base"), o = gt(n, "d20-combat"), r = gt(n, "items-economy"), u = gt(n, "atlas"), d = i && Je(i.env) ? i.env : null, { location: f, summary: m } = af(i, u), g = F0(u, f), p = d ? We(d.time) : "", h = d ? We(d.currentGoal) : "", y = g ? We(g.biome) : "", b = g && g.danger === "danger" ? "danger" : "normal", x = o && Je(o.encounter) ? o.encounter : null, E = (x == null ? void 0 : x.active) === !0, S = x ? Ee(x.round) : void 0, _ = [], z = lf(i, r);
  return z !== void 0 && _.push({
    id: "gold",
    label: "金钱",
    value: z,
    displayText: `${z}G`,
    tone: "accent"
  }), {
    location: f || "未知区域",
    ...m ? { locationSummary: m } : {},
    ...p ? { time: p } : {},
    ...h ? { currentGoal: h } : {},
    ...y ? { biome: y } : {},
    dangerLevel: b,
    inCombat: E,
    ...E && S !== void 0 && S > 0 ? { combatRound: S } : {},
    ..._.length > 0 ? { metrics: _ } : {}
  };
}
function uE(n) {
  const i = gt(n, "mvu-base"), o = gt(n, "d20-combat"), r = gt(n, "items-economy");
  if (!i && !o && !r)
    return [];
  const u = [], d = /* @__PURE__ */ new Set(), f = (i ? We(i.protagonistName) : "") || "主角";
  d.add(f);
  const m = o ? We(o.roleTitle) : "", g = (r ? We(r.equippedWeapon) : "") || (o ? We(o.weapon) : ""), p = (r ? We(r.equippedArmor) : "") || (o ? We(o.armor) : ""), h = o ? Ee(o.hp) : void 0, y = o ? Ee(o.maxHp) : void 0, b = o ? Ee(o.mp) : void 0, x = o ? Ee(o.maxMp) : void 0, E = o ? Ee(o.ac) : void 0, S = o ? Ee(o.level) : void 0, _ = [];
  h !== void 0 && y !== void 0 && y > 0 && _.push({
    id: "hp",
    label: "HP",
    value: h,
    max: y,
    displayText: `${h}/${y}`,
    tone: ws(h, y, "success")
  }), b !== void 0 && x !== void 0 && x > 0 && _.push({
    id: "mp",
    label: "MP",
    value: b,
    max: x,
    displayText: `${b}/${x}`,
    tone: "primary"
  }), E !== void 0 && _.push({
    id: "ac",
    label: "AC",
    value: E,
    displayText: `AC ${E}`,
    tone: "default"
  }), S !== void 0 && _.push({
    id: "level",
    label: "LV",
    value: S,
    displayText: `LV.${S}`,
    tone: "accent"
  });
  for (const M of tf(i))
    _.push({
      id: `baseline:${M.key}`,
      label: M.displayName,
      value: M.current,
      max: M.max,
      displayText: `${M.current}/${M.max}`,
      tone: ws(M.current, M.max, "primary")
    });
  const { statuses: z, debuffs: I } = nf(i);
  u.push({
    id: "hero",
    name: f,
    side: "ally",
    isHero: !0,
    ...m ? { roleTitle: m } : {},
    ...g ? { weaponText: g } : {},
    ...p ? { armorText: p } : {},
    ...h !== void 0 ? { hp: h } : {},
    ...y !== void 0 ? { maxHp: y } : {},
    ..._.length > 0 ? { metrics: _ } : {},
    ...z.length > 0 ? { statuses: z } : {},
    ...I.length > 0 ? { debuffs: I } : {}
  });
  const N = o && Je(o.encounter) ? o.encounter : null;
  if ((N == null ? void 0 : N.active) === !0 && (u.push(...Av(N.allies, "ally", d)), u.push(...Av(N.enemies, "enemy", d))), i && Je(i.roles))
    for (const [M, T] of Object.entries(i.roles)) {
      if (!Je(T)) continue;
      const $ = M.trim();
      if (!$ || d.has($)) continue;
      d.add($);
      const D = rE(T.camp), L = Ee(T.hpCurrent), P = Ee(T.hpMax), q = Ee(T.affinity), W = We(T.status), ne = We(T.panel), te = [];
      L !== void 0 && P !== void 0 && P > 0 && te.push({
        id: "hp",
        label: "HP",
        value: L,
        max: P,
        displayText: `${L}/${P}`,
        tone: ws(L, P, D === "enemy" ? "danger" : "success")
      }), q !== void 0 && te.push({
        id: "affinity",
        label: "好感",
        value: q,
        displayText: `${q}`,
        tone: q >= 50 ? "success" : q <= -25 ? "danger" : "default"
      }), u.push({
        id: `role:${$}`,
        name: $,
        side: D,
        isHero: !1,
        ...ne ? { roleTitle: ne } : {},
        ...L !== void 0 ? { hp: L } : {},
        ...P !== void 0 ? { maxHp: P } : {},
        ...te.length > 0 ? { metrics: te } : {},
        ...W ? { statuses: [W] } : {}
      });
    }
  return u;
}
function cE(n, i, o = {}) {
  if (o.isBaselineLost || !i)
    return null;
  const r = gt(n, "mvu-base"), u = gt(i, "mvu-base"), d = gt(n, "d20-combat"), f = gt(i, "d20-combat"), m = gt(n, "atlas"), g = gt(i, "atlas");
  if (r && u) {
    const M = /* @__PURE__ */ new Map();
    for (const T of tf(u))
      M.set(T.key, T);
    for (const T of tf(r)) {
      const $ = M.get(T.key), D = $ ? $.current : T.max, L = T.current / T.max, P = D / T.max;
      if (L <= To && P > To)
        return {
          kind: "crisis",
          title: `${T.displayName}危急`,
          subtitle: `${T.displayName}跌破临界线 (${T.current}/${T.max})`,
          stamp: "CRISIS",
          metricLabel: T.displayName,
          current: T.current,
          max: T.max,
          previous: D,
          pct: Math.max(0, Math.min(1, L))
        };
    }
  }
  if (d && f) {
    const M = Ee(d.hp), T = Ee(f.hp), $ = Math.max(1, Ee(d.maxHp) ?? 20);
    if (M !== void 0 && T !== void 0) {
      const D = M / $, L = T / $;
      if (D <= To && L > To)
        return {
          kind: "crisis",
          title: "生命危急",
          subtitle: `HP 跌破警戒线 (${M}/${$})`,
          stamp: "CRISIS",
          metricLabel: "生命值",
          current: M,
          max: $,
          previous: T,
          pct: Math.max(0, Math.min(1, D))
        };
    }
  }
  if (o.hasMainTheater)
    return null;
  const p = d ? Ee(d.hp) : void 0, h = f ? Ee(f.hp) : void 0, y = p !== void 0 && h !== void 0 ? Math.max(0, p - h) : 0, b = d ? Ee(d.mp) : void 0, x = f ? Ee(f.mp) : void 0, E = b !== void 0 && x !== void 0 ? Math.max(0, b - x) : 0, S = nf(u).debuffs.length, _ = nf(r).debuffs.length, z = Math.max(0, S - _);
  if (y >= Cv || E >= Cv || z > 0) {
    const M = [];
    if (r && Je(r.roles))
      for (const [$, D] of Object.entries(r.roles)) {
        if (M.length >= 3) break;
        Je(D) && D.camp === "友方" && M.push($);
      }
    const T = [];
    return y > 0 && T.push(`HP +${y}`), E > 0 && T.push(`MP +${E}`), z > 0 && T.push(`清除负面状态 ×${z}`), {
      kind: "rest",
      title: "休整恢复",
      subtitle: T.join(" · "),
      stamp: "REST",
      hpRecovered: y,
      mpRecovered: E,
      clearedDebuffs: z,
      allies: M
    };
  }
  if (r && u && Je(r.tasks) && Je(u.tasks))
    for (const [M, T] of Object.entries(r.tasks)) {
      if (!Je(T)) continue;
      const $ = Ee(T.progress) ?? 0, D = Math.max(1, Ee(T.maxProgress) ?? 1), L = Ee(T.risk) ?? 0, P = Math.max(0, Ee(T.maxRisk) ?? 0), q = We(T.note), W = q ? `${$}/${D} · ${q}` : `${$}/${D}`, ne = u.tasks[M];
      if (!Je(ne))
        return {
          kind: "quest",
          op: "add",
          title: M,
          subtitle: W,
          stamp: "NEW"
        };
      const te = Ee(ne.progress) ?? 0, J = Math.max(1, Ee(ne.maxProgress) ?? 1), j = Ee(ne.risk) ?? 0, U = Math.max(0, Ee(ne.maxRisk) ?? 0), F = We(ne.note);
      if ($ !== te || D !== J || L !== j || P !== U || q !== F) {
        const H = $ >= D || /完成|达成|结束|已交付/.test(q), w = P > 0 && L >= P || /失败|放弃|中止/.test(q);
        return {
          kind: "quest",
          op: H ? "done" : w ? "fail" : "update",
          title: M,
          subtitle: W,
          stamp: H ? "DONE" : w ? "FAIL" : "STEP"
        };
      }
    }
  const I = af(r, m), N = af(u, g);
  return I.location && N.location && I.location !== N.location ? {
    kind: "location",
    title: I.location,
    ...I.summary ? { subtitle: I.summary } : {},
    stamp: "ARRIVAL",
    currentLocation: I.location,
    previousLocation: N.location,
    ...I.summary ? { locationSummary: I.summary } : {}
  } : null;
}
function dE(n, i) {
  if (!i) return null;
  const o = gt(n, "mvu-base"), r = gt(i, "mvu-base"), u = gt(n, "d20-combat"), d = gt(i, "d20-combat"), f = gt(n, "items-economy"), m = gt(i, "items-economy"), g = u ? Ee(u.exp) : void 0, p = d ? Ee(d.exp) : void 0, h = g !== void 0 && p !== void 0 ? g - p : 0, y = lf(o, f), b = lf(r, m), x = y !== void 0 && b !== void 0 ? y - b : 0, E = u ? Ee(u.level) : void 0, S = d ? Ee(d.level) : void 0, _ = u ? Ee(u.maxHp) : void 0, z = d ? Ee(d.maxHp) : void 0, I = u ? Ee(u.maxMp) : void 0, N = d ? Ee(d.maxMp) : void 0, M = E !== void 0 && S !== void 0 && E > S ? {
    fromLevel: S,
    toLevel: E,
    ..._ !== void 0 && z !== void 0 ? { hpGain: Math.max(0, _ - z) } : {},
    ...I !== void 0 && N !== void 0 ? { mpGain: Math.max(0, I - N) } : {}
  } : null, T = Ev(f), $ = Ev(m), D = /* @__PURE__ */ new Set([...T.keys(), ...$.keys()]), L = [], P = [];
  for (const ne of D) {
    const te = (T.get(ne) ?? 0) - ($.get(ne) ?? 0);
    te > 0 ? L.push({ name: ne, delta: te }) : te < 0 && P.push({ name: ne, delta: te });
  }
  return M !== null || h !== 0 || x !== 0 || L.length > 0 || P.length > 0 ? {
    mode: M ? "level_up" : "loot",
    title: M ? "等级提升" : "战利品结算",
    ...h !== 0 ? { expDelta: h } : {},
    ...x !== 0 ? { currencyDelta: x } : {},
    ...g !== void 0 ? { currentExp: g } : {},
    ...y !== void 0 ? { currentCurrency: y } : {},
    ...E !== void 0 ? { level: E } : {},
    itemsGained: L,
    itemsLost: P,
    levelUp: M
  } : null;
}
function fE() {
  return {
    adapterId: oE,
    projectEnvironment: sE,
    projectActors: uE,
    detectVignetteSignal: cE,
    projectProgressionDelta: dE
  };
}
function mi(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function mE(n) {
  const i = n.atlas;
  if (!mi(i)) return [];
  const o = [], r = i.nodes;
  if (mi(r))
    for (const d of Object.values(r)) {
      if (!mi(d) || typeof d.name != "string") continue;
      const f = d.name.trim();
      if (!f) continue;
      const m = typeof d.summary == "string" ? d.summary.trim() : "", g = typeof d.danger == "string" ? d.danger : "", p = `[LOC_DOSSIER // ${f}]`, h = `${p}
${m || "已探索地标"}${g === "danger" ? " [曾发生交锋]" : ""}`;
      o.push({
        keyTag: p,
        keys: [f],
        content: h,
        order: 50
      });
    }
  const u = i.roster;
  if (mi(u))
    for (const d of Object.values(u)) {
      if (!mi(d) || typeof d.name != "string") continue;
      const f = d.name.trim();
      if (!f) continue;
      const m = typeof d.dossier == "string" ? d.dossier.trim() : "", g = Array.isArray(d.keywords) ? d.keywords.filter((b) => typeof b == "string") : [], p = [
        f,
        ...g.map((b) => b.trim()).filter((b) => b.length > 0 && b !== f)
      ];
      let h = "";
      if (Array.isArray(d.chronicle) && d.chronicle.length > 0) {
        const b = [];
        for (const x of d.chronicle)
          if (mi(x) && typeof x.text == "string" && x.text.trim()) {
            const E = typeof x.time == "string" && x.time.trim() ? x.time.trim() : "近期";
            b.push(`- [${E}] ${x.text.trim()}`);
          }
        b.length > 0 && (h = `
【近期经历】
${b.join(`
`)}`);
      }
      const y = `[CHAR_DOSSIER // ${f}]`;
      o.push({
        keyTag: y,
        keys: p,
        content: `${y}
${m}${h}`,
        order: 52
      });
    }
  return o;
}
var Dd = { exports: {} }, Co = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _v;
function gE() {
  if (_v) return Co;
  _v = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function o(r, u, d) {
    var f = null;
    if (d !== void 0 && (f = "" + d), u.key !== void 0 && (f = "" + u.key), "key" in u) {
      d = {};
      for (var m in u)
        m !== "key" && (d[m] = u[m]);
    } else d = u;
    return u = d.ref, {
      $$typeof: n,
      type: r,
      key: f,
      ref: u !== void 0 ? u : null,
      props: d
    };
  }
  return Co.Fragment = i, Co.jsx = o, Co.jsxs = o, Co;
}
var Nv;
function pE() {
  return Nv || (Nv = 1, Dd.exports = gE()), Dd.exports;
}
var C = pE(), Od = { exports: {} }, Se = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Tv;
function hE() {
  if (Tv) return Se;
  Tv = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), d = Symbol.for("react.consumer"), f = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), p = Symbol.for("react.memo"), h = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), x = Symbol.iterator;
  function E(k) {
    return k === null || typeof k != "object" ? null : (k = x && k[x] || k["@@iterator"], typeof k == "function" ? k : null);
  }
  var S = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, _ = Object.assign, z = {};
  function I(k, K, se) {
    this.props = k, this.context = K, this.refs = z, this.updater = se || S;
  }
  I.prototype.isReactComponent = {}, I.prototype.setState = function(k, K) {
    if (typeof k != "object" && typeof k != "function" && k != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, k, K, "setState");
  }, I.prototype.forceUpdate = function(k) {
    this.updater.enqueueForceUpdate(this, k, "forceUpdate");
  };
  function N() {
  }
  N.prototype = I.prototype;
  function M(k, K, se) {
    this.props = k, this.context = K, this.refs = z, this.updater = se || S;
  }
  var T = M.prototype = new N();
  T.constructor = M, _(T, I.prototype), T.isPureReactComponent = !0;
  var $ = Array.isArray;
  function D() {
  }
  var L = { H: null, A: null, T: null, S: null }, P = Object.prototype.hasOwnProperty;
  function q(k, K, se) {
    var ue = se.ref;
    return {
      $$typeof: n,
      type: k,
      key: K,
      ref: ue !== void 0 ? ue : null,
      props: se
    };
  }
  function W(k, K) {
    return q(k.type, K, k.props);
  }
  function ne(k) {
    return typeof k == "object" && k !== null && k.$$typeof === n;
  }
  function te(k) {
    var K = { "=": "=0", ":": "=2" };
    return "$" + k.replace(/[=:]/g, function(se) {
      return K[se];
    });
  }
  var J = /\/+/g;
  function j(k, K) {
    return typeof k == "object" && k !== null && k.key != null ? te("" + k.key) : K.toString(36);
  }
  function U(k) {
    switch (k.status) {
      case "fulfilled":
        return k.value;
      case "rejected":
        throw k.reason;
      default:
        switch (typeof k.status == "string" ? k.then(D, D) : (k.status = "pending", k.then(
          function(K) {
            k.status === "pending" && (k.status = "fulfilled", k.value = K);
          },
          function(K) {
            k.status === "pending" && (k.status = "rejected", k.reason = K);
          }
        )), k.status) {
          case "fulfilled":
            return k.value;
          case "rejected":
            throw k.reason;
        }
    }
    throw k;
  }
  function F(k, K, se, ue, me) {
    var oe = typeof k;
    (oe === "undefined" || oe === "boolean") && (k = null);
    var pe = !1;
    if (k === null) pe = !0;
    else
      switch (oe) {
        case "bigint":
        case "string":
        case "number":
          pe = !0;
          break;
        case "object":
          switch (k.$$typeof) {
            case n:
            case i:
              pe = !0;
              break;
            case h:
              return pe = k._init, F(
                pe(k._payload),
                K,
                se,
                ue,
                me
              );
          }
      }
    if (pe)
      return me = me(k), pe = ue === "" ? "." + j(k, 0) : ue, $(me) ? (se = "", pe != null && (se = pe.replace(J, "$&/") + "/"), F(me, K, se, "", function(Le) {
        return Le;
      })) : me != null && (ne(me) && (me = W(
        me,
        se + (me.key == null || k && k.key === me.key ? "" : ("" + me.key).replace(
          J,
          "$&/"
        ) + "/") + pe
      )), K.push(me)), 1;
    pe = 0;
    var re = ue === "" ? "." : ue + ":";
    if ($(k))
      for (var ge = 0; ge < k.length; ge++)
        ue = k[ge], oe = re + j(ue, ge), pe += F(
          ue,
          K,
          se,
          oe,
          me
        );
    else if (ge = E(k), typeof ge == "function")
      for (k = ge.call(k), ge = 0; !(ue = k.next()).done; )
        ue = ue.value, oe = re + j(ue, ge++), pe += F(
          ue,
          K,
          se,
          oe,
          me
        );
    else if (oe === "object") {
      if (typeof k.then == "function")
        return F(
          U(k),
          K,
          se,
          ue,
          me
        );
      throw K = String(k), Error(
        "Objects are not valid as a React child (found: " + (K === "[object Object]" ? "object with keys {" + Object.keys(k).join(", ") + "}" : K) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return pe;
  }
  function H(k, K, se) {
    if (k == null) return k;
    var ue = [], me = 0;
    return F(k, ue, "", "", function(oe) {
      return K.call(se, oe, me++);
    }), ue;
  }
  function w(k) {
    if (k._status === -1) {
      var K = k._result, se = K();
      se.then(
        function(ue) {
          (k._status === 0 || k._status === -1) && (k._status = 1, k._result = ue, se.status === void 0 && (se.status = "fulfilled", se.value = ue));
        },
        function(ue) {
          (k._status === 0 || k._status === -1) && (k._status = 2, k._result = ue, se.status === void 0 && (se.status = "rejected", se.reason = ue));
        }
      ), k._status === -1 && (k._status = 0, k._result = se);
    }
    if (k._status === 1) return k._result.default;
    throw k._result;
  }
  var V = typeof reportError == "function" ? reportError : function(k) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var K = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof k == "object" && k !== null && typeof k.message == "string" ? String(k.message) : String(k),
        error: k
      });
      if (!window.dispatchEvent(K)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", k);
      return;
    }
    console.error(k);
  };
  function O(k) {
    var K = L.T, se = {};
    se.types = K !== null ? K.types : null, L.T = se;
    try {
      var ue = k(), me = L.S;
      me !== null && me(se, ue), typeof ue == "object" && ue !== null && typeof ue.then == "function" && ue.then(D, V);
    } catch (oe) {
      V(oe);
    } finally {
      K !== null && se.types !== null && (K.types = se.types), L.T = K;
    }
  }
  function ie(k) {
    var K = L.T;
    if (K !== null) {
      var se = K.types;
      se === null ? K.types = [k] : se.indexOf(k) === -1 && se.push(k);
    } else O(ie.bind(null, k));
  }
  var de = {
    map: H,
    forEach: function(k, K, se) {
      H(
        k,
        function() {
          K.apply(this, arguments);
        },
        se
      );
    },
    count: function(k) {
      var K = 0;
      return H(k, function() {
        K++;
      }), K;
    },
    toArray: function(k) {
      return H(k, function(K) {
        return K;
      }) || [];
    },
    only: function(k) {
      if (!ne(k))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return k;
    }
  };
  return Se.Activity = y, Se.Children = de, Se.Component = I, Se.Fragment = o, Se.Profiler = u, Se.PureComponent = M, Se.StrictMode = r, Se.Suspense = g, Se.ViewTransition = b, Se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L, Se.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(k) {
      return L.H.useMemoCache(k);
    }
  }, Se.addTransitionType = ie, Se.cache = function(k) {
    return function() {
      return k.apply(null, arguments);
    };
  }, Se.cacheSignal = function() {
    return null;
  }, Se.cloneElement = function(k, K, se) {
    if (k == null)
      throw Error(
        "The argument must be a React element, but you passed " + k + "."
      );
    var ue = _({}, k.props), me = k.key;
    if (K != null)
      for (oe in K.key !== void 0 && (me = "" + K.key), K)
        !P.call(K, oe) || oe === "key" || oe === "__self" || oe === "__source" || oe === "ref" && K.ref === void 0 || (ue[oe] = K[oe]);
    var oe = arguments.length - 2;
    if (oe === 1) ue.children = se;
    else if (1 < oe) {
      for (var pe = Array(oe), re = 0; re < oe; re++)
        pe[re] = arguments[re + 2];
      ue.children = pe;
    }
    return q(k.type, me, ue);
  }, Se.createContext = function(k) {
    return k = {
      $$typeof: f,
      _currentValue: k,
      _currentValue2: k,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, k.Provider = k, k.Consumer = {
      $$typeof: d,
      _context: k
    }, k;
  }, Se.createElement = function(k, K, se) {
    var ue, me = {}, oe = null;
    if (K != null)
      for (ue in K.key !== void 0 && (oe = "" + K.key), K)
        P.call(K, ue) && ue !== "key" && ue !== "__self" && ue !== "__source" && (me[ue] = K[ue]);
    var pe = arguments.length - 2;
    if (pe === 1) me.children = se;
    else if (1 < pe) {
      for (var re = Array(pe), ge = 0; ge < pe; ge++)
        re[ge] = arguments[ge + 2];
      me.children = re;
    }
    if (k && k.defaultProps)
      for (ue in pe = k.defaultProps, pe)
        me[ue] === void 0 && (me[ue] = pe[ue]);
    return q(k, oe, me);
  }, Se.createRef = function() {
    return { current: null };
  }, Se.forwardRef = function(k) {
    return { $$typeof: m, render: k };
  }, Se.isValidElement = ne, Se.lazy = function(k) {
    return {
      $$typeof: h,
      _payload: { _status: -1, _result: k },
      _init: w
    };
  }, Se.memo = function(k, K) {
    return {
      $$typeof: p,
      type: k,
      compare: K === void 0 ? null : K
    };
  }, Se.startTransition = O, Se.unstable_useCacheRefresh = function() {
    return L.H.useCacheRefresh();
  }, Se.use = function(k) {
    return L.H.use(k);
  }, Se.useActionState = function(k, K, se) {
    return L.H.useActionState(k, K, se);
  }, Se.useCallback = function(k, K) {
    return L.H.useCallback(k, K);
  }, Se.useContext = function(k) {
    return L.H.useContext(k);
  }, Se.useDebugValue = function() {
  }, Se.useDeferredValue = function(k, K) {
    return L.H.useDeferredValue(k, K);
  }, Se.useEffect = function(k, K) {
    return L.H.useEffect(k, K);
  }, Se.useEffectEvent = function(k) {
    return L.H.useEffectEvent(k);
  }, Se.useId = function() {
    return L.H.useId();
  }, Se.useImperativeHandle = function(k, K, se) {
    return L.H.useImperativeHandle(k, K, se);
  }, Se.useInsertionEffect = function(k, K) {
    return L.H.useInsertionEffect(k, K);
  }, Se.useLayoutEffect = function(k, K) {
    return L.H.useLayoutEffect(k, K);
  }, Se.useMemo = function(k, K) {
    return L.H.useMemo(k, K);
  }, Se.useOptimistic = function(k, K) {
    return L.H.useOptimistic(k, K);
  }, Se.useReducer = function(k, K, se) {
    return L.H.useReducer(k, K, se);
  }, Se.useRef = function(k) {
    return L.H.useRef(k);
  }, Se.useState = function(k) {
    return L.H.useState(k);
  }, Se.useSyncExternalStore = function(k, K, se) {
    return L.H.useSyncExternalStore(
      k,
      K,
      se
    );
  }, Se.useTransition = function() {
    return L.H.useTransition();
  }, Se.version = "19.3.1", Se;
}
var Mv;
function wf() {
  return Mv || (Mv = 1, Od.exports = hE()), Od.exports;
}
var Be = wf();
const bs = {
  default: {
    id: "default",
    name: "默认深灰",
    description: "中性深色工作台配色",
    palette: {
      bg: "#12141c",
      surface: "#1b1f2b",
      card: "#242a3a",
      accent: "#5b8cff",
      gold: "#f0b90b",
      cyan: "#38bdf8",
      crimson: "#f6465d",
      text: "#eef1f7"
    }
  },
  hd2d: {
    id: "hd2d",
    name: "HD-2D 翡翠金",
    description: "经典翡翠暗底配琥珀金边",
    palette: {
      bg: "#050d08",
      surface: "#08150d",
      card: "#0c1d13",
      accent: "#00ff66",
      gold: "#ffcc00",
      cyan: "#38f2ff",
      crimson: "#ff2e55",
      text: "#f4fce8"
    }
  },
  cyber: {
    id: "cyber",
    name: "暗夜霓虹",
    description: "深蓝赛博底色配青粉霓虹",
    palette: {
      bg: "#050814",
      surface: "#0a1024",
      card: "#0f1833",
      accent: "#38f2ff",
      gold: "#f472b6",
      cyan: "#60a5fa",
      crimson: "#fb7185",
      text: "#eef6ff"
    }
  },
  parchment: {
    id: "parchment",
    name: "羊皮纸暗金",
    description: "典籍暗褐底色配古金强调",
    palette: {
      bg: "#14100b",
      surface: "#1c160f",
      card: "#241c13",
      accent: "#d97706",
      gold: "#eab308",
      cyan: "#38bdf8",
      crimson: "#ef4444",
      text: "#f5efe6"
    }
  }
}, vE = [
  bs.default,
  bs.hd2d,
  bs.cyber,
  bs.parchment
];
function Ho(n) {
  return n === "hd2d" || n === "cyber" || n === "parchment" || n === "default" ? n : "default";
}
const yE = /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]/, kv = /^(?:我方状态|己方状态|友方状态|队友状态|主角状态|敌方状态)[:：]/, wv = /^(?:(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力)|MP|SP|AC|DC)(?:[:：\s\d/（([]|$)/i, bE = /(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力|MP|SP|AC|DC)\s*[:：]?\s*-?\d+(?:\s*\/\s*\d+)?/gi;
function Ls(n) {
  return n.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function ut(n) {
  return n.trim().replace(/^(\*\*|__|`)([\s\S]+?)\1$/, "$2").trim();
}
function xE(n) {
  return n.replace(/\s*[[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
}
function Mo(n) {
  const i = [];
  let o = "", r = 0;
  for (let d = 0; d < n.length; d++) {
    const f = n.charAt(d);
    if (f === "(" || f === "（" || f === "[" || f === "【")
      r++, o += f;
    else if (f === ")" || f === "）" || f === "]" || f === "】")
      r = Math.max(0, r - 1), o += f;
    else if ((f === "|" || f === "｜") && r === 0) {
      const m = Ls(o.trim());
      m && i.push(m), o = "";
    } else
      o += f;
  }
  const u = Ls(o.trim());
  return u && i.push(u), i;
}
function Dv(n, i = "", o) {
  const r = `${n} ${i}`;
  return /大成功|暴击|CRITICAL|CRIT\b/i.test(r) ? "crit" : /大失败|CRITICAL\s*FAIL|FUMBLE/i.test(r) ? "fumble" : /失败|未通过|闪避|未命中|未破防|格挡|MISS|FAIL/i.test(r) ? "miss" : "hit";
}
function SE(n) {
  const i = n.trim();
  if (!i) return "day";
  const o = i.match(/(\d{1,2})\s*[:：]\s*\d{2}/), r = o ? Number(o[1]) : -1;
  return /夜|凌晨|午夜|深夜|子时|亥时|丑时/.test(i) || r >= 20 || r >= 0 && r < 5 ? "night" : /黄昏|傍晚|夕阳|日落|暮|酉时/.test(i) || r >= 17 && r < 20 ? "dusk" : "day";
}
function CE(n, i) {
  const o = n.replace(/\r\n?/g, `
`).split(`
`).map(($) => Ls($.trim())).filter(Boolean);
  let r = !1, u = !1, d = "", f = "", m = "", g = "", p = "", h = "", y = "", b = "";
  const x = [], E = [], S = [], _ = [], z = [], I = () => S.length > 0 ? S[S.length - 1] ?? null : null, N = ($ = !1) => {
    const D = I();
    if (!D || $) {
      const L = { topic: "", formula: "", result: "", effect: "" };
      return S.push(L), L;
    }
    return D;
  };
  for (const $ of o)
    if (/^类型[:：]/.test($)) {
      let D = !1, L = !1, P = "";
      for (const q of Mo($)) {
        let W;
        if (W = q.match(/^类型[:：]\s*(.+)$/)) {
          const ne = ut(W[1] ?? "");
          /结算/.test(ne) ? (u = !0, L = !0) : /检定|探索|事件|非战/.test(ne) && (r = !0, D = !0);
        } else (W = q.match(/^回合[:：]\s*(.+)$/)) ? d = ut(W[1] ?? "") : (W = q.match(/^先攻[:：]\s*(.+)$/)) ? f = ut(W[1] ?? "") : (W = q.match(/^项目[:：]\s*(.+)$/)) && (P = ut(W[1] ?? ""), m || (m = P));
      }
      if (D || P && !L && !u) {
        const q = I(), W = N(
          !!(q && (q.formula || q.result || q.effect || q.topic))
        );
        P && (W.topic = P);
      }
    } else if (/^项目[:：]/.test($)) {
      const D = ut($.replace(/^项目[:：]\s*/, ""));
      if (m || (m = D), !u) {
        r = !0;
        const L = I(), P = N(
          !!(L && (L.formula || L.result || L.effect || L.topic))
        );
        P.topic = D;
      }
    } else if (/^变动[:：]/.test($)) {
      const D = ut($.replace(/^变动[:：]\s*/, ""));
      D && _.push(D), !r && x.length === 0 && !d && (u = !0);
    } else if (/^规则[:：]/.test($)) {
      const D = ut($.replace(/^规则[:：]\s*/, ""));
      D && z.push(D);
    } else if (/^基线[:：]/.test($)) {
      const D = ut($.replace(/^基线[:：]\s*/, ""));
      D && (g = g ? `${g}；${D}` : D);
    } else if (/^结算[:：]/.test($)) {
      const D = ut($.replace(/^结算[:：]\s*/, ""));
      D && (p = p ? `${p} | ${D}` : D);
    } else if (yE.test($)) {
      const D = /^敌方/.test($), L = /^(?:友方|队友)/.test($);
      let P = "", q = "", W = "", ne = "";
      for (const te of Mo($)) {
        let J;
        (J = te.match(
          /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]\s*(.+)$/
        )) ? P = ut(J[1] ?? "") : (J = te.match(/^检定[:：]\s*(.+)$/)) ? q = ut(J[1] ?? "") : (J = te.match(/^结果[:：]\s*(.+)$/)) ? W = ut(J[1] ?? "") : (J = te.match(/^伤害[:：]\s*(.+)$/)) && (ne = ut(J[1] ?? ""));
      }
      (P || q || W || ne) && x.push({
        side: D ? "foe" : "ally",
        isCompanion: L,
        move: P,
        roll: q,
        result: W,
        dmg: ne,
        outcome: Dv(W, q)
      });
    } else if (kv.test($)) {
      const D = /^敌方/.test($) ? "foe" : "ally", L = $.replace(kv, "").trim(), P = Mo(L), q = (te) => {
        const J = te.replace(/\*\*|__|`/g, "").trim();
        return !J || wv.test(J) ? !1 : /HP[:：]?\s*-?\d+\s*\/\s*\d+/i.test(J) || /[^\s|｜[\]]+\s*\[[^\]]+\]/.test(J);
      }, W = [];
      for (const te of P)
        W.length > 0 && !q(te) ? W[W.length - 1] = `${W[W.length - 1]} | ${te}` : W.push(te);
      const ne = W.length > 1 && W.every(q) ? W : [L];
      for (const te of ne) {
        const J = te.replace(/\*\*|__|`/g, "").trim(), j = J.match(/HP[:：]?\s*(-?\d+)\s*\/\s*(\d+)/i), U = J.match(/\[([^\]]+)\]/), F = J.replace(/HP[:：]?\s*-?\d+\s*\/\s*\d+/i, "").replace(/\[[^\]]+\]/g, "").split(/[|｜]+/).map((O) => O.replace(/\s+/g, " ").trim()).filter(Boolean), H = F.join(" · ") || (D === "foe" ? "敌方" : "主角"), V = (F.find((O) => !wv.test(O)) ?? F[0] ?? "").replace(bE, "").replace(/\s+/g, " ").trim() || (D === "foe" ? "敌方" : "主角");
        E.push({
          side: D,
          name: H,
          actorName: V,
          hp: j ? Number(j[1]) : null,
          maxHp: j ? Number(j[2]) : null,
          tag: U != null && U[1] ? U[1].trim() : ""
        });
      }
    } else if (/^公式[:：]/.test($)) {
      r = !0;
      const D = I(), L = N(!!(D && (D.formula || D.result)));
      for (const P of Mo($)) {
        let q;
        (q = P.match(/^公式[:：]\s*(.+)$/)) ? (L.formula = ut(q[1] ?? ""), h = L.formula) : (q = P.match(/^结果[:：]\s*(.+)$/)) ? (L.result = ut(q[1] ?? ""), y = L.result) : (q = P.match(/^项目[:：]\s*(.+)$/)) && (L.topic = ut(q[1] ?? ""), m || (m = L.topic));
      }
    } else if (/^效果[:：]/.test($)) {
      const D = ut($.replace(/^效果[:：]\s*/, ""));
      if (b = D, r || I()) {
        const L = N(!1);
        L.effect = L.effect ? `${L.effect}；${D}` : D;
      }
    }
  const M = S.filter(($) => $.formula || $.result || $.effect).map(($) => ({
    topic: $.topic,
    formula: $.formula,
    result: $.result,
    effect: $.effect,
    outcome: Dv($.result, $.formula)
  }));
  return {
    mode: u && !r && x.length === 0 ? "settlement" : r && x.length === 0 ? "check" : "combat",
    isCheck: r,
    isSettlement: u,
    round: d,
    init: f,
    topic: m,
    actions: x,
    statuses: E,
    checks: M,
    changes: _,
    rules: z,
    baseline: g,
    settlement: p,
    formula: h,
    result: y,
    effect: b,
    rawLines: o
  };
}
function AE(n) {
  const i = n.replace(/\r\n?/g, `
`).split(`
`).map((p) => Ls(p.trim())).filter(Boolean);
  let o = "未知角色", r = "未知角色", u = "中立", d = "", f = "", m = [];
  const g = [];
  for (const p of i) {
    let h;
    if (h = p.match(/^目标[:：]\s*(.+)$/)) {
      o = (h[1] ?? "").replace(/\*\*|__|`/g, "").trim() || "未知角色";
      const y = [...o.matchAll(/[[【（(]([^\]】）)]+)[\]】）)]/g)].map((E) => (E[1] ?? "").trim()).filter(Boolean), b = xE(o);
      b ? r = b : r = y.filter((S) => !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(S))[0] ?? (o.replace(/[[【（(\]】）)]/g, "").trim() || o);
      const x = y.find((E) => /友方|敌方|敌对|中立|首领|反派|BOSS/i.test(E)) ?? (y.length > 0 ? y[y.length - 1] ?? "" : "");
      x && (u = x);
    } else (h = p.match(/^职业[:：]\s*(.+)$/)) ? d = ut(h[1] ?? "") : (h = p.match(/^面板[:：]\s*(.+)$/)) ? f = ut(h[1] ?? "") : (h = p.match(/^触发词[:：]\s*(.+)$/)) ? m = (h[1] ?? "").replace(/\*\*|__|`/g, "").split(/[,，、/|;；]+/).map((y) => y.trim()).filter(Boolean) : (h = p.match(/^([^:：]{2,8})[:：]\s*(.+)$/)) ? g.push({
      key: (h[1] ?? "").trim(),
      value: ut(h[2] ?? "")
    }) : g.push({ key: "档案", value: p });
  }
  return {
    target: o,
    coreName: r,
    camp: u,
    isEnemy: /敌方|敌对|首领|反派|BOSS/i.test(u),
    role: d,
    panel: f,
    keywords: m,
    details: g
  };
}
function EE(n) {
  const i = n.replace(/\r?\n/g, " ").replace(/^\s*⏱\s*/, "").trim(), o = Mo(i), r = o[0] ?? i, u = o[1] ?? "", d = o.slice(2);
  return {
    raw: i,
    time: r,
    location: u,
    extras: d,
    atmosphere: SE(r || i)
  };
}
function _E(n) {
  const i = n.replace(/\r\n?/g, `
`).split(`
`).map((u) => u.trim()).filter(Boolean), o = i[0] ?? "", r = o.length > 42 ? `${o.slice(0, 42)}…` : o;
  return {
    raw: n.trim(),
    lines: i,
    summary: r
  };
}
function NE(n) {
  const i = [], o = /(?:^|\n)```[^\n]*\n[\s\S]*?(?:\n```(?=\s*(?:\n|$))|$)/g;
  let r;
  for (; (r = o.exec(n)) !== null; )
    i.push({ start: r.index, end: r.index + r[0].length });
  return i;
}
function TE(n, i) {
  for (const o of i)
    if (n >= o.start && n < o.end) return !0;
  return !1;
}
const Y0 = /* @__PURE__ */ new Set(["fight", "character", "time", "director_notes"]), ME = /^[a-z][a-z0-9_-]{0,31}$/i;
function kE(n) {
  if (!n || n.length === 0) return [];
  const i = /* @__PURE__ */ new Set(), o = [];
  for (const r of n) {
    const u = r.trim().toLowerCase();
    !u || Y0.has(u) || !ME.test(u) || i.has(u) || (i.add(u), o.push(u));
  }
  return o;
}
function wE(n, i, o) {
  const r = n.slice(i);
  if (o === "time") {
    const d = r.search(/\r?\n/);
    return d === -1 ? n.length : i + d;
  }
  const u = r.search(/\r?\n\s*\r?\n|\r?\n<\/?[a-zA-Z][\w-]*\b/);
  return u === -1 ? n.length : i + u;
}
const DE = /<(fight|character|time|director_notes)(?:\s[^>]*)?>/gi;
function OE(n, i, o) {
  const r = n.replace(/\r\n?/g, `
`);
  if (!r) return [];
  const u = kE(i), d = new Set(u), f = u.length > 0 ? new RegExp(
    `<((?:fight|character|time|director_notes|${u.join("|")}))(?:\\s[^>]*)?>`,
    "gi"
  ) : DE, m = NE(r), g = [];
  let p = 0;
  f.lastIndex = 0;
  let h;
  for (; (h = f.exec(r)) !== null; ) {
    const b = h.index;
    if (b < p || TE(b, m))
      continue;
    const x = (h[1] ?? "").toLowerCase(), E = Y0.has(x), S = !E && d.has(x);
    if (!E && !S)
      continue;
    const _ = x, z = b + h[0].length, I = new RegExp(`</${_}\\s*>`, "gi"), N = new RegExp(`<${_}(?:\\s[^>]*)?>`, "gi");
    I.lastIndex = z, N.lastIndex = z;
    const M = I.exec(r), T = N.exec(r);
    let $, D, L = !1;
    if (M && (!T || M.index < T.index))
      $ = r.slice(z, M.index).trim(), D = M.index + M[0].length;
    else {
      const q = wE(r, z, _);
      $ = r.slice(z, q).trim(), D = q, L = !0;
    }
    const P = r.slice(p, b);
    P.trim().length > 0 && g.push({ kind: "markdown", text: P }), _ === "fight" ? g.push({
      kind: "fight",
      raw: $,
      parsed: CE($),
      unclosed: L
    }) : _ === "character" ? g.push({
      kind: "character",
      raw: $,
      parsed: AE($),
      unclosed: L
    }) : _ === "time" ? g.push({
      kind: "time",
      raw: $,
      parsed: EE($),
      unclosed: L
    }) : _ === "director_notes" ? g.push({
      kind: "director_notes",
      raw: $,
      parsed: _E($),
      unclosed: L
    }) : g.push({
      kind: "custom",
      tagName: _,
      raw: $,
      unclosed: L
    }), p = D, f.lastIndex = p;
  }
  const y = r.slice(p);
  return y.trim().length > 0 && g.push({ kind: "markdown", text: y }), g;
}
function RE(n, i) {
  return !Number.isFinite(n) || !Number.isFinite(i) || i <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(n / i * 100)));
}
function Ov(n) {
  switch (n) {
    case "crit":
      return "mvu-tag-pill mvu-tag-pill-gold";
    case "miss":
    case "fumble":
      return "mvu-tag-pill mvu-tag-pill-crimson";
    case "hit":
      return "mvu-tag-pill mvu-tag-pill-accent";
  }
}
function jE(n) {
  switch (n) {
    case "night":
      return "🌙";
    case "dusk":
      return "🌇";
    case "day":
      return "☀";
  }
}
function UE(n) {
  const [i, o] = Be.useState(!n.defaultFolded), r = n.data, u = r.mode === "settlement" ? `结算 · ${r.topic || "重要变动"}` : r.mode === "check" ? `检定 · ${r.topic || "技能判定"}` : `战斗 · ${r.round || "交锋"}`;
  if (!i)
    return /* @__PURE__ */ C.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-tag-folded",
        "data-mvu-card": "fight",
        "data-mvu-fight-mode": r.mode,
        onClick: () => o(!0),
        children: [
          /* @__PURE__ */ C.jsxs("span", { children: [
            "▸ ",
            r.mode === "settlement" ? "✦" : "⚔",
            " ",
            u,
            "（点击展开）"
          ] }),
          /* @__PURE__ */ C.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-gold", children: "展开" })
        ]
      }
    );
  const d = r.mode === "settlement" ? "SETTLEMENT" : r.init ? r.init : r.mode === "check" ? "CHECK" : "COMBAT", f = r.mode === "settlement" || r.init ? "mvu-tag-pill mvu-tag-pill-gold" : r.mode === "check" ? "mvu-tag-pill mvu-tag-pill-accent" : "mvu-tag-pill mvu-tag-pill-crimson", m = r.mode === "settlement" ? r.changes.length > 0 || r.rules.length > 0 || !!r.effect || !!r.settlement : r.mode === "check" ? r.checks.length > 0 || r.rules.length > 0 || !!r.formula || !!r.result || !!r.effect : r.actions.length > 0 || r.statuses.length > 0 || !!r.effect || !!r.settlement || !!r.baseline, g = r.checks.length > 0 ? r.checks : r.formula || r.result || r.effect ? [
    {
      topic: r.topic,
      formula: r.formula,
      result: r.result,
      effect: r.effect,
      outcome: "hit"
    }
  ] : [];
  return /* @__PURE__ */ C.jsx(
    "div",
    {
      className: `mvu-tag-frame${r.mode === "combat" ? " mvu-tag-frame-war" : ""}`,
      "data-mvu-card": "fight",
      "data-mvu-fight-mode": r.mode,
      children: /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-shell", children: [
        /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-head", children: [
          /* @__PURE__ */ C.jsxs("span", { className: "mvu-tag-title", children: [
            /* @__PURE__ */ C.jsx("span", { className: "mvu-tag-gem" }),
            /* @__PURE__ */ C.jsx("span", { children: u })
          ] }),
          /* @__PURE__ */ C.jsx("span", { className: f, children: d })
        ] }),
        /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-body", children: [
          r.mode === "settlement" ? /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
            r.changes.map((p, h) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ C.jsx("span", { children: "▸ 变动" }) }),
              /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: p })
            ] }, `ch-${h}`)),
            r.rules.map((p, h) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ C.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: p })
            ] }, `rl-${h}`)),
            r.effect ? /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: r.effect }) }) : null,
            r.settlement ? /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ C.jsx("span", { children: "▸ 结算" }) }),
              /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: r.settlement })
            ] }) : null
          ] }) : r.mode === "check" ? /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
            g.map((p, h) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-check-group", children: [
              p.formula || p.result ? /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-row", children: [
                /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-row-top", children: [
                  /* @__PURE__ */ C.jsx("span", { children: p.topic || (g.length > 1 ? `检定 #${h + 1}` : r.topic || "检定算式") }),
                  /* @__PURE__ */ C.jsx("span", { className: Ov(p.outcome), children: p.result || "结算" })
                ] }),
                p.formula ? /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: p.formula }) : null
              ] }) : null,
              p.effect ? /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: p.effect }) }) : null
            ] }, `ck-${h}`)),
            r.rules.map((p, h) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ C.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: p })
            ] }, `crl-${h}`))
          ] }) : /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
            r.actions.map((p, h) => /* @__PURE__ */ C.jsxs(
              "div",
              {
                className: `mvu-tag-row${p.side === "foe" ? " mvu-tag-row-foe" : ""}`,
                children: [
                  /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-row-top", children: [
                    /* @__PURE__ */ C.jsxs("span", { children: [
                      p.side === "foe" ? "▪ 敌: " : p.isCompanion ? "▸ 友: " : "▸ 我: ",
                      p.move || "行动"
                    ] }),
                    p.result || p.dmg ? /* @__PURE__ */ C.jsx(
                      "span",
                      {
                        className: p.side === "foe" ? "mvu-tag-pill mvu-tag-pill-crimson" : Ov(p.outcome),
                        children: `${p.result}${p.dmg ? ` ${p.dmg}` : ""}`.trim()
                      }
                    ) : null
                  ] }),
                  p.roll ? /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: p.roll }) : null
                ]
              },
              `act-${h}`
            )),
            r.statuses.map((p, h) => {
              const y = p.hp !== null && p.maxHp !== null ? RE(p.hp, p.maxHp) : 100, b = p.side === "foe" || y <= 30 ? "mvu-tag-fill mvu-tag-fill-foe" : y <= 60 ? "mvu-tag-fill mvu-tag-fill-mid" : "mvu-tag-fill", x = `${p.hp !== null && p.maxHp !== null ? `HP ${p.hp}/${p.maxHp}` : ""}${p.tag ? ` [${p.tag}]` : ""}`.trim() || "状态";
              return /* @__PURE__ */ C.jsxs(
                "div",
                {
                  className: `mvu-tag-row${p.side === "foe" ? " mvu-tag-row-foe" : ""}`,
                  children: [
                    /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-row-top", children: [
                      /* @__PURE__ */ C.jsx("span", { children: p.name }),
                      /* @__PURE__ */ C.jsx(
                        "span",
                        {
                          className: `mvu-tag-pill ${p.side === "foe" ? "mvu-tag-pill-crimson" : "mvu-tag-pill-accent"}`,
                          children: x
                        }
                      )
                    ] }),
                    p.hp !== null && p.maxHp !== null ? /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-track", children: /* @__PURE__ */ C.jsx("div", { className: b, style: { width: `${y}%` } }) }) : null
                  ]
                },
                `st-${h}`
              );
            }),
            r.effect ? /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: r.effect }) }) : null,
            r.settlement ? /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ C.jsx("span", { children: "▸ 结算" }) }),
              /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: r.settlement })
            ] }) : null,
            r.baseline ? /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-row mvu-tag-row-muted", children: [
              /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ C.jsx("span", { children: "▸ 基线" }) }),
              /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: r.baseline })
            ] }) : null
          ] }),
          !m && r.rawLines.length > 0 ? r.rawLines.map((p, h) => /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-row", children: /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: p }) }, `raw-${h}`)) : null
        ] })
      ] })
    }
  );
}
function zE(n) {
  const i = n.data;
  return /* @__PURE__ */ C.jsx(
    "div",
    {
      className: `mvu-tag-frame${i.isEnemy ? " mvu-tag-frame-war" : ""}`,
      "data-mvu-card": "character",
      "data-mvu-char-camp": i.camp,
      children: /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-shell", children: [
        /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-head", children: [
          /* @__PURE__ */ C.jsxs("span", { className: "mvu-tag-title", children: [
            /* @__PURE__ */ C.jsx("span", { className: "mvu-tag-gem" }),
            /* @__PURE__ */ C.jsxs("span", { children: [
              "◈ ",
              i.target
            ] })
          ] }),
          /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-pills", children: [
            /* @__PURE__ */ C.jsx(
              "span",
              {
                className: `mvu-tag-pill ${i.isEnemy ? "mvu-tag-pill-crimson" : "mvu-tag-pill-accent"}`,
                children: i.camp
              }
            ),
            n.onSaveCharacter ? /* @__PURE__ */ C.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                "data-mvu-char-save": "true",
                onClick: () => {
                  var o;
                  return (o = n.onSaveCharacter) == null ? void 0 : o.call(n, n.raw, i);
                },
                children: "入档"
              }
            ) : null
          ] })
        ] }),
        /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-body", children: [
          i.role || i.panel ? /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-pills", children: [
            i.role ? /* @__PURE__ */ C.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-gold", children: i.role }) : null,
            i.panel ? /* @__PURE__ */ C.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-cyan", children: i.panel }) : null
          ] }) : null,
          i.keywords.length > 0 ? /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-pills", children: i.keywords.map((o, r) => /* @__PURE__ */ C.jsxs("span", { className: "mvu-tag-pill", children: [
            "#",
            o
          ] }, `kw-${r}`)) }) : null,
          i.details.map((o, r) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-row", children: [
            /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ C.jsxs("span", { children: [
              "▸ ",
              o.key
            ] }) }),
            /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: o.value })
          ] }, `det-${r}`))
        ] })
      ] })
    }
  );
}
function $E(n) {
  const i = n.data;
  return /* @__PURE__ */ C.jsxs(
    "div",
    {
      className: `mvu-time-slate mvu-time-atmo-${i.atmosphere}`,
      "data-mvu-card": "time",
      "data-mvu-atmo": i.atmosphere,
      children: [
        /* @__PURE__ */ C.jsx("span", { className: "mvu-time-icon", "aria-hidden": "true", children: jE(i.atmosphere) }),
        /* @__PURE__ */ C.jsx("span", { className: "mvu-time-main", children: i.time || i.raw }),
        i.location ? /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
          /* @__PURE__ */ C.jsx("span", { className: "mvu-time-sep", children: "|" }),
          /* @__PURE__ */ C.jsx("span", { className: "mvu-time-loc", children: i.location })
        ] }) : null,
        i.extras.map((o, r) => /* @__PURE__ */ C.jsx("span", { className: "mvu-tag-pill", children: o }, `ex-${r}`))
      ]
    }
  );
}
function LE(n) {
  return /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-frame", "data-mvu-card": "custom", "data-mvu-custom-tag": n.tagName, children: /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-shell", children: [
    /* @__PURE__ */ C.jsxs("div", { className: "mvu-tag-head", children: [
      /* @__PURE__ */ C.jsxs("span", { className: "mvu-tag-title", children: [
        /* @__PURE__ */ C.jsx("span", { className: "mvu-tag-gem" }),
        /* @__PURE__ */ C.jsx("span", { children: n.title ?? n.tagName })
      ] }),
      /* @__PURE__ */ C.jsx("span", { className: "mvu-tag-pill", children: n.errorReason ? "FALLBACK" : n.tagName.toUpperCase() })
    ] }),
    /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-body", children: /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-row", children: /* @__PURE__ */ C.jsx("div", { className: "mvu-tag-sub", children: n.raw }) }) })
  ] }) });
}
function HE(n, i) {
  return !Number.isFinite(n) || !Number.isFinite(i) || i <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(n / i * 100)));
}
function BE(n) {
  switch (n) {
    case "primary":
      return "mvu-btn-primary";
    case "warning":
      return "mvu-btn-warn";
    case "danger":
      return "mvu-btn-danger";
    default:
      return "";
  }
}
function IE(n, i) {
  return n === "danger" ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : n === "warning" ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : n === "primary" ? "mvu-dpanel-fill mvu-dpanel-fill-primary" : i <= 25 ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : i <= 55 ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : "mvu-dpanel-fill";
}
function Rv(n) {
  const i = n.pendingConfirmKey === n.actionKey, o = BE(n.action.tone), r = n.compact ? "mvu-btn mvu-touch-btn mvu-btn-compact" : "mvu-btn mvu-touch-btn", u = () => {
    if (!n.action.disabled) {
      if (n.action.confirmText && !i) {
        n.onRequestConfirm(n.actionKey);
        return;
      }
      n.onRequestConfirm(null), n.onExecute(n.action);
    }
  };
  return /* @__PURE__ */ C.jsxs("span", { className: "mvu-dpanel-action-wrap", children: [
    /* @__PURE__ */ C.jsx(
      "button",
      {
        type: "button",
        className: `${r}${o ? ` ${o}` : ""}`,
        disabled: !!n.action.disabled,
        "data-mvu-panel-action": `${n.pluginId}:${n.action.actionType}`,
        onClick: u,
        children: i ? `确认：${n.action.confirmText}` : n.action.label
      }
    ),
    i ? /* @__PURE__ */ C.jsx(
      "button",
      {
        type: "button",
        className: "mvu-btn mvu-touch-btn mvu-btn-compact",
        "data-mvu-panel-action-cancel": "true",
        onClick: () => n.onRequestConfirm(null),
        children: "取消"
      }
    ) : null
  ] });
}
function PE(n) {
  const [i, o] = Be.useState(null), [r, u] = Be.useState(
    null
  ), d = (m) => {
    if (!n.onDispatchAction) {
      u({ ok: !1, text: "当前宿主未接入动作派发通道" });
      return;
    }
    try {
      const g = n.onDispatchAction(n.spec.pluginId, m.actionType, m.params);
      g && !g.ok ? u({ ok: !1, text: g.reason || "操作被规则拒绝" }) : u(null);
    } catch (g) {
      u({
        ok: !1,
        text: g instanceof Error ? g.message : "操作执行异常"
      });
    }
  }, f = (m, g, p) => {
    const h = `${g}-w-${p}`;
    switch (m.kind) {
      case "stat_bar": {
        const y = HE(m.value, m.max), b = m.unit ? ` ${m.unit}` : "";
        return /* @__PURE__ */ C.jsxs("div", { className: "mvu-dpanel-stat", "data-mvu-widget": "stat_bar", children: [
          /* @__PURE__ */ C.jsxs("div", { className: "mvu-dpanel-row", children: [
            /* @__PURE__ */ C.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
            /* @__PURE__ */ C.jsxs("span", { className: "mvu-dpanel-value", children: [
              m.value,
              "/",
              m.max,
              b
            ] })
          ] }),
          /* @__PURE__ */ C.jsx("div", { className: "mvu-dpanel-track", children: /* @__PURE__ */ C.jsx("div", { className: IE(m.tone, y), style: { width: `${y}%` } }) })
        ] }, h);
      }
      case "key_value":
        return /* @__PURE__ */ C.jsxs("div", { className: "mvu-dpanel-kv", "data-mvu-widget": "key_value", children: [
          /* @__PURE__ */ C.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
          /* @__PURE__ */ C.jsx("span", { className: "mvu-dpanel-value", children: m.value })
        ] }, h);
      case "tag_list":
        return /* @__PURE__ */ C.jsxs("div", { className: "mvu-dpanel-tags", "data-mvu-widget": "tag_list", children: [
          m.label ? /* @__PURE__ */ C.jsx("div", { className: "mvu-dpanel-label", children: m.label }) : null,
          /* @__PURE__ */ C.jsx("div", { className: "mvu-dpanel-tag-row", children: m.tags.length === 0 ? /* @__PURE__ */ C.jsx("span", { className: "mvu-drawer-meta", children: "（无）" }) : m.tags.map((y, b) => /* @__PURE__ */ C.jsx("span", { className: "mvu-chip", children: y }, `${h}-t-${b}`)) })
        ] }, h);
      case "text":
        return /* @__PURE__ */ C.jsx("p", { className: "mvu-dpanel-text", "data-mvu-widget": "text", children: m.content }, h);
      case "action_row":
        return /* @__PURE__ */ C.jsx("div", { className: "mvu-dpanel-actions", "data-mvu-widget": "action_row", children: m.actions.map((y, b) => /* @__PURE__ */ C.jsx(
          Rv,
          {
            pluginId: n.spec.pluginId,
            action: y,
            actionKey: `${h}-a-${b}`,
            pendingConfirmKey: i,
            onRequestConfirm: o,
            onExecute: d
          },
          `${h}-a-${b}`
        )) }, h);
      case "item_list":
        return /* @__PURE__ */ C.jsxs("div", { className: "mvu-dpanel-list", "data-mvu-widget": "item_list", children: [
          m.title ? /* @__PURE__ */ C.jsx("div", { className: "mvu-dpanel-label", children: m.title }) : null,
          m.items.length === 0 ? /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-meta", children: "（暂无条目）" }) : m.items.map((y) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-dpanel-list-item", children: [
            /* @__PURE__ */ C.jsxs("div", { className: "mvu-dpanel-list-info", children: [
              /* @__PURE__ */ C.jsx("span", { className: "mvu-dpanel-item-name", children: y.label }),
              y.detail ? /* @__PURE__ */ C.jsx("span", { className: "mvu-dpanel-item-detail", children: y.detail }) : null
            ] }),
            y.action ? /* @__PURE__ */ C.jsx(
              Rv,
              {
                pluginId: n.spec.pluginId,
                action: y.action,
                actionKey: `${h}-item-${y.id}`,
                pendingConfirmKey: i,
                onRequestConfirm: o,
                onExecute: d,
                compact: !0
              }
            ) : null
          ] }, y.id))
        ] }, h);
      case "divider":
        return /* @__PURE__ */ C.jsx("hr", { className: "mvu-dpanel-divider", "data-mvu-widget": "divider" }, h);
    }
  };
  return /* @__PURE__ */ C.jsxs(
    "section",
    {
      className: "mvu-dpanel",
      "data-mvu-panel": n.spec.panelId,
      "data-mvu-panel-plugin": n.spec.pluginId,
      children: [
        /* @__PURE__ */ C.jsxs("header", { className: "mvu-dpanel-head", children: [
          /* @__PURE__ */ C.jsxs("div", { className: "mvu-dpanel-titles", children: [
            /* @__PURE__ */ C.jsx("h4", { className: "mvu-dpanel-title", children: n.spec.title }),
            n.spec.subtitle ? /* @__PURE__ */ C.jsx("p", { className: "mvu-dpanel-subtitle", children: n.spec.subtitle }) : null
          ] }),
          n.spec.badge ? /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-info", children: n.spec.badge }) : null
        ] }),
        r ? /* @__PURE__ */ C.jsx(
          "div",
          {
            className: `mvu-dpanel-feedback ${r.ok ? "mvu-pill-positive" : "mvu-pill-critical"}`,
            "data-mvu-panel-feedback": "true",
            children: r.text
          }
        ) : null,
        /* @__PURE__ */ C.jsx("div", { className: "mvu-dpanel-body", children: n.spec.sections.map((m) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-dpanel-section", "data-mvu-panel-section": m.id, children: [
          m.title ? /* @__PURE__ */ C.jsx("div", { className: "mvu-dpanel-sec-title", children: m.title }) : null,
          m.widgets.map((g, p) => f(g, m.id, p))
        ] }, m.id)) })
      ]
    }
  );
}
function qE(n) {
  return [...n].sort(
    (i, o) => (i.order ?? 100) - (o.order ?? 100) || i.panelId.localeCompare(o.panelId)
  );
}
function VE(n) {
  const i = qE(n.panels);
  return i.length === 0 ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: n.emptyText ?? "当前无可用声明式操作面板" }) : /* @__PURE__ */ C.jsx("div", { className: "mvu-dpanel-stack", children: i.map((o) => /* @__PURE__ */ C.jsx(
    PE,
    {
      spec: o,
      ...n.onDispatchAction ? { onDispatchAction: n.onDispatchAction } : {}
    },
    `${o.pluginId}:${o.panelId}`
  )) });
}
function GE(n = []) {
  const i = /* @__PURE__ */ new Map();
  for (const o of n)
    i.set(o.id, o);
  return {
    register(o) {
      return i.set(o.id, o), () => {
        i.get(o.id) === o && i.delete(o.id);
      };
    },
    unregister(o) {
      return i.delete(o);
    },
    getById(o) {
      return i.get(o);
    },
    listBySlot(o) {
      return [...i.values()].filter((r) => r.slot === o);
    },
    listAll() {
      return [...i.values()];
    },
    clear() {
      i.clear();
    }
  };
}
function FE(n) {
  return {
    pluginId: n.pluginId,
    slot: n.slot,
    getSnapshot: () => n.getSnapshot(),
    getPluginState: () => n.getSnapshot()[n.pluginId],
    dispatchAction(i, o) {
      return n.dispatchAction ? n.dispatchAction(n.pluginId, i, o) : { ok: !1, reason: "CustomViewHost has no dispatchAction handler wired." };
    },
    subscribe(i) {
      return n.subscribe ? n.subscribe(i) : () => {
      };
    }
  };
}
function of(n) {
  const i = Be.useRef(null), [o, r] = Be.useState(null);
  return Be.useEffect(() => {
    const u = i.current;
    if (!u) return;
    r(null);
    const d = n.renderer.socketVersion ?? Yd;
    if (d !== Yd) {
      r(`不支持的视图插座版本: v${String(d)}`);
      return;
    }
    let f;
    try {
      const m = n.renderer.mount(u, n.bridge);
      typeof m == "function" && (f = m);
    } catch (m) {
      r(m instanceof Error ? m.message : "自定义视图挂载失败");
    }
    return () => {
      if (typeof f == "function")
        try {
          f();
        } catch {
        }
      if (typeof n.renderer.unmount == "function")
        try {
          n.renderer.unmount();
        } catch {
        }
      u.replaceChildren();
    };
  }, [n.renderer, n.bridge]), /* @__PURE__ */ C.jsxs(
    "div",
    {
      className: `mvu-cview-host mvu-cview-slot-${n.renderer.slot}${n.className ? ` ${n.className}` : ""}`,
      "data-mvu-custom-view": n.renderer.id,
      "data-mvu-custom-view-slot": n.renderer.slot,
      "data-mvu-custom-view-plugin": n.renderer.pluginId,
      children: [
        o ? /* @__PURE__ */ C.jsxs("div", { className: "mvu-cview-error", "data-mvu-custom-view-error": "true", children: [
          "视图「",
          n.renderer.title,
          "」异常：",
          o
        ] }) : null,
        /* @__PURE__ */ C.jsx("div", { ref: i, className: "mvu-cview-mount" })
      ]
    }
  );
}
function YE(n) {
  var d;
  const [i, o] = Be.useState(!1), r = n.stagedDraft;
  if (!r || r.pendingFacts.length === 0)
    return null;
  const u = r.pendingFacts.length;
  return /* @__PURE__ */ C.jsxs(
    "section",
    {
      className: "mvu-staged-bar",
      "data-mvu-staged-draft": "true",
      "aria-label": "待提交本地操作暂存条",
      children: [
        /* @__PURE__ */ C.jsxs("div", { className: "mvu-staged-row", children: [
          /* @__PURE__ */ C.jsxs(
            "button",
            {
              type: "button",
              className: "mvu-staged-summary-btn",
              "data-mvu-staged-toggle": "true",
              onClick: () => o((f) => !f),
              children: [
                /* @__PURE__ */ C.jsxs("span", { className: "mvu-pill mvu-pill-warning", children: [
                  "暂存 ",
                  u
                ] }),
                /* @__PURE__ */ C.jsx("span", { className: "mvu-staged-summary-text", children: ((d = r.pendingFacts[u - 1]) == null ? void 0 : d.summary) ?? "待随下回合提交的确定性操作" }),
                /* @__PURE__ */ C.jsx("span", { className: "mvu-drawer-meta", children: i ? "收起 ▴" : "详情 ▾" })
              ]
            }
          ),
          n.onDiscard ? /* @__PURE__ */ C.jsx(
            "button",
            {
              type: "button",
              className: "mvu-btn mvu-touch-btn mvu-btn-danger mvu-btn-compact",
              "data-mvu-staged-discard": "true",
              onClick: n.onDiscard,
              children: "撤销暂存"
            }
          ) : null
        ] }),
        i ? /* @__PURE__ */ C.jsx("ul", { className: "mvu-staged-list", "data-mvu-staged-list": "true", children: r.pendingFacts.map((f) => /* @__PURE__ */ C.jsxs("li", { className: "mvu-staged-item", children: [
          /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: f.pluginId }),
          /* @__PURE__ */ C.jsx("span", { className: "mvu-staged-item-text", children: f.summary })
        ] }, f.factId)) }) : null
      ]
    }
  );
}
function XE(n) {
  const i = n.cues ?? [], o = n.summary.split("|").map((r) => r.trim()).filter((r) => r.length > 0);
  return /* @__PURE__ */ C.jsxs("section", { className: "mvu-stage", "data-mvu-stage": "true", "aria-label": "Neutral Card Stage", children: [
    /* @__PURE__ */ C.jsxs("div", { className: "mvu-stage-row", children: [
      /* @__PURE__ */ C.jsx("span", { className: "mvu-stage-label", children: "NeutralCardStage" }),
      n.budgetWarning ? /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-warning", "data-mvu-budget-warn": "true", children: "快照体积预警 (>8KB)" }) : null,
      n.walNotice ? /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-info", "data-mvu-wal-notice": "true", children: n.walNotice }) : null
    ] }),
    /* @__PURE__ */ C.jsx("div", { className: "mvu-stage-chips", children: o.length > 0 ? o.map((r, u) => /* @__PURE__ */ C.jsx("span", { className: "mvu-chip", children: r }, `chip-${u}`)) : /* @__PURE__ */ C.jsx("span", { className: "mvu-chip", children: n.summary || "等待状态同步…" }) }),
    i.length > 0 ? /* @__PURE__ */ C.jsx("div", { className: "mvu-cue-row", "data-mvu-cues": "true", children: i.slice(0, 4).map((r, u) => /* @__PURE__ */ C.jsx("span", { className: `mvu-pill mvu-pill-${r.tone}`, children: r.tags && r.tags.length > 0 ? r.tags.join("/") : r.type }, `cue-${u}`)) }) : null
  ] });
}
const Rd = {
  slot1_head: "槽位1 · 宪章前导",
  slot2_after_dsl: "槽位2 · 法典后置",
  slot3_before_scene: "槽位3 · 剧情前导",
  slot4_tail: "槽位4 · 尾部强锁"
};
function KE(n) {
  if (n)
    return n === "views" ? "theater" : n === "diagnostics" ? "subapi" : n;
}
function QE(n) {
  switch (n) {
    case "hub":
      return "主世界";
    case "realm":
      return "副本域";
    case "global":
      return "全局";
  }
}
function ZE(n) {
  switch (n) {
    case "subapi":
      return "副API抽取";
    case "hybrid":
      return "混合";
    case "none":
      return "0-Token纯程序";
  }
}
function jv(n) {
  return n.pluginId === "atlas" || n.id.toLowerCase().includes("atlas");
}
function WE(n) {
  var F, H, w, V;
  const i = (((F = n.declarativePanels) == null ? void 0 : F.length) ?? 0) > 0, o = (((H = n.modules) == null ? void 0 : H.length) ?? 0) > 0 || (((w = n.realms) == null ? void 0 : w.length) ?? 0) > 0, r = (n.drawerCustomViews ?? []).filter((O) => O.slot === "drawer_tab"), u = r.filter(jv), d = r.filter((O) => !jv(O)), f = KE(n.initialTab) ?? (i ? "panels" : o ? "modules" : "subapi"), [m, g] = Be.useState(f), [p, h] = Be.useState(
    ((V = d[0]) == null ? void 0 : V.id) ?? null
  ), [y, b] = Be.useState(""), [x, E] = Be.useState(""), [S, _] = Be.useState("slot2_after_dsl"), [z, I] = Be.useState("");
  if (!n.open) return null;
  const N = Object.entries(n.pluginSummaries ?? {}), M = n.circuitStates ?? [], T = n.diagnostics ?? [], $ = n.modules ?? [], D = n.realms ?? [], L = n.subApiCustomPrompts ?? [], P = (n.subApiPromptPacks ?? []).flatMap(
    (O) => O.sections.filter((ie) => ie.target === "sub_api")
  ), q = u[0] ?? null, W = d.find((O) => O.id === p) ?? d[0] ?? null, ne = () => {
    const O = y.trim();
    !O || !n.onCreateRealm || (n.onCreateRealm(O), b(""));
  }, te = () => {
    const O = z.trim();
    if (!O || !n.onChangeSubApiCustomPrompts) return;
    const ie = {
      id: `custom-${Date.now()}-${L.length + 1}`,
      slot: S,
      enabled: !0,
      content: O
    };
    n.onChangeSubApiCustomPrompts([...L, ie]), I("");
  }, J = (O, ie) => {
    n.onChangeSubApiCustomPrompts && n.onChangeSubApiCustomPrompts(
      L.map((de) => de.id === O ? { ...de, enabled: ie } : de)
    );
  }, j = (O) => {
    n.onChangeSubApiCustomPrompts && n.onChangeSubApiCustomPrompts(L.filter((ie) => ie.id !== O));
  }, U = /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
    n.inline ? null : /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-header", children: [
      /* @__PURE__ */ C.jsx("h2", { className: "mvu-drawer-title", children: "MVU 集合控制台" }),
      /* @__PURE__ */ C.jsx(
        "button",
        {
          type: "button",
          className: "mvu-btn mvu-touch-btn",
          "data-mvu-drawer-close": "true",
          onClick: n.onClose,
          children: "关闭"
        }
      )
    ] }),
    /* @__PURE__ */ C.jsxs("nav", { className: "mvu-drawer-tabs", role: "tablist", "aria-label": "控制台功能页签", children: [
      /* @__PURE__ */ C.jsx(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": m === "panels",
          className: `mvu-drawer-tab${m === "panels" ? " mvu-drawer-tab-active" : ""}`,
          "data-mvu-drawer-tab": "panels",
          onClick: () => g("panels"),
          children: "状态面板"
        }
      ),
      /* @__PURE__ */ C.jsx(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": m === "atlas",
          className: `mvu-drawer-tab${m === "atlas" ? " mvu-drawer-tab-active" : ""}`,
          "data-mvu-drawer-tab": "atlas",
          onClick: () => g("atlas"),
          children: "地图与微雕"
        }
      ),
      /* @__PURE__ */ C.jsx(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": m === "subapi",
          className: `mvu-drawer-tab${m === "subapi" ? " mvu-drawer-tab-active" : ""}`,
          "data-mvu-drawer-tab": "subapi",
          onClick: () => g("subapi"),
          children: "副 API 控制台"
        }
      ),
      /* @__PURE__ */ C.jsx(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": m === "theater",
          className: `mvu-drawer-tab${m === "theater" ? " mvu-drawer-tab-active" : ""}`,
          "data-mvu-drawer-tab": "theater",
          onClick: () => g("theater"),
          children: "剧场与工坊"
        }
      ),
      /* @__PURE__ */ C.jsx(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": m === "modules",
          className: `mvu-drawer-tab${m === "modules" ? " mvu-drawer-tab-active" : ""}`,
          "data-mvu-drawer-tab": "modules",
          onClick: () => g("modules"),
          children: "模块与系统"
        }
      )
    ] }),
    /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-body", children: [
      m === "panels" ? /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "panels", children: [
        /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "声明式状态与操作面板（0-Token 确定性操作）" }),
        /* @__PURE__ */ C.jsx(
          VE,
          {
            panels: n.declarativePanels ?? [],
            ...n.onDispatchAction ? { onDispatchAction: n.onDispatchAction } : {}
          }
        ),
        n.worldbookStatus ? /* @__PURE__ */ C.jsxs("p", { className: "mvu-drawer-item-body", "data-mvu-worldbook-status": "true", children: [
          "世界书联动：",
          n.worldbookStatus
        ] }) : null,
        n.stateSnapshot ? /* @__PURE__ */ C.jsxs("details", { className: "mvu-drawer-item", "data-mvu-state-inspector": "true", children: [
          /* @__PURE__ */ C.jsxs("summary", { className: "mvu-drawer-item-title", children: [
            "实时状态变量树 / JSON 检视器（",
            Object.keys(n.stateSnapshot).length,
            " ",
            "个命名空间）"
          ] }),
          /* @__PURE__ */ C.jsx("pre", { className: "mvu-drawer-item-text", children: JSON.stringify(n.stateSnapshot, null, 2) })
        ] }) : null
      ] }) : null,
      m === "atlas" ? /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "atlas", children: [
        /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "区域拓扑地图与角色微雕" }),
        n.worldbookStatus ? /* @__PURE__ */ C.jsxs("p", { className: "mvu-drawer-item-body", "data-mvu-atlas-wb-status": "true", children: [
          "分支世界书状态：",
          n.worldbookStatus
        ] }) : /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-item-body", children: "探索地点与角色档案将自动以绿灯关键词写入当前聊天分支专属酒馆世界书（绝不覆盖手写条目）。" }),
        q && n.createCustomViewBridge ? /* @__PURE__ */ C.jsx(
          of,
          {
            renderer: q,
            bridge: n.createCustomViewBridge(q)
          }
        ) : /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "当前宿主尚未挂载地图拓扑视图" })
      ] }) : null,
      m === "subapi" ? /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
        n.onSelectSubApiProfile || n.onSelectPaintApiProfile ? /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-profile", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "独立模型通道配置（ConnectionManager Profile）" }),
          n.onSelectSubApiProfile ? /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-title", children: "副 API 数值编译通道" }),
            /* @__PURE__ */ C.jsxs(
              "select",
              {
                className: "mvu-text-input",
                "data-mvu-subapi-profile-select": "true",
                "aria-label": "选择副 API 连接配置",
                value: n.subApiProfileId ?? "",
                onChange: (O) => {
                  var ie;
                  return (ie = n.onSelectSubApiProfile) == null ? void 0 : ie.call(n, O.target.value);
                },
                children: [
                  /* @__PURE__ */ C.jsx("option", { value: "", children: "自动降级（酒馆默认静默通道）" }),
                  (n.subApiProfiles ?? []).map((O) => /* @__PURE__ */ C.jsx("option", { value: O.id, children: O.label }, O.id))
                ]
              }
            )
          ] }) : null,
          n.onSelectPaintApiProfile ? /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-title", children: "绘画 AI 独立通道（1D 像素工坊专用）" }),
            /* @__PURE__ */ C.jsxs(
              "select",
              {
                className: "mvu-text-input",
                "data-mvu-paint-profile-select": "true",
                "aria-label": "选择绘画 AI 连接配置",
                value: n.paintApiProfileId ?? "",
                onChange: (O) => {
                  var ie;
                  return (ie = n.onSelectPaintApiProfile) == null ? void 0 : ie.call(n, O.target.value);
                },
                children: [
                  /* @__PURE__ */ C.jsx("option", { value: "", children: "复用副 API 通道 / 酒馆静默通道" }),
                  (n.subApiProfiles ?? []).map((O) => /* @__PURE__ */ C.jsx("option", { value: O.id, children: O.label }, O.id))
                ]
              }
            )
          ] }) : null,
          /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-item-body", "data-mvu-credential-notice": "true", children: n.credentialNotice ?? "所有凭据均由宿主连接管理器原生托管，本扩展绝不落地明文 API Key。" })
        ] }) : null,
        n.onRecompileCurrentFloor ? /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-recompile", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "人工强制重编译（带 <override_hint> 纠偏）" }),
          /* @__PURE__ */ C.jsxs("div", { className: "mvu-realm-create", children: [
            /* @__PURE__ */ C.jsx(
              "input",
              {
                type: "text",
                className: "mvu-text-input",
                "data-mvu-override-hint-input": "true",
                value: x,
                placeholder: "可选纠偏指令，例如：本回合主角额外损失 15 金币…",
                onChange: (O) => E(O.target.value)
              }
            ),
            /* @__PURE__ */ C.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                "data-mvu-recompile-btn": "true",
                onClick: () => {
                  var O;
                  return (O = n.onRecompileCurrentFloor) == null ? void 0 : O.call(n, x.trim());
                },
                children: "重编译当前楼层"
              }
            )
          ] })
        ] }) : null,
        P.length > 0 ? /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-charters", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "原生宪章与编译法典（支持热编辑与一键还原）" }),
          P.map((O) => {
            const ie = ff(O, n.subApiPromptOverrides);
            return /* @__PURE__ */ C.jsxs(
              "details",
              {
                className: "mvu-drawer-item",
                "data-mvu-prompt-section": O.id,
                children: [
                  /* @__PURE__ */ C.jsxs("summary", { className: "mvu-drawer-row", children: [
                    /* @__PURE__ */ C.jsxs("span", { className: "mvu-drawer-item-title", children: [
                      O.title,
                      ie.isCustomized ? "（已自定义）" : ""
                    ] }),
                    /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: ie.enabled ? "启用" : "停用" })
                  ] }),
                  O.description ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-item-body", children: O.description }) : null,
                  /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-row", children: [
                    /* @__PURE__ */ C.jsxs("label", { className: "mvu-switch-label", children: [
                      /* @__PURE__ */ C.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: ie.enabled,
                          "data-mvu-prompt-toggle": O.id,
                          disabled: !n.onUpdatePromptOverride,
                          onChange: (de) => {
                            var k, K;
                            return (K = n.onUpdatePromptOverride) == null ? void 0 : K.call(n, O.id, {
                              ...(k = n.subApiPromptOverrides) == null ? void 0 : k[O.id],
                              enabled: de.target.checked
                            });
                          }
                        }
                      ),
                      /* @__PURE__ */ C.jsx("span", { children: ie.enabled ? "已启用" : "已停用" })
                    ] }),
                    ie.isCustomized && n.onResetPromptOverride ? /* @__PURE__ */ C.jsx(
                      "button",
                      {
                        type: "button",
                        className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                        "data-mvu-prompt-reset": O.id,
                        onClick: () => {
                          var de;
                          return (de = n.onResetPromptOverride) == null ? void 0 : de.call(n, O.id);
                        },
                        children: "还原默认"
                      }
                    ) : null
                  ] }),
                  /* @__PURE__ */ C.jsx(
                    "textarea",
                    {
                      className: "mvu-text-input",
                      rows: 4,
                      "data-mvu-prompt-editor": O.id,
                      value: ie.content,
                      readOnly: !n.onUpdatePromptOverride,
                      onChange: (de) => {
                        var k, K;
                        return (K = n.onUpdatePromptOverride) == null ? void 0 : K.call(n, O.id, {
                          ...(k = n.subApiPromptOverrides) == null ? void 0 : k[O.id],
                          content: de.target.value
                        });
                      }
                    }
                  )
                ]
              },
              O.id
            );
          })
        ] }) : null,
        n.onChangeSubApiCustomPrompts || n.onChangeSubApiExtraNote ? /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-slots", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "4 槽位自定义追加提示词与常驻补充" }),
          n.onChangeSubApiExtraNote ? /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-title", children: "常驻附加说明（extraNote）" }),
            /* @__PURE__ */ C.jsx(
              "textarea",
              {
                className: "mvu-text-input",
                rows: 2,
                "data-mvu-extranote-input": "true",
                value: n.subApiExtraNote ?? "",
                placeholder: "常驻注入副 API 系统前缀的自定义规则…",
                onChange: (O) => {
                  var ie;
                  return (ie = n.onChangeSubApiExtraNote) == null ? void 0 : ie.call(n, O.target.value);
                }
              }
            )
          ] }) : null,
          n.onChangeSubApiCustomPrompts ? /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
            L.map((O) => /* @__PURE__ */ C.jsxs(
              "div",
              {
                className: "mvu-drawer-item",
                "data-mvu-custom-slot-item": O.id,
                children: [
                  /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-row", children: [
                    /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-info", children: Rd[O.slot] }),
                    /* @__PURE__ */ C.jsxs("div", { className: "mvu-stage-chips", children: [
                      /* @__PURE__ */ C.jsxs("label", { className: "mvu-switch-label", children: [
                        /* @__PURE__ */ C.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: O.enabled,
                            onChange: (ie) => J(O.id, ie.target.checked)
                          }
                        ),
                        /* @__PURE__ */ C.jsx("span", { children: O.enabled ? "启用" : "停用" })
                      ] }),
                      /* @__PURE__ */ C.jsx(
                        "button",
                        {
                          type: "button",
                          className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                          onClick: () => j(O.id),
                          children: "删除"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-text", children: O.content })
                ]
              },
              O.id
            )),
            /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-item", children: [
              /* @__PURE__ */ C.jsx(
                "select",
                {
                  className: "mvu-text-input",
                  "aria-label": "选择注入槽位",
                  value: S,
                  onChange: (O) => _(O.target.value),
                  children: Object.keys(Rd).map(
                    (O) => /* @__PURE__ */ C.jsx("option", { value: O, children: Rd[O] }, O)
                  )
                }
              ),
              /* @__PURE__ */ C.jsxs("div", { className: "mvu-realm-create", children: [
                /* @__PURE__ */ C.jsx(
                  "input",
                  {
                    type: "text",
                    className: "mvu-text-input",
                    "data-mvu-new-slot-input": "true",
                    value: z,
                    placeholder: "输入槽位追加提示词…",
                    onChange: (O) => I(O.target.value)
                  }
                ),
                /* @__PURE__ */ C.jsx(
                  "button",
                  {
                    type: "button",
                    className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                    "data-mvu-add-slot-btn": "true",
                    disabled: !z.trim(),
                    onClick: te,
                    children: "添加"
                  }
                )
              ] })
            ] })
          ] }) : null
        ] }) : null,
        /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-row", children: [
            /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 内存诊断（刷新即清）" }),
            T.length > 0 && n.onClearDiagnostics ? /* @__PURE__ */ C.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                "data-mvu-clear-diag": "true",
                onClick: n.onClearDiagnostics,
                children: "清空"
              }
            ) : null
          ] }),
          T.length === 0 ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : T.slice().reverse().map((O) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
            /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-critical", children: O.failureKind }),
              /* @__PURE__ */ C.jsxs("span", { className: "mvu-drawer-meta", children: [
                "尝试 ",
                O.attempts,
                " 次 · ",
                O.elapsedMs,
                "ms"
              ] })
            ] }),
            /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-text", children: O.reason }),
            O.rawReplyPreview ? /* @__PURE__ */ C.jsx("pre", { className: "mvu-diag-pre", children: O.rawReplyPreview }) : null
          ] }, O.id))
        ] }),
        /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "插件熔断状态" }),
          M.length === 0 ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : M.map((O) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": O.pluginId, children: [
            /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ C.jsx("span", { className: "mvu-drawer-item-title", children: O.pluginId }),
              /* @__PURE__ */ C.jsxs(
                "span",
                {
                  className: `mvu-pill ${O.status === "circuit_open" ? "mvu-pill-critical" : O.status === "degraded" ? "mvu-pill-warning" : "mvu-pill-positive"}`,
                  children: [
                    O.status,
                    " (",
                    O.consecutiveFailures,
                    "/",
                    O.threshold,
                    ")"
                  ]
                }
              )
            ] }),
            O.lastError ? /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-text", children: O.lastError }) : null,
            O.status === "circuit_open" && n.onResetCircuit ? /* @__PURE__ */ C.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                onClick: () => {
                  var ie;
                  return (ie = n.onResetCircuit) == null ? void 0 : ie.call(n, O.pluginId);
                },
                children: "恢复插件"
              }
            ) : null
          ] }, O.pluginId))
        ] })
      ] }) : null,
      m === "theater" ? /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "theater", children: [
        /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "HD-2D 像素剧场与 1D 像素工坊（共享资产库）" }),
        n.onLoadHd2dStage || n.onLoadStudioPaint ? /* @__PURE__ */ C.jsxs("div", { className: "mvu-theme-grid", children: [
          n.onLoadHd2dStage ? /* @__PURE__ */ C.jsx(
            "button",
            {
              type: "button",
              className: `mvu-btn mvu-touch-btn${n.hd2dStageStatus === "ready" ? " mvu-btn-primary" : ""}`,
              "data-mvu-load-hd2d": "true",
              disabled: n.hd2dStageStatus === "loading",
              onClick: n.onLoadHd2dStage,
              children: n.hd2dStageStatus === "loading" ? "HD-2D 剧场加载中…" : n.hd2dStageStatus === "ready" ? "HD-2D 剧场已就绪" : "启用 HD-2D 剧场"
            }
          ) : null,
          n.onLoadStudioPaint ? /* @__PURE__ */ C.jsx(
            "button",
            {
              type: "button",
              className: `mvu-btn mvu-touch-btn${n.studioPaintStatus === "ready" ? " mvu-btn-primary" : ""}`,
              "data-mvu-load-studio": "true",
              disabled: n.studioPaintStatus === "loading",
              onClick: n.onLoadStudioPaint,
              children: n.studioPaintStatus === "loading" ? "像素工坊加载中…" : n.studioPaintStatus === "ready" ? "1D 像素工坊已就绪" : "打开 1D 像素工坊"
            }
          ) : null
        ] }) : null,
        n.visualNotice ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-item-body", "data-mvu-visual-notice": "true", children: n.visualNotice }) : null,
        d.length > 0 ? /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
          /* @__PURE__ */ C.jsx("div", { className: "mvu-stage-chips", children: d.map((O) => /* @__PURE__ */ C.jsx(
            "button",
            {
              type: "button",
              className: `mvu-btn mvu-touch-btn mvu-btn-compact${(W == null ? void 0 : W.id) === O.id ? " mvu-btn-primary" : ""}`,
              "data-mvu-cview-pick": O.id,
              onClick: () => h(O.id),
              children: O.title
            },
            O.id
          )) }),
          W && n.createCustomViewBridge ? /* @__PURE__ */ C.jsx(
            of,
            {
              renderer: W,
              bridge: n.createCustomViewBridge(W)
            }
          ) : /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "当前宿主未接入自定义视图桥接器" })
        ] }) : /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "点击上方按钮按需挂载 HD-2D 像素剧场或 1D 像素工坊（零首屏体积负担）。" })
      ] }) : null,
      m === "modules" ? /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
        /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "modules", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "模块热开关（关闭即 0 Token）" }),
          $.length === 0 ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "当前未注册可管理模块" }) : $.map((O) => /* @__PURE__ */ C.jsxs(
            "div",
            {
              className: "mvu-drawer-item",
              "data-mvu-module-item": O.pluginId,
              children: [
                /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-row", children: [
                  /* @__PURE__ */ C.jsxs("div", { className: "mvu-dpanel-titles", children: [
                    /* @__PURE__ */ C.jsx("span", { className: "mvu-drawer-item-title", children: O.displayName || O.pluginId }),
                    /* @__PURE__ */ C.jsx("span", { className: "mvu-drawer-meta", children: O.pluginId })
                  ] }),
                  /* @__PURE__ */ C.jsxs("label", { className: "mvu-switch-label", children: [
                    /* @__PURE__ */ C.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: O.enabled,
                        disabled: !O.toggleable || !n.onToggleModule,
                        "data-mvu-module-toggle": O.pluginId,
                        onChange: (ie) => {
                          var de;
                          return (de = n.onToggleModule) == null ? void 0 : de.call(n, O.pluginId, ie.target.checked);
                        }
                      }
                    ),
                    /* @__PURE__ */ C.jsxs("span", { children: [
                      O.enabled ? "已开启" : "已休眠",
                      O.toggleable ? "" : " · 锁定"
                    ] })
                  ] })
                ] }),
                O.description ? /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-text", children: O.description }) : null,
                /* @__PURE__ */ C.jsxs("div", { className: "mvu-stage-chips", children: [
                  /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: QE(O.scope) }),
                  /* @__PURE__ */ C.jsx(
                    "span",
                    {
                      className: `mvu-pill ${O.criticality === "critical" ? "mvu-pill-warning" : "mvu-pill-info"}`,
                      children: O.criticality === "critical" ? "核心" : "可选"
                    }
                  ),
                  /* @__PURE__ */ C.jsx("span", { className: "mvu-pill mvu-pill-positive", children: ZE(O.extractionMode) })
                ] })
              ]
            },
            O.pluginId
          ))
        ] }),
        n.onToggleIncludePluginGmPrompts ? /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "main-ai-policy", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "主 AI 规则注入策略（零污染护栏）" }),
          /* @__PURE__ */ C.jsxs("label", { className: "mvu-toggle-row", children: [
            /* @__PURE__ */ C.jsx(
              "input",
              {
                type: "checkbox",
                "data-mvu-include-gm-prompts": "true",
                checked: n.includePluginGmPrompts === !0,
                onChange: (O) => {
                  var ie;
                  return (ie = n.onToggleIncludePluginGmPrompts) == null ? void 0 : ie.call(n, O.target.checked);
                }
              }
            ),
            /* @__PURE__ */ C.jsx("span", { children: "向主 AI 注入内置 GM 规则包（默认关闭，保留你的原版世界书与预设）" })
          ] })
        ] }) : null,
        /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "realms", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "动态副本 / 作用域切换" }),
          D.length === 0 ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "当前仅处于默认主世界" }) : /* @__PURE__ */ C.jsx("div", { className: "mvu-realm-list", children: D.map((O) => {
            const ie = O.realmId === n.activeRealmId;
            return /* @__PURE__ */ C.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-realm-btn${ie ? " mvu-btn-primary" : ""}`,
                "data-mvu-realm-select": O.realmId,
                onClick: () => {
                  var de;
                  return (de = n.onSwitchRealm) == null ? void 0 : de.call(n, O.realmId);
                },
                children: [
                  /* @__PURE__ */ C.jsx("span", { children: O.name }),
                  /* @__PURE__ */ C.jsx("span", { className: "mvu-pill", children: O.kind === "hub" ? "主世界" : "副本" })
                ]
              },
              O.realmId
            );
          }) }),
          n.onCreateRealm ? /* @__PURE__ */ C.jsxs("div", { className: "mvu-realm-create", children: [
            /* @__PURE__ */ C.jsx(
              "input",
              {
                type: "text",
                className: "mvu-text-input",
                "data-mvu-realm-input": "true",
                value: y,
                placeholder: "新建动态副本名称…",
                onChange: (O) => b(O.target.value)
              }
            ),
            /* @__PURE__ */ C.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                "data-mvu-realm-create": "true",
                disabled: !y.trim(),
                onClick: ne,
                children: "创建"
              }
            )
          ] }) : null
        ] }),
        n.onThemeChange ? /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "themes", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "界面主题皮肤" }),
          /* @__PURE__ */ C.jsx("div", { className: "mvu-theme-grid", children: vE.map((O) => {
            const ie = (n.theme ?? "default") === O.id;
            return /* @__PURE__ */ C.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-theme-btn${ie ? " mvu-btn-primary" : ""}`,
                "data-mvu-theme-pick": O.id,
                onClick: () => {
                  var de;
                  return (de = n.onThemeChange) == null ? void 0 : de.call(n, O.id);
                },
                children: [
                  /* @__PURE__ */ C.jsx(
                    "span",
                    {
                      className: "mvu-theme-swatch",
                      style: { background: O.palette.accent, borderColor: O.palette.gold }
                    }
                  ),
                  /* @__PURE__ */ C.jsx("span", { children: O.name })
                ]
              },
              O.id
            );
          }) })
        ] }) : null,
        /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "插件状态摘要" }),
          N.length === 0 ? /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : N.map(([O, ie]) => /* @__PURE__ */ C.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-title", children: O }),
            /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-item-text", children: ie })
          ] }, O))
        ] }),
        n.walNotice ? /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "本地 WAL 防丢档" }),
          /* @__PURE__ */ C.jsx("p", { className: "mvu-drawer-item-text", children: n.walNotice })
        ] }) : null,
        /* @__PURE__ */ C.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ C.jsx("h3", { className: "mvu-drawer-heading", children: "输入设置" }),
          /* @__PURE__ */ C.jsxs("label", { className: "mvu-toggle-row", children: [
            /* @__PURE__ */ C.jsx(
              "input",
              {
                type: "checkbox",
                checked: n.externalKeyboardEnterSend,
                onChange: (O) => n.onToggleExternalKeyboardEnterSend(O.target.checked)
              }
            ),
            /* @__PURE__ */ C.jsx("span", { children: "触屏外接键盘回车发送（默认回车换行）" })
          ] })
        ] })
      ] }) : null
    ] })
  ] });
  return n.inline ? /* @__PURE__ */ C.jsx(
    "div",
    {
      className: "mvu-drawer mvu-drawer-inline",
      "data-mvu-drawer": "true",
      "aria-label": "MVU 集合控制台",
      children: U
    }
  ) : /* @__PURE__ */ C.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: n.onClose, children: /* @__PURE__ */ C.jsx(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与控制抽屉",
      onClick: (O) => O.stopPropagation(),
      children: U
    }
  ) });
}
const JE = "mvu_core_studio_wal", qa = "chat_entries", e_ = "mvu_core_studio_wal_v1";
function Ao(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function X0(n) {
  if (!Ao(n) || typeof n.chatId != "string" || n.chatId.length === 0 || typeof n.sendDate != "string" || typeof n.normalizedContentFingerprint != "string" || n.normalizedContentFingerprint.length === 0 || typeof n.savedAtMs != "number" || !Number.isFinite(n.savedAtMs) || !Ao(n.envelope)) return !1;
  const { meta: i, namespaces: o } = n.envelope;
  return !(!Ao(i) || !Ao(o) || typeof i.turnUid != "string" || i.turnUid.length === 0 || typeof i.swipeUid != "string" || i.swipeUid.length === 0 || typeof i.contentFingerprint != "string" || typeof i.status != "string" || typeof i.updatedAtMs != "number" || !Number.isFinite(i.updatedAtMs) || !Ao(i.schemaVersions));
}
function xs(n) {
  try {
    if (typeof globalThis.localStorage > "u")
      return [];
    const i = globalThis.localStorage.getItem(n);
    if (!i) return [];
    const o = JSON.parse(i);
    return Array.isArray(o) ? o.filter(X0) : [];
  } catch {
    return [];
  }
}
function jd(n, i) {
  try {
    return typeof globalThis.localStorage > "u" ? !1 : (globalThis.localStorage.setItem(n, JSON.stringify(i)), !0);
  } catch {
    return !1;
  }
}
function t_(n) {
  return new Promise((i, o) => {
    if (typeof globalThis.indexedDB > "u") {
      o(new Error("IndexedDB unavailable"));
      return;
    }
    const r = globalThis.indexedDB.open(n, 1);
    r.onupgradeneeded = () => {
      const u = r.result;
      u.objectStoreNames.contains(qa) || u.createObjectStore(qa, { keyPath: "chatId" });
    }, r.onsuccess = () => i(r.result), r.onerror = () => o(r.error ?? new Error("IndexedDB open failed"));
  });
}
function Ud(n, i) {
  return new Promise((o, r) => {
    const f = n.transaction(qa, "readonly").objectStore(qa).get(i);
    f.onsuccess = () => {
      const m = f.result;
      o(m && Array.isArray(m.entries) ? m.entries.filter(X0) : []);
    }, f.onerror = () => r(f.error ?? new Error("IndexedDB get failed"));
  });
}
function Uv(n, i) {
  return new Promise((o, r) => {
    const f = n.transaction(qa, "readwrite").objectStore(qa).put(i);
    f.onsuccess = () => o(), f.onerror = () => r(f.error ?? new Error("IndexedDB put failed"));
  });
}
function zv(n, i) {
  return new Promise((o, r) => {
    const f = n.transaction(qa, "readwrite").objectStore(qa).delete(i);
    f.onsuccess = () => o(), f.onerror = () => r(f.error ?? new Error("IndexedDB delete failed"));
  });
}
function n_(n = {}) {
  const i = n.dbName ?? JE, o = n.localStorageKey ?? e_, r = n.maxPerChat ?? df, u = Math.min(
    Gd,
    n.globalLruCap ?? Gd
  );
  let d = !n.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", f = null, m = null;
  const g = /* @__PURE__ */ new Map();
  async function p() {
    if (d !== "indexeddb") return null;
    f || (f = t_(i).then((z) => (m = z, z)));
    try {
      return await f;
    } catch {
      return d = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", f = null, null;
    }
  }
  async function h(z) {
    const I = await p();
    if (I)
      try {
        const M = await Ud(I, z.chatId), T = Xd(M, z, r);
        await Uv(I, { chatId: z.chatId, entries: T });
        return;
      } catch {
        d = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (d === "localstorage") {
      const M = xs(o), T = aS(M, z, u);
      if (jd(o, T)) return;
      d = "memory";
    }
    const N = g.get(z.chatId) ?? [];
    g.set(z.chatId, Xd(N, z, r));
  }
  async function y(z) {
    const I = await p();
    if (I)
      try {
        return await Ud(I, z);
      } catch {
        d = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return d === "localstorage" ? xs(o).filter((N) => N.chatId === z) : g.get(z) ?? [];
  }
  async function b(z) {
    const I = await p();
    if (I)
      try {
        await zv(I, z);
        return;
      } catch {
        d = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (d === "localstorage") {
      const N = xs(o).filter((M) => M.chatId !== z);
      jd(o, N);
      return;
    }
    g.delete(z);
  }
  function x(z) {
    return `${z.chatId}|${z.envelope.meta.turnUid}|${z.envelope.meta.swipeUid}|${z.normalizedContentFingerprint}|${z.savedAtMs}`;
  }
  async function E(z, I) {
    if (I.length === 0) return;
    const N = new Set(I.map(x)), M = await p();
    if (M)
      try {
        const D = await Ud(M, z), L = D.filter((P) => !N.has(x(P)));
        if (L.length === D.length)
          return;
        L.length === 0 ? await zv(M, z) : await Uv(M, { chatId: z, entries: L });
        return;
      } catch {
        d = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (d === "localstorage") {
      const L = xs(o).filter((q) => q.chatId !== z || !N.has(x(q)));
      if (jd(o, L)) return;
      d = "memory";
    }
    const $ = (g.get(z) ?? []).filter((D) => !N.has(x(D)));
    $.length === 0 ? g.delete(z) : g.set(z, $);
  }
  async function S(z, I) {
    const N = await y(z), M = oS(N, z, I);
    return N.length > 0 && M.discards.length === N.length && await b(z), M;
  }
  function _() {
    m && (m.close(), m = null), f = null, g.clear();
  }
  return {
    getBackend: () => d,
    append: h,
    listForChat: y,
    clearChat: b,
    pruneEntries: E,
    recoverForChat: S,
    dispose: _
  };
}
const a_ = {
  boxSizing: "border-box",
  margin: "12px",
  padding: "14px 16px",
  borderRadius: "8px",
  border: "1px solid rgba(239, 68, 68, 0.45)",
  backgroundColor: "rgba(30, 15, 20, 0.94)",
  color: "#fecaca",
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  fontSize: "13px",
  lineHeight: "18px"
}, l_ = {
  margin: "0 0 6px 0",
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: "20px",
  color: "#fee2e2"
}, i_ = {
  margin: "0 0 12px 0",
  fontSize: "12px",
  lineHeight: "17px",
  color: "#fca5a5",
  wordBreak: "break-word"
}, o_ = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "6px 12px",
  borderRadius: "6px",
  border: "1px solid rgba(248, 113, 113, 0.6)",
  backgroundColor: "rgba(185, 28, 28, 0.85)",
  color: "#ffffff",
  fontSize: "12px",
  fontWeight: 600,
  lineHeight: "16px",
  cursor: "pointer"
};
class r_ extends Be.Component {
  constructor(o) {
    super(o);
    nv(this, "handleRetry", () => {
      this.setState({ hasError: !1, error: null });
    });
    this.state = { hasError: !1, error: null };
  }
  static getDerivedStateFromError(o) {
    return { hasError: !0, error: o };
  }
  componentDidCatch(o, r) {
    var u, d;
    (d = (u = this.props).onError) == null || d.call(u, o, r.componentStack ?? "");
  }
  componentDidUpdate(o) {
    this.state.hasError && o.resetKey !== this.props.resetKey && this.setState({ hasError: !1, error: null });
  }
  render() {
    var o;
    if (this.state.hasError) {
      const r = this.props.fallbackTitle ?? "UI Render Error", u = ((o = this.state.error) == null ? void 0 : o.message) || "An unexpected rendering error occurred.";
      return /* @__PURE__ */ C.jsxs("div", { role: "alert", "data-mvu-error-boundary": "true", style: a_, children: [
        /* @__PURE__ */ C.jsx("div", { style: l_, children: r }),
        /* @__PURE__ */ C.jsx("p", { style: i_, children: u }),
        /* @__PURE__ */ C.jsx(
          "button",
          {
            type: "button",
            "data-mvu-error-retry": "true",
            style: o_,
            onClick: this.handleRetry,
            children: "Retry"
          }
        )
      ] });
    }
    return this.props.children;
  }
}
const s_ = {
  position: "fixed",
  bottom: "10px",
  left: "10px",
  zIndex: 2147483647,
  pointerEvents: "none",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "8px",
  padding: "6px 10px",
  borderRadius: "6px",
  border: "1px solid rgba(148, 163, 184, 0.35)",
  backgroundColor: "rgba(15, 23, 42, 0.88)",
  color: "#e2e8f0",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  fontSize: "11px",
  lineHeight: "14px",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.35)"
}, Ss = {
  display: "inline-flex",
  alignItems: "baseline",
  gap: "4px",
  whiteSpace: "nowrap"
}, Cs = {
  color: "#94a3b8",
  fontSize: "10px",
  lineHeight: "14px"
}, As = {
  color: "#f8fafc",
  fontWeight: 600,
  fontSize: "11px",
  lineHeight: "14px"
};
function zd() {
  return typeof document > "u" || typeof document.querySelectorAll != "function" ? 0 : document.querySelectorAll("canvas").length;
}
function u_(n, i) {
  var d;
  if (n === !0)
    return !0;
  const o = i !== void 0 ? i : typeof ((d = globalThis.location) == null ? void 0 : d.search) == "string" ? globalThis.location.search : "";
  if (o.length === 0)
    return !1;
  const r = o.startsWith("?") ? o : `?${o}`;
  return new URLSearchParams(r).get("mvu_hud") === "1";
}
function c_(n) {
  const i = u_(n.enabled, n.search), [o, r] = Be.useState(() => ({
    fps: 0,
    frameMs: 0,
    canvases: i ? zd() : 0,
    runtimeErrors: 0
  }));
  if (Be.useEffect(() => {
    if (!i)
      return;
    let d = !1, f = 0, m = 0, g = 0, p = 0;
    const h = () => {
      d || r((S) => ({
        ...S,
        runtimeErrors: S.runtimeErrors + 1
      }));
    }, y = typeof window < "u";
    y && typeof window.addEventListener == "function" && (window.addEventListener("error", h), window.addEventListener("unhandledrejection", h));
    const b = y && typeof window.requestAnimationFrame == "function" ? window.requestAnimationFrame.bind(window) : typeof globalThis.requestAnimationFrame == "function" ? globalThis.requestAnimationFrame.bind(globalThis) : null, x = y && typeof window.cancelAnimationFrame == "function" ? window.cancelAnimationFrame.bind(window) : typeof globalThis.cancelAnimationFrame == "function" ? globalThis.cancelAnimationFrame.bind(globalThis) : null, E = (S) => {
      if (!d) {
        if (m > 0) {
          const _ = Math.max(0, S - m);
          if (g += _, p += 1, g >= 250 || p === 1) {
            const z = p > 0 ? g / p : 0, I = z > 0 ? Math.round(1e3 / z) : 0, N = zd();
            r((M) => ({
              ...M,
              fps: I,
              frameMs: Number(z.toFixed(1)),
              canvases: N
            })), g >= 250 && (g = 0, p = 0);
          }
        }
        m = S, b && (f = b(E));
      }
    };
    return b ? f = b(E) : r((S) => ({
      ...S,
      canvases: zd()
    })), () => {
      d = !0, f !== 0 && x && x(f), y && typeof window.removeEventListener == "function" && (window.removeEventListener("error", h), window.removeEventListener("unhandledrejection", h));
    };
  }, [i]), !i)
    return null;
  const u = (n.errorCount ?? 0) + o.runtimeErrors;
  return /* @__PURE__ */ C.jsxs("div", { "data-mvu-acceptance-hud": "true", "aria-label": "MVU Acceptance HUD", style: s_, children: [
    /* @__PURE__ */ C.jsxs("span", { style: Ss, "data-mvu-hud-metric": "fps", children: [
      /* @__PURE__ */ C.jsx("span", { style: Cs, children: "FPS" }),
      /* @__PURE__ */ C.jsx("span", { style: As, children: o.fps })
    ] }),
    /* @__PURE__ */ C.jsxs("span", { style: Ss, "data-mvu-hud-metric": "frame-ms", children: [
      /* @__PURE__ */ C.jsx("span", { style: Cs, children: "Frame (ms)" }),
      /* @__PURE__ */ C.jsx("span", { style: As, children: o.frameMs.toFixed(1) })
    ] }),
    /* @__PURE__ */ C.jsxs("span", { style: Ss, "data-mvu-hud-metric": "canvases", children: [
      /* @__PURE__ */ C.jsx("span", { style: Cs, children: "Canvases" }),
      /* @__PURE__ */ C.jsx("span", { style: As, children: o.canvases })
    ] }),
    /* @__PURE__ */ C.jsxs("span", { style: Ss, "data-mvu-hud-metric": "errors", children: [
      /* @__PURE__ */ C.jsx("span", { style: Cs, children: "Errors" }),
      /* @__PURE__ */ C.jsx("span", { style: As, children: u })
    ] })
  ] });
}
var $d = { exports: {} }, Eo = {}, Ld = { exports: {} }, Hd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $v;
function d_() {
  return $v || ($v = 1, (function(n) {
    function i(U, F) {
      var H = U.length;
      U.push(F);
      e: for (; 0 < H; ) {
        var w = H - 1 >>> 1, V = U[w];
        if (0 < u(V, F))
          U[w] = F, U[H] = V, H = w;
        else break e;
      }
    }
    function o(U) {
      return U.length === 0 ? null : U[0];
    }
    function r(U) {
      if (U.length === 0) return null;
      var F = U[0], H = U.pop();
      if (H !== F) {
        U[0] = H;
        e: for (var w = 0, V = U.length, O = V >>> 1; w < O; ) {
          var ie = 2 * (w + 1) - 1, de = U[ie], k = ie + 1, K = U[k];
          if (0 > u(de, H))
            k < V && 0 > u(K, de) ? (U[w] = K, U[k] = H, w = k) : (U[w] = de, U[ie] = H, w = ie);
          else if (k < V && 0 > u(K, H))
            U[w] = K, U[k] = H, w = k;
          else break e;
        }
      }
      return F;
    }
    function u(U, F) {
      var H = U.sortIndex - F.sortIndex;
      return H !== 0 ? H : U.id - F.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      n.unstable_now = function() {
        return d.now();
      };
    } else {
      var f = Date, m = f.now();
      n.unstable_now = function() {
        return f.now() - m;
      };
    }
    var g = [], p = [], h = 1, y = null, b = 3, x = !1, E = !1, S = !1, _ = !1, z = typeof setTimeout == "function" ? setTimeout : null, I = typeof clearTimeout == "function" ? clearTimeout : null, N = typeof setImmediate < "u" ? setImmediate : null;
    function M(U) {
      for (var F = o(p); F !== null; ) {
        if (F.callback === null) r(p);
        else if (F.startTime <= U)
          r(p), F.sortIndex = F.expirationTime, i(g, F);
        else break;
        F = o(p);
      }
    }
    function T(U) {
      if (S = !1, M(U), !E)
        if (o(g) !== null)
          E = !0, $ || ($ = !0, ne());
        else {
          var F = o(p);
          F !== null && j(T, F.startTime - U);
        }
    }
    var $ = !1, D = -1, L = 5, P = -1;
    function q() {
      return _ ? !0 : !(n.unstable_now() - P < L);
    }
    function W() {
      if (_ = !1, $) {
        var U = n.unstable_now();
        P = U;
        var F = !0;
        try {
          e: {
            E = !1, S && (S = !1, I(D), D = -1), x = !0;
            var H = b;
            try {
              t: {
                for (M(U), y = o(g); y !== null && !(y.expirationTime > U && q()); ) {
                  var w = y.callback;
                  if (typeof w == "function") {
                    y.callback = null, b = y.priorityLevel;
                    var V = w(
                      y.expirationTime <= U
                    );
                    if (U = n.unstable_now(), typeof V == "function") {
                      y.callback = V, M(U), F = !0;
                      break t;
                    }
                    y === o(g) && r(g), M(U);
                  } else r(g);
                  y = o(g);
                }
                if (y !== null) F = !0;
                else {
                  var O = o(p);
                  O !== null && j(
                    T,
                    O.startTime - U
                  ), F = !1;
                }
              }
              break e;
            } finally {
              y = null, b = H, x = !1;
            }
            F = void 0;
          }
        } finally {
          F ? ne() : $ = !1;
        }
      }
    }
    var ne;
    if (typeof N == "function")
      ne = function() {
        N(W);
      };
    else if (typeof MessageChannel < "u") {
      var te = new MessageChannel(), J = te.port2;
      te.port1.onmessage = W, ne = function() {
        J.postMessage(null);
      };
    } else
      ne = function() {
        z(W, 0);
      };
    function j(U, F) {
      D = z(function() {
        U(n.unstable_now());
      }, F);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(U) {
      U.callback = null;
    }, n.unstable_forceFrameRate = function(U) {
      0 > U || 125 < U ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : L = 0 < U ? Math.floor(1e3 / U) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, n.unstable_next = function(U) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = b;
      }
      var H = b;
      b = F;
      try {
        return U();
      } finally {
        b = H;
      }
    }, n.unstable_requestPaint = function() {
      _ = !0;
    }, n.unstable_runWithPriority = function(U, F) {
      switch (U) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          U = 3;
      }
      var H = b;
      b = U;
      try {
        return F();
      } finally {
        b = H;
      }
    }, n.unstable_scheduleCallback = function(U, F, H) {
      var w = n.unstable_now();
      switch (typeof H == "object" && H !== null ? (H = H.delay, H = typeof H == "number" && 0 < H ? w + H : w) : H = w, U) {
        case 1:
          var V = -1;
          break;
        case 2:
          V = 250;
          break;
        case 5:
          V = 1073741823;
          break;
        case 4:
          V = 1e4;
          break;
        default:
          V = 5e3;
      }
      return V = H + V, U = {
        id: h++,
        callback: F,
        priorityLevel: U,
        startTime: H,
        expirationTime: V,
        sortIndex: -1
      }, H > w ? (U.sortIndex = H, i(p, U), o(g) === null && U === o(p) && (S ? (I(D), D = -1) : S = !0, j(T, H - w))) : (U.sortIndex = V, i(g, U), E || x || (E = !0, $ || ($ = !0, ne()))), U;
    }, n.unstable_shouldYield = q, n.unstable_wrapCallback = function(U) {
      var F = b;
      return function() {
        var H = b;
        b = F;
        try {
          return U.apply(this, arguments);
        } finally {
          b = H;
        }
      };
    };
  })(Hd)), Hd;
}
var Lv;
function f_() {
  return Lv || (Lv = 1, Ld.exports = d_()), Ld.exports;
}
var Bd = { exports: {} }, Tt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Hv;
function m_() {
  if (Hv) return Tt;
  Hv = 1;
  var n = wf();
  function i(h) {
    var y = "https://react.dev/errors/" + h;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        y += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + h + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o() {
  }
  var r = {
    d: {
      f: o,
      r: function() {
        throw Error(i(522));
      },
      D: o,
      C: o,
      L: o,
      m: o,
      X: o,
      S: o,
      M: o
    },
    p: 0,
    findDOMNode: null
  }, u = Symbol.for("react.portal"), d = Symbol.for("react.recoverable"), f = Symbol.for("react.optimistic_key");
  function m(h, y, b) {
    var x = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: u,
      key: x == null ? null : x === f ? f : "" + x,
      children: h,
      containerInfo: y,
      implementation: b
    };
  }
  var g = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(h, y) {
    if (h === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return Tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Tt.browser = function(h) {
    return { $$typeof: d, _reason: h };
  }, Tt.createPortal = function(h, y) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(i(299));
    return m(h, y, null, b);
  }, Tt.flushSync = function(h) {
    var y = g.T, b = r.p;
    try {
      if (g.T = null, r.p = 2, h) return h();
    } finally {
      g.T = y, r.p = b, r.d.f();
    }
  }, Tt.preconnect = function(h, y) {
    typeof h == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, r.d.C(h, y));
  }, Tt.prefetchDNS = function(h) {
    typeof h == "string" && r.d.D(h);
  }, Tt.preinit = function(h, y) {
    if (typeof h == "string" && y && typeof y.as == "string") {
      var b = y.as, x = p(b, y.crossOrigin), E = typeof y.integrity == "string" ? y.integrity : void 0, S = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      b === "style" ? r.d.S(
        h,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: x,
          integrity: E,
          fetchPriority: S
        }
      ) : b === "script" && r.d.X(h, {
        crossOrigin: x,
        integrity: E,
        fetchPriority: S,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, Tt.preinitModule = function(h, y) {
    if (typeof h == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var b = p(
            y.as,
            y.crossOrigin
          );
          r.d.M(h, {
            crossOrigin: b,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
          });
        }
      } else y == null && r.d.M(h);
  }, Tt.preload = function(h, y) {
    if (typeof h == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var b = y.as, x = p(b, y.crossOrigin);
      r.d.L(h, b, {
        crossOrigin: x,
        integrity: typeof y.integrity == "string" ? y.integrity : void 0,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0,
        type: typeof y.type == "string" ? y.type : void 0,
        fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
        referrerPolicy: typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
        imageSrcSet: typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
        imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
        media: typeof y.media == "string" ? y.media : void 0
      });
    }
  }, Tt.preloadModule = function(h, y) {
    if (typeof h == "string")
      if (y) {
        var b = p(y.as, y.crossOrigin);
        r.d.m(h, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: b,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        });
      } else r.d.m(h);
  }, Tt.requestFormReset = function(h) {
    r.d.r(h);
  }, Tt.unstable_batchedUpdates = function(h, y) {
    return h(y);
  }, Tt.useFormState = function(h, y, b) {
    return g.H.useFormState(h, y, b);
  }, Tt.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Tt.version = "19.3.1", Tt;
}
var Bv;
function g_() {
  if (Bv) return Bd.exports;
  Bv = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), Bd.exports = m_(), Bd.exports;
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
var Iv;
function p_() {
  if (Iv) return Eo;
  Iv = 1;
  var n = f_(), i = wf(), o = g_();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function d(e) {
    for (var t = e, a = t; a && !a.alternate; )
      t = a, (t.flags & 4098) !== 0 && (e = t.return), a = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function f(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function m(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (d(e) !== e)
      throw Error(r(188));
  }
  function p(e) {
    var t = e.alternate;
    if (!t) {
      if (t = d(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var a = e, l = t; ; ) {
      var s = a.return;
      if (s === null) break;
      var c = s.alternate;
      if (c === null) {
        if (l = s.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (s.child === c.child) {
        for (c = s.child; c; ) {
          if (c === a) return g(s), e;
          if (c === l) return g(s), t;
          c = c.sibling;
        }
        throw Error(r(188));
      }
      if (a.return !== l.return) a = s, l = c;
      else {
        for (var v = !1, A = s.child; A; ) {
          if (A === a) {
            v = !0, a = s, l = c;
            break;
          }
          if (A === l) {
            v = !0, l = s, a = c;
            break;
          }
          A = A.sibling;
        }
        if (!v) {
          for (A = c.child; A; ) {
            if (A === a) {
              v = !0, a = c, l = s;
              break;
            }
            if (A === l) {
              v = !0, l = c, a = s;
              break;
            }
            A = A.sibling;
          }
          if (!v) throw Error(r(189));
        }
      }
      if (a.alternate !== l) throw Error(r(190));
    }
    if (a.tag !== 3) throw Error(r(188));
    return a.stateNode.current === a ? e : t;
  }
  function h(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = h(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function y(e, t, a, l, s, c) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && a(e, l, s, c) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && y(
        e.child,
        t,
        a,
        l,
        s,
        c
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function b(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function x(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function E(e) {
    var t = [null, null], a = b(e);
    return a === null || S(
      t,
      e,
      a.child,
      { foundSelf: !1 }
    ), t;
  }
  function S(e, t, a, l) {
    for (; a !== null; ) {
      if (a === t) l.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (l.foundSelf) return e[1] = a, !0;
        e[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && S(
        e,
        t,
        a.child,
        l
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function _(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var z = null, I = null;
  function N(e, t, a) {
    return e === a ? !0 : e === t ? (z = e, !0) : !1;
  }
  function M(e, t, a) {
    return e === a ? (I = e, !1) : e === t ? (I !== null && (z = e), !0) : !1;
  }
  function T(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function $(e, t, a) {
    for (var l = 0, s = e; s; s = a(s)) l++;
    s = 0;
    for (var c = t; c; c = a(c)) s++;
    for (; 0 < l - s; ) e = a(e), l--;
    for (; 0 < s - l; ) t = a(t), s--;
    for (; l--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = a(e), t = a(t);
    }
    return null;
  }
  var D = Object.assign, L = Symbol.for("react.element"), P = Symbol.for("react.transitional.element"), q = Symbol.for("react.portal"), W = Symbol.for("react.fragment"), ne = Symbol.for("react.strict_mode"), te = Symbol.for("react.profiler"), J = Symbol.for("react.consumer"), j = Symbol.for("react.context"), U = Symbol.for("react.forward_ref"), F = Symbol.for("react.suspense"), H = Symbol.for("react.suspense_list"), w = Symbol.for("react.memo"), V = Symbol.for("react.lazy"), O = Symbol.for("react.activity"), ie = Symbol.for("react.legacy_hidden"), de = Symbol.for("react.memo_cache_sentinel"), k = Symbol.for("react.view_transition"), K = Symbol.for("react.recoverable"), se = Symbol.iterator;
  function ue(e) {
    return e === null || typeof e != "object" ? null : (e = se && e[se] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var me = Symbol.for("react.client.reference");
  function oe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === me ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case W:
        return "Fragment";
      case te:
        return "Profiler";
      case ne:
        return "StrictMode";
      case F:
        return "Suspense";
      case H:
        return "SuspenseList";
      case O:
        return "Activity";
      case k:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case q:
          return "Portal";
        case j:
          return e.displayName || "Context";
        case J:
          return (e._context.displayName || "Context") + ".Consumer";
        case U:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case w:
          return t = e.displayName || null, t !== null ? t : oe(e.type) || "Memo";
        case V:
          t = e._payload, e = e._init;
          try {
            return oe(e(t));
          } catch {
          }
      }
    return null;
  }
  var pe = Array.isArray, re = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ge = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Le = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, pt = [], ft = -1;
  function Me(e) {
    return { current: e };
  }
  function Ne(e) {
    0 > ft || (e.current = pt[ft], pt[ft] = null, ft--);
  }
  function Te(e, t) {
    ft++, pt[ft] = e.current, e.current = t;
  }
  var Dt = Me(null), Yt = Me(null), Xt = Me(null), ua = Me(null);
  function Va(e, t) {
    switch (Te(Xt, t), Te(Yt, e), Te(Dt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? dh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = dh(t), e = fh(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    Ne(Dt), Te(Dt, e);
  }
  function In() {
    Ne(Dt), Ne(Yt), Ne(Xt);
  }
  function Sl(e) {
    var t = e.memoizedState;
    t !== null && (ui._currentValue = t.memoizedState, Te(ua, e)), t = Dt.current;
    var a = fh(t, e.type);
    t !== a && (Te(Yt, e), Te(Dt, a));
  }
  function xe(e) {
    Yt.current === e && (Ne(Dt), Ne(Yt)), ua.current === e && (Ne(ua), ui._currentValue = Le);
  }
  var Fe, lt;
  function sn(e) {
    if (Fe === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Fe = t && t[1] || "", lt = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Fe + e + lt;
  }
  var Ga = !1;
  function Cl(e, t) {
    if (!e || Ga) return "";
    Ga = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var le = function() {
                throw Error();
              };
              if (Object.defineProperty(le.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(le, []);
                } catch (ce) {
                  var G = ce;
                }
                Reflect.construct(e, [], le);
              } else {
                try {
                  le.call();
                } catch (ce) {
                  G = ce;
                }
                le = !1;
                try {
                  var Z = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), le = !0, new e();
                } finally {
                  le && (Z !== void 0 ? Object.defineProperty(e.prototype, "props", Z) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ce) {
                G = ce;
              }
              (le = e()) && typeof le.catch == "function" && le.catch(function() {
              });
            }
          } catch (ce) {
            if (ce && G && typeof ce.stack == "string")
              return [ce.stack, G.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var s = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      s && s.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var c = l.DetermineComponentFrameRoot(), v = c[0], A = c[1];
      if (v && A) {
        var R = v.split(`
`), X = A.split(`
`);
        for (s = l = 0; l < R.length && !R[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; s < X.length && !X[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (l === R.length || s === X.length)
          for (l = R.length - 1, s = X.length - 1; 1 <= l && 0 <= s && R[l] !== X[s]; )
            s--;
        for (; 1 <= l && 0 <= s; l--, s--)
          if (R[l] !== X[s]) {
            if (l !== 1 || s !== 1)
              do
                if (l--, s--, 0 > s || R[l] !== X[s]) {
                  var ee = `
` + R[l].replace(" at new ", " at ");
                  return e.displayName && ee.includes("<anonymous>") && (ee = ee.replace("<anonymous>", e.displayName)), ee;
                }
              while (1 <= l && 0 <= s);
            break;
          }
      }
    } finally {
      Ga = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? sn(a) : "";
  }
  function fy(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return sn(e.type);
      case 16:
        return sn("Lazy");
      case 13:
        return e.child !== t && t !== null ? sn("Suspense Fallback") : sn("Suspense");
      case 19:
        return sn("SuspenseList");
      case 0:
      case 15:
        return Cl(e.type, !1);
      case 11:
        return Cl(e.type.render, !1);
      case 1:
        return Cl(e.type, !0);
      case 31:
        return sn("Activity");
      case 30:
        return sn("ViewTransition");
      default:
        return "";
    }
  }
  function Rf(e) {
    try {
      var t = "", a = null;
      do
        t += fy(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Zs = Object.prototype.hasOwnProperty, Ws = n.unstable_scheduleCallback, Js = n.unstable_cancelCallback, my = n.unstable_shouldYield, gy = n.unstable_requestPaint, Kt = n.unstable_now, py = n.unstable_getCurrentPriorityLevel, jf = n.unstable_ImmediatePriority, Uf = n.unstable_UserBlockingPriority, Po = n.unstable_NormalPriority, hy = n.unstable_LowPriority, zf = n.unstable_IdlePriority, vy = n.log, yy = n.unstable_setDisableYieldValue, Ei = null, Qt = null;
  function ca(e) {
    if (typeof vy == "function" && yy(e), Qt && typeof Qt.setStrictMode == "function")
      try {
        Qt.setStrictMode(Ei, e);
      } catch {
      }
  }
  var Zt = Math.clz32 ? Math.clz32 : Sy, by = Math.log, xy = Math.LN2;
  function Sy(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (by(e) / xy | 0) | 0;
  }
  var qo = 256, Vo = 262144, Go = 4194304;
  function Fa(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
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
        return e;
    }
  }
  function Fo(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var s = 0, c = e.suspendedLanes, v = e.pingedLanes;
    e = e.warmLanes;
    var A = l & 134217727;
    return A !== 0 ? (l = A & ~c, l !== 0 ? s = Fa(l) : (v &= A, v !== 0 ? s = Fa(v) : a || (a = A & ~e, a !== 0 && (s = Fa(a))))) : (A = l & ~c, A !== 0 ? s = Fa(A) : v !== 0 ? s = Fa(v) : a || (a = l & ~e, a !== 0 && (s = Fa(a)))), s === 0 ? 0 : t !== 0 && t !== s && (t & c) === 0 && (c = s & -s, a = t & -t, c >= a || c === 32 && (a & 4194048) !== 0) ? t : s;
  }
  function _i(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function $f(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var l = 31 - Zt(a), s = 1 << l;
        t |= e[l], a &= ~s;
      }
    return t;
  }
  function Cy(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
  function Lf() {
    var e = Go;
    return Go <<= 1, (Go & 62914560) === 0 && (Go = 4194304), e;
  }
  function eu(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Ni(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Ay(e, t, a, l, s, c) {
    var v = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var A = e.entanglements, R = e.expirationTimes, X = e.hiddenUpdates;
    for (a = v & ~a; 0 < a; ) {
      var ee = 31 - Zt(a), le = 1 << ee;
      A[ee] = 0, R[ee] = -1;
      var G = X[ee];
      if (G !== null)
        for (X[ee] = null, ee = 0; ee < G.length; ee++) {
          var Z = G[ee];
          Z !== null && (Z.lane &= -536870913);
        }
      a &= ~le;
    }
    l !== 0 && Hf(e, l, 0), c !== 0 && s === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(v & ~t));
  }
  function Hf(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Zt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function Bf(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - Zt(a), s = 1 << l;
      s & t | e[l] & t && (e[l] |= t), a &= ~s;
    }
  }
  function If(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : tu(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function tu(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function nu(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Pf() {
    var e = ge.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Kh(e.type));
  }
  function qf(e, t) {
    var a = ge.p;
    try {
      return ge.p = e, t();
    } finally {
      ge.p = a;
    }
  }
  var Pn = Math.random().toString(36).slice(2), St = "__reactFiber$" + Pn, Ht = "__reactProps$" + Pn, Al = "__reactContainer$" + Pn, Vf = "__reactEvents$" + Pn, Ey = "__reactListeners$" + Pn, _y = "__reactHandles$" + Pn, Gf = "__reactResources$" + Pn, Ti = "__reactMarker$" + Pn, Yo = "__reactLoad$" + Pn;
  function Xo(e) {
    delete e[St], delete e[Ht], delete e[Ey], delete e[_y];
  }
  function Ya(e) {
    var t;
    if (t = e[St]) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[Al] || a[St]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = kh(e); e !== null; ) {
            if (a = e[St]) return a;
            e = kh(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function El(e) {
    if (e = e[St] || e[Al]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Mi(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function _l(e) {
    var t = e[Gf];
    return t || (t = e[Gf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ht(e) {
    e[Ti] = !0;
  }
  function Ff(e) {
    e[Yo] = void 0;
  }
  var Yf = /* @__PURE__ */ new Set(), Xf = {};
  function Xa(e, t) {
    Nl(e, t), Nl(e + "Capture", t);
  }
  function Nl(e, t) {
    for (Xf[e] = t, e = 0; e < t.length; e++)
      Yf.add(t[e]);
  }
  var Ny = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Kf = {}, Qf = {};
  function Ty(e) {
    return Zs.call(Qf, e) ? !0 : Zs.call(Kf, e) ? !1 : Ny.test(e) ? Qf[e] = !0 : (Kf[e] = !0, !1);
  }
  var je = !1;
  function Zf() {
    var e = je;
    return je = !1, e;
  }
  function Ko(e, t, a) {
    if (Ty(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var l = t.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, a);
      }
  }
  function Qo(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, a);
    }
  }
  function qn(e, t, a, l) {
    if (l === null) e.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, l);
    }
  }
  function Wt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Wf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function My(e, t, a) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var s = l.get, c = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return s.call(this);
        },
        set: function(v) {
          a = "" + v, c.call(this, v);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(v) {
          a = "" + v;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function au(e) {
    if (!e._valueTracker) {
      var t = Wf(e) ? "checked" : "value";
      e._valueTracker = My(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Jf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = Wf(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  var ky = /[\n"\\]/g;
  function un(e) {
    return e.replace(
      ky,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function lu(e, t, a, l, s, c, v, A) {
    e.name = "", v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.type = v : e.removeAttribute("type"), t != null ? v === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Wt(t)) : e.value !== "" + Wt(t) && (e.value = "" + Wt(t)) : v !== "submit" && v !== "reset" || e.removeAttribute("value"), t != null ? v === "number" && e.value == t ? iu(e, Wt(e.value)) : iu(e, Wt(t)) : a != null ? iu(e, Wt(a)) : l != null && e.removeAttribute("value"), s == null && c != null && (e.defaultChecked = !!c), s != null && (e.checked = s && typeof s != "function" && typeof s != "symbol"), A != null && typeof A != "function" && typeof A != "symbol" && typeof A != "boolean" ? e.name = "" + Wt(A) : e.removeAttribute("name");
  }
  function em(e, t, a, l, s, c, v, A) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || a != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        au(e);
        return;
      }
      a = a != null ? "" + Wt(a) : "", t = t != null ? "" + Wt(t) : a, A || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? s, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = A ? e.checked : !!l, e.defaultChecked = !!l, v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" && (e.name = v), au(e);
  }
  function iu(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Tl(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var s = 0; s < a.length; s++)
        t["$" + a[s]] = !0;
      for (a = 0; a < e.length; a++)
        s = t.hasOwnProperty("$" + e[a].value), e[a].selected !== s && (e[a].selected = s), s && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + Wt(a), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === a) {
          e[s].selected = !0, l && (e[s].defaultSelected = !0);
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function tm(e, t, a) {
    if (t != null && (t = "" + Wt(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Wt(a) : "";
  }
  function nm(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(r(92));
        if (pe(l)) {
          if (1 < l.length) throw Error(r(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), t = a;
    }
    a = Wt(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), au(e);
  }
  function Ml(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var wy = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function am(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || wy.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function lm(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", je = !0);
      for (var s in t)
        l = t[s], t.hasOwnProperty(s) && a[s] !== l && (am(e, s, l), je = !0);
    } else
      for (var c in t)
        t.hasOwnProperty(c) && am(e, c, t[c]);
  }
  function ou(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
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
  var Dy = /* @__PURE__ */ new Map([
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
  ]), Oy = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Zo(e) {
    return Oy.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Mn() {
  }
  var ru = null;
  function su(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var kl = null, wl = null;
  function im(e) {
    var t = El(e);
    if (t && (e = t.stateNode)) {
      var a = e[Ht] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (lu(
            e,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + un(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var s = l[Ht] || null;
                if (!s) throw Error(r(90));
                lu(
                  l,
                  s.value,
                  s.defaultValue,
                  s.defaultValue,
                  s.checked,
                  s.defaultChecked,
                  s.type,
                  s.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              l = a[t], l.form === e.form && Jf(l);
          }
          break e;
        case "textarea":
          tm(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && Tl(e, !!a.multiple, t, !1);
      }
    }
  }
  var uu = !1;
  function om(e, t, a) {
    if (uu) return e(t, a);
    uu = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (uu = !1, (kl !== null || wl !== null) && (Zr(), kl && (t = kl, e = wl, wl = kl = null, im(t), e)))
        for (t = 0; t < e.length; t++) im(e[t]);
    }
  }
  function ki(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[Ht] || null;
    if (l === null) return null;
    a = l[t];
    e: switch (t) {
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
        (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        r(231, t, typeof a)
      );
    return a;
  }
  var Vn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), cu = !1;
  if (Vn)
    try {
      var wi = {};
      Object.defineProperty(wi, "passive", {
        get: function() {
          cu = !0;
        }
      }), window.addEventListener("test", wi, wi), window.removeEventListener("test", wi, wi);
    } catch {
      cu = !1;
    }
  var da = null, du = null, Wo = null;
  function rm() {
    if (Wo) return Wo;
    var e, t = du, a = t.length, l, s = "value" in da ? da.value : da.textContent, c = s.length;
    for (e = 0; e < a && t[e] === s[e]; e++) ;
    var v = a - e;
    for (l = 1; l <= v && t[a - l] === s[c - l]; l++) ;
    return Wo = s.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Jo(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function er() {
    return !0;
  }
  function sm() {
    return !1;
  }
  function Rt(e) {
    function t(a, l, s, c, v) {
      this._reactName = a, this._targetInst = s, this.type = l, this.nativeEvent = c, this.target = v, this.currentTarget = null;
      for (var A in e)
        e.hasOwnProperty(A) && (a = e[A], this[A] = a ? a(c) : c[A]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? er : sm, this.isPropagationStopped = sm, this;
    }
    return D(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = er);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = er);
      },
      persist: function() {
      },
      isPersistent: er
    }), t;
  }
  var fa = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, tr = Rt(fa), Di = D({}, fa, { view: 0, detail: 0 }), Ry = Rt(Di), fu, mu, Oi, nr = D({}, Di, {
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
    getModifierState: pu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Oi && (Oi && e.type === "mousemove" ? (fu = e.screenX - Oi.screenX, mu = e.screenY - Oi.screenY) : mu = fu = 0, Oi = e), fu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : mu;
    }
  }), um = Rt(nr), jy = D({}, nr, { dataTransfer: 0 }), Uy = Rt(jy), zy = D({}, Di, { relatedTarget: 0 }), gu = Rt(zy), $y = D({}, fa, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ly = Rt($y), Hy = D({}, fa, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), By = Rt(Hy), Iy = D({}, fa, { data: 0 }), cm = Rt(Iy), Py = {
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
  }, qy = {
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
  }, Vy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Gy(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Vy[e]) ? !!t[e] : !1;
  }
  function pu() {
    return Gy;
  }
  var Fy = D({}, Di, {
    key: function(e) {
      if (e.key) {
        var t = Py[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Jo(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? qy[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: pu,
    charCode: function(e) {
      return e.type === "keypress" ? Jo(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Jo(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Yy = Rt(Fy), Xy = D({}, nr, {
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
  }), dm = Rt(Xy), Ky = D({}, fa, { submitter: 0 }), Qy = Rt(Ky), Zy = D({}, Di, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: pu
  }), Wy = Rt(Zy), Jy = D({}, fa, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), eb = Rt(Jy), tb = D({}, nr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), nb = Rt(tb), ab = D({}, fa, {
    newState: 0,
    oldState: 0,
    source: 0
  }), lb = Rt(ab), ib = [9, 13, 27, 32], hu = Vn && "CompositionEvent" in window, Ri = null;
  Vn && "documentMode" in document && (Ri = document.documentMode);
  var ob = Vn && "TextEvent" in window && !Ri, fm = Vn && (!hu || Ri && 8 < Ri && 11 >= Ri), mm = " ", gm = !1;
  function pm(e, t) {
    switch (e) {
      case "keyup":
        return ib.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function hm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Dl = !1;
  function rb(e, t) {
    switch (e) {
      case "compositionend":
        return hm(t);
      case "keypress":
        return t.which !== 32 ? null : (gm = !0, mm);
      case "textInput":
        return e = t.data, e === mm && gm ? null : e;
      default:
        return null;
    }
  }
  function sb(e, t) {
    if (Dl)
      return e === "compositionend" || !hu && pm(e, t) ? (e = rm(), Wo = du = da = null, Dl = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return fm && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ub = {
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
  function vm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ub[e.type] : t === "textarea";
  }
  function ym(e, t, a, l) {
    kl ? wl ? wl.push(l) : wl = [l] : kl = l, t = as(t, "onChange"), 0 < t.length && (a = new tr(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var ji = null, Ui = null;
  function cb(e) {
    ih(e, 0);
  }
  function ar(e) {
    var t = Mi(e);
    if (Jf(t)) return e;
  }
  function bm(e, t) {
    if (e === "change") return t;
  }
  var xm = !1;
  if (Vn) {
    var vu;
    if (Vn) {
      var yu = "oninput" in document;
      if (!yu) {
        var Sm = document.createElement("div");
        Sm.setAttribute("oninput", "return;"), yu = typeof Sm.oninput == "function";
      }
      vu = yu;
    } else vu = !1;
    xm = vu && (!document.documentMode || 9 < document.documentMode);
  }
  function Cm() {
    ji && (ji.detachEvent("onpropertychange", Am), Ui = ji = null);
  }
  function Am(e) {
    if (e.propertyName === "value" && ar(Ui)) {
      var t = [];
      ym(
        t,
        Ui,
        e,
        su(e)
      ), om(cb, t);
    }
  }
  function db(e, t, a) {
    e === "focusin" ? (Cm(), ji = t, Ui = a, ji.attachEvent("onpropertychange", Am)) : e === "focusout" && Cm();
  }
  function fb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ar(Ui);
  }
  function mb(e, t) {
    if (e === "click") return ar(t);
  }
  function gb(e, t) {
    if (e === "input" || e === "change")
      return ar(t);
  }
  function pb(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Jt = typeof Object.is == "function" ? Object.is : pb;
  function zi(e, t) {
    if (Jt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var s = a[l];
      if (!Zs.call(t, s) || !Jt(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  function bu(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Em(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function _m(e, t) {
    var a = Em(e);
    e = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (l = e + a.textContent.length, e <= t && l >= t)
          return { node: a, offset: t - e };
        e = l;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Em(a);
    }
  }
  function Nm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Nm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Tm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = bu(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = bu(e.document);
    }
    return t;
  }
  function xu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var hb = Vn && "documentMode" in document && 11 >= document.documentMode, Ol = null, Su = null, $i = null, Cu = !1;
  function Mm(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Cu || Ol == null || Ol !== bu(l) || (l = Ol, "selectionStart" in l && xu(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), $i && zi($i, l) || ($i = l, l = as(Su, "onSelect"), 0 < l.length && (t = new tr(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = Ol)));
  }
  function Ka(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var Rl = {
    animationend: Ka("Animation", "AnimationEnd"),
    animationiteration: Ka("Animation", "AnimationIteration"),
    animationstart: Ka("Animation", "AnimationStart"),
    transitionrun: Ka("Transition", "TransitionRun"),
    transitionstart: Ka("Transition", "TransitionStart"),
    transitioncancel: Ka("Transition", "TransitionCancel"),
    transitionend: Ka("Transition", "TransitionEnd")
  }, Au = {}, km = {};
  Vn && (km = document.createElement("div").style, "AnimationEvent" in window || (delete Rl.animationend.animation, delete Rl.animationiteration.animation, delete Rl.animationstart.animation), "TransitionEvent" in window || delete Rl.transitionend.transition);
  function Qa(e) {
    if (Au[e]) return Au[e];
    if (!Rl[e]) return e;
    var t = Rl[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in km)
        return Au[e] = t[a];
    return e;
  }
  var wm = Qa("animationend"), Dm = Qa("animationiteration"), Om = Qa("animationstart"), vb = Qa("transitionrun"), yb = Qa("transitionstart"), bb = Qa("transitioncancel"), Rm = Qa("transitionend"), jm = /* @__PURE__ */ new Map(), Eu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Eu.push("scrollEnd");
  function yn(e, t) {
    jm.set(e, t), Xa(t, [e]);
  }
  var xb = 0;
  function Gn(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Cn.identifierPrefix;
    var a = xb++;
    return e = "_" + e + "t_" + a.toString(32) + "_", t.autoName = e;
  }
  function Um(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, a = Jl;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = e[a[l]];
        if (s != null) {
          if (s === "none") return "none";
          t = t == null ? s : t + (" " + s);
        }
      }
    return t ?? e.default;
  }
  function Fn(e, t) {
    return e = Um(e), t = Um(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var lr = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, cn = [], jl = 0, _u = 0;
  function ir() {
    for (var e = jl, t = _u = jl = 0; t < e; ) {
      var a = cn[t];
      cn[t++] = null;
      var l = cn[t];
      cn[t++] = null;
      var s = cn[t];
      cn[t++] = null;
      var c = cn[t];
      if (cn[t++] = null, l !== null && s !== null) {
        var v = l.pending;
        v === null ? s.next = s : (s.next = v.next, v.next = s), l.pending = s;
      }
      c !== 0 && zm(a, s, c);
    }
  }
  function or(e, t, a, l) {
    cn[jl++] = e, cn[jl++] = t, cn[jl++] = a, cn[jl++] = l, _u |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function Nu(e, t, a, l) {
    return or(e, t, a, l), rr(e);
  }
  function Za(e, t) {
    return or(e, null, null, t), rr(e);
  }
  function zm(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var s = !1, c = e.return; c !== null; )
      c.childLanes |= a, l = c.alternate, l !== null && (l.childLanes |= a), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (s = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, s && t !== null && (s = 31 - Zt(a), e = c.hiddenUpdates, l = e[s], l === null ? e[s] = [t] : l.push(t), t.lane = a | 536870912), c) : null;
  }
  function rr(e) {
    if (50 < io)
      throw io = 0, Qr = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ul = {};
  function Sb(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Bt(e, t, a, l) {
    return new Sb(e, t, a, l);
  }
  function Tu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Yn(e, t) {
    var a = e.alternate;
    return a === null ? (a = Bt(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 1206910976, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function $m(e, t) {
    e.flags &= 1206910978;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function sr(e, t, a, l, s, c) {
    var v = 0;
    if (l = e, typeof l == "function") Tu(l) && (v = 1);
    else if (typeof l == "string")
      v = Kx(
        e,
        a,
        Dt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case O:
          return e = Bt(31, a, t, s), e.elementType = O, e.lanes = c, e;
        case W:
          return Wa(a.children, s, c, t);
        case ne:
          v = 8, s |= 24;
          break;
        case te:
          return e = Bt(12, a, t, s | 2), e.elementType = te, e.lanes = c, e;
        case F:
          return e = Bt(13, a, t, s), e.elementType = F, e.lanes = c, e;
        case H:
          return e = Bt(19, a, t, s), e.elementType = H, e.lanes = c, e;
        case ie:
        case k:
          return e = s | 32, e = Bt(30, a, t, e), e.elementType = k, e.lanes = c, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case j:
                v = 10;
                break e;
              case J:
                v = 9;
                break e;
              case U:
                v = 11;
                break e;
              case w:
                v = 14;
                break e;
              case V:
                v = 16, l = null;
                break e;
            }
          v = 29, a = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = Bt(v, a, t, s), t.elementType = e, t.type = l, t.lanes = c, t;
  }
  function Wa(e, t, a, l) {
    return e = Bt(7, e, l, t), e.lanes = a, e;
  }
  function Mu(e, t, a) {
    return e = Bt(6, e, null, t), e.lanes = a, e;
  }
  function Lm(e) {
    var t = Bt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function ku(e, t, a) {
    return t = Bt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Hm = /* @__PURE__ */ new WeakMap();
  function dn(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Hm.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Rf(t)
      }, Hm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Rf(t)
    };
  }
  var zl = [], $l = 0, ur = null, Li = 0, fn = [], mn = 0, ma = null, kn = 1, wn = "";
  function Xn(e, t) {
    zl[$l++] = Li, zl[$l++] = ur, ur = e, Li = t;
  }
  function Bm(e, t, a) {
    fn[mn++] = kn, fn[mn++] = wn, fn[mn++] = ma, ma = e;
    var l = kn;
    e = wn;
    var s = 32 - Zt(l) - 1;
    l &= ~(1 << s), a += 1;
    var c = 32 - Zt(t) + s;
    if (30 < c) {
      var v = s - s % 5;
      c = (l & (1 << v) - 1).toString(32), l >>= v, s -= v, kn = 1 << 32 - Zt(t) + s | a << s | l, wn = c + e;
    } else
      kn = 1 << c | a << s | l, wn = e;
  }
  function cr(e) {
    e.return !== null && (Xn(e, 1), Bm(e, 1, 0));
  }
  function wu(e) {
    for (; e === ur; )
      ur = zl[--$l], zl[$l] = null, Li = zl[--$l], zl[$l] = null;
    for (; e === ma; )
      ma = fn[--mn], fn[mn] = null, wn = fn[--mn], fn[mn] = null, kn = fn[--mn], fn[mn] = null;
  }
  function Im(e, t) {
    fn[mn++] = kn, fn[mn++] = wn, fn[mn++] = ma, kn = t.id, wn = t.overflow, ma = e;
  }
  var vt = null, Xe = null, _e = !1, ga = null, gn = !1, Du = Error(r(519));
  function pa(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Hi(dn(t, e)), Du;
  }
  function Pm(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[St] = e, t[Ht] = l, a) {
      case "dialog":
        we("cancel", t), we("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        we("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ro.length; a++)
          we(ro[a], t);
        break;
      case "source":
        we("error", t);
        break;
      case "img":
      case "image":
      case "link":
        we("error", t), we("load", t);
        break;
      case "details":
        we("toggle", t);
        break;
      case "input":
        we("invalid", t), em(
          t,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        we("invalid", t);
        break;
      case "textarea":
        we("invalid", t), nm(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || uh(t.textContent, a) ? (l.popover != null && (we("beforetoggle", t), we("toggle", t)), l.onScroll != null && we("scroll", t), l.onScrollEnd != null && we("scrollend", t), l.onClick != null && (t.onclick = Mn), t = !0) : t = !1, t || pa(e, !0);
  }
  function dr(e) {
    for (vt = e.return; vt; )
      switch (vt.tag) {
        case 5:
        case 31:
        case 13:
          gn = !1;
          return;
        case 27:
        case 3:
          gn = !0;
          return;
        default:
          vt = vt.return;
      }
  }
  function Ll(e) {
    if (e !== vt) return !1;
    if (!_e) return dr(e), _e = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || rd(e.type, e.memoizedProps)), a = !a), a && Xe && pa(e), dr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Xe = Mh(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Xe = Mh(e);
    } else
      t === 27 ? (t = Xe, Da(e.type) ? (e = hd, hd = null, Xe = e) : Xe = t) : Xe = vt ? hn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ja() {
    Xe = vt = null, _e = !1;
  }
  function Ou() {
    var e = ga;
    return e !== null && (qt === null ? qt = e : qt.push.apply(
      qt,
      e
    ), ga = null), e;
  }
  function Hi(e) {
    ga === null ? ga = [e] : ga.push(e);
  }
  var Ru = Me(null), el = null, Kn = null;
  function ha(e, t, a) {
    Te(Ru, t._currentValue), t._currentValue = a;
  }
  function Qn(e) {
    e._currentValue = Ru.current, Ne(Ru);
  }
  function fr(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function ju(e, t, a, l) {
    var s = e.child;
    for (s !== null && (s.return = e); s !== null; ) {
      var c = s.dependencies;
      if (c !== null) {
        var v = s.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var A = c;
          c = s;
          for (var R = 0; R < t.length; R++)
            if (A.context === t[R]) {
              c.lanes |= a, A = c.alternate, A !== null && (A.lanes |= a), fr(
                c.return,
                a,
                e
              ), l || (v = null);
              break e;
            }
          c = A.next;
        }
      } else if (s.tag === 18) {
        if (v = s.return, v === null) throw Error(r(341));
        v.lanes |= a, c = v.alternate, c !== null && (c.lanes |= a), fr(v, a, e), v = null;
      } else
        s.tag === 13 && s.memoizedState !== null && s.memoizedState.dehydrated === null ? (s.lanes |= a, v = s.alternate, v !== null && (v.lanes |= a), fr(
          s.return,
          a,
          e
        ), v = s.child, v = v !== null ? v.sibling : null) : v = s.child;
      if (v !== null) v.return = s;
      else
        for (v = s; v !== null; ) {
          if (v === e) {
            v = null;
            break;
          }
          if (s = v.sibling, s !== null) {
            s.return = v.return, v = s;
            break;
          }
          v = v.return;
        }
      s = v;
    }
  }
  function tl(e, t, a, l) {
    e = null;
    for (var s = t, c = !1; s !== null; ) {
      if (!c) {
        if ((s.flags & 524288) !== 0) c = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var v = s.alternate;
        if (v === null) throw Error(r(387));
        if (v = v.memoizedProps, v !== null) {
          var A = s.type;
          Jt(s.pendingProps.value, v.value) || (e !== null ? e.push(A) : e = [A]);
        }
      } else if (s === ua.current) {
        if (v = s.alternate, v === null) throw Error(r(387));
        v.memoizedState.memoizedState !== s.memoizedState.memoizedState && (e !== null ? e.push(ui) : e = [ui]);
      }
      s = s.return;
    }
    return e !== null && ju(
      t,
      e,
      a,
      l
    ), t.flags |= 262144, e !== null;
  }
  function mr(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Jt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function nl(e) {
    el = e, Kn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Ct(e) {
    return qm(el, e);
  }
  function gr(e, t) {
    return el === null && nl(e), qm(e, t);
  }
  function qm(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Kn === null) {
      if (e === null) throw Error(r(308));
      Kn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Kn = Kn.next = t;
    return a;
  }
  var Cb = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, l) {
        e.push(l);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, Ab = n.unstable_scheduleCallback, Eb = n.unstable_NormalPriority, it = {
    $$typeof: j,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Uu() {
    return {
      controller: new Cb(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Bi(e) {
    e.refCount--, e.refCount === 0 && Ab(Eb, function() {
      e.controller.abort();
    });
  }
  function Vm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var a = e.transitionTypes;
      for (a === null && (a = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var Ii = null;
  function _b(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Pi = null, zu = 0, al = 0, Hl = null;
  function Nb(e, t) {
    if (Pi === null) {
      var a = Pi = [];
      zu = 0, al = Wc(), Hl = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return zu++, t.then(Gm, Gm), t;
  }
  function Gm() {
    if (--zu === 0 && (Ii = null, Pi !== null)) {
      Hl !== null && (Hl.status = "fulfilled");
      var e = Pi;
      Pi = null, al = 0, Hl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Tb(e, t) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(s) {
        a.push(s);
      }
    };
    return e.then(
      function() {
        l.status = "fulfilled", l.value = t;
        for (var s = 0; s < a.length; s++) (0, a[s])(t);
      },
      function(s) {
        for (l.status = "rejected", l.reason = s, s = 0; s < a.length; s++)
          (0, a[s])(void 0);
      }
    ), l;
  }
  var Fm = re.S;
  re.S = function(e, t) {
    if (Lp = Kt(), typeof t == "object" && t !== null && typeof t.then == "function" && Nb(e, t), Ii !== null)
      for (var a = ai; a !== null; )
        Vm(a, Ii), a = a.next;
    if (a = e.types, a !== null) {
      for (var l = ai; l !== null; )
        Vm(l, a), l = l.next;
      if (al !== 0) {
        l = Ii, l === null && (l = Ii = []);
        for (var s = 0; s < a.length; s++) {
          var c = a[s];
          l.indexOf(c) === -1 && l.push(c);
        }
      }
    }
    Fm !== null && Fm(e, t);
  };
  var ll = Me(null);
  function $u() {
    var e = ll.current;
    return e !== null ? e : Ye.pooledCache;
  }
  function pr(e, t) {
    t === null ? Te(ll, ll.current) : Te(ll, t.pool);
  }
  function Ym() {
    var e = $u();
    return e === null ? null : { parent: it._currentValue, pool: e };
  }
  var Bl = Error(r(460)), Lu = Error(r(474)), hr = Error(r(542)), vr = { then: function() {
  } };
  function Xm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Km(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Mn, Mn), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Zm(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Mn, Mn);
        else {
          if (e = Ye, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = t, e.status = "pending", e.then(
            function(l) {
              if (t.status === "pending") {
                var s = t;
                s.status = "fulfilled", s.value = l;
              }
            },
            function(l) {
              if (t.status === "pending") {
                var s = t;
                s.status = "rejected", s.reason = l;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Zm(e), e;
        }
        throw ol = t, Bl;
    }
  }
  function il(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (ol = a, Bl) : a;
    }
  }
  var ol = null;
  function Qm() {
    if (ol === null) throw Error(r(459));
    var e = ol;
    return ol = null, e;
  }
  function Zm(e) {
    if (e === Bl || e === hr)
      throw Error(r(483));
  }
  var Il = null, qi = 0;
  function yr(e) {
    var t = qi;
    return qi += 1, Il === null && (Il = []), Km(Il, e, t);
  }
  function va(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function br(e, t) {
    throw t.$$typeof === L ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Wm(e) {
    function t(Y, B) {
      if (e) {
        var Q = Y.deletions;
        Q === null ? (Y.deletions = [B], Y.flags |= 16) : Q.push(B);
      }
    }
    function a(Y, B) {
      if (!e) return null;
      for (; B !== null; )
        t(Y, B), B = B.sibling;
      return null;
    }
    function l(Y) {
      for (var B = /* @__PURE__ */ new Map(); Y !== null; )
        Y.key === null ? B.set(Y.index, Y) : B.set(Y.key, Y), Y = Y.sibling;
      return B;
    }
    function s(Y, B) {
      return Y = Yn(Y, B), Y.index = 0, Y.sibling = null, Y;
    }
    function c(Y, B, Q) {
      return Y.index = Q, e ? (Q = Y.alternate, Q !== null ? (Q = Q.index, Q < B ? (Y.flags |= 2, B) : Q) : (Y.flags |= 134217730, B)) : (Y.flags |= 1048576, B);
    }
    function v(Y) {
      return e && Y.alternate === null && (Y.flags |= 134217730), Y;
    }
    function A(Y, B, Q, ae) {
      return B === null || B.tag !== 6 ? (B = Mu(Q, Y.mode, ae), B.return = Y, B) : (B = s(B, Q), B.return = Y, B);
    }
    function R(Y, B, Q, ae) {
      var fe = Q.type;
      return fe === W ? (Y = ee(
        Y,
        B,
        Q.props.children,
        ae,
        Q.key
      ), va(Y, Q), Y) : B !== null && (B.elementType === fe || typeof fe == "object" && fe !== null && fe.$$typeof === V && il(fe) === B.type) ? (B = s(B, Q.props), va(B, Q), B.return = Y, B) : (B = sr(
        Q.type,
        Q.key,
        Q.props,
        null,
        Y.mode,
        ae
      ), va(B, Q), B.return = Y, B);
    }
    function X(Y, B, Q, ae) {
      return B === null || B.tag !== 4 || B.stateNode.containerInfo !== Q.containerInfo || B.stateNode.implementation !== Q.implementation ? (B = ku(Q, Y.mode, ae), B.return = Y, B) : (B = s(B, Q.children || []), B.return = Y, B);
    }
    function ee(Y, B, Q, ae, fe) {
      return B === null || B.tag !== 7 ? (B = Wa(
        Q,
        Y.mode,
        ae,
        fe
      ), B.return = Y, B) : (B = s(B, Q), B.return = Y, B);
    }
    function le(Y, B, Q) {
      if (typeof B == "string" && B !== "" || typeof B == "number" || typeof B == "bigint")
        return B = Mu(
          "" + B,
          Y.mode,
          Q
        ), B.return = Y, B;
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case P:
            return Q = sr(
              B.type,
              B.key,
              B.props,
              null,
              Y.mode,
              Q
            ), va(Q, B), Q.return = Y, Q;
          case q:
            return B = ku(
              B,
              Y.mode,
              Q
            ), B.return = Y, B;
          case V:
            return B = il(B), le(Y, B, Q);
        }
        if (pe(B) || ue(B))
          return B = Wa(
            B,
            Y.mode,
            Q,
            null
          ), B.return = Y, B;
        if (typeof B.then == "function")
          return le(Y, yr(B), Q);
        if (B.$$typeof === j)
          return le(
            Y,
            gr(Y, B),
            Q
          );
        br(Y, B);
      }
      return null;
    }
    function G(Y, B, Q, ae) {
      var fe = B !== null ? B.key : null;
      if (typeof Q == "string" && Q !== "" || typeof Q == "number" || typeof Q == "bigint")
        return fe !== null ? null : A(Y, B, "" + Q, ae);
      if (typeof Q == "object" && Q !== null) {
        switch (Q.$$typeof) {
          case P:
            return Q.key === fe ? R(Y, B, Q, ae) : null;
          case q:
            return Q.key === fe ? X(Y, B, Q, ae) : null;
          case V:
            return Q = il(Q), G(Y, B, Q, ae);
        }
        if (pe(Q) || ue(Q))
          return fe !== null ? null : ee(Y, B, Q, ae, null);
        if (typeof Q.then == "function")
          return G(
            Y,
            B,
            yr(Q),
            ae
          );
        if (Q.$$typeof === j)
          return G(
            Y,
            B,
            gr(Y, Q),
            ae
          );
        br(Y, Q);
      }
      return null;
    }
    function Z(Y, B, Q, ae, fe) {
      if (typeof ae == "string" && ae !== "" || typeof ae == "number" || typeof ae == "bigint")
        return Y = Y.get(Q) || null, A(B, Y, "" + ae, fe);
      if (typeof ae == "object" && ae !== null) {
        switch (ae.$$typeof) {
          case P:
            return Y = Y.get(
              ae.key === null ? Q : ae.key
            ) || null, R(B, Y, ae, fe);
          case q:
            return Y = Y.get(
              ae.key === null ? Q : ae.key
            ) || null, X(B, Y, ae, fe);
          case V:
            return ae = il(ae), Z(
              Y,
              B,
              Q,
              ae,
              fe
            );
        }
        if (pe(ae) || ue(ae))
          return Y = Y.get(Q) || null, ee(B, Y, ae, fe, null);
        if (typeof ae.then == "function")
          return Z(
            Y,
            B,
            Q,
            yr(ae),
            fe
          );
        if (ae.$$typeof === j)
          return Z(
            Y,
            B,
            Q,
            gr(B, ae),
            fe
          );
        br(B, ae);
      }
      return null;
    }
    function ce(Y, B, Q, ae) {
      for (var fe = null, Oe = null, ve = B, ye = B = 0, st = null; ve !== null && ye < Q.length; ye++) {
        ve.index > ye ? (st = ve, ve = null) : st = ve.sibling;
        var Re = G(
          Y,
          ve,
          Q[ye],
          ae
        );
        if (Re === null) {
          ve === null && (ve = st);
          break;
        }
        e && ve && Re.alternate === null && t(Y, ve), B = c(Re, B, ye), Oe === null ? fe = Re : Oe.sibling = Re, Oe = Re, ve = st;
      }
      if (ye === Q.length)
        return a(Y, ve), _e && Xn(Y, ye), fe;
      if (ve === null) {
        for (; ye < Q.length; ye++)
          ve = le(Y, Q[ye], ae), ve !== null && (B = c(
            ve,
            B,
            ye
          ), Oe === null ? fe = ve : Oe.sibling = ve, Oe = ve);
        return _e && Xn(Y, ye), fe;
      }
      for (ve = l(ve); ye < Q.length; ye++)
        st = Z(
          ve,
          Y,
          ye,
          Q[ye],
          ae
        ), st !== null && (e && (Re = st.alternate, Re !== null && ve.delete(Re.key === null ? ye : Re.key)), B = c(
          st,
          B,
          ye
        ), Oe === null ? fe = st : Oe.sibling = st, Oe = st);
      return e && ve.forEach(function(za) {
        return t(Y, za);
      }), _e && Xn(Y, ye), fe;
    }
    function he(Y, B, Q, ae) {
      if (Q == null) throw Error(r(151));
      for (var fe = null, Oe = null, ve = B, ye = B = 0, st = null, Re = Q.next(); ve !== null && !Re.done; ye++, Re = Q.next()) {
        ve.index > ye ? (st = ve, ve = null) : st = ve.sibling;
        var za = G(Y, ve, Re.value, ae);
        if (za === null) {
          ve === null && (ve = st);
          break;
        }
        e && ve && za.alternate === null && t(Y, ve), B = c(za, B, ye), Oe === null ? fe = za : Oe.sibling = za, Oe = za, ve = st;
      }
      if (Re.done)
        return a(Y, ve), _e && Xn(Y, ye), fe;
      if (ve === null) {
        for (; !Re.done; ye++, Re = Q.next())
          Re = le(Y, Re.value, ae), Re !== null && (B = c(Re, B, ye), Oe === null ? fe = Re : Oe.sibling = Re, Oe = Re);
        return _e && Xn(Y, ye), fe;
      }
      for (ve = l(ve); !Re.done; ye++, Re = Q.next())
        Re = Z(ve, Y, ye, Re.value, ae), Re !== null && (e && (st = Re.alternate, st !== null && ve.delete(
          st.key === null ? ye : st.key
        )), B = c(Re, B, ye), Oe === null ? fe = Re : Oe.sibling = Re, Oe = Re);
      return e && ve.forEach(function(r1) {
        return t(Y, r1);
      }), _e && Xn(Y, ye), fe;
    }
    function Ae(Y, B, Q, ae) {
      if (typeof Q == "object" && Q !== null && Q.type === W && Q.key === null && Q.props.ref === void 0 && (Q = Q.props.children), typeof Q == "object" && Q !== null) {
        switch (Q.$$typeof) {
          case P:
            e: {
              for (var fe = Q.key; B !== null; ) {
                if (B.key === fe) {
                  if (fe = Q.type, fe === W) {
                    if (B.tag === 7) {
                      a(
                        Y,
                        B.sibling
                      ), ae = s(
                        B,
                        Q.props.children
                      ), va(ae, Q), ae.return = Y, Y = ae;
                      break e;
                    }
                  } else if (B.elementType === fe || typeof fe == "object" && fe !== null && fe.$$typeof === V && il(fe) === B.type) {
                    a(
                      Y,
                      B.sibling
                    ), ae = s(B, Q.props), va(ae, Q), ae.return = Y, Y = ae;
                    break e;
                  }
                  a(Y, B);
                  break;
                } else t(Y, B);
                B = B.sibling;
              }
              Q.type === W ? (ae = Wa(
                Q.props.children,
                Y.mode,
                ae,
                Q.key
              ), va(ae, Q), ae.return = Y, Y = ae) : (ae = sr(
                Q.type,
                Q.key,
                Q.props,
                null,
                Y.mode,
                ae
              ), va(ae, Q), ae.return = Y, Y = ae);
            }
            return v(Y);
          case q:
            e: {
              for (fe = Q.key; B !== null; ) {
                if (B.key === fe)
                  if (B.tag === 4 && B.stateNode.containerInfo === Q.containerInfo && B.stateNode.implementation === Q.implementation) {
                    a(
                      Y,
                      B.sibling
                    ), ae = s(B, Q.children || []), ae.return = Y, Y = ae;
                    break e;
                  } else {
                    a(Y, B);
                    break;
                  }
                else t(Y, B);
                B = B.sibling;
              }
              ae = ku(Q, Y.mode, ae), ae.return = Y, Y = ae;
            }
            return v(Y);
          case V:
            return Q = il(Q), Ae(
              Y,
              B,
              Q,
              ae
            );
        }
        if (pe(Q))
          return ce(
            Y,
            B,
            Q,
            ae
          );
        if (ue(Q)) {
          if (fe = ue(Q), typeof fe != "function") throw Error(r(150));
          return Q = fe.call(Q), he(
            Y,
            B,
            Q,
            ae
          );
        }
        if (typeof Q.then == "function")
          return Ae(
            Y,
            B,
            yr(Q),
            ae
          );
        if (Q.$$typeof === j)
          return Ae(
            Y,
            B,
            gr(Y, Q),
            ae
          );
        br(Y, Q);
      }
      return typeof Q == "string" && Q !== "" || typeof Q == "number" || typeof Q == "bigint" ? (Q = "" + Q, B !== null && B.tag === 6 ? (a(Y, B.sibling), ae = s(B, Q), ae.return = Y, Y = ae) : (a(Y, B), ae = Mu(Q, Y.mode, ae), ae.return = Y, Y = ae), v(Y)) : a(Y, B);
    }
    return function(Y, B, Q, ae) {
      try {
        qi = 0;
        var fe = Ae(
          Y,
          B,
          Q,
          ae
        );
        return Il = null, fe;
      } catch (ve) {
        if (ve === Bl || ve === hr) throw ve;
        var Oe = Bt(29, ve, null, Y.mode);
        return Oe.lanes = ae, Oe.return = Y, Oe;
      } finally {
      }
    };
  }
  var rl = Wm(!0), Jm = Wm(!1), ya = !1;
  function Hu(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Bu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ba(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function xa(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, ($e & 2) !== 0) {
      var s = l.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), l.pending = t, t = rr(e), zm(e, null, a), t;
    }
    return or(e, l, t, a), rr(e);
  }
  function Vi(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Bf(e, a);
    }
  }
  function Iu(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var s = null, c = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var v = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          c === null ? s = c = v : c = c.next = v, a = a.next;
        } while (a !== null);
        c === null ? s = c = t : c = c.next = t;
      } else s = c = t;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: c,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var Pu = !1;
  function Gi() {
    if (Pu) {
      var e = Hl;
      if (e !== null) throw e;
    }
  }
  function Fi(e, t, a, l) {
    Pu = !1;
    var s = e.updateQueue;
    ya = !1;
    var c = s.firstBaseUpdate, v = s.lastBaseUpdate, A = s.shared.pending;
    if (A !== null) {
      s.shared.pending = null;
      var R = A, X = R.next;
      R.next = null, v === null ? c = X : v.next = X, v = R;
      var ee = e.alternate;
      ee !== null && (ee = ee.updateQueue, A = ee.lastBaseUpdate, A !== v && (A === null ? ee.firstBaseUpdate = X : A.next = X, ee.lastBaseUpdate = R));
    }
    if (c !== null) {
      var le = s.baseState;
      v = 0, ee = X = R = null, A = c;
      do {
        var G = A.lane & -536870913, Z = G !== A.lane;
        if (Z ? (De & G) === G : (l & G) === G) {
          G !== 0 && G === al && (Pu = !0), ee !== null && (ee = ee.next = {
            lane: 0,
            tag: A.tag,
            payload: A.payload,
            callback: null,
            next: null
          });
          e: {
            var ce = e, he = A;
            G = t;
            var Ae = a;
            switch (he.tag) {
              case 1:
                if (ce = he.payload, typeof ce == "function") {
                  le = ce.call(Ae, le, G);
                  break e;
                }
                le = ce;
                break e;
              case 3:
                ce.flags = ce.flags & -65537 | 128;
              case 0:
                if (ce = he.payload, G = typeof ce == "function" ? ce.call(Ae, le, G) : ce, G == null) break e;
                le = D({}, le, G);
                break e;
              case 2:
                ya = !0;
            }
          }
          G = A.callback, G !== null && (e.flags |= 64, Z && (e.flags |= 8192), Z = s.callbacks, Z === null ? s.callbacks = [G] : Z.push(G));
        } else
          Z = {
            lane: G,
            tag: A.tag,
            payload: A.payload,
            callback: A.callback,
            next: null
          }, ee === null ? (X = ee = Z, R = le) : ee = ee.next = Z, v |= G;
        if (A = A.next, A === null) {
          if (A = s.shared.pending, A === null)
            break;
          Z = A, A = Z.next, Z.next = null, s.lastBaseUpdate = Z, s.shared.pending = null;
        }
      } while (!0);
      ee === null && (R = le), s.baseState = R, s.firstBaseUpdate = X, s.lastBaseUpdate = ee, c === null && (s.shared.lanes = 0), Ta |= v, e.lanes = v, e.memoizedState = le;
    }
  }
  function eg(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function tg(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        eg(a[e], t);
  }
  var Sa = Me(null), xr = Me(0);
  function ng(e, t) {
    e = ta, Te(xr, e), Te(Sa, t), ta = e | t.baseLanes;
  }
  function qu() {
    Te(xr, ta), Te(Sa, Sa.current);
  }
  function Vu() {
    ta = xr.current, Ne(Sa), Ne(xr);
  }
  var At = Me(null), Ot = null;
  function Ca(e) {
    var t = e.alternate;
    Te(Et, Et.current & 1), Te(At, e), Ot === null && (t === null || Sa.current !== null || t.memoizedState !== null) && (Ot = e);
  }
  function Gu(e) {
    Te(Et, Et.current), Te(At, e), Ot === null && (Ot = e);
  }
  function ag(e) {
    e.tag === 22 ? (Te(Et, Et.current), Te(At, e), Ot === null && (Ot = e)) : Aa();
  }
  function Aa() {
    Te(Et, Et.current), Te(At, At.current);
  }
  function en(e) {
    Ne(At), Ot === e && (Ot = null), Ne(Et);
  }
  var Et = Me(0);
  function Yi(e, t) {
    Te(At, At.current), Te(Et, t);
  }
  function Fu(e) {
    Ne(Et), Ne(At), Ot === e && (Ot = null);
  }
  function Sr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || gd(a) || pd(a)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Zn = 0, Ce = null, Ve = null, ot = null, Cr = !1, Pl = !1, sl = !1, Ar = 0, Xi = 0, ql = null, Mb = 0;
  function et() {
    throw Error(r(321));
  }
  function Yu(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Jt(e[a], t[a])) return !1;
    return !0;
  }
  function Xu(e, t, a, l, s, c) {
    return Zn = c, Ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, re.H = e === null || e.memoizedState === null ? Bg : Ig, sl = !1, c = a(l, s), sl = !1, Pl && (c = ig(
      t,
      a,
      l,
      s
    )), lg(e), c;
  }
  function lg(e) {
    re.H = wr;
    var t = Ve !== null && Ve.next !== null;
    if (Zn = 0, ot = Ve = Ce = null, Cr = !1, Xi = 0, ql = null, t) throw Error(r(300));
    e === null || rt || (e = e.dependencies, e !== null && mr(e) && (rt = !0));
  }
  function ig(e, t, a, l) {
    Ce = e;
    var s = 0;
    do {
      if (Pl && (ql = null), Xi = 0, Pl = !1, 25 <= s) throw Error(r(301));
      if (s += 1, ot = Ve = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      re.H = zb, c = t(a, l);
    } while (Pl);
    return c;
  }
  function kb() {
    var e = re.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ki(t) : t, e = e.useState()[0], (Ve !== null ? Ve.memoizedState : null) !== e && (Ce.flags |= 1024), t;
  }
  function Ku() {
    var e = Ar !== 0;
    return Ar = 0, e;
  }
  function Qu(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function Zu(e) {
    if (Cr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Cr = !1;
    }
    Zn = 0, ot = Ve = Ce = null, Pl = !1, Xi = Ar = 0, ql = null;
  }
  function jt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ot === null ? Ce.memoizedState = ot = e : ot = ot.next = e, ot;
  }
  function nt() {
    if (Ve === null) {
      var e = Ce.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ve.next;
    var t = ot === null ? Ce.memoizedState : ot.next;
    if (t !== null)
      ot = t, Ve = e;
    else {
      if (e === null)
        throw Ce.alternate === null ? Error(r(467)) : Error(r(310));
      Ve = e, e = {
        memoizedState: Ve.memoizedState,
        baseState: Ve.baseState,
        baseQueue: Ve.baseQueue,
        queue: Ve.queue,
        next: null
      }, ot === null ? Ce.memoizedState = ot = e : ot = ot.next = e;
    }
    return ot;
  }
  function Er() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ki(e) {
    var t = Xi;
    return Xi += 1, ql === null && (ql = []), e = Km(ql, e, t), t = Ce, (ot === null ? t.memoizedState : ot.next) === null && (t = t.alternate, re.H = t === null || t.memoizedState === null ? Bg : Ig), e;
  }
  function _r(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ki(e);
      if (e.$$typeof === K) return;
      if (e.$$typeof === j) return Ct(e);
    }
    throw Error(r(438, String(e)));
  }
  function Wu(e) {
    var t = null, a = Ce.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var l = Ce.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = Er(), Ce.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = de;
    return t.index++, a;
  }
  function Wn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Nr(e) {
    var t = nt();
    return Ju(t, Ve, e);
  }
  function Ju(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = a;
    var s = e.baseQueue, c = l.pending;
    if (c !== null) {
      if (s !== null) {
        var v = s.next;
        s.next = c.next, c.next = v;
      }
      t.baseQueue = s = c, l.pending = null;
    }
    if (c = e.baseState, s === null) e.memoizedState = c;
    else {
      t = s.next;
      var A = v = null, R = null, X = t, ee = !1;
      do {
        var le = X.lane & -536870913;
        if (le !== X.lane ? (De & le) === le : (Zn & le) === le) {
          var G = X.revertLane;
          if (G === 0)
            R !== null && (R = R.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: X.action,
              hasEagerState: X.hasEagerState,
              eagerState: X.eagerState,
              next: null
            }), le === al && (ee = !0);
          else if ((Zn & G) === G) {
            X = X.next, G === al && (ee = !0);
            continue;
          } else
            le = {
              lane: 0,
              revertLane: X.revertLane,
              gesture: null,
              action: X.action,
              hasEagerState: X.hasEagerState,
              eagerState: X.eagerState,
              next: null
            }, R === null ? (A = R = le, v = c) : R = R.next = le, Ce.lanes |= G, Ta |= G;
          le = X.action, sl && a(c, le), c = X.hasEagerState ? X.eagerState : a(c, le);
        } else
          G = {
            lane: le,
            revertLane: X.revertLane,
            gesture: X.gesture,
            action: X.action,
            hasEagerState: X.hasEagerState,
            eagerState: X.eagerState,
            next: null
          }, R === null ? (A = R = G, v = c) : R = R.next = G, Ce.lanes |= le, Ta |= le;
        X = X.next;
      } while (X !== null && X !== t);
      if (R === null ? v = c : R.next = A, !Jt(c, e.memoizedState) && (rt = !0, ee && (a = Hl, a !== null)))
        throw a;
      e.memoizedState = c, e.baseState = v, e.baseQueue = R, l.lastRenderedState = c;
    }
    return s === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function ec(e) {
    var t = nt(), a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, s = a.pending, c = t.memoizedState;
    if (s !== null) {
      a.pending = null;
      var v = s = s.next;
      do
        c = e(c, v.action), v = v.next;
      while (v !== s);
      Jt(c, t.memoizedState) || (rt = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), a.lastRenderedState = c;
    }
    return [c, l];
  }
  function og(e, t, a) {
    var l = Ce, s = nt(), c = _e;
    if (c) {
      if (a === void 0) throw Error(r(407));
      a = a();
    } else a = t();
    var v = !Jt(
      (Ve || s).memoizedState,
      a
    );
    if (v && (s.memoizedState = a, rt = !0), s = s.queue, ac(ug.bind(null, l, s, e), [
      e
    ]), e = s.getSnapshot !== t || v || ot !== null && (ot.memoizedState.tag & 1) !== 0, Vl(
      e ? 9 : 8,
      { destroy: void 0 },
      sg.bind(null, l, s, a, t),
      null
    ), e) {
      if (l.flags |= 2048, Ye === null) throw Error(r(349));
      c || (Zn & 127) !== 0 || rg(l, t, a);
    }
    return a;
  }
  function rg(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = Ce.updateQueue, t === null ? (t = Er(), Ce.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function sg(e, t, a, l) {
    t.value = a, t.getSnapshot = l, cg(t) && dg(e);
  }
  function ug(e, t, a) {
    return a(function() {
      cg(t) && dg(e);
    });
  }
  function cg(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Jt(e, a);
    } catch {
      return !0;
    }
  }
  function dg(e) {
    var t = Za(e, 2);
    t !== null && Vt(t, e, 2);
  }
  function tc(e) {
    var t = jt();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), sl) {
        ca(!0);
        try {
          a();
        } finally {
          ca(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Wn,
      lastRenderedState: e
    }, t;
  }
  function fg(e, t, a, l) {
    return e.baseState = a, Ju(
      e,
      Ve,
      typeof l == "function" ? l : Wn
    );
  }
  function wb(e, t, a, l, s) {
    if (kr(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var c = {
        payload: s,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(v) {
          c.listeners.push(v);
        }
      };
      re.T !== null ? a(!0) : c.isTransition = !1, l(c), a = t.pending, a === null ? (c.next = t.pending = c, mg(t, c)) : (c.next = a.next, t.pending = a.next = c);
    }
  }
  function mg(e, t) {
    var a = t.action, l = t.payload, s = e.state;
    if (t.isTransition) {
      var c = re.T, v = {};
      v.types = c !== null ? c.types : null, re.T = v;
      try {
        var A = a(s, l), R = re.S;
        R !== null && R(v, A), gg(e, t, A);
      } catch (X) {
        nc(e, t, X);
      } finally {
        c !== null && v.types !== null && (c.types = v.types), re.T = c;
      }
    } else
      try {
        c = a(s, l), gg(e, t, c);
      } catch (X) {
        nc(e, t, X);
      }
  }
  function gg(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        pg(e, t, l);
      },
      function(l) {
        return nc(e, t, l);
      }
    ) : pg(e, t, a);
  }
  function pg(e, t, a) {
    t.status = "fulfilled", t.value = a, hg(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, mg(e, a)));
  }
  function nc(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, hg(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function hg(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function vg(e, t) {
    return t;
  }
  function yg(e, t) {
    if (_e) {
      var a = Ye.formState;
      if (a !== null) {
        e: {
          var l = Ce;
          if (_e) {
            if (Xe) {
              t: {
                for (var s = Xe, c = gn; s.nodeType !== 8; ) {
                  if (!c) {
                    s = null;
                    break t;
                  }
                  if (s = hn(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break t;
                  }
                }
                c = s.data, s = c === "F!" || c === "F" ? s : null;
              }
              if (s) {
                Xe = hn(
                  s.nextSibling
                ), l = s.data === "F!";
                break e;
              }
            }
            pa(l);
          }
          l = !1;
        }
        l && (t = a[0]);
      }
    }
    return a = jt(), a.memoizedState = a.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vg,
      lastRenderedState: t
    }, a.queue = l, a = $g.bind(
      null,
      Ce,
      l
    ), l.dispatch = a, l = tc(!1), c = sc.bind(
      null,
      Ce,
      !1,
      l.queue
    ), l = jt(), s = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = s, a = wb.bind(
      null,
      Ce,
      s,
      c,
      a
    ), s.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function bg(e) {
    var t = nt();
    return xg(t, Ve, e);
  }
  function xg(e, t, a) {
    if (t = Ju(
      e,
      t,
      vg
    )[0], e = Nr(Wn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = Ki(t);
      } catch (v) {
        throw v === Bl ? hr : v;
      }
    else l = t;
    t = nt();
    var s = t.queue, c = s.dispatch;
    return a !== t.memoizedState && (Ce.flags |= 2048, Vl(
      9,
      { destroy: void 0 },
      Db.bind(null, s, a),
      null
    )), [l, c, e];
  }
  function Db(e, t) {
    e.action = t;
  }
  function Sg(e) {
    var t = nt(), a = Ve;
    if (a !== null)
      return xg(t, a, e);
    nt(), t = t.memoizedState, a = nt();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function Vl(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = Ce.updateQueue, t === null && (t = Er(), Ce.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function Cg() {
    return nt().memoizedState;
  }
  function Tr(e, t, a, l) {
    var s = jt();
    Ce.flags |= e, s.memoizedState = Vl(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function Mr(e, t, a, l) {
    var s = nt();
    l = l === void 0 ? null : l;
    var c = s.memoizedState.inst;
    Ve !== null && l !== null && Yu(l, Ve.memoizedState.deps) ? s.memoizedState = Vl(t, c, a, l) : (Ce.flags |= e, s.memoizedState = Vl(
      1 | t,
      c,
      a,
      l
    ));
  }
  function Ag(e, t) {
    Tr(8390656, 8, e, t);
  }
  function ac(e, t) {
    Mr(2048, 8, e, t);
  }
  function Ob(e) {
    Ce.flags |= 4;
    var t = Ce.updateQueue;
    if (t === null)
      t = Er(), Ce.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function Eg(e) {
    var t = nt().memoizedState;
    return Ob({ ref: t, nextImpl: e }), function() {
      if (($e & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function _g(e, t) {
    return Mr(4, 2, e, t);
  }
  function Ng(e, t) {
    return Mr(4, 4, e, t);
  }
  function Tg(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Mg(e, t, a) {
    a = a != null ? a.concat([e]) : null, Mr(4, 4, Tg.bind(null, t, e), a);
  }
  function lc() {
  }
  function kg(e, t) {
    var a = nt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && Yu(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function wg(e, t) {
    var a = nt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && Yu(t, l[1]))
      return l[0];
    if (l = e(), sl) {
      ca(!0);
      try {
        e();
      } finally {
        ca(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function ic(e, t, a) {
    return a === void 0 || (Zn & 1073741824) !== 0 && (De & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = Bp(), Ce.lanes |= e, Ta |= e, a);
  }
  function Dg(e, t, a, l) {
    return Jt(a, t) ? a : Sa.current !== null ? (e = ic(e, a, l), Jt(e, t) || (rt = !0), e) : (Zn & 106) === 0 || (Zn & 1073741824) !== 0 && (De & 261930) === 0 ? (rt = !0, e.memoizedState = a) : (e = Bp(), Ce.lanes |= e, Ta |= e, t);
  }
  function Og(e, t, a, l, s) {
    var c = ge.p;
    ge.p = c !== 0 && 8 > c ? c : 8;
    var v = re.T, A = {};
    A.types = v !== null ? v.types : null, re.T = A, sc(e, !1, t, a);
    try {
      var R = s(), X = re.S;
      if (X !== null && X(A, R), R !== null && typeof R == "object" && typeof R.then == "function") {
        var ee = Tb(
          R,
          l
        );
        Qi(
          e,
          t,
          ee,
          ln(e)
        );
      } else
        Qi(
          e,
          t,
          l,
          ln(e)
        );
    } catch (le) {
      Qi(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: le },
        ln()
      );
    } finally {
      ge.p = c, v !== null && A.types !== null && (v.types = A.types), re.T = v;
    }
  }
  function Rb() {
  }
  function oc(e, t, a, l) {
    if (e.tag !== 5) throw Error(r(476));
    var s = Rg(e).queue;
    Og(
      e,
      s,
      t,
      Le,
      a === null ? Rb : function() {
        return jg(e), a(l);
      }
    );
  }
  function Rg(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Le,
      baseState: Le,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wn,
        lastRenderedState: Le
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wn,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function jg(e) {
    var t = Rg(e);
    t.next === null && (t = e.alternate.memoizedState), Qi(
      e,
      t.next.queue,
      {},
      ln()
    );
  }
  function rc() {
    return Ct(ui);
  }
  function Ug() {
    return nt().memoizedState;
  }
  function zg() {
    return nt().memoizedState;
  }
  function jb(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = ln();
          e = ba(a);
          var l = xa(t, e, a);
          l !== null && (Vt(l, t, a), Vi(l, t, a)), t = { cache: Uu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Ub(e, t, a) {
    var l = ln();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, kr(e) ? Lg(t, a) : (a = Nu(e, t, a, l), a !== null && (Vt(a, e, l), Hg(a, t, l)));
  }
  function $g(e, t, a) {
    var l = ln();
    Qi(e, t, a, l);
  }
  function Qi(e, t, a, l) {
    var s = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (kr(e)) Lg(t, s);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null))
        try {
          var v = t.lastRenderedState, A = c(v, a);
          if (s.hasEagerState = !0, s.eagerState = A, Jt(A, v))
            return or(e, t, s, 0), Ye === null && ir(), !1;
        } catch {
        } finally {
        }
      if (a = Nu(e, t, s, l), a !== null)
        return Vt(a, e, l), Hg(a, t, l), !0;
    }
    return !1;
  }
  function sc(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: Wc(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, kr(e)) {
      if (t) throw Error(r(479));
    } else
      t = Nu(
        e,
        a,
        l,
        2
      ), t !== null && Vt(t, e, 2);
  }
  function kr(e) {
    var t = e.alternate;
    return e === Ce || t !== null && t === Ce;
  }
  function Lg(e, t) {
    Pl = Cr = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Hg(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Bf(e, a);
    }
  }
  var wr = {
    readContext: Ct,
    use: _r,
    useCallback: et,
    useContext: et,
    useEffect: et,
    useImperativeHandle: et,
    useLayoutEffect: et,
    useInsertionEffect: et,
    useMemo: et,
    useReducer: et,
    useRef: et,
    useState: et,
    useDebugValue: et,
    useDeferredValue: et,
    useTransition: et,
    useSyncExternalStore: et,
    useId: et,
    useHostTransitionStatus: et,
    useFormState: et,
    useActionState: et,
    useOptimistic: et,
    useMemoCache: et,
    useCacheRefresh: et,
    useEffectEvent: et
  }, Bg = {
    readContext: Ct,
    use: _r,
    useCallback: function(e, t) {
      return jt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Ct,
    useEffect: Ag,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Tr(
        4194308,
        4,
        Tg.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return Tr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Tr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = jt();
      t = t === void 0 ? null : t;
      var l = e();
      if (sl) {
        ca(!0);
        try {
          e();
        } finally {
          ca(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = jt();
      if (a !== void 0) {
        var s = a(t);
        if (sl) {
          ca(!0);
          try {
            a(t);
          } finally {
            ca(!1);
          }
        }
      } else s = t;
      return l.memoizedState = l.baseState = s, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: s
      }, l.queue = e, e = e.dispatch = Ub.bind(
        null,
        Ce,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = jt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = tc(e);
      var t = e.queue, a = $g.bind(null, Ce, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: lc,
    useDeferredValue: function(e, t) {
      var a = jt();
      return ic(a, e, t);
    },
    useTransition: function() {
      var e = tc(!1);
      return e = Og.bind(
        null,
        Ce,
        e.queue,
        !0,
        !1
      ), jt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = Ce, s = jt();
      if (_e) {
        if (a === void 0)
          throw Error(r(407));
        a = a();
      } else {
        if (a = t(), Ye === null)
          throw Error(r(349));
        (De & 127) !== 0 || rg(l, t, a);
      }
      s.memoizedState = a;
      var c = { value: a, getSnapshot: t };
      return s.queue = c, Ag(ug.bind(null, l, c, e), [
        e
      ]), l.flags |= 2048, Vl(
        9,
        { destroy: void 0 },
        sg.bind(
          null,
          l,
          c,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = jt(), t = Ye.identifierPrefix;
      if (_e) {
        var a = wn, l = kn;
        a = (l & ~(1 << 32 - Zt(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Ar++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = Mb++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: rc,
    useFormState: yg,
    useActionState: yg,
    useOptimistic: function(e) {
      var t = jt();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = sc.bind(
        null,
        Ce,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: Wu,
    useCacheRefresh: function() {
      return jt().memoizedState = jb.bind(
        null,
        Ce
      );
    },
    useEffectEvent: function(e) {
      var t = jt(), a = { impl: e };
      return t.memoizedState = a, function() {
        if (($e & 2) !== 0)
          throw Error(r(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Ig = {
    readContext: Ct,
    use: _r,
    useCallback: kg,
    useContext: Ct,
    useEffect: ac,
    useImperativeHandle: Mg,
    useInsertionEffect: _g,
    useLayoutEffect: Ng,
    useMemo: wg,
    useReducer: Nr,
    useRef: Cg,
    useState: function() {
      return Nr(Wn);
    },
    useDebugValue: lc,
    useDeferredValue: function(e, t) {
      var a = nt();
      return Dg(
        a,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Nr(Wn)[0], t = nt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ki(e),
        t
      ];
    },
    useSyncExternalStore: og,
    useId: Ug,
    useHostTransitionStatus: rc,
    useFormState: bg,
    useActionState: bg,
    useOptimistic: function(e, t) {
      var a = nt();
      return fg(a, Ve, e, t);
    },
    useMemoCache: Wu,
    useCacheRefresh: zg,
    useEffectEvent: Eg
  }, zb = {
    readContext: Ct,
    use: _r,
    useCallback: kg,
    useContext: Ct,
    useEffect: ac,
    useImperativeHandle: Mg,
    useInsertionEffect: _g,
    useLayoutEffect: Ng,
    useMemo: wg,
    useReducer: ec,
    useRef: Cg,
    useState: function() {
      return ec(Wn);
    },
    useDebugValue: lc,
    useDeferredValue: function(e, t) {
      var a = nt();
      return Ve === null ? ic(a, e, t) : Dg(
        a,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = ec(Wn)[0], t = nt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ki(e),
        t
      ];
    },
    useSyncExternalStore: og,
    useId: Ug,
    useHostTransitionStatus: rc,
    useFormState: Sg,
    useActionState: Sg,
    useOptimistic: function(e, t) {
      var a = nt();
      return Ve !== null ? fg(a, Ve, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: Wu,
    useCacheRefresh: zg,
    useEffectEvent: Eg
  };
  function uc(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : D({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var cc = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = ln(), s = ba(l);
      s.payload = t, a != null && (s.callback = a), t = xa(e, s, l), t !== null && (Vt(t, e, l), Vi(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = ln(), s = ba(l);
      s.tag = 1, s.payload = t, a != null && (s.callback = a), t = xa(e, s, l), t !== null && (Vt(t, e, l), Vi(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = ln(), l = ba(a);
      l.tag = 2, t != null && (l.callback = t), t = xa(e, l, a), t !== null && (Vt(t, e, a), Vi(t, e, a));
    }
  };
  function Pg(e, t, a, l, s, c, v) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, c, v) : t.prototype && t.prototype.isPureReactComponent ? !zi(a, l) || !zi(s, c) : !0;
  }
  function qg(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && cc.enqueueReplaceState(t, t.state, null);
  }
  function ul(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var l in t)
        l !== "ref" && (a[l] = t[l]);
    }
    if (e = e.defaultProps) {
      a === t && (a = D({}, a));
      for (var s in e)
        a[s] === void 0 && (a[s] = e[s]);
    }
    return a;
  }
  function Vg(e) {
    lr(e);
  }
  function Gg(e) {
    console.error(e);
  }
  function Fg(e) {
    lr(e);
  }
  function Dr(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Yg(e, t, a) {
    try {
      var l = e.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  function dc(e, t, a) {
    return a = ba(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Dr(e, t);
    }, a;
  }
  function Xg(e) {
    return e = ba(e), e.tag = 3, e;
  }
  function Kg(e, t, a, l) {
    var s = a.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var c = l.value;
      e.payload = function() {
        return s(c);
      }, e.callback = function() {
        Yg(t, a, l);
      };
    }
    var v = a.stateNode;
    v !== null && typeof v.componentDidCatch == "function" && (e.callback = function() {
      Yg(t, a, l), typeof s != "function" && (Ma === null ? Ma = /* @__PURE__ */ new Set([this]) : Ma.add(this));
      var A = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: A !== null ? A : ""
      });
    });
  }
  function $b(e, t, a, l, s) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && tl(
        t,
        a,
        s,
        !0
      ), a = At.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return Ot === null ? Wr() : a.alternate === null && tt === 0 && (tt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = s, l === vr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Kc(e, l, s)), !1;
          case 22:
            return a.flags |= 65536, l === vr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Kc(e, l, s)), !1;
        }
        throw Error(r(435, a.tag));
      }
      return Kc(e, l, s), Wr(), !1;
    }
    if (_e)
      return t = At.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = s, l !== Du && (e = Error(r(422), { cause: l }), Hi(dn(e, a)))) : (l !== Du && (t = Error(r(423), {
        cause: l
      }), Hi(
        dn(t, a)
      )), e = e.current.alternate, e.flags |= 65536, s &= -s, e.lanes |= s, l = dn(l, a), s = dc(
        e.stateNode,
        l,
        s
      ), Iu(e, s), tt !== 4 && (tt = 2)), !1;
    var c = Error(r(520), { cause: l });
    if (c = dn(c, a), lo === null ? lo = [c] : lo.push(c), tt !== 4 && (tt = 2), t === null) return !0;
    l = dn(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = s & -s, a.lanes |= e, e = dc(a.stateNode, l, e), Iu(a, e), !1;
        case 1:
          if (t = a.type, c = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (Ma === null || !Ma.has(c))))
            return a.flags |= 65536, s &= -s, a.lanes |= s, s = Xg(s), Kg(
              s,
              e,
              a,
              l
            ), Iu(a, s), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var fc = Error(r(461)), rt = !1;
  function mt(e, t, a, l) {
    t.child = e === null ? Jm(t, null, a, l) : rl(
      t,
      e.child,
      a,
      l
    );
  }
  function Qg(e, t, a, l, s) {
    a = a.render;
    var c = t.ref;
    if ("ref" in l) {
      var v = {};
      for (var A in l)
        A !== "ref" && (v[A] = l[A]);
    } else v = l;
    return nl(t), l = Xu(
      e,
      t,
      a,
      v,
      c,
      s
    ), A = Ku(), e !== null && !rt ? (Qu(e, t, s), Jn(e, t, s)) : (_e && A && cr(t), t.flags |= 1, mt(e, t, l, s), t.child);
  }
  function Zg(e, t, a, l, s) {
    if (e === null) {
      var c = a.type;
      return typeof c == "function" && !Tu(c) && c.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = c, Wg(
        e,
        t,
        c,
        l,
        s
      )) : (e = sr(
        a.type,
        null,
        l,
        t,
        t.mode,
        s
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !xc(e, s)) {
      var v = c.memoizedProps;
      if (a = a.compare, a = a !== null ? a : zi, a(v, l) && e.ref === t.ref)
        return Jn(e, t, s);
    }
    return t.flags |= 1, e = Yn(c, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Wg(e, t, a, l, s) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (zi(c, l) && e.ref === t.ref)
        if (rt = !1, t.pendingProps = l = c, xc(e, s))
          (e.flags & 131072) !== 0 && (rt = !0);
        else
          return t.lanes = e.lanes, Jn(e, t, s);
    }
    return mc(
      e,
      t,
      a,
      l,
      s
    );
  }
  function Jg(e, t, a, l) {
    var s = l.children, c = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | a : a, e !== null) {
          for (l = t.child = e.child, s = 0; l !== null; )
            s = s | l.lanes | l.childLanes, l = l.sibling;
          l = s & ~c;
        } else l = 0, t.child = null;
        return ep(
          e,
          t,
          c,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && pr(
          t,
          c !== null ? c.cachePool : null
        ), c !== null ? ng(t, c) : qu(), ag(t);
      else
        return l = t.lanes = 536870912, ep(
          e,
          t,
          c !== null ? c.baseLanes | a : a,
          a,
          l
        );
    } else
      c !== null ? (pr(t, c.cachePool), ng(t, c), Aa(), t.memoizedState = null) : (e !== null && pr(t, null), qu(), Aa());
    return mt(e, t, s, a), t.child;
  }
  function Zi(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function ep(e, t, a, l, s) {
    var c = $u();
    return c = c === null ? null : { parent: it._currentValue, pool: c }, t.memoizedState = {
      baseLanes: a,
      cachePool: c
    }, e !== null && pr(t, null), qu(), ag(t), e !== null && tl(e, t, l, !0), t.childLanes = s, null;
  }
  function Or(e, t) {
    return t = Rr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function tp(e, t, a) {
    return rl(t, e.child, null, a), e = Or(t, t.pendingProps), e.flags |= 2, en(t), t.memoizedState = null, e;
  }
  function Lb(e, t, a) {
    var l = t.pendingProps, s = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (_e) {
        if (l.mode === "hidden")
          return e = Or(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Zi(null, e);
        if (Gu(t), (e = Xe) ? (e = Th(
          e,
          gn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ma !== null ? { id: kn, overflow: wn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Lm(e), a.return = t, t.child = a, vt = t, Xe = null)) : e = null, e === null) throw pa(t);
        return t.lanes = 536870912, null;
      }
      return Or(t, l);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var v = c.dehydrated;
      if (Gu(t), s)
        if (t.flags & 256)
          t.flags &= -257, t = tp(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (rt || tl(e, t, a, !1), s = (a & e.childLanes) !== 0, rt || s) {
        if (Sa.current === null) {
          if (l = Ye, l !== null && (v = If(l, a), v !== 0 && v !== c.retryLane))
            throw c.retryLane = v, Za(e, v), Vt(l, e, v), fc;
          Wr();
        }
        t = tp(
          e,
          t,
          a
        );
      } else
        e = c.treeContext, Xe = hn(v.nextSibling), vt = t, _e = !0, ga = null, gn = !1, e !== null && Im(t, e), t = Or(t, l), t.flags |= 134221824;
      return t;
    }
    return e = Yn(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Gl(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(r(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function mc(e, t, a, l, s) {
    return nl(t), a = Xu(
      e,
      t,
      a,
      l,
      void 0,
      s
    ), l = Ku(), e !== null && !rt ? (Qu(e, t, s), Jn(e, t, s)) : (_e && l && cr(t), t.flags |= 1, mt(e, t, a, s), t.child);
  }
  function np(e, t, a, l, s, c) {
    return nl(t), t.updateQueue = null, a = ig(
      t,
      l,
      a,
      s
    ), lg(e), l = Ku(), e !== null && !rt ? (Qu(e, t, c), Jn(e, t, c)) : (_e && l && cr(t), t.flags |= 1, mt(e, t, a, c), t.child);
  }
  function ap(e, t, a, l, s) {
    if (nl(t), t.stateNode === null) {
      var c = Ul, v = a.contextType;
      typeof v == "object" && v !== null && (c = Ct(v)), c = new a(l, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = cc, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = l, c.state = t.memoizedState, c.refs = {}, Hu(t), v = a.contextType, c.context = typeof v == "object" && v !== null ? Ct(v) : Ul, c.state = t.memoizedState, v = a.getDerivedStateFromProps, typeof v == "function" && (uc(
        t,
        a,
        v,
        l
      ), c.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (v = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), v !== c.state && cc.enqueueReplaceState(c, c.state, null), Fi(t, l, c, s), Gi(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      c = t.stateNode;
      var A = t.memoizedProps, R = ul(a, A);
      c.props = R;
      var X = c.context, ee = a.contextType;
      v = Ul, typeof ee == "object" && ee !== null && (v = Ct(ee));
      var le = a.getDerivedStateFromProps;
      ee = typeof le == "function" || typeof c.getSnapshotBeforeUpdate == "function", A = t.pendingProps !== A, ee || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (A || X !== v) && qg(
        t,
        c,
        l,
        v
      ), ya = !1;
      var G = t.memoizedState;
      c.state = G, Fi(t, l, c, s), Gi(), X = t.memoizedState, A || G !== X || ya ? (typeof le == "function" && (uc(
        t,
        a,
        le,
        l
      ), X = t.memoizedState), (R = ya || Pg(
        t,
        a,
        R,
        l,
        G,
        X,
        v
      )) ? (ee || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = X), c.props = l, c.state = X, c.context = v, l = R) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      c = t.stateNode, Bu(e, t), v = t.memoizedProps, ee = ul(a, v), c.props = ee, le = t.pendingProps, G = c.context, X = a.contextType, R = Ul, typeof X == "object" && X !== null && (R = Ct(X)), A = a.getDerivedStateFromProps, (X = typeof A == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (v !== le || G !== R) && qg(
        t,
        c,
        l,
        R
      ), ya = !1, G = t.memoizedState, c.state = G, Fi(t, l, c, s), Gi();
      var Z = t.memoizedState;
      v !== le || G !== Z || ya || e !== null && e.dependencies !== null && mr(e.dependencies) ? (typeof A == "function" && (uc(
        t,
        a,
        A,
        l
      ), Z = t.memoizedState), (ee = ya || Pg(
        t,
        a,
        ee,
        l,
        G,
        Z,
        R
      ) || e !== null && e.dependencies !== null && mr(e.dependencies)) ? (X || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(l, Z, R), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        l,
        Z,
        R
      )), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || v === e.memoizedProps && G === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && G === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = Z), c.props = l, c.state = Z, c.context = R, l = ee) : (typeof c.componentDidUpdate != "function" || v === e.memoizedProps && G === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && G === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return c = l, Gl(e, t), l = (t.flags & 128) !== 0, c || l ? (c = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && l ? (t.child = rl(
      t,
      e.child,
      null,
      s
    ), t.child = rl(
      t,
      null,
      a,
      s
    )) : mt(e, t, a, s), t.memoizedState = c.state, e = t.child) : e = Jn(
      e,
      t,
      s
    ), e;
  }
  function lp(e, t, a, l) {
    return Ja(), t.flags |= 256, mt(e, t, a, l), t.child;
  }
  var gc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function pc(e) {
    return { baseLanes: e, cachePool: Ym() };
  }
  function hc(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= an), e;
  }
  function ip(e, t, a) {
    var l = t.pendingProps, s = !1, c = (t.flags & 128) !== 0, v;
    if ((v = c) || (v = e !== null && e.memoizedState === null ? !1 : (Et.current & 2) !== 0), v && (s = !0, t.flags &= -129), v = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (_e) {
        if (s ? Ca(t) : Aa(), (e = Xe) ? (e = Th(
          e,
          gn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ma !== null ? { id: kn, overflow: wn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Lm(e), a.return = t, t.child = a, vt = t, Xe = null)) : e = null, e === null) throw pa(t);
        return pd(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return c = l.children, l = l.fallback, s ? (Aa(), s = t.mode, c = Rr(
        { mode: "hidden", children: c },
        s
      ), l = Wa(
        l,
        s,
        a,
        null
      ), c.return = t, l.return = t, c.sibling = l, t.child = c, l = t.child, l.memoizedState = pc(a), l.childLanes = hc(
        e,
        v,
        a
      ), t.memoizedState = gc, Zi(null, l)) : (Ca(t), vc(t, c));
    }
    var A = e.memoizedState;
    if (A !== null) {
      var R = A.dehydrated;
      if (R !== null)
        return Hb(
          e,
          t,
          c,
          v,
          l,
          R,
          A,
          a
        );
    }
    return s ? (Aa(), s = l.fallback, c = t.mode, A = e.child, R = A.sibling, l = Yn(A, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = A.subtreeFlags & 1206910976, R !== null ? s = Yn(R, s) : (s = Wa(
      s,
      c,
      a,
      null
    ), s.flags |= 2), s.return = t, l.return = t, l.sibling = s, t.child = l, Zi(null, l), l = t.child, s = e.child.memoizedState, s === null ? s = pc(a) : (c = s.cachePool, c !== null ? (A = it._currentValue, c = c.parent !== A ? { parent: A, pool: A } : c) : c = Ym(), s = {
      baseLanes: s.baseLanes | a,
      cachePool: c
    }), l.memoizedState = s, l.childLanes = hc(
      e,
      v,
      a
    ), t.memoizedState = gc, Zi(e.child, l)) : (Ca(t), a = e.child, e = a.sibling, a = Yn(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (v = t.deletions, v === null ? (t.deletions = [e], t.flags |= 16) : v.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function vc(e, t) {
    return t = Rr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Rr(e, t) {
    return e = Bt(22, e, null, t), e.lanes = 0, e;
  }
  function jr(e, t, a) {
    return rl(t, e.child, null, a), e = vc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Hb(e, t, a, l, s, c, v, A) {
    if (a)
      return t.flags & 256 ? (Ca(t), t.flags &= -257, jr(
        e,
        t,
        A
      )) : t.memoizedState !== null ? (Aa(), t.child = e.child, t.flags |= 128, null) : (Aa(), c = s.fallback, v = t.mode, s = Rr(
        { mode: "visible", children: s.children },
        v
      ), c = Wa(
        c,
        v,
        A,
        null
      ), c.flags |= 2, s.return = t, c.return = t, s.sibling = c, t.child = s, rl(t, e.child, null, A), s = t.child, s.memoizedState = pc(A), s.childLanes = hc(
        e,
        l,
        A
      ), t.memoizedState = gc, Zi(null, s));
    if (Ca(t), pd(c)) {
      if (l = c.nextSibling && c.nextSibling.dataset, l) var R = l.dgst;
      return l = R, l !== "" && (s = Error(r(419)), s.stack = "", s.digest = l, Hi({ value: s, source: null, stack: null })), jr(
        e,
        t,
        A
      );
    }
    if (rt || tl(e, t, A, !1), l = (A & e.childLanes) !== 0, rt || l) {
      if (Sa.current !== null)
        return jr(
          e,
          t,
          A
        );
      if (l = Ye, l !== null && (s = If(
        l,
        A
      ), s !== 0 && s !== v.retryLane))
        throw v.retryLane = s, Za(e, s), Vt(l, e, s), fc;
      return gd(c) || Wr(), jr(
        e,
        t,
        A
      );
    }
    return gd(c) ? (t.flags |= 192, t.child = e.child, null) : (e = v.treeContext, Xe = hn(c.nextSibling), vt = t, _e = !0, ga = null, gn = !1, e !== null && Im(t, e), t = vc(
      t,
      s.children
    ), t.flags |= 134221824, t);
  }
  function op(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), fr(e.return, t, a);
  }
  function rp(e) {
    for (var t = null; e !== null; ) {
      var a = e.alternate;
      a !== null && Sr(a) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Ur(e, t, a, l, s, c) {
    var v = e.memoizedState;
    v === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: s,
      treeForkCount: c
    } : (v.isBackwards = t, v.rendering = null, v.renderingStartTime = 0, v.last = l, v.tail = a, v.tailMode = s, v.treeForkCount = c);
  }
  function yc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var a = t.sibling;
      t.sibling = e.child, e.child = t, t = a;
    }
  }
  function bc(e, t, a) {
    var l = t.pendingProps, s = l.revealOrder, c = l.tail;
    l = l.children;
    var v = Et.current;
    if (t.flags & 128)
      return Yi(t, v), null;
    var A = (v & 2) !== 0;
    if (A ? (v = v & 1 | 2, t.flags |= 128) : v &= 1, Yi(t, v), s === "backwards" && e !== null ? (yc(e), mt(e, t, l, a), yc(e)) : mt(e, t, l, a), l = _e ? Li : 0, !A && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && op(e, a, t);
        else if (e.tag === 19)
          op(e, a, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (s) {
      case "backwards":
        a = rp(t.child), a === null ? (s = t.child, t.child = null) : (s = a.sibling, a.sibling = null, yc(t)), Ur(
          t,
          !0,
          s,
          null,
          c,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, s = t.child, t.child = null; s !== null; ) {
          if (e = s.alternate, e !== null && Sr(e) === null) {
            t.child = s;
            break;
          }
          e = s.sibling, s.sibling = a, a = s, s = e;
        }
        Ur(
          t,
          !0,
          a,
          null,
          c,
          l
        );
        break;
      case "together":
        Ur(
          t,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        a = rp(t.child), a === null ? (s = t.child, t.child = null) : (s = a.sibling, a.sibling = null), Ur(
          t,
          !1,
          s,
          a,
          c,
          l
        );
    }
    return t.child;
  }
  function sp(e, t, a) {
    var l = t.pendingProps;
    return ha(t, t.type, l.value), mt(e, t, l.children, a), t.child;
  }
  function Jn(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), Ta |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (tl(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, a = Yn(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = Yn(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function xc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && mr(e)));
  }
  function Bb(e, t, a) {
    switch (t.tag) {
      case 3:
        Va(t, t.stateNode.containerInfo), ha(t, it, e.memoizedState.cache), Ja();
        break;
      case 27:
      case 5:
        Sl(t);
        break;
      case 4:
        Va(t, t.stateNode.containerInfo);
        break;
      case 10:
        ha(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Gu(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return Ca(t), t.flags |= 128, null;
          l = tl(
            e,
            t,
            a,
            !1
          );
          var s = t.child.childLanes;
          return l || (a & s) !== 0 ? ip(e, t, a) : (Ca(t), e = Jn(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        }
        Ca(t);
        break;
      case 19:
        if (t.flags & 128)
          return bc(
            e,
            t,
            a
          );
        if (s = (e.flags & 128) !== 0, l = (a & t.childLanes) !== 0, l || (tl(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), s) {
          if (l)
            return bc(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), Yi(t, Et.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Jg(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        ha(t, it, e.memoizedState.cache);
    }
    return Jn(e, t, a);
  }
  function up(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        rt = !0;
      else {
        if (!xc(e, a) && (t.flags & 128) === 0)
          return rt = !1, Bb(
            e,
            t,
            a
          );
        rt = (e.flags & 131072) !== 0;
      }
    else
      rt = !1, _e && (t.flags & 1048576) !== 0 && Bm(t, Li, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = il(t.elementType), t.type = e, typeof e == "function")
            Tu(e) ? (l = ul(e, l), t.tag = 1, t = ap(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = mc(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var s = e.$$typeof;
              if (s === U) {
                t.tag = 11, t = Qg(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (s === w) {
                t.tag = 14, t = Zg(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (s === j) {
                t.tag = 10, t.type = e, t = sp(
                  null,
                  t,
                  a
                );
                break e;
              }
            }
            throw t = oe(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return mc(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, s = ul(
          l,
          t.pendingProps
        ), ap(
          e,
          t,
          l,
          s,
          a
        );
      case 3:
        e: {
          if (Va(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          l = t.pendingProps;
          var c = t.memoizedState;
          s = c.element, Bu(e, t), Fi(t, l, null, a);
          var v = t.memoizedState;
          if (l = v.cache, ha(t, it, l), l !== c.cache && ju(
            t,
            [it],
            a,
            !0
          ), Gi(), l = v.element, c.isDehydrated)
            if (c = {
              element: l,
              isDehydrated: !1,
              cache: v.cache
            }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
              t = lp(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== s) {
              s = dn(
                Error(r(424)),
                t
              ), Hi(s), t = lp(
                e,
                t,
                l,
                a
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Xe = hn(e.firstChild), vt = t, _e = !0, ga = null, gn = !0, a = Jm(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (Ja(), l === s) {
              t = Jn(
                e,
                t,
                a
              );
              break e;
            }
            mt(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Gl(e, t), e === null ? (a = jh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : _e || (t.stateNode = mh(
          t.type,
          t.pendingProps,
          Xt.current,
          t
        )) : t.memoizedState = jh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Sl(t), e === null && _e && (l = t.stateNode = wh(
          t.type,
          t.pendingProps,
          Xt.current
        ), vt = t, gn = !0, s = Xe, Da(t.type) ? (hd = s, Xe = hn(l.firstChild)) : Xe = s), mt(
          e,
          t,
          t.pendingProps.children,
          a
        ), Gl(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && _e && ((s = l = Xe) && (l = jx(
          l,
          t.type,
          t.pendingProps,
          gn
        ), l !== null ? (t.stateNode = l, vt = t, Xe = hn(l.firstChild), gn = !1, s = !0) : s = !1), s || pa(t)), Sl(t), s = t.type, c = t.pendingProps, v = e !== null ? e.memoizedProps : null, l = c.children, rd(s, c) ? l = null : v !== null && rd(s, v) && (t.flags |= 32), t.memoizedState !== null && (s = Xu(
          e,
          t,
          kb,
          null,
          null,
          a
        ), ui._currentValue = s), Gl(e, t), mt(e, t, l, a), t.child;
      case 6:
        return e === null && _e && ((e = a = Xe) && (a = Ux(
          a,
          t.pendingProps,
          gn
        ), a !== null ? (t.stateNode = a, vt = t, Xe = null, e = !0) : e = !1), e || pa(t)), null;
      case 13:
        return ip(e, t, a);
      case 4:
        return Va(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = rl(
          t,
          null,
          l,
          a
        ) : mt(e, t, l, a), t.child;
      case 11:
        return Qg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return l = t.pendingProps, Gl(e, t), mt(e, t, l, a), t.child;
      case 8:
        return mt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return mt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return sp(e, t, a);
      case 9:
        return s = t.type._context, l = t.pendingProps.children, nl(t), s = Ct(s), l = l(s), t.flags |= 1, mt(e, t, l, a), t.child;
      case 14:
        return Zg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Wg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return bc(e, t, a);
      case 31:
        return Lb(e, t, a);
      case 22:
        return Jg(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return nl(t), l = Ct(it), e === null ? (s = $u(), s === null && (s = Ye, c = Uu(), s.pooledCache = c, c.refCount++, c !== null && (s.pooledCacheLanes |= a), s = c), t.memoizedState = { parent: l, cache: s }, Hu(t), ha(t, it, s)) : ((e.lanes & a) !== 0 && (Bu(e, t), Fi(t, null, null, a), Gi()), s = e.memoizedState, c = t.memoizedState, s.parent !== l ? (s = { parent: l, cache: l }, t.memoizedState = s, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = s), ha(t, it, l)) : (l = c.cache, ha(t, it, l), l !== s.cache && ju(
          t,
          [it],
          a,
          !0
        ))), mt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : _e && cr(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : Gl(e, t), mt(e, t, l.children, a), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function ea(e) {
    e.flags |= 4;
  }
  function Sc(e, t, a, l, s) {
    var c;
    if ((c = (e.mode & 32) !== 0) && (c = a === null ? Lh(t, l) : Lh(t, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), c) {
      if (e.flags |= 16777216, (s & 335544128) === s)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Vp()) e.flags |= 8192;
        else
          throw ol = vr, Lu;
    } else e.flags &= -16777217;
  }
  function cp(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Hh(t))
      if (Vp()) e.flags |= 8192;
      else
        throw ol = vr, Lu;
  }
  function zr(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Lf() : 536870912, e.lanes |= t, Ql |= t);
  }
  function Wi(e, t) {
    if (!_e)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = e.tail, l = null; a !== null; )
            a.alternate !== null && (l = a), a = a.sibling;
          l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (t = e.tail, a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
      }
  }
  function Ke(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var s = e.child; s !== null; )
        a |= s.lanes | s.childLanes, l |= s.subtreeFlags & 1206910976, l |= s.flags & 1206910976, s.return = e, s = s.sibling;
    else
      for (s = e.child; s !== null; )
        a |= s.lanes | s.childLanes, l |= s.subtreeFlags, l |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function Ib(e, t, a) {
    var l = t.pendingProps;
    switch (wu(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ke(t), null;
      case 1:
        return Ke(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Qn(it), In(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Ll(t) ? ea(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ou())), Ke(t), null;
      case 26:
        var s = t.type, c = t.memoizedState;
        return e === null ? (ea(t), c !== null ? (Ke(t), cp(t, c)) : (Ke(t), Sc(
          t,
          s,
          null,
          l,
          a
        ))) : c ? c !== e.memoizedState ? (ea(t), Ke(t), cp(t, c)) : (Ke(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && ea(t), Ke(t), Sc(
          t,
          s,
          e,
          l,
          a
        )), null;
      case 27:
        if (xe(t), a = Xt.current, s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ea(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ke(t), t.subtreeFlags &= -33554433, null;
          }
          e = Dt.current, Ll(t) ? Pm(t) : (e = wh(s, l, a), t.stateNode = e, ea(t));
        }
        return Ke(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (xe(t), s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ea(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ke(t), t.subtreeFlags &= -33554433, null;
          }
          if (c = Dt.current, Ll(t))
            Pm(t);
          else {
            var v = uo(
              Xt.current
            );
            switch (c) {
              case 1:
                c = v.createElementNS(
                  "http://www.w3.org/2000/svg",
                  s
                );
                break;
              case 2:
                c = v.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  s
                );
                break;
              default:
                switch (s) {
                  case "svg":
                    c = v.createElementNS(
                      "http://www.w3.org/2000/svg",
                      s
                    );
                    break;
                  case "math":
                    c = v.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
                    );
                    break;
                  case "script":
                    c = v.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof l.is == "string" ? v.createElement("select", {
                      is: l.is
                    }) : v.createElement("select"), l.multiple ? c.multiple = !0 : l.size && (c.size = l.size);
                    break;
                  default:
                    c = typeof l.is == "string" ? v.createElement(s, { is: l.is }) : v.createElement(s);
                }
            }
            c[St] = t, c[Ht] = l;
            e: for (v = t.child; v !== null; ) {
              if (v.tag === 5 || v.tag === 6)
                c.appendChild(v.stateNode);
              else if (v.tag !== 4 && v.tag !== 27 && v.child !== null) {
                v.child.return = v, v = v.child;
                continue;
              }
              if (v === t) break e;
              for (; v.sibling === null; ) {
                if (v.return === null || v.return === t)
                  break e;
                v = v.return;
              }
              v.sibling.return = v.return, v = v.sibling;
            }
            t.stateNode = c;
            e: switch (Nt(c, s, l), s) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break e;
              case "img":
                l = !0;
                break e;
              default:
                l = !1;
            }
            l && ea(t);
          }
        }
        return Ke(t), t.subtreeFlags &= -33554433, Sc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && ea(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = Xt.current, Ll(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, s = vt, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  l = s.memoizedProps;
              }
            e[St] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || uh(e.nodeValue, a)), e || pa(t, !0);
          } else
            e = uo(e).createTextNode(
              l
            ), e[St] = t, t.stateNode = e;
        }
        return Ke(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = Ll(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[St] = t;
            } else
              Ja(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ke(t), e = !1;
          } else
            a = Ou(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (en(t), t) : (en(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Ke(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (s = Ll(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(r(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(r(317));
              s[St] = t;
            } else
              Ja(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ke(t), s = !1;
          } else
            s = Ou(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return t.flags & 256 ? (en(t), t) : (en(t), null);
        }
        return en(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, s = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (s = l.alternate.memoizedState.cachePool.pool), c = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (c = l.memoizedState.cachePool.pool), c !== s && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), zr(t, t.updateQueue), Ke(t), null);
      case 4:
        return In(), e === null && nd(t.stateNode.containerInfo), t.flags |= 67108864, Ke(t), null;
      case 10:
        return Qn(t.type), Ke(t), null;
      case 19:
        if (Fu(t), l = t.memoizedState, l === null) return Ke(t), null;
        if (s = (t.flags & 128) !== 0, c = l.rendering, c === null)
          if (s) Wi(l, !1);
          else {
            if (tt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (c = Sr(e), c !== null) {
                  for (t.flags |= 128, Wi(l, !1), e = c.updateQueue, t.updateQueue = e, zr(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    $m(a, e), a = a.sibling;
                  return Yi(
                    t,
                    Et.current & 1 | 2
                  ), _e && Xn(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && Kt() > Xr && (t.flags |= 128, s = !0, Wi(l, !1), t.lanes = 4194304);
          }
        else {
          if (!s)
            if (e = Sr(c), e !== null) {
              if (t.flags |= 128, s = !0, e = e.updateQueue, t.updateQueue = e, zr(t, e), Wi(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !c.alternate && !_e)
                return Ke(t), null;
            } else
              2 * Kt() - l.renderingStartTime > Xr && a !== 536870912 && (t.flags |= 128, s = !0, Wi(l, !1), t.lanes = 4194304);
          l.isBackwards ? (c.sibling = t.child, t.child = c) : (e = l.last, e !== null ? e.sibling = c : t.child = c, l.last = c);
        }
        if (l.tail !== null) {
          e = l.tail;
          e: {
            for (a = e; a !== null; ) {
              if (a.alternate !== null) {
                a = !1;
                break e;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Kt(), e.sibling = null, c = Et.current, c = s ? c & 1 | 2 : c & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || _e ? Yi(t, c) : (a = c, Te(At, t), Te(Et, a), Ot === null && (Ot = t)), _e && Xn(t, l.treeForkCount), e;
        }
        return Ke(t), null;
      case 22:
      case 23:
        return en(t), Vu(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Ke(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ke(t), a = t.updateQueue, a !== null && zr(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && Ne(ll), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Qn(it), Ke(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ke(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function Pb(e, t) {
    switch (wu(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Qn(it), In(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return xe(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (en(t), t.alternate === null)
            throw Error(r(340));
          Ja();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (en(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          Ja();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Fu(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return In(), null;
      case 10:
        return Qn(t.type), null;
      case 22:
      case 23:
        return en(t), Vu(), e !== null && Ne(ll), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Qn(it), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function dp(e, t) {
    switch (wu(t), t.tag) {
      case 3:
        Qn(it), In();
        break;
      case 26:
      case 27:
      case 5:
        xe(t);
        break;
      case 4:
        In();
        break;
      case 31:
        t.memoizedState !== null && en(t);
        break;
      case 13:
        en(t);
        break;
      case 19:
        Fu(t);
        break;
      case 10:
        Qn(t.type);
        break;
      case 22:
      case 23:
        en(t), Vu(), e !== null && Ne(ll);
        break;
      case 24:
        Qn(it);
    }
  }
  function Ji(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var s = l.next;
        a = s;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var c = a.create, v = a.inst;
            l = c(), v.destroy = l;
          }
          a = a.next;
        } while (a !== s);
      }
    } catch (A) {
      Pe(t, t.return, A);
    }
  }
  function Ea(e, t, a) {
    try {
      var l = t.updateQueue, s = l !== null ? l.lastEffect : null;
      if (s !== null) {
        var c = s.next;
        l = c;
        do {
          if ((l.tag & e) === e) {
            var v = l.inst, A = v.destroy;
            if (A !== void 0) {
              v.destroy = void 0, s = t;
              var R = a, X = A;
              try {
                X();
              } catch (ee) {
                Pe(
                  s,
                  R,
                  ee
                );
              }
            }
          }
          l = l.next;
        } while (l !== c);
      }
    } catch (ee) {
      Pe(t, t.return, ee);
    }
  }
  function fp(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        tg(t, a);
      } catch (l) {
        Pe(e, e.return, l);
      }
    }
  }
  function mp(e, t, a) {
    a.props = ul(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Pe(e, t, l);
    }
  }
  function Dn(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            var s = e.stateNode, c = Gn(e.memoizedProps, s);
            (s.ref === null || s.ref.name !== c) && (s.ref = xh(c)), l = s.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var v = new on(e);
              y(
                e.child,
                !1,
                Ox,
                v,
                void 0,
                void 0
              ), e.stateNode = v;
            }
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(l) : a.current = l;
      }
    } catch (A) {
      Pe(e, t, A);
    }
  }
  function _t(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (s) {
          Pe(e, t, s);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (s) {
          Pe(e, t, s);
        }
      else a.current = null;
  }
  function $r(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var a = 0; a < t.length; a++)
        Nh(
          e.stateNode,
          t[a]
        );
  }
  function gp(e) {
    for (var t = e.return; t !== null && (Ac(t) && Nh(e.stateNode, t.stateNode), !Cc(t)); )
      t = t.return;
  }
  function eo(e) {
    for (var t = e.return; t !== null && (Ac(t) && Rx(e.stateNode, t.stateNode), !Cc(t)); )
      t = t.return;
  }
  function Cc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Ac(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Ec(e) {
    var t = e.type, a = e.memoizedProps, l = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break e;
        case "img":
          a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (s) {
      Pe(e, e.return, s);
    }
  }
  function _c(e, t, a) {
    try {
      var l = e.stateNode;
      gx(l, e.type, a, t), l[Ht] = t;
    } catch (s) {
      Pe(e, e.return, s);
    }
  }
  function pp(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Da(e.type) || e.tag === 4;
  }
  function Nc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || pp(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Da(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Tc(e, t, a, l) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(s, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(s), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Mn)), $r(e, l), je = !0;
    else if (s !== 4 && (s === 27 && ($r(e, l), l = null, Da(e.type) && (a = e.stateNode, t = null)), e = e.child, e !== null))
      for (Tc(
        e,
        t,
        a,
        l
      ), e = e.sibling; e !== null; )
        Tc(
          e,
          t,
          a,
          l
        ), e = e.sibling;
  }
  function Lr(e, t, a, l) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? a.insertBefore(s, t) : a.appendChild(s), $r(e, l), je = !0;
    else if (s !== 4 && (s === 27 && ($r(e, l), l = null, Da(e.type) && (a = e.stateNode)), e = e.child, e !== null))
      for (Lr(
        e,
        t,
        a,
        l
      ), e = e.sibling; e !== null; )
        Lr(
          e,
          t,
          a,
          l
        ), e = e.sibling;
  }
  function hp(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, s = t.attributes; s.length; )
        t.removeAttributeNode(s[0]);
      Nt(t, l, a), t[St] = e, t[Ht] = a;
    } catch (c) {
      Pe(e, e.return, c);
    }
  }
  var Hr = !1, tn = null;
  function vp(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Hr = !0);
  }
  var On = null;
  function yp() {
    var e = On;
    return On = null, e;
  }
  var It = 0;
  function Fl(e, t, a, l, s) {
    return It = 0, bp(
      e.child,
      t,
      a,
      l,
      s
    );
  }
  function bp(e, t, a, l, s) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var v = e.stateNode;
        if (l !== null) {
          var A = cd(v);
          l.push(A), A.view && (c = !0);
        } else
          c || cd(v).view && (c = !0);
        Hr = !0, yh(
          v,
          It === 0 ? t : t + "_" + It,
          a
        ), It++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && s || bp(
        e.child,
        t,
        a,
        l,
        s
      ) && (c = !0));
      e = e.sibling;
    }
    return c;
  }
  function Rn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? bh(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Rn(
        e.child,
        t
      )), e = e.sibling;
  }
  function Br(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Br(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var a = t.name;
          t = Fn(t.default, t.share), t !== "none" && (Fl(
            e,
            a,
            t,
            null,
            !1
          ) || Rn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Mc(e, t) {
    if (e.tag === 30) {
      var a = e.stateNode, l = e.memoizedProps, s = Gn(l, a), c = Fn(
        l.default,
        a.paired ? l.share : l.enter
      );
      c !== "none" ? Fl(e, s, c, null, !1) ? (Br(e), a.paired || t || ei(e, l.onEnter)) : Rn(e.child, !1) : Br(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Mc(e, t), e = e.sibling;
    else Br(e);
  }
  function kc(e) {
    if (tn !== null && tn.size !== 0) {
      var t = tn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var a = e.memoizedProps, l = a.name;
              if (l != null && l !== "auto") {
                var s = t.get(l);
                if (s !== void 0) {
                  var c = Fn(
                    a.default,
                    a.share
                  );
                  if (c !== "none" && (Fl(
                    e,
                    l,
                    c,
                    null,
                    !1
                  ) ? (c = e.stateNode, s.paired = c, c.paired = s, ei(e, a.onShare)) : Rn(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            kc(e);
          }
          e = e.sibling;
        }
    }
  }
  function wc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, a = Gn(t, e.stateNode), l = tn !== null ? tn.get(a) : void 0, s = Fn(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      s !== "none" && (Fl(e, a, s, null, !1) ? l !== void 0 ? (s = e.stateNode, l.paired = s, s.paired = l, tn.delete(a), ei(e, t.onShare)) : ei(e, t.onExit) : Rn(e.child, !1)), tn !== null && kc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        wc(e), e = e.sibling;
    else
      tn !== null && kc(e);
  }
  function xp(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, a = Gn(t, e.stateNode);
        t = Fn(t.default, t.update), e.flags &= -5, t !== "none" && Fl(
          e,
          a,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && xp(e);
      e = e.sibling;
    }
  }
  function Dc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Rn(e.child, !1));
          }
          Dc(e);
        }
        e = e.sibling;
      }
  }
  function Ir(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Rn(e.child, !1), Dc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ir(e), e = e.sibling;
    else Dc(e);
  }
  function Sp(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Rn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Sp(e), e = e.sibling;
  }
  function Oc(e, t, a, l, s, c, v) {
    for (var A = !1; t !== null; ) {
      if (t.tag === 5) {
        var R = t.stateNode;
        if (c !== null && It < c.length) {
          var X = c[It], ee = cd(R);
          (X.view || ee.view) && (A = !0);
          var le;
          if (le = (e.flags & 4) === 0)
            if (ee.clip) le = !0;
            else {
              le = X.rect;
              var G = ee.rect;
              le = le.y !== G.y || le.x !== G.x || le.height !== G.height || le.width !== G.width;
            }
          le && (e.flags |= 4), ee.abs ? ee = !X.abs : (X = X.rect, ee = ee.rect, ee = X.height !== ee.height || X.width !== ee.width), ee && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && yh(
          R,
          It === 0 ? a : a + "_" + It,
          s
        ), A && (e.flags & 4) !== 0 || (On === null && (On = []), On.push(
          R,
          It === 0 ? l : l + "_" + It,
          t.memoizedProps
        )), It++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && v ? e.flags |= t.flags & 32 : Oc(
        e,
        t.child,
        a,
        l,
        s,
        c,
        v
      ) && (A = !0));
      t = t.sibling;
    }
    return A;
  }
  function Cp(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var a = e.memoizedProps, l = e.stateNode, s = Gn(a, l), c = Fn(a.default, a.update), v;
        v = e.memoizedState, e.memoizedState = null, l = e;
        var A = e.child;
        It = 0, s = Oc(
          l,
          A,
          s,
          s,
          c,
          v,
          !1
        ), (e.flags & 4) !== 0 && s && ei(e, a.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Cp(e);
      e = e.sibling;
    }
  }
  var yt = !1, He = !1, jn = !1, Rc = !1, Ap = typeof WeakSet == "function" ? WeakSet : Set, bt = null, Un = !1, to = !1, Pr = !1, jc = !1;
  function qb(e, t, a) {
    if (e = e.containerInfo, id = ci, e = Tm(e), xu(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var s = l.getSelection && l.getSelection();
          if (s && s.rangeCount !== 0) {
            l = s.anchorNode;
            var c = s.anchorOffset, v = s.focusNode;
            s = s.focusOffset;
            try {
              l.nodeType, v.nodeType;
            } catch {
              l = null;
              break e;
            }
            var A = 0, R = -1, X = -1, ee = 0, le = 0, G = e, Z = null;
            t: for (; ; ) {
              for (var ce; G !== l || c !== 0 && G.nodeType !== 3 || (R = A + c), G !== v || s !== 0 && G.nodeType !== 3 || (X = A + s), G.nodeType === 3 && (A += G.nodeValue.length), (ce = G.firstChild) !== null; )
                Z = G, G = ce;
              for (; ; ) {
                if (G === e) break t;
                if (Z === l && ++ee === c && (R = A), Z === v && ++le === s && (X = A), (ce = G.nextSibling) !== null) break;
                G = Z, Z = G.parentNode;
              }
              G = ce;
            }
            l = R === -1 || X === -1 ? null : { start: R, end: X };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (od = { focusedElem: e, selectionRange: l }, ci = !1, a = (a & 335544064) === a, bt = t, t = a ? 9270 : 1024; bt !== null; ) {
      if (e = bt, a && (l = e.deletions, l !== null))
        for (c = 0; c < l.length; c++)
          a && wc(l[c]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        a && vp(e), qr(a);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && wc(l), qr(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && vp(e), qr(a);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, bt = l) : (a && xp(e), qr(a));
      }
    }
    tn = null;
  }
  function qr(e) {
    for (; bt !== null; ) {
      var t = bt, a = e, l = t.alternate, s = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((s & 1024) !== 0 && l !== null) {
            a = void 0, s = l.memoizedProps, l = l.memoizedState;
            var c = t.stateNode;
            try {
              var v = ul(
                t.type,
                s
              );
              a = c.getSnapshotBeforeUpdate(
                v,
                l
              ), c.__reactInternalSnapshotBeforeUpdate = a;
            } catch (A) {
              Pe(t, t.return, A);
            }
          }
          break;
        case 3:
          if ((s & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, a = l.nodeType, a === 9)
              md(l);
            else if (a === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  md(l);
                  break;
                default:
                  l.textContent = "";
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
          a && l !== null && (a = Gn(
            l.memoizedProps,
            l.stateNode
          ), s = t.memoizedProps, s = Fn(s.default, s.update), s !== "none" && Fl(
            l,
            a,
            s,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((s & 1024) !== 0) throw Error(r(163));
      }
      if (l = t.sibling, l !== null) {
        l.return = t.return, bt = l;
        break;
      }
      bt = t.return;
    }
  }
  function Ep(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        zn(e, a), l & 4 && Ji(5, a);
        break;
      case 1:
        if (zn(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (v) {
              Pe(a, a.return, v);
            }
          else {
            var s = ul(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                s,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (v) {
              Pe(
                a,
                a.return,
                v
              );
            }
          }
        l & 64 && fp(a), l & 512 && Dn(a, a.return);
        break;
      case 3:
        if (zn(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            tg(e, t);
          } catch (v) {
            Pe(a, a.return, v);
          }
        }
        break;
      case 27:
        t === null && l & 4 && hp(a);
      case 26:
      case 5:
        zn(e, a), t === null && l & 4 && Ec(a), l & 512 && Dn(a, a.return);
        break;
      case 12:
        zn(e, a);
        break;
      case 31:
        zn(e, a), l & 4 && Mp(e, a);
        break;
      case 13:
        zn(e, a), l & 4 && kp(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = tx.bind(
          null,
          a
        ), zx(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || yt, !l) {
          var c = t !== null && t.memoizedState !== null || He;
          t = yt, s = He, yt = l, (He = c) && !s ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), Sn(
            e,
            a,
            l
          )) : zn(e, a), yt = t, He = s;
        }
        break;
      case 30:
        zn(e, a), l & 512 && Dn(a, a.return);
        break;
      case 7:
        l & 512 && Dn(a, a.return);
      default:
        zn(e, a);
    }
  }
  function Uc(e, t) {
    for (e = e.child; e !== null; )
      _p(e, t), e = e.sibling;
  }
  function _p(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var a = e.stateNode;
          if (t) {
            var l = a.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var s = e.stateNode, c = e.memoizedProps.style, v = c != null && c.hasOwnProperty("display") ? c.display : null;
            s.style.display = v == null || typeof v == "boolean" ? "" : ("" + v).trim();
          }
        } catch (R) {
          Pe(e, e.return, R);
        }
        zc(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, je = !0;
        } catch (R) {
          Pe(e, e.return, R);
        }
        break;
      case 18:
        try {
          var A = e.stateNode;
          t ? vh(A, !0) : vh(e.stateNode, !1);
        } catch (R) {
          Pe(e, e.return, R);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Uc(e, t);
        break;
      default:
        Uc(e, t);
    }
  }
  function zc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var a = e, l = t;
          switch (a.tag) {
            case 4:
              _p(a, l);
              break e;
            case 22:
              a.memoizedState === null && zc(a, l);
              break e;
            default:
              zc(a, l);
          }
        }
        e = e.sibling;
      }
  }
  function Np(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Np(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Xo(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Qe = null, Pt = !1;
  function bn(e, t, a) {
    for (a = a.child; a !== null; )
      Tp(e, t, a), a = a.sibling;
  }
  function Tp(e, t, a) {
    if (Qt && typeof Qt.onCommitFiberUnmount == "function")
      try {
        Qt.onCommitFiberUnmount(Ei, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        He || _t(a, t), bn(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !He && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        He || _t(a, t), eo(a);
        var l = Qe, s = Pt;
        Da(a.type) && (Qe = a.stateNode, Pt = !1), bn(
          e,
          t,
          a
        ), Dh(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), Qe = l, Pt = s;
        break;
      case 5:
        He || _t(a, t), eo(a);
      case 6:
        if (a.tag === 6 && eo(a), l = Qe, s = Pt, Qe = null, bn(
          e,
          t,
          a
        ), Qe = l, Pt = s, Qe !== null)
          if (Pt)
            try {
              (Qe.nodeType === 9 ? Qe.body : Qe.nodeName === "HTML" ? Qe.ownerDocument.body : Qe).removeChild(a.stateNode), je = !0;
            } catch (c) {
              Pe(
                a,
                t,
                c
              );
            }
          else
            try {
              Qe.removeChild(a.stateNode), je = !0;
            } catch (c) {
              Pe(
                a,
                t,
                c
              );
            }
        break;
      case 18:
        Qe !== null && (Pt ? (e = Qe, hh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), di(e)) : hh(Qe, a.stateNode));
        break;
      case 4:
        l = Qe, s = Pt, Qe = a.stateNode.containerInfo, Pt = !0, bn(
          e,
          t,
          a
        ), Qe = l, Pt = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ea(2, a, t), He || Ea(4, a, t), bn(
          e,
          t,
          a
        );
        break;
      case 1:
        He || (_t(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && mp(
          a,
          t,
          l
        )), bn(
          e,
          t,
          a
        );
        break;
      case 21:
        bn(
          e,
          t,
          a
        );
        break;
      case 22:
        He = (l = He) || a.memoizedState !== null, bn(
          e,
          t,
          a
        ), He = l;
        break;
      case 30:
        _t(a, t), bn(
          e,
          t,
          a
        );
        break;
      case 7:
        He || _t(a, t), bn(
          e,
          t,
          a
        );
        break;
      default:
        bn(
          e,
          t,
          a
        );
    }
  }
  function Mp(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        di(e);
      } catch (a) {
        Pe(t, t.return, a);
      }
    }
  }
  function kp(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        di(e);
      } catch (a) {
        Pe(t, t.return, a);
      }
  }
  function Vb(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Ap()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Ap()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function Vr(e, t) {
    var a = Vb(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var s = nx.bind(null, e, l);
        l.then(s, s);
      }
    });
  }
  function Ut(e, t, a) {
    var l = t.deletions;
    if (l !== null)
      for (var s = 0; s < l.length; s++) {
        var c = l[s], v = e, A = t, R = A;
        e: for (; R !== null; ) {
          switch (R.tag) {
            case 27:
              if (Da(R.type)) {
                Qe = R.stateNode, Pt = !1;
                break e;
              }
              break;
            case 5:
              Qe = R.stateNode, Pt = !1;
              break e;
            case 3:
            case 4:
              Qe = R.stateNode.containerInfo, Pt = !0;
              break e;
          }
          R = R.return;
        }
        if (Qe === null) throw Error(r(160));
        Tp(v, A, c), Qe = null, Pt = !1, v = c.alternate, v !== null && (v.return = null), c.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        wp(t, e, a), t = t.sibling;
  }
  var xn = null;
  function wp(e, t, a) {
    var l = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (s & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var c = 0; c < l.length; c++) {
            var v = l[c];
            v.ref.impl = v.nextImpl;
          }
        Ut(t, e, a), zt(e), s & 4 && (Ea(3, e, e.return), Ji(3, e), Ea(5, e, e.return));
        break;
      case 1:
        Ut(t, e, a), zt(e), s & 512 && (He || l === null || _t(l, l.return)), s & 64 && yt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
        break;
      case 26:
        if (c = xn, Ut(t, e, a), zt(e), s & 512 && (He || l === null || _t(l, l.return)), s & 4)
          if (s = l !== null ? l.memoizedState : null, a = e.memoizedState, l === null)
            if (a === null)
              if (e.stateNode === null)
                if (yt)
                  e.stateNode = mh(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, a = e.memoizedProps, s = c.ownerDocument || c;
                    t: switch (t) {
                      case "title":
                        l = s.getElementsByTagName("title")[0], (!l || l[Ti] || l[St] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = s.createElement(t), s.head.insertBefore(
                          l,
                          s.querySelector("head > title")
                        )), Nt(l, t, a), l[St] = e, ht(l), t = l;
                        break e;
                      case "link":
                        if (c = $h(
                          "link",
                          "href",
                          s
                        ).get(t + (a.href || ""))) {
                          for (v = 0; v < c.length; v++)
                            if (l = c[v], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              c.splice(v, 1);
                              break t;
                            }
                        }
                        l = s.createElement(t), Nt(l, t, a), s.head.appendChild(l);
                        break;
                      case "meta":
                        if (c = $h(
                          "meta",
                          "content",
                          s
                        ).get(t + (a.content || ""))) {
                          for (v = 0; v < c.length; v++)
                            if (l = c[v], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              c.splice(v, 1);
                              break t;
                            }
                        }
                        l = s.createElement(t), Nt(l, t, a), s.head.appendChild(l);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    l[St] = e, ht(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                yt || xd(c, e.type, e.stateNode);
            else
              e.stateNode = zh(
                c,
                a,
                e.memoizedProps
              );
          else
            s !== a ? (s === null ? (t = l.stateNode, t === null || He || t.parentNode.removeChild(t)) : s.count--, a === null ? yt || xd(c, e.type, e.stateNode) : zh(c, a, e.memoizedProps)) : a === null && e.stateNode !== null && _c(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Ut(t, e, a), zt(e), s & 512 && (He || l === null || _t(l, l.return)), l !== null && s & 4 && _c(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (c = jn, jn = !1, Ut(t, e, a), jn = c, zt(e), s & 512 && (He || l === null || _t(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Ml(t, ""), je = !0;
          } catch (ee) {
            Pe(e, e.return, ee);
          }
        }
        s & 4 && e.stateNode != null && (t = e.memoizedProps, _c(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), s & 1024 && (Rc = !0);
        break;
      case 6:
        if (Ut(t, e, a), zt(e), s & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = t, je = !0;
          } catch (ee) {
            Pe(e, e.return, ee);
          }
        }
        break;
      case 3:
        if (je = !1, is = null, c = xn, xn = co(t.containerInfo), Ut(t, e, a), xn = c, zt(e), s & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            di(t.containerInfo);
          } catch (ee) {
            Pe(e, e.return, ee);
          }
        Rc && (Rc = !1, Dp(e)), je = !1;
        break;
      case 4:
        s = jn, jn = yt, l = Zf(), c = xn, xn = co(
          e.stateNode.containerInfo
        ), Ut(t, e, a), zt(e), xn = c, je && to && (Pr = !0), je = l, jn = s;
        break;
      case 12:
        Ut(t, e, a), zt(e);
        break;
      case 31:
        Ut(t, e, a), zt(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Vr(e, t)));
        break;
      case 13:
        Ut(t, e, a), zt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Yr = Kt()), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Vr(e, t)));
        break;
      case 22:
        c = e.memoizedState !== null, v = l !== null && l.memoizedState !== null;
        var A = yt, R = He, X = jn;
        yt = A || c, jn = X || c, He = R || v, Ut(t, e, a), He = R, jn = X, yt = A, zt(e), s & 8192 && (t = e.stateNode, t._visibility = c ? t._visibility & -2 : t._visibility | 1, !c || l === null || v || yt || He || (t = v || He, a = yt, l = He, yt = c || yt, He = t, _a(e, 2), yt = a, He = l), !c && jn || Uc(e, c)), s & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, Vr(e, a))));
        break;
      case 19:
        Ut(t, e, a), zt(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Vr(e, t)));
        break;
      case 30:
        s & 512 && (He || l === null || _t(l, l.return)), s = Zf(), c = to, v = (a & 335544064) === a, A = e.memoizedProps, to = v && Fn(
          A.default,
          A.update
        ) !== "none", Ut(t, e, a), zt(e), v && l !== null && je && (e.flags |= 4), to = c, je = s;
        break;
      case 21:
        break;
      case 7:
        s & 512 && (He || l === null || _t(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Ut(t, e, a), zt(e);
    }
  }
  function zt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (pp(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var s = e.return; s !== null; ) {
          if (Ac(s)) {
            var c = s.stateNode;
            l === null ? l = [c] : l.push(c);
          }
          if (Cc(s)) break;
          s = s.return;
        }
        var v = l;
        if (a == null) throw Error(r(160));
        switch (a.tag) {
          case 27:
            var A = a.stateNode, R = Nc(e);
            Lr(
              e,
              R,
              A,
              v
            );
            break;
          case 5:
            var X = a.stateNode;
            a.flags & 32 && (Ml(X, ""), a.flags &= -33);
            var ee = Nc(e);
            Lr(
              e,
              ee,
              X,
              v
            );
            break;
          case 3:
          case 4:
            var le = a.stateNode.containerInfo, G = Nc(e);
            Tc(
              e,
              G,
              le,
              v
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (Z) {
        Pe(e, e.return, Z);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Dp(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Dp(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ci = !0, t.reset(), ci = !1), e = e.sibling;
      }
  }
  function Yl(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Op(t, e), t = t.sibling;
    else Cp(t);
  }
  function Op(e, t) {
    var a = e.alternate;
    if (a === null) Mc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (jc = Un = !1, yp(), Yl(t, e), !Un && !Pr) {
            if (e = On, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                a = e[l];
                var s = e[l + 1];
                bh(a, e[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + s + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), jc = !0;
          }
          On = null;
          break;
        case 5:
          Yl(t, e);
          break;
        case 4:
          l = Un, Un = !1, Yl(t, e), Un && (Pr = !0), Un = l;
          break;
        case 22:
          e.memoizedState === null && (a.memoizedState !== null ? Mc(e, !1) : Yl(t, e));
          break;
        case 30:
          l = Un, s = yp(), Un = !1, Yl(t, e), Un && (e.flags |= 4);
          var c = e.memoizedProps, v = e.stateNode;
          t = Gn(c, v), v = Gn(a.memoizedProps, v);
          var A = Fn(c.default, c.update);
          A === "none" ? t = !1 : (c = a.memoizedState, a.memoizedState = null, a = e.child, It = 0, t = Oc(
            e,
            a,
            t,
            v,
            A,
            c,
            !0
          ), It !== (c === null ? 0 : c.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (ei(
            e,
            e.memoizedProps.onUpdate
          ), On = s) : s !== null && (s.push.apply(s, On), On = s), Un = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          Yl(t, e);
      }
  }
  function zn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Ep(e, t.alternate, t), t = t.sibling;
  }
  function _a(e, t) {
    for (e = e.child; e !== null; ) {
      var a = e, l = t;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ea(4, a, a.return), _a(
            a,
            l
          );
          break;
        case 1:
          _t(a, a.return);
          var s = a.stateNode;
          typeof s.componentWillUnmount == "function" && mp(
            a,
            a.return,
            s
          ), _a(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && Dh(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          _t(a, a.return), a.tag !== 5 && a.tag !== 27 || eo(a), _a(
            a,
            l
          );
          break;
        case 6:
          eo(a);
          break;
        case 26:
          _t(a, a.return), s = a.stateNode, a.memoizedState !== null || s === null || He || s.parentNode.removeChild(s), _a(
            a,
            l
          );
          break;
        case 22:
          a.memoizedState === null && _a(
            a,
            l
          );
          break;
        case 30:
          _t(a, a.return), _a(
            a,
            l
          );
          break;
        case 7:
          _t(a, a.return);
        default:
          _a(
            a,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Sn(e, t, a) {
    for (a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child; t !== null; ) {
      var l = t.alternate, s = e, c = t, v = c.flags, A = (a & 1) !== 0;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          Sn(
            s,
            c,
            a
          ), Ji(4, c);
          break;
        case 1:
          if (Sn(
            s,
            c,
            a
          ), l = c, s = l.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (ee) {
              Pe(l, l.return, ee);
            }
          if (l = c, s = l.updateQueue, s !== null) {
            var R = l.stateNode;
            try {
              var X = s.shared.hiddenCallbacks;
              if (X !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < X.length; s++)
                  eg(X[s], R);
            } catch (ee) {
              Pe(l, l.return, ee);
            }
          }
          A && v & 64 && fp(c), Dn(c, c.return);
          break;
        case 27:
          (a & 2) !== 0 && hp(c);
        case 5:
          c.tag !== 5 && c.tag !== 27 || gp(c), Sn(
            s,
            c,
            a
          ), A && l === null && v & 4 && Ec(c), Dn(c, c.return);
          break;
        case 6:
          gp(c);
          break;
        case 26:
          R = c.stateNode, c.memoizedState !== null || R === null || yt || xd(
            co(R.ownerDocument),
            c.type,
            R
          ), Sn(
            s,
            c,
            a
          ), A && l === null && v & 4 && Ec(c), Dn(c, c.return);
          break;
        case 12:
          Sn(
            s,
            c,
            a
          );
          break;
        case 31:
          Sn(
            s,
            c,
            a
          ), A && v & 4 && Mp(s, c);
          break;
        case 13:
          Sn(
            s,
            c,
            a
          ), A && v & 4 && kp(s, c);
          break;
        case 22:
          c.memoizedState === null && Sn(
            s,
            c,
            a
          ), Dn(c, c.return);
          break;
        case 30:
          Sn(
            s,
            c,
            a
          ), Dn(c, c.return);
          break;
        case 7:
          Dn(c, c.return);
        default:
          Sn(
            s,
            c,
            a
          );
      }
      t = t.sibling;
    }
  }
  function $c(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Bi(a));
  }
  function Lc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Bi(e));
  }
  function pn(e, t, a, l) {
    var s = (a & 335544064) === a;
    if (t.subtreeFlags & (s ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Rp(
          e,
          t,
          a,
          l
        ), t = t.sibling;
    else s && Sp(t);
  }
  function Rp(e, t, a, l) {
    var s = (a & 335544064) === a;
    s && t.alternate === null && t.return !== null && t.return.alternate !== null && Ir(t);
    var c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        pn(
          e,
          t,
          a,
          l
        ), c & 2048 && Ji(9, t);
        break;
      case 1:
        pn(
          e,
          t,
          a,
          l
        );
        break;
      case 3:
        pn(
          e,
          t,
          a,
          l
        ), s && jc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), c & 2048 && (c = null, t.alternate !== null && (c = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== c && (t.refCount++, c != null && Bi(c)));
        break;
      case 12:
        if (c & 2048) {
          pn(
            e,
            t,
            a,
            l
          ), c = t.stateNode;
          try {
            var v = t.memoizedProps, A = v.id, R = v.onPostCommit;
            typeof R == "function" && R(
              A,
              t.alternate === null ? "mount" : "update",
              c.passiveEffectDuration,
              -0
            );
          } catch (X) {
            Pe(t, t.return, X);
          }
        } else
          pn(
            e,
            t,
            a,
            l
          );
        break;
      case 31:
        pn(
          e,
          t,
          a,
          l
        );
        break;
      case 13:
        pn(
          e,
          t,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        v = t.stateNode, A = t.alternate, t.memoizedState !== null ? (s && A !== null && A.memoizedState === null && Ir(A), v._visibility & 2 ? pn(
          e,
          t,
          a,
          l
        ) : no(
          e,
          t
        )) : (s && A !== null && A.memoizedState !== null && Ir(t), v._visibility & 2 ? pn(
          e,
          t,
          a,
          l
        ) : (v._visibility |= 2, Xl(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), c & 2048 && $c(A, t);
        break;
      case 24:
        pn(
          e,
          t,
          a,
          l
        ), c & 2048 && Lc(t.alternate, t);
        break;
      case 30:
        s && (c = t.alternate, c !== null && (Rn(c.child, !0), Rn(t.child, !0))), pn(
          e,
          t,
          a,
          l
        );
        break;
      default:
        pn(
          e,
          t,
          a,
          l
        );
    }
  }
  function Xl(e, t, a, l, s) {
    for (s = s && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, v = t, A = a, R = l, X = v.flags;
      switch (v.tag) {
        case 0:
        case 11:
        case 15:
          Xl(
            c,
            v,
            A,
            R,
            s
          ), Ji(8, v);
          break;
        case 23:
          break;
        case 22:
          var ee = v.stateNode;
          v.memoizedState !== null ? ee._visibility & 2 ? Xl(
            c,
            v,
            A,
            R,
            s
          ) : no(
            c,
            v
          ) : (ee._visibility |= 2, Xl(
            c,
            v,
            A,
            R,
            s
          )), s && X & 2048 && $c(
            v.alternate,
            v
          );
          break;
        case 24:
          Xl(
            c,
            v,
            A,
            R,
            s
          ), s && X & 2048 && Lc(v.alternate, v);
          break;
        default:
          Xl(
            c,
            v,
            A,
            R,
            s
          );
      }
      t = t.sibling;
    }
  }
  function no(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, s = l.flags;
        switch (l.tag) {
          case 22:
            no(a, l), s & 2048 && $c(
              l.alternate,
              l
            );
            break;
          case 24:
            no(a, l), s & 2048 && Lc(l.alternate, l);
            break;
          default:
            no(a, l);
        }
        t = t.sibling;
      }
  }
  var cl = 8192;
  function dl(e, t, a) {
    if (e.subtreeFlags & cl)
      for (e = e.child; e !== null; )
        jp(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function jp(e, t, a) {
    switch (e.tag) {
      case 26:
        dl(
          e,
          t,
          a
        ), e.flags & cl && (e.memoizedState !== null ? Qx(
          a,
          xn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Ih(a, e)));
        break;
      case 5:
        dl(
          e,
          t,
          a
        ), e.flags & cl && (e = e.stateNode, (t & 335544128) === t && Ih(a, e));
        break;
      case 3:
      case 4:
        var l = xn;
        xn = co(e.stateNode.containerInfo), dl(
          e,
          t,
          a
        ), xn = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = cl, cl = 16777216, dl(
          e,
          t,
          a
        ), cl = l) : dl(
          e,
          t,
          a
        ));
        break;
      case 30:
        if ((e.flags & cl) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var s = e.stateNode;
          s.paired = null, tn === null && (tn = /* @__PURE__ */ new Map()), tn.set(l, s);
        }
        dl(
          e,
          t,
          a
        );
        break;
      default:
        dl(
          e,
          t,
          a
        );
    }
  }
  function Up(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function ao(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          bt = l, $p(
            l,
            e
          );
        }
      Up(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        zp(e), e = e.sibling;
  }
  function zp(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ao(e), e.flags & 2048 && Ea(9, e, e.return);
        break;
      case 3:
        ao(e);
        break;
      case 12:
        ao(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Gr(e)) : ao(e);
        break;
      default:
        ao(e);
    }
  }
  function Gr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          bt = l, $p(
            l,
            e
          );
        }
      Up(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ea(8, t, t.return), Gr(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, Gr(t));
          break;
        default:
          Gr(t);
      }
      e = e.sibling;
    }
  }
  function $p(e, t) {
    for (; bt !== null; ) {
      var a = bt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ea(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Bi(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, bt = l;
      else
        e: for (a = e; bt !== null; ) {
          l = bt;
          var s = l.sibling, c = l.return;
          if (Np(l), l === a) {
            bt = null;
            break e;
          }
          if (s !== null) {
            s.return = c, bt = s;
            break e;
          }
          bt = c;
        }
    }
  }
  var Gb = {
    getCacheForType: function(e) {
      var t = Ct(it), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return Ct(it).controller.signal;
    }
  }, Fb = typeof WeakMap == "function" ? WeakMap : Map, $e = 0, Ye = null, ke = null, De = 0, Ie = 0, nn = null, Na = !1, Kl = !1, Hc = !1, ta = 0, tt = 0, Ta = 0, fl = 0, Fr = 0, an = 0, Ql = 0, lo = null, qt = null, Bc = !1, Yr = 0, Lp = 0, Xr = 1 / 0, Kr = null, Ma = null, Ze = 0, Cn = null, ml = null, $n = 0, Ic = 0, Pc = null, Hp = null, Zl = null, Wl = null, Jl = null, io = 0, Qr = null;
  function ln() {
    return ($e & 2) !== 0 && De !== 0 ? De & -De : re.T !== null ? Wc() : Pf();
  }
  function Bp() {
    if (an === 0)
      if ((De & 536870912) === 0 || _e) {
        var e = Vo;
        Vo <<= 1, (Vo & 3932160) === 0 && (Vo = 262144), an = e;
      } else an = 536870912;
    return e = At.current, e !== null && (e.flags |= 32), an;
  }
  function ei(e, t) {
    if (t != null) {
      var a = e.stateNode, l = a.ref;
      l === null && (l = a.ref = xh(
        Gn(e.memoizedProps, a)
      )), Wl === null && (Wl = []), Wl.push(t.bind(null, l));
    }
  }
  function Vt(e, t, a) {
    (e === Ye && (Ie === 2 || Ie === 9) || e.cancelPendingCommit !== null) && (ti(e, 0), ka(
      e,
      De,
      an,
      !1
    )), Ni(e, a), (($e & 2) === 0 || e !== Ye) && (e === Ye && (($e & 2) === 0 && (fl |= a), tt === 4 && ka(
      e,
      De,
      an,
      !1
    )), Ln(e));
  }
  function Ip(e, t, a) {
    if (($e & 6) !== 0) throw Error(r(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || _i(e, t), s = l ? Kb(e, t) : Vc(e, t, !0), c = l;
    do {
      if (s === 0) {
        Kl && !l && ka(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, c && !Yb(a)) {
          s = Vc(e, t, !1), c = !1;
          continue;
        }
        if (s === 2) {
          if (c = t, e.errorRecoveryDisabledLanes & c)
            var v = 0;
          else
            v = e.pendingLanes & -536870913, v = v !== 0 ? v : v & 536870912 ? 536870912 : 0;
          if (v !== 0) {
            t = v;
            e: {
              var A = e;
              s = lo;
              var R = A.current.memoizedState.isDehydrated;
              if (R && (ti(A, v).flags |= 256), v = Vc(
                A,
                v,
                !1
              ), v !== 2 && v !== 6) {
                if (Hc && !R) {
                  A.errorRecoveryDisabledLanes |= c, fl |= c, s = 4;
                  break e;
                }
                c = qt, qt = s, c !== null && (qt === null ? qt = c : qt.push.apply(
                  qt,
                  c
                ));
              }
              s = v;
            }
            if (c = !1, s !== 2) continue;
          }
        }
        if (s === 1) {
          ti(e, 0), ka(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, c = s, c) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              ka(
                l,
                t,
                an,
                !Na
              );
              break e;
            case 2:
              qt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (s = Yr + 300 - Kt(), 10 < s)) {
            if (ka(
              l,
              t,
              an,
              !Na
            ), Fo(l, 0, !0) !== 0) break e;
            $n = t, l.timeoutHandle = ud(
              Pp.bind(
                null,
                l,
                a,
                qt,
                Kr,
                Bc,
                t,
                an,
                fl,
                Ql,
                Na,
                c,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break e;
          }
          Pp(
            l,
            a,
            qt,
            Kr,
            Bc,
            t,
            an,
            fl,
            Ql,
            Na,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Ln(e);
  }
  function Pp(e, t, a, l, s, c, v, A, R, X, ee, le, G, Z) {
    e.timeoutHandle = -1;
    var ce = t.subtreeFlags, he = (c & 335544064) === c;
    if (le = null, (he || ce & 8192 || (ce & 16785408) === 16785408) && (le = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Mn
    }, tn = null, jp(
      t,
      c,
      le
    ), he && (ce = le, he = e.containerInfo, he = (he.nodeType === 9 ? he : he.ownerDocument).__reactViewTransition, he != null && (ce.count++, ce.waitingForViewTransition = !0, ce = go.bind(ce), he.finished.then(ce, ce))), ce = (c & 62914560) === c ? Yr - Kt() : (c & 4194048) === c ? Lp - Kt() : 0, ce = Zx(
      le,
      ce
    ), ce !== null)) {
      $n = c, e.cancelPendingCommit = ce(
        Qp.bind(
          null,
          e,
          t,
          c,
          a,
          l,
          s,
          v,
          A,
          R,
          X,
          ee,
          le,
          null,
          G,
          Z
        )
      ), ka(e, c, v, !X);
      return;
    }
    Qp(
      e,
      t,
      c,
      a,
      l,
      s,
      v,
      A,
      R,
      X,
      ee,
      le
    );
  }
  function Yb(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var s = a[l], c = s.getSnapshot;
          s = s.value;
          try {
            if (!Jt(c(), s)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function ka(e, t, a, l) {
    t = $f(e, t), t &= ~Fr, t &= ~fl, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var s = t; 0 < s; ) {
      var c = 31 - Zt(s), v = 1 << c;
      l[c] = -1, s &= ~v;
    }
    a !== 0 && Hf(e, a, t);
  }
  function Zr() {
    return ($e & 6) === 0 ? (oo(0), !1) : !0;
  }
  function qc() {
    if (ke !== null) {
      if (Ie === 0)
        var e = ke.return;
      else
        e = ke, Kn = el = null, Zu(e), Il = null, qi = 0, e = ke;
      for (; e !== null; )
        dp(e.alternate, e), e = e.return;
      ke = null;
    }
  }
  function ti(e, t) {
    var a = e.timeoutHandle;
    return a !== -1 && (e.timeoutHandle = -1, vx(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), $n = 0, qc(), Ye = e, ke = a = Yn(e.current, null), De = t, Ie = 0, nn = null, Na = !1, Kl = _i(e, t), Hc = !1, Ql = an = Fr = fl = Ta = tt = 0, qt = lo = null, Bc = !1, ta = $f(e, t), ir(), a;
  }
  function qp(e, t) {
    Ce = null, re.H = wr, t === Bl || t === hr ? (t = Qm(), Ie = 3) : t === Lu ? (t = Qm(), Ie = 4) : Ie = t === fc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, nn = t, ke === null && (tt = 1, Dr(
      e,
      dn(t, e.current)
    ));
  }
  function Vp() {
    var e = At.current;
    return e === null ? !0 : (De & 4194048) === De ? Ot === null : (De & 62914560) === De || (De & 536870912) !== 0 ? e === Ot : !1;
  }
  function Gp() {
    var e = re.H;
    return re.H = wr, e === null ? wr : e;
  }
  function Fp() {
    var e = re.A;
    return re.A = Gb, e;
  }
  function Wr() {
    tt = 4, Na || (De & 4194048) !== De && At.current !== null || (Kl = !0), (Ta & 134217727) === 0 && (fl & 134217727) === 0 || Ye === null || ka(
      Ye,
      De,
      an,
      !1
    );
  }
  function Vc(e, t, a) {
    var l = $e;
    $e |= 2;
    var s = Gp(), c = Fp();
    (Ye !== e || De !== t) && (Kr = null, ti(e, t)), t = !1;
    var v = tt;
    e: do
      try {
        if (Ie !== 0 && ke !== null) {
          var A = ke, R = nn;
          switch (Ie) {
            case 8:
              qc(), v = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              At.current === null && (t = !0);
              var X = Ie;
              if (Ie = 0, nn = null, ni(e, A, R, X), a && Kl) {
                v = 0;
                break e;
              }
              break;
            default:
              X = Ie, Ie = 0, nn = null, ni(e, A, R, X);
          }
        }
        Xb(), v = tt;
        break;
      } catch (ee) {
        qp(e, ee);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Kn = el = null, $e = l, re.H = s, re.A = c, ke === null && (Ye = null, De = 0, ir()), v;
  }
  function Xb() {
    for (; ke !== null; ) Yp(ke);
  }
  function Kb(e, t) {
    var a = $e;
    $e |= 2;
    var l = Gp(), s = Fp();
    Ye !== e || De !== t ? (Kr = null, Xr = Kt() + 500, ti(e, t)) : Kl = _i(
      e,
      t
    );
    e: do
      try {
        if (Ie !== 0 && ke !== null) {
          t = ke;
          var c = nn;
          t: switch (Ie) {
            case 1:
              Ie = 0, nn = null, ni(e, t, c, 1);
              break;
            case 2:
            case 9:
              if (Xm(c)) {
                Ie = 0, nn = null, Xp(t);
                break;
              }
              t = function() {
                Ie !== 2 && Ie !== 9 || Ye !== e || (Ie = 7), Ln(e);
              }, c.then(t, t);
              break e;
            case 3:
              Ie = 7;
              break e;
            case 4:
              Ie = 5;
              break e;
            case 7:
              Xm(c) ? (Ie = 0, nn = null, Xp(t)) : (Ie = 0, nn = null, ni(e, t, c, 7));
              break;
            case 5:
              var v = null;
              switch (ke.tag) {
                case 26:
                  v = ke.memoizedState;
                case 5:
                case 27:
                  var A = ke;
                  if (v ? Hh(v) : A.stateNode.complete) {
                    Ie = 0, nn = null;
                    var R = A.sibling;
                    if (R !== null) ke = R;
                    else {
                      var X = A.return;
                      X !== null ? (ke = X, Jr(X)) : ke = null;
                    }
                    break t;
                  }
              }
              Ie = 0, nn = null, ni(e, t, c, 5);
              break;
            case 6:
              Ie = 0, nn = null, ni(e, t, c, 6);
              break;
            case 8:
              qc(), tt = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        Qb();
        break;
      } catch (ee) {
        qp(e, ee);
      }
    while (!0);
    return Kn = el = null, re.H = l, re.A = s, $e = a, ke !== null ? 0 : (Ye = null, De = 0, ir(), tt);
  }
  function Qb() {
    for (; ke !== null && !my(); )
      Yp(ke);
  }
  function Yp(e) {
    var t = up(e.alternate, e, ta);
    e.memoizedProps = e.pendingProps, t === null ? Jr(e) : ke = t;
  }
  function Xp(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = np(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          De
        );
        break;
      case 11:
        t = np(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          De
        );
        break;
      case 5:
        Zu(t);
        var l = t;
        l === vt && (_e ? (dr(l), l.tag === 5 && l.stateNode != null && (Xe = l.stateNode)) : (dr(l), _e = !0));
      default:
        dp(a, t), t = ke = $m(t, ta), t = up(a, t, ta);
    }
    e.memoizedProps = e.pendingProps, t === null ? Jr(e) : ke = t;
  }
  function ni(e, t, a, l) {
    Kn = el = null, Zu(t), Il = null, qi = 0;
    var s = t.return;
    try {
      if ($b(
        e,
        s,
        t,
        a,
        De
      )) {
        tt = 1, Dr(
          e,
          dn(a, e.current)
        ), ke = null;
        return;
      }
    } catch (c) {
      if (s !== null) throw ke = s, c;
      tt = 1, Dr(
        e,
        dn(a, e.current)
      ), ke = null;
      return;
    }
    t.flags & 32768 ? (_e || l === 1 ? e = !0 : Kl || (De & 536870912) !== 0 ? e = !1 : (Na = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = At.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Kp(t, e)) : Jr(t);
  }
  function Jr(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Kp(
          t,
          Na
        );
        return;
      }
      e = t.return;
      var a = Ib(
        t.alternate,
        t,
        ta
      );
      if (a !== null) {
        ke = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        ke = t;
        return;
      }
      ke = t = e;
    } while (t !== null);
    tt === 0 && (tt = 5);
  }
  function Kp(e, t) {
    do {
      var a = Pb(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, ke = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        ke = e;
        return;
      }
      ke = e = a;
    } while (e !== null);
    tt = 6, ke = null;
  }
  function Qp(e, t, a, l, s, c, v, A, R, X, ee, le) {
    e.cancelPendingCommit = null;
    do
      es();
    while (Ze !== 0);
    if (($e & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Ye && (ke = Ye = null, De = 0), ml = t, Cn = e, $n = a, Pc = s, Hp = l, Zb(
        e,
        t,
        a,
        v,
        A,
        R,
        le
      );
    }
  }
  function Zb(e, t, a, l, s, c, v) {
    var A = t.lanes | t.childLanes;
    if (Ic = A, A |= _u, Ay(
      e,
      a,
      A,
      l,
      s,
      c
    ), Wl = null, (a & 335544064) === a ? (Jl = _b(e), l = 10262) : (Jl = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, ax(Po, function() {
      return Xc(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Hr = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = re.T, re.T = null, s = ge.p, ge.p = 2, c = $e, $e |= 4;
      try {
        qb(e, t, a);
      } finally {
        $e = c, ge.p = s, re.T = l;
      }
    }
    Ze = 1, Hr ? Zl = Ax(
      v,
      e.containerInfo,
      Jl,
      Gc,
      Fc,
      Jb,
      Yc,
      Xc,
      Wb
    ) : (Gc(), Fc(), Yc());
  }
  function Wb(e) {
    if (Ze !== 0) {
      var t = Cn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Jb() {
    Ze === 3 && (Ze = 0, Op(ml, Cn), Ze = 4);
  }
  function Gc() {
    if (Ze === 1) {
      Ze = 0;
      var e = Cn, t = ml, a = $n, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = re.T, re.T = null;
        var s = ge.p;
        ge.p = 2;
        var c = $e;
        $e |= 4;
        try {
          to = Pr = !1, wp(t, e, a), a = od;
          var v = Tm(e.containerInfo), A = a.focusedElem, R = a.selectionRange;
          if (v !== A && A && A.ownerDocument && Nm(
            A.ownerDocument.documentElement,
            A
          )) {
            if (R !== null && xu(A)) {
              var X = R.start, ee = R.end;
              if (ee === void 0 && (ee = X), "selectionStart" in A)
                A.selectionStart = X, A.selectionEnd = Math.min(
                  ee,
                  A.value.length
                );
              else {
                var le = A.ownerDocument || document, G = le && le.defaultView || window;
                if (G.getSelection) {
                  var Z = G.getSelection(), ce = A.textContent.length, he = Math.min(R.start, ce), Ae = R.end === void 0 ? he : Math.min(R.end, ce);
                  !Z.extend && he > Ae && (v = Ae, Ae = he, he = v);
                  var Y = _m(
                    A,
                    he
                  ), B = _m(
                    A,
                    Ae
                  );
                  if (Y && B && (Z.rangeCount !== 1 || Z.anchorNode !== Y.node || Z.anchorOffset !== Y.offset || Z.focusNode !== B.node || Z.focusOffset !== B.offset)) {
                    var Q = le.createRange();
                    Q.setStart(Y.node, Y.offset), Z.removeAllRanges(), he > Ae ? (Z.addRange(Q), Z.extend(B.node, B.offset)) : (Q.setEnd(B.node, B.offset), Z.addRange(Q));
                  }
                }
              }
            }
            for (le = [], Z = A; Z = Z.parentNode; )
              Z.nodeType === 1 && le.push({
                element: Z,
                left: Z.scrollLeft,
                top: Z.scrollTop
              });
            for (typeof A.focus == "function" && A.focus(), A = 0; A < le.length; A++) {
              var ae = le[A];
              ae.element.scrollLeft = ae.left, ae.element.scrollTop = ae.top;
            }
          }
          ci = !!id, od = id = null;
        } finally {
          $e = c, ge.p = s, re.T = l;
        }
      }
      e.current = t, Ze = 2;
    }
  }
  function Fc() {
    if (Ze === 2) {
      Ze = 0;
      var e = Cn, t = ml, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = re.T, re.T = null;
        var l = ge.p;
        ge.p = 2;
        var s = $e;
        $e |= 4;
        try {
          Ep(e, t.alternate, t);
        } finally {
          $e = s, ge.p = l, re.T = a;
        }
      }
      Ze = 3;
    }
  }
  function Yc() {
    if (Ze === 4 || Ze === 3) {
      Ze = 0;
      var e = Zl;
      Zl = null, gy();
      var t = Cn, a = ml, l = $n, s = Hp, c = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & c) !== 0 || (a.flags & c) !== 0 ? Ze = 5 : (Ze = 0, ml = Cn = null, Zp(t, t.pendingLanes)), c = t.pendingLanes, c === 0 && (Ma = null), nu(l), a = a.stateNode, Qt && typeof Qt.onCommitFiberRoot == "function")
        try {
          Qt.onCommitFiberRoot(
            Ei,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (s !== null) {
        a = re.T, c = ge.p, ge.p = 2, re.T = null;
        try {
          for (var v = t.onRecoverableError, A = 0; A < s.length; A++) {
            var R = s[A];
            v(R.value, {
              componentStack: R.stack
            });
          }
        } finally {
          re.T = a, ge.p = c;
        }
      }
      if (s = Wl, v = Jl, Jl = null, s !== null && (Wl = null, v === null && (v = []), e !== null))
        for (R = 0; R < s.length; R++)
          a = (0, s[R])(
            v
          ), a !== void 0 && e.finished.finally(a);
      ($n & 3) !== 0 && es(), Ln(t), c = t.pendingLanes, (l & 261930) !== 0 && (c & 42) !== 0 ? t === Qr ? io++ : (io = 0, Qr = t) : (io = 0, Qr = null), oo(0);
    }
  }
  function Zp(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Bi(t)));
  }
  function es() {
    return Zl !== null && (Zl.skipTransition(), Zl = null), Gc(), Fc(), Yc(), Xc();
  }
  function Xc() {
    if (Ze !== 5) return !1;
    var e = Cn, t = Ic;
    Ic = 0;
    var a = nu($n), l = re.T, s = ge.p;
    try {
      ge.p = 32 > a ? 32 : a, re.T = null, a = Pc, Pc = null;
      var c = Cn, v = $n;
      if (Ze = 0, ml = Cn = null, $n = 0, ($e & 6) !== 0) throw Error(r(331));
      var A = $e;
      if ($e |= 4, zp(c.current), Rp(
        c,
        c.current,
        v,
        a
      ), $e = A, oo(0, !1), Qt && typeof Qt.onPostCommitFiberRoot == "function")
        try {
          Qt.onPostCommitFiberRoot(Ei, c);
        } catch {
        }
      return !0;
    } finally {
      ge.p = s, re.T = l, Zp(e, t);
    }
  }
  function Wp(e, t, a) {
    t = dn(a, t), t = dc(e.stateNode, t, 2), e = xa(e, t, 2), e !== null && (Ni(e, 2), Ln(e));
  }
  function Pe(e, t, a) {
    if (e.tag === 3)
      Wp(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Wp(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ma === null || !Ma.has(l))) {
            e = dn(a, e), a = Xg(2), l = xa(t, a, 2), l !== null && (Kg(
              a,
              l,
              t,
              e
            ), Ni(l, 2), Ln(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function Kc(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new Fb();
      var s = /* @__PURE__ */ new Set();
      l.set(t, s);
    } else
      s = l.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), l.set(t, s));
    s.has(a) || (Hc = !0, s.add(a), e = ex.bind(null, e, t, a), t.then(e, e));
  }
  function ex(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Ye === e && (De & a) === a && ((tt === 4 || tt === 3 && (De & 62914560) === De && 300 > Kt() - Yr) && ($e & 2) === 0 ? ti(e, 0) : Fr |= a, Ql === De && (Ql = 0)), Ln(e);
  }
  function Jp(e, t) {
    t === 0 && (t = Lf()), e = Za(e, t), e !== null && (Ni(e, t), Ln(e));
  }
  function tx(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Jp(e, a);
  }
  function nx(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var l = e.stateNode, s = e.memoizedState;
        s !== null && (a = s.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    l !== null && l.delete(t), Jp(e, a);
  }
  function ax(e, t) {
    return Ws(e, t);
  }
  var ai = null, li = null, Qc = !1, ts = !1, Zc = !1, wa = 0;
  function Ln(e) {
    e !== li && e.next === null && (li === null ? ai = li = e : li = li.next = e), ts = !0, Qc || (Qc = !0, ix());
  }
  function oo(e, t) {
    if (!Zc && ts) {
      Zc = !0;
      do
        for (var a = !1, l = ai; l !== null; ) {
          if (e !== 0) {
            var s = l.pendingLanes;
            if (s === 0) var c = 0;
            else {
              var v = l.suspendedLanes, A = l.pingedLanes;
              c = (1 << 31 - Zt(42 | e) + 1) - 1, c &= s & ~(v & ~A), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (a = !0, ah(l, c));
          } else
            c = De, c = Fo(
              l,
              l === Ye ? c : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (c & 3) === 0 || _i(l, c) || (a = !0, ah(l, c));
          l = l.next;
        }
      while (a);
      Zc = !1;
    }
  }
  function lx() {
    eh();
  }
  function eh() {
    ts = Qc = !1;
    var e = 0;
    wa !== 0 && hx() && (e = wa);
    for (var t = Kt(), a = null, l = ai; l !== null; ) {
      var s = l.next, c = th(l, t);
      c === 0 ? (l.next = null, a === null ? ai = s : a.next = s, s === null && (li = a)) : (a = l, (e !== 0 || (c & 3) !== 0) && (ts = !0)), l = s;
    }
    Ze !== 0 && Ze !== 5 || oo(e), wa !== 0 && (wa = 0);
  }
  function th(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, s = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var v = 31 - Zt(c), A = 1 << v, R = s[v];
      R === -1 ? ((A & a) === 0 || (A & l) !== 0) && (s[v] = Cy(A, t)) : R <= t && (e.expiredLanes |= A), c &= ~A;
    }
    if (t = Ye, a = De, a = Fo(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (Ie === 2 || Ie === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && Js(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || _i(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && Js(l), nu(a)) {
        case 2:
        case 8:
          a = Uf;
          break;
        case 32:
          a = Po;
          break;
        case 268435456:
          a = zf;
          break;
        default:
          a = Po;
      }
      return l = nh.bind(null, e), a = Ws(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && Js(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function nh(e, t) {
    if (Ze !== 0 && Ze !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (es() && e.callbackNode !== a)
      return null;
    var l = De;
    return l = Fo(
      e,
      e === Ye ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Ip(e, l, t), th(e, Kt()), e.callbackNode != null && e.callbackNode === a ? nh.bind(null, e) : null);
  }
  function ah(e, t) {
    if (es()) return null;
    Ip(e, t, !0);
  }
  function ix() {
    yx(function() {
      ($e & 6) !== 0 ? Ws(
        jf,
        lx
      ) : eh();
    });
  }
  function Wc() {
    if (wa === 0) {
      var e = al;
      e === 0 && (e = qo, qo <<= 1, (qo & 261888) === 0 && (qo = 256)), wa = e;
    }
    return wa;
  }
  function lh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Zo(e);
  }
  function ox(e, t, a, l, s) {
    if (t === "submit" && a && a.stateNode === s) {
      var c = lh(
        (s[Ht] || null).action
      ), v = l.submitter;
      v && (t = (t = v[Ht] || null) ? lh(t.formAction) : v.getAttribute("formAction"), t !== null && (c = t, v = null));
      var A = new tr(
        "action",
        "action",
        null,
        l,
        s
      );
      e.push({
        event: A,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (wa !== 0) {
                  var R = new FormData(s, v);
                  oc(
                    a,
                    {
                      pending: !0,
                      data: R,
                      method: s.method,
                      action: c
                    },
                    null,
                    R
                  );
                }
              } else
                typeof c == "function" && (A.preventDefault(), R = new FormData(s, v), oc(
                  a,
                  {
                    pending: !0,
                    data: R,
                    method: s.method,
                    action: c
                  },
                  c,
                  R
                ));
            },
            currentTarget: s
          }
        ]
      });
    }
  }
  for (var Jc = 0; Jc < Eu.length; Jc++) {
    var ed = Eu[Jc], rx = ed.toLowerCase(), sx = ed[0].toUpperCase() + ed.slice(1);
    yn(
      rx,
      "on" + sx
    );
  }
  yn(wm, "onAnimationEnd"), yn(Dm, "onAnimationIteration"), yn(Om, "onAnimationStart"), yn("dblclick", "onDoubleClick"), yn("focusin", "onFocus"), yn("focusout", "onBlur"), yn(vb, "onTransitionRun"), yn(yb, "onTransitionStart"), yn(bb, "onTransitionCancel"), yn(Rm, "onTransitionEnd"), Nl("onMouseEnter", ["mouseout", "mouseover"]), Nl("onMouseLeave", ["mouseout", "mouseover"]), Nl("onPointerEnter", ["pointerout", "pointerover"]), Nl("onPointerLeave", ["pointerout", "pointerover"]), Xa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Xa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Xa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Xa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Xa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Xa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ro = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), ux = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ro)
  );
  function ih(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], s = l.event;
      l = l.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var v = l.length - 1; 0 <= v; v--) {
            var A = l[v], R = A.instance, X = A.currentTarget;
            if (A = A.listener, R !== c && s.isPropagationStopped())
              break e;
            c = A, s.currentTarget = X;
            try {
              c(s);
            } catch (ee) {
              lr(ee);
            }
            s.currentTarget = null, c = R;
          }
        else
          for (v = 0; v < l.length; v++) {
            if (A = l[v], R = A.instance, X = A.currentTarget, A = A.listener, R !== c && s.isPropagationStopped())
              break e;
            c = A, s.currentTarget = X;
            try {
              c(s);
            } catch (ee) {
              lr(ee);
            }
            s.currentTarget = null, c = R;
          }
      }
    }
  }
  function we(e, t) {
    var a = t[Vf];
    a === void 0 && (a = t[Vf] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (oh(t, e, 2, !1), a.add(l));
  }
  function td(e, t, a) {
    var l = 0;
    t && (l |= 4), oh(
      a,
      e,
      l,
      t
    );
  }
  var ns = "_reactListening" + Math.random().toString(36).slice(2);
  function nd(e) {
    if (!e[ns]) {
      e[ns] = !0, Yf.forEach(function(a) {
        a !== "selectionchange" && (ux.has(a) || td(a, !1, e), td(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ns] || (t[ns] = !0, td("selectionchange", !1, t));
    }
  }
  function oh(e, t, a, l) {
    switch (Kh(t)) {
      case 2:
        var s = t1;
        break;
      case 8:
        s = n1;
        break;
      default:
        s = Cd;
    }
    a = s.bind(
      null,
      t,
      a,
      e
    ), s = void 0, !cu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), l ? s !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: s
    }) : e.addEventListener(t, a, !0) : s !== void 0 ? e.addEventListener(t, a, {
      passive: s
    }) : e.addEventListener(t, a, !1);
  }
  function ad(e, t, a, l, s) {
    var c = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var v = l.tag;
        if (v === 3 || v === 4) {
          var A = l.stateNode.containerInfo;
          if (A === s) break;
          if (v === 4)
            for (v = l.return; v !== null; ) {
              var R = v.tag;
              if ((R === 3 || R === 4) && v.stateNode.containerInfo === s)
                return;
              v = v.return;
            }
          for (; A !== null; ) {
            if (v = Ya(A), v === null) return;
            if (R = v.tag, R === 5 || R === 6 || R === 26 || R === 27) {
              l = c = v;
              continue e;
            }
            A = A.parentNode;
          }
        }
        l = l.return;
      }
    om(function() {
      var X = c, ee = su(a), le = [];
      e: {
        var G = jm.get(e);
        if (G !== void 0) {
          var Z = tr, ce = e;
          switch (e) {
            case "keypress":
              if (Jo(a) === 0) break e;
            case "keydown":
            case "keyup":
              Z = Yy;
              break;
            case "focusin":
              ce = "focus", Z = gu;
              break;
            case "focusout":
              ce = "blur", Z = gu;
              break;
            case "beforeblur":
            case "afterblur":
              Z = gu;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Z = um;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Z = Uy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Z = Wy;
              break;
            case wm:
            case Dm:
            case Om:
              Z = Ly;
              break;
            case Rm:
              Z = eb;
              break;
            case "scroll":
            case "scrollend":
              Z = Ry;
              break;
            case "wheel":
              Z = nb;
              break;
            case "copy":
            case "cut":
            case "paste":
              Z = By;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Z = dm;
              break;
            case "submit":
              Z = Qy;
              break;
            case "toggle":
            case "beforetoggle":
              Z = lb;
          }
          var he = (t & 4) !== 0, Ae = !he && (e === "scroll" || e === "scrollend"), Y = he ? G !== null ? G + "Capture" : null : G;
          he = [];
          for (var B = X, Q; B !== null; ) {
            var ae = B;
            if (Q = ae.stateNode, ae = ae.tag, ae !== 5 && ae !== 26 && ae !== 27 || Q === null || Y === null || (ae = ki(B, Y), ae != null && he.push(
              so(B, ae, Q)
            )), Ae) break;
            B = B.return;
          }
          0 < he.length && (G = new Z(
            G,
            ce,
            null,
            a,
            ee
          ), le.push({ event: G, listeners: he }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (Z = e === "mouseover" || e === "pointerover", G = e === "mouseout" || e === "pointerout", Z && a !== ru && (ce = a.relatedTarget || a.fromElement) && (Ya(ce) || ce[Al]))
            break e;
          (G || Z) && (ce = ee.window === ee ? ee : (Z = ee.ownerDocument) ? Z.defaultView || Z.parentWindow : window, G ? (Z = a.relatedTarget || a.toElement, G = X, Z = Z ? Ya(Z) : null, Z !== null && (Ae = d(Z), he = Z.tag, Z !== Ae || he !== 5 && he !== 27 && he !== 6) && (Z = null)) : (G = null, Z = X), G !== Z && (he = um, ae = "onMouseLeave", Y = "onMouseEnter", B = "mouse", (e === "pointerout" || e === "pointerover") && (he = dm, ae = "onPointerLeave", Y = "onPointerEnter", B = "pointer"), Ae = G == null ? ce : Mi(G), Q = Z == null ? ce : Mi(Z), ce = new he(
            ae,
            B + "leave",
            G,
            a,
            ee
          ), ce.target = Ae, ce.relatedTarget = Q, ae = null, Ya(ee) === X && (he = new he(
            Y,
            B + "enter",
            Z,
            a,
            ee
          ), he.target = Q, he.relatedTarget = Ae, ae = he), Ae = ae, he = G && Z ? $(
            G,
            Z,
            cx
          ) : null, G !== null && rh(
            le,
            ce,
            G,
            he,
            !1
          ), Z !== null && Ae !== null && rh(
            le,
            Ae,
            Z,
            he,
            !0
          )));
        }
        e: {
          if (G = X ? Mi(X) : window, Z = G.nodeName && G.nodeName.toLowerCase(), Z === "select" || Z === "input" && G.type === "file")
            var fe = bm;
          else if (vm(G))
            if (xm)
              fe = gb;
            else {
              fe = fb;
              var Oe = db;
            }
          else
            Z = G.nodeName, !Z || Z.toLowerCase() !== "input" || G.type !== "checkbox" && G.type !== "radio" ? X && ou(X.elementType) && (fe = bm) : fe = mb;
          if (fe && (fe = fe(e, X))) {
            ym(
              le,
              fe,
              a,
              ee
            );
            break e;
          }
          Oe && Oe(e, G, X);
        }
        switch (Oe = X ? Mi(X) : window, e) {
          case "focusin":
            (vm(Oe) || Oe.contentEditable === "true") && (Ol = Oe, Su = X, $i = null);
            break;
          case "focusout":
            $i = Su = Ol = null;
            break;
          case "mousedown":
            Cu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Cu = !1, Mm(le, a, ee);
            break;
          case "selectionchange":
            if (hb) break;
          case "keydown":
          case "keyup":
            Mm(le, a, ee);
        }
        var ve;
        if (hu)
          e: {
            switch (e) {
              case "compositionstart":
                var ye = "onCompositionStart";
                break e;
              case "compositionend":
                ye = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ye = "onCompositionUpdate";
                break e;
            }
            ye = void 0;
          }
        else
          Dl ? pm(e, a) && (ye = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (ye = "onCompositionStart");
        ye && (fm && a.locale !== "ko" && (Dl || ye !== "onCompositionStart" ? ye === "onCompositionEnd" && Dl && (ve = rm()) : (da = ee, du = "value" in da ? da.value : da.textContent, Dl = !0)), Oe = as(X, ye), 0 < Oe.length && (ye = new cm(
          ye,
          e,
          null,
          a,
          ee
        ), le.push({ event: ye, listeners: Oe }), ve ? ye.data = ve : (ve = hm(a), ve !== null && (ye.data = ve)))), (ve = ob ? rb(e, a) : sb(e, a)) && (ye = as(X, "onBeforeInput"), 0 < ye.length && (Oe = new cm(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          ee
        ), le.push({
          event: Oe,
          listeners: ye
        }), Oe.data = ve)), ox(
          le,
          e,
          X,
          a,
          ee
        );
      }
      ih(le, t);
    });
  }
  function so(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function as(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var s = e, c = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || c === null || (s = ki(e, a), s != null && l.unshift(
        so(e, s, c)
      ), s = ki(e, t), s != null && l.push(
        so(e, s, c)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function cx(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function rh(e, t, a, l, s) {
    for (var c = t._reactName, v = []; a !== null && a !== l; ) {
      var A = a, R = A.alternate, X = A.stateNode;
      if (A = A.tag, R !== null && R === l) break;
      A !== 5 && A !== 26 && A !== 27 || X === null || (R = X, s ? (X = ki(a, c), X != null && v.unshift(
        so(a, X, R)
      )) : s || (X = ki(a, c), X != null && v.push(
        so(a, X, R)
      ))), a = a.return;
    }
    v.length !== 0 && e.push({ event: t, listeners: v });
  }
  var dx = /\r\n?/g, fx = /\u0000|\uFFFD/g;
  function sh(e) {
    return (typeof e == "string" ? e : "" + e).replace(dx, `
`).replace(fx, "");
  }
  function uh(e, t) {
    return t = sh(t), sh(e) === t;
  }
  function qe(e, t, a, l, s, c) {
    switch (a) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || Ml(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && Ml(e, "" + l);
        else return;
        break;
      case "className":
        Qo(e, "class", l);
        break;
      case "tabIndex":
        Qo(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Qo(e, a, l);
        break;
      case "style":
        lm(e, l, c);
        return;
      case "data":
        if (t !== "object") {
          Qo(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = Zo(l), e.setAttribute(a, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" && (a === "formAction" ? (t !== "input" && qe(e, t, "name", s.name, s, null), qe(
            e,
            t,
            "formEncType",
            s.formEncType,
            s,
            null
          ), qe(
            e,
            t,
            "formMethod",
            s.formMethod,
            s,
            null
          ), qe(
            e,
            t,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (qe(e, t, "encType", s.encType, s, null), qe(e, t, "method", s.method, s, null), qe(e, t, "target", s.target, s, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = Zo(l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = Mn);
        return;
      case "onScroll":
        l != null && we("scroll", e);
        return;
      case "onScrollEnd":
        l != null && we("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(r(61));
          if (a = l.__html, a != null) {
            if (s.children != null) throw Error(r(60));
            (c != null ? c.__html : void 0) !== a && (e.innerHTML = a);
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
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
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        a = Zo(l), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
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
        l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, l) : e.removeAttribute(a);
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
        l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0 ? e.setAttribute(a, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(a, l) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(a) : e.setAttribute(a, l);
        break;
      case "popover":
        we("beforetoggle", e), we("toggle", e), Ko(e, "popover", l);
        break;
      case "xlinkActuate":
        qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        qn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        qn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        qn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        qn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Ko(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = Dy.get(a) || a, Ko(e, a, l);
        else return;
    }
    je = !0;
  }
  function ld(e, t, a, l, s, c) {
    switch (a) {
      case "style":
        lm(e, l, c);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(r(61));
          if (a = l.__html, a != null) {
            if (s.children != null) throw Error(r(60));
            (c != null ? c.__html : void 0) !== a && (e.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof l == "string") Ml(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Ml(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && we("scroll", e);
        return;
      case "onScrollEnd":
        l != null && we("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = Mn);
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
        if (!Xf.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (s = a.endsWith("Capture"), c = a.slice(2, s ? a.length - 7 : void 0), t = e[Ht] || null, t = t != null ? t[a] : null, typeof t == "function" && e.removeEventListener(c, t, s), typeof l == "function")) {
              typeof t != "function" && t !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(c, l, s);
              break e;
            }
            je = !0, a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : Ko(e, a, l);
          }
        return;
    }
    je = !0;
  }
  function Nt(e, t, a) {
    switch (t) {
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
        we("error", e), we("load", e);
        var l = !1, s = !1, c;
        for (c in a)
          if (a.hasOwnProperty(c)) {
            var v = a[c];
            if (v != null)
              switch (c) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  s = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  qe(e, t, c, v, a, null);
              }
          }
        s && qe(e, t, "srcSet", a.srcSet, a, null), l && qe(e, t, "src", a.src, a, null);
        return;
      case "input":
        we("invalid", e);
        var A = c = v = s = null, R = null, X = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var ee = a[l];
            if (ee != null)
              switch (l) {
                case "name":
                  s = ee;
                  break;
                case "type":
                  v = ee;
                  break;
                case "checked":
                  R = ee;
                  break;
                case "defaultChecked":
                  X = ee;
                  break;
                case "value":
                  c = ee;
                  break;
                case "defaultValue":
                  A = ee;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (ee != null)
                    throw Error(r(137, t));
                  break;
                default:
                  qe(e, t, l, ee, a, null);
              }
          }
        em(
          e,
          c,
          A,
          R,
          X,
          v,
          s,
          !1
        );
        return;
      case "select":
        we("invalid", e), l = v = c = null;
        for (s in a)
          if (a.hasOwnProperty(s) && (A = a[s], A != null))
            switch (s) {
              case "value":
                c = A;
                break;
              case "defaultValue":
                v = A;
                break;
              case "multiple":
                l = A;
              default:
                qe(e, t, s, A, a, null);
            }
        t = c, a = v, e.multiple = !!l, t != null ? Tl(e, !!l, t, !1) : a != null && Tl(e, !!l, a, !0);
        return;
      case "textarea":
        we("invalid", e), c = s = l = null;
        for (v in a)
          if (a.hasOwnProperty(v) && (A = a[v], A != null))
            switch (v) {
              case "value":
                l = A;
                break;
              case "defaultValue":
                s = A;
                break;
              case "children":
                c = A;
                break;
              case "dangerouslySetInnerHTML":
                if (A != null) throw Error(r(91));
                break;
              default:
                qe(e, t, v, A, a, null);
            }
        nm(e, l, s, c);
        return;
      case "option":
        for (R in a)
          if (a.hasOwnProperty(R) && (l = a[R], l != null))
            switch (R) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                qe(e, t, R, l, a, null);
            }
        return;
      case "dialog":
        we("beforetoggle", e), we("toggle", e), we("cancel", e), we("close", e);
        break;
      case "iframe":
      case "object":
        we("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ro.length; l++)
          we(ro[l], e);
        break;
      case "image":
        we("error", e), we("load", e);
        break;
      case "details":
        we("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        we("error", e), we("load", e);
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
        for (X in a)
          if (a.hasOwnProperty(X) && (l = a[X], l != null))
            switch (X) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                qe(e, t, X, l, a, null);
            }
        return;
      default:
        if (ou(t)) {
          for (ee in a)
            a.hasOwnProperty(ee) && (l = a[ee], l !== void 0 && ld(
              e,
              t,
              ee,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (A in a)
      a.hasOwnProperty(A) && (l = a[A], l != null && qe(e, t, A, l, a, null));
  }
  var mx = {};
  function gx(e, t, a, l) {
    switch (t) {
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
        var s = null, c = null, v = null, A = null, R = null, X = null, ee = null;
        for (Z in a) {
          var le = a[Z];
          if (a.hasOwnProperty(Z) && le != null)
            switch (Z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                R = le;
              default:
                l.hasOwnProperty(Z) || qe(e, t, Z, null, l, le);
            }
        }
        for (var G in l) {
          var Z = l[G];
          if (le = a[G], l.hasOwnProperty(G) && (Z != null || le != null))
            switch (G) {
              case "type":
                Z !== le && (je = !0), c = Z;
                break;
              case "name":
                Z !== le && (je = !0), s = Z;
                break;
              case "checked":
                Z !== le && (je = !0), X = Z;
                break;
              case "defaultChecked":
                Z !== le && (je = !0), ee = Z;
                break;
              case "value":
                Z !== le && (je = !0), v = Z;
                break;
              case "defaultValue":
                Z !== le && (je = !0), A = Z;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (Z != null)
                  throw Error(r(137, t));
                break;
              default:
                Z !== le && qe(
                  e,
                  t,
                  G,
                  Z,
                  l,
                  le
                );
            }
        }
        lu(
          e,
          v,
          A,
          R,
          X,
          ee,
          c,
          s
        );
        return;
      case "select":
        Z = v = A = G = null;
        for (c in a)
          if (R = a[c], a.hasOwnProperty(c) && R != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                Z = R;
              default:
                l.hasOwnProperty(c) || qe(
                  e,
                  t,
                  c,
                  null,
                  l,
                  R
                );
            }
        for (s in l)
          if (c = l[s], R = a[s], l.hasOwnProperty(s) && (c != null || R != null))
            switch (s) {
              case "value":
                c !== R && (je = !0), G = c;
                break;
              case "defaultValue":
                c !== R && (je = !0), A = c;
                break;
              case "multiple":
                c !== R && (je = !0), v = c;
              default:
                c !== R && qe(
                  e,
                  t,
                  s,
                  c,
                  l,
                  R
                );
            }
        t = A, a = v, l = Z, G != null ? Tl(e, !!a, G, !1) : !!l != !!a && (t != null ? Tl(e, !!a, t, !0) : Tl(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        Z = G = null;
        for (A in a)
          if (s = a[A], a.hasOwnProperty(A) && s != null && !l.hasOwnProperty(A))
            switch (A) {
              case "value":
                break;
              case "children":
                break;
              default:
                qe(e, t, A, null, l, s);
            }
        for (v in l)
          if (s = l[v], c = a[v], l.hasOwnProperty(v) && (s != null || c != null))
            switch (v) {
              case "value":
                s !== c && (je = !0), G = s;
                break;
              case "defaultValue":
                s !== c && (je = !0), Z = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(r(91));
                break;
              default:
                s !== c && qe(e, t, v, s, l, c);
            }
        tm(e, G, Z);
        return;
      case "option":
        for (var ce in a)
          if (G = a[ce], a.hasOwnProperty(ce) && G != null && !l.hasOwnProperty(ce))
            switch (ce) {
              case "selected":
                e.selected = !1;
                break;
              default:
                qe(
                  e,
                  t,
                  ce,
                  null,
                  l,
                  G
                );
            }
        for (R in l)
          if (G = l[R], Z = a[R], l.hasOwnProperty(R) && G !== Z && (G != null || Z != null))
            switch (R) {
              case "selected":
                G !== Z && (je = !0), e.selected = G && typeof G != "function" && typeof G != "symbol";
                break;
              default:
                qe(
                  e,
                  t,
                  R,
                  G,
                  l,
                  Z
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
        for (var he in a)
          G = a[he], a.hasOwnProperty(he) && G != null && !l.hasOwnProperty(he) && qe(e, t, he, null, l, G);
        for (X in l)
          if (G = l[X], Z = a[X], l.hasOwnProperty(X) && G !== Z && (G != null || Z != null))
            switch (X) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (G != null)
                  throw Error(r(137, t));
                break;
              default:
                qe(
                  e,
                  t,
                  X,
                  G,
                  l,
                  Z
                );
            }
        return;
      default:
        if (ou(t)) {
          for (var Ae in a)
            G = a[Ae], a.hasOwnProperty(Ae) && G !== void 0 && !l.hasOwnProperty(Ae) && ld(
              e,
              t,
              Ae,
              void 0,
              l,
              G
            );
          for (ee in l)
            G = l[ee], Z = a[ee], !l.hasOwnProperty(ee) || G === Z || G === void 0 && Z === void 0 || ld(
              e,
              t,
              ee,
              G,
              l,
              Z
            );
          return;
        }
    }
    for (var Y in a)
      G = a[Y], a.hasOwnProperty(Y) && G != null && !l.hasOwnProperty(Y) && qe(e, t, Y, null, l, G);
    for (le in l)
      G = l[le], Z = a[le], !l.hasOwnProperty(le) || G === Z || G == null && Z == null || qe(e, t, le, G, l, Z);
  }
  function ch(e) {
    switch (e) {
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
  function px() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var s = a[l], c = s.transferSize, v = s.initiatorType, A = s.duration;
        if (c && A && ch(v)) {
          for (v = 0, A = s.responseEnd, l += 1; l < a.length; l++) {
            var R = a[l], X = R.startTime;
            if (X > A) break;
            var ee = R.transferSize, le = R.initiatorType;
            ee && ch(le) && (R = R.responseEnd, v += ee * (R < A ? 1 : (A - X) / (R - X)));
          }
          if (--l, t += 8 * (c + v) / (s.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var id = null, od = null;
  function uo(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function dh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function fh(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function mh(e, t, a, l) {
    return a = uo(
      a
    ).createElement(e), a[St] = l, a[Ht] = t, Nt(a, e, t), ht(a), a;
  }
  function rd(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var sd = null;
  function hx() {
    var e = window.event;
    return e && e.type === "popstate" ? e === sd ? !1 : (sd = e, !0) : (sd = null, !1);
  }
  var ud = typeof setTimeout == "function" ? setTimeout : void 0, vx = typeof clearTimeout == "function" ? clearTimeout : void 0, gh = typeof Promise == "function" ? Promise : void 0, ph = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ud, yx = typeof queueMicrotask == "function" ? queueMicrotask : typeof gh < "u" ? function(e) {
    return gh.resolve(null).then(e).catch(bx);
  } : ud;
  function bx(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Da(e) {
    return e === "head";
  }
  function hh(e, t) {
    var a = t, l = 0;
    do {
      var s = a.nextSibling;
      if (e.removeChild(a), s && s.nodeType === 8)
        if (a = s.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(s), di(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          vd(
            e.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = e.ownerDocument.head, vd(a);
          for (var c = a.firstChild; c; ) {
            var v = c.nextSibling, A = c.nodeName;
            c[Ti] || A === "SCRIPT" || A === "STYLE" || A === "LINK" && c.rel.toLowerCase() === "stylesheet" || a.removeChild(c), c = v;
          }
        } else
          a === "body" && vd(e.ownerDocument.body);
      a = s;
    } while (a);
    di(t);
  }
  function vh(e, t) {
    var a = e;
    e = 0;
    do {
      var l = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8)
        if (a = l.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = l;
    } while (a);
  }
  function yh(e, t, a) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, a != null && (e.style.viewTransitionClass = a), a = getComputedStyle(e), a.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var l = 1;
      else
        for (var s = l = 0; s < t.length; s++) {
          var c = t[s];
          0 < c.width && 0 < c.height && l++;
        }
      l === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + a.paddingTop, e.marginBottom = "-" + a.paddingBottom);
    }
  }
  function bh(e, t) {
    e = e.style, t = t.style;
    var a = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (a = t.display, e.display = a == null || typeof a == "boolean" ? "" : a, a = t.margin, a != null ? e.margin = a : (a = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = a == null || typeof a == "boolean" ? "" : a, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function xx(e, t, a) {
    return a = a.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= a.innerHeight && e.left <= a.innerWidth
    };
  }
  function cd(e) {
    var t = e.getBoundingClientRect(), a = getComputedStyle(e);
    return xx(t, a, e);
  }
  function Sx(e) {
    return e.documentElement.clientHeight;
  }
  function Cx(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Ax(e, t, a, l, s, c, v, A, R) {
    var X = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var ee = X.startViewTransition({
        update: function() {
          var G = X.defaultView, Z = G.navigation && G.navigation.transition, ce = X.fonts.status;
          l();
          var he = [];
          if (ce === "loaded" && (Sx(X), X.fonts.status === "loading" && he.push(X.fonts.ready)), ce = he.length, e !== null)
            for (var Ae = e.suspenseyImages, Y = 0, B = 0; B < Ae.length; B++) {
              var Q = Ae[B];
              if (!Q.complete) {
                var ae = Q.getBoundingClientRect();
                if (0 < ae.bottom && 0 < ae.right && ae.top < G.innerHeight && ae.left < G.innerWidth) {
                  if (Y += Bh(Q), Y > os) {
                    he.length = ce;
                    break;
                  }
                  Q = new Promise(
                    Cx.bind(Q)
                  ), he.push(Q);
                }
              }
            }
          if (0 < he.length)
            return G = Promise.race([
              Promise.all(he),
              new Promise(function(fe) {
                return setTimeout(fe, 500);
              })
            ]).then(s, s), (Z ? Promise.allSettled([Z.finished, G]) : G).then(c, c);
          if (s(), Z)
            return Z.finished.then(
              c,
              c
            );
          c();
        },
        types: a
      });
      X.__reactViewTransition = ee;
      var le = [];
      return ee.ready.then(
        function() {
          for (var G = X.documentElement.getAnimations({
            subtree: !0
          }), Z = 0; Z < G.length; Z++) {
            var ce = G[Z], he = ce.effect, Ae = he.pseudoElement;
            if (Ae != null && Ae.startsWith("::view-transition")) {
              le.push(ce), ce = he.getKeyframes();
              for (var Y = Ae = void 0, B = !0, Q = 0; Q < ce.length; Q++) {
                var ae = ce[Q], fe = ae.width;
                if (Ae === void 0) Ae = fe;
                else if (Ae !== fe) {
                  B = !1;
                  break;
                }
                if (fe = ae.height, Y === void 0) Y = fe;
                else if (Y !== fe) {
                  B = !1;
                  break;
                }
                delete ae.width, delete ae.height, ae.transform === "none" && delete ae.transform;
              }
              B && Ae !== void 0 && Y !== void 0 && (he.setKeyframes(ce), B = getComputedStyle(
                he.target,
                he.pseudoElement
              ), B.width !== Ae || B.height !== Y) && (B = ce[0], B.width = Ae, B.height = Y, B = ce[ce.length - 1], B.width = Ae, B.height = Y, he.setKeyframes(ce));
            }
          }
          v();
        },
        function(G) {
          X.__reactViewTransition === ee && (X.__reactViewTransition = null);
          try {
            if (typeof G == "object" && G !== null)
              switch (G.name) {
                case "InvalidStateError":
                  (G.message === "View transition was skipped because document visibility state is hidden." || G.message === "Skipping view transition because document visibility state has become hidden." || G.message === "Skipping view transition because viewport size changed." || G.message === "Transition was aborted because of invalid state") && (G = null);
              }
            G !== null && R(G);
          } finally {
            l(), s(), v();
          }
        }
      ), ee.finished.finally(function() {
        for (var G = 0; G < le.length; G++)
          le[G].cancel();
        X.__reactViewTransition === ee && (X.__reactViewTransition = null), A();
      }), ee;
    } catch {
      return l(), s(), v(), null;
    }
  }
  function gl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  gl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : D({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, gl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, a = e.getAnimations({ subtree: !0 }), l = [], s = 0; s < a.length; s++) {
      var c = a[s].effect;
      c !== null && c.target === e && c.pseudoElement === t && l.push(a[s]);
    }
    return l;
  }, gl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function xh(e) {
    return {
      name: e,
      group: new gl("group", e),
      imagePair: new gl("image-pair", e),
      old: new gl("old", e),
      new: new gl("new", e)
    };
  }
  function on(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  on.prototype.addEventListener = function(e, t, a) {
    var l = null, s = null;
    if (!(a != null && typeof a != "boolean" && (l = a.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var c = this._eventListeners;
      if (Ch(c, e, t, a) === -1) {
        var v = this, A = t;
        a != null && typeof a != "boolean" && a.once === !0 && (A = function(R) {
          v.removeEventListener(
            e,
            t,
            a
          ), typeof t == "function" ? t.call(this, R) : t.handleEvent(R);
        }), l !== null && (s = v.removeEventListener.bind(
          v,
          e,
          t,
          a
        ), l.addEventListener("abort", s, { once: !0 }), s = l.removeEventListener.bind(l, "abort", s)), l = ii(a), c.push({
          type: e,
          listener: t,
          optionsOrUseCapture: a,
          attachedListener: A,
          cleanup: s
        }), y(
          this._fragmentFiber.child,
          !1,
          Ex,
          e,
          A,
          l
        );
      }
      this._eventListeners = c;
    }
  };
  function Ex(e, t, a, l) {
    return _(e).addEventListener(
      t,
      a,
      l
    ), !1;
  }
  on.prototype.removeEventListener = function(e, t, a) {
    var l = this._eventListeners;
    if (l !== null && (t = Ch(
      l,
      e,
      t,
      a
    ), t !== -1)) {
      var s = l[t];
      a = s.attachedListener;
      var c = s.cleanup;
      s = ii(s.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        _x,
        e,
        a,
        s
      ), l.splice(t, 1), c !== null && c();
    }
  };
  function _x(e, t, a, l) {
    return _(e).removeEventListener(
      t,
      a,
      l
    ), !1;
  }
  function ii(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Sh(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Ch(e, t, a, l) {
    if (e.length === 0) return -1;
    l = Sh(l);
    for (var s = 0; s < e.length; s++) {
      var c = e[s];
      if (c.type === t && c.listener === a && Sh(c.optionsOrUseCapture) === l)
        return s;
    }
    return -1;
  }
  on.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = _(t);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (a)
        for (var s = 0; s < a.length; s++) {
          var c = a[s];
          l.addEventListener(
            c.type,
            c.attachedListener,
            ii(c.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), a)
        for (s = 0; s < a.length; s++)
          c = a[s], l.removeEventListener(
            c.type,
            c.attachedListener,
            ii(c.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, on.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      Ah,
      e,
      void 0,
      void 0
    );
  };
  function Ah(e, t) {
    return e.tag === 6 ? !1 : (e = _(e), $x(e, t));
  }
  on.prototype.focusLast = function(e) {
    var t = [];
    y(
      this._fragmentFiber.child,
      !0,
      dd,
      t,
      void 0,
      void 0
    );
    for (var a = t.length - 1; 0 <= a && !Ah(t[a], e); a--) ;
  };
  function dd(e, t) {
    return t.push(e), !1;
  }
  on.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = _(e), e = uo(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      Nx,
      e,
      void 0,
      void 0
    ));
  };
  function Nx(e, t) {
    return e.tag === 6 ? !1 : (e = _(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  on.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      Tx,
      e,
      void 0,
      void 0
    );
  };
  function Tx(e, t) {
    return e.tag === 6 || (e = _(e), t.observe(e)), !1;
  }
  on.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), y(
        this._fragmentFiber.child,
        !1,
        Mx,
        e,
        void 0,
        void 0
      );
      for (var a = t = 0; a < An.length; a++) {
        var l = An[a];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : An[t++] = l;
      }
      An.length = t;
    }
  };
  function Mx(e, t) {
    return e.tag === 6 || (e = _(e), t.unobserve(e)), !1;
  }
  var An = [], fd = !1;
  function kx(e, t, a) {
    An.push({
      fragmentInstance: e,
      observer: t,
      instance: a
    }), fd || (fd = !0, Lx(function() {
      fd = !1;
      var l = An;
      An = [];
      for (var s = 0; s < l.length; s++) {
        var c = l[s];
        c.observer.unobserve(c.instance);
      }
    }));
  }
  on.prototype.getClientRects = function() {
    var e = [];
    return y(
      this._fragmentFiber.child,
      !1,
      wx,
      e,
      void 0,
      void 0
    ), e;
  };
  function wx(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var a = e.ownerDocument.createRange();
      a.selectNodeContents(e), t.push.apply(t, a.getClientRects());
    } else
      e = _(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  on.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : _(t).getRootNode(e);
  }, on.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    y(
      this._fragmentFiber.child,
      !1,
      dd,
      a,
      void 0,
      void 0
    );
    var l = _(t);
    if (a.length === 0) {
      if (a = l, x(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (a = t);
      }
      t = this._fragmentFiber;
      var s = l = a.compareDocumentPosition(e);
      return a === e ? s = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = E(t)[1], a === null ? s = Node.DOCUMENT_POSITION_PRECEDING : (e = _(a).compareDocumentPosition(
        e
      ), s = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), s |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = _(a[0]), s = _(a[a.length - 1]);
    var c = x(this._fragmentFiber) ? t.parentElement : l;
    if (c == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = c.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, c = c.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var v = t.compareDocumentPosition(e), A = s.compareDocumentPosition(e), R = v & Node.DOCUMENT_POSITION_CONTAINED_BY || A & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return A = l && c && v & Node.DOCUMENT_POSITION_FOLLOWING && A & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || c && s === e || R || A ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !c && s === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : v, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Dx(
      t,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Dx(e, t, a, l, s) {
    var c = Ya(s);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!c)
        e: {
          for (; c !== null; ) {
            if (c.tag === 7 && (c === t || c.alternate === t)) {
              a = !0;
              break e;
            }
            c = c.return;
          }
          a = !1;
        }
      return a;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (c === null)
        return c = s.ownerDocument, s === c || s === c.documentElement || s === c.body;
      e: {
        for (c = t, t = b(t); c !== null; ) {
          if (!(c.tag !== 5 && c.tag !== 3 && c.tag !== 27 || c !== t && c.alternate !== t)) {
            c = !0;
            break e;
          }
          c = c.return;
        }
        c = !1;
      }
      return c;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!c) && !(t = c === a) && (t = $(
      a,
      c,
      T
    ), t === null ? t = !1 : (y(
      t,
      !0,
      N,
      c,
      a
    ), c = z, z = null, t = c !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!c) && !(t = c === l) && (t = $(
      l,
      c,
      T
    ), t === null ? t = !1 : (y(
      t,
      !0,
      M,
      c,
      l
    ), c = z, I = z = null, t = c !== null)), t) : !1;
  }
  function Eh(e, t) {
    var a = e.ownerDocument.createRange();
    a.selectNodeContents(e), e = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  on.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    y(
      this._fragmentFiber.child,
      !1,
      dd,
      t,
      void 0,
      void 0
    );
    var a = e !== !1;
    if (t.length === 0) {
      var l = E(
        this._fragmentFiber
      );
      if (l = a ? l[1] || l[0] || b(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = _(l), Eh(e, a);
        return;
      }
      if (l = _(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = a ? t.length - 1 : 0; l !== (a ? -1 : t.length); ) {
      var s = t[l];
      s.tag === 6 ? (s = _(s), Eh(s, a)) : _(s).scrollIntoView(e), l += a ? -1 : 1;
    }
  };
  function Ox(e, t) {
    return e = _(e), _h(e, t), !1;
  }
  function _h(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Nh(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = a[l];
        e.addEventListener(
          s.type,
          s.attachedListener,
          ii(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(c) {
      for (var v = 0, A = 0; A < An.length; A++) {
        var R = An[A];
        (R.fragmentInstance !== t || R.observer !== c || R.instance !== e) && (An[v++] = R);
      }
      An.length = v, c.observe(e);
    }), _h(e, t));
  }
  function Rx(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = a[l];
        e.removeEventListener(
          s.type,
          s.attachedListener,
          ii(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(c) {
      typeof c.rootMargin == "string" ? kx(
        t,
        c,
        e
      ) : c.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function md(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          md(a), Xo(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function jx(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var s = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Ti])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (c = e.getAttribute("rel"), c === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (c !== s.rel || e.getAttribute("href") !== (s.href == null || s.href === "" ? null : s.href) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin) || e.getAttribute("title") !== (s.title == null ? null : s.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (c = e.getAttribute("src"), (c !== (s.src == null ? null : s.src) || e.getAttribute("type") !== (s.type == null ? null : s.type) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin)) && c && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var c = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && e.getAttribute("name") === c)
          return e;
      } else return e;
      if (e = hn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Ux(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = hn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Th(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = hn(e.nextSibling), e === null)) return null;
    return e;
  }
  function gd(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function pd(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function zx(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var l = function() {
        t(), a.removeEventListener("DOMContentLoaded", l);
      };
      a.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
    }
  }
  function hn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var hd = null;
  function Mh(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return hn(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function kh(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function $x(e, t) {
    function a() {
      l = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var l = !1;
    try {
      e.ownerDocument.addEventListener("focus", a, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", a, !0);
    }
    return l;
  }
  function Lx(e) {
    ph(function() {
      ph(function(t) {
        return e(t);
      });
    });
  }
  function wh(e, t, a) {
    switch (t = uo(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(r(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(r(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function Dh(e, t, a) {
    for (var l in a) {
      var s = a[l];
      a.hasOwnProperty(l) && s != null && qe(e, t, l, null, mx, s);
    }
    a.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Mn && (e.onclick = null), Xo(e);
  }
  function vd(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Xo(e);
  }
  var vn = /* @__PURE__ */ new Map(), Oh = /* @__PURE__ */ new Set();
  function co(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var na = ge.d;
  ge.d = {
    f: Hx,
    r: Bx,
    D: Ix,
    C: Px,
    L: qx,
    m: Vx,
    X: Fx,
    S: Gx,
    M: Yx
  };
  function Hx() {
    var e = na.f(), t = Zr();
    return e || t;
  }
  function Bx(e) {
    var t = El(e);
    t !== null && t.tag === 5 && t.type === "form" ? jg(t) : na.r(e);
  }
  var oi = typeof document > "u" ? null : document;
  function Rh(e, t, a) {
    var l = oi;
    if (l && typeof t == "string" && t) {
      var s = un(t);
      s = 'link[rel="' + e + '"][href="' + s + '"]', typeof a == "string" && (s += '[crossorigin="' + a + '"]'), Oh.has(s) || (Oh.add(s), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(s) === null && (t = l.createElement("link"), Nt(t, "link", e), ht(t), l.head.appendChild(t)));
    }
  }
  function Ix(e) {
    na.D(e), Rh("dns-prefetch", e, null);
  }
  function Px(e, t) {
    na.C(e, t), Rh("preconnect", e, t);
  }
  function qx(e, t, a) {
    na.L(e, t, a);
    var l = oi;
    if (l && e && t) {
      var s = 'link[rel="preload"][as="' + un(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (s += '[imagesrcset="' + un(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (s += '[imagesizes="' + un(
        a.imageSizes
      ) + '"]')) : s += '[href="' + un(e) + '"]';
      var c = s;
      switch (t) {
        case "style":
          c = ri(e);
          break;
        case "script":
          c = si(e);
      }
      if (!(vn.has(c) || (e = D(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), vn.set(c, e), l.querySelector(s) !== null || t === "style" && l.querySelector(fo(c)) || t === "script" && l.querySelector(mo(c))))) {
        var v = l.createElement("link");
        Nt(v, "link", e), t === "style" && (v[Yo] = !0, v.onload = v.onerror = function() {
          Ff(v);
        }), ht(v), l.head.appendChild(v);
      }
    }
  }
  function Vx(e, t) {
    na.m(e, t);
    var a = oi;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", s = 'link[rel="modulepreload"][as="' + un(l) + '"][href="' + un(e) + '"]', c = s;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = si(e);
      }
      if (!vn.has(c) && (e = D({ rel: "modulepreload", href: e }, t), vn.set(c, e), a.querySelector(s) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(mo(c)))
              return;
        }
        l = a.createElement("link"), Nt(l, "link", e), ht(l), a.head.appendChild(l);
      }
    }
  }
  function Gx(e, t, a) {
    na.S(e, t, a);
    var l = oi;
    if (l && e) {
      var s = _l(l).hoistableStyles, c = ri(e);
      t = t || "default";
      var v = s.get(c);
      if (!v) {
        var A = { loading: 0, preload: null };
        if (v = l.querySelector(
          fo(c)
        ))
          A.loading = 5;
        else {
          e = D(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = vn.get(c)) && yd(e, a);
          var R = v = l.createElement("link");
          ht(R), Nt(R, "link", e), R._p = new Promise(function(X, ee) {
            R.onload = X, R.onerror = ee;
          }), R.addEventListener("load", function() {
            A.loading |= 1;
          }), R.addEventListener("error", function() {
            A.loading |= 2;
          }), A.loading |= 4, ls(v, t, l);
        }
        v = {
          type: "stylesheet",
          instance: v,
          count: 1,
          state: A
        }, s.set(c, v);
      }
    }
  }
  function Fx(e, t) {
    na.X(e, t);
    var a = oi;
    if (a && e) {
      var l = _l(a).hoistableScripts, s = si(e), c = l.get(s);
      c || (c = a.querySelector(mo(s)), c || (e = D({ src: e, async: !0 }, t), (t = vn.get(s)) && bd(e, t), c = a.createElement("script"), ht(c), Nt(c, "link", e), a.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, l.set(s, c));
    }
  }
  function Yx(e, t) {
    na.M(e, t);
    var a = oi;
    if (a && e) {
      var l = _l(a).hoistableScripts, s = si(e), c = l.get(s);
      c || (c = a.querySelector(mo(s)), c || (e = D({ src: e, async: !0, type: "module" }, t), (t = vn.get(s)) && bd(e, t), c = a.createElement("script"), ht(c), Nt(c, "link", e), a.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, l.set(s, c));
    }
  }
  function jh(e, t, a, l) {
    var s = (s = Xt.current) ? co(s) : null;
    if (!s) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = ri(a.href), t = _l(
          s
        ).hoistableStyles, l = t.get(a), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = ri(a.href);
          var c = _l(
            s
          ).hoistableStyles, v = c.get(e);
          if (v || (s = s.ownerDocument || s, v = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, v), (c = s.querySelector(
            fo(e)
          )) ? c._p || (v.instance = c, v.state.loading = 5) : (c = vn.get(e), c || (c = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, vn.set(e, c)), Xx(
            s,
            e,
            c,
            v.state
          ))), t && l === null)
            throw Error(r(528, ""));
          return v;
        }
        if (t && l !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (a = si(a), t = _l(
          s
        ).hoistableScripts, l = t.get(a), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function ri(e) {
    return 'href="' + un(e) + '"';
  }
  function fo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Uh(e) {
    return D({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Xx(e, t, a, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Yo] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Yo] = !0, t.onload = t.onerror = Ff.bind(null, t), Nt(t, "link", a), ht(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function si(e) {
    return '[src="' + un(e) + '"]';
  }
  function mo(e) {
    return "script[async]" + e;
  }
  function zh(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + un(a.href) + '"]'
          );
          if (l)
            return t.instance = l, ht(l), l;
          var s = D({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), ht(l), Nt(l, "style", s), ls(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          s = ri(a.href);
          var c = e.querySelector(
            fo(s)
          );
          if (c)
            return t.state.loading |= 4, t.instance = c, ht(c), c;
          l = Uh(a), (s = vn.get(s)) && yd(l, s), c = (e.ownerDocument || e).createElement("link"), ht(c);
          var v = c;
          return v._p = new Promise(function(A, R) {
            v.onload = A, v.onerror = R;
          }), Nt(c, "link", l), t.state.loading |= 4, ls(c, a.precedence, e), t.instance = c;
        case "script":
          return c = si(a.src), (s = e.querySelector(
            mo(c)
          )) ? (t.instance = s, ht(s), s) : (l = a, (s = vn.get(c)) && (l = D({}, a), bd(l, s)), e = e.ownerDocument || e, s = e.createElement("script"), ht(s), Nt(s, "link", l), e.head.appendChild(s), t.instance = s);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, ls(l, a.precedence, e));
    return t.instance;
  }
  function ls(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), s = l.length ? l[l.length - 1] : null, c = s, v = 0; v < l.length; v++) {
      var A = l[v];
      if (A.dataset.precedence === t) c = A;
      else if (c !== s) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function yd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function bd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var is = null;
  function $h(e, t, a) {
    if (is === null) {
      var l = /* @__PURE__ */ new Map(), s = is = /* @__PURE__ */ new Map();
      s.set(a, l);
    } else
      s = is, l = s.get(a), l || (l = /* @__PURE__ */ new Map(), s.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), s = 0; s < a.length; s++) {
      var c = a[s];
      if (!(c[Ti] || c[St] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var v = c.getAttribute(t) || "";
        v = e + v;
        var A = l.get(v);
        A ? A.push(c) : l.set(v, [c]);
      }
    }
    return l;
  }
  function xd(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Kx(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Lh(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Hh(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Bh(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Ih(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Bh(t), e.suspenseyImages.push(t)), e = Wx.bind(e), t.decode().then(e, e));
  }
  function Qx(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var s = ri(l.href), c = t.querySelector(
          fo(s)
        );
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = go.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = c, ht(c);
          return;
        }
        c = t.ownerDocument || t, l = Uh(l), (s = vn.get(s)) && yd(l, s), c = c.createElement("link"), ht(c);
        var v = c;
        v._p = new Promise(function(A, R) {
          v.onload = A, v.onerror = R;
        }), Nt(c, "link", l), a.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = go.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var os = 0;
  function Zx(e, t) {
    return e.stylesheets && e.count === 0 && ss(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && ss(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && os === 0 && (os = 62500 * px());
      var s = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ss(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > os ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(s);
      };
    } : null;
  }
  function Ph(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) ss(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function go() {
    this.count--, Ph(this);
  }
  function Wx() {
    this.imgCount--, Ph(this);
  }
  var rs = null;
  function ss(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, rs = /* @__PURE__ */ new Map(), t.forEach(Jx, e), rs = null, go.call(e));
  }
  function Jx(e, t) {
    if (!(t.state.loading & 4)) {
      var a = rs.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), rs.set(e, a);
        for (var s = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < s.length; c++) {
          var v = s[c];
          (v.nodeName === "LINK" || v.getAttribute("media") !== "not all") && (a.set(v.dataset.precedence, v), l = v);
        }
        l && a.set(null, l);
      }
      s = t.instance, v = s.getAttribute("data-precedence"), c = a.get(v) || l, c === l && a.set(null, s), a.set(v, s), this.count++, l = go.bind(this), s.addEventListener("load", l), s.addEventListener("error", l), c ? c.parentNode.insertBefore(s, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(s, e.firstChild)), t.state.loading |= 4;
    }
  }
  var ui = {
    $$typeof: j,
    Provider: null,
    Consumer: null,
    _currentValue: Le,
    _currentValue2: Le,
    _threadCount: 0
  };
  function e1(e, t, a, l, s, c, v, A, R) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = eu(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = eu(0), this.hiddenUpdates = eu(null), this.identifierPrefix = l, this.onUncaughtError = s, this.onCaughtError = c, this.onRecoverableError = v, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = R, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function qh(e, t, a, l, s, c, v, A, R, X, ee, le) {
    return e = new e1(
      e,
      t,
      a,
      v,
      R,
      X,
      ee,
      le,
      A
    ), t = 1, c === !0 && (t |= 24), c = Bt(3, null, null, t), e.current = c, c.stateNode = e, t = Uu(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, Hu(c), e;
  }
  function Vh(e) {
    return e ? (e = Ul, e) : Ul;
  }
  function Gh(e, t, a, l, s, c) {
    s = Vh(s), l.context === null ? l.context = s : l.pendingContext = s, l = ba(t), l.payload = { element: a }, c = c === void 0 ? null : c, c !== null && (l.callback = c), a = xa(e, l, t), a !== null && (Vt(a, e, t), Vi(a, e, t));
  }
  function Fh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function Sd(e, t) {
    Fh(e, t), (e = e.alternate) && Fh(e, t);
  }
  function Yh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Za(e, 67108864);
      t !== null && Vt(t, e, 67108864), Sd(e, 67108864);
    }
  }
  function Xh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ln();
      t = tu(t);
      var a = Za(e, t);
      a !== null && Vt(a, e, t), Sd(e, t);
    }
  }
  var ci = !0;
  function t1(e, t, a, l) {
    var s = re.T;
    re.T = null;
    var c = ge.p;
    try {
      ge.p = 2, Cd(e, t, a, l);
    } finally {
      ge.p = c, re.T = s;
    }
  }
  function n1(e, t, a, l) {
    var s = re.T;
    re.T = null;
    var c = ge.p;
    try {
      ge.p = 8, Cd(e, t, a, l);
    } finally {
      ge.p = c, re.T = s;
    }
  }
  function Cd(e, t, a, l) {
    if (ci) {
      var s = Ad(l);
      if (s === null)
        ad(
          e,
          t,
          l,
          us,
          a
        ), Qh(e, l);
      else if (l1(
        s,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (Qh(e, l), t & 4 && -1 < a1.indexOf(e)) {
        for (; s !== null; ) {
          var c = El(s);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var v = Fa(c.pendingLanes);
                  if (v !== 0) {
                    var A = c;
                    for (A.pendingLanes |= 2, A.entangledLanes |= 2; v; ) {
                      var R = 1 << 31 - Zt(v);
                      A.entanglements[1] |= R, v &= ~R;
                    }
                    Ln(c), ($e & 6) === 0 && (Xr = Kt() + 500, oo(0));
                  }
                }
                break;
              case 31:
              case 13:
                A = Za(c, 2), A !== null && Vt(A, c, 2), Zr(), Sd(c, 2);
            }
          if (c = Ad(l), c === null && ad(
            e,
            t,
            l,
            us,
            a
          ), c === s) break;
          s = c;
        }
        s !== null && l.stopPropagation();
      } else
        ad(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function Ad(e) {
    return e = su(e), Ed(e);
  }
  var us = null;
  function Ed(e) {
    if (us = null, e = Ya(e), e !== null) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = f(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return us = e, null;
  }
  function Kh(e) {
    switch (e) {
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
        switch (py()) {
          case jf:
            return 2;
          case Uf:
            return 8;
          case Po:
          case hy:
            return 32;
          case zf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var _d = !1, Oa = null, Ra = null, ja = null, po = /* @__PURE__ */ new Map(), ho = /* @__PURE__ */ new Map(), Ua = [], a1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Qh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Oa = null;
        break;
      case "dragenter":
      case "dragleave":
        Ra = null;
        break;
      case "mouseover":
      case "mouseout":
        ja = null;
        break;
      case "pointerover":
      case "pointerout":
        po.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ho.delete(t.pointerId);
    }
  }
  function vo(e, t, a, l, s, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: c,
      targetContainers: [s]
    }, t !== null && (t = El(t), t !== null && Yh(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function l1(e, t, a, l, s) {
    switch (t) {
      case "focusin":
        return Oa = vo(
          Oa,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "dragenter":
        return Ra = vo(
          Ra,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "mouseover":
        return ja = vo(
          ja,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "pointerover":
        var c = s.pointerId;
        return po.set(
          c,
          vo(
            po.get(c) || null,
            e,
            t,
            a,
            l,
            s
          )
        ), !0;
      case "gotpointercapture":
        return c = s.pointerId, ho.set(
          c,
          vo(
            ho.get(c) || null,
            e,
            t,
            a,
            l,
            s
          )
        ), !0;
    }
    return !1;
  }
  function Zh(e) {
    var t = Ya(e.target);
    if (t !== null) {
      var a = d(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = f(a), t !== null) {
            e.blockedOn = t, qf(e.priority, function() {
              Xh(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(a), t !== null) {
            e.blockedOn = t, qf(e.priority, function() {
              Xh(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function cs(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = Ad(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        ru = l, a.target.dispatchEvent(l), ru = null;
      } else
        return t = El(a), t !== null && Yh(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Wh(e, t, a) {
    cs(e) && a.delete(t);
  }
  function i1() {
    _d = !1, Oa !== null && cs(Oa) && (Oa = null), Ra !== null && cs(Ra) && (Ra = null), ja !== null && cs(ja) && (ja = null), po.forEach(Wh), ho.forEach(Wh);
  }
  function ds(e, t) {
    e.blockedOn === t && (e.blockedOn = null, _d || (_d = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      i1
    )));
  }
  var fs = null;
  function Jh(e) {
    fs !== e && (fs = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        fs === e && (fs = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], s = e[t + 2];
          if (typeof l != "function") {
            if (Ed(l || a) === null)
              continue;
            break;
          }
          var c = El(a);
          c !== null && (e.splice(t, 3), t -= 3, oc(
            c,
            {
              pending: !0,
              data: s,
              method: a.method,
              action: l
            },
            l,
            s
          ));
        }
      }
    ));
  }
  function di(e) {
    function t(R) {
      return ds(R, e);
    }
    Oa !== null && ds(Oa, e), Ra !== null && ds(Ra, e), ja !== null && ds(ja, e), po.forEach(t), ho.forEach(t);
    for (var a = 0; a < Ua.length; a++) {
      var l = Ua[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < Ua.length && (a = Ua[0], a.blockedOn === null); )
      Zh(a), a.blockedOn === null && Ua.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var s = a[l], c = a[l + 1], v = s[Ht] || null;
        if (typeof c == "function")
          v || Jh(a);
        else if (v) {
          var A = null;
          if (c && c.hasAttribute("formAction")) {
            if (s = c, v = c[Ht] || null)
              A = v.formAction;
            else if (Ed(s) !== null) continue;
          } else A = v.action;
          typeof A == "function" ? a[l + 1] = A : (a.splice(l, 3), l -= 3), Jh(a);
        }
      }
  }
  function ev() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(v) {
            return s = v;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      s !== null && (s(), s = null), l || setTimeout(a, 20);
    }
    function a() {
      if (!l && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, s = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), s !== null && (s(), s = null);
      };
    }
  }
  function Nd(e) {
    this._internalRoot = e;
  }
  ms.prototype.render = Nd.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var a = t.current, l = ln();
    Gh(a, l, e, t, null, null);
  }, ms.prototype.unmount = Nd.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Gh(e.current, 2, null, e, null, null), Zr(), t[Al] = null;
    }
  };
  function ms(e) {
    this._internalRoot = e;
  }
  ms.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Pf();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Ua.length && t !== 0 && t < Ua[a].priority; a++) ;
      Ua.splice(a, 0, e), a === 0 && Zh(e);
    }
  };
  var tv = i.version;
  if (tv !== "19.3.1")
    throw Error(
      r(
        527,
        tv,
        "19.3.1"
      )
    );
  ge.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = p(t), e = e !== null ? h(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var o1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: re,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var gs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!gs.isDisabled && gs.supportsFiber)
      try {
        Ei = gs.inject(
          o1
        ), Qt = gs;
      } catch {
      }
  }
  return Eo.createRoot = function(e, t) {
    if (!u(e)) throw Error(r(299));
    var a = !1, l = "", s = Vg, c = Gg, v = Fg;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (s = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (v = t.onRecoverableError)), t = qh(
      e,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      s,
      c,
      v,
      ev
    ), e[Al] = t.current, nd(e), new Nd(t);
  }, Eo.hydrateRoot = function(e, t, a) {
    if (!u(e)) throw Error(r(299));
    var l = !1, s = "", c = Vg, v = Gg, A = Fg, R = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (s = a.identifierPrefix), a.onUncaughtError !== void 0 && (c = a.onUncaughtError), a.onCaughtError !== void 0 && (v = a.onCaughtError), a.onRecoverableError !== void 0 && (A = a.onRecoverableError), a.formState !== void 0 && (R = a.formState)), t = qh(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      s,
      R,
      c,
      v,
      A,
      ev
    ), t.context = Vh(null), a = t.current, l = ln(), l = tu(l), s = ba(l), s.callback = null, xa(a, s, l), a = l, t.current.lanes = a, Ni(t, a), Ln(t), e[Al] = t.current, nd(e), new ms(t);
  }, Eo.version = "19.3.1", Eo;
}
var Pv;
function h_() {
  if (Pv) return $d.exports;
  Pv = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), $d.exports = p_(), $d.exports;
}
var K0 = h_();
const v_ = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-ok: #2ebd85;--mvu-warn: #f0b90b;--mvu-err: #f6465d;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:52px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px #00000059}.mvu-fab-dot{width:8px;height:8px;border-radius:50%;background:var(--mvu-ok);flex-shrink:0}.mvu-fab-dot-warn{background:var(--mvu-warn)}.mvu-fab-dot-err{background:var(--mvu-err)}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}.mvu-title-row{display:flex;align-items:center;gap:6px;min-width:0}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:11px;line-height:15px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-header-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}.mvu-btn{min-width:44px;min-height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-sm{min-width:36px;min-height:30px;padding:0 8px;font-size:12px;border-radius:8px}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-btn-danger{background:#f6465d29;border-color:var(--mvu-err);color:#ff99a8}.mvu-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;line-height:16px;font-weight:600;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);white-space:nowrap}.mvu-pill-neutral,.mvu-pill-info{border-color:var(--mvu-accent);color:#b7cdff}.mvu-pill-positive{border-color:var(--mvu-ok);color:#8ce9c3}.mvu-pill-warning{border-color:var(--mvu-warn);color:#fde18c}.mvu-pill-critical{border-color:var(--mvu-err);color:#ff99a8}.mvu-stage{padding:8px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);display:flex;flex-direction:column;gap:6px}.mvu-stage-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.mvu-stage-label{font-size:11px;font-weight:700;letter-spacing:.4px;color:var(--mvu-muted);text-transform:uppercase}.mvu-stage-chips{display:flex;flex-wrap:wrap;gap:5px}.mvu-chip{padding:3px 8px;border-radius:6px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);font-size:12px;line-height:16px;color:var(--mvu-text)}.mvu-cue-row{display:flex;flex-wrap:wrap;gap:5px}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-fold-bar{display:flex;justify-content:center}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:21px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-user{border-color:#5b8cff73;background:#1a2238}.mvu-card-failed{border-color:var(--mvu-err)}.mvu-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--mvu-muted);margin-bottom:6px}.mvu-md{display:flex;flex-direction:column;gap:6px}.mvu-md-p{margin:0}.mvu-md-h1,.mvu-md-h2,.mvu-md-h3{margin:2px 0;font-weight:700;color:var(--mvu-text)}.mvu-md-h1{font-size:16px}.mvu-md-h2{font-size:15px}.mvu-md-h3{font-size:14px}.mvu-md-quote{margin:0;padding:4px 10px;border-left:3px solid var(--mvu-accent);background:#5b8cff14;color:var(--mvu-muted)}.mvu-md-list{margin:0;padding-left:18px}.mvu-md-code{padding:1px 4px;border-radius:4px;background:var(--mvu-bg);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.mvu-md-pre{margin:0;padding:8px;border-radius:8px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:17px}.mvu-md-link{color:#8ab0ff;text-decoration:underline}.mvu-composer{display:flex;align-items:flex-end;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}.mvu-drawer-backdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:20;background:#0000008c;display:flex;justify-content:flex-end}.mvu-drawer{width:min(320px,88vw);height:100%;background:var(--mvu-surface);border-left:1px solid var(--mvu-border);display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--mvu-border)}.mvu-drawer-title{margin:0;font-size:15px;font-weight:700}.mvu-drawer-body{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:14px}.mvu-drawer-section{display:flex;flex-direction:column;gap:8px}.mvu-drawer-heading{margin:0;font-size:12px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-drawer-empty{margin:0;font-size:13px;color:var(--mvu-muted)}.mvu-drawer-item{padding:8px 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-drawer-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-drawer-item-title{font-size:13px;font-weight:700}.mvu-drawer-item-text{font-size:12px;line-height:18px;color:var(--mvu-text);word-break:break-word}.mvu-drawer-meta{font-size:11px;color:var(--mvu-muted)}.mvu-diag-pre{margin:0;padding:6px;border-radius:6px;background:var(--mvu-surface);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:15px;white-space:pre-wrap;word-break:break-all;max-height:110px;overflow-y:auto}.mvu-toggle-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mvu-text);cursor:pointer}[data-mvu-theme=hd2d]{--mvu-bg: #050d08;--mvu-surface: #08150d;--mvu-surface-2: #0c1d13;--mvu-border: rgba(0, 255, 102, .32);--mvu-text: #f4fce8;--mvu-muted: #9ec4ac;--mvu-accent: #00ff66;--mvu-accent-text: #041208;--mvu-ok: #00ff66;--mvu-warn: #ffcc00;--mvu-err: #ff2e55;--mvu-gold: #ffcc00;--mvu-gold-hi: #ffe97d;--mvu-cyan: #38f2ff;--mvu-inset: #030805}[data-mvu-theme=cyber]{--mvu-bg: #050814;--mvu-surface: #0a1024;--mvu-surface-2: #0f1833;--mvu-border: rgba(56, 242, 255, .34);--mvu-text: #eef6ff;--mvu-muted: #94a3b8;--mvu-accent: #38f2ff;--mvu-accent-text: #050814;--mvu-ok: #38f2ff;--mvu-warn: #f472b6;--mvu-err: #fb7185;--mvu-gold: #f472b6;--mvu-gold-hi: #fbcfe8;--mvu-cyan: #60a5fa;--mvu-inset: #03050c}[data-mvu-theme=parchment]{--mvu-bg: #14100b;--mvu-surface: #1c160f;--mvu-surface-2: #241c13;--mvu-border: rgba(217, 119, 6, .38);--mvu-text: #f5efe6;--mvu-muted: #c2b29f;--mvu-accent: #d97706;--mvu-accent-text: #14100b;--mvu-ok: #d97706;--mvu-warn: #eab308;--mvu-err: #ef4444;--mvu-gold: #eab308;--mvu-gold-hi: #fef08a;--mvu-cyan: #38bdf8;--mvu-inset: #0d0a07}.mvu-touch-btn{min-width:44px;min-height:44px;padding:0 12px;touch-action:manipulation}.mvu-btn-compact{padding:0 10px;font-size:12px}.mvu-btn-warn{background:#f0b90b29;border-color:var(--mvu-warn);color:var(--mvu-gold-hi, #fde18c)}.mvu-btn:disabled{opacity:.48;cursor:not-allowed}.mvu-drawer-tabs{display:flex;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg)}.mvu-drawer-tab{flex:1 1 0;min-height:44px;border:none;border-bottom:2px solid transparent;background:transparent;color:var(--mvu-muted);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;padding:0 4px;touch-action:manipulation}.mvu-drawer-tab-active{color:var(--mvu-text);border-bottom-color:var(--mvu-accent);background:var(--mvu-surface)}.mvu-dpanel-stack{display:flex;flex-direction:column;gap:10px}.mvu-dpanel{border:1px solid var(--mvu-border);border-radius:10px;background:var(--mvu-bg);overflow:hidden}.mvu-dpanel-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:var(--mvu-surface-2);border-bottom:1px solid var(--mvu-border)}.mvu-dpanel-titles{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-title{margin:0;font-size:13px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-subtitle{margin:0;font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-feedback{margin:8px 10px 0;padding:6px 8px;border-radius:6px;border:1px solid var(--mvu-err);font-size:12px}.mvu-dpanel-body{padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-dpanel-section{display:flex;flex-direction:column;gap:8px}.mvu-dpanel-sec-title{font-size:11px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-dpanel-stat{display:flex;flex-direction:column;gap:4px}.mvu-dpanel-row,.mvu-dpanel-kv{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.mvu-dpanel-label{color:var(--mvu-muted);font-weight:600}.mvu-dpanel-value{color:var(--mvu-text);font-weight:700}.mvu-dpanel-track{height:7px;border-radius:4px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);overflow:hidden}.mvu-dpanel-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-dpanel-fill-primary{background:var(--mvu-accent)}.mvu-dpanel-fill-warn{background:var(--mvu-warn)}.mvu-dpanel-fill-danger{background:var(--mvu-err)}.mvu-dpanel-tags,.mvu-dpanel-list{display:flex;flex-direction:column;gap:6px}.mvu-dpanel-tag-row,.mvu-dpanel-actions{display:flex;flex-wrap:wrap;gap:6px}.mvu-dpanel-action-wrap{display:inline-flex;align-items:center;gap:4px}.mvu-dpanel-text{margin:0;font-size:12px;line-height:18px;color:var(--mvu-text)}.mvu-dpanel-list-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border-radius:8px;background:var(--mvu-surface);border:1px solid var(--mvu-border)}.mvu-dpanel-list-info{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-item-name{font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-item-detail{font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-divider{border:none;border-top:1px dashed var(--mvu-border);margin:2px 0}.mvu-switch-label{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-size:12px;font-weight:600;cursor:pointer}.mvu-realm-list{display:flex;flex-direction:column;gap:6px}.mvu-realm-btn{display:flex;align-items:center;justify-content:space-between;width:100%}.mvu-realm-create{display:flex;gap:6px;align-items:center}.mvu-text-input{flex:1 1 auto;min-width:0;min-height:44px;padding:0 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:13px}.mvu-theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mvu-theme-btn{display:inline-flex;align-items:center;justify-content:flex-start;gap:6px;width:100%}.mvu-theme-swatch{width:12px;height:12px;border-radius:3px;border:2px solid transparent;flex-shrink:0}.mvu-stage-cviews{padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-cview-host{border:1px solid var(--mvu-border);border-radius:8px;background:var(--mvu-surface);overflow:hidden}.mvu-cview-error{padding:8px 10px;font-size:12px;color:var(--mvu-err);background:#f6465d1f}.mvu-staged-bar{padding:6px 10px;border-top:1px solid var(--mvu-warn);background:var(--mvu-surface-2);display:flex;flex-direction:column;gap:6px}.mvu-staged-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-staged-summary-btn{flex:1 1 auto;min-width:0;min-height:44px;padding:0 4px;border:none;background:transparent;color:var(--mvu-text);display:flex;align-items:center;gap:6px;cursor:pointer;text-align:left;font-family:inherit;font-size:12px}.mvu-staged-summary-text{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-staged-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px}.mvu-staged-item{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mvu-text)}.mvu-staged-item-text{min-width:0;word-break:break-word}.mvu-rich-msg{display:flex;flex-direction:column;gap:8px}.mvu-tag-frame{padding:2px;border-radius:6px;background:linear-gradient(135deg,var(--mvu-accent) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,var(--mvu-inset, var(--mvu-bg)) 100%)}.mvu-tag-frame-war{background:linear-gradient(135deg,var(--mvu-err) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,#3a0812 100%)}.mvu-tag-shell{background:var(--mvu-bg);border-radius:4px;overflow:hidden}.mvu-tag-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:6px 10px;background:var(--mvu-surface);border-bottom:1px dashed var(--mvu-border)}.mvu-tag-title{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-tag-gem{width:6px;height:6px;background:var(--mvu-accent);transform:rotate(45deg);flex-shrink:0}.mvu-tag-frame-war .mvu-tag-gem{background:var(--mvu-err)}.mvu-tag-body{padding:8px 10px;display:flex;flex-direction:column;gap:6px}.mvu-tag-check-group{display:flex;flex-direction:column;gap:4px}.mvu-tag-pills{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.mvu-tag-pill{display:inline-flex;align-items:center;padding:1px 6px;border-radius:4px;background:var(--mvu-inset, var(--mvu-surface-2));border:1px solid var(--mvu-border);font-size:11px;font-weight:700;color:var(--mvu-muted);white-space:nowrap}.mvu-tag-pill-accent{border-color:var(--mvu-accent);color:var(--mvu-accent)}.mvu-tag-pill-gold{border-color:var(--mvu-gold, var(--mvu-warn));color:var(--mvu-gold-hi, var(--mvu-warn))}.mvu-tag-pill-crimson{border-color:var(--mvu-err);color:#ff859d}.mvu-tag-pill-cyan{border-color:var(--mvu-cyan, #38f2ff);color:var(--mvu-cyan, #38f2ff)}.mvu-tag-row{padding:6px 8px;background:var(--mvu-surface-2);border-left:3px solid var(--mvu-accent);display:flex;flex-direction:column;gap:3px}.mvu-tag-row-foe{border-left-color:var(--mvu-err)}.mvu-tag-row-gold{border-left-color:var(--mvu-gold, var(--mvu-warn))}.mvu-tag-row-muted{border-left-color:var(--mvu-muted);opacity:.88}.mvu-tag-row-top{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-tag-sub{font-size:11px;line-height:16px;color:var(--mvu-muted);word-break:break-word}.mvu-tag-track{height:6px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow:hidden;margin-top:2px}.mvu-tag-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-tag-fill-mid{background:var(--mvu-warn)}.mvu-tag-fill-foe{background:var(--mvu-err)}.mvu-tag-folded{width:100%;min-height:44px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--mvu-surface);border:1px dashed var(--mvu-border);border-radius:6px;color:var(--mvu-muted);font-family:inherit;font-size:12px;cursor:pointer;touch-action:manipulation}.mvu-time-slate{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:6px 10px;border-radius:6px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);font-size:12px;font-weight:700;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-time-atmo-dusk{border-color:#f59e0b}.mvu-time-atmo-night{border-color:var(--mvu-cyan, #38f2ff)}.mvu-time-sep{color:var(--mvu-muted)}.mvu-time-loc{color:var(--mvu-text)}.mvu-director-card{border:1px dashed var(--mvu-border);border-radius:6px;background:var(--mvu-bg);overflow:hidden}.mvu-director-toggle{width:100%;min-height:44px;padding:6px 10px;border:none;background:transparent;color:var(--mvu-muted);display:flex;align-items:center;justify-content:space-between;gap:8px;font-family:inherit;font-size:12px;cursor:pointer;text-align:left;touch-action:manipulation}.mvu-director-title{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto}.mvu-director-preview{color:var(--mvu-muted);opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-director-body{padding:8px 10px;border-top:1px dashed var(--mvu-border);display:flex;flex-direction:column;gap:4px}.mvu-director-line{margin:0;font-size:12px;line-height:18px;color:var(--mvu-muted)}.mvu-console-body{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-inline{width:100%;max-width:100%;height:100%;border-left:none;box-shadow:none}";
function y_(n) {
  switch (n) {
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
function b_(n) {
  var L;
  const [i, o] = Be.useState(n.initialExpanded ?? !1), [r, u] = Be.useState(!1), [d, f] = Be.useState(Ho(n.theme)), [m, g] = Be.useState(0), p = Be.useRef(null), h = n.theme ? Ho(n.theme) : d, y = (P) => {
    var q;
    f(P), (q = n.onThemeChange) == null || q.call(n, P);
  }, b = (P, q) => {
    var W;
    g((ne) => ne + 1), (W = n.onRenderError) == null || W.call(n, P, q);
  }, x = n.messages ?? n.initialMessages ?? [], E = (n.customViews ?? []).filter((P) => P.slot === "stage"), S = (n.customViews ?? []).filter((P) => P.slot === "drawer_tab"), _ = n.createCustomViewBridge, z = n.syncStatus ?? "idle", I = y_(z), N = z === "sync_failed" || x.some((P) => P.role === "assistant" && P.status === "sync_failed"), M = (L = [...x].reverse().find((P) => P.role === "assistant" && P.status === "sync_failed")) == null ? void 0 : L.turnUid;
  Be.useEffect(() => {
    n.registerController({
      setExpanded: (P) => {
        var q;
        o(P), (q = n.onExpandChange) == null || q.call(n, P);
      },
      clearMarkdownCache: () => {
      }
    });
  }, [n.registerController, n.onExpandChange]), Be.useEffect(() => {
    if (!i) return;
    const P = window.visualViewport;
    if (!P) return;
    let q = 0;
    const W = () => {
      q = 0;
      const te = p.current;
      te && (te.style.height = `${Math.round(P.height)}px`, te.style.top = `${Math.round(P.offsetTop)}px`);
    }, ne = () => {
      q === 0 && (q = window.requestAnimationFrame(W));
    };
    return W(), P.addEventListener("resize", ne), P.addEventListener("scroll", ne), () => {
      P.removeEventListener("resize", ne), P.removeEventListener("scroll", ne), q !== 0 && window.cancelAnimationFrame(q);
    };
  }, [i]);
  const T = (P) => {
    var q;
    o(P), (q = n.onExpandChange) == null || q.call(n, P);
  }, $ = z === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : z === "stale" || z === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot", D = i ? /* @__PURE__ */ C.jsxs(
    "div",
    {
      ref: p,
      className: "mvu-overlay",
      "data-mvu-overlay": "true",
      "data-mvu-theme": h,
      children: [
        /* @__PURE__ */ C.jsxs("header", { className: "mvu-header", children: [
          /* @__PURE__ */ C.jsxs("div", { className: "mvu-title-group", children: [
            /* @__PURE__ */ C.jsxs("div", { className: "mvu-title-row", children: [
              /* @__PURE__ */ C.jsx("h1", { className: "mvu-title", children: "MVU Core Studio · 集合控制台" }),
              /* @__PURE__ */ C.jsx(
                "span",
                {
                  className: `mvu-pill mvu-pill-${I.tone}`,
                  "data-mvu-sync-badge": z,
                  children: I.label
                }
              )
            ] }),
            /* @__PURE__ */ C.jsx("p", { className: "mvu-subtitle", children: n.hostLabel })
          ] }),
          /* @__PURE__ */ C.jsxs("div", { className: "mvu-header-actions", children: [
            N && n.onRetryFailed ? /* @__PURE__ */ C.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                "data-mvu-retry-badge": "true",
                onClick: () => {
                  var P;
                  return (P = n.onRetryFailed) == null ? void 0 : P.call(n, M);
                },
                children: "重试"
              }
            ) : null,
            /* @__PURE__ */ C.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm",
                "data-mvu-collapse": "true",
                onClick: () => T(!1),
                children: "收起控制台"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ C.jsx(
          XE,
          {
            summary: n.stageSummary ?? "等待状态初始化…",
            ...n.stageCues ? { cues: n.stageCues } : {},
            ...n.budgetWarning !== void 0 ? { budgetWarning: n.budgetWarning } : {},
            ...n.walNotice !== void 0 ? { walNotice: n.walNotice } : {}
          }
        ),
        E.length > 0 && _ ? /* @__PURE__ */ C.jsx("div", { className: "mvu-stage-cviews", "data-mvu-stage-custom-views": "true", children: E.map((P) => /* @__PURE__ */ C.jsx(of, { renderer: P, bridge: _(P) }, P.id)) }) : null,
        n.stagedDraft ? /* @__PURE__ */ C.jsx(
          YE,
          {
            stagedDraft: n.stagedDraft,
            ...n.onDiscardStagedDraft ? { onDiscard: n.onDiscardStagedDraft } : {}
          }
        ) : null,
        /* @__PURE__ */ C.jsx("div", { className: "mvu-console-body", "data-mvu-console-body": "true", children: /* @__PURE__ */ C.jsx(
          WE,
          {
            open: !0,
            inline: !0,
            onClose: () => T(!1),
            ...n.pluginSummaries ? { pluginSummaries: n.pluginSummaries } : {},
            ...n.circuitStates ? { circuitStates: n.circuitStates } : {},
            ...n.onResetCircuit ? { onResetCircuit: n.onResetCircuit } : {},
            ...n.diagnostics ? { diagnostics: n.diagnostics } : {},
            ...n.onClearDiagnostics ? { onClearDiagnostics: n.onClearDiagnostics } : {},
            ...n.walNotice !== void 0 ? { walNotice: n.walNotice } : {},
            externalKeyboardEnterSend: r,
            onToggleExternalKeyboardEnterSend: u,
            ...n.declarativePanels ? { declarativePanels: n.declarativePanels } : {},
            ...n.onDispatchAction ? { onDispatchAction: n.onDispatchAction } : {},
            ...n.modules ? { modules: n.modules } : {},
            ...n.onToggleModule ? { onToggleModule: n.onToggleModule } : {},
            ...n.realms ? { realms: n.realms } : {},
            ...n.activeRealmId !== void 0 ? { activeRealmId: n.activeRealmId } : {},
            ...n.onSwitchRealm ? { onSwitchRealm: n.onSwitchRealm } : {},
            ...n.onCreateRealm ? { onCreateRealm: n.onCreateRealm } : {},
            theme: h,
            onThemeChange: y,
            ...S.length > 0 ? { drawerCustomViews: S } : {},
            ...n.createCustomViewBridge ? { createCustomViewBridge: n.createCustomViewBridge } : {},
            ...n.subApiProfiles ? { subApiProfiles: n.subApiProfiles } : {},
            ...n.subApiProfileId !== void 0 ? { subApiProfileId: n.subApiProfileId } : {},
            ...n.onSelectSubApiProfile ? { onSelectSubApiProfile: n.onSelectSubApiProfile } : {},
            ...n.paintApiProfileId !== void 0 ? { paintApiProfileId: n.paintApiProfileId } : {},
            ...n.onSelectPaintApiProfile ? { onSelectPaintApiProfile: n.onSelectPaintApiProfile } : {},
            ...n.includePluginGmPrompts !== void 0 ? { includePluginGmPrompts: n.includePluginGmPrompts } : {},
            ...n.onToggleIncludePluginGmPrompts ? { onToggleIncludePluginGmPrompts: n.onToggleIncludePluginGmPrompts } : {},
            ...n.subApiPromptPacks ? { subApiPromptPacks: n.subApiPromptPacks } : {},
            ...n.subApiPromptOverrides ? { subApiPromptOverrides: n.subApiPromptOverrides } : {},
            ...n.onUpdatePromptOverride ? { onUpdatePromptOverride: n.onUpdatePromptOverride } : {},
            ...n.onResetPromptOverride ? { onResetPromptOverride: n.onResetPromptOverride } : {},
            ...n.subApiCustomPrompts ? { subApiCustomPrompts: n.subApiCustomPrompts } : {},
            ...n.onChangeSubApiCustomPrompts ? { onChangeSubApiCustomPrompts: n.onChangeSubApiCustomPrompts } : {},
            ...n.subApiExtraNote !== void 0 ? { subApiExtraNote: n.subApiExtraNote } : {},
            ...n.onChangeSubApiExtraNote ? { onChangeSubApiExtraNote: n.onChangeSubApiExtraNote } : {},
            ...n.onRecompileCurrentFloor ? { onRecompileCurrentFloor: n.onRecompileCurrentFloor } : {},
            ...n.hd2dStageStatus ? { hd2dStageStatus: n.hd2dStageStatus } : {},
            ...n.studioPaintStatus ? { studioPaintStatus: n.studioPaintStatus } : {},
            ...n.visualNotice !== void 0 ? { visualNotice: n.visualNotice } : {},
            ...n.onLoadHd2dStage ? { onLoadHd2dStage: n.onLoadHd2dStage } : {},
            ...n.onLoadStudioPaint ? { onLoadStudioPaint: n.onLoadStudioPaint } : {},
            ...n.stateSnapshot !== void 0 ? { stateSnapshot: n.stateSnapshot } : {},
            ...n.worldbookStatus !== void 0 ? { worldbookStatus: n.worldbookStatus } : {},
            ...n.credentialNotice !== void 0 ? { credentialNotice: n.credentialNotice } : {}
          }
        ) })
      ]
    }
  ) : /* @__PURE__ */ C.jsxs(
    "button",
    {
      type: "button",
      className: "mvu-fab",
      "data-mvu-fab": "true",
      "data-mvu-theme": h,
      "aria-label": "Open MVU Core Studio",
      onClick: () => T(!0),
      children: [
        /* @__PURE__ */ C.jsx("span", { className: $ }),
        /* @__PURE__ */ C.jsx("span", { children: "MVU" })
      ]
    }
  );
  return /* @__PURE__ */ C.jsxs(C.Fragment, { children: [
    /* @__PURE__ */ C.jsx(r_, { fallbackTitle: "MVU Core Studio Render Error", onError: b, children: D }),
    /* @__PURE__ */ C.jsx(
      c_,
      {
        ...n.showAcceptanceHud !== void 0 ? { enabled: n.showAcceptanceHud } : {},
        errorCount: m
      }
    )
  ] });
}
function x_(n, i) {
  const o = document.createElement("div");
  o.id = "mvu-core-studio-shadow-host", o.setAttribute("data-mvu-shadow-host", "true"), n.appendChild(o);
  const r = o.attachShadow({ mode: "open" }), u = document.createElement("style");
  u.textContent = v_, r.appendChild(u);
  const d = document.createElement("div");
  d.setAttribute("data-mvu-root", "true"), r.appendChild(d);
  const f = (b) => {
    b.stopPropagation();
  };
  o.addEventListener("keydown", f, !1), o.addEventListener("keyup", f, !1), o.addEventListener("keypress", f, !1);
  let m = {
    setExpanded: () => {
    },
    clearMarkdownCache: () => {
    }
  }, g = { ...i };
  const p = K0.createRoot(d), h = () => {
    p.render(
      /* @__PURE__ */ C.jsx(
        b_,
        {
          ...g,
          registerController: (b) => {
            m = b;
          }
        }
      )
    );
  };
  h();
  let y = !1;
  return {
    hostElement: o,
    shadowRoot: r,
    setExpanded(b) {
      y || m.setExpanded(b);
    },
    update(b) {
      y || (g = { ...g, ...b }, h());
    },
    dispose() {
      y || (y = !0, m.clearMarkdownCache(), o.removeEventListener("keydown", f, !1), o.removeEventListener("keyup", f, !1), o.removeEventListener("keypress", f, !1), p.unmount(), o.remove());
    }
  };
}
const S_ = "neutral-card-stage-v1";
function C_(n) {
  const i = n.tags && n.tags.length > 0 ? `[${n.tags.join("/")}]` : `[${n.type}]`, o = n.actors.length > 0 ? n.actors.join(",") : "scene", r = Object.entries(n.deltas).map(([u, d]) => `${u}=${String(d)}`).join(" ");
  return `${i} ${o}${r ? ` (${r})` : ""}`;
}
function Q0(n = 12) {
  const i = Math.max(1, n);
  let o = null;
  const r = [];
  let u = 0;
  return {
    id: S_,
    name: "Neutral Card Stage (V1)",
    socketVersion: p1,
    capabilities: {
      supportsCues: !0,
      supportsThemes: !1,
      supportsAnimatedTransitions: !1
    },
    onFrame(d) {
      o = d;
    },
    onCues(d, f) {
      for (const m of d)
        u++, r.push({
          seq: u,
          worldId: f.worldId,
          cue: m,
          headline: C_(m)
        });
      r.length > i && r.splice(0, r.length - i);
    },
    reset() {
      o = null, r.length = 0;
    },
    dispose() {
      o = null, r.length = 0;
    },
    getLatestFrame: () => o,
    getCueLog: () => [...r]
  };
}
function A_(n = Q0()) {
  const i = /* @__PURE__ */ new Map();
  i.set(n.id, n);
  let o = n.id;
  const r = () => i.get(o) ?? n;
  return {
    register(u) {
      i.set(u.id, u);
    },
    setActive(u) {
      return i.has(u) ? (o = u, !0) : !1;
    },
    getActive: r,
    listIds() {
      return [...i.keys()];
    },
    dispatchFrame(u) {
      var d, f;
      try {
        (f = (d = r()).onFrame) == null || f.call(d, u);
      } catch {
      }
    },
    dispatchCues(u, d) {
      var f, m;
      if (u.length !== 0)
        try {
          (m = (f = r()).onCues) == null || m.call(f, u, d);
        } catch {
        }
    },
    resetActive() {
      var u, d;
      try {
        (d = (u = r()).reset) == null || d.call(u);
      } catch {
      }
    },
    disposeAll() {
      var u;
      for (const d of i.values())
        try {
          (u = d.dispose) == null || u.call(d);
        } catch {
        }
      i.clear();
    }
  };
}
const E_ = "masic-v810";
function __() {
  return {
    id: E_,
    name: "Masic v8.1.0 D20 RPG Preset",
    description: "Complete Masic v8.1.0 ruleset bundle: mvu-base, d20-combat, items-economy, atlas, memory-codex, Atlas Canvas view, verbatim prompt packs, and DSL routes.",
    registerDefaultPlugins: (n) => {
      n(GS());
    },
    registerPackPlugins: (n) => {
      n(YA()), n(hC()), n(LC()), n($S()), n(CA());
    },
    createCustomViews: () => [lE()],
    mainGmPromptPacks: [lA],
    subApiPromptPacks: [iA],
    createDslRoutes: () => JC(),
    translateInitSeed: iE,
    buildWorldbookSyncEntries: mE,
    createStageProjectionAdapter: fE
  };
}
const N_ = {
  lang: void 0,
  message: void 0,
  abortEarly: void 0,
  abortPipeEarly: void 0
};
// @__NO_SIDE_EFFECTS__
function Z0(n) {
  return N_;
}
let Id;
// @__NO_SIDE_EFFECTS__
function T_(n) {
  return Id == null ? void 0 : Id.get(n);
}
let Pd;
// @__NO_SIDE_EFFECTS__
function M_(n) {
  return Pd == null ? void 0 : Pd.get(n);
}
let qd;
// @__NO_SIDE_EFFECTS__
function k_(n, i) {
  var o;
  return (o = qd == null ? void 0 : qd.get(n)) == null ? void 0 : o.get(i);
}
// @__NO_SIDE_EFFECTS__
function w_(n) {
  var o, r;
  const i = typeof n;
  return i === "string" ? `"${n}"` : i === "number" || i === "bigint" || i === "boolean" ? `${n}` : i === "object" || i === "function" ? (n && ((r = (o = Object.getPrototypeOf(n)) == null ? void 0 : o.constructor) == null ? void 0 : r.name)) ?? "null" : i;
}
function Ai(n, i, o, r, u) {
  const d = u && "input" in u ? u.input : o.value, f = (u == null ? void 0 : u.expected) ?? n.expects ?? null, m = (u == null ? void 0 : u.received) ?? /* @__PURE__ */ w_(d), g = {
    kind: n.kind,
    type: n.type,
    input: d,
    expected: f,
    received: m,
    message: `Invalid ${i}: ${f ? `Expected ${f} but r` : "R"}eceived ${m}`,
    requirement: n.requirement,
    path: u == null ? void 0 : u.path,
    issues: u == null ? void 0 : u.issues,
    lang: r.lang,
    abortEarly: r.abortEarly,
    abortPipeEarly: r.abortPipeEarly
  }, p = n.kind === "schema", h = (u == null ? void 0 : u.message) ?? n.message ?? /* @__PURE__ */ k_(n.reference, g.lang) ?? (p ? /* @__PURE__ */ M_(g.lang) : null) ?? r.message ?? /* @__PURE__ */ T_(g.lang);
  h !== void 0 && (g.message = typeof h == "function" ? h(g) : h), p && (o.typed = !1), o.issues ? o.issues.push(g) : o.issues = [g];
}
// @__NO_SIDE_EFFECTS__
function D_(n, i) {
  return Object.prototype.hasOwnProperty.call(n, i) && i !== "__proto__" && i !== "prototype" && i !== "constructor";
}
function Io(n) {
  return n["~standard"] = {
    version: 1,
    vendor: "valibot",
    validate: (i) => n["~run"]({ value: i }, /* @__PURE__ */ Z0())
  }, n;
}
// @__NO_SIDE_EFFECTS__
function W0(n, i) {
  return {
    kind: "validation",
    type: "max_length",
    reference: W0,
    async: !1,
    expects: `<=${n}`,
    requirement: n,
    message: i,
    "~run"(o, r) {
      return o.typed && o.value.length > this.requirement && Ai(this, "length", o, r, { received: `${o.value.length}` }), o;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function J0(n, i) {
  return {
    kind: "validation",
    type: "min_length",
    reference: J0,
    async: !1,
    expects: `>=${n}`,
    requirement: n,
    message: i,
    "~run"(o, r) {
      return o.typed && o.value.length < this.requirement && Ai(this, "length", o, r, { received: `${o.value.length}` }), o;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function O_(n, i, o) {
  return typeof n.fallback == "function" ? n.fallback(i, o) : n.fallback;
}
// @__NO_SIDE_EFFECTS__
function R_(n, i, o) {
  return typeof n.default == "function" ? n.default(i, o) : n.default;
}
// @__NO_SIDE_EFFECTS__
function ey(n, i) {
  return Io({
    kind: "schema",
    type: "object",
    reference: ey,
    expects: "Object",
    async: !1,
    entries: n,
    message: i,
    "~run"(o, r) {
      var d;
      const u = o.value;
      if (u && typeof u == "object") {
        o.typed = !0, o.value = {};
        for (const f in this.entries) {
          const m = this.entries[f], g = f in u;
          if (g || (m.type === "exact_optional" || m.type === "optional" || m.type === "nullish") && m.default !== void 0) {
            const p = g ? u[f] : /* @__PURE__ */ R_(m), h = m["~run"]({ value: p }, r);
            if (h.issues) {
              const y = {
                type: "object",
                origin: "value",
                input: u,
                key: f,
                value: p
              };
              for (const b of h.issues)
                b.path ? b.path.unshift(y) : b.path = [y], (d = o.issues) == null || d.push(b);
              if (o.issues || (o.issues = h.issues), r.abortEarly) {
                o.typed = !1;
                break;
              }
            }
            h.typed || (o.typed = !1), o.value[f] = h.value;
          } else if (m.fallback !== void 0) o.value[f] = /* @__PURE__ */ O_(m);
          else if (m.type !== "exact_optional" && m.type !== "optional" && m.type !== "nullish" && (Ai(this, "key", o, r, {
            input: void 0,
            expected: `"${f}"`,
            path: [{
              type: "object",
              origin: "key",
              input: u,
              key: f,
              value: u[f]
            }]
          }), r.abortEarly))
            break;
        }
      } else Ai(this, "type", o, r);
      return o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function ty(n, i, o) {
  return Io({
    kind: "schema",
    type: "record",
    reference: ty,
    expects: "Object",
    async: !1,
    key: n,
    value: i,
    message: o,
    "~run"(r, u) {
      var f, m;
      const d = r.value;
      if (d && typeof d == "object") {
        r.typed = !0, r.value = {};
        for (const g in d) if (/* @__PURE__ */ D_(d, g)) {
          const p = d[g], h = this.key["~run"]({ value: g }, u);
          if (h.issues) {
            const b = {
              type: "object",
              origin: "key",
              input: d,
              key: g,
              value: p
            };
            for (const x of h.issues)
              x.path = [b], (f = r.issues) == null || f.push(x);
            if (r.issues || (r.issues = h.issues), u.abortEarly) {
              r.typed = !1;
              break;
            }
          }
          const y = this.value["~run"]({ value: p }, u);
          if (y.issues) {
            const b = {
              type: "object",
              origin: "value",
              input: d,
              key: g,
              value: p
            };
            for (const x of y.issues)
              x.path ? x.path.unshift(b) : x.path = [b], (m = r.issues) == null || m.push(x);
            if (r.issues || (r.issues = y.issues), u.abortEarly) {
              r.typed = !1;
              break;
            }
          }
          (!h.typed || !y.typed) && (r.typed = !1), h.typed && (r.value[h.value] = y.value);
        }
      } else Ai(this, "type", r, u);
      return r;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function ny(n) {
  return Io({
    kind: "schema",
    type: "string",
    reference: ny,
    expects: "string",
    async: !1,
    message: n,
    "~run"(i, o) {
      return typeof i.value == "string" ? i.typed = !0 : Ai(this, "type", i, o), i;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function ay() {
  return Io({
    kind: "schema",
    type: "unknown",
    reference: ay,
    expects: "unknown",
    async: !1,
    "~run"(n) {
      return n.typed = !0, n;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function j_(...n) {
  return Io({
    ...n[0],
    pipe: n,
    "~run"(i, o) {
      for (const r of n) if (r.kind !== "metadata") {
        if (i.issues && (r.kind === "schema" || r.kind === "transformation")) {
          i.typed = !1;
          break;
        }
        (!i.issues || !o.abortEarly && !o.abortPipeEarly) && (i = r["~run"](i, o));
      }
      return i;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function U_(n, i, o) {
  const r = n["~run"]({ value: i }, /* @__PURE__ */ Z0());
  return {
    typed: r.typed,
    success: !r.issues,
    output: r.value,
    issues: r.issues
  };
}
const Es = /<UpdateVariable\b[^>]*>([\s\S]*?)<\/UpdateVariable>/gi;
function z_(n) {
  Es.lastIndex = 0;
  let i = null, o = Es.exec(n);
  for (; o !== null; )
    i = o[1] ?? "", o = Es.exec(n);
  return Es.lastIndex = 0, i === null ? { found: !1, block: "" } : { found: !0, block: i.trim() };
}
function $a(n) {
  const i = n.trim();
  if (i.length < 2) return null;
  const o = i[0];
  return o !== "'" && o !== '"' || i[i.length - 1] !== o ? null : i.slice(1, -1);
}
function $_(n) {
  const i = [];
  let o = "", r = null, u = 0;
  for (let d = 0; d < n.length; d++) {
    const f = n[d] ?? "";
    if (r !== null) {
      o += f, f === "\\" && d + 1 < n.length ? (d++, o += n[d] ?? "") : f === r && (r = null);
      continue;
    }
    if (f === "'" || f === '"') {
      r = f, o += f;
      continue;
    }
    if (f === "{" || f === "[" || f === "(") {
      u++, o += f;
      continue;
    }
    if (f === "}" || f === "]" || f === ")") {
      u = Math.max(0, u - 1), o += f;
      continue;
    }
    if (f === "," && u === 0) {
      i.push(o.trim()), o = "";
      continue;
    }
    o += f;
  }
  return o.trim().length > 0 && i.push(o.trim()), i;
}
function L_(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function qv(n) {
  const i = n.trim();
  if (!i.startsWith("{") || !i.endsWith("}"))
    return null;
  let o = "", r = 0;
  for (; r < i.length; ) {
    const u = i[r] ?? "";
    if (u === '"') {
      for (o += u, r++; r < i.length; ) {
        const d = i[r] ?? "";
        if (o += d, r++, d === "\\" && r < i.length)
          o += i[r] ?? "", r++;
        else if (d === '"')
          break;
      }
      continue;
    }
    if (u === "'") {
      for (o += '"', r++; r < i.length; ) {
        const d = i[r] ?? "";
        if (d === "\\" && r + 1 < i.length) {
          const f = i[r + 1] ?? "";
          o += f === "'" ? "'" : `\\${f}`, r += 2;
          continue;
        }
        if (d === '"') {
          o += '\\"', r++;
          continue;
        }
        if (d === "'") {
          o += '"', r++;
          break;
        }
        o += d, r++;
      }
      continue;
    }
    o += u, r++;
  }
  try {
    const u = JSON.parse(o);
    if (L_(u))
      return u;
  } catch {
    return null;
  }
  return null;
}
function H_(n) {
  const i = [], o = /_\.([a-zA-Z][a-zA-Z0-9_]{0,31})\s*\(/g;
  let r = 0;
  for (; r < n.length; ) {
    o.lastIndex = r;
    const u = o.exec(n);
    if (!u) break;
    const d = u[1] ?? "", f = o.lastIndex;
    let m = f, g = 1, p = null;
    for (; m < n.length && g > 0; ) {
      const h = n[m] ?? "";
      if (p !== null) {
        if (h === "\\" && m + 1 < n.length) {
          m += 2;
          continue;
        }
        h === p && (p = null);
      } else h === "'" || h === '"' ? p = h : h === "(" ? g++ : h === ")" && g--;
      m++;
    }
    if (g === 0)
      i.push({ method: d, argStr: n.slice(f, m - 1) }), r = m;
    else
      break;
  }
  return i;
}
function B_(n) {
  const { found: i, block: o } = z_(n);
  if (!i)
    return { found: !1, rawBlock: "", calls: [] };
  if (o.length === 0)
    return { found: !0, rawBlock: "", calls: [] };
  const r = [];
  for (const { method: u, argStr: d } of H_(o)) {
    const f = $_(d);
    if (u === "set" && f.length >= 2) {
      const m = $a(f[0] ?? ""), g = (f[1] ?? "").trim();
      if (m)
        if (g.startsWith("{") && g.endsWith("}")) {
          const p = qv(g);
          p && r.push({ method: "set", path: m, value: p });
        } else {
          const p = $a(g);
          if (p !== null)
            r.push({ method: "set", path: m, value: p });
          else {
            const h = Number(g);
            Number.isFinite(h) && r.push({ method: "set", path: m, value: h });
          }
        }
    } else if (u === "add" && f.length >= 2) {
      const m = $a(f[0] ?? ""), g = Number(f[1] ?? "");
      m && Number.isFinite(g) && r.push({ method: "add", path: m, delta: g });
    } else if (u === "unset" && f.length >= 1) {
      const m = $a(f[0] ?? "");
      m && r.push({ method: "unset", path: m });
    } else if (u === "dmg" && f.length >= 1) {
      const m = Number(f[0] ?? ""), g = (f[1] ?? "").trim() === "true";
      Number.isFinite(m) && m >= 0 && r.push({ method: "dmg", amount: m, bypassShield: g });
    } else if (u === "heal" && f.length >= 1) {
      const m = Number(f[0] ?? "");
      Number.isFinite(m) && m >= 0 && r.push({ method: "heal", amount: m });
    } else if (u === "rest" && f.length >= 1) {
      const m = $a(f[0] ?? "");
      if (m === "short" || m === "long") {
        const g = f[1] !== void 0 ? Number(f[1]) : Number.NaN;
        r.push({
          method: "rest",
          mode: m,
          ...Number.isFinite(g) ? { roll: g } : {}
        });
      }
    } else if (u === "lore" && f.length >= 2) {
      const m = $a(f[0] ?? ""), g = $a(f[1] ?? "");
      m && g && r.push({ method: "lore", name: m, text: g });
    } else if (u !== "set" && u !== "add" && u !== "unset" && u !== "dmg" && u !== "heal" && u !== "rest" && u !== "lore") {
      const m = [];
      for (const g of f) {
        const p = g.trim();
        if (p === "true")
          m.push(!0);
        else if (p === "false")
          m.push(!1);
        else if (p.startsWith("{") && p.endsWith("}")) {
          const h = qv(p);
          h && m.push(h);
        } else {
          const h = $a(p);
          if (h !== null)
            m.push(h);
          else {
            const y = Number(p);
            Number.isFinite(y) && m.push(y);
          }
        }
      }
      r.push({ method: "custom", customMethod: u, args: m });
    }
  }
  return { found: !0, rawBlock: o, calls: r };
}
function Vv(n, i, o) {
  const r = n[i] ?? {};
  n[i] = { ...r, ...o };
}
function I_(n) {
  switch (n.method) {
    case "set":
      return { method: "set", path: n.path, args: [n.value] };
    case "add":
      return { method: "add", path: n.path, args: [n.delta] };
    case "unset":
      return { method: "unset", path: n.path, args: [] };
    case "dmg":
      return { method: "dmg", args: [n.amount, n.bypassShield] };
    case "heal":
      return { method: "heal", args: [n.amount] };
    case "rest":
      return {
        method: "rest",
        args: n.roll !== void 0 ? [n.mode, n.roll] : [n.mode]
      };
    case "lore":
      return { method: "lore", args: [n.name, n.text] };
    case "custom":
      return { method: n.customMethod, args: n.args };
  }
}
function P_(n, i) {
  var g, p, h;
  const o = B_(n);
  if (!o.found)
    return { found: !1, rawBlock: "", deltas: {} };
  const r = i ?? [], u = {};
  if (r.length === 0)
    return { found: !0, rawBlock: o.rawBlock, deltas: u };
  const d = r.filter((y) => !y.compileBatch), f = r.filter((y) => typeof y.compileBatch == "function"), m = [];
  for (const y of o.calls) {
    const b = I_(y);
    let x = !1;
    for (const E of d) {
      const S = (g = E.methods) == null ? void 0 : g.includes(b.method), _ = b.path, z = _ !== void 0 && ((p = E.pathPrefixes) == null ? void 0 : p.some((N) => _.startsWith(N)));
      if (!S && !z)
        continue;
      const I = E.translate(b);
      I && Object.keys(I).length > 0 && (Vv(u, E.pluginId, I), x = !0);
    }
    x || m.push(b);
  }
  if (f.length > 0 && m.length > 0)
    for (const y of f) {
      const b = (h = y.compileBatch) == null ? void 0 : h.call(y, m);
      b && Object.keys(b).length > 0 && Vv(u, y.pluginId, b);
    }
  return { found: !0, rawBlock: o.rawBlock, deltas: u };
}
function q_(n) {
  if (typeof n != "string")
    return "";
  let i = n.replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, "");
  const o = /<\/think>/gi;
  let r = -1;
  for (let d = o.exec(i); d !== null; d = o.exec(i))
    r = d.index + d[0].length;
  r >= 0 && (i = i.slice(r));
  const u = i.search(/<think\b[^>]*>/i);
  return u >= 0 && (i = i.slice(0, u)), i.trim();
}
function V_(n) {
  var r;
  const i = [], o = /```(?:json|JSON)?[ \t]*\r?\n([\s\S]*?)```/g;
  for (let u = o.exec(n); u !== null; u = o.exec(n)) {
    const d = (r = u[1]) == null ? void 0 : r.trim();
    d && d.length > 0 && i.push(d);
  }
  return i;
}
function G_(n) {
  const i = [];
  let o = !1, r = !1, u = 0, d = -1;
  for (let f = 0; f < n.length; f++) {
    const m = n.charAt(f);
    if (o) {
      r ? r = !1 : m === "\\" ? r = !0 : m === '"' && (o = !1);
      continue;
    }
    if (m === '"') {
      u > 0 && (o = !0);
      continue;
    }
    if (m === "{") {
      u === 0 && (d = f), u++;
      continue;
    }
    m === "}" && u > 0 && (u--, u === 0 && d >= 0 && (i.push(n.slice(d, f + 1)), d = -1));
  }
  return i;
}
const F_ = /* @__PURE__ */ ey({
  deltas: /* @__PURE__ */ ty(/* @__PURE__ */ j_(/* @__PURE__ */ ny(), /* @__PURE__ */ J0(1), /* @__PURE__ */ W0(64)), /* @__PURE__ */ ay())
});
function Y_(n) {
  const i = /* @__PURE__ */ U_(F_, n);
  return i.success ? { ok: !0, data: i.output } : { ok: !1, reason: i.issues.map((r) => r.message).join("; ") || "Invalid sub-API envelope" };
}
function Gv(n, i) {
  var f;
  let o;
  try {
    o = JSON.parse(n);
  } catch (m) {
    return { ok: !1, code: "ENVELOPE_INVALID", reason: `JSON parse failed: ${m instanceof Error ? m.message : "JSON parse error"}` };
  }
  const r = Y_(o);
  if (!r.ok)
    return { ok: !1, code: "ENVELOPE_INVALID", reason: r.reason };
  const u = {}, d = [];
  for (const [m, g] of Object.entries(r.data.deltas)) {
    const p = i.get(m);
    if (!p)
      continue;
    const h = p.extractionSpec.validate(g);
    if (!h.ok) {
      if (((f = p.manifest) == null ? void 0 : f.criticality) === "optional") {
        d.push({
          pluginId: m,
          reason: `Optional plugin '${m}' delta invalid: ${h.reason}`
        });
        continue;
      }
      return {
        ok: !1,
        code: "PLUGIN_SCHEMA_INVALID",
        reason: `Plugin '${m}' delta invalid: ${h.reason}`
      };
    }
    u[m] = h.value;
  }
  return { ok: !0, deltas: u, optionalPluginErrors: d };
}
function X_(n, i, o) {
  var E;
  const r = q_(n);
  if (r.length === 0)
    return {
      ok: !1,
      code: "EMPTY_RESPONSE",
      reason: "Sub-API reply is empty after stripping <think> tags",
      strippedText: r,
      candidateCount: 0
    };
  const u = /* @__PURE__ */ new Map();
  for (const S of i)
    u.set(S.id, S);
  let d = 0;
  const f = (S, _) => {
    let z = null;
    for (let I = S.length - 1; I >= 0; I--) {
      const N = S[I];
      if (!N) continue;
      d++;
      const M = Gv(N, u);
      if (M.ok)
        return {
          hit: {
            ok: !0,
            stage: _,
            matchedSlice: N,
            deltas: M.deltas,
            candidateCount: d,
            optionalPluginErrors: M.optionalPluginErrors
          }
        };
      (!z || M.code === "PLUGIN_SCHEMA_INVALID") && (z = { code: M.code, reason: M.reason });
    }
    return { hit: null, error: z };
  }, m = V_(r), g = f(m, "fence");
  if (g.hit)
    return g.hit;
  const p = G_(r), h = f(p, "balanced_brace");
  if (h.hit)
    return h.hit;
  const y = [];
  for (const S of i)
    S.dslRoute && y.push(S.dslRoute);
  o && y.push(...o);
  const b = P_(r, y);
  if (b.found) {
    d++;
    const S = JSON.stringify({ deltas: b.deltas }), _ = Gv(S, u);
    return _.ok ? {
      ok: !0,
      stage: "update_variable_dsl",
      matchedSlice: b.rawBlock,
      deltas: _.deltas,
      candidateCount: d,
      optionalPluginErrors: _.optionalPluginErrors
    } : {
      ok: !1,
      code: _.code,
      reason: _.reason,
      strippedText: r,
      candidateCount: d
    };
  }
  if (d === 0)
    return {
      ok: !1,
      code: "NO_JSON_CANDIDATE",
      reason: "No fenced JSON block or balanced {...} object found in sub-API reply",
      strippedText: r,
      candidateCount: 0
    };
  const x = ((E = g.error) == null ? void 0 : E.code) === "PLUGIN_SCHEMA_INVALID" ? g.error : h.error ?? g.error;
  return {
    ok: !1,
    code: x ? x.code : "ENVELOPE_INVALID",
    reason: x ? x.reason : "All JSON candidates failed validation",
    strippedText: r,
    candidateCount: d
  };
}
const K_ = 2e3, Q_ = 4e3;
function ly(n) {
  var r, u;
  const i = [], o = [];
  for (const d of n) {
    const f = d.enabled !== !1 && ((r = d.manifest) == null ? void 0 : r.defaultEnabled) !== !1 ? !0 : d.enabled === !0, m = ((u = d.manifest) == null ? void 0 : u.extractionMode) === "none";
    if (!f || m) {
      o.push(d.id);
      continue;
    }
    i.push(d);
  }
  return i.sort((d, f) => {
    var p, h;
    const m = typeof ((p = d.manifest) == null ? void 0 : p.order) == "number" && Number.isFinite(d.manifest.order) ? Math.floor(d.manifest.order) : Fd, g = typeof ((h = f.manifest) == null ? void 0 : h.order) == "number" && Number.isFinite(f.manifest.order) ? Math.floor(f.manifest.order) : Fd;
    return m !== g ? m - g : d.id < f.id ? -1 : d.id > f.id ? 1 : 0;
  }), { extractable: i, skippedIds: o };
}
function Fv(n, i, o) {
  const r = n.trim();
  if (r.length <= i)
    return { value: r, truncated: !1 };
  const u = "...[truncated]...", d = Math.max(0, i - u.length);
  return d === 0 ? { value: r.slice(0, i), truncated: !0 } : o ? {
    value: `${u}${r.slice(r.length - d)}`,
    truncated: !0
  } : {
    value: `${r.slice(0, d)}${u}`,
    truncated: !0
  };
}
function _s(n, i) {
  if (!n || n.length === 0)
    return [];
  const o = [];
  for (const r of n)
    if (r.enabled && r.slot === i) {
      const u = r.content.trim();
      u.length > 0 && o.push(u);
    }
  return o;
}
function Ns(n, i, o, r) {
  if (!n || n.length === 0)
    return { texts: [], hasCharter: !1 };
  const u = [];
  for (const d of n)
    for (const f of d.sections) {
      if (f.target !== "sub_api" || (f.slot ?? "slot1_head") !== r || f.linkedPluginId && !o.has(f.linkedPluginId))
        continue;
      const g = ff(f, i);
      if (!g.enabled) continue;
      const p = g.content.trim();
      p && u.push({
        order: f.order,
        id: f.id,
        content: p,
        isCharter: f.role === "charter"
      });
    }
  return u.sort((d, f) => d.order !== f.order ? d.order - f.order : d.id < f.id ? -1 : d.id > f.id ? 1 : 0), {
    texts: u.map((d) => d.content),
    hasCharter: u.some((d) => d.isCharter)
  };
}
function Z_(n) {
  var W, ne, te, J, j, U, F;
  const i = Math.max(
    128,
    n.maxAncestorSummaryChars ?? K_
  ), o = Math.max(256, n.maxStoryChars ?? Q_), r = Fv(n.ancestorSummary, i, !1), u = Fv(n.latestStory, o, !0), { extractable: d, skippedIds: f } = ly(n.plugins), m = d.map((H) => H.id), g = new Set(m), p = d.map((H) => {
    var ie;
    const w = Object.entries(H.extractionSpec.collectionCaps).map(([de, k]) => `${de}<=${k}`).join(", "), V = w.length > 0 ? ` [caps: ${w}]` : "", O = ((ie = H.manifest) == null ? void 0 : ie.criticality) === "optional" ? " (optional)" : "";
    return `- "${H.id}"${O}: ${H.extractionSpec.promptHint}${V}`;
  }), h = Ns(
    n.promptPacks,
    n.promptOverrides,
    g,
    "slot1_head"
  ), y = Ns(
    n.promptPacks,
    n.promptOverrides,
    g,
    "slot2_after_dsl"
  ), b = Ns(
    n.promptPacks,
    n.promptOverrides,
    g,
    "slot3_before_scene"
  ), x = Ns(
    n.promptPacks,
    n.promptOverrides,
    g,
    "slot4_tail"
  ), E = [];
  E.push(..._s(n.customPrompts, "slot1_head"));
  const S = ((W = n.charterPrompt) == null ? void 0 : W.trim()) ?? "";
  S.length > 0 && E.push(S), E.push(...h.texts), S.length === 0 && !h.hasCharter ? E.push(
    [
      "You are a deterministic RPG state extractor.",
      'Output ONLY a single valid JSON object matching: {"deltas": { "<pluginId>": { ... } }}.',
      "Do not include prose, explanations, or markdown outside the JSON object.",
      "Only emit finite numbers within declared bounds and respect collection caps.",
      "Active plugin extraction specs:",
      ...p
    ].join(`
`)
  ) : p.length > 0 && E.push(["Active plugin extraction specs:", ...p].join(`
`));
  const _ = ((ne = n.anomalyPatchPrompt) == null ? void 0 : ne.trim()) ?? "";
  _.length > 0 && E.push(_), E.push(...y.texts);
  const z = ((te = n.extraNote) == null ? void 0 : te.trim()) ?? "";
  z.length > 0 && E.push(`<user_custom_compiler_note>
${z}
</user_custom_compiler_note>`), E.push(..._s(n.customPrompts, "slot2_after_dsl"));
  const I = E.join(`

`), N = [];
  N.push(...b.texts), N.push(..._s(n.customPrompts, "slot3_before_scene"));
  const M = ["[ANCESTOR_STATE_SUMMARY]", r.value || "(initial state)"], T = ((J = n.userInput) == null ? void 0 : J.trim()) ?? "";
  T.length > 0 && M.push("", "[USER_INPUT]", T), M.push("", "[LATEST_STORY_FLOOR]", u.value || "(empty story)"), N.push(M.join(`
`));
  const $ = ((j = n.overrideHint) == null ? void 0 : j.trim()) ?? "";
  $.length > 0 && N.push(
    `<override_hint priority="HIGHEST">
用户已明确指定本轮人工纠偏指令，必须优先执行并覆盖正文模糊处：
${$}
</override_hint>`
  ), N.push(...x.texts);
  const D = ((U = n.tailLockPrompt) == null ? void 0 : U.trim()) ?? "";
  D.length > 0 && N.push(D), N.push(..._s(n.customPrompts, "slot4_tail"));
  const L = ((F = n.repairFeedback) == null ? void 0 : F.trim()) ?? "";
  L.length > 0 && N.push(
    `<syntax_repair_feedback>
你上一次的输出未通过结构与 Schema 校验，失败原因：${L}。
请勿解释，不要道歉，严格修正语法与字段范围后仅重新输出单个合法 JSON 对象：{"deltas": {...}} 或合法 <UpdateVariable> 指令。
</syntax_repair_feedback>`
  );
  const P = N.join(`

`), q = La(I) + La(P);
  return {
    systemPrompt: I,
    userPrompt: P,
    estimatedBytes: q,
    activePluginIds: m,
    skippedPluginIds: f,
    storyTruncated: u.truncated,
    summaryTruncated: r.truncated,
    hasOverrideHint: $.length > 0,
    hasRepairFeedback: L.length > 0
  };
}
const W_ = 20, J_ = 600;
function eN(n, i = J_) {
  return n.length <= i ? n : `${n.slice(0, i)}...(truncated ${n.length - i} chars)`;
}
function iy(n = W_) {
  const i = Math.max(1, n), o = [];
  let r = 0;
  return {
    record(u) {
      r++;
      const d = {
        ...u,
        id: `diag_${r}`,
        rawReplyPreview: eN(u.rawReplyPreview)
      };
      return o.push(d), o.length > i && o.splice(0, o.length - i), d;
    },
    list() {
      return [...o];
    },
    latest() {
      return o.length > 0 ? o[o.length - 1] ?? null : null;
    },
    clear() {
      o.length = 0;
    }
  };
}
const tN = 35e3, nN = 2, aN = 300;
function lN(n) {
  if (typeof n != "object" || n === null) return null;
  if ("status" in n) {
    const i = n.status;
    if (typeof i == "number" && Number.isFinite(i))
      return i;
  }
  return null;
}
function iN(n) {
  const i = n instanceof Error ? n.message : typeof n == "string" ? n : "Unknown sub-API error", o = i.toLowerCase(), r = lN(n);
  return n instanceof Error && n.name === "AbortError" || o.includes("abort") ? { kind: "aborted", retryable: !1, message: i } : r === 429 || o.includes("429") || o.includes("rate limit") || o.includes("too many requests") ? { kind: "rate_limited", retryable: !0, message: i } : r !== null && r >= 500 && r <= 599 || o.includes("network") || o.includes("fetch") || o.includes("econnreset") || o.includes("econnrefused") || o.includes("socket") || o.includes("temporarily unavailable") || o.includes("502") || o.includes("503") || o.includes("504") ? { kind: "network", retryable: !0, message: i } : { kind: "unknown", retryable: !1, message: i };
}
function Yv(n, i, o) {
  return o.aborted ? Promise.resolve(!1) : new Promise((r) => {
    let u = !1;
    const d = () => {
      u || (u = !0, n.clearTimeout(f), o.removeEventListener("abort", d), r(!1));
    }, f = n.setTimeout(() => {
      u || (u = !0, o.removeEventListener("abort", d), r(!0));
    }, i);
    o.addEventListener("abort", d);
  });
}
function oN(n) {
  const { scheduler: i } = n, o = n.createAbortController ?? cf, r = n.timeoutMs ?? tN, u = n.debounceMs ?? Bs, d = Math.max(0, n.maxRetries ?? nN), f = Math.max(
    10,
    n.retryBaseDelayMs ?? aN
  ), m = Math.max(0, Math.min(2, n.maxRepairAttempts ?? 0)), g = n.diagnostics ?? iy(), p = n.validateToken;
  let h = !1, y = null, b = null, x = null;
  function E(N) {
    if (h)
      return { valid: !1, kind: "aborted", reason: "Sub-API orchestrator disposed" };
    if (!N)
      return { valid: !0 };
    if (N.signal.aborted)
      return { valid: !1, kind: "aborted", reason: "Concurrency token signal aborted" };
    if (p) {
      const M = p(N);
      if (!M.valid)
        return {
          valid: !1,
          kind: M.reason === "SIGNAL_ABORTED" ? "aborted" : "token_invalidated",
          reason: `Token invalidated: ${M.reason}`
        };
    }
    return { valid: !0 };
  }
  function S(N, M, T, $, D, L) {
    return g.record({
      timestampMs: i.now(),
      ...N.token ? { floorTurnUid: N.token.floorTurnUid, swipeUid: N.token.swipeUid } : {},
      ...N.provider ? { provider: N.provider } : {},
      failureKind: M,
      reason: T,
      rawReplyPreview: $,
      attempts: D,
      elapsedMs: L
    });
  }
  async function _(N, M, T, $) {
    const D = o();
    let L = !1;
    const P = () => {
      D.abort($.reason ?? "Outer signal aborted");
    };
    $.aborted ? D.abort($.reason ?? "Outer signal aborted") : $.addEventListener("abort", P);
    let q = null;
    try {
      const W = new Promise((J) => {
        q = i.setTimeout(() => {
          L = !0, D.abort("SUBAPI_TIMEOUT"), J({ timedOut: !0 });
        }, r);
      }), ne = N({
        systemPrompt: M,
        userPrompt: T,
        signal: D.signal
      }).then((J) => ({ timedOut: !1, response: J })), te = await Promise.race([ne, W]);
      return te.timedOut || L ? (ne.catch(() => {
      }), { timedOut: !0 }) : te;
    } finally {
      q !== null && i.clearTimeout(q), $.removeEventListener("abort", P);
    }
  }
  async function z(N, M) {
    var H, w;
    const T = i.now(), { extractable: $ } = ly(N.plugins);
    if ($.length === 0)
      return {
        ok: !0,
        deltas: {},
        stage: "noop",
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0,
        channel: "noop",
        skippedNoPlugins: !0,
        optionalPluginErrors: []
      };
    const D = n.requestSubApi;
    if (!D) {
      const V = "No requestSubApi transport configured", O = S(N, "unknown", V, "", 0, i.now() - T);
      return {
        ok: !1,
        failureKind: "unknown",
        reason: V,
        floorStatusSuggestion: "sync_failed",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - T,
        diagnostic: O
      };
    }
    const L = E(N.token);
    if (!L.valid)
      return {
        ok: !1,
        failureKind: L.kind,
        reason: L.reason,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - T
      };
    if (M != null && M.aborted)
      return {
        ok: !1,
        failureKind: "token_invalidated",
        reason: "Superseded by newer request",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - T
      };
    const P = o(), q = () => P.abort("TOKEN_ABORTED"), W = () => P.abort("SUPERSEDED");
    (H = N.token) == null || H.signal.addEventListener("abort", q), M == null || M.addEventListener("abort", W);
    const ne = Math.max(
      0,
      Math.min(2, N.maxRepairAttempts ?? m)
    ), te = (V) => Z_({
      ancestorSummary: N.ancestorSummary,
      latestStory: N.latestStory,
      plugins: $,
      ...N.provider ? { provider: N.provider } : {},
      ...N.maxAncestorSummaryChars !== void 0 ? { maxAncestorSummaryChars: N.maxAncestorSummaryChars } : {},
      ...N.maxStoryChars !== void 0 ? { maxStoryChars: N.maxStoryChars } : {},
      ...N.userInput !== void 0 ? { userInput: N.userInput } : {},
      ...N.overrideHint !== void 0 ? { overrideHint: N.overrideHint } : {},
      ...N.charterPrompt !== void 0 ? { charterPrompt: N.charterPrompt } : {},
      ...N.anomalyPatchPrompt !== void 0 ? { anomalyPatchPrompt: N.anomalyPatchPrompt } : {},
      ...N.extraNote !== void 0 ? { extraNote: N.extraNote } : {},
      ...N.tailLockPrompt !== void 0 ? { tailLockPrompt: N.tailLockPrompt } : {},
      ...N.promptPacks ? { promptPacks: N.promptPacks } : {},
      ...N.promptOverrides ? { promptOverrides: N.promptOverrides } : {},
      ...N.customPrompts ? { customPrompts: N.customPrompts } : {},
      ...V !== void 0 ? { repairFeedback: V } : {}
    });
    let J = te(), j = 0, U = 0, F = 0;
    try {
      for (; ; ) {
        const V = E(N.token);
        if (!V.valid)
          return {
            ok: !1,
            failureKind: V.kind,
            reason: V.reason,
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: j,
            repairAttemptsUsed: F,
            elapsedMs: i.now() - T
          };
        if (M != null && M.aborted)
          return {
            ok: !1,
            failureKind: "token_invalidated",
            reason: "Superseded by newer request",
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: j,
            repairAttemptsUsed: F,
            elapsedMs: i.now() - T
          };
        j++;
        try {
          const O = await _(
            D,
            J.systemPrompt,
            J.userPrompt,
            P.signal
          );
          if (O.timedOut) {
            if (U < d) {
              U++;
              const me = f * 2 ** (U - 1);
              if (!await Yv(i, me, P.signal))
                return {
                  ok: !1,
                  failureKind: "aborted",
                  reason: "Aborted during retry backoff",
                  floorStatusSuggestion: "stale",
                  retryable: !1,
                  attempts: j,
                  repairAttemptsUsed: F,
                  elapsedMs: i.now() - T
                };
              continue;
            }
            const K = i.now() - T, se = `Sub-API request timed out after ${r}ms`, ue = S(N, "timeout", se, "", j, K);
            return {
              ok: !1,
              failureKind: "timeout",
              reason: se,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: j,
              repairAttemptsUsed: F,
              elapsedMs: K,
              diagnostic: ue
            };
          }
          const ie = E(N.token);
          if (!ie.valid)
            return {
              ok: !1,
              failureKind: ie.kind,
              reason: ie.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: j,
              repairAttemptsUsed: F,
              elapsedMs: i.now() - T
            };
          if (M != null && M.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded while awaiting sub-API response",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: j,
              repairAttemptsUsed: F,
              elapsedMs: i.now() - T
            };
          const de = X_(
            O.response.rawText,
            $,
            N.dslRoutes
          ), k = i.now() - T;
          if (!de.ok) {
            if (F < ne) {
              F++, J = te(de.reason);
              continue;
            }
            const K = S(
              N,
              "schema_invalid",
              de.reason,
              O.response.rawText,
              j,
              k
            );
            return {
              ok: !1,
              failureKind: "schema_invalid",
              reason: de.reason,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: j,
              repairAttemptsUsed: F,
              elapsedMs: k,
              diagnostic: K
            };
          }
          return {
            ok: !0,
            deltas: de.deltas,
            stage: de.stage,
            attempts: j,
            repairAttemptsUsed: F,
            elapsedMs: k,
            channel: O.response.channel,
            optionalPluginErrors: de.optionalPluginErrors
          };
        } catch (O) {
          const ie = E(N.token);
          if (!ie.valid)
            return {
              ok: !1,
              failureKind: ie.kind,
              reason: ie.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: j,
              repairAttemptsUsed: F,
              elapsedMs: i.now() - T
            };
          if (M != null && M.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded by newer request",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: j,
              repairAttemptsUsed: F,
              elapsedMs: i.now() - T
            };
          const de = iN(O);
          if (de.kind === "aborted")
            return {
              ok: !1,
              failureKind: "aborted",
              reason: de.message,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: j,
              repairAttemptsUsed: F,
              elapsedMs: i.now() - T
            };
          if (de.retryable && U < d) {
            U++;
            const ue = f * 2 ** (U - 1);
            if (!await Yv(i, ue, P.signal))
              return {
                ok: !1,
                failureKind: "aborted",
                reason: "Aborted during retry backoff",
                floorStatusSuggestion: "stale",
                retryable: !1,
                attempts: j,
                repairAttemptsUsed: F,
                elapsedMs: i.now() - T
              };
            continue;
          }
          const K = i.now() - T, se = S(
            N,
            de.kind,
            de.message,
            "",
            j,
            K
          );
          return {
            ok: !1,
            failureKind: de.kind,
            reason: de.message,
            floorStatusSuggestion: "sync_failed",
            retryable: !0,
            attempts: j,
            repairAttemptsUsed: F,
            elapsedMs: K,
            diagnostic: se
          };
        }
      }
    } finally {
      (w = N.token) == null || w.signal.removeEventListener("abort", q), M == null || M.removeEventListener("abort", W);
    }
  }
  function I(N = "Cancelled pending debounced sub-API request") {
    if (y !== null && (i.clearTimeout(y), y = null), b) {
      const M = b;
      b = null, M({
        ok: !1,
        failureKind: "token_invalidated",
        reason: N,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0
      });
    }
    x && (x.abort(N), x = null);
  }
  return {
    executeNow(N) {
      return z(N);
    },
    scheduleDebounced(N) {
      return I("Superseded by newer debounced swipe/request"), h ? Promise.resolve({
        ok: !1,
        failureKind: "aborted",
        reason: "Sub-API orchestrator disposed",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0
      }) : new Promise((M) => {
        b = M, y = i.setTimeout(() => {
          y = null, b = null;
          const T = o();
          x = T, z(N, T.signal).then(($) => {
            x === T && (x = null), M($);
          });
        }, u);
      });
    },
    cancelPending: I,
    getDiagnostics() {
      return g.list();
    },
    clearDiagnostics() {
      g.clear();
    },
    dispose() {
      h = !0, I("Sub-API orchestrator disposed"), g.clear();
    }
  };
}
function Df(n) {
  let i = 2166136261;
  for (let o = 0; o < n.length; o++)
    i ^= n.charCodeAt(o), i = Math.imul(i, 16777619);
  return (i >>> 0).toString(16).padStart(8, "0");
}
function Ha(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Of(n) {
  if (n === null || typeof n != "object") return n;
  Object.freeze(n);
  for (const i of Object.values(n))
    i !== null && typeof i == "object" && !Object.isFrozen(i) && Of(i);
  return n;
}
const Xv = 200, rN = 2e3, sN = 4e3;
function oa(n, i, o = sN) {
  const r = n[i];
  if (typeof r != "string") return "";
  const u = r.trim();
  return u.length <= o ? u : u.slice(0, o);
}
function rf(n, i, o) {
  if (!Array.isArray(n)) return [];
  const r = [];
  for (const u of n) {
    if (r.length >= i) break;
    if (typeof u == "string") {
      const d = u.trim();
      d.length > 0 && r.push(d.length <= o ? d : d.slice(0, o));
    }
  }
  return r;
}
function oy(n) {
  if (typeof n == "string") {
    const i = n.trim();
    if (!i)
      return { ok: !1, reason: "Empty JSON input" };
    try {
      return { ok: !0, value: JSON.parse(i) };
    } catch (o) {
      return { ok: !1, reason: `JSON parse failed: ${o instanceof Error ? o.message : "Invalid JSON"}` };
    }
  }
  return typeof n == "object" && n !== null ? { ok: !0, value: n } : { ok: !1, reason: "Input must be a JSON string or object" };
}
function ry(n, i) {
  let o = [];
  if (Array.isArray(n))
    o = n;
  else if (Ha(n))
    o = Object.values(n);
  else
    return [];
  const r = [];
  for (let u = 0; u < o.length; u++) {
    if (r.length >= Xv) {
      i.push(`Worldbook entries capped at ${Xv}`);
      break;
    }
    const d = o[u];
    if (!Ha(d)) continue;
    const f = oa(d, "content", rN);
    if (!f) continue;
    const m = Array.isArray(d.keys) ? rf(d.keys, 32, 64) : rf(d.key, 32, 64), g = oa(d, "comment", 128) || oa(d, "name", 128) || `entry_${u}`, p = d.uid ?? d.id, h = typeof p == "string" || typeof p == "number" ? String(p) : `wb_${Df(`${g}:${f}`).slice(0, 8)}`, y = typeof d.enabled == "boolean" ? d.enabled : typeof d.disable == "boolean" ? !d.disable : !0, b = !!d.constant, x = d.order ?? d.insertion_order, E = typeof x == "number" && Number.isFinite(x) ? Math.floor(x) : u;
    r.push({
      uid: h,
      keys: m,
      comment: g,
      content: f,
      enabled: y,
      constant: b,
      order: E
    });
  }
  return r.sort((u, d) => u.order - d.order), r;
}
function uN(n) {
  const i = oy(n);
  if (!i.ok) return i;
  if (!Ha(i.value))
    return { ok: !1, reason: "Character card root must be a plain object" };
  const o = i.value, r = [];
  let u = "legacy_v1", d = o;
  o.spec === "chara_card_v3" && Ha(o.data) ? (u = "chara_card_v3", d = o.data) : (o.spec === "chara_card_v2" && Ha(o.data) || Ha(o.data) && typeof o.data.name == "string") && (u = "chara_card_v2", d = o.data);
  const f = oa(d, "name", 128);
  if (!f)
    return { ok: !1, reason: "Character card missing required non-empty 'name'" };
  const m = oa(d, "description"), g = oa(d, "personality"), p = oa(d, "scenario"), h = oa(d, "first_mes"), y = rf(d.tags, 32, 48);
  let b = [];
  Ha(d.character_book) && (b = ry(d.character_book.entries, r));
  const x = `char_${Df(`${u}:${f}:${m.slice(0, 128)}`)}`;
  return {
    ok: !0,
    data: Of({
      spec: u,
      characterId: x,
      name: f,
      description: m,
      personality: g,
      scenario: p,
      firstMessage: h,
      tags: y,
      embeddedLoreEntries: b
    }),
    warnings: r
  };
}
function cN(n) {
  const i = oy(n);
  if (!i.ok) return i;
  const o = [];
  let r = "Imported Worldbook", u = null;
  if (Array.isArray(i.value))
    u = i.value;
  else if (Ha(i.value)) {
    const g = oa(i.value, "name", 128);
    g && (r = g), u = i.value.entries;
  } else
    return { ok: !1, reason: "Worldbook root must be an object or entry array" };
  const d = ry(u, o);
  if (d.length === 0)
    return { ok: !1, reason: "Worldbook contains no valid entries with content" };
  const f = d.map((g) => `${g.uid}:${g.content.slice(0, 64)}`).join("|"), m = `world_${Df(`${r}:${f}`)}`;
  return {
    ok: !0,
    data: Of({
      worldId: m,
      name: r,
      entries: d
    }),
    warnings: o
  };
}
const dN = {
  subApiProfileId: "",
  paintApiProfileId: "",
  expandedByCharacter: {},
  externalKeyboardEnterSend: !1,
  theme: "default",
  includePluginGmPrompts: !1,
  subApiExtraNote: "",
  subApiPromptOverrides: {},
  subApiCustomPrompts: []
}, sy = /* @__PURE__ */ new WeakMap();
function Kv() {
  if (typeof globalThis.AbortController != "function")
    return cf();
  const n = new globalThis.AbortController(), i = /* @__PURE__ */ new Map(), o = {
    get aborted() {
      return n.signal.aborted;
    },
    get reason() {
      return n.signal.reason;
    },
    addEventListener(r, u) {
      if (i.has(u))
        return;
      const d = () => {
        i.delete(u), u();
      };
      i.set(u, d), n.signal.addEventListener("abort", d, { once: !0 });
    },
    removeEventListener(r, u) {
      const d = i.get(u);
      d && (n.signal.removeEventListener("abort", d), i.delete(u));
    }
  };
  return sy.set(o, n.signal), {
    signal: o,
    abort(r) {
      n.abort(r);
    }
  };
}
function fN(n) {
  return sy.get(n);
}
function ct(n) {
  return typeof n != "object" || n === null || Array.isArray(n) ? null : Object.prototype.toString.call(n) === "[object Object]" ? n : null;
}
function Ia(n, i) {
  if (!n) return;
  const o = n[i];
  return typeof o == "string" && o.trim().length > 0 ? o.trim() : void 0;
}
function uy(n) {
  const i = ct(n.extensionSettings), o = ct(i == null ? void 0 : i[Hs]);
  if (!o) return dN;
  const r = typeof o.subApiProfileId == "string" ? o.subApiProfileId.trim() : "", u = !!o.externalKeyboardEnterSend, d = Ho(typeof o.theme == "string" ? o.theme : void 0), f = ct(o.expandedByCharacter), m = {};
  if (f)
    for (const [S, _] of Object.entries(f))
      typeof _ == "boolean" && (m[S] = _);
  const g = typeof o.paintApiProfileId == "string" ? o.paintApiProfileId.trim() : "", p = o.includePluginGmPrompts === !0, h = typeof o.subApiExtraNote == "string" ? o.subApiExtraNote : "", y = {}, b = ct(o.subApiPromptOverrides);
  if (b)
    for (const [S, _] of Object.entries(b)) {
      const z = ct(_);
      if (!z) continue;
      const I = {
        ...typeof z.enabled == "boolean" ? { enabled: z.enabled } : {},
        ...typeof z.content == "string" ? { content: z.content } : {}
      };
      y[S] = I;
    }
  const x = /* @__PURE__ */ new Set([
    "slot1_head",
    "slot2_after_dsl",
    "slot3_before_scene",
    "slot4_tail"
  ]), E = [];
  if (Array.isArray(o.subApiCustomPrompts))
    for (const S of o.subApiCustomPrompts) {
      const _ = ct(S);
      if (!_) continue;
      const z = Ia(_, "id"), I = typeof _.slot == "string" && x.has(_.slot) ? _.slot : null, N = typeof _.content == "string" ? _.content : "";
      z && I && E.push({
        id: z,
        slot: I,
        enabled: _.enabled !== !1,
        content: N
      });
    }
  return {
    subApiProfileId: r,
    paintApiProfileId: g,
    expandedByCharacter: m,
    externalKeyboardEnterSend: u,
    theme: d,
    includePluginGmPrompts: p,
    subApiExtraNote: h,
    subApiPromptOverrides: y,
    subApiCustomPrompts: E
  };
}
function mN(n, i) {
  const o = uy(n), r = {
    subApiProfileId: i.subApiProfileId ?? o.subApiProfileId,
    paintApiProfileId: i.paintApiProfileId ?? o.paintApiProfileId,
    expandedByCharacter: i.expandedByCharacter ?? o.expandedByCharacter,
    externalKeyboardEnterSend: i.externalKeyboardEnterSend ?? o.externalKeyboardEnterSend,
    theme: i.theme !== void 0 ? Ho(i.theme) : o.theme,
    includePluginGmPrompts: i.includePluginGmPrompts ?? o.includePluginGmPrompts,
    subApiExtraNote: i.subApiExtraNote ?? o.subApiExtraNote,
    subApiPromptOverrides: i.subApiPromptOverrides ?? o.subApiPromptOverrides,
    subApiCustomPrompts: i.subApiCustomPrompts ?? o.subApiCustomPrompts
  }, u = ct(n.extensionSettings);
  return u && (u[Hs] = {
    subApiProfileId: r.subApiProfileId,
    paintApiProfileId: r.paintApiProfileId,
    expandedByCharacter: { ...r.expandedByCharacter },
    externalKeyboardEnterSend: r.externalKeyboardEnterSend,
    theme: r.theme,
    includePluginGmPrompts: r.includePluginGmPrompts,
    subApiExtraNote: r.subApiExtraNote,
    subApiPromptOverrides: { ...r.subApiPromptOverrides },
    subApiCustomPrompts: [...r.subApiCustomPrompts]
  }), typeof n.saveSettingsDebounced == "function" && n.saveSettingsDebounced(), r;
}
function Qv(n) {
  const i = ct(n.extensionSettings), o = ct(i == null ? void 0 : i.connectionManager), r = o == null ? void 0 : o.profiles;
  if (!Array.isArray(r))
    return [];
  const u = /* @__PURE__ */ new Set(), d = [];
  for (const f of r) {
    const m = ct(f), g = Ia(m, "id");
    if (!g || u.has(g)) continue;
    u.add(g);
    const p = Ia(m, "name") ?? g, h = Ia(m, "model");
    d.push({
      id: g,
      label: h ? `${p} (${h})` : p
    });
  }
  return d;
}
function sf(n) {
  return typeof n.characterId == "number" || typeof n.characterId == "string" ? String(n.characterId) : "default";
}
function uf(n, i, o) {
  let r = i;
  if (r === void 0 && Array.isArray(n.characters) && n.characterId !== void 0) {
    const f = typeof n.characterId == "number" ? n.characterId : Number.parseInt(n.characterId, 10);
    Number.isInteger(f) && f >= 0 && f < n.characters.length && (r = n.characters[f]);
  }
  const u = r !== void 0 ? uN(r) : null, d = o !== void 0 ? cN(o) : null;
  return gS({
    ...u != null && u.ok ? { card: u.data } : {},
    ...d != null && d.ok ? { worldbook: d.data } : {}
  });
}
function gN(n, i) {
  const o = Ia(n, "mvu_state_payload");
  return o ? i.decode(o) : null;
}
function pN(n, i, o) {
  const r = [], u = [], d = [], f = /* @__PURE__ */ new Map(), m = [];
  for (let g = 0; g < n.length; g++) {
    const p = n[g];
    if (!p || typeof p != "object") continue;
    const h = p.is_system ? "system" : p.is_user ? "user" : "assistant", y = typeof p.send_date == "string" ? p.send_date : "", b = typeof p.mes == "string" ? p.mes : "", x = ct(p.extra);
    let E = Ia(x, "mvu_turn_uid");
    if (!E && Array.isArray(p.swipe_info))
      for (const q of p.swipe_info) {
        const W = ct(q == null ? void 0 : q.extra), ne = Ia(W, "mvu_turn_uid");
        if (ne) {
          E = ne;
          break;
        }
      }
    if (E || (E = Do("turn", `${o}|${g}|${y}`)), h !== "assistant") {
      const q = {
        turnUid: E,
        role: h,
        status: "idle",
        content: b,
        state: null,
        sendDate: y
      };
      r.push(q), f.set(E, g), d.push({
        id: `${E}-${g}`,
        role: h,
        text: b,
        turnUid: E
      });
      continue;
    }
    const S = Array.isArray(p.swipes) && p.swipes.length > 0 ? p.swipes : [b], _ = typeof p.swipe_id == "number" && Number.isInteger(p.swipe_id) && p.swipe_id >= 0 && p.swipe_id < S.length ? p.swipe_id : 0, z = /* @__PURE__ */ new Set(), I = [], N = [];
    for (let q = 0; q < S.length; q++) {
      const W = S[q], ne = typeof W == "string" ? W : "", te = Array.isArray(p.swipe_info) ? p.swipe_info[q] : void 0, J = ct(te == null ? void 0 : te.extra) ?? (q === _ ? x : null), j = typeof (te == null ? void 0 : te.send_date) == "string" && te.send_date.length > 0 ? te.send_date : y;
      let F = Ia(J, "mvu_swipe_uid") ?? "", H = !1;
      (!F || z.has(F)) && (F && z.has(F) && (H = !0, m.push(g)), F = Do(
        "swipe",
        `${E}|${q}|${j}|${rn(ne)}`
      )), z.add(F);
      let w = H ? null : gN(J, i);
      const V = rn(ne);
      let O = "idle";
      w ? w.meta.contentFingerprint !== V ? O = "stale" : O = w.meta.status : H && (O = "syncing_state", w = null), I.push({
        swipeUid: F,
        mirroredTurnUid: E,
        sendDate: j,
        content: ne,
        contentFingerprint: V,
        status: O,
        state: w
      }), N.push({
        swipeIndex: q,
        sendDate: j,
        content: ne,
        existingEnvelope: w
      });
    }
    const M = I[_] ?? I[0], T = M ? M.content : b, $ = M ? M.state : null, D = M ? M.status : "idle", L = M ? M.swipeUid : `${E}_s0`, P = {
      turnUid: E,
      role: "assistant",
      status: D,
      content: T,
      state: $,
      activeSwipeUid: L,
      sendDate: (M == null ? void 0 : M.sendDate) ?? y,
      swipes: I
    };
    r.push(P), f.set(E, g), u.push({
      messageIndex: g,
      role: "assistant",
      sendDate: (M == null ? void 0 : M.sendDate) ?? y,
      content: T,
      activeSwipeIndex: _,
      swipes: N,
      existingEnvelope: $
    }), d.push({
      id: `${E}-${L}`,
      role: "assistant",
      text: T,
      turnUid: E,
      status: D
    });
  }
  return {
    floors: r,
    hostSnapshots: u,
    shellMessages: d,
    floorIndexToMessageIndex: f,
    detectedShallowCopyIndices: m
  };
}
function Vd(n, i, o, r) {
  var b;
  let u, d = 0;
  if (i.state) {
    const x = o.encode(i.state);
    if (!x.ok)
      return { ok: !1, reason: x.detail ?? x.reason ?? "ENCODE_FAILED" };
    u = x.payload, d = x.byteLength;
  }
  const f = i.activeSwipeUid ?? `${i.turnUid}_s0`, m = S1(i.turnUid, f, u), g = Array.isArray(n.swipes) ? n.swipes.length : 0, p = typeof n.swipe_id == "number" && Number.isInteger(n.swipe_id) && n.swipe_id >= 0 && n.swipe_id <= 1e4 ? n.swipe_id : 0, h = r !== void 0 && Number.isInteger(r) && r >= 0 && r <= 1e4 && r !== p;
  if (!h) {
    ct(n.extra) || (n.extra = {});
    const x = ct(n.extra);
    x && (x.mvu_turn_uid = m.mvu_turn_uid, x.mvu_swipe_uid = m.mvu_swipe_uid, m.mvu_state_payload !== void 0 ? x.mvu_state_payload = m.mvu_state_payload : delete x.mvu_state_payload);
  }
  const y = h ? r : p;
  if (h || g > 0 || Array.isArray(n.swipe_info)) {
    const x = Math.max(g, ((b = n.swipe_info) == null ? void 0 : b.length) ?? 0, y + 1);
    Array.isArray(n.swipe_info) || (n.swipe_info = []);
    for (let E = 0; E < x; E++) {
      n.swipe_info[E] || (n.swipe_info[E] = {});
      const S = n.swipe_info[E];
      if (!S) continue;
      ct(S.extra) || (S.extra = {});
      const _ = ct(S.extra);
      _ && (_.mvu_turn_uid = i.turnUid, E === y && (_.mvu_swipe_uid = m.mvu_swipe_uid, m.mvu_state_payload !== void 0 ? _.mvu_state_payload = m.mvu_state_payload : delete _.mvu_state_payload));
    }
  }
  return { ok: !0, bytes: d };
}
function cy(n) {
  if (typeof n == "string") return n;
  const i = ct(n);
  if (!i) return "";
  if (typeof i.content == "string") return i.content;
  if (typeof i.text == "string") return i.text;
  if (Array.isArray(i.choices) && i.choices.length > 0) {
    const o = ct(i.choices[0]), r = ct(o == null ? void 0 : o.message);
    if (typeof (r == null ? void 0 : r.content) == "string") return r.content;
    if (typeof (o == null ? void 0 : o.text) == "string") return o.text;
  }
  return "";
}
function hN(n) {
  return async (i) => {
    if (i.signal.aborted)
      throw new Error("Sub-API request aborted before dispatch");
    const o = n.getFreshContext(), u = n.getSettings().subApiProfileId;
    if (u.length > 0 && o.ConnectionManagerRequestService && typeof o.ConnectionManagerRequestService.sendRequest == "function") {
      const f = fN(i.signal), m = {
        stream: !1,
        extractData: !0,
        includePreset: !1,
        ...f ? { signal: f } : {}
      }, g = await o.ConnectionManagerRequestService.sendRequest(
        u,
        [
          { role: "system", content: i.systemPrompt },
          { role: "user", content: i.userPrompt }
        ],
        512,
        m
      );
      return {
        rawText: cy(g),
        channel: "connection_manager"
      };
    }
    const d = o.generateQuietPrompt;
    if (typeof d == "function") {
      const f = await n.runWithQuietReentrancyGuard(
        () => d({
          quietPrompt: `${i.systemPrompt}

${i.userPrompt}`,
          quietToLoud: !1,
          skipWIAN: !0
        })
      );
      return {
        rawText: typeof f == "string" ? f : "",
        channel: "quiet_fallback"
      };
    }
    throw new Error(
      "No SillyTavern sub-API transport available (ConnectionManagerRequestService / generateQuietPrompt missing)"
    );
  };
}
function vN(n) {
  return {
    async callLlm(i, o, r) {
      const u = r ?? i.signal;
      if (u != null && u.aborted)
        throw new Error("Paint AI request aborted before dispatch");
      const d = n.getFreshContext(), f = n.getSettings(), m = f.paintApiProfileId || f.subApiProfileId, g = typeof i.maxTokens == "number" && Number.isFinite(i.maxTokens) && i.maxTokens > 0 ? Math.min(4096, Math.floor(i.maxTokens)) : 1024;
      if (m.length > 0 && d.ConnectionManagerRequestService && typeof d.ConnectionManagerRequestService.sendRequest == "function") {
        const h = {
          stream: !1,
          extractData: !0,
          includePreset: !1,
          ...u ? { signal: u } : {}
        }, y = await d.ConnectionManagerRequestService.sendRequest(
          m,
          o.map((b) => ({ role: b.role, content: b.content })),
          g,
          h
        );
        return cy(y);
      }
      const p = d.generateQuietPrompt;
      if (typeof p == "function") {
        const h = o.map((b) => `[${b.role}]
${b.content}`).join(`

`), y = await n.runWithQuietReentrancyGuard(
          () => p({
            quietPrompt: h,
            quietToLoud: !1,
            skipWIAN: !0
          })
        );
        return typeof y == "string" ? y : "";
      }
      throw new Error("No SillyTavern Paint AI transport available");
    }
  };
}
function yN(n, i) {
  const o = (n || "Char").trim().replace(/[^\p{L}\p{N}_-]+/gu, "_").slice(0, 24) || "Char", r = rn(i || "default-chat").slice(0, 8);
  return `MVU_${o}_${r}`;
}
function dy() {
  if (typeof globalThis > "u") return null;
  const n = globalThis, i = typeof n.getWorldbook == "function" ? n.getWorldbook : void 0, o = typeof n.createWorldbook == "function" ? n.createWorldbook : void 0, r = typeof n.replaceWorldbook == "function" ? n.replaceWorldbook : void 0, u = typeof n.updateWorldbookWith == "function" ? n.updateWorldbookWith : void 0, d = typeof n.getChatWorldbookName == "function" ? n.getChatWorldbookName : void 0, f = typeof n.rebindChatWorldbook == "function" ? n.rebindChatWorldbook : void 0;
  return !i && !u && !r ? null : {
    ...i ? { getWorldbook: i } : {},
    ...o ? { createWorldbook: o } : {},
    ...r ? { replaceWorldbook: r } : {},
    ...u ? { updateWorldbookWith: u } : {},
    ...d ? { getChatWorldbookName: d } : {},
    ...f ? { rebindChatWorldbook: f } : {}
  };
}
function bN(n) {
  const i = [];
  for (const o of n) {
    const r = o.keyTag.trim(), u = o.content.trim();
    if (!r || !u) continue;
    const d = o.keys.map((f) => f.trim()).filter((f) => f.length > 0);
    i.push({
      name: r,
      comment: r,
      keys: d,
      key: d,
      content: u,
      enabled: !0,
      disable: !1,
      constant: !1,
      strategy: { type: "selective", keys: d },
      order: o.order ?? 50
    });
  }
  return i;
}
function Zv(n) {
  return (n.name ?? n.comment ?? "").trim();
}
function Wv(n, i) {
  const o = [...n];
  for (const r of i) {
    const u = Zv(r), d = o.findIndex((f) => Zv(f) === u);
    d >= 0 ? o[d] = { ...o[d], ...r } : o.push(r);
  }
  return o;
}
async function xN(n) {
  var f, m;
  const { api: i } = n, o = yN(n.characterName, n.chatId), r = bN(n.entries);
  if (r.length === 0)
    return { ok: !0, bookName: o, forkedFrom: null, upsertedCount: 0 };
  let u = null;
  const d = ((m = (f = i.getChatWorldbookName) == null ? void 0 : f.call(i)) == null ? void 0 : m.trim()) || "";
  if (d && d !== o) {
    let g = [];
    if (i.getWorldbook)
      try {
        g = await Promise.resolve(i.getWorldbook(d));
      } catch {
        g = [];
      }
    if (i.createWorldbook)
      try {
        await Promise.resolve(i.createWorldbook(o, g)), u = d;
      } catch {
      }
    i.rebindChatWorldbook && await Promise.resolve(i.rebindChatWorldbook(o));
  } else if (!d && i.createWorldbook) {
    try {
      await Promise.resolve(i.createWorldbook(o, []));
    } catch {
    }
    i.rebindChatWorldbook && await Promise.resolve(i.rebindChatWorldbook(o));
  }
  if (i.updateWorldbookWith)
    return await Promise.resolve(
      i.updateWorldbookWith(o, (g) => Wv(g, r))
    ), { ok: !0, bookName: o, forkedFrom: u, upsertedCount: r.length };
  if (i.getWorldbook && i.replaceWorldbook) {
    let g = [];
    try {
      g = await Promise.resolve(i.getWorldbook(o));
    } catch {
      g = [];
    }
    const p = Wv(g, r);
    return await Promise.resolve(i.replaceWorldbook(o, p)), { ok: !0, bookName: o, forkedFrom: u, upsertedCount: r.length };
  }
  return {
    ok: !1,
    bookName: o,
    forkedFrom: u,
    upsertedCount: 0,
    reason: "No SillyTavern worldbook write API available"
  };
}
const SN = /\[InitVar\]([\s\S]*?)(?:\[\/InitVar\]|$)/i;
function CN(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Jv(n) {
  if (!n) return null;
  const i = SN.exec(n);
  if (!(i != null && i[1])) return null;
  const o = i[1].trim(), r = o.indexOf("{"), u = o.lastIndexOf("}");
  if (r < 0 || u <= r) return null;
  try {
    const d = JSON.parse(o.slice(r, u + 1));
    if (CN(d))
      return d;
  } catch {
    return null;
  }
  return null;
}
function AN(n) {
  const {
    state: i,
    getFreshContext: o,
    getSettings: r,
    scheduler: u,
    codec: d,
    tokens: f,
    kernel: m,
    orchestrator: g,
    walStore: p,
    presetRegistry: h,
    formatEnvelopeSummary: y,
    getActiveSummary: b,
    refreshShellAndStage: x
  } = n, E = () => {
    i.shellMessages = i.floors.map((D, L) => ({
      id: `${D.turnUid}-${D.activeSwipeUid ?? L}`,
      role: D.role,
      text: D.content,
      turnUid: D.turnUid,
      ...D.role === "assistant" ? { status: D.status } : {}
    }));
  }, S = () => {
    const D = o(), L = D.chatId ?? "default-chat", P = Array.isArray(D.chat) ? D.chat : [], q = pN(P, d, L);
    return i.floors = [...q.floors], i.floorToMsgIdx = new Map(q.floorIndexToMessageIndex), i.shellMessages = [...q.shellMessages], { chatId: L, hostSnapshots: q.hostSnapshots };
  }, _ = async () => {
    const D = o();
    typeof D.saveChat == "function" ? await D.saveChat() : typeof D.saveChatConditional == "function" && await D.saveChatConditional();
  }, z = (D, L) => {
    const P = h.getActivePreset();
    if (!P.buildWorldbookSyncEntries) return;
    const q = dy();
    if (!q) return;
    const W = P.buildWorldbookSyncEntries(L.namespaces);
    if (W.length === 0) return;
    const ne = f.getChatEpoch(), te = o().chatId, J = i.activeWorld.characterId || sf(o());
    xN({
      api: q,
      characterName: J,
      chatId: D,
      entries: W
    }).then((j) => {
      var F;
      const U = o().chatId;
      i.disposed || f.getChatEpoch() !== ne || U !== te || U !== void 0 && U !== D || j.ok && (i.worldbookStatus = `已同步 ${j.bookName}（+${j.upsertedCount} 条绿灯条目${j.forkedFrom ? ` · 分叉自 ${j.forkedFrom}` : ""}）`, (F = i.shell) == null || F.update({ worldbookStatus: i.worldbookStatus }));
    }).catch((j) => {
      const U = o().chatId;
      i.disposed || f.getChatEpoch() !== ne || U !== te || U !== void 0 && U !== D || (i.worldbookStatus = `世界书同步降级：${j instanceof Error ? j.message : String(j)}`);
    });
  }, I = () => {
    if (m.listPluginIds().length === 0 || i.floors.length === 0 || yi(i.floors, "normal", i.floors.length).ancestorState !== null) return !1;
    const L = i.floors.findIndex((H) => H.role === "assistant");
    if (L < 0) return !1;
    const P = i.floors[L];
    if (!P) return !1;
    let q = null;
    for (const H of i.activeWorld.loreEntries)
      if (q = Jv(H), q) break;
    if (q || (q = Jv(P.content)), !q) return !1;
    const W = h.getActivePreset();
    if (!W.translateInitSeed) return !1;
    const ne = W.translateInitSeed(q);
    if (Object.keys(ne).length === 0) return !1;
    const te = P.activeSwipeUid ?? `${P.turnUid}_s0`, J = f.issueToken({
      floorTurnUid: P.turnUid,
      swipeUid: te
    }), j = m.commitTurn({
      turnUid: P.turnUid,
      swipeUid: te,
      content: P.content,
      updatedAtMs: u.now(),
      ancestorState: null,
      rawDeltas: ne,
      token: J
    });
    if (j.status !== "committed" || !j.envelope) return !1;
    const U = gi(
      P,
      te,
      "committed",
      j.envelope
    );
    i.floors[L] = U, i.syncStatus = "committed";
    const F = i.floorToMsgIdx.get(P.turnUid);
    if (F !== void 0) {
      const H = o(), w = Array.isArray(H.chat) ? H.chat[F] : void 0;
      w && Vd(w, U, d);
    }
    return E(), !0;
  }, N = async (D, L = {}) => {
    var ft;
    if (i.disposed) return null;
    const P = o(), W = (Array.isArray(P.chat) ? P.chat : [])[D];
    if (!W || W.is_user || W.is_system)
      return null;
    const ne = S(), te = i.floors.findIndex(
      (Me) => i.floorToMsgIdx.get(Me.turnUid) === D
    );
    if (te < 0) return null;
    const J = i.floors[te];
    if ((J == null ? void 0 : J.role) !== "assistant") return null;
    const j = J.activeSwipeUid ?? `${J.turnUid}_s0`, U = yi(i.floors, "regenerate", te), F = y(U.ancestorState);
    i.floors[te] = gi(J, j, "syncing_state", null), i.syncStatus = "syncing_state", E(), x();
    const H = f.issueToken({
      floorTurnUid: J.turnUid,
      swipeUid: j
    }), w = new Set(m.getSubApiExtractablePluginIds()), V = [...i.pluginTargets.values()].filter((Me) => w.has(Me.id)), O = r(), ie = ((ft = L.overrideHint) == null ? void 0 : ft.trim()) ?? "", de = {
      ancestorSummary: F,
      latestStory: J.content,
      plugins: V,
      token: H,
      promptPacks: h.getActiveSubApiPacks(),
      dslRoutes: h.getActiveDslRoutes(),
      promptOverrides: O.subApiPromptOverrides,
      customPrompts: O.subApiCustomPrompts,
      ...O.subApiExtraNote.trim().length > 0 ? { extraNote: O.subApiExtraNote.trim() } : {},
      ...ie.length > 0 ? { overrideHint: ie } : {}
    }, k = L.debounced ? await g.scheduleDebounced(de) : await g.executeNow(de);
    if (i.disposed || !f.validate(H).valid)
      return {
        turnUid: J.turnUid,
        swipeUid: j,
        status: "stale",
        summary: b(),
        cues: i.lastCues,
        budgetWarning: i.lastBudgetWarning,
        subApiResult: k
      };
    const K = () => i.floors.findIndex((Me) => Me.turnUid === J.turnUid);
    if (!k.ok) {
      const Me = k.floorStatusSuggestion, Ne = K(), Te = Ne >= 0 ? i.floors[Ne] : void 0;
      return Te && (i.floors[Ne] = gi(Te, j, Me, null)), i.syncStatus = Me, E(), x(), {
        turnUid: J.turnUid,
        swipeUid: j,
        status: Me,
        summary: b(),
        cues: i.lastCues,
        budgetWarning: i.lastBudgetWarning,
        subApiResult: k
      };
    }
    const se = m.commitTurn({
      turnUid: J.turnUid,
      swipeUid: j,
      content: J.content,
      updatedAtMs: u.now(),
      ancestorState: U.ancestorState,
      rawDeltas: k.deltas,
      token: H
    });
    if (se.status !== "committed" || !se.envelope) {
      const Me = se.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed", Ne = K(), Te = Ne >= 0 ? i.floors[Ne] : void 0;
      return Te && (i.floors[Ne] = gi(Te, j, Me, null)), i.syncStatus = Me, E(), x(), {
        turnUid: J.turnUid,
        swipeUid: j,
        status: Me,
        summary: b(),
        cues: i.lastCues,
        budgetWarning: i.lastBudgetWarning,
        subApiResult: k
      };
    }
    const ue = K();
    if (ue < 0)
      return {
        turnUid: J.turnUid,
        swipeUid: j,
        status: "stale",
        summary: b(),
        cues: i.lastCues,
        budgetWarning: i.lastBudgetWarning,
        subApiResult: k
      };
    const me = gi(
      i.floors[ue] ?? J,
      j,
      "committed",
      se.envelope
    );
    i.floors[ue] = me, i.lastCues = se.stageCues, i.lastBudgetWarning = se.budgetWarning, i.syncStatus = "committed";
    const oe = o(), pe = i.floorToMsgIdx.get(J.turnUid) ?? D, re = Array.isArray(oe.chat) ? oe.chat[pe] : void 0;
    let ge = null;
    if (re && Vd(re, me, d).ok) {
      try {
        await _();
      } catch (Ne) {
        ge = Ne instanceof Error ? Ne.message : String(Ne);
      }
      if (i.disposed || !f.validate(H).valid)
        return {
          turnUid: J.turnUid,
          swipeUid: j,
          status: "stale",
          summary: b(),
          cues: i.lastCues,
          budgetWarning: i.lastBudgetWarning,
          subApiResult: k
        };
    }
    const Le = nS(
      ne.chatId,
      me.sendDate ?? new Date(u.now()).toISOString(),
      me.content,
      se.envelope,
      u.now()
    );
    let pt = null;
    try {
      await p.append(Le);
    } catch (Me) {
      pt = Me instanceof Error ? Me.message : String(Me);
    }
    return i.disposed || !f.validate(H).valid ? {
      turnUid: J.turnUid,
      swipeUid: j,
      status: "stale",
      summary: b(),
      cues: i.lastCues,
      budgetWarning: i.lastBudgetWarning,
      subApiResult: k
    } : (pt ? i.walNotice = `WAL 写入异常 (${pt})` : ge ? i.walNotice = `WAL 已写入 (${p.getBackend()}) · 存档异常：${ge}` : i.walNotice = `WAL 已写入 (${p.getBackend()})`, z(ne.chatId, se.envelope), E(), x(), {
      turnUid: J.turnUid,
      swipeUid: j,
      status: "committed",
      summary: b(),
      cues: se.stageCues,
      budgetWarning: se.budgetWarning,
      subApiResult: k
    });
  };
  return {
    rebuildShellMessagesFromFloors: E,
    hydrateFromFreshChat: S,
    seedInitVarIfNeeded: I,
    syncAssistantFloor: N,
    recompileCurrentFloor: async (D) => {
      S();
      const L = [...i.floors].reverse().find((q) => q.role === "assistant");
      if (!L) return null;
      const P = i.floorToMsgIdx.get(L.turnUid);
      return P === void 0 ? null : N(P, {
        debounced: !1,
        ...D ? { overrideHint: D } : {}
      });
    },
    retryFailedFloor: async (D) => {
      const L = i.floorToMsgIdx.get(D);
      return L === void 0 ? null : N(L, { debounced: !1 });
    },
    recoverChatWal: async (D, L) => {
      if (i.disposed)
        return { recoveries: [], discards: [] };
      const P = f.getChatEpoch(), q = o().chatId, W = await p.recoverForChat(D, L), ne = o();
      if (i.disposed || f.getChatEpoch() !== P || ne.chatId !== q || ne.chatId !== void 0 && ne.chatId !== D)
        return { recoveries: [], discards: [] };
      if (W.recoveries.length > 0) {
        const te = Array.isArray(ne.chat) ? ne.chat : [];
        let J = !1;
        for (const U of W.recoveries) {
          const F = te[U.messageIndex];
          if (!F) continue;
          const H = {
            turnUid: U.entry.envelope.meta.turnUid,
            content: typeof F.mes == "string" ? F.mes : "",
            state: U.entry.envelope,
            activeSwipeUid: U.entry.envelope.meta.swipeUid,
            sendDate: U.entry.sendDate
          };
          Vd(
            F,
            H,
            d,
            U.matchedSwipeIndex
          ).ok && (J = !0);
        }
        let j = null;
        if (J) {
          try {
            await _();
          } catch (F) {
            j = F instanceof Error ? F.message : String(F);
          }
          const U = o();
          if (i.disposed || f.getChatEpoch() !== P || U.chatId !== q || U.chatId !== void 0 && U.chatId !== D)
            return { recoveries: [], discards: [] };
          if (j === null) {
            const F = [
              ...W.recoveries.map((H) => H.entry),
              ...W.discards.map((H) => H.entry)
            ];
            F.length > 0 && (typeof p.pruneEntries == "function" ? await p.pruneEntries(D, F) : await p.clearChat(D));
          }
          S();
        }
        i.walNotice = j ? `WAL 已补写恢复 ${W.recoveries.length} 条状态 · 存档异常：${j}` : `WAL 已补写恢复 ${W.recoveries.length} 条状态`, x();
      }
      return W;
    }
  };
}
function EN(n) {
  const {
    state: i,
    getActivePreset: o,
    getFreshContext: r,
    getSettings: u,
    runWithQuietReentrancyGuard: d,
    stageRendererRegistry: f,
    registerCustomView: m,
    refreshShellAndStage: g
  } = n;
  let p = "idle", h = "idle", y = null, b = null, x = null, E = null, S = "", _;
  return {
    getVisualState: () => ({
      hd2dStageStatus: p,
      studioPaintStatus: h,
      visualNotice: y
    }),
    loadHd2dStage: () => i.disposed ? Promise.resolve("") : b || (p = "loading", y = "正在按需加载 HD-2D 像素剧场…", g(), b = (async () => {
      var D, L;
      try {
        const P = await import("./src-Brrouls7.js");
        if (i.disposed)
          return b = null, "";
        const q = (L = (D = o()).createStageProjectionAdapter) == null ? void 0 : L.call(D), W = P.createHd2dStageRenderer({
          ..._ ? { worldAdapters: _ } : {},
          ...q ? { projectionAdapter: q } : {}
        });
        _ = W.suite.worldAdapters, E = (te) => W.enqueueFromText(te), S = "";
        const ne = P.createHd2dStageCustomView({
          controller: W
        });
        return f.register(W), f.setActive(W.id), p = "ready", y = "HD-2D 像素剧场已按需就绪", m(ne), W.id;
      } catch (P) {
        throw b = null, i.disposed || (p = "error", y = `HD-2D 剧场加载失败：${P instanceof Error ? P.message : String(P)}`, g()), P;
      }
    })(), b),
    loadStudioPaint: () => i.disposed ? Promise.resolve("") : x || (h = "loading", y = "正在按需加载 1D 像素工坊…", g(), x = (async () => {
      try {
        const D = await import("./src-CE-6ooR7.js");
        if (i.disposed)
          return x = null, "";
        const L = vN({
          getFreshContext: r,
          getSettings: u,
          runWithQuietReentrancyGuard: d
        }), P = D.createStudioPaintCustomView({
          ..._ ? { worldAdapters: _ } : {},
          painterFetcher: L
        });
        return h = "ready", y = "1D 像素工坊已就绪（请切至「视图」标签页打开）", m(P), P.id;
      } catch (D) {
        throw x = null, i.disposed || (h = "error", y = `1D 像素工坊加载失败：${D instanceof Error ? D.message : String(D)}`, g()), D;
      }
    })(), x),
    mountLazyStagePack: async (D) => {
      if (i.disposed) return "";
      const L = await D();
      return i.disposed ? "" : (f.register(L.stageRenderer), f.setActive(L.stageRenderer.id), L.stageView ? m(L.stageView) : g(), L.stageRenderer.id);
    },
    mountLazyCustomView: async (D) => {
      if (i.disposed) return "";
      const L = await D();
      return i.disposed ? "" : (m(L), L.id);
    },
    feedLatestAssistantStoryToStage: (D) => {
      if (!E) return;
      const L = [...D].reverse().find((q) => q.role === "assistant" && q.content.trim().length > 0);
      if (!L) return;
      const P = `${L.turnUid}:${L.activeSwipeUid ?? ""}:${rn(L.content)}`;
      P !== S && (S = P, E(L.content));
    },
    dispose: () => {
      b = null, x = null, _ = void 0, E = null, S = "";
    }
  };
}
function _N(n) {
  var J;
  const {
    initialPreset: i,
    state: o,
    tokens: r,
    orchestrator: u,
    kernel: d,
    pluginTargets: f,
    customViewRegistry: m,
    stageRendererRegistry: g,
    setPromptContext: p,
    refreshShellAndStage: h
  } = n, y = /* @__PURE__ */ new Map([[i.id, i]]);
  let b = i, x = i.mainGmPromptPacks ?? [], E = i.subApiPromptPacks ?? [], S = ((J = i.createDslRoutes) == null ? void 0 : J.call(i)) ?? [];
  const _ = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new Set();
  let I = 0;
  const N = (j) => {
    f.has(j.id) || (d.registerPlugin(j), f.set(j.id, {
      id: j.id,
      extractionSpec: j.extractionSpec
    }), _.add(j.id));
  }, M = (j) => {
    m.getById(j.id) || (m.register(j), z.add(j.id));
  }, T = (j) => {
    _.delete(j);
  }, $ = () => {
    u.cancelPending("preset_switched"), r.advanceChatEpoch("preset_switched"), o.syncStatus === "syncing_state" && (o.syncStatus = "idle");
    let j = !1;
    o.floors = o.floors.map((U) => {
      if (U.status !== "syncing_state")
        return U;
      j = !0;
      const F = U.activeSwipeUid ?? `${U.turnUid}_s0`;
      return !U.swipes || U.swipes.length === 0 || U.swipes.some((w) => w.swipeUid === F) ? gi(U, F, "idle", null) : { ...U, status: "idle", state: null };
    }), j && (o.shellMessages = o.floors.map((U, F) => ({
      id: `${U.turnUid}-${U.activeSwipeUid ?? F}`,
      role: U.role,
      text: U.content,
      turnUid: U.turnUid,
      ...U.role === "assistant" ? { status: U.status } : {}
    })));
    for (const U of _)
      typeof d.unregisterPlugin == "function" && d.unregisterPlugin(U), f.delete(U);
    _.clear();
    for (const U of z)
      m.unregister(U);
    z.clear(), S = [], x = [], E = [], o.lastCues = [], o.lastBudgetWarning = !1, d.getStagedDraftManager().discard(), d.exitRealm(), p("");
  }, D = (j, U) => {
    var F, H, w;
    if (y.set(j.id, j), b = j, x = j.mainGmPromptPacks ?? [], E = j.subApiPromptPacks ?? [], S = ((F = j.createDslRoutes) == null ? void 0 : F.call(j)) ?? [], U.includeDefault && ((H = j.registerDefaultPlugins) == null || H.call(j, N)), U.includePack) {
      j.registerPackPlugins(N);
      for (const V of ((w = j.createCustomViews) == null ? void 0 : w.call(j)) ?? [])
        M(V);
    }
  }, L = (j) => {
    D(i, j);
  }, P = (j) => {
    var U, F;
    if (I += 1, $(), D(j, { includeDefault: !0, includePack: !0 }), g) {
      const H = (U = j.createStageProjectionAdapter) == null ? void 0 : U.call(j), w = g.getActive();
      (F = w.setProjectionAdapter) == null || F.call(w, H);
    }
    return h(), j.id;
  };
  return {
    getActivePreset: () => b,
    getActiveMainGmPacks: () => x,
    getActiveSubApiPacks: () => E,
    getActiveDslRoutes: () => S,
    getMountedPluginIds: () => [..._],
    getMountedCustomViewIds: () => [...z],
    mountInitialPreset: L,
    registerRulepackPreset: (j) => {
      y.set(j.id, j);
    },
    listRulepackPresets: () => [...y.values()].map((j) => ({
      id: j.id,
      name: j.name,
      ...j.description !== void 0 ? { description: j.description } : {},
      active: j.id === b.id
    })),
    switchRulepackPreset: (j) => {
      const U = y.get(j);
      return U ? (P(U), !0) : !1;
    },
    mountLazyRulepackPreset: async (j) => {
      const U = ++I, F = await j();
      return o.disposed || U !== I ? b.id : P(F);
    },
    untrackMountedPlugin: T,
    unloadActivePreset: $
  };
}
function NN(n) {
  const {
    state: i,
    getFreshContext: o,
    getSettings: r,
    updateSettings: u,
    kernel: d,
    diagnostics: f,
    stageRendererRegistry: m,
    customViewRegistry: g,
    floorRenderer: p,
    getPresetRegistry: h,
    getLazyVisualLoaders: y,
    getLatestCommittedContext: b,
    getActiveSummary: x,
    getPluginSummariesMap: E,
    getCircuitStateList: S,
    getModuleToggleItems: _,
    buildDeclarativePanels: z,
    dispatchAction: I,
    createDynamicRealm: N,
    recompileCurrentFloor: M,
    retryFailedFloor: T
  } = n, $ = () => {
    var W;
    const q = d.getStagedDraftManager().getDraft();
    return q ? q.draftNamespaces : ((W = b().envelope) == null ? void 0 : W.namespaces) ?? null;
  }, D = (q) => FE({
    pluginId: q.pluginId,
    slot: q.slot,
    getSnapshot: () => {
      var ne;
      const W = d.getStagedDraftManager().getDraft();
      return W ? W.draftNamespaces : ((ne = b().envelope) == null ? void 0 : ne.namespaces) ?? {};
    },
    dispatchAction: (W, ne, te) => {
      const J = I(W, ne, te);
      return J.ok ? { ok: !0 } : { ok: !1, reason: J.reason ?? J.failureCode ?? "DISPATCH_FAILED" };
    }
  }), L = () => {
    var U, F;
    const q = x(), W = r(), ne = Qv(o()), te = y(), J = te.getVisualState();
    m.dispatchFrame({
      world: i.activeWorld,
      summary: q,
      cues: i.lastCues,
      budgetWarning: i.lastBudgetWarning,
      walNotice: i.walNotice
    }), te.feedLatestAssistantStoryToStage(i.floors);
    const j = [];
    for (const H of i.floors) {
      if (H.role !== "assistant") continue;
      const w = i.floorToMsgIdx.get(H.turnUid);
      w !== void 0 && j.push({ messageIndex: w, content: H.content });
    }
    p.syncFloors(j, W.theme), (F = i.shell) == null || F.update({
      messages: [...i.shellMessages],
      stageSummary: q,
      stageCues: i.lastCues,
      budgetWarning: i.lastBudgetWarning,
      syncStatus: i.syncStatus,
      pluginSummaries: E(),
      circuitStates: S(),
      diagnostics: f.list(),
      walNotice: i.walNotice,
      stateSnapshot: $(),
      worldbookStatus: i.worldbookStatus,
      theme: W.theme,
      subApiProfiles: ne,
      subApiProfileId: W.subApiProfileId,
      paintApiProfileId: W.paintApiProfileId,
      includePluginGmPrompts: W.includePluginGmPrompts,
      subApiPromptPacks: h().getActiveSubApiPacks(),
      subApiPromptOverrides: W.subApiPromptOverrides,
      subApiCustomPrompts: W.subApiCustomPrompts,
      subApiExtraNote: W.subApiExtraNote,
      hd2dStageStatus: J.hd2dStageStatus,
      studioPaintStatus: J.studioPaintStatus,
      visualNotice: J.visualNotice,
      enableStructuredCards: !0,
      declarativePanels: z(),
      customViews: g.listAll(),
      createCustomViewBridge: D,
      modules: _(),
      realms: d.getRealmManager().listRealms(),
      activeRealmId: ((U = d.getActiveRealm()) == null ? void 0 : U.realmId) ?? null,
      stagedDraft: d.getStagedDraftManager().getDraft()
    });
  };
  return { refreshShellAndStage: L, mountShell: (q, W) => {
    var F;
    const ne = r(), te = sf(W), J = ne.expandedByCharacter[te] ?? !1, j = y(), U = j.getVisualState();
    return x_(q, {
      hostLabel: "SillyTavern · MVU Core Studio (V2)",
      credentialNotice: "所有凭据均由 SillyTavern ConnectionManager 原生托管，本扩展绝不落地明文 API Key。",
      initialExpanded: J,
      messages: i.shellMessages,
      stageSummary: x(),
      stageCues: i.lastCues,
      pluginSummaries: E(),
      circuitStates: S(),
      diagnostics: f.list(),
      syncStatus: i.syncStatus,
      walNotice: i.walNotice,
      theme: ne.theme,
      onThemeChange: (H) => {
        u({ theme: H }), L();
      },
      subApiProfiles: Qv(W),
      subApiProfileId: ne.subApiProfileId,
      onSelectSubApiProfile: (H) => {
        u({ subApiProfileId: H.trim() }), L();
      },
      paintApiProfileId: ne.paintApiProfileId,
      onSelectPaintApiProfile: (H) => {
        u({ paintApiProfileId: H.trim() }), L();
      },
      includePluginGmPrompts: ne.includePluginGmPrompts,
      onToggleIncludePluginGmPrompts: (H) => {
        u({ includePluginGmPrompts: H }), L();
      },
      subApiPromptPacks: h().getActiveSubApiPacks(),
      subApiPromptOverrides: ne.subApiPromptOverrides,
      onUpdatePromptOverride: (H, w) => {
        const V = r();
        u({
          subApiPromptOverrides: {
            ...V.subApiPromptOverrides,
            [H]: w
          }
        }), L();
      },
      onResetPromptOverride: (H) => {
        const V = { ...r().subApiPromptOverrides };
        delete V[H], u({ subApiPromptOverrides: V }), L();
      },
      subApiCustomPrompts: ne.subApiCustomPrompts,
      onChangeSubApiCustomPrompts: (H) => {
        u({ subApiCustomPrompts: H }), L();
      },
      subApiExtraNote: ne.subApiExtraNote,
      onChangeSubApiExtraNote: (H) => {
        u({ subApiExtraNote: H }), L();
      },
      onRecompileCurrentFloor: (H) => {
        M(H);
      },
      hd2dStageStatus: U.hd2dStageStatus,
      studioPaintStatus: U.studioPaintStatus,
      visualNotice: U.visualNotice,
      onLoadHd2dStage: () => {
        j.loadHd2dStage().catch(() => {
        });
      },
      onLoadStudioPaint: () => {
        j.loadStudioPaint().catch(() => {
        });
      },
      enableStructuredCards: !0,
      declarativePanels: z(),
      customViews: g.listAll(),
      createCustomViewBridge: D,
      modules: _(),
      realms: d.getRealmManager().listRealms(),
      activeRealmId: ((F = d.getActiveRealm()) == null ? void 0 : F.realmId) ?? null,
      stagedDraft: d.getStagedDraftManager().getDraft(),
      onSend: (H) => {
        const w = o(), V = typeof document < "u" ? document.getElementById("send_textarea") : null;
        V instanceof HTMLTextAreaElement && (V.value = H, V.dispatchEvent(new Event("input", { bubbles: !0 })));
        const O = typeof document < "u" ? document.getElementById("send_but") : null;
        O instanceof HTMLElement ? O.click() : typeof w.generate == "function" && w.generate("normal");
      },
      onSwipe: () => {
        var w;
        const H = o();
        typeof ((w = H.swipe) == null ? void 0 : w.right) == "function" ? H.swipe.right() : typeof H.generate == "function" && H.generate("swipe");
      },
      onRetryFailed: (H) => {
        if (H) {
          T(H);
          return;
        }
        const w = [...i.floors].reverse().find(
          (V) => V.role === "assistant" && (V.status === "sync_failed" || V.status === "stale")
        );
        w && T(w.turnUid);
      },
      onResetCircuit: (H) => {
        d.resetPluginCircuit(H), L();
      },
      onClearDiagnostics: () => {
        f.clear(), L();
      },
      onDispatchAction: (H, w, V) => {
        I(H, w, V);
      },
      onToggleModule: (H, w) => {
        d.setModuleEnabled(H, w), L();
      },
      onSwitchRealm: (H) => {
        const w = d.getRealmManager().listRealms().find((V) => V.realmId === H);
        w ? d.enterRealm(w) : d.exitRealm(), L();
      },
      onCreateRealm: (H) => {
        N(H);
      },
      onDiscardStagedDraft: () => {
        d.getStagedDraftManager().discard(), L();
      },
      onExpandChange: (H) => {
        const w = o(), V = sf(w), O = r();
        u({
          expandedByCharacter: {
            ...O.expandedByCharacter,
            [V]: H
          }
        });
      }
    });
  } };
}
function TN(n) {
  return n === "swipe" || n === "regenerate" || n === "continue" || n === "impersonate" ? n : "normal";
}
function MN(n) {
  return n.eventTypes ?? n.event_types ?? {};
}
function Ts(n) {
  return typeof n == "number" && Number.isInteger(n) && n >= 0 ? n : typeof n == "string" && /^\d+$/.test(n) ? Number.parseInt(n, 10) : null;
}
function kN(n) {
  const {
    state: i,
    getFreshContext: o,
    scheduler: r,
    tokens: u,
    orchestrator: d,
    kernel: f,
    walStore: m,
    stageRendererRegistry: g,
    setPromptContext: p,
    assemblePromptContext: h,
    hydrateFromFreshChat: y,
    seedInitVarIfNeeded: b,
    rebuildShellMessagesFromFloors: x,
    refreshShellAndStage: E,
    syncAssistantFloor: S,
    recoverChatWal: _
  } = n, z = (...te) => {
    const J = typeof te[0] == "string" ? te[0] : "normal", j = !!te[2], U = TN(J), F = {
      dryRun: j,
      rawType: J,
      quietReentrancyDepth: i.quietReentrancyDepth
    }, H = A1(F), w = 100;
    if (i.recordedGenerations.push({
      timestampMs: Date.now(),
      rawType: J,
      dryRun: j,
      quietReentrancyDepth: i.quietReentrancyDepth,
      skippedByGuard: H,
      argTypes: te.map((O) => O === null ? "null" : typeof O)
    }), i.recordedGenerations.length > w && i.recordedGenerations.splice(
      0,
      i.recordedGenerations.length - w
    ), H)
      return;
    const V = h(U);
    !V || V.combinedPrompt.trim().length === 0 ? p("") : p(V.combinedPrompt), U !== "impersonate" && (i.syncStatus = "streaming", E());
  }, I = /* @__PURE__ */ new Map(), N = (te, J) => {
    const j = u.getChatEpoch(), F = (I.get(te) ?? Promise.resolve()).then(async () => {
      i.disposed || u.getChatEpoch() !== j || await S(te, J);
    }).catch((H) => {
      i.disposed || u.getChatEpoch() !== j || (i.syncStatus = "sync_failed", i.walNotice = `状态同步异常：${H instanceof Error ? H.message : String(H)}`, E());
    }).finally(() => {
      I.get(te) === F && I.delete(te);
    });
    I.set(te, F);
  }, M = (...te) => {
    const J = o(), j = Array.isArray(J.chat) ? J.chat : [], U = Ts(te[0]) ?? j.length - 1;
    U < 0 || U >= j.length || N(U, { debounced: !1 });
  }, T = (...te) => {
    const J = o(), j = Array.isArray(J.chat) ? J.chat : [], U = Ts(te[0]) ?? j.length - 1;
    if (U < 0 || U >= j.length) return;
    y();
    const F = i.floors.find((H) => i.floorToMsgIdx.get(H.turnUid) === U);
    if ((F == null ? void 0 : F.role) === "assistant") {
      if (F.status === "committed" && F.state) {
        d.cancelPending("swipe_to_committed"), u.invalidateFloor(F.turnUid, "swipe_to_committed"), i.syncStatus = "committed", x(), E();
        return;
      }
      N(U, { debounced: !0 });
    }
  }, $ = (...te) => {
    const J = Ts(te[0]), j = /* @__PURE__ */ new Map();
    let U = !1;
    if (J !== null) {
      const F = i.floors.find((H) => i.floorToMsgIdx.get(H.turnUid) === J);
      if (F) {
        u.invalidateFloor(F.turnUid, "message_deleted"), d.cancelPending("message_deleted");
        const H = N1(
          i.floors,
          F.turnUid,
          r.now()
        );
        for (const V of H.staleTurnUids)
          u.invalidateFloor(V, "message_deleted_downstream");
        const w = new Set(H.staleTurnUids);
        U = w.size > 0;
        for (const V of H.floors)
          (w.has(V.turnUid) || V.status === "stale") && j.set(V.turnUid, V);
      }
    }
    y(), j.size > 0 && (i.floors = i.floors.map((F) => j.get(F.turnUid) ?? F), U && (i.syncStatus = "stale"), x()), E();
  }, D = (...te) => {
    var F;
    const J = Ts(te[0]), j = o(), U = Array.isArray(j.chat) ? j.chat : [];
    if (J !== null && U[J]) {
      const H = i.floors.find((V) => i.floorToMsgIdx.get(V.turnUid) === J), w = typeof ((F = U[J]) == null ? void 0 : F.mes) == "string" ? U[J].mes : "";
      if (H) {
        u.invalidateFloor(H.turnUid, "message_edited"), d.cancelPending("message_edited");
        const V = _1(i.floors, H.turnUid, w, r.now());
        i.floors = [...V.floors], i.syncStatus = "stale", x(), E();
        return;
      }
    }
    y(), E();
  }, L = () => {
    I.clear(), p(""), u.advanceChatEpoch("chat_changed"), d.cancelPending(), f.getStagedDraftManager().discard(), f.exitRealm();
    const te = o();
    i.activeWorld = uf(te), g.resetActive(), i.lastCues = [], i.lastBudgetWarning = !1, i.syncStatus = "idle";
    const { chatId: J, hostSnapshots: j } = y();
    b(), i.walNotice = `切聊已清空注入 (${m.getBackend()})`, E(), j.length > 0 && _(J, j).catch((U) => {
      i.disposed || (i.walNotice = `WAL 恢复异常：${U instanceof Error ? U.message : String(U)}`);
    });
  };
  let P, q;
  return { attach: (te) => {
    const J = MN(te);
    q = {
      genStartedEvent: J.GENERATION_STARTED ?? "generation_started",
      messageReceivedEvent: J.MESSAGE_RECEIVED ?? "message_received",
      messageSwipedEvent: J.MESSAGE_SWIPED ?? "message_swiped",
      messageDeletedEvent: J.MESSAGE_DELETED ?? "message_deleted",
      messageEditedEvent: J.MESSAGE_EDITED ?? "message_edited",
      chatChangedEvent: J.CHAT_CHANGED ?? "chat_id_changed"
    }, P = te.eventSource, P && (P.on(q.genStartedEvent, z), P.on(q.messageReceivedEvent, M), P.on(q.messageSwipedEvent, T), P.on(q.messageDeletedEvent, $), P.on(q.messageEditedEvent, D), P.on(q.chatChangedEvent, L));
  }, detach: () => {
    if (!P || !q) return;
    const te = (J, j) => {
      typeof (P == null ? void 0 : P.removeListener) == "function" ? P.removeListener(J, j) : typeof (P == null ? void 0 : P.off) == "function" && P.off(J, j);
    };
    te(q.genStartedEvent, z), te(q.messageReceivedEvent, M), te(q.messageSwipedEvent, T), te(q.messageDeletedEvent, $), te(q.messageEditedEvent, D), te(q.chatChangedEvent, L), P = void 0, q = void 0, I.clear();
  } };
}
function wN() {
  return {
    now: () => Date.now(),
    setTimeout: (n, i) => globalThis.setTimeout(n, i),
    clearTimeout: (n) => {
      typeof n == "number" && globalThis.clearTimeout(n);
    }
  };
}
const DN = `
:host { display: block; margin-top: 8px; font-family: system-ui, -apple-system, sans-serif; }
.mvu-floor-cards { display: flex; flex-direction: column; gap: 8px; }
.mvu-fight-card, .mvu-char-card, .mvu-time-card {
  border: 1px solid rgba(124, 92, 255, 0.35);
  border-radius: 10px;
  background: rgba(18, 22, 34, 0.92);
  color: #e8ecf5;
  padding: 10px 12px;
  font-size: 13px;
  line-height: 18px;
}
.mvu-fight-header, .mvu-char-header, .mvu-time-header {
  display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-weight: 700; margin-bottom: 6px;
}
.mvu-pill {
  display: inline-flex; align-items: center; padding: 2px 7px; border-radius: 999px;
  font-size: 11px; background: rgba(124, 92, 255, 0.22); color: #dcd4ff;
}
`;
function ON(n, i) {
  const o = i == null ? void 0 : i.list().map((r) => r.tagName);
  return OE(n, o).filter(
    (r) => r.kind === "fight" || r.kind === "character" || r.kind === "time" || r.kind === "custom"
  );
}
function RN(n) {
  return Be.createElement(
    "div",
    { className: "mvu-floor-cards", "data-mvu-theme": n.theme },
    n.segments.map((i, o) => {
      var r;
      if (i.kind === "fight")
        return Be.createElement(UE, { key: `f-${o}`, data: i.parsed });
      if (i.kind === "character")
        return Be.createElement(zE, { key: `c-${o}`, data: i.parsed, raw: i.raw });
      if (i.kind === "time")
        return Be.createElement($E, { key: `t-${o}`, data: i.parsed });
      if (i.kind === "custom") {
        const u = (r = n.tagRegistry) == null ? void 0 : r.get(i.tagName);
        return u ? Be.createElement(
          "div",
          { key: `x-${o}` },
          u.render(i.raw, {
            tagName: i.tagName,
            unclosed: i.unclosed
          })
        ) : Be.createElement(LE, {
          key: `x-${o}`,
          tagName: i.tagName,
          raw: i.raw
        });
      }
      return null;
    })
  );
}
function jN(n = () => typeof document < "u" ? document.getElementById("chat") : null, i) {
  const o = /* @__PURE__ */ new Map(), r = (f) => {
    const m = o.get(f);
    m && (m.root.unmount(), m.hostEl.remove(), o.delete(f));
  };
  return { syncFloors: (f, m = "default") => {
    const g = n();
    if (!g) return 0;
    const p = /* @__PURE__ */ new Set();
    let h = 0;
    const y = Ho(m);
    for (const b of f) {
      const x = ON(b.content, i);
      if (x.length === 0) {
        r(b.messageIndex);
        continue;
      }
      const E = g.querySelector(`.mes[mesid="${b.messageIndex}"]`);
      if (!E)
        continue;
      p.add(b.messageIndex);
      const S = `${y}:${rn(b.content)}`, _ = o.get(b.messageIndex);
      if (_ && _.fingerprint === S && _.hostEl.isConnected) {
        h++;
        continue;
      }
      _ && r(b.messageIndex);
      const z = document.createElement("div");
      z.setAttribute("data-mvu-floor-card-host", String(b.messageIndex));
      const I = z.attachShadow({ mode: "open" }), N = document.createElement("style");
      N.textContent = DN, I.appendChild(N);
      const M = document.createElement("div");
      I.appendChild(M);
      const T = E.querySelector(".mes_text");
      T != null && T.parentNode ? T.parentNode.insertBefore(z, T.nextSibling) : E.appendChild(z);
      const $ = K0.createRoot(M);
      $.render(
        Be.createElement(RN, {
          segments: x,
          theme: y,
          ...i ? { tagRegistry: i } : {}
        })
      ), o.set(b.messageIndex, { hostEl: z, root: $, fingerprint: S }), h++;
    }
    for (const b of [...o.keys()])
      p.has(b) || r(b);
    return h;
  }, dispose: () => {
    for (const f of [...o.keys()])
      r(f);
  } };
}
function UN(n, i) {
  const o = typeof n == "function" ? n : () => n, r = i && typeof i == "object" && "nodeType" in i ? { mountTarget: i } : i ?? {}, u = Hs, d = r.scheduler ?? wN(), f = Is(), m = o(), g = n0({
    createAbortController: Kv
  }), p = uf(m), h = tS({
    world: p,
    codec: f,
    tokenManager: g
  }), y = iy(), b = n_(), x = A_(Q0()), E = GE(), S = jN(), _ = {
    activeWorld: p,
    floors: [],
    floorToMsgIdx: /* @__PURE__ */ new Map(),
    shellMessages: [],
    lastCues: [],
    lastBudgetWarning: !1,
    syncStatus: "idle",
    walNotice: `WAL 就绪 (${b.getBackend()})`,
    worldbookStatus: null,
    quietReentrancyDepth: 0,
    disposed: !1,
    recordedGenerations: [],
    pluginTargets: /* @__PURE__ */ new Map(),
    shell: null
  }, z = async (oe) => {
    _.quietReentrancyDepth++;
    try {
      return await oe();
    } finally {
      _.quietReentrancyDepth--;
    }
  }, I = () => uy(o()), N = (oe) => mN(o(), oe), M = hN({
    getFreshContext: o,
    getSettings: I,
    runWithQuietReentrancyGuard: z
  }), T = oN({
    scheduler: d,
    createAbortController: Kv,
    requestSubApi: M,
    debounceMs: r.debounceMs ?? Bs,
    ...r.timeoutMs !== void 0 ? { timeoutMs: r.timeoutMs } : {},
    ...r.maxRetries !== void 0 ? { maxRetries: r.maxRetries } : {},
    diagnostics: y,
    validateToken: (oe) => g.validate(oe)
  }), $ = (oe) => {
    const pe = o();
    typeof pe.setExtensionPrompt == "function" && pe.setExtensionPrompt(u, oe, 1, 0);
  }, D = (oe) => {
    if (h.listPluginIds().length === 0)
      return "未挂载规则插件（内核空转就绪）";
    const pe = h.formatSummaries(oe), re = Object.values(pe).filter((ge) => ge.length > 0);
    return re.length > 0 ? re.join(" | ") : "未挂载规则插件（内核空转就绪）";
  }, L = () => {
    const oe = yi(_.floors, "normal", _.floors.length);
    return oe.ancestorState ? {
      envelope: oe.ancestorState,
      baseTurnUid: oe.ancestorState.meta.turnUid,
      baseSwipeUid: oe.ancestorState.meta.swipeUid
    } : {
      envelope: null,
      baseTurnUid: "turn_0",
      baseSwipeUid: "swipe_turn_0_0"
    };
  }, P = () => {
    const oe = yi(_.floors, "normal", _.floors.length);
    return D(oe.ancestorState);
  }, q = () => {
    const oe = yi(_.floors, "normal", _.floors.length);
    return h.formatSummaries(oe.ancestorState);
  }, W = () => Object.values(h.getCircuitStates()), ne = () => {
    const oe = h.getRealmManager();
    return h.listPluginIds().map((pe) => {
      const re = h.getPluginManifest(pe);
      return {
        pluginId: pe,
        displayName: (re == null ? void 0 : re.displayName) ?? pe,
        ...(re == null ? void 0 : re.description) !== void 0 ? { description: re.description } : {},
        scope: (re == null ? void 0 : re.scope) ?? "global",
        criticality: (re == null ? void 0 : re.criticality) ?? "critical",
        extractionMode: (re == null ? void 0 : re.extractionMode) ?? "subapi",
        toggleable: (re == null ? void 0 : re.toggleable) ?? !0,
        enabled: oe.isModuleEnabledFlag(pe)
      };
    });
  }, te = () => {
    const oe = L();
    return h.buildDeclarativePanels(oe.envelope);
  }, J = () => {
    de.refreshShellAndStage();
  }, j = (oe, pe, re) => {
    const ge = L(), Le = h.dispatchAction({
      pluginId: oe,
      actionType: pe,
      ...re !== void 0 ? { params: re } : {},
      baseEnvelope: ge.envelope,
      baseTurnUid: ge.baseTurnUid,
      baseSwipeUid: ge.baseSwipeUid,
      nowMs: d.now(),
      persistToStagedDraft: !0
    });
    return Le.ok && J(), Le;
  }, U = (oe, pe) => {
    const re = oe.trim() || `动态副本-${h.getRealmManager().listRealms().length + 1}`, Le = {
      realmId: Do(
        "realm",
        `${re}|${d.now()}|${h.getRealmManager().listRealms().length}`
      ),
      name: re,
      kind: "realm",
      createdAtMs: d.now(),
      ...pe !== void 0 ? { rulesPrompt: pe } : {}
    }, pt = h.enterRealm(Le);
    return J(), pt;
  }, F = (oe) => {
    h.registerPlugin(oe), _.pluginTargets.set(oe.id, {
      id: oe.id,
      extractionSpec: oe.extractionSpec
    }), J();
  }, H = (oe) => {
    const pe = h.unregisterPlugin(oe);
    return _.pluginTargets.delete(oe), V.untrackMountedPlugin(oe), pe && J(), pe;
  }, w = (oe) => {
    E.register(oe), J();
  }, V = _N({
    initialPreset: r.rulepackPreset ?? __(),
    state: _,
    tokens: g,
    orchestrator: T,
    kernel: h,
    pluginTargets: _.pluginTargets,
    customViewRegistry: E,
    stageRendererRegistry: x,
    setPromptContext: $,
    refreshShellAndStage: J
  }), O = EN({
    state: _,
    getActivePreset: V.getActivePreset,
    getFreshContext: o,
    getSettings: I,
    runWithQuietReentrancyGuard: z,
    stageRendererRegistry: x,
    registerCustomView: w,
    refreshShellAndStage: J
  }), ie = AN({
    state: _,
    getFreshContext: o,
    getSettings: I,
    scheduler: d,
    codec: f,
    tokens: g,
    kernel: h,
    orchestrator: T,
    walStore: b,
    presetRegistry: V,
    formatEnvelopeSummary: D,
    getActiveSummary: P,
    refreshShellAndStage: J
  }), de = NN({
    state: _,
    getFreshContext: o,
    getSettings: I,
    updateSettings: N,
    kernel: h,
    diagnostics: y,
    stageRendererRegistry: x,
    customViewRegistry: E,
    floorRenderer: S,
    getPresetRegistry: () => V,
    getLazyVisualLoaders: () => O,
    getLatestCommittedContext: L,
    getActiveSummary: P,
    getPluginSummariesMap: q,
    getCircuitStateList: W,
    getModuleToggleItems: ne,
    buildDeclarativePanels: te,
    dispatchAction: j,
    createDynamicRealm: U,
    recompileCurrentFloor: (oe) => ie.recompileCurrentFloor(oe),
    retryFailedFloor: (oe) => ie.retryFailedFloor(oe)
  }), k = (oe = "normal", pe) => {
    var Te, Dt;
    const re = E1(_.floors, oe, _.floors.length), ge = h.getStagedDraftManager().getDraft() !== null;
    if (re.clearPrompt && !ge || h.getActivePluginIds().length === 0)
      return null;
    const Le = ((Te = re.ancestorState) == null ? void 0 : Te.meta.turnUid) ?? "turn_0", pt = ((Dt = re.ancestorState) == null ? void 0 : Dt.meta.swipeUid) ?? "swipe_turn_0_0", ft = _.floors.slice(-6).map((Yt) => ({
      role: Yt.role,
      content: Yt.content
    })), Me = I(), Ne = dy() !== null;
    return h.assembleContext({
      baseEnvelope: re.ancestorState,
      turnUid: Le,
      swipeUid: pt,
      recentMessages: ft,
      ...pe !== void 0 ? { queryText: pe } : {},
      includeDicePool: !0,
      includePluginGmPrompts: Me.includePluginGmPrompts,
      includeDynamicCodex: !Ne,
      promptPacks: V.getActiveMainGmPacks(),
      promptOverrides: Me.subApiPromptOverrides
    });
  };
  V.mountInitialPreset({
    includeDefault: r.registerDefaultPlugin !== !1,
    includePack: r.registerV2DefaultPack === !0
  }), r.mountTarget && (_.shell = de.mountShell(r.mountTarget, m));
  const K = kN({
    state: _,
    getFreshContext: o,
    scheduler: d,
    tokens: g,
    orchestrator: T,
    kernel: h,
    walStore: b,
    stageRendererRegistry: x,
    setPromptContext: $,
    assemblePromptContext: k,
    hydrateFromFreshChat: ie.hydrateFromFreshChat,
    seedInitVarIfNeeded: ie.seedInitVarIfNeeded,
    rebuildShellMessagesFromFloors: ie.rebuildShellMessagesFromFloors,
    refreshShellAndStage: J,
    syncAssistantFloor: ie.syncAssistantFloor,
    recoverChatWal: ie.recoverChatWal
  });
  K.attach(m);
  const se = ie.hydrateFromFreshChat();
  ie.seedInitVarIfNeeded(), J(), se.hostSnapshots.length > 0 && ie.recoverChatWal(se.chatId, se.hostSnapshots).catch((oe) => {
    _.disposed || (_.walNotice = `WAL 恢复异常：${oe instanceof Error ? oe.message : String(oe)}`);
  });
  const ue = (oe, pe) => (_.activeWorld = uf(o(), oe, pe), J(), _.activeWorld), me = () => {
    var oe;
    _.disposed || (_.disposed = !0, _.recordedGenerations.length = 0, $(""), g.dispose(), T.dispose(), h.dispose(), K.detach(), x.disposeAll(), O.dispose(), S.dispose(), b.dispose(), (oe = _.shell) == null || oe.dispose());
  };
  return {
    promptKey: u,
    walStore: b,
    stageRendererRegistry: x,
    customViewRegistry: E,
    registerPlugin: F,
    unregisterPlugin: H,
    getRegisteredPluginIds: () => [..._.pluginTargets.keys()],
    registerCustomView: w,
    registerStageRenderer: (oe) => x.register(oe),
    setActiveStageRenderer: (oe) => x.setActive(oe),
    mountLazyStagePack: O.mountLazyStagePack,
    mountLazyCustomView: O.mountLazyCustomView,
    mountLazyRulepackPreset: V.mountLazyRulepackPreset,
    registerRulepackPreset: V.registerRulepackPreset,
    switchRulepackPreset: V.switchRulepackPreset,
    listRulepackPresets: V.listRulepackPresets,
    loadHd2dStage: O.loadHd2dStage,
    loadStudioPaint: O.loadStudioPaint,
    setModuleEnabled: (oe, pe) => {
      const re = h.setModuleEnabled(oe, pe);
      return re.ok && J(), re;
    },
    getModuleToggleItems: ne,
    enterRealm: (oe) => {
      const pe = h.enterRealm(oe);
      return J(), pe;
    },
    createDynamicRealm: U,
    exitRealm: () => {
      h.exitRealm(), J();
    },
    listRealms: () => h.getRealmManager().listRealms(),
    getActiveRealm: () => h.getActiveRealm(),
    dispatchAction: j,
    getStagedDraft: () => h.getStagedDraftManager().getDraft(),
    discardStagedDraft: () => {
      const oe = h.getStagedDraftManager().discard();
      return oe && J(), oe;
    },
    buildDeclarativePanels: te,
    assemblePromptContext: k,
    getFloors: () => [..._.floors],
    getActiveSummary: P,
    getCircuitStates: W,
    getDiagnostics: () => y.list(),
    clearDiagnostics: () => {
      y.clear(), J();
    },
    getSettings: I,
    updateSettings: N,
    getWorldDomain: () => _.activeWorld,
    loadWorldDomain: ue,
    getRecordedGenerations: () => [..._.recordedGenerations],
    setPromptContext: $,
    runWithQuietReentrancyGuard: z,
    syncAssistantFloor: ie.syncAssistantFloor,
    recompileCurrentFloor: ie.recompileCurrentFloor,
    retryFailedFloor: ie.retryFailedFloor,
    recoverChatWal: ie.recoverChatWal,
    dispose: me
  };
}
let _o = null;
function zN() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const n = window.SillyTavern;
  if (!n || typeof n.getContext != "function")
    return null;
  _o && _o.dispose();
  const i = UN(() => {
    var u, d;
    return ((d = (u = window.SillyTavern) == null ? void 0 : u.getContext) == null ? void 0 : d.call(u)) ?? {};
  }, {
    mountTarget: document.body,
    registerV2DefaultPack: !0
  }), o = i.dispose, r = {
    ...i,
    dispose: () => {
      _o === r && (_o = null), o();
    }
  };
  return _o = r, r;
}
if (typeof window < "u" && typeof document < "u") {
  const n = () => {
    zN();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", n, { once: !0 }) : n();
}
export {
  Yd as C,
  dN as D,
  p1 as S,
  yN as a,
  zN as b,
  UN as c,
  Kv as d,
  jN as e,
  vN as f,
  ON as g,
  uf as h,
  pN as i,
  Vd as j,
  dy as k,
  Qv as l,
  Jv as p,
  uy as r,
  xN as s,
  mN as w
};

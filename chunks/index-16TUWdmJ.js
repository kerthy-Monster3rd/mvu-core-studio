var $x = Object.defineProperty;
var Lx = (n, i, o) => i in n ? $x(n, i, { enumerable: !0, configurable: !0, writable: !0, value: o }) : n[i] = o;
var ev = (n, i, o) => Lx(n, typeof i != "symbol" ? i + "" : i, o);
const Po = "clock.tick";
const n2 = 1;
function Sd(n, i) {
  const o = i == null ? void 0 : i[n.id], r = (o == null ? void 0 : o.enabled) !== void 0 ? o.enabled : n.defaultEnabled, c = typeof (o == null ? void 0 : o.content) == "string", f = c ? o.content : n.content, d = (o == null ? void 0 : o.enabled) !== void 0 && o.enabled !== n.defaultEnabled || c && o.content !== n.content;
  return { section: n, enabled: r, content: f, isCustomized: d };
}
function _d() {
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
      addEventListener(c, f) {
        if (n) {
          f();
          return;
        }
        o.add(f);
      },
      removeEventListener(c, f) {
        o.delete(f);
      }
    },
    abort(c) {
      if (n) return;
      n = !0, i = c;
      const f = [...o];
      o.clear();
      for (const d of f)
        d();
    }
  };
}
function sl(n) {
  let i = 0;
  for (let o = 0; o < n.length; o++) {
    const r = n.charCodeAt(o);
    if (r <= 127)
      i += 1;
    else if (r <= 2047)
      i += 2;
    else if (r >= 55296 && r <= 56319) {
      const c = o + 1 < n.length ? n.charCodeAt(o + 1) : 0;
      c >= 56320 && c <= 57343 ? (i += 4, o++) : i += 3;
    } else r >= 56320 && r <= 57343, i += 3;
  }
  return i;
}
const Bx = 8 * 1024, Hx = 16 * 1024, uu = "mvu_core_studio", Ix = 3, cu = 600, Ad = 3, dd = 6, Px = 1;
function Zv(n, i = 2166136261) {
  let o = i >>> 0;
  for (let r = 0; r < n.length; r++)
    o ^= n.charCodeAt(r), o = Math.imul(o, 16777619);
  return o >>> 0;
}
function tv(n, i = 2166136261) {
  return Zv(n, i).toString(16).padStart(8, "0");
}
function qx(n) {
  return n.replace(/\r\n?/g, `
`).trim();
}
function xn(n) {
  const i = qx(n), o = tv(i, 2166136261), r = tv(`${i.length}${i}`, 2654435769);
  return `${o}${r}`;
}
function Vx(n) {
  let i = n >>> 0;
  return () => {
    i = i + 1831565813 >>> 0;
    let o = Math.imul(i ^ i >>> 15, 1 | i);
    return o = o + Math.imul(o ^ o >>> 7, 61 | o) ^ o, ((o ^ o >>> 14) >>> 0) / 4294967296;
  };
}
function Wo(n, i, o = 0) {
  const r = n.replace(/[^a-zA-Z0-9_-]/g, "") || "uid", c = xn(`${r}:${o}:${i}`);
  return `${r}-${c}`;
}
function Ct(n) {
  if (typeof n != "object" || n === null || Array.isArray(n))
    return !1;
  const i = Object.getPrototypeOf(n);
  return i === Object.prototype || i === null;
}
function Ot(n, i = 32) {
  const o = /* @__PURE__ */ new Set(), r = (c, f, d) => {
    if (d > i)
      return {
        ok: !1,
        reason: "MAX_DEPTH_EXCEEDED",
        path: f,
        detail: `Nesting depth exceeded limit (${i})`
      };
    if (c === null)
      return { ok: !0 };
    const m = typeof c;
    if (m === "string" || m === "boolean")
      return { ok: !0 };
    if (m === "number")
      return Number.isFinite(c) ? { ok: !0 } : {
        ok: !1,
        reason: "NON_FINITE_NUMBER",
        path: f,
        detail: `Non-finite number (${String(c)}) is not allowed`
      };
    if (m === "bigint")
      return {
        ok: !1,
        reason: "BIGINT",
        path: f,
        detail: "BigInt values are not JSON-serializable"
      };
    if (m === "symbol")
      return {
        ok: !1,
        reason: "SYMBOL",
        path: f,
        detail: "Symbol values are not JSON-serializable"
      };
    if (m === "function")
      return {
        ok: !1,
        reason: "FUNCTION",
        path: f,
        detail: "Function values are not JSON-serializable"
      };
    if (m === "undefined")
      return {
        ok: !1,
        reason: "UNDEFINED_VALUE",
        path: f,
        detail: "Undefined values are not permitted in persisted state"
      };
    if (typeof c == "object" && c !== null) {
      if (o.has(c))
        return {
          ok: !1,
          reason: "CIRCULAR_REFERENCE",
          path: f,
          detail: "Circular reference detected"
        };
      if (Array.isArray(c)) {
        o.add(c);
        for (let h = 0; h < c.length; h++) {
          const v = r(c[h], `${f}[${h}]`, d + 1);
          if (!v.ok)
            return o.delete(c), v;
        }
        return o.delete(c), { ok: !0 };
      }
      if (!Ct(c))
        return {
          ok: !1,
          reason: "UNSUPPORTED_OBJECT",
          path: f,
          detail: "Only plain JSON objects and arrays are allowed"
        };
      o.add(c);
      const g = Object.keys(c);
      for (const h of g) {
        const v = r(c[h], `${f}.${h}`, d + 1);
        if (!v.ok)
          return o.delete(c), v;
      }
      return o.delete(c), { ok: !0 };
    }
    return {
      ok: !1,
      reason: "UNSUPPORTED_OBJECT",
      path: f,
      detail: "Unsupported value type"
    };
  };
  return r(n, "$", 0);
}
function Ee(n) {
  const i = /* @__PURE__ */ new Set(), o = (r) => {
    if (!(typeof r != "object" || r === null) && !i.has(r)) {
      if (i.add(r), Array.isArray(r)) {
        for (const c of r)
          o(c);
        Object.freeze(r);
        return;
      }
      if (Ct(r)) {
        for (const c of Object.keys(r))
          o(r[c]);
        Object.freeze(r);
        return;
      }
      Object.freeze(r);
    }
  };
  return o(n), n;
}
function Pe(n, i = 32) {
  const o = Ot(n, i);
  if (!o.ok)
    throw new TypeError(`Cannot clone non-serializable value at ${o.path}: ${o.detail}`);
  const r = (c) => {
    if (c === null || typeof c != "object")
      return c;
    if (Array.isArray(c))
      return c.map((f) => r(f));
    if (Ct(c)) {
      const f = {};
      for (const d of Object.keys(c))
        f[d] = r(c[d]);
      return f;
    }
    return c;
  };
  return r(n);
}
const Gx = "mvu-full-snapshot-v1";
function Yx(n) {
  return n === "idle" || n === "streaming" || n === "syncing_state" || n === "committed" || n === "sync_failed" || n === "stale";
}
function Xx(n) {
  if (!Ct(n))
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
function Fx(n) {
  if (!Ct(n))
    return null;
  const i = n.turn, o = n.elapsedHours, r = n.elapsedMinutes;
  return typeof i != "number" || !Number.isInteger(i) || i < 0 || typeof o != "number" || !Number.isFinite(o) || o < 0 || typeof r != "number" || !Number.isFinite(r) || r < 0 ? null : { turn: i, elapsedHours: o, elapsedMinutes: r };
}
function Kx(n) {
  if (!Ct(n))
    return null;
  const i = n.turnUid, o = n.swipeUid, r = n.contentFingerprint, c = n.status, f = n.updatedAtMs, d = Xx(n.schemaVersions);
  if (typeof i != "string" || i.length === 0 || typeof o != "string" || o.length === 0 || typeof r != "string" || r.length === 0 || !Yx(c) || typeof f != "number" || !Number.isFinite(f) || f < 0 || d === null)
    return null;
  let m;
  if (n.activeRealmId !== void 0) {
    if (typeof n.activeRealmId != "string" || n.activeRealmId.trim().length === 0)
      return null;
    m = n.activeRealmId;
  }
  let g;
  if (n.enabledModuleIds !== void 0) {
    if (!Array.isArray(n.enabledModuleIds) || !n.enabledModuleIds.every((v) => typeof v == "string" && v.trim().length > 0))
      return null;
    g = [...n.enabledModuleIds];
  }
  let h;
  if (n.logicalClock !== void 0) {
    const v = Fx(n.logicalClock);
    if (v === null)
      return null;
    h = v;
  }
  return {
    turnUid: i,
    swipeUid: o,
    contentFingerprint: r,
    status: c,
    updatedAtMs: f,
    schemaVersions: d,
    ...m !== void 0 ? { activeRealmId: m } : {},
    ...g !== void 0 ? { enabledModuleIds: g } : {},
    ...h !== void 0 ? { logicalClock: h } : {}
  };
}
function Xf(n) {
  if (!Ct(n))
    return null;
  const i = Kx(n.meta);
  if (i === null)
    return null;
  const o = n.namespaces;
  if (!Ct(o) || !Ot(o).ok)
    return null;
  const c = {};
  for (const f of Object.keys(o))
    c[f] = Pe(o[f]);
  return Ee({
    meta: i,
    namespaces: c
  });
}
function fu(n) {
  const i = Bx, o = Hx;
  if (!Number.isFinite(i) || i <= 0 || !Number.isFinite(o) || o < i)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: Gx,
    encode(r) {
      const c = Ot(r);
      if (!c.ok)
        return {
          ok: !1,
          payload: "",
          byteLength: 0,
          warning: !1,
          exceededHardLimit: !1,
          reason: "NON_SERIALIZABLE",
          detail: `${c.path}: ${c.detail}`
        };
      const f = Xf(r);
      if (f === null)
        return {
          ok: !1,
          payload: "",
          byteLength: 0,
          warning: !1,
          exceededHardLimit: !1,
          reason: "INVALID_ENVELOPE",
          detail: "Envelope failed structural validation"
        };
      const d = JSON.stringify(f), m = sl(d);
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
        payload: d,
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
          const c = JSON.parse(r);
          return Xf(c);
        } catch {
          return null;
        }
      }
      return Xf(r);
    }
  };
}
function Qx(n, i, o) {
  return o !== void 0 ? {
    mvu_turn_uid: n,
    mvu_swipe_uid: i,
    mvu_state_payload: o
  } : {
    mvu_turn_uid: n,
    mvu_swipe_uid: i
  };
}
function qo(n, i, o, r) {
  var g;
  const c = Zx(n);
  let f = !1;
  const d = c.map((h) => h.swipeUid !== i ? h : (f = !0, {
    ...h,
    mirroredTurnUid: n.turnUid,
    status: o,
    state: r
  }));
  if (!f)
    throw new Error(`Swipe '${i}' does not exist on floor '${n.turnUid}'`);
  return (n.activeSwipeUid ?? ((g = d[0]) == null ? void 0 : g.swipeUid)) === i ? {
    ...n,
    status: o,
    state: r,
    swipes: d
  } : {
    ...n,
    swipes: d
  };
}
function Zx(n) {
  var o, r;
  return n.swipes && n.swipes.length > 0 ? n.swipes : [
    {
      swipeUid: n.activeSwipeUid ?? ((o = n.state) == null ? void 0 : o.meta.swipeUid) ?? `${n.turnUid}-s0`,
      mirroredTurnUid: n.turnUid,
      sendDate: n.sendDate ?? "",
      content: n.content,
      contentFingerprint: ((r = n.state) == null ? void 0 : r.meta.contentFingerprint) ?? xn(n.content),
      status: n.status,
      state: n.state
    }
  ];
}
function Jx(n) {
  return n.dryRun || n.rawType === "quiet" || n.quietReentrancyDepth > 0;
}
function Li(n, i, o) {
  var f;
  let r = n.length - 1;
  if (i === "swipe" || i === "regenerate" || i === "continue")
    if (typeof o == "number")
      r = Math.min(o - 1, n.length - 1);
    else {
      let d = -1;
      for (let m = n.length - 1; m >= 0; m--)
        if (((f = n[m]) == null ? void 0 : f.role) === "assistant") {
          d = m;
          break;
        }
      r = d >= 0 ? d - 1 : n.length - 1;
    }
  let c = null;
  for (let d = r; d >= 0; d--) {
    const m = n[d];
    if (m && m.role === "assistant" && m.status === "committed" && m.state !== null) {
      c = m;
      break;
    }
  }
  return {
    mode: i,
    ancestorFloor: c,
    ancestorState: c ? c.state : null,
    shouldWriteBack: i !== "impersonate"
  };
}
function Wx(n, i, o) {
  const r = Li(n, i, o);
  let c = null;
  for (let d = n.length - 1; d >= 0; d--) {
    const m = n[d];
    if (m && m.role === "assistant") {
      c = m;
      break;
    }
  }
  const f = (i === "normal" || i === "impersonate") && c !== null && c.status === "sync_failed";
  return {
    mode: i,
    ancestorFloor: r.ancestorFloor,
    ancestorState: r.ancestorState,
    shouldWriteBack: r.shouldWriteBack,
    clearPrompt: r.ancestorFloor === null,
    hasPendingRetryHint: f
  };
}
function Jv(n, i) {
  var f;
  if (n.role !== "assistant" || n.status === "idle")
    return n;
  const o = n.state ? {
    meta: {
      ...n.state.meta,
      status: "stale",
      updatedAtMs: i
    },
    namespaces: n.state.namespaces
  } : null, r = n.activeSwipeUid, c = (f = n.swipes) == null ? void 0 : f.map((d) => {
    if (r !== void 0 && d.swipeUid !== r)
      return d;
    const m = d.state ? {
      meta: {
        ...d.state.meta,
        status: "stale",
        updatedAtMs: i
      },
      namespaces: d.state.namespaces
    } : null;
    return {
      ...d,
      status: "stale",
      state: m
    };
  });
  return {
    ...n,
    status: "stale",
    state: o,
    ...c ? { swipes: c } : {}
  };
}
function e1(n, i, o, r) {
  const c = n.findIndex((v) => v.turnUid === i);
  if (c < 0)
    return {
      floors: [...n],
      staleTurnUids: [],
      changed: !1
    };
  const f = n[c];
  if (!f)
    return {
      floors: [...n],
      staleTurnUids: [],
      changed: !1
    };
  const d = xn(f.content), m = xn(o);
  if (d === m)
    return {
      floors: [...n],
      staleTurnUids: [],
      changed: !1
    };
  const g = [];
  return {
    floors: n.map((v, y) => {
      var b;
      if (y < c)
        return v;
      if (y === c) {
        const _ = (b = v.swipes) == null ? void 0 : b.map((N) => {
          if (v.activeSwipeUid !== void 0 && N.swipeUid !== v.activeSwipeUid)
            return N;
          const x = N.state ? {
            meta: {
              ...N.state.meta,
              contentFingerprint: m,
              status: v.role === "assistant" ? "stale" : N.state.meta.status,
              updatedAtMs: r
            },
            namespaces: N.state.namespaces
          } : null;
          return {
            ...N,
            content: o,
            contentFingerprint: m,
            status: v.role === "assistant" ? "stale" : N.status,
            state: x
          };
        });
        if (v.role === "assistant") {
          g.push(v.turnUid);
          const N = v.state ? {
            meta: {
              ...v.state.meta,
              contentFingerprint: m,
              status: "stale",
              updatedAtMs: r
            },
            namespaces: v.state.namespaces
          } : null;
          return {
            ...v,
            content: o,
            status: "stale",
            state: N,
            ..._ ? { swipes: _ } : {}
          };
        }
        return {
          ...v,
          content: o,
          ..._ ? { swipes: _ } : {}
        };
      }
      return v.role === "assistant" && v.status !== "idle" ? (g.push(v.turnUid), Jv(v, r)) : v;
    }),
    staleTurnUids: g,
    changed: !0
  };
}
function t1(n, i, o) {
  const r = n.findIndex((d) => d.turnUid === i);
  if (r < 0)
    return {
      floors: [...n],
      staleTurnUids: [],
      changed: !1
    };
  const c = [], f = [];
  for (let d = 0; d < n.length; d++) {
    const m = n[d];
    !m || d === r || (d > r && m.role === "assistant" && m.status !== "idle" ? (c.push(m.turnUid), f.push(Jv(m, o))) : f.push(m));
  }
  return {
    floors: f,
    staleTurnUids: c,
    changed: !0
  };
}
function Wv(n) {
  const i = (n == null ? void 0 : n.createAbortController) ?? _d, o = (n == null ? void 0 : n.swipeDebounceMs) ?? cu;
  let r = 1, c = 0;
  const f = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), m = (g) => {
    const h = [...d.values()];
    d.clear();
    for (const v of h)
      v.controller.abort(g);
  };
  return {
    getChatEpoch() {
      return r;
    },
    getLatestGenerationToken() {
      return c;
    },
    getSwipeDebounceMs() {
      return o;
    },
    issueToken(g) {
      if (g.supersedePrior ?? !0)
        m("generation_superseded");
      else
        for (const [b, _] of d.entries())
          _.token.floorTurnUid === g.floorTurnUid && (d.delete(b), _.controller.abort("floor_superseded"));
      c += 1, f.set(g.floorTurnUid, c);
      const v = i(), y = {
        chatEpoch: r,
        generationToken: c,
        floorTurnUid: g.floorTurnUid,
        swipeUid: g.swipeUid,
        signal: v.signal
      };
      return d.set(c, { token: y, controller: v }), y;
    },
    validate(g) {
      if (g.chatEpoch !== r)
        return { valid: !1, reason: "CHAT_EPOCH_MISMATCH" };
      const h = f.get(g.floorTurnUid);
      return h === void 0 || g.generationToken !== h ? { valid: !1, reason: "GENERATION_SUPERSEDED" } : g.signal.aborted ? { valid: !1, reason: "SIGNAL_ABORTED" } : { valid: !0 };
    },
    invalidateFloor(g, h = "floor_invalidated") {
      f.delete(g);
      let v = 0;
      for (const [y, b] of d.entries())
        b.token.floorTurnUid === g && (d.delete(y), b.controller.abort(h), v++);
      return v;
    },
    advanceChatEpoch(g = "chat_changed") {
      return r += 1, c = 0, f.clear(), m(g), r;
    },
    completeToken(g) {
      const h = d.get(g.generationToken);
      h && h.token.chatEpoch === g.chatEpoch && d.delete(g.generationToken);
    },
    dispose() {
      f.clear(), m("disposed");
    }
  };
}
const Ed = Ee([
  { tagName: "think", minDepth: 0, mode: "strip" }
]);
function n1(n, i) {
  const o = /* @__PURE__ */ new Map();
  for (const r of n) {
    const c = r.tagName.trim().toLowerCase();
    c && o.set(c, r);
  }
  for (const r of i) {
    const c = r.tagName.trim().toLowerCase();
    c && o.set(c, r);
  }
  return Ee([...o.values()]);
}
function a1(n) {
  return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function l1(n, i) {
  const o = a1(i.tagName.trim());
  if (!o)
    return n;
  const r = new RegExp(`<${o}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${o}>`, "gi"), c = i.mode === "collapse" ? i.placeholder ?? "" : "";
  return n.replace(r, c);
}
function i1(n, i, o = Ed) {
  let r = n;
  for (const c of o)
    i >= c.minDepth && (r = l1(r, c));
  return r.replace(/\n{3,}/g, `

`).trim();
}
function o1(n, i = Ed) {
  const o = n.length;
  return Ee(
    n.map((r, c) => {
      const f = o - 1 - c;
      return {
        role: r.role,
        content: i1(r.content, f, i)
      };
    })
  );
}
const nv = [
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
function e0(n, i, o = 0, r = "mvu-v2-rng") {
  const c = Number.isInteger(o) && o >= 0 ? o : 0, f = Zv(`${r}${n}${i}${c}`), d = Vx(f), m = () => d(), g = (y, b) => {
    const _ = Math.ceil(Math.min(y, b)), N = Math.floor(Math.max(y, b));
    if (N <= _)
      return _;
    const x = N - _ + 1;
    return _ + Math.floor(d() * x);
  };
  return {
    nextFloat: m,
    nextInt: g,
    rollDice: (y, b) => {
      const _ = Math.max(0, Math.min(64, Math.floor(y))), N = Math.max(2, Math.min(1e3, Math.floor(b))), x = [];
      for (let k = 0; k < _; k++)
        x.push(g(1, N));
      return x;
    },
    pick: (y) => {
      if (y.length === 0)
        throw new RangeError("Cannot pick from an empty array");
      const b = g(0, y.length - 1);
      return y[b];
    }
  };
}
function r1(n) {
  var N;
  const i = n.salt ?? "mvu-v2-dice-pool", o = Math.max(0, Math.min(20, Math.floor(n.d20Count ?? 6))), r = Math.max(0, Math.min(20, Math.floor(n.d100Count ?? 3))), c = Math.max(0, Math.min(12, Math.floor(n.damageCountPerDie ?? 4))), f = Math.max(0, Math.min(nv.length, Math.floor(n.mbtiCount ?? 3))), d = e0(n.turnUid, n.swipeUid, 0, i), m = d.rollDice(o, 20), g = d.rollDice(r, 100), h = {
    d4: d.rollDice(c, 4),
    d6: d.rollDice(c, 6),
    d8: d.rollDice(c, 8),
    d10: d.rollDice(c, 10),
    d12: d.rollDice(c, 12)
  }, v = [...nv], y = [];
  for (let x = 0; x < f && v.length > 0; x++) {
    const k = d.nextInt(0, v.length - 1), K = v[k];
    K !== void 0 && (y.push(K), v.splice(k, 1));
  }
  const b = [];
  if (n.customDice && n.customDice.length > 0)
    for (const x of n.customDice) {
      const k = Math.max(2, Math.min(1e3, Math.floor(x.sides))), K = Math.max(0, Math.min(20, Math.floor(x.count)));
      if (K === 0) continue;
      const E = ((N = x.label) == null ? void 0 : N.trim()) || `d${k}`;
      b.push({
        label: E,
        sides: k,
        rolls: d.rollDice(K, k)
      });
    }
  const _ = {};
  m.length > 0 && (_.d20 = m), g.length > 0 && (_.d100 = g);
  for (const [x, k] of Object.entries(h))
    k.length > 0 && (_[x] = k);
  for (const x of b)
    _[x.label] = x.rolls;
  return Ee({
    seedKey: `${n.turnUid}:${n.swipeUid}`,
    pools: _,
    d20: m,
    d100: g,
    damageDice: h,
    ...b.length > 0 ? { customDice: b } : {},
    mbtiCandidates: y
  });
}
function s1(n) {
  const i = ["[DETERMINISTIC_DICE_POOL]"];
  n.d20.length > 0 && i.push(`d20: [${n.d20.join(", ")}]`), n.d100.length > 0 && i.push(`d100: [${n.d100.join(", ")}]`);
  const o = [], r = ["d4", "d6", "d8", "d10", "d12"];
  for (const c of r) {
    const f = n.damageDice[c];
    f.length > 0 && o.push(`${c}=[${f.join(",")}]`);
  }
  if (o.length > 0 && i.push(`damage: ${o.join(" ")}`), n.customDice && n.customDice.length > 0) {
    const c = n.customDice.filter((f) => f.rolls.length > 0).map((f) => `${f.label}=[${f.rolls.join(",")}]`);
    c.length > 0 && i.push(`custom: ${c.join(" ")}`);
  }
  return n.mbtiCandidates.length > 0 && i.push(`mbti: [${n.mbtiCandidates.join(", ")}]`), i.join(`
`);
}
const u1 = 4096;
function c1(n) {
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
function f1(n, i) {
  return n.scope === "global" ? !0 : n.scope === "hub" ? i === null : !(i === null || n.realmId !== void 0 && n.realmId !== i.realmId);
}
function d1(n, i) {
  for (const o of i) {
    const r = o.trim().toLowerCase();
    if (r.length > 0 && n.includes(r))
      return !0;
  }
  return !1;
}
function m1(n) {
  const i = n.activeRealm ?? null, o = n.includePluginGmPrompts !== !1, r = n.includeDynamicCodex !== !1, c = [], f = [];
  if (o) {
    const ae = new Set(n.activeModulePrompts.map((re) => re.pluginId)), G = /* @__PURE__ */ new Set(), le = [];
    for (const re of n.promptPacks ?? [])
      for (const F of re.sections) {
        if (F.target !== "main_gm" || F.linkedPluginId && (G.add(F.linkedPluginId), !ae.has(F.linkedPluginId)))
          continue;
        const w = Sd(F, n.promptOverrides);
        if (!w.enabled) continue;
        const ie = w.content.trim();
        ie && le.push({
          order: F.order,
          id: F.linkedPluginId ?? F.id,
          content: ie
        });
      }
    const ne = [
      ...le.map((re) => ({ ...re, raw: !0 })),
      ...n.activeModulePrompts.filter(
        (re) => !G.has(re.pluginId) && re.gmPrompt.trim().length > 0
      ).map((re) => ({
        order: re.order,
        id: re.pluginId,
        content: re.gmPrompt.trim(),
        raw: !1
      }))
    ].sort((re, F) => re.order !== F.order ? re.order - F.order : re.id < F.id ? -1 : re.id > F.id ? 1 : 0);
    for (const re of ne)
      f.push(re.id), c.push(re.raw ? re.content : `[MODULE:${re.id}]
${re.content}`);
  }
  i != null && i.rulesPrompt && i.rulesPrompt.trim().length > 0 && c.push(`[REALM:${i.realmId}]
${i.rulesPrompt.trim()}`);
  const d = c.join(`

`), m = sl(d), g = n.recentMessages ?? [], h = [];
  for (const ae of n.activeModulePrompts)
    ae.denoiseRules && h.push(...ae.denoiseRules);
  const v = n.denoiseRules ? n.denoiseRules : n1(Ed, h), y = o1(g, v), b = Math.max(1, Math.floor(n.codexScanWindow ?? 4)), N = y.slice(-b).map((ae) => ae.content);
  n.queryText && n.queryText.trim().length > 0 && N.push(n.queryText), i && N.push(i.name, i.realmId);
  const x = N.join(`
`).toLowerCase(), k = [];
  if (r)
    for (const ae of n.dynamicCodexEntries ?? []) {
      if (!f1(ae, i))
        continue;
      const G = ae.content.trim();
      G && k.push({
        id: ae.id,
        keys: ae.keys,
        alwaysOn: !!ae.alwaysOn,
        priority: ae.priority,
        content: G
      });
    }
  for (const ae of n.staticWorldbookEntries ?? []) {
    const G = c1(ae);
    G !== null && k.push(G);
  }
  k.sort((ae, G) => ae.priority !== G.priority ? G.priority - ae.priority : ae.id < G.id ? -1 : ae.id > G.id ? 1 : 0);
  const K = Math.max(0, Math.floor(n.maxCodexBytes ?? u1)), E = [], C = [];
  let O = 0;
  for (const ae of k) {
    if (!(ae.alwaysOn || d1(x, ae.keys)))
      continue;
    const le = `[CODEX:${ae.id}]
${ae.content}`, ne = C.length > 0 ? 2 : 0, re = sl(le);
    O + ne + re > K || (C.push(le), E.push(ae.id), O += ne + re);
  }
  const j = C.join(`

`), R = sl(j), D = [];
  n.logicalClock && D.push(
    `[LOGICAL_CLOCK] Turn ${n.logicalClock.turn} | +${n.logicalClock.elapsedHours}h ${n.logicalClock.elapsedMinutes}m`
  );
  const q = Object.entries(n.activeSummaries ?? {}).filter(([, ae]) => ae.trim().length > 0).sort(([ae], [G]) => ae < G ? -1 : ae > G ? 1 : 0);
  if (q.length > 0) {
    const ae = q.map(([G, le]) => `- ${G}: ${le.trim()}`);
    D.push(`[LIVE_STATE]
${ae.join(`
`)}`);
  }
  const Z = n.pendingFacts ?? [];
  if (Z.length > 0) {
    const ae = Z.map(
      (G) => `- (#${G.seq} ${G.pluginId}.${G.actionType}) ${G.summary}`
    );
    D.push(`[EXECUTED_ACTIONS]
${ae.join(`
`)}`);
  }
  const Q = n.dicePool ?? null;
  Q !== null && D.push(s1(Q));
  const ee = D.join(`

`), oe = sl(ee), de = [d, j, ee].filter((ae) => ae.length > 0).join(`

`);
  return Ee({
    layerA: {
      text: d,
      byteLength: m,
      includedPluginIds: f
    },
    layerB: {
      text: j,
      byteLength: R,
      denoisedMessages: y,
      recalledCodexIds: E
    },
    layerC: {
      text: ee,
      byteLength: oe,
      pendingFactCount: Z.length,
      dicePool: Q
    },
    combinedPrompt: de,
    totalBytes: sl(de)
  });
}
function g1(n) {
  const i = (n == null ? void 0 : n.scope) ?? "global", o = (n == null ? void 0 : n.criticality) ?? "critical", r = (n == null ? void 0 : n.extractionMode) ?? "subapi", c = (n == null ? void 0 : n.toggleable) ?? !0, f = (n == null ? void 0 : n.defaultEnabled) ?? !0, d = n == null ? void 0 : n.order, m = typeof d == "number" && Number.isFinite(d) ? Math.floor(d) : 100, g = n != null && n.customViewSlots ? [...n.customViewSlots] : [], h = n != null && n.emits ? [...n.emits] : [], v = n != null && n.listens ? [...n.listens] : [];
  return Ee({
    scope: i,
    criticality: o,
    extractionMode: r,
    toggleable: c,
    defaultEnabled: f,
    order: m,
    ...(n == null ? void 0 : n.displayName) !== void 0 ? { displayName: n.displayName } : {},
    ...(n == null ? void 0 : n.description) !== void 0 ? { description: n.description } : {},
    customViewSlots: g,
    emits: h,
    listens: v,
    ...(n == null ? void 0 : n.dicePoolSpec) !== void 0 ? { dicePoolSpec: n.dicePoolSpec } : {},
    ...(n == null ? void 0 : n.denoiseRules) !== void 0 ? { denoiseRules: n.denoiseRules } : {}
  });
}
function h1(n) {
  if (!n.realmId || n.realmId.trim().length === 0)
    throw new Error("RealmStateSlot.realmId must be a non-empty string");
  const i = Ot(n);
  if (!i.ok)
    throw new TypeError(
      `RealmStateSlot is not JSON-serializable at ${i.path}: ${i.detail}`
    );
  const o = Pe(n);
  return Ee(o);
}
function p1() {
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  let r = null;
  const c = (d) => {
    var v, y;
    const m = n.get(d);
    if (!m || !(i.get(d) ?? m.defaultEnabled))
      return !1;
    const h = r !== null ? o.get(r) ?? null : null;
    return h !== null ? (v = h.disabledModuleIds) != null && v.includes(d) ? !1 : (y = h.enabledModuleIds) != null && y.includes(d) ? !0 : m.scope === "global" || m.scope === "realm" : m.scope === "global" || m.scope === "hub";
  }, f = (d) => {
    const m = [];
    for (const [g, h] of n.entries())
      d != null && d.has(g) || c(g) && m.push({ id: g, order: h.order });
    return m.sort((g, h) => g.order !== h.order ? g.order - h.order : g.id < h.id ? -1 : g.id > h.id ? 1 : 0), m.map((g) => g.id);
  };
  return {
    registerModule(d, m) {
      const g = g1(m);
      return n.set(d, g), i.has(d) || i.set(d, g.defaultEnabled), g;
    },
    unregisterModule(d) {
      return i.delete(d), n.delete(d);
    },
    getManifest(d) {
      return n.get(d) ?? null;
    },
    setModuleEnabled(d, m) {
      const g = n.get(d);
      return g ? !m && !g.toggleable ? {
        ok: !1,
        reason: `Module '${d}' is non-toggleable and cannot be disabled`
      } : (i.set(d, m), { ok: !0 }) : { ok: !1, reason: `Module '${d}' is not registered` };
    },
    isModuleEnabledFlag(d) {
      const m = n.get(d);
      return m ? i.get(d) ?? m.defaultEnabled : !1;
    },
    isModuleActive: c,
    enterRealm(d) {
      const m = h1(d);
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
    getOrderedActiveModuleIds: f,
    getSubApiExtractableModuleIds(d) {
      return f(d).filter((m) => {
        const g = n.get(m);
        return g !== void 0 && g.extractionMode !== "none";
      });
    },
    getToggleSnapshot() {
      var g;
      const d = {}, m = [...n.keys()].sort();
      for (const h of m)
        d[h] = i.get(h) ?? ((g = n.get(h)) == null ? void 0 : g.defaultEnabled) ?? !0;
      return Ee(d);
    },
    restoreToggles(d) {
      for (const [m, g] of Object.entries(d)) {
        const h = n.get(m);
        if (h) {
          if (!g && !h.toggleable) {
            i.set(m, !0);
            continue;
          }
          i.set(m, !!g);
        }
      }
    }
  };
}
const av = Ee({
  turn: 0,
  elapsedHours: 0,
  elapsedMinutes: 0
});
function v1(n) {
  return Ct(n) ? typeof n.turn == "number" && Number.isInteger(n.turn) && n.turn >= 0 && typeof n.elapsedHours == "number" && Number.isFinite(n.elapsedHours) && n.elapsedHours >= 0 && typeof n.elapsedMinutes == "number" && Number.isFinite(n.elapsedMinutes) && n.elapsedMinutes >= 0 : !1;
}
function y1(n) {
  return !(!Ct(n) || typeof n.factId != "string" || n.factId.length === 0 || typeof n.seq != "number" || !Number.isInteger(n.seq) || n.seq < 1 || typeof n.pluginId != "string" || n.pluginId.length === 0 || typeof n.actionType != "string" || n.actionType.length === 0 || typeof n.summary != "string" || typeof n.createdAtMs != "number" || !Number.isFinite(n.createdAtMs) || n.createdAtMs < 0 || n.tags !== void 0 && (!Array.isArray(n.tags) || !n.tags.every((i) => typeof i == "string")) || n.payload !== void 0 && !Ct(n.payload));
}
function b1(n) {
  if (!Ct(n) || typeof n.baseTurnUid != "string" || typeof n.baseSwipeUid != "string" || typeof n.actionSeq != "number" || !Number.isInteger(n.actionSeq) || n.actionSeq < 0 || typeof n.updatedAtMs != "number" || !Number.isFinite(n.updatedAtMs) || n.updatedAtMs < 0 || n.activeRealmId !== null && typeof n.activeRealmId != "string" || !v1(n.logicalClock) || !Ct(n.draftNamespaces) || !Array.isArray(n.pendingFacts) || !n.pendingFacts.every(y1) || !Ot(n).ok)
    return null;
  const o = Pe(n);
  return Ee(o);
}
function x1() {
  let n = null;
  const i = (o, r) => n !== null && n.baseTurnUid === o && n.baseSwipeUid === r;
  return {
    getDraft() {
      return n;
    },
    isCompatibleWith: i,
    commitDraftStep(o) {
      const r = Ot(o.draftNamespaces);
      if (!r.ok)
        throw new TypeError(
          `StagedDraft namespaces not serializable at ${r.path}: ${r.detail}`
        );
      const c = i(o.baseTurnUid, o.baseSwipeUid) ? n : null, f = ((c == null ? void 0 : c.actionSeq) ?? 0) + 1, d = [
        ...(c == null ? void 0 : c.pendingFacts) ?? [],
        ...o.appendedFacts
      ], m = Ee({
        baseTurnUid: o.baseTurnUid,
        baseSwipeUid: o.baseSwipeUid,
        actionSeq: f,
        updatedAtMs: o.updatedAtMs,
        activeRealmId: o.activeRealmId,
        logicalClock: {
          turn: o.logicalClock.turn,
          elapsedHours: o.logicalClock.elapsedHours,
          elapsedMinutes: o.logicalClock.elapsedMinutes
        },
        draftNamespaces: Pe(o.draftNamespaces),
        pendingFacts: Pe(d)
      });
      return n = m, m;
    },
    consumeIfCompatible(o, r) {
      if (!i(o, r))
        return n = null, null;
      const c = n;
      return n = null, c;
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
      const c = b1(r);
      return c === null ? null : (n = c, c);
    }
  };
}
function Pl(n) {
  return n instanceof Error ? n.message || n.name : String(n);
}
function S1(n, i) {
  const o = typeof i.turnsDelta == "number" && Number.isFinite(i.turnsDelta) ? Math.max(0, Math.floor(i.turnsDelta)) : 0, r = typeof i.hoursDelta == "number" && Number.isFinite(i.hoursDelta) ? Math.max(0, Math.floor(i.hoursDelta)) : 0, c = typeof i.minutesDelta == "number" && Number.isFinite(i.minutesDelta) ? Math.max(0, Math.floor(i.minutesDelta)) : 0, f = n.elapsedMinutes + c, d = Math.floor(f / 60), m = f % 60;
  return {
    turn: n.turn + o,
    elapsedHours: n.elapsedHours + r + d,
    elapsedMinutes: m
  };
}
function lv(n) {
  return n.turn > 0 || n.elapsedHours > 0 || n.elapsedMinutes > 0;
}
function _1(n) {
  return Ct(n) ? !!(n.rejected === !0 && typeof n.reason == "string" || Object.hasOwn(n, "nextState")) : !1;
}
function A1(n) {
  const i = Ot(n);
  if (!i.ok)
    throw new TypeError(
      `WorldDomainSnapshot is not JSON-serializable at ${i.path}: ${i.detail}`
    );
  const o = n.metadata !== void 0 ? Pe(n.metadata) : void 0, r = {
    worldId: n.worldId,
    characterId: n.characterId,
    loreEntries: [...n.loreEntries],
    ...o !== void 0 ? { metadata: o } : {}
  };
  return Ee(r);
}
function E1(n) {
  return n === "neutral" || n === "positive" || n === "warning" || n === "critical";
}
function Hs(n) {
  if (!Array.isArray(n))
    return { ok: !1, message: "Stage cues must be an array of StageCue objects" };
  const i = [];
  for (let o = 0; o < n.length; o++) {
    const r = n[o];
    if (!Ct(r))
      return { ok: !1, message: `StageCue[${o}] must be a plain object` };
    if (typeof r.type != "string" || r.type.trim().length === 0)
      return { ok: !1, message: `StageCue[${o}].type must be a non-empty string` };
    if (!Array.isArray(r.actors) || !r.actors.every((g) => typeof g == "string"))
      return { ok: !1, message: `StageCue[${o}].actors must be a string array` };
    if (!E1(r.tone))
      return { ok: !1, message: `StageCue[${o}].tone is invalid` };
    if (!Ct(r.deltas))
      return { ok: !1, message: `StageCue[${o}].deltas must be a plain object` };
    const c = {};
    for (const g of Object.keys(r.deltas)) {
      const h = r.deltas[g];
      if (typeof h == "number") {
        if (!Number.isFinite(h))
          return { ok: !1, message: `StageCue[${o}].deltas.${g} must be finite` };
        c[g] = h;
      } else if (typeof h == "string" || typeof h == "boolean")
        c[g] = h;
      else
        return {
          ok: !1,
          message: `StageCue[${o}].deltas.${g} must be finite number, string, or boolean`
        };
    }
    let f;
    if (r.tags !== void 0) {
      if (!Array.isArray(r.tags) || !r.tags.every((g) => typeof g == "string"))
        return { ok: !1, message: `StageCue[${o}].tags must be a string array` };
      f = [...r.tags];
    }
    let d;
    if (r.payload !== void 0) {
      if (!Ct(r.payload))
        return { ok: !1, message: `StageCue[${o}].payload must be a plain object` };
      const g = Ot(r.payload);
      if (!g.ok)
        return {
          ok: !1,
          message: `StageCue[${o}].payload is not serializable at ${g.path}: ${g.detail}`
        };
      const h = Pe(r.payload);
      if (!Ct(h))
        return { ok: !1, message: `StageCue[${o}].payload failed clone validation` };
      d = h;
    }
    const m = {
      type: r.type,
      actors: [...r.actors],
      deltas: c,
      tone: r.tone,
      ...f !== void 0 ? { tags: f } : {},
      ...d !== void 0 ? { payload: d } : {}
    };
    i.push(Ee(m));
  }
  return { ok: !0, cues: Ee(i) };
}
function iv(n, i, o, r, c, f, d, m) {
  if (!n || n.length === 0)
    return [];
  const g = [];
  for (let h = 0; h < n.length; h++) {
    const v = n[h];
    if (!v || typeof v.summary != "string")
      continue;
    let y;
    if (v.payload !== void 0 && Ot(v.payload).ok) {
      const N = Pe(v.payload);
      Ct(N) && (y = N);
    }
    const b = {
      factId: Wo(
        "fact",
        `${f}:${d}:${r}:${i}:${o}:${v.summary}`,
        m + h
      ),
      seq: r,
      pluginId: i,
      actionType: o,
      summary: v.summary,
      ...v.tags ? { tags: [...v.tags] } : {},
      ...y !== void 0 ? { payload: y } : {},
      createdAtMs: c
    };
    g.push(Ee(b));
  }
  return g;
}
function C1(n, i) {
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
          return { ok: !1, phase: "initialState", message: Pl(m) };
        }
      const f = o.namespaces[n.id], d = o.meta.schemaVersions[n.id];
      if (d !== n.schemaVersion)
        try {
          const m = typeof d == "number" ? d : 0;
          return { ok: !0, state: n.migrate(f, m) };
        } catch (m) {
          return { ok: !1, phase: "migrate", message: Pl(m) };
        }
      return { ok: !0, state: f };
    },
    validateDelta(o) {
      const r = n.extractionSpec.validate(o);
      return r.ok ? { ok: !0, value: r.value } : { ok: !1, message: r.reason };
    },
    reduce(o, r, c) {
      const f = o, d = r;
      return n.reduce(f, d, c);
    },
    ...n.reduceV2 ? (() => {
      const o = n.reduceV2;
      return {
        reduceV2(r, c, f) {
          return o(r, c, f);
        }
      };
    })() : {},
    ...n.handleAction ? (() => {
      const o = n.handleAction;
      return {
        handleAction(r, c, f, d) {
          return o(r, c, f, d);
        }
      };
    })() : {},
    ...n.handleEvent ? (() => {
      const o = n.handleEvent;
      return {
        handleEvent(r, c, f) {
          return o(r, c, f);
        }
      };
    })() : {},
    ...n.buildCodexEntries ? (() => {
      const o = n.buildCodexEntries;
      return {
        buildCodexEntries(r, c) {
          return o(r, c);
        }
      };
    })() : {},
    ...n.buildDeclarativePanel ? (() => {
      const o = n.buildDeclarativePanel;
      return {
        buildDeclarativePanel(r, c) {
          return o(r, c);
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
function N1(n) {
  const i = A1(n.world), o = n.codec ?? fu(), r = n.circuitBreakerThreshold ?? Ix;
  if (!Number.isInteger(r) || r < 1)
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  const c = n.tokenManager ?? Wv(), f = n.realmManager ?? p1(), d = n.stagedDraftManager ?? x1(), m = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), h = () => {
    const E = /* @__PURE__ */ new Set();
    for (const [C, O] of g.entries())
      O.status === "circuit_open" && E.add(C);
    return E;
  }, v = () => {
    const E = {};
    for (const [C, O] of g.entries())
      E[C] = Ee({
        pluginId: C,
        consecutiveFailures: O.consecutiveFailures,
        threshold: r,
        status: O.status,
        ...O.lastError !== void 0 ? { lastError: O.lastError } : {},
        ...O.trippedAtMs !== void 0 ? { trippedAtMs: O.trippedAtMs } : {}
      });
    return Ee(E);
  }, y = (E, C, O) => {
    const j = g.get(E);
    j && (j.consecutiveFailures += 1, j.lastError = C, j.consecutiveFailures >= r ? (j.status = "circuit_open", j.trippedAtMs = O) : j.status = "degraded");
  }, b = (E) => {
    const C = g.get(E);
    C && (C.consecutiveFailures = 0, C.status = "healthy", delete C.lastError, delete C.trippedAtMs);
  }, _ = (E, C) => ({
    world: i,
    activeRealm: f.getActiveRealm(),
    logicalClock: Ee({ ...C }),
    readNamespace(O) {
      if (Object.hasOwn(E, O))
        return E[O];
    }
  }), N = (E, C, O, j, R) => ({
    ..._(E, C),
    turnUid: O,
    swipeUid: j,
    actionSeq: R,
    rng: e0(O, j, R)
  }), x = (E, C, O, j, R, D, q, Z) => {
    const Q = [...E];
    let ee = O;
    const oe = [], ue = [], de = [];
    let ae = 0, G = Z;
    for (; Q.length > 0; ) {
      const le = Q.shift();
      if (!le)
        break;
      if (le.hop > 8)
        return {
          ok: !1,
          failureCode: "MAX_EVENT_HOPS_EXCEEDED",
          reason: `DomainEvent '${le.input.type}' exceeded max hop limit (8)`,
          logicalClock: ee,
          emittedEvents: oe,
          emittedFacts: ue,
          stageCues: de
        };
      const ne = Ot(le.input.payload);
      if (!ne.ok)
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${le.input.type}' payload not serializable at ${ne.path}: ${ne.detail}`,
          logicalClock: ee,
          emittedEvents: oe,
          emittedFacts: ue,
          stageCues: de
        };
      const re = Pe(le.input.payload);
      if (!Ct(re))
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${le.input.type}' payload must be a plain object`,
          logicalClock: ee,
          emittedEvents: oe,
          emittedFacts: ue,
          stageCues: de
        };
      const F = Ee({
        eventId: Wo(
          "evt",
          `${j}:${R}:${D}:${le.sourcePluginId}:${le.input.type}:${le.hop}`,
          ae++
        ),
        sourcePluginId: le.sourcePluginId,
        hop: le.hop,
        type: le.input.type,
        ...le.input.targetPluginId !== void 0 ? { targetPluginId: le.input.targetPluginId } : {},
        payload: re
      });
      oe.push(F), F.type === Po && (ee = S1(ee, F.payload));
      const w = [];
      if (F.targetPluginId !== void 0) {
        const ie = m.get(F.targetPluginId), me = g.get(F.targetPluginId);
        ie != null && ie.handleEvent && (me == null ? void 0 : me.status) !== "circuit_open" && f.isModuleActive(ie.id) && w.push(ie.id);
      } else {
        const ie = [...m.keys()].sort();
        for (const me of ie) {
          if (me === F.sourcePluginId)
            continue;
          const T = m.get(me), I = g.get(me);
          T != null && T.handleEvent && (I == null ? void 0 : I.status) !== "circuit_open" && f.isModuleActive(me) && w.push(me);
        }
      }
      for (const ie of w) {
        const me = m.get(ie);
        if (!(me != null && me.handleEvent))
          continue;
        const T = Object.hasOwn(C, ie) ? Ee(Pe(C[ie])) : Ee(
          Pe(
            me.resolveBaseState(null).ok ? me.resolveBaseState(null).state : {}
          )
        ), I = N(
          C,
          ee,
          j,
          R,
          D
        );
        let se;
        try {
          se = me.handleEvent(T, F, I);
        } catch (z) {
          return {
            ok: !1,
            failureCode: "PLUGIN_EXCEPTION",
            reason: `Plugin '${ie}' threw in handleEvent('${F.type}'): ${Pl(z)}`,
            logicalClock: ee,
            emittedEvents: oe,
            emittedFacts: ue,
            stageCues: de
          };
        }
        if (se.rejected === !0)
          return {
            ok: !1,
            failureCode: "TRANSACTION_REJECTED",
            reason: se.reason,
            logicalClock: ee,
            emittedEvents: oe,
            emittedFacts: ue,
            stageCues: de
          };
        const ce = Ot(se.nextState);
        if (!ce.ok)
          return {
            ok: !1,
            failureCode: "NON_SERIALIZABLE_STATE",
            reason: `Plugin '${ie}' produced non-serializable state at ${ce.path}: ${ce.detail}`,
            logicalClock: ee,
            emittedEvents: oe,
            emittedFacts: ue,
            stageCues: de
          };
        if (C[ie] = Ee(Pe(se.nextState)), se.cues && se.cues.length > 0) {
          const z = Hs(se.cues);
          if (!z.ok)
            return {
              ok: !1,
              failureCode: "NON_SERIALIZABLE_STATE",
              reason: `Plugin '${ie}' emitted invalid StageCue: ${z.message}`,
              logicalClock: ee,
              emittedEvents: oe,
              emittedFacts: ue,
              stageCues: de
            };
          de.push(...z.cues);
        }
        if (se.actionFacts && se.actionFacts.length > 0) {
          const z = iv(
            se.actionFacts,
            ie,
            `event:${F.type}`,
            D,
            q,
            j,
            R,
            G
          );
          G += z.length, ue.push(...z);
        }
        if (se.events && se.events.length > 0)
          for (const z of se.events)
            Q.push({
              sourcePluginId: ie,
              hop: F.hop + 1,
              input: z
            });
      }
    }
    return {
      ok: !0,
      logicalClock: ee,
      emittedEvents: oe,
      emittedFacts: ue,
      stageCues: de
    };
  }, k = (E, C, O) => {
    const j = C ?? (E == null ? void 0 : E.meta.turnUid) ?? "", R = O ?? (E == null ? void 0 : E.meta.swipeUid) ?? "", D = d.isCompatibleWith(j, R) ? d.getDraft() : null, q = {};
    if (E)
      for (const Q of Object.keys(E.namespaces))
        q[Q] = Pe(E.namespaces[Q]);
    if (D)
      for (const Q of Object.keys(D.draftNamespaces))
        q[Q] = Pe(D.draftNamespaces[Q]);
    for (const [Q, ee] of m.entries())
      if (!Object.hasOwn(q, Q)) {
        const oe = ee.resolveBaseState(E);
        oe.ok && Ot(oe.state).ok && (q[Q] = Pe(oe.state));
      }
    const Z = D ? { ...D.logicalClock } : E != null && E.meta.logicalClock ? { ...E.meta.logicalClock } : { ...av };
    return { namespaces: q, logicalClock: Z, compatibleDraft: D };
  }, K = (E) => {
    var ie, me;
    const C = k(
      E.baseEnvelope,
      E.baseTurnUid,
      E.baseSwipeUid
    ), O = Ee(
      Pe(C.namespaces)
    ), j = Ee({ ...C.logicalClock }), R = (((ie = C.compatibleDraft) == null ? void 0 : ie.actionSeq) ?? 0) + 1, D = (T, I) => ({
      ok: !1,
      failureCode: T,
      reason: I,
      draftNamespaces: O,
      logicalClock: j,
      emittedEvents: [],
      emittedFacts: [],
      stageCues: [],
      stagedDraft: d.getDraft()
    }), q = E.params ?? {}, Z = Ot(q);
    if (!Z.ok)
      return D(
        "NON_SERIALIZABLE_STATE",
        `Action params not serializable at ${Z.path}: ${Z.detail}`
      );
    const Q = Ee(Pe(q)), ee = Pe(
      C.namespaces
    );
    let oe = { ...C.logicalClock };
    const ue = [], de = [], ae = [];
    if (E.pluginId === "kernel" && E.actionType === Po)
      ue.push({
        sourcePluginId: "kernel",
        hop: 1,
        input: {
          type: Po,
          payload: Q
        }
      });
    else {
      const T = m.get(E.pluginId);
      if (!T)
        return D("PLUGIN_NOT_FOUND", `Plugin '${E.pluginId}' is not registered`);
      const I = g.get(E.pluginId);
      if ((I == null ? void 0 : I.status) === "circuit_open")
        return D("PLUGIN_CIRCUIT_OPEN", `Plugin '${E.pluginId}' circuit breaker is open`);
      if (!f.isModuleActive(E.pluginId))
        return D("PLUGIN_INACTIVE", `Plugin '${E.pluginId}' is currently inactive`);
      if (!T.handleAction)
        return D(
          "ACTION_NOT_SUPPORTED",
          `Plugin '${E.pluginId}' does not implement handleAction`
        );
      const se = Ee(Pe(ee[E.pluginId])), ce = N(
        ee,
        oe,
        E.baseTurnUid,
        E.baseSwipeUid,
        R
      );
      let z;
      try {
        z = T.handleAction(se, E.actionType, Q, ce);
      } catch (he) {
        return D("PLUGIN_EXCEPTION", Pl(he));
      }
      if (z.rejected === !0)
        return D("TRANSACTION_REJECTED", z.reason);
      const ye = Ot(z.nextState);
      if (!ye.ok)
        return D(
          "NON_SERIALIZABLE_STATE",
          `Non-serializable action state at ${ye.path}: ${ye.detail}`
        );
      if (ee[E.pluginId] = Ee(Pe(z.nextState)), z.cues && z.cues.length > 0) {
        const he = Hs(z.cues);
        if (!he.ok)
          return D("NON_SERIALIZABLE_STATE", he.message);
        ae.push(...he.cues);
      }
      if (z.actionFacts && z.actionFacts.length > 0 && de.push(
        ...iv(
          z.actionFacts,
          E.pluginId,
          E.actionType,
          R,
          E.nowMs,
          E.baseTurnUid,
          E.baseSwipeUid,
          0
        )
      ), z.events && z.events.length > 0)
        for (const he of z.events)
          ue.push({
            sourcePluginId: E.pluginId,
            hop: 1,
            input: he
          });
    }
    const G = x(
      ue,
      ee,
      oe,
      E.baseTurnUid,
      E.baseSwipeUid,
      R,
      E.nowMs,
      de.length
    );
    if (!G.ok)
      return D(
        G.failureCode ?? "TRANSACTION_REJECTED",
        G.reason ?? "Event cascade rejected"
      );
    oe = G.logicalClock;
    const le = Ee([...de, ...G.emittedFacts]), ne = Ee([...ae, ...G.stageCues]), re = Ee(
      Pe(ee)
    ), F = Ee({ ...oe });
    let w = d.getDraft();
    return E.persistToStagedDraft !== !1 && (w = d.commitDraftStep({
      baseTurnUid: E.baseTurnUid,
      baseSwipeUid: E.baseSwipeUid,
      updatedAtMs: E.nowMs,
      activeRealmId: ((me = f.getActiveRealm()) == null ? void 0 : me.realmId) ?? null,
      logicalClock: F,
      draftNamespaces: re,
      appendedFacts: le
    })), {
      ok: !0,
      draftNamespaces: re,
      logicalClock: F,
      emittedEvents: Ee(G.emittedEvents),
      emittedFacts: le,
      stageCues: ne,
      stagedDraft: w
    };
  };
  return {
    getWorldDomain() {
      return i;
    },
    getTokenManager() {
      return c;
    },
    getCodec() {
      return o;
    },
    getRealmManager() {
      return f;
    },
    getStagedDraftManager() {
      return d;
    },
    registerPlugin(E) {
      if (!E.id || E.id.trim().length === 0)
        throw new Error("Plugin id must be a non-empty string");
      if (!Number.isInteger(E.schemaVersion) || E.schemaVersion < 1)
        throw new Error(`Plugin '${E.id}' schemaVersion must be a positive integer`);
      if (m.has(E.id))
        throw new Error(`Plugin '${E.id}' is already registered`);
      const C = f.registerModule(E.id, E.manifest);
      m.set(E.id, C1(E, C)), g.set(E.id, {
        consecutiveFailures: 0,
        status: "healthy"
      });
    },
    unregisterPlugin(E) {
      return g.delete(E), f.unregisterModule(E), m.delete(E);
    },
    listPluginIds() {
      return [...m.keys()];
    },
    getPluginManifest(E) {
      return f.getManifest(E);
    },
    setModuleEnabled(E, C) {
      return f.setModuleEnabled(E, C);
    },
    enterRealm(E) {
      return f.enterRealm(E);
    },
    exitRealm() {
      f.exitRealm();
    },
    getActiveRealm() {
      return f.getActiveRealm();
    },
    getActivePluginIds() {
      return f.getOrderedActiveModuleIds(h());
    },
    getSubApiExtractablePluginIds() {
      return f.getSubApiExtractableModuleIds(h());
    },
    getCircuitStates() {
      return v();
    },
    resetPluginCircuit(E) {
      const C = g.get(E);
      return C ? (C.consecutiveFailures = 0, C.status = "healthy", delete C.lastError, delete C.trippedAtMs, !0) : !1;
    },
    formatSummaries(E) {
      const C = {};
      if (!E)
        return C;
      for (const [O, j] of m.entries()) {
        const R = g.get(O);
        if ((R == null ? void 0 : R.status) !== "circuit_open" && f.isModuleActive(O) && Object.hasOwn(E.namespaces, O))
          try {
            C[O] = j.formatSummary(E.namespaces[O]);
          } catch {
          }
      }
      return C;
    },
    dispatchAction: K,
    tickClock(E) {
      const C = {};
      return E.payload.turnsDelta !== void 0 && (C.turnsDelta = E.payload.turnsDelta), E.payload.hoursDelta !== void 0 && (C.hoursDelta = E.payload.hoursDelta), E.payload.minutesDelta !== void 0 && (C.minutesDelta = E.payload.minutesDelta), E.payload.reason !== void 0 && (C.reason = E.payload.reason), K({
        pluginId: "kernel",
        actionType: Po,
        params: C,
        baseEnvelope: E.baseEnvelope,
        baseTurnUid: E.baseTurnUid,
        baseSwipeUid: E.baseSwipeUid,
        nowMs: E.nowMs,
        ...E.persistToStagedDraft !== void 0 ? { persistToStagedDraft: E.persistToStagedDraft } : {}
      });
    },
    assembleContext(E) {
      var Q, ee, oe;
      const C = k(
        E.baseEnvelope,
        ((Q = E.baseEnvelope) == null ? void 0 : Q.meta.turnUid) ?? "",
        ((ee = E.baseEnvelope) == null ? void 0 : ee.meta.swipeUid) ?? ""
      ), O = f.getOrderedActiveModuleIds(h()), j = _(C.namespaces, C.logicalClock), R = [], D = [], q = {};
      for (const ue of O) {
        const de = m.get(ue);
        if (de && (de.gmPrompt && de.gmPrompt.trim().length > 0 && R.push({
          pluginId: ue,
          order: de.manifest.order,
          gmPrompt: de.gmPrompt
        }), Object.hasOwn(C.namespaces, ue))) {
          const ae = Ee(Pe(C.namespaces[ue]));
          try {
            const G = de.formatSummary(ae);
            G.trim().length > 0 && (q[ue] = G);
          } catch {
          }
          if (de.buildCodexEntries)
            try {
              const G = de.buildCodexEntries(ae, j);
              Array.isArray(G) && D.push(...G);
            } catch {
            }
        }
      }
      const Z = E.includeDicePool ? r1({
        turnUid: E.turnUid,
        swipeUid: E.swipeUid
      }) : null;
      return m1({
        activeModulePrompts: R,
        activeRealm: f.getActiveRealm(),
        ...E.recentMessages ? { recentMessages: E.recentMessages } : {},
        ...E.queryText !== void 0 ? { queryText: E.queryText } : {},
        dynamicCodexEntries: D,
        ...E.staticWorldbookEntries ? { staticWorldbookEntries: E.staticWorldbookEntries } : {},
        activeSummaries: q,
        pendingFacts: ((oe = C.compatibleDraft) == null ? void 0 : oe.pendingFacts) ?? [],
        logicalClock: lv(C.logicalClock) ? C.logicalClock : null,
        dicePool: Z,
        ...E.denoiseRules ? { denoiseRules: E.denoiseRules } : {},
        ...E.maxCodexBytes !== void 0 ? { maxCodexBytes: E.maxCodexBytes } : {},
        ...E.codexScanWindow !== void 0 ? { codexScanWindow: E.codexScanWindow } : {},
        ...E.promptPacks ? { promptPacks: E.promptPacks } : {},
        ...E.promptOverrides ? { promptOverrides: E.promptOverrides } : {},
        ...E.includePluginGmPrompts !== void 0 ? { includePluginGmPrompts: E.includePluginGmPrompts } : {},
        ...E.includeDynamicCodex !== void 0 ? { includeDynamicCodex: E.includeDynamicCodex } : {}
      });
    },
    buildDeclarativePanels(E) {
      const C = k(
        E,
        (E == null ? void 0 : E.meta.turnUid) ?? "",
        (E == null ? void 0 : E.meta.swipeUid) ?? ""
      ), O = f.getOrderedActiveModuleIds(h()), j = _(C.namespaces, C.logicalClock), R = [];
      for (const D of O) {
        const q = m.get(D);
        if (q != null && q.buildDeclarativePanel && Object.hasOwn(C.namespaces, D))
          try {
            const Z = Ee(Pe(C.namespaces[D])), Q = q.buildDeclarativePanel(Z, j);
            if (Q !== null && Ot(Q).ok) {
              const oe = Ee(Pe(Q));
              R.push({
                spec: oe,
                order: Q.order ?? q.manifest.order
              });
            }
          } catch {
          }
      }
      return R.sort((D, q) => D.order !== q.order ? D.order - q.order : D.spec.pluginId < q.spec.pluginId ? -1 : D.spec.pluginId > q.spec.pluginId ? 1 : 0), Ee(R.map((D) => D.spec));
    },
    commitTurn(E) {
      if (E.token !== void 0) {
        const z = c.validate(E.token);
        if (!z.valid)
          return {
            status: "sync_failed",
            failureReason: "TOKEN_INVALIDATED",
            tokenInvalidationReason: z.reason,
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: [],
            skippedCircuitOpenPlugins: [],
            circuitStates: v()
          };
      }
      const C = E.ancestorState ? Ee({
        meta: {
          ...E.ancestorState.meta,
          schemaVersions: { ...E.ancestorState.meta.schemaVersions }
        },
        namespaces: Pe(E.ancestorState.namespaces)
      }) : null, O = (C == null ? void 0 : C.meta.turnUid) ?? "", j = (C == null ? void 0 : C.meta.swipeUid) ?? "", R = d.isCompatibleWith(O, j) ? d.getDraft() : null;
      let D = R ? { ...R.logicalClock } : C != null && C.meta.logicalClock ? { ...C.meta.logicalClock } : { ...av };
      const q = [], Z = [], Q = E.rawDeltas ?? {}, ee = [], oe = {}, ue = {}, de = [...m.values()];
      for (const z of de) {
        const ye = g.get(z.id), he = z.manifest.criticality === "optional";
        if ((ye == null ? void 0 : ye.status) === "circuit_open") {
          Z.push(z.id), R && Object.hasOwn(R.draftNamespaces, z.id) ? (oe[z.id] = Pe(R.draftNamespaces[z.id]), ue[z.id] = z.schemaVersion) : C && Object.hasOwn(C.namespaces, z.id) && (oe[z.id] = Pe(C.namespaces[z.id]), ue[z.id] = C.meta.schemaVersions[z.id] ?? z.schemaVersion);
          continue;
        }
        if (!f.isModuleActive(z.id)) {
          R && Object.hasOwn(R.draftNamespaces, z.id) ? (oe[z.id] = Pe(R.draftNamespaces[z.id]), ue[z.id] = z.schemaVersion) : C && Object.hasOwn(C.namespaces, z.id) && (oe[z.id] = Pe(C.namespaces[z.id]), ue[z.id] = C.meta.schemaVersions[z.id] ?? z.schemaVersion);
          continue;
        }
        const fe = z.resolveBaseState(C, R == null ? void 0 : R.draftNamespaces);
        if (!fe.ok) {
          q.push({
            pluginId: z.id,
            phase: fe.phase,
            message: fe.message
          }), y(z.id, fe.message, E.updatedAtMs), C && Object.hasOwn(C.namespaces, z.id) && (oe[z.id] = Pe(C.namespaces[z.id]), ue[z.id] = C.meta.schemaVersions[z.id] ?? z.schemaVersion);
          continue;
        }
        const ve = Ot(fe.state);
        if (!ve.ok) {
          const Te = `Non-serializable base state at ${ve.path}: ${ve.detail}`;
          q.push({
            pluginId: z.id,
            phase: "serialize",
            message: Te
          }), y(z.id, Te, E.updatedAtMs);
          continue;
        }
        const Ne = Ee(Pe(fe.state)), et = Object.hasOwn(Q, z.id);
        if (z.manifest.extractionMode === "none" && !et) {
          oe[z.id] = Ne, ue[z.id] = z.schemaVersion, ee.push({
            entry: z,
            frozenBaseState: Ne,
            validatedDelta: void 0,
            skipReduce: !0
          });
          continue;
        }
        const ct = et ? Q[z.id] : {};
        let it;
        try {
          const Te = z.validateDelta(ct);
          if (!Te.ok) {
            if (q.push({
              pluginId: z.id,
              phase: "validate",
              message: Te.message
            }), he) {
              y(z.id, Te.message, E.updatedAtMs), oe[z.id] = Ne, ue[z.id] = z.schemaVersion;
              continue;
            }
            return {
              status: "sync_failed",
              failureReason: "DELTA_VALIDATION_FAILED",
              envelope: null,
              encodeResult: null,
              budgetWarning: !1,
              stageCues: [],
              pluginErrors: q,
              skippedCircuitOpenPlugins: Z,
              circuitStates: v()
            };
          }
          it = Te.value;
        } catch (Te) {
          const pt = Pl(Te);
          q.push({
            pluginId: z.id,
            phase: "validate",
            message: pt
          }), y(z.id, pt, E.updatedAtMs), oe[z.id] = Ne, ue[z.id] = z.schemaVersion;
          continue;
        }
        const He = Ot(it);
        if (!He.ok) {
          const Te = `Non-serializable validated delta at ${He.path}: ${He.detail}`;
          if (q.push({
            pluginId: z.id,
            phase: "validate",
            message: Te
          }), he) {
            y(z.id, Te, E.updatedAtMs), oe[z.id] = Ne, ue[z.id] = z.schemaVersion;
            continue;
          }
          return {
            status: "sync_failed",
            failureReason: "DELTA_VALIDATION_FAILED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: q,
            skippedCircuitOpenPlugins: Z,
            circuitStates: v()
          };
        }
        ee.push({
          entry: z,
          frozenBaseState: Ne,
          validatedDelta: Ee(Pe(it)),
          skipReduce: !1
        });
      }
      const ae = /* @__PURE__ */ new Set(), G = [], le = [], ne = {};
      for (const z of ee)
        ne[z.entry.id] = z.frozenBaseState;
      for (const z of ee) {
        if (z.skipReduce) {
          ae.add(z.entry.id);
          continue;
        }
        const ye = z.entry.manifest.criticality === "optional";
        try {
          let he;
          if (z.entry.reduceV2) {
            const ve = N(
              ne,
              D,
              E.turnUid,
              E.swipeUid,
              0
            ), Ne = z.entry.reduceV2(z.frozenBaseState, z.validatedDelta, ve);
            if (_1(Ne)) {
              if (Ne.rejected === !0) {
                if (q.push({
                  pluginId: z.entry.id,
                  phase: "reduce",
                  message: Ne.reason
                }), ye) {
                  y(z.entry.id, Ne.reason, E.updatedAtMs), oe[z.entry.id] = z.frozenBaseState, ue[z.entry.id] = z.entry.schemaVersion;
                  continue;
                }
                return {
                  status: "sync_failed",
                  failureReason: "TRANSACTION_REJECTED",
                  envelope: null,
                  encodeResult: null,
                  budgetWarning: !1,
                  stageCues: [],
                  pluginErrors: q,
                  skippedCircuitOpenPlugins: Z,
                  circuitStates: v()
                };
              }
              if (he = Ne.nextState, Ne.cues && Ne.cues.length > 0) {
                const et = Hs(Ne.cues);
                et.ok && le.push(...et.cues);
              }
              if (Ne.events && Ne.events.length > 0)
                for (const et of Ne.events)
                  G.push({
                    sourcePluginId: z.entry.id,
                    hop: 1,
                    input: et
                  });
            } else
              he = Ne;
          } else
            he = z.entry.reduce(
              z.frozenBaseState,
              z.validatedDelta,
              i
            );
          const fe = Ot(he);
          if (!fe.ok) {
            const ve = `Non-serializable reduced state at ${fe.path}: ${fe.detail}`;
            q.push({
              pluginId: z.entry.id,
              phase: "serialize",
              message: ve
            }), y(z.entry.id, ve, E.updatedAtMs), oe[z.entry.id] = z.frozenBaseState, ue[z.entry.id] = z.entry.schemaVersion;
            continue;
          }
          oe[z.entry.id] = Ee(Pe(he)), ue[z.entry.id] = z.entry.schemaVersion, ae.add(z.entry.id);
        } catch (he) {
          const fe = Pl(he);
          q.push({
            pluginId: z.entry.id,
            phase: "reduce",
            message: fe
          }), y(z.entry.id, fe, E.updatedAtMs), oe[z.entry.id] = z.frozenBaseState, ue[z.entry.id] = z.entry.schemaVersion;
        }
      }
      if (E.clockTick) {
        const z = {};
        E.clockTick.turnsDelta !== void 0 && (z.turnsDelta = E.clockTick.turnsDelta), E.clockTick.hoursDelta !== void 0 && (z.hoursDelta = E.clockTick.hoursDelta), E.clockTick.minutesDelta !== void 0 && (z.minutesDelta = E.clockTick.minutesDelta), E.clockTick.reason !== void 0 && (z.reason = E.clockTick.reason), G.push({
          sourcePluginId: "kernel",
          hop: 1,
          input: {
            type: Po,
            payload: z
          }
        });
      }
      if (G.length > 0) {
        const z = x(
          G,
          oe,
          D,
          E.turnUid,
          E.swipeUid,
          0,
          E.updatedAtMs,
          0
        );
        if (!z.ok)
          return q.push({
            pluginId: "kernel",
            phase: "handleEvent",
            message: z.reason ?? "DomainEvent cascade failed"
          }), {
            status: "sync_failed",
            failureReason: z.failureCode === "MAX_EVENT_HOPS_EXCEEDED" ? "MAX_EVENT_HOPS_EXCEEDED" : "TRANSACTION_REJECTED",
            envelope: null,
            encodeResult: null,
            budgetWarning: !1,
            stageCues: [],
            pluginErrors: q,
            skippedCircuitOpenPlugins: Z,
            circuitStates: v()
          };
        D = z.logicalClock, le.push(...z.stageCues);
      }
      const re = Object.keys(oe).sort(), F = {}, w = {};
      for (const z of re) {
        F[z] = oe[z];
        const ye = ue[z];
        ye !== void 0 && (w[z] = ye);
      }
      const ie = f.getActiveRealm(), me = [...m.keys()].some(
        (z) => !f.isModuleActive(z)
      ), T = f.getOrderedActiveModuleIds(h()), I = lv(D) || (C == null ? void 0 : C.meta.logicalClock) !== void 0, se = Ee({
        meta: {
          turnUid: E.turnUid,
          swipeUid: E.swipeUid,
          contentFingerprint: xn(E.content),
          status: "committed",
          updatedAtMs: E.updatedAtMs,
          schemaVersions: w,
          ...ie !== null ? { activeRealmId: ie.realmId } : {},
          ...me || ie !== null ? { enabledModuleIds: T } : {},
          ...I ? { logicalClock: D } : {}
        },
        namespaces: F
      }), ce = o.encode(se);
      if (!ce.ok)
        return {
          status: "sync_failed",
          failureReason: "CODEC_REJECTED",
          envelope: null,
          encodeResult: ce,
          budgetWarning: ce.warning,
          stageCues: [],
          pluginErrors: q,
          skippedCircuitOpenPlugins: Z,
          circuitStates: v()
        };
      R !== null && d.consumeIfCompatible(O, j);
      for (const z of ee) {
        const ye = z.entry.id;
        if (ae.has(ye)) {
          if (!z.entry.postCommit) {
            b(ye);
            continue;
          }
          try {
            const he = z.entry.postCommit(se.namespaces, i), fe = Hs(he);
            if (!fe.ok) {
              q.push({
                pluginId: ye,
                phase: "postCommit",
                message: fe.message
              }), y(ye, fe.message, E.updatedAtMs);
              continue;
            }
            le.push(...fe.cues), b(ye);
          } catch (he) {
            const fe = Pl(he);
            q.push({
              pluginId: ye,
              phase: "postCommit",
              message: fe
            }), y(ye, fe, E.updatedAtMs);
          }
        }
      }
      return E.token !== void 0 && c.completeToken(E.token), {
        status: "committed",
        envelope: se,
        encodeResult: ce,
        budgetWarning: ce.warning,
        stageCues: Ee(le),
        pluginErrors: q,
        skippedCircuitOpenPlugins: Z,
        circuitStates: v()
      };
    },
    dispose() {
      d.discard(), c.dispose();
    }
  };
}
function T1(n, i, o, r, c) {
  return {
    chatId: n,
    sendDate: i,
    normalizedContentFingerprint: xn(o),
    envelope: r,
    savedAtMs: c
  };
}
function md(n, i, o = Ad) {
  const r = Math.max(1, Math.floor(o)), c = n.filter((m) => m.chatId !== i.chatId), d = n.filter((m) => m.chatId === i.chatId).concat(i).sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-r);
  return [...c, ...d];
}
function M1(n, i, o = dd, r = Ad) {
  const c = md(n, i, r), f = Math.max(1, Math.floor(o));
  return [...c].sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-f);
}
function k1(n, i) {
  return n === null ? !0 : n.meta.updatedAtMs < i.meta.updatedAtMs;
}
function D1(n, i, o, r) {
  if (n.chatId !== i)
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry: n
    };
  const f = (r ?? fu()).decode(n.envelope);
  if (f === null || f.meta.status !== "committed")
    return {
      action: "discard",
      reason: "INVALID_ENVELOPE",
      entry: n
    };
  let d = -1, m = -1, g = "active", h = null;
  for (const v of o) {
    if (v.role !== "assistant")
      continue;
    const y = v.swipes && v.activeSwipeIndex >= 0 && v.activeSwipeIndex < v.swipes.length ? v.swipes[v.activeSwipeIndex] : void 0, b = (y == null ? void 0 : y.sendDate) ?? v.sendDate, _ = (y == null ? void 0 : y.content) ?? v.content, N = xn(_);
    if (b === n.sendDate && N === n.normalizedContentFingerprint) {
      d = v.messageIndex, m = v.activeSwipeIndex, g = "active", h = y ? y.existingEnvelope : v.existingEnvelope;
      break;
    }
    if (v.swipes && v.swipes.length > 0) {
      for (let x = 0; x < v.swipes.length; x++) {
        if (x === v.activeSwipeIndex)
          continue;
        const k = v.swipes[x];
        if (!k)
          continue;
        const K = k.sendDate ?? v.sendDate, E = xn(k.content);
        if (K === n.sendDate && E === n.normalizedContentFingerprint) {
          d = v.messageIndex, m = x, g = "swipe_scan", h = k.existingEnvelope;
          break;
        }
      }
      if (d >= 0)
        break;
    }
  }
  return d < 0 ? {
    action: "discard",
    reason: "NO_MATCHING_ASSISTANT_FLOOR",
    entry: n
  } : k1(h, f) ? {
    action: "recover",
    messageIndex: d,
    matchedSwipeIndex: m,
    matchedVia: g,
    entry: n
  } : {
    action: "discard",
    reason: "EXISTING_STATE_NEWER_OR_EQUAL",
    entry: n
  };
}
function O1(n, i, o, r) {
  const c = fu(), f = [], d = /* @__PURE__ */ new Map();
  for (const m of n) {
    const g = D1(m, i, o, c);
    if (g.action === "discard") {
      f.push(g);
      continue;
    }
    const h = `${g.messageIndex}:${g.matchedSwipeIndex}`, v = d.get(h);
    v ? g.entry.envelope.meta.updatedAtMs > v.entry.envelope.meta.updatedAtMs ? (f.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: v.entry
    }), d.set(h, g)) : f.push({
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry: g.entry
    }) : d.set(h, g);
  }
  return {
    recoveries: [...d.values()],
    discards: f
  };
}
const w1 = Ee({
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
    lockedSwipeDebounceMs: cu
  }
}), R1 = Ee({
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
}), j1 = Ee({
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
}), U1 = Ee({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), z1 = Ee({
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
  promptStoreKey: uu,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), $1 = Ee({
  probeId: "f",
  releaseBranch: "st-release",
  v001Files: ["index.js", "legacy-v1.txt", "manifest.json"],
  duplicatePublishSkipped: !0,
  v002Files: ["index.js", "manifest.json"],
  removedLegacyFiles: ["legacy-v1.txt"],
  ffOnlyPullExitCode: 0,
  forcePushUsed: !1
});
Ee({
  environment: {
    stVersion: "1.19.1",
    stCommit: "82b64a4",
    viewport: "390x844",
    consoleErrors: 0,
    pageErrors: 0
  },
  probeA: w1,
  probeB: R1,
  probeC: j1,
  probeD: U1,
  probeE: z1,
  probeF: $1
});
const L1 = 200;
function B1(n) {
  var g, h, v, y, b, _, N, x;
  const i = [], o = /* @__PURE__ */ new Set(), r = (k) => {
    if (k)
      for (const K of k)
        K.enabled && (o.has(K.uid) || (o.add(K.uid), i.push(K)));
  };
  r((g = n.worldbook) == null ? void 0 : g.entries), r((h = n.card) == null ? void 0 : h.embeddedLoreEntries), i.sort((k, K) => k.order - K.order);
  const c = i.slice(0, L1).map((k) => `${k.keys.length > 0 ? `[${k.keys.join(", ")}] ` : ""}${k.comment}: ${k.content}`), f = n.worldIdOverride ?? ((v = n.worldbook) == null ? void 0 : v.worldId) ?? (n.card ? `world_from_${n.card.characterId}` : "world_default"), d = n.characterIdOverride ?? ((y = n.card) == null ? void 0 : y.characterId) ?? "char_default", m = {
    sourceSpec: ((b = n.card) == null ? void 0 : b.spec) ?? "worldbook_only",
    characterName: ((_ = n.card) == null ? void 0 : _.name) ?? "",
    worldbookName: ((N = n.worldbook) == null ? void 0 : N.name) ?? "",
    scenario: ((x = n.card) == null ? void 0 : x.scenario) ?? "",
    tags: n.card ? [...n.card.tags] : [],
    activeLoreCount: c.length
  };
  return Ee({
    worldId: f,
    characterId: d,
    loreEntries: c,
    metadata: m
  });
}
const H1 = {
  lang: void 0,
  message: void 0,
  abortEarly: void 0,
  abortPipeEarly: void 0
};
// @__NO_SIDE_EFFECTS__
function t0(n) {
  return H1;
}
let Ff;
// @__NO_SIDE_EFFECTS__
function I1(n) {
  return Ff == null ? void 0 : Ff.get(n);
}
let Kf;
// @__NO_SIDE_EFFECTS__
function P1(n) {
  return Kf == null ? void 0 : Kf.get(n);
}
let Qf;
// @__NO_SIDE_EFFECTS__
function q1(n, i) {
  var o;
  return (o = Qf == null ? void 0 : Qf.get(n)) == null ? void 0 : o.get(i);
}
// @__NO_SIDE_EFFECTS__
function V1(n) {
  var o, r;
  const i = typeof n;
  return i === "string" ? `"${n}"` : i === "number" || i === "bigint" || i === "boolean" ? `${n}` : i === "object" || i === "function" ? (n && ((r = (o = Object.getPrototypeOf(n)) == null ? void 0 : o.constructor) == null ? void 0 : r.name)) ?? "null" : i;
}
function qi(n, i, o, r, c) {
  const f = c && "input" in c ? c.input : o.value, d = (c == null ? void 0 : c.expected) ?? n.expects ?? null, m = (c == null ? void 0 : c.received) ?? /* @__PURE__ */ V1(f), g = {
    kind: n.kind,
    type: n.type,
    input: f,
    expected: d,
    received: m,
    message: `Invalid ${i}: ${d ? `Expected ${d} but r` : "R"}eceived ${m}`,
    requirement: n.requirement,
    path: c == null ? void 0 : c.path,
    issues: c == null ? void 0 : c.issues,
    lang: r.lang,
    abortEarly: r.abortEarly,
    abortPipeEarly: r.abortPipeEarly
  }, h = n.kind === "schema", v = (c == null ? void 0 : c.message) ?? n.message ?? /* @__PURE__ */ q1(n.reference, g.lang) ?? (h ? /* @__PURE__ */ P1(g.lang) : null) ?? r.message ?? /* @__PURE__ */ I1(g.lang);
  v !== void 0 && (g.message = typeof v == "function" ? v(g) : v), h && (o.typed = !1), o.issues ? o.issues.push(g) : o.issues = [g];
}
// @__NO_SIDE_EFFECTS__
function G1(n, i) {
  return Object.prototype.hasOwnProperty.call(n, i) && i !== "__proto__" && i !== "prototype" && i !== "constructor";
}
function sr(n) {
  return n["~standard"] = {
    version: 1,
    vendor: "valibot",
    validate: (i) => n["~run"]({ value: i }, /* @__PURE__ */ t0())
  }, n;
}
// @__NO_SIDE_EFFECTS__
function n0(n, i) {
  return {
    kind: "validation",
    type: "max_length",
    reference: n0,
    async: !1,
    expects: `<=${n}`,
    requirement: n,
    message: i,
    "~run"(o, r) {
      return o.typed && o.value.length > this.requirement && qi(this, "length", o, r, { received: `${o.value.length}` }), o;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function a0(n, i) {
  return {
    kind: "validation",
    type: "min_length",
    reference: a0,
    async: !1,
    expects: `>=${n}`,
    requirement: n,
    message: i,
    "~run"(o, r) {
      return o.typed && o.value.length < this.requirement && qi(this, "length", o, r, { received: `${o.value.length}` }), o;
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Y1(n, i, o) {
  return typeof n.fallback == "function" ? n.fallback(i, o) : n.fallback;
}
// @__NO_SIDE_EFFECTS__
function X1(n, i, o) {
  return typeof n.default == "function" ? n.default(i, o) : n.default;
}
// @__NO_SIDE_EFFECTS__
function l0(n, i) {
  return sr({
    kind: "schema",
    type: "object",
    reference: l0,
    expects: "Object",
    async: !1,
    entries: n,
    message: i,
    "~run"(o, r) {
      var f;
      const c = o.value;
      if (c && typeof c == "object") {
        o.typed = !0, o.value = {};
        for (const d in this.entries) {
          const m = this.entries[d], g = d in c;
          if (g || (m.type === "exact_optional" || m.type === "optional" || m.type === "nullish") && m.default !== void 0) {
            const h = g ? c[d] : /* @__PURE__ */ X1(m), v = m["~run"]({ value: h }, r);
            if (v.issues) {
              const y = {
                type: "object",
                origin: "value",
                input: c,
                key: d,
                value: h
              };
              for (const b of v.issues)
                b.path ? b.path.unshift(y) : b.path = [y], (f = o.issues) == null || f.push(b);
              if (o.issues || (o.issues = v.issues), r.abortEarly) {
                o.typed = !1;
                break;
              }
            }
            v.typed || (o.typed = !1), o.value[d] = v.value;
          } else if (m.fallback !== void 0) o.value[d] = /* @__PURE__ */ Y1(m);
          else if (m.type !== "exact_optional" && m.type !== "optional" && m.type !== "nullish" && (qi(this, "key", o, r, {
            input: void 0,
            expected: `"${d}"`,
            path: [{
              type: "object",
              origin: "key",
              input: c,
              key: d,
              value: c[d]
            }]
          }), r.abortEarly))
            break;
        }
      } else qi(this, "type", o, r);
      return o;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function i0(n, i, o) {
  return sr({
    kind: "schema",
    type: "record",
    reference: i0,
    expects: "Object",
    async: !1,
    key: n,
    value: i,
    message: o,
    "~run"(r, c) {
      var d, m;
      const f = r.value;
      if (f && typeof f == "object") {
        r.typed = !0, r.value = {};
        for (const g in f) if (/* @__PURE__ */ G1(f, g)) {
          const h = f[g], v = this.key["~run"]({ value: g }, c);
          if (v.issues) {
            const b = {
              type: "object",
              origin: "key",
              input: f,
              key: g,
              value: h
            };
            for (const _ of v.issues)
              _.path = [b], (d = r.issues) == null || d.push(_);
            if (r.issues || (r.issues = v.issues), c.abortEarly) {
              r.typed = !1;
              break;
            }
          }
          const y = this.value["~run"]({ value: h }, c);
          if (y.issues) {
            const b = {
              type: "object",
              origin: "value",
              input: f,
              key: g,
              value: h
            };
            for (const _ of y.issues)
              _.path ? _.path.unshift(b) : _.path = [b], (m = r.issues) == null || m.push(_);
            if (r.issues || (r.issues = y.issues), c.abortEarly) {
              r.typed = !1;
              break;
            }
          }
          (!v.typed || !y.typed) && (r.typed = !1), v.typed && (r.value[v.value] = y.value);
        }
      } else qi(this, "type", r, c);
      return r;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function o0(n) {
  return sr({
    kind: "schema",
    type: "string",
    reference: o0,
    expects: "string",
    async: !1,
    message: n,
    "~run"(i, o) {
      return typeof i.value == "string" ? i.typed = !0 : qi(this, "type", i, o), i;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function r0() {
  return sr({
    kind: "schema",
    type: "unknown",
    reference: r0,
    expects: "unknown",
    async: !1,
    "~run"(n) {
      return n.typed = !0, n;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function F1(...n) {
  return sr({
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
function K1(n, i, o) {
  const r = n["~run"]({ value: i }, /* @__PURE__ */ t0());
  return {
    typed: r.typed,
    success: !r.issues,
    output: r.value,
    issues: r.issues
  };
}
const Is = /<UpdateVariable\b[^>]*>([\s\S]*?)<\/UpdateVariable>/gi;
function Q1(n) {
  Is.lastIndex = 0;
  let i = null, o = Is.exec(n);
  for (; o !== null; )
    i = o[1] ?? "", o = Is.exec(n);
  return Is.lastIndex = 0, i === null ? { found: !1, block: "" } : { found: !0, block: i.trim() };
}
function rl(n) {
  const i = n.trim();
  if (i.length < 2) return null;
  const o = i[0];
  return o !== "'" && o !== '"' || i[i.length - 1] !== o ? null : i.slice(1, -1);
}
function Z1(n) {
  const i = [];
  let o = "", r = null, c = 0;
  for (let f = 0; f < n.length; f++) {
    const d = n[f] ?? "";
    if (r !== null) {
      o += d, d === "\\" && f + 1 < n.length ? (f++, o += n[f] ?? "") : d === r && (r = null);
      continue;
    }
    if (d === "'" || d === '"') {
      r = d, o += d;
      continue;
    }
    if (d === "{" || d === "[" || d === "(") {
      c++, o += d;
      continue;
    }
    if (d === "}" || d === "]" || d === ")") {
      c = Math.max(0, c - 1), o += d;
      continue;
    }
    if (d === "," && c === 0) {
      i.push(o.trim()), o = "";
      continue;
    }
    o += d;
  }
  return o.trim().length > 0 && i.push(o.trim()), i;
}
function J1(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ov(n) {
  const i = n.trim();
  if (!i.startsWith("{") || !i.endsWith("}"))
    return null;
  let o = "", r = 0;
  for (; r < i.length; ) {
    const c = i[r] ?? "";
    if (c === '"') {
      for (o += c, r++; r < i.length; ) {
        const f = i[r] ?? "";
        if (o += f, r++, f === "\\" && r < i.length)
          o += i[r] ?? "", r++;
        else if (f === '"')
          break;
      }
      continue;
    }
    if (c === "'") {
      for (o += '"', r++; r < i.length; ) {
        const f = i[r] ?? "";
        if (f === "\\" && r + 1 < i.length) {
          const d = i[r + 1] ?? "";
          o += d === "'" ? "'" : `\\${d}`, r += 2;
          continue;
        }
        if (f === '"') {
          o += '\\"', r++;
          continue;
        }
        if (f === "'") {
          o += '"', r++;
          break;
        }
        o += f, r++;
      }
      continue;
    }
    o += c, r++;
  }
  try {
    const c = JSON.parse(o);
    if (J1(c))
      return c;
  } catch {
    return null;
  }
  return null;
}
function W1(n) {
  const i = [], o = /_\.([a-zA-Z][a-zA-Z0-9_]{0,31})\s*\(/g;
  let r = 0;
  for (; r < n.length; ) {
    o.lastIndex = r;
    const c = o.exec(n);
    if (!c) break;
    const f = c[1] ?? "", d = o.lastIndex;
    let m = d, g = 1, h = null;
    for (; m < n.length && g > 0; ) {
      const v = n[m] ?? "";
      if (h !== null) {
        if (v === "\\" && m + 1 < n.length) {
          m += 2;
          continue;
        }
        v === h && (h = null);
      } else v === "'" || v === '"' ? h = v : v === "(" ? g++ : v === ")" && g--;
      m++;
    }
    if (g === 0)
      i.push({ method: f, argStr: n.slice(d, m - 1) }), r = m;
    else
      break;
  }
  return i;
}
function eS(n) {
  const { found: i, block: o } = Q1(n);
  if (!i)
    return { found: !1, rawBlock: "", calls: [] };
  if (o.length === 0)
    return { found: !0, rawBlock: "", calls: [] };
  const r = [];
  for (const { method: c, argStr: f } of W1(o)) {
    const d = Z1(f);
    if (c === "set" && d.length >= 2) {
      const m = rl(d[0] ?? ""), g = (d[1] ?? "").trim();
      if (m)
        if (g.startsWith("{") && g.endsWith("}")) {
          const h = ov(g);
          h && r.push({ method: "set", path: m, value: h });
        } else {
          const h = rl(g);
          if (h !== null)
            r.push({ method: "set", path: m, value: h });
          else {
            const v = Number(g);
            Number.isFinite(v) && r.push({ method: "set", path: m, value: v });
          }
        }
    } else if (c === "add" && d.length >= 2) {
      const m = rl(d[0] ?? ""), g = Number(d[1] ?? "");
      m && Number.isFinite(g) && r.push({ method: "add", path: m, delta: g });
    } else if (c === "unset" && d.length >= 1) {
      const m = rl(d[0] ?? "");
      m && r.push({ method: "unset", path: m });
    } else if (c === "dmg" && d.length >= 1) {
      const m = Number(d[0] ?? ""), g = (d[1] ?? "").trim() === "true";
      Number.isFinite(m) && m >= 0 && r.push({ method: "dmg", amount: m, bypassShield: g });
    } else if (c === "heal" && d.length >= 1) {
      const m = Number(d[0] ?? "");
      Number.isFinite(m) && m >= 0 && r.push({ method: "heal", amount: m });
    } else if (c === "rest" && d.length >= 1) {
      const m = rl(d[0] ?? "");
      if (m === "short" || m === "long") {
        const g = d[1] !== void 0 ? Number(d[1]) : Number.NaN;
        r.push({
          method: "rest",
          mode: m,
          ...Number.isFinite(g) ? { roll: g } : {}
        });
      }
    } else if (c === "lore" && d.length >= 2) {
      const m = rl(d[0] ?? ""), g = rl(d[1] ?? "");
      m && g && r.push({ method: "lore", name: m, text: g });
    } else if (c !== "set" && c !== "add" && c !== "unset" && c !== "dmg" && c !== "heal" && c !== "rest" && c !== "lore") {
      const m = [];
      for (const g of d) {
        const h = g.trim();
        if (h === "true")
          m.push(!0);
        else if (h === "false")
          m.push(!1);
        else if (h.startsWith("{") && h.endsWith("}")) {
          const v = ov(h);
          v && m.push(v);
        } else {
          const v = rl(h);
          if (v !== null)
            m.push(v);
          else {
            const y = Number(h);
            Number.isFinite(y) && m.push(y);
          }
        }
      }
      r.push({ method: "custom", customMethod: c, args: m });
    }
  }
  return { found: !0, rawBlock: o, calls: r };
}
function rv(n, i, o) {
  const r = n[i] ?? {};
  n[i] = { ...r, ...o };
}
function tS(n) {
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
function nS(n, i) {
  var g, h, v;
  const o = eS(n);
  if (!o.found)
    return { found: !1, rawBlock: "", deltas: {} };
  const r = i ?? [], c = {};
  if (r.length === 0)
    return { found: !0, rawBlock: o.rawBlock, deltas: c };
  const f = r.filter((y) => !y.compileBatch), d = r.filter((y) => typeof y.compileBatch == "function"), m = [];
  for (const y of o.calls) {
    const b = tS(y);
    let _ = !1;
    for (const N of f) {
      const x = (g = N.methods) == null ? void 0 : g.includes(b.method), k = b.path, K = k !== void 0 && ((h = N.pathPrefixes) == null ? void 0 : h.some((C) => k.startsWith(C)));
      if (!x && !K)
        continue;
      const E = N.translate(b);
      E && Object.keys(E).length > 0 && (rv(c, N.pluginId, E), _ = !0);
    }
    _ || m.push(b);
  }
  if (d.length > 0 && m.length > 0)
    for (const y of d) {
      const b = (v = y.compileBatch) == null ? void 0 : v.call(y, m);
      b && Object.keys(b).length > 0 && rv(c, y.pluginId, b);
    }
  return { found: !0, rawBlock: o.rawBlock, deltas: c };
}
function aS(n) {
  let i = n.replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, "");
  const o = /<\/think>/gi;
  let r = -1;
  for (let f = o.exec(i); f !== null; f = o.exec(i))
    r = f.index + f[0].length;
  r >= 0 && (i = i.slice(r));
  const c = i.search(/<think\b[^>]*>/i);
  return c >= 0 && (i = i.slice(0, c)), i.trim();
}
function lS(n) {
  var r;
  const i = [], o = /```(?:json|JSON)?[ \t]*\r?\n([\s\S]*?)```/g;
  for (let c = o.exec(n); c !== null; c = o.exec(n)) {
    const f = (r = c[1]) == null ? void 0 : r.trim();
    f && f.length > 0 && i.push(f);
  }
  return i;
}
function iS(n) {
  const i = [];
  let o = !1, r = !1, c = 0, f = -1;
  for (let d = 0; d < n.length; d++) {
    const m = n.charAt(d);
    if (o) {
      r ? r = !1 : m === "\\" ? r = !0 : m === '"' && (o = !1);
      continue;
    }
    if (m === '"') {
      c > 0 && (o = !0);
      continue;
    }
    if (m === "{") {
      c === 0 && (f = d), c++;
      continue;
    }
    m === "}" && c > 0 && (c--, c === 0 && f >= 0 && (i.push(n.slice(f, d + 1)), f = -1));
  }
  return i;
}
const oS = /* @__PURE__ */ l0({
  deltas: /* @__PURE__ */ i0(/* @__PURE__ */ F1(/* @__PURE__ */ o0(), /* @__PURE__ */ a0(1), /* @__PURE__ */ n0(64)), /* @__PURE__ */ r0())
});
function rS(n) {
  const i = /* @__PURE__ */ K1(oS, n);
  return i.success ? { ok: !0, data: i.output } : { ok: !1, reason: i.issues.map((r) => r.message).join("; ") || "Invalid sub-API envelope" };
}
function sv(n, i) {
  var d;
  let o;
  try {
    o = JSON.parse(n);
  } catch (m) {
    return { ok: !1, code: "ENVELOPE_INVALID", reason: `JSON parse failed: ${m instanceof Error ? m.message : "JSON parse error"}` };
  }
  const r = rS(o);
  if (!r.ok)
    return { ok: !1, code: "ENVELOPE_INVALID", reason: r.reason };
  const c = {}, f = [];
  for (const [m, g] of Object.entries(r.data.deltas)) {
    const h = i.get(m);
    if (!h)
      continue;
    const v = h.extractionSpec.validate(g);
    if (!v.ok) {
      if (((d = h.manifest) == null ? void 0 : d.criticality) === "optional") {
        f.push({
          pluginId: m,
          reason: `Optional plugin '${m}' delta invalid: ${v.reason}`
        });
        continue;
      }
      return {
        ok: !1,
        code: "PLUGIN_SCHEMA_INVALID",
        reason: `Plugin '${m}' delta invalid: ${v.reason}`
      };
    }
    c[m] = v.value;
  }
  return { ok: !0, deltas: c, optionalPluginErrors: f };
}
function sS(n, i, o) {
  var N;
  const r = aS(n);
  if (r.length === 0)
    return {
      ok: !1,
      code: "EMPTY_RESPONSE",
      reason: "Sub-API reply is empty after stripping <think> tags",
      strippedText: r,
      candidateCount: 0
    };
  const c = /* @__PURE__ */ new Map();
  for (const x of i)
    c.set(x.id, x);
  let f = 0;
  const d = (x, k) => {
    let K = null;
    for (let E = x.length - 1; E >= 0; E--) {
      const C = x[E];
      if (!C) continue;
      f++;
      const O = sv(C, c);
      if (O.ok)
        return {
          hit: {
            ok: !0,
            stage: k,
            matchedSlice: C,
            deltas: O.deltas,
            candidateCount: f,
            optionalPluginErrors: O.optionalPluginErrors
          }
        };
      (!K || O.code === "PLUGIN_SCHEMA_INVALID") && (K = { code: O.code, reason: O.reason });
    }
    return { hit: null, error: K };
  }, m = lS(r), g = d(m, "fence");
  if (g.hit)
    return g.hit;
  const h = iS(r), v = d(h, "balanced_brace");
  if (v.hit)
    return v.hit;
  const y = [];
  for (const x of i)
    x.dslRoute && y.push(x.dslRoute);
  o && y.push(...o);
  const b = nS(r, y);
  if (b.found) {
    f++;
    const x = JSON.stringify({ deltas: b.deltas }), k = sv(x, c);
    return k.ok ? {
      ok: !0,
      stage: "update_variable_dsl",
      matchedSlice: b.rawBlock,
      deltas: k.deltas,
      candidateCount: f,
      optionalPluginErrors: k.optionalPluginErrors
    } : {
      ok: !1,
      code: k.code,
      reason: k.reason,
      strippedText: r,
      candidateCount: f
    };
  }
  if (f === 0)
    return {
      ok: !1,
      code: "NO_JSON_CANDIDATE",
      reason: "No fenced JSON block or balanced {...} object found in sub-API reply",
      strippedText: r,
      candidateCount: 0
    };
  const _ = ((N = g.error) == null ? void 0 : N.code) === "PLUGIN_SCHEMA_INVALID" ? g.error : v.error ?? g.error;
  return {
    ok: !1,
    code: _ ? _.code : "ENVELOPE_INVALID",
    reason: _ ? _.reason : "All JSON candidates failed validation",
    strippedText: r,
    candidateCount: f
  };
}
const uS = 2e3, cS = 4e3;
function s0(n) {
  var r, c;
  const i = [], o = [];
  for (const f of n) {
    const d = f.enabled !== !1 && ((r = f.manifest) == null ? void 0 : r.defaultEnabled) !== !1 ? !0 : f.enabled === !0, m = ((c = f.manifest) == null ? void 0 : c.extractionMode) === "none";
    if (!d || m) {
      o.push(f.id);
      continue;
    }
    i.push(f);
  }
  return i.sort((f, d) => {
    var h, v;
    const m = typeof ((h = f.manifest) == null ? void 0 : h.order) == "number" && Number.isFinite(f.manifest.order) ? Math.floor(f.manifest.order) : 100, g = typeof ((v = d.manifest) == null ? void 0 : v.order) == "number" && Number.isFinite(d.manifest.order) ? Math.floor(d.manifest.order) : 100;
    return m !== g ? m - g : f.id < d.id ? -1 : f.id > d.id ? 1 : 0;
  }), { extractable: i, skippedIds: o };
}
function uv(n, i, o) {
  const r = n.trim();
  if (r.length <= i)
    return { value: r, truncated: !1 };
  const c = "...[truncated]...", f = Math.max(0, i - c.length);
  return f === 0 ? { value: r.slice(0, i), truncated: !0 } : o ? {
    value: `${c}${r.slice(r.length - f)}`,
    truncated: !0
  } : {
    value: `${r.slice(0, f)}${c}`,
    truncated: !0
  };
}
function Ps(n, i) {
  if (!n || n.length === 0)
    return [];
  const o = [];
  for (const r of n)
    if (r.enabled && r.slot === i) {
      const c = r.content.trim();
      c.length > 0 && o.push(c);
    }
  return o;
}
function qs(n, i, o, r) {
  if (!n || n.length === 0)
    return { texts: [], hasCharter: !1 };
  const c = [];
  for (const f of n)
    for (const d of f.sections) {
      if (d.target !== "sub_api" || (d.slot ?? "slot1_head") !== r || d.linkedPluginId && !o.has(d.linkedPluginId))
        continue;
      const g = Sd(d, i);
      if (!g.enabled) continue;
      const h = g.content.trim();
      h && c.push({
        order: d.order,
        id: d.id,
        content: h,
        isCharter: d.role === "charter"
      });
    }
  return c.sort((f, d) => f.order !== d.order ? f.order - d.order : f.id < d.id ? -1 : f.id > d.id ? 1 : 0), {
    texts: c.map((f) => f.content),
    hasCharter: c.some((f) => f.isCharter)
  };
}
function fS(n) {
  var ee, oe, ue, de, ae, G, le;
  const i = Math.max(
    128,
    n.maxAncestorSummaryChars ?? uS
  ), o = Math.max(256, n.maxStoryChars ?? cS), r = uv(n.ancestorSummary, i, !1), c = uv(n.latestStory, o, !0), { extractable: f, skippedIds: d } = s0(n.plugins), m = f.map((ne) => ne.id), g = new Set(m), h = f.map((ne) => {
    var ie;
    const re = Object.entries(ne.extractionSpec.collectionCaps).map(([me, T]) => `${me}<=${T}`).join(", "), F = re.length > 0 ? ` [caps: ${re}]` : "", w = ((ie = ne.manifest) == null ? void 0 : ie.criticality) === "optional" ? " (optional)" : "";
    return `- "${ne.id}"${w}: ${ne.extractionSpec.promptHint}${F}`;
  }), v = qs(
    n.promptPacks,
    n.promptOverrides,
    g,
    "slot1_head"
  ), y = qs(
    n.promptPacks,
    n.promptOverrides,
    g,
    "slot2_after_dsl"
  ), b = qs(
    n.promptPacks,
    n.promptOverrides,
    g,
    "slot3_before_scene"
  ), _ = qs(
    n.promptPacks,
    n.promptOverrides,
    g,
    "slot4_tail"
  ), N = [];
  N.push(...Ps(n.customPrompts, "slot1_head"));
  const x = ((ee = n.charterPrompt) == null ? void 0 : ee.trim()) ?? "";
  x.length > 0 && N.push(x), N.push(...v.texts), x.length === 0 && !v.hasCharter ? N.push(
    [
      "You are a deterministic RPG state extractor.",
      'Output ONLY a single valid JSON object matching: {"deltas": { "<pluginId>": { ... } }}.',
      "Do not include prose, explanations, or markdown outside the JSON object.",
      "Only emit finite numbers within declared bounds and respect collection caps.",
      "Active plugin extraction specs:",
      ...h
    ].join(`
`)
  ) : h.length > 0 && N.push(["Active plugin extraction specs:", ...h].join(`
`));
  const k = ((oe = n.anomalyPatchPrompt) == null ? void 0 : oe.trim()) ?? "";
  k.length > 0 && N.push(k), N.push(...y.texts);
  const K = ((ue = n.extraNote) == null ? void 0 : ue.trim()) ?? "";
  K.length > 0 && N.push(`<user_custom_compiler_note>
${K}
</user_custom_compiler_note>`), N.push(...Ps(n.customPrompts, "slot2_after_dsl"));
  const E = N.join(`

`), C = [];
  C.push(...b.texts), C.push(...Ps(n.customPrompts, "slot3_before_scene"));
  const O = ["[ANCESTOR_STATE_SUMMARY]", r.value || "(initial state)"], j = ((de = n.userInput) == null ? void 0 : de.trim()) ?? "";
  j.length > 0 && O.push("", "[USER_INPUT]", j), O.push("", "[LATEST_STORY_FLOOR]", c.value || "(empty story)"), C.push(O.join(`
`));
  const R = ((ae = n.overrideHint) == null ? void 0 : ae.trim()) ?? "";
  R.length > 0 && C.push(
    `<override_hint priority="HIGHEST">
用户已明确指定本轮人工纠偏指令，必须优先执行并覆盖正文模糊处：
${R}
</override_hint>`
  ), C.push(..._.texts);
  const D = ((G = n.tailLockPrompt) == null ? void 0 : G.trim()) ?? "";
  D.length > 0 && C.push(D), C.push(...Ps(n.customPrompts, "slot4_tail"));
  const q = ((le = n.repairFeedback) == null ? void 0 : le.trim()) ?? "";
  q.length > 0 && C.push(
    `<syntax_repair_feedback>
你上一次的输出未通过结构与 Schema 校验，失败原因：${q}。
请勿解释，不要道歉，严格修正语法与字段范围后仅重新输出单个合法 JSON 对象：{"deltas": {...}} 或合法 <UpdateVariable> 指令。
</syntax_repair_feedback>`
  );
  const Z = C.join(`

`), Q = sl(E) + sl(Z);
  return {
    systemPrompt: E,
    userPrompt: Z,
    estimatedBytes: Q,
    activePluginIds: m,
    skippedPluginIds: d,
    storyTruncated: c.truncated,
    summaryTruncated: r.truncated,
    hasOverrideHint: R.length > 0,
    hasRepairFeedback: q.length > 0
  };
}
const dS = 20, mS = 600;
function gS(n, i = mS) {
  return n.length <= i ? n : `${n.slice(0, i)}...(truncated ${n.length - i} chars)`;
}
function u0(n = dS) {
  const i = Math.max(1, n), o = [];
  let r = 0;
  return {
    record(c) {
      r++;
      const f = {
        ...c,
        id: `diag_${r}`,
        rawReplyPreview: gS(c.rawReplyPreview)
      };
      return o.push(f), o.length > i && o.splice(0, o.length - i), f;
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
const hS = 35e3, pS = 2, vS = 300;
function yS(n) {
  if (typeof n != "object" || n === null) return null;
  if ("status" in n) {
    const i = n.status;
    if (typeof i == "number" && Number.isFinite(i))
      return i;
  }
  return null;
}
function bS(n) {
  const i = n instanceof Error ? n.message : typeof n == "string" ? n : "Unknown sub-API error", o = i.toLowerCase(), r = yS(n);
  return n instanceof Error && n.name === "AbortError" || o.includes("abort") ? { kind: "aborted", retryable: !1, message: i } : r === 429 || o.includes("429") || o.includes("rate limit") || o.includes("too many requests") ? { kind: "rate_limited", retryable: !0, message: i } : r !== null && r >= 500 && r <= 599 || o.includes("network") || o.includes("fetch") || o.includes("econnreset") || o.includes("econnrefused") || o.includes("socket") || o.includes("temporarily unavailable") || o.includes("502") || o.includes("503") || o.includes("504") ? { kind: "network", retryable: !0, message: i } : { kind: "unknown", retryable: !1, message: i };
}
function xS(n, i, o) {
  return o.aborted ? Promise.resolve(!1) : new Promise((r) => {
    let c = !1;
    const f = () => {
      c || (c = !0, n.clearTimeout(d), o.removeEventListener("abort", f), r(!1));
    }, d = n.setTimeout(() => {
      c || (c = !0, o.removeEventListener("abort", f), r(!0));
    }, i);
    o.addEventListener("abort", f);
  });
}
function SS(n) {
  const { scheduler: i } = n, o = n.createAbortController ?? _d, r = n.timeoutMs ?? hS, c = n.debounceMs ?? cu, f = Math.max(0, n.maxRetries ?? pS), d = Math.max(
    10,
    n.retryBaseDelayMs ?? vS
  ), m = Math.max(0, Math.min(2, n.maxRepairAttempts ?? 0)), g = n.diagnostics ?? u0(), h = n.validateToken;
  let v = !1, y = null, b = null, _ = null;
  function N(C) {
    if (v)
      return { valid: !1, kind: "aborted", reason: "Sub-API orchestrator disposed" };
    if (!C)
      return { valid: !0 };
    if (C.signal.aborted)
      return { valid: !1, kind: "aborted", reason: "Concurrency token signal aborted" };
    if (h) {
      const O = h(C);
      if (!O.valid)
        return {
          valid: !1,
          kind: O.reason === "SIGNAL_ABORTED" ? "aborted" : "token_invalidated",
          reason: `Token invalidated: ${O.reason}`
        };
    }
    return { valid: !0 };
  }
  function x(C, O, j, R, D, q) {
    return g.record({
      timestampMs: i.now(),
      ...C.token ? { floorTurnUid: C.token.floorTurnUid, swipeUid: C.token.swipeUid } : {},
      ...C.provider ? { provider: C.provider } : {},
      failureKind: O,
      reason: j,
      rawReplyPreview: R,
      attempts: D,
      elapsedMs: q
    });
  }
  async function k(C, O, j, R) {
    const D = o();
    let q = !1;
    const Z = () => {
      D.abort(R.reason ?? "Outer signal aborted");
    };
    R.aborted ? D.abort(R.reason ?? "Outer signal aborted") : R.addEventListener("abort", Z);
    let Q = null;
    try {
      const ee = new Promise((de) => {
        Q = i.setTimeout(() => {
          q = !0, D.abort("SUBAPI_TIMEOUT"), de({ timedOut: !0 });
        }, r);
      }), oe = C({
        systemPrompt: O,
        userPrompt: j,
        signal: D.signal
      }).then((de) => ({ timedOut: !1, response: de })), ue = await Promise.race([oe, ee]);
      return ue.timedOut || q ? (oe.catch(() => {
      }), { timedOut: !0 }) : ue;
    } finally {
      Q !== null && i.clearTimeout(Q), R.removeEventListener("abort", Z);
    }
  }
  async function K(C, O) {
    var ne, re;
    const j = i.now(), { extractable: R } = s0(C.plugins);
    if (R.length === 0)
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
      const F = "No requestSubApi transport configured", w = x(C, "unknown", F, "", 0, i.now() - j);
      return {
        ok: !1,
        failureKind: "unknown",
        reason: F,
        floorStatusSuggestion: "sync_failed",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - j,
        diagnostic: w
      };
    }
    const q = N(C.token);
    if (!q.valid)
      return {
        ok: !1,
        failureKind: q.kind,
        reason: q.reason,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - j
      };
    if (O != null && O.aborted)
      return {
        ok: !1,
        failureKind: "token_invalidated",
        reason: "Superseded by newer request",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - j
      };
    const Z = o(), Q = () => Z.abort("TOKEN_ABORTED"), ee = () => Z.abort("SUPERSEDED");
    (ne = C.token) == null || ne.signal.addEventListener("abort", Q), O == null || O.addEventListener("abort", ee);
    const oe = Math.max(
      0,
      Math.min(2, C.maxRepairAttempts ?? m)
    ), ue = (F) => fS({
      ancestorSummary: C.ancestorSummary,
      latestStory: C.latestStory,
      plugins: R,
      ...C.provider ? { provider: C.provider } : {},
      ...C.maxAncestorSummaryChars !== void 0 ? { maxAncestorSummaryChars: C.maxAncestorSummaryChars } : {},
      ...C.maxStoryChars !== void 0 ? { maxStoryChars: C.maxStoryChars } : {},
      ...C.userInput !== void 0 ? { userInput: C.userInput } : {},
      ...C.overrideHint !== void 0 ? { overrideHint: C.overrideHint } : {},
      ...C.charterPrompt !== void 0 ? { charterPrompt: C.charterPrompt } : {},
      ...C.anomalyPatchPrompt !== void 0 ? { anomalyPatchPrompt: C.anomalyPatchPrompt } : {},
      ...C.extraNote !== void 0 ? { extraNote: C.extraNote } : {},
      ...C.tailLockPrompt !== void 0 ? { tailLockPrompt: C.tailLockPrompt } : {},
      ...C.promptPacks ? { promptPacks: C.promptPacks } : {},
      ...C.promptOverrides ? { promptOverrides: C.promptOverrides } : {},
      ...C.customPrompts ? { customPrompts: C.customPrompts } : {},
      ...F !== void 0 ? { repairFeedback: F } : {}
    });
    let de = ue(), ae = 0, G = 0, le = 0;
    try {
      for (; ; ) {
        const F = N(C.token);
        if (!F.valid)
          return {
            ok: !1,
            failureKind: F.kind,
            reason: F.reason,
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: ae,
            repairAttemptsUsed: le,
            elapsedMs: i.now() - j
          };
        if (O != null && O.aborted)
          return {
            ok: !1,
            failureKind: "token_invalidated",
            reason: "Superseded by newer request",
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: ae,
            repairAttemptsUsed: le,
            elapsedMs: i.now() - j
          };
        ae++;
        try {
          const w = await k(
            D,
            de.systemPrompt,
            de.userPrompt,
            Z.signal
          );
          if (w.timedOut) {
            const I = i.now() - j, se = `Sub-API request timed out after ${r}ms`, ce = x(C, "timeout", se, "", ae, I);
            return {
              ok: !1,
              failureKind: "timeout",
              reason: se,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: ae,
              repairAttemptsUsed: le,
              elapsedMs: I,
              diagnostic: ce
            };
          }
          const ie = N(C.token);
          if (!ie.valid)
            return {
              ok: !1,
              failureKind: ie.kind,
              reason: ie.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ae,
              repairAttemptsUsed: le,
              elapsedMs: i.now() - j
            };
          if (O != null && O.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded while awaiting sub-API response",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ae,
              repairAttemptsUsed: le,
              elapsedMs: i.now() - j
            };
          const me = sS(
            w.response.rawText,
            R,
            C.dslRoutes
          ), T = i.now() - j;
          if (!me.ok) {
            if (le < oe) {
              le++, de = ue(me.reason);
              continue;
            }
            const I = x(
              C,
              "schema_invalid",
              me.reason,
              w.response.rawText,
              ae,
              T
            );
            return {
              ok: !1,
              failureKind: "schema_invalid",
              reason: me.reason,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: ae,
              repairAttemptsUsed: le,
              elapsedMs: T,
              diagnostic: I
            };
          }
          return {
            ok: !0,
            deltas: me.deltas,
            stage: me.stage,
            attempts: ae,
            repairAttemptsUsed: le,
            elapsedMs: T,
            channel: w.response.channel,
            optionalPluginErrors: me.optionalPluginErrors
          };
        } catch (w) {
          const ie = N(C.token);
          if (!ie.valid)
            return {
              ok: !1,
              failureKind: ie.kind,
              reason: ie.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ae,
              repairAttemptsUsed: le,
              elapsedMs: i.now() - j
            };
          if (O != null && O.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded by newer request",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ae,
              repairAttemptsUsed: le,
              elapsedMs: i.now() - j
            };
          const me = bS(w);
          if (me.kind === "aborted")
            return {
              ok: !1,
              failureKind: "aborted",
              reason: me.message,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: ae,
              repairAttemptsUsed: le,
              elapsedMs: i.now() - j
            };
          if (me.retryable && G < f) {
            G++;
            const ce = d * 2 ** (G - 1);
            if (!await xS(i, ce, Z.signal))
              return {
                ok: !1,
                failureKind: "aborted",
                reason: "Aborted during retry backoff",
                floorStatusSuggestion: "stale",
                retryable: !1,
                attempts: ae,
                repairAttemptsUsed: le,
                elapsedMs: i.now() - j
              };
            continue;
          }
          const I = i.now() - j, se = x(
            C,
            me.kind,
            me.message,
            "",
            ae,
            I
          );
          return {
            ok: !1,
            failureKind: me.kind,
            reason: me.message,
            floorStatusSuggestion: "sync_failed",
            retryable: !0,
            attempts: ae,
            repairAttemptsUsed: le,
            elapsedMs: I,
            diagnostic: se
          };
        }
      }
    } finally {
      (re = C.token) == null || re.signal.removeEventListener("abort", Q), O == null || O.removeEventListener("abort", ee);
    }
  }
  function E(C = "Cancelled pending debounced sub-API request") {
    if (y !== null && (i.clearTimeout(y), y = null), b) {
      const O = b;
      b = null, O({
        ok: !1,
        failureKind: "token_invalidated",
        reason: C,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0
      });
    }
    _ && (_.abort(C), _ = null);
  }
  return {
    executeNow(C) {
      return K(C);
    },
    scheduleDebounced(C) {
      return E("Superseded by newer debounced swipe/request"), v ? Promise.resolve({
        ok: !1,
        failureKind: "aborted",
        reason: "Sub-API orchestrator disposed",
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0
      }) : new Promise((O) => {
        b = O, y = i.setTimeout(() => {
          y = null, b = null;
          const j = o();
          _ = j, K(C, j.signal).then((R) => {
            _ === j && (_ = null), O(R);
          });
        }, c);
      });
    },
    cancelPending: E,
    getDiagnostics() {
      return g.list();
    },
    clearDiagnostics() {
      g.clear();
    },
    dispose() {
      v = !0, E("Sub-API orchestrator disposed"), g.clear();
    }
  };
}
const eu = 40, gd = 20, _S = 2;
function dl(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ht(n, i, o) {
  return typeof n == "number" && Number.isFinite(n) && n >= i && n <= o;
}
function Ta(n, i, o) {
  return typeof n == "string" && n.length >= i && n.length <= o;
}
function hd(n) {
  return n <= -25 ? "hostile" : n >= 70 ? "bonded" : n >= 25 ? "friendly" : "neutral";
}
function cv(n, i, o, r, c) {
  const f = r > c, d = n <= Math.floor(i * 0.2), m = o <= 0, g = [];
  return f && g.push("ENCUMBERED"), d && g.push("CRITICAL_HP"), m && g.push("EXHAUSTED"), { encumbered: f, criticalHp: d, exhausted: m, derivedTags: g };
}
function AS(n) {
  if (!Array.isArray(n)) return [];
  const i = [];
  for (const o of n) {
    if (i.length >= eu) break;
    if (!dl(o) || !Ta(o.id, 1, 64) || !Ta(o.name, 1, 64) || !ht(o.qty, 1, 9999))
      continue;
    const r = o.weight !== void 0 && ht(o.weight, 0, 500) ? o.weight : void 0;
    i.push({
      id: o.id,
      name: o.name,
      qty: Math.floor(o.qty),
      ...r !== void 0 ? { weight: r } : {}
    });
  }
  return i;
}
function ES(n) {
  if (!Array.isArray(n)) return [];
  const i = [];
  for (const o of n) {
    if (i.length >= gd) break;
    if (!dl(o) || !Ta(o.actorId, 1, 64) || !Ta(o.name, 1, 64) || !ht(o.affinity, -100, 100))
      continue;
    const r = Math.round(o.affinity);
    i.push({
      actorId: o.actorId,
      name: o.name,
      affinity: r,
      tier: hd(r)
    });
  }
  return i;
}
function CS(n) {
  if (!Array.isArray(n))
    return { ok: !1, reason: "inventoryAdd must be an array" };
  if (n.length > 10)
    return { ok: !1, reason: "inventoryAdd exceeds max 10 items per turn" };
  const i = [];
  for (const o of n) {
    if (!dl(o))
      return { ok: !1, reason: "inventoryAdd item must be an object" };
    if (!Ta(o.id, 1, 64) || !Ta(o.name, 1, 64))
      return { ok: !1, reason: "inventoryAdd id/name must be 1..64 chars" };
    if (!ht(o.qty, 1, 999))
      return { ok: !1, reason: "inventoryAdd qty out of bounds (1..999)" };
    if (o.weight !== void 0 && !ht(o.weight, 0, 500))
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
function NS(n) {
  if (!Array.isArray(n))
    return { ok: !1, reason: "inventoryRemove must be an array" };
  if (n.length > 10)
    return { ok: !1, reason: "inventoryRemove exceeds max 10 items per turn" };
  const i = [];
  for (const o of n) {
    if (!dl(o))
      return { ok: !1, reason: "inventoryRemove item must be an object" };
    if (!Ta(o.id, 1, 64))
      return { ok: !1, reason: "inventoryRemove id must be 1..64 chars" };
    if (!ht(o.qty, 1, 999))
      return { ok: !1, reason: "inventoryRemove qty out of bounds (1..999)" };
    i.push({ id: o.id, qty: Math.floor(o.qty) });
  }
  return { ok: !0, value: i };
}
function TS(n) {
  if (!Array.isArray(n))
    return { ok: !1, reason: "relationshipDeltas must be an array" };
  if (n.length > 10)
    return { ok: !1, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  const i = [];
  for (const o of n) {
    if (!dl(o))
      return { ok: !1, reason: "relationshipDeltas item must be an object" };
    if (!Ta(o.actorId, 1, 64))
      return { ok: !1, reason: "relationshipDeltas actorId must be 1..64 chars" };
    if (o.name !== void 0 && !Ta(o.name, 1, 64))
      return { ok: !1, reason: "relationshipDeltas name must be 1..64 chars" };
    if (!ht(o.affinityDelta, -50, 50))
      return { ok: !1, reason: "relationshipDeltas affinityDelta out of bounds (-50..50)" };
    i.push({
      actorId: o.actorId,
      ...o.name !== void 0 ? { name: o.name } : {},
      affinityDelta: o.affinityDelta
    });
  }
  return { ok: !0, value: i };
}
function MS(n) {
  return dl(n) && typeof n.hp == "number" && typeof n.maxHp == "number" && typeof n.encumbered == "boolean" && typeof n.criticalHp == "boolean" && typeof n.exhausted == "boolean";
}
function kS() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: _S,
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
      if (!dl(n) || !ht(n.hp, 0, 9999) || !ht(n.maxHp, 1, 9999) || !ht(n.load, 0, 9999) || !ht(n.maxLoad, 1, 9999))
        return o;
      const r = Math.min(n.hp, n.maxHp), c = n.maxHp, f = ht(n.maxMp, 1, 9999) ? n.maxMp : o.maxMp, d = ht(n.mp, 0, f) ? n.mp : Math.min(o.mp, f), m = ht(n.maxStamina, 1, 9999) ? n.maxStamina : o.maxStamina, g = ht(n.stamina, 0, m) ? n.stamina : Math.min(o.stamina, m), h = ht(n.gold, 0, 9999999) ? Math.floor(n.gold) : o.gold, v = n.load, y = n.maxLoad, b = cv(r, c, g, v, y);
      return {
        hp: r,
        maxHp: c,
        mp: d,
        maxMp: f,
        stamina: g,
        maxStamina: m,
        gold: h,
        load: v,
        maxLoad: y,
        ...b,
        inventory: AS(n.inventory),
        relationships: ES(n.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: eu,
        relationships: gd
      },
      validate(n) {
        if (!dl(n))
          return { ok: !1, reason: "Delta must be an object" };
        const i = n.hpDelta, o = n.mpDelta, r = n.staminaDelta, c = n.goldDelta, f = n.loadDelta;
        if (i !== void 0 && !ht(i, -500, 500))
          return { ok: !1, reason: "hpDelta out of bounds" };
        if (o !== void 0 && !ht(o, -500, 500))
          return { ok: !1, reason: "mpDelta out of bounds" };
        if (r !== void 0 && !ht(r, -500, 500))
          return { ok: !1, reason: "staminaDelta out of bounds" };
        if (c !== void 0 && !ht(c, -1e5, 1e5))
          return { ok: !1, reason: "goldDelta out of bounds" };
        if (f !== void 0 && !ht(f, -200, 200))
          return { ok: !1, reason: "loadDelta out of bounds" };
        let d;
        if (n.inventoryAdd !== void 0) {
          const h = CS(n.inventoryAdd);
          if (!h.ok) return h;
          d = h.value;
        }
        let m;
        if (n.inventoryRemove !== void 0) {
          const h = NS(n.inventoryRemove);
          if (!h.ok) return h;
          m = h.value;
        }
        let g;
        if (n.relationshipDeltas !== void 0) {
          const h = TS(n.relationshipDeltas);
          if (!h.ok) return h;
          g = h.value;
        }
        return {
          ok: !0,
          value: {
            ...i !== void 0 ? { hpDelta: i } : {},
            ...o !== void 0 ? { mpDelta: o } : {},
            ...r !== void 0 ? { staminaDelta: r } : {},
            ...c !== void 0 ? { goldDelta: c } : {},
            ...f !== void 0 ? { loadDelta: f } : {},
            ...d !== void 0 ? { inventoryAdd: d } : {},
            ...m !== void 0 ? { inventoryRemove: m } : {},
            ...g !== void 0 ? { relationshipDeltas: g } : {}
          }
        };
      }
    },
    reduce(n, i, o) {
      const r = Math.max(0, Math.min(n.maxHp, n.hp + (i.hpDelta ?? 0))), c = Math.max(0, Math.min(n.maxMp, n.mp + (i.mpDelta ?? 0))), f = Math.max(
        0,
        Math.min(n.maxStamina, n.stamina + (i.staminaDelta ?? 0))
      ), d = Math.max(0, Math.floor(n.gold + (i.goldDelta ?? 0))), m = Math.max(0, n.load + (i.loadDelta ?? 0)), g = /* @__PURE__ */ new Map();
      for (const _ of n.inventory)
        g.set(_.id, _);
      if (i.inventoryAdd)
        for (const _ of i.inventoryAdd) {
          const N = g.get(_.id);
          N ? g.set(_.id, {
            ...N,
            name: _.name,
            qty: Math.min(9999, N.qty + _.qty),
            ..._.weight !== void 0 ? { weight: _.weight } : {}
          }) : g.size < eu && g.set(_.id, {
            id: _.id,
            name: _.name,
            qty: _.qty,
            ..._.weight !== void 0 ? { weight: _.weight } : {}
          });
        }
      if (i.inventoryRemove)
        for (const _ of i.inventoryRemove) {
          const N = g.get(_.id);
          if (!N) continue;
          const x = N.qty - _.qty;
          x <= 0 ? g.delete(_.id) : g.set(_.id, { ...N, qty: x });
        }
      const h = [...g.values()], v = /* @__PURE__ */ new Map();
      for (const _ of n.relationships)
        v.set(_.actorId, _);
      if (i.relationshipDeltas)
        for (const _ of i.relationshipDeltas) {
          const N = v.get(_.actorId);
          if (N) {
            const x = Math.max(
              -100,
              Math.min(100, Math.round(N.affinity + _.affinityDelta))
            );
            v.set(_.actorId, {
              actorId: N.actorId,
              name: _.name ?? N.name,
              affinity: x,
              tier: hd(x)
            });
          } else if (v.size < gd) {
            const x = Math.max(-100, Math.min(100, Math.round(_.affinityDelta)));
            v.set(_.actorId, {
              actorId: _.actorId,
              name: _.name ?? _.actorId,
              affinity: x,
              tier: hd(x)
            });
          }
        }
      const y = [...v.values()], b = cv(r, n.maxHp, f, m, n.maxLoad);
      return {
        ...n,
        hp: r,
        mp: c,
        stamina: f,
        gold: d,
        load: m,
        ...b,
        inventory: h,
        relationships: y
      };
    },
    formatSummary(n) {
      const i = n.derivedTags.map((f) => `[${f}]`).join(" "), o = i.length > 0 ? ` ${i}` : "", r = n.inventory.length > 0 ? ` | Bag ${n.inventory.length}/${eu}` : "", c = n.relationships.length > 0 ? ` | Rel ${n.relationships.map((f) => `${f.name}:${f.affinity}(${f.tier})`).join(",")}` : "";
      return `HP ${n.hp}/${n.maxHp} | MP ${n.mp}/${n.maxMp} | STA ${n.stamina}/${n.maxStamina} | Gold ${n.gold} | Load ${n.load}/${n.maxLoad}${r}${c}${o}`;
    },
    postCommit(n, i) {
      const o = n["core-stats-ref"];
      if (!MS(o))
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
const er = "mvu-base", DS = "1.0.0", OS = 1, wS = {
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
function RS(n, i) {
  const o = [];
  for (const [r, c] of Object.entries(n.roles)) {
    const f = c.hpCurrent !== void 0 && c.hpMax !== void 0 ? ` | HP:${c.hpCurrent}/${c.hpMax}` : "", d = n.loreLog.filter((g) => g.name === r).slice(-3).map((g) => `[${g.time}] ${g.text}`).join("；"), m = [
      `角色 ${r}：${c.camp} | ${c.panel}${f} | 好感:${c.affinity} | 状态:${c.status}`,
      ...d ? [`近期履历：${d}`] : []
    ].join(`
`);
    o.push({
      id: `${er}:role:${r}`,
      pluginId: er,
      scope: "global",
      keys: [r],
      priority: 40,
      content: m,
      tags: ["role", c.camp]
    });
  }
  return o;
}
const jS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]), US = /* @__PURE__ */ new Set([
  "",
  "无",
  "none",
  "null",
  "已解除",
  "已清除",
  "已失效",
  "已过期",
  "已耗尽"
]), fv = /* @__PURE__ */ new Set([
  "",
  "纪年与时间",
  "地点",
  "当前地点",
  "环境氛围",
  "无",
  "未知",
  "待定"
]), c0 = /[（(]\s*护盾\s*[）)]/, zS = /[（(]\s*载具\s*[）)]/, f0 = /[（(]\s*战时\s*[）)]/, d0 = /[（(]\s*负面\s*[）)]/, $S = /[（(]\s*永久\s*[）)]/, LS = /[（(]\s*底线\s*[）)]/, BS = /(?:^|[^\d])(?:剩余\s*0\s*(?:点|层|回合)|0\s*(?:点护盾|层)|已破碎|已破损|已到期)/, m0 = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, g0 = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, h0 = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function fn(n) {
  return jS.has(n);
}
function Cd(n) {
  return $S.test(n);
}
function p0(n) {
  return c0.test(n);
}
function v0(n) {
  return zS.test(n);
}
function HS(n) {
  return !Cd(n) && (c0.test(n) || f0.test(n));
}
function IS(n) {
  return !Cd(n) && (d0.test(n) || f0.test(n));
}
function PS(n) {
  return d0.test(n);
}
function nu(n) {
  const i = n.replace(LS, "").trim();
  return i.length > 0 ? i : n.trim();
}
function pd(n) {
  return n.replace(/\s*[（(][^）)]*[）)]\s*$/g, "").trim();
}
function y0(n) {
  const i = n.match(m0);
  if (i && i[2] !== void 0)
    return { value: Number(i[2]), kind: "named" };
  const o = n.match(g0);
  if (o && o[2] !== void 0)
    return { value: Number(o[2]), kind: "lead" };
  const r = n.match(h0);
  return r && r[2] !== void 0 ? { value: Number(r[2]), kind: "unit" } : null;
}
function qS(n, i, o) {
  const r = Math.max(0, Math.floor(o)), c = i.kind === "named" ? m0 : i.kind === "lead" ? g0 : h0;
  return n.replace(c, (f, d) => `${d}${String(r)}`);
}
function au(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.match(/(?:\s*(?:[（(][^）)]*[）)]|[[【][^\]】]*[\]】]))+\s*$/), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: r, core: m, note: g };
}
function Bn(n, i, o = !1) {
  if (!i)
    return null;
  if (Object.hasOwn(n, i))
    return i;
  const r = au(i);
  if (!r.core)
    return null;
  const c = [];
  for (const f of Object.keys(n)) {
    const d = au(f);
    d.core === r.core && (r.quality && d.quality && r.quality !== d.quality || o && r.note && d.note && r.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function b0(n) {
  const i = n.trim();
  if (US.has(i.toLowerCase()) || BS.test(i))
    return !0;
  if (p0(i) || v0(i)) {
    const o = y0(i);
    if (!o || !Number.isFinite(o.value) || o.value <= 0)
      return !0;
  }
  return !1;
}
function VS(n, i) {
  const o = [
    { kind: "key_value", label: "时间", value: n.env.time },
    { kind: "key_value", label: "地点", value: n.env.location },
    { kind: "key_value", label: "当前目标", value: n.env.currentGoal },
    { kind: "key_value", label: "金钱", value: String(n.gold) }
  ];
  for (const d of Object.values(n.baselineMeters))
    o.push({
      kind: "stat_bar",
      label: `${d.displayName}(底线)`,
      value: d.current,
      max: d.max,
      tone: d.current <= 0 ? "danger" : d.current <= d.max * 0.3 ? "warning" : "primary"
    });
  const r = [
    {
      id: "core_env",
      title: `${n.protagonistName} · 环境与资产`,
      widgets: o
    }
  ], c = Object.entries(n.buffs);
  c.length > 0 && r.push({
    id: "buffs",
    title: "状态 Buff",
    widgets: [
      {
        kind: "tag_list",
        tags: c.map(([d, m]) => `${PS(m) ? "⚠ " : ""}${d}: ${m}`)
      }
    ]
  });
  const f = Object.entries(n.tasks).map(([d, m]) => ({
    id: d,
    label: d,
    detail: `进度:${m.progress}/${m.maxProgress} | 风险:${m.risk}/${m.maxRisk}${m.note ? ` | ${m.note}` : ""}`,
    action: {
      label: "进度+1",
      actionType: "advance_task_clock",
      params: { taskId: d, progressDelta: 1 },
      tone: "primary",
      disabled: m.progress >= m.maxProgress
    }
  }));
  return f.length > 0 && r.push({
    id: "tasks",
    title: "双轨任务钟",
    widgets: [{ kind: "item_list", items: f }]
  }), {
    panelId: `${er}-panel`,
    pluginId: er,
    title: "基础档案与环境",
    subtitle: n.env.location,
    order: 10,
    badge: `💰${n.gold}`,
    sections: r
  };
}
const GS = [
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
`), YS = [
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
`), du = 32, mu = 20, gu = 24, hu = 32, pu = 8, vu = 20;
function Ln(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function en(n, i, o, r) {
  if (typeof n != "number" || !Number.isFinite(n))
    return { ok: !1, reason: `${r} must be a finite number` };
  const c = Math.round(n);
  return c < i || c > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function _a(n, i, o) {
  return typeof n != "string" ? { ok: !1, reason: `${o} must be a string` } : n.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: n };
}
function Vo(n, i, o) {
  const r = Object.keys(n);
  if (r.length > i)
    return `${o} exceeds max entries (${i})`;
  for (const c of r)
    if (fn(c) || c.trim().length === 0 || c.length > 80)
      return `${o} contains invalid or forbidden key '${c}'`;
  return null;
}
function XS(n) {
  if (!Ln(n))
    return { ok: !1, reason: "mvu-base delta must be a plain object" };
  let i;
  if (n.env !== void 0) {
    if (!Ln(n.env))
      return { ok: !1, reason: "env must be a plain object" };
    const y = {};
    for (const b of ["time", "location", "currentGoal", "locationNote"])
      if (n.env[b] !== void 0) {
        const _ = _a(n.env[b], 160, `env.${b}`);
        if (!_.ok) return _;
        y[b] = _.value;
      }
    i = y;
  }
  let o;
  if (n.protagonistName !== void 0) {
    const y = _a(n.protagonistName, 60, "protagonistName");
    if (!y.ok) return y;
    o = y.value;
  }
  let r;
  if (n.goldDelta !== void 0) {
    const y = en(n.goldDelta, -1e6, 1e6, "goldDelta");
    if (!y.ok) return y;
    r = y.value;
  }
  let c;
  if (n.goldSet !== void 0) {
    const y = en(n.goldSet, 0, 1e8, "goldSet");
    if (!y.ok) return y;
    c = y.value;
  }
  let f;
  if (n.baselineMeters !== void 0) {
    if (!Ln(n.baselineMeters))
      return { ok: !1, reason: "baselineMeters must be a plain object" };
    const y = Vo(n.baselineMeters, pu, "baselineMeters");
    if (y) return { ok: !1, reason: y };
    f = {};
    for (const [b, _] of Object.entries(n.baselineMeters)) {
      if (!Ln(_))
        return { ok: !1, reason: `baselineMeters.${b} must be an object` };
      const N = {};
      if (_.current !== void 0) {
        const x = en(_.current, 0, 1e4, `baselineMeters.${b}.current`);
        if (!x.ok) return x;
        N.current = x.value;
      }
      if (_.delta !== void 0) {
        const x = en(_.delta, -1e4, 1e4, `baselineMeters.${b}.delta`);
        if (!x.ok) return x;
        N.delta = x.value;
      }
      if (_.max !== void 0) {
        const x = en(_.max, 1, 1e4, `baselineMeters.${b}.max`);
        if (!x.ok) return x;
        N.max = x.value;
      }
      f[b] = N;
    }
  }
  let d;
  if (n.buffsSet !== void 0) {
    if (!Ln(n.buffsSet))
      return { ok: !1, reason: "buffsSet must be a plain object" };
    const y = Vo(n.buffsSet, du, "buffsSet");
    if (y) return { ok: !1, reason: y };
    d = {};
    for (const [b, _] of Object.entries(n.buffsSet))
      if (_ === null)
        d[b] = null;
      else {
        const N = _a(_, 180, `buffsSet.${b}`);
        if (!N.ok) return N;
        d[b] = N.value;
      }
  }
  let m;
  if (n.tasksSet !== void 0) {
    if (!Ln(n.tasksSet))
      return { ok: !1, reason: "tasksSet must be a plain object" };
    const y = Vo(n.tasksSet, mu, "tasksSet");
    if (y) return { ok: !1, reason: y };
    m = {};
    for (const [b, _] of Object.entries(n.tasksSet)) {
      if (_ === null) {
        m[b] = null;
        continue;
      }
      if (!Ln(_))
        return { ok: !1, reason: `tasksSet.${b} must be an object or null` };
      const N = {};
      if (_.progress !== void 0) {
        const x = en(_.progress, 0, 100, `tasksSet.${b}.progress`);
        if (!x.ok) return x;
        N.progress = x.value;
      }
      if (_.progressDelta !== void 0) {
        const x = en(_.progressDelta, -100, 100, `tasksSet.${b}.progressDelta`);
        if (!x.ok) return x;
        N.progressDelta = x.value;
      }
      if (_.maxProgress !== void 0) {
        const x = en(_.maxProgress, 1, 100, `tasksSet.${b}.maxProgress`);
        if (!x.ok) return x;
        N.maxProgress = x.value;
      }
      if (_.risk !== void 0) {
        const x = en(_.risk, 0, 100, `tasksSet.${b}.risk`);
        if (!x.ok) return x;
        N.risk = x.value;
      }
      if (_.riskDelta !== void 0) {
        const x = en(_.riskDelta, -100, 100, `tasksSet.${b}.riskDelta`);
        if (!x.ok) return x;
        N.riskDelta = x.value;
      }
      if (_.maxRisk !== void 0) {
        const x = en(_.maxRisk, 1, 100, `tasksSet.${b}.maxRisk`);
        if (!x.ok) return x;
        N.maxRisk = x.value;
      }
      if (_.note !== void 0) {
        const x = _a(_.note, 160, `tasksSet.${b}.note`);
        if (!x.ok) return x;
        N.note = x.value;
      }
      m[b] = N;
    }
  }
  let g;
  if (n.rolesSet !== void 0) {
    if (!Ln(n.rolesSet))
      return { ok: !1, reason: "rolesSet must be a plain object" };
    const y = Vo(n.rolesSet, gu, "rolesSet");
    if (y) return { ok: !1, reason: y };
    g = {};
    for (const [b, _] of Object.entries(n.rolesSet)) {
      if (_ === null) {
        g[b] = null;
        continue;
      }
      if (!Ln(_))
        return { ok: !1, reason: `rolesSet.${b} must be an object or null` };
      const N = {};
      if (_.camp !== void 0) {
        if (_.camp !== "友方" && _.camp !== "敌方" && _.camp !== "中立")
          return { ok: !1, reason: `rolesSet.${b}.camp must be 友方|敌方|中立` };
        N.camp = _.camp;
      }
      if (_.panel !== void 0) {
        const x = _a(_.panel, 80, `rolesSet.${b}.panel`);
        if (!x.ok) return x;
        N.panel = x.value;
      }
      if (_.hpCurrent !== void 0) {
        const x = en(_.hpCurrent, 0, 1e5, `rolesSet.${b}.hpCurrent`);
        if (!x.ok) return x;
        N.hpCurrent = x.value;
      }
      if (_.hpMax !== void 0) {
        const x = en(_.hpMax, 1, 1e5, `rolesSet.${b}.hpMax`);
        if (!x.ok) return x;
        N.hpMax = x.value;
      }
      if (_.affinity !== void 0) {
        const x = en(_.affinity, -100, 100, `rolesSet.${b}.affinity`);
        if (!x.ok) return x;
        N.affinity = x.value;
      }
      if (_.affinityDelta !== void 0) {
        const x = en(_.affinityDelta, -100, 100, `rolesSet.${b}.affinityDelta`);
        if (!x.ok) return x;
        N.affinityDelta = x.value;
      }
      if (_.status !== void 0) {
        const x = _a(_.status, 120, `rolesSet.${b}.status`);
        if (!x.ok) return x;
        N.status = x.value;
      }
      g[b] = N;
    }
  }
  let h;
  if (n.skillsSet !== void 0) {
    if (!Ln(n.skillsSet))
      return { ok: !1, reason: "skillsSet must be a plain object" };
    const y = Vo(n.skillsSet, hu, "skillsSet");
    if (y) return { ok: !1, reason: y };
    h = {};
    for (const [b, _] of Object.entries(n.skillsSet))
      if (_ === null)
        h[b] = null;
      else {
        const N = _a(_, 180, `skillsSet.${b}`);
        if (!N.ok) return N;
        h[b] = N.value;
      }
  }
  let v;
  if (n.loreAdd !== void 0) {
    if (!Array.isArray(n.loreAdd) || n.loreAdd.length > 8)
      return { ok: !1, reason: "loreAdd must be an array of at most 8 entries" };
    v = [];
    for (let y = 0; y < n.loreAdd.length; y++) {
      const b = n.loreAdd[y];
      if (!Ln(b))
        return { ok: !1, reason: `loreAdd[${y}] must be an object` };
      const _ = _a(b.name, 60, `loreAdd[${y}].name`);
      if (!_.ok || _.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].name must be a non-empty string` };
      const N = _a(b.text, 120, `loreAdd[${y}].text`);
      if (!N.ok || N.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].text must be a non-empty string` };
      v.push({ name: _.value.trim(), text: N.value.trim() });
    }
  }
  return {
    ok: !0,
    value: {
      ...i !== void 0 ? { env: i } : {},
      ...o !== void 0 ? { protagonistName: o } : {},
      ...r !== void 0 ? { goldDelta: r } : {},
      ...c !== void 0 ? { goldSet: c } : {},
      ...f !== void 0 ? { baselineMeters: f } : {},
      ...d !== void 0 ? { buffsSet: d } : {},
      ...m !== void 0 ? { tasksSet: m } : {},
      ...g !== void 0 ? { rolesSet: g } : {},
      ...h !== void 0 ? { skillsSet: h } : {},
      ...v !== void 0 ? { loreAdd: v } : {}
    }
  };
}
const dv = /倒地|濒死/, FS = /倒地|濒死|战后负伤/;
function x0() {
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
function cn(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Ve(n, i, o) {
  return Number.isFinite(n) ? Math.max(i, Math.min(o, Math.round(n))) : i;
}
function aa(n, i) {
  const o = Object.keys(n);
  if (o.length <= i)
    return n;
  const r = {};
  for (const c of o.slice(o.length - i)) {
    const f = n[c];
    f !== void 0 && (r[c] = f);
  }
  return r;
}
function KS(n) {
  const i = x0();
  if (!cn(n))
    return i;
  let o = i.env;
  cn(n.env) && (o = {
    time: typeof n.env.time == "string" && n.env.time.trim().length > 0 ? n.env.time.slice(0, 160) : i.env.time,
    location: typeof n.env.location == "string" && n.env.location.trim().length > 0 ? pd(n.env.location.slice(0, 160)) : i.env.location,
    currentGoal: typeof n.env.currentGoal == "string" ? n.env.currentGoal.slice(0, 160) : i.env.currentGoal,
    locationNote: typeof n.env.locationNote == "string" ? n.env.locationNote.slice(0, 160) : i.env.locationNote
  });
  const r = typeof n.protagonistName == "string" && n.protagonistName.trim().length > 0 ? n.protagonistName.trim().slice(0, 60) : i.protagonistName, c = typeof n.gold == "number" && Number.isFinite(n.gold) ? Ve(n.gold, 0, 1e8) : i.gold, f = {};
  if (cn(n.baselineMeters))
    for (const [b, _] of Object.entries(n.baselineMeters)) {
      if (fn(b) || !cn(_)) continue;
      const N = typeof _.max == "number" && Number.isFinite(_.max) ? Ve(_.max, 1, 1e4) : 10, x = typeof _.current == "number" && Number.isFinite(_.current) ? Ve(_.current, 0, N) : N;
      f[b] = {
        key: b,
        displayName: typeof _.displayName == "string" && _.displayName.trim().length > 0 ? _.displayName.trim() : nu(b),
        current: x,
        max: N
      };
    }
  const d = {};
  if (cn(n.buffs))
    for (const [b, _] of Object.entries(n.buffs))
      fn(b) || typeof _ != "string" || b0(_) || (d[b] = _.slice(0, 180));
  const m = {};
  if (cn(n.tasks))
    for (const [b, _] of Object.entries(n.tasks)) {
      if (fn(b) || !cn(_)) continue;
      const N = typeof _.maxProgress == "number" ? Ve(_.maxProgress, 1, 100) : 3, x = typeof _.maxRisk == "number" ? Ve(_.maxRisk, 1, 100) : 3;
      m[b] = {
        progress: typeof _.progress == "number" ? Ve(_.progress, 0, N) : 0,
        maxProgress: N,
        risk: typeof _.risk == "number" ? Ve(_.risk, 0, x) : 0,
        maxRisk: x,
        note: typeof _.note == "string" ? _.note.slice(0, 160) : ""
      };
    }
  const g = {};
  if (cn(n.roles))
    for (const [b, _] of Object.entries(n.roles)) {
      if (fn(b) || !cn(_)) continue;
      const N = _.camp === "友方" || _.camp === "敌方" || _.camp === "中立" ? _.camp : "中立", x = typeof _.hpMax == "number" && Number.isFinite(_.hpMax) ? Ve(_.hpMax, 1, 1e5) : void 0, k = typeof _.hpCurrent == "number" && Number.isFinite(_.hpCurrent) ? Ve(_.hpCurrent, 0, x ?? 1e5) : void 0;
      g[b] = {
        camp: N,
        panel: typeof _.panel == "string" ? _.panel.slice(0, 80) : "平民",
        ...k !== void 0 ? { hpCurrent: k } : {},
        ...x !== void 0 ? { hpMax: x } : {},
        affinity: typeof _.affinity == "number" ? Ve(_.affinity, -100, 100) : 0,
        status: typeof _.status == "string" ? _.status.slice(0, 120) : "在场"
      };
    }
  const h = {};
  if (cn(n.skills))
    for (const [b, _] of Object.entries(n.skills))
      fn(b) || typeof _ != "string" || _.trim().length === 0 || (h[b] = _.slice(0, 180));
  const v = [];
  if (Array.isArray(n.loreLog))
    for (const b of n.loreLog.slice(-vu))
      cn(b) && typeof b.name == "string" && typeof b.text == "string" && v.push({
        name: b.name.slice(0, 60),
        text: b.text.slice(0, 120),
        time: typeof b.time == "string" ? b.time.slice(0, 60) : ""
      });
  const y = cn(n.config) && typeof n.config.autoBaselineCollapse == "boolean" ? n.config.autoBaselineCollapse : i.config.autoBaselineCollapse;
  return {
    env: o,
    protagonistName: r,
    gold: c,
    baselineMeters: aa(f, pu),
    buffs: aa(d, du),
    tasks: aa(m, mu),
    roles: aa(g, gu),
    skills: aa(h, hu),
    loreLog: v,
    config: { autoBaselineCollapse: y }
  };
}
function S0(n, i) {
  if (Object.hasOwn(n, i))
    return i;
  const o = nu(i), r = Object.keys(n).filter((c) => nu(c) === o);
  return r.length === 1 && r[0] !== void 0 ? r[0] : i;
}
function _0(n, i, o, r) {
  if (!r)
    return { events: [], cues: [] };
  const c = [], f = [];
  for (const d of Object.values(i)) {
    const m = `${d.displayName}归零`;
    if (d.current <= 0) {
      const g = n[d.key], h = !g || g.current > 0;
      m in o || (o[m] = "核心底线崩溃·强制失控/退场(负面)"), h && (c.push({
        type: "mvu.baseline.collapsed",
        payload: {
          key: d.key,
          displayName: d.displayName
        }
      }), f.push({
        type: "baseline_collapse",
        actors: [d.displayName],
        deltas: { [d.key]: 0 },
        tone: "critical"
      }));
    } else m in o && delete o[m];
  }
  return { events: c, cues: f };
}
function ql(n) {
  const i = {};
  for (const [o, r] of Object.entries(n))
    fn(o) || b0(r) || (i[o] = r);
  return aa(i, du);
}
function QS(n, i) {
  const o = n.trim();
  if (o === "主角") return !0;
  const r = au(o).core, c = au(i).core;
  return !!(c && (o === i || r === c));
}
function A0(n, i, o) {
  var N, x, k, K;
  const r = {
    time: ((N = i.env) == null ? void 0 : N.time) !== void 0 && !fv.has(i.env.time.trim()) ? i.env.time.trim() : n.env.time,
    location: ((x = i.env) == null ? void 0 : x.location) !== void 0 && !fv.has(i.env.location.trim()) ? pd(i.env.location) : pd(n.env.location),
    currentGoal: ((k = i.env) == null ? void 0 : k.currentGoal) !== void 0 ? i.env.currentGoal.trim() : n.env.currentGoal,
    locationNote: ((K = i.env) == null ? void 0 : K.locationNote) !== void 0 ? i.env.locationNote.trim() : n.env.locationNote
  }, c = i.protagonistName !== void 0 && i.protagonistName.trim().length > 0 ? i.protagonistName.trim() : n.protagonistName;
  let f = n.gold;
  i.goldSet !== void 0 ? f = Ve(i.goldSet, 0, 1e8) : i.goldDelta !== void 0 && (f = Ve(n.gold + i.goldDelta, 0, 1e8));
  const d = { ...n.baselineMeters };
  if (i.baselineMeters)
    for (const [E, C] of Object.entries(i.baselineMeters)) {
      if (fn(E)) continue;
      const O = S0(d, E), j = d[O], R = C.max !== void 0 ? Ve(C.max, 1, 1e4) : (j == null ? void 0 : j.max) ?? 10;
      let D = (j == null ? void 0 : j.current) ?? R;
      C.current !== void 0 ? D = Ve(C.current, 0, R) : C.delta !== void 0 ? D = Ve(D + C.delta, 0, R) : D = Ve(D, 0, R), d[O] = {
        key: O,
        displayName: (j == null ? void 0 : j.displayName) ?? nu(O),
        current: D,
        max: R
      };
    }
  const m = { ...n.buffs };
  if (i.buffsSet) {
    for (const [E, C] of Object.entries(i.buffsSet))
      if (!fn(E))
        if (C === null) {
          const O = Bn(m, E, !1);
          O && delete m[O];
        } else {
          const O = Bn(m, E, !0);
          m[O ?? E] = C;
        }
  }
  const g = _0(
    n.baselineMeters,
    d,
    m,
    n.config.autoBaselineCollapse
  ), h = { ...n.tasks };
  if (i.tasksSet)
    for (const [E, C] of Object.entries(i.tasksSet)) {
      if (fn(E)) continue;
      if (C === null) {
        const Q = Bn(h, E, !1);
        Q && delete h[Q];
        continue;
      }
      const O = Bn(h, E, !0) ?? E, j = h[O], R = C.maxProgress !== void 0 ? Ve(C.maxProgress, 1, 100) : (j == null ? void 0 : j.maxProgress) ?? 3, D = C.maxRisk !== void 0 ? Ve(C.maxRisk, 1, 100) : (j == null ? void 0 : j.maxRisk) ?? 3, q = C.progress !== void 0 ? Ve(C.progress, 0, R) : Ve(((j == null ? void 0 : j.progress) ?? 0) + (C.progressDelta ?? 0), 0, R), Z = C.risk !== void 0 ? Ve(C.risk, 0, D) : Ve(((j == null ? void 0 : j.risk) ?? 0) + (C.riskDelta ?? 0), 0, D);
      h[O] = {
        progress: q,
        maxProgress: R,
        risk: Z,
        maxRisk: D,
        note: C.note !== void 0 ? C.note : (j == null ? void 0 : j.note) ?? ""
      };
    }
  const v = { ...n.roles };
  if (i.rolesSet)
    for (const [E, C] of Object.entries(i.rolesSet)) {
      if (fn(E) || QS(E, c)) continue;
      if (C === null) {
        const Z = Bn(v, E, !1);
        Z && delete v[Z];
        continue;
      }
      const O = Bn(v, E, !0) ?? E, j = v[O], R = C.hpMax !== void 0 ? Ve(C.hpMax, 1, 1e5) : j == null ? void 0 : j.hpMax, D = C.hpCurrent !== void 0 ? Ve(C.hpCurrent, 0, R ?? 1e5) : (j == null ? void 0 : j.hpCurrent) !== void 0 && R !== void 0 ? Ve(j.hpCurrent, 0, R) : j == null ? void 0 : j.hpCurrent, q = C.affinity !== void 0 ? Ve(C.affinity, -100, 100) : Ve(((j == null ? void 0 : j.affinity) ?? 0) + (C.affinityDelta ?? 0), -100, 100);
      v[O] = {
        camp: C.camp ?? (j == null ? void 0 : j.camp) ?? "中立",
        panel: C.panel ?? (j == null ? void 0 : j.panel) ?? "平民",
        ...D !== void 0 ? { hpCurrent: D } : {},
        ...R !== void 0 ? { hpMax: R } : {},
        affinity: q,
        status: C.status ?? (j == null ? void 0 : j.status) ?? "在场"
      };
    }
  const y = { ...n.skills };
  if (i.skillsSet) {
    for (const [E, C] of Object.entries(i.skillsSet))
      if (!fn(E))
        if (C === null || C.trim().length === 0) {
          const O = Bn(y, E, !1);
          O && delete y[O];
        } else {
          const O = Bn(y, E, !0);
          y[O ?? E] = C;
        }
  }
  const b = [...n.loreLog];
  if (i.loreAdd && i.loreAdd.length > 0)
    for (const E of i.loreAdd)
      b.push({
        name: E.name,
        text: E.text,
        time: r.time
      });
  return {
    nextState: {
      env: r,
      protagonistName: c,
      gold: f,
      baselineMeters: aa(d, pu),
      buffs: ql(m),
      tasks: aa(h, mu),
      roles: aa(v, gu),
      skills: aa(y, hu),
      loreLog: b.slice(-vu),
      config: n.config
    },
    ...g.events.length > 0 ? { events: g.events } : {},
    ...g.cues.length > 0 ? { cues: g.cues } : {}
  };
}
function ZS(n, i, o) {
  const r = A0(n, i);
  return r.rejected ? n : r.nextState;
}
function JS(n, i, o, r) {
  if (i === "adjust_gold") {
    const c = o.delta;
    if (typeof c != "number" || !Number.isFinite(c))
      return { rejected: !0, reason: "adjust_gold requires a finite numeric delta" };
    const f = Math.round(n.gold + c);
    if (f < 0)
      return {
        rejected: !0,
        reason: `Insufficient gold: have ${n.gold}, need ${Math.abs(Math.round(c))}`
      };
    const d = typeof o.reason == "string" ? o.reason.trim() : "", m = {
      summary: `Gold ${c >= 0 ? "+" : ""}${String(Math.round(c))} -> ${String(f)}${d ? ` (${d})` : ""}`,
      tags: ["gold"]
    };
    return {
      nextState: { ...n, gold: Ve(f, 0, 1e8) },
      actionFacts: [m]
    };
  }
  if (i === "advance_task_clock") {
    const c = typeof o.taskId == "string" ? o.taskId.trim() : "";
    if (!c || fn(c))
      return { rejected: !0, reason: "advance_task_clock requires a valid taskId" };
    const f = n.tasks[c];
    if (!f)
      return { rejected: !0, reason: `Task clock not found: ${c}` };
    const d = typeof o.progressDelta == "number" && Number.isFinite(o.progressDelta) ? Math.round(o.progressDelta) : 0, m = typeof o.riskDelta == "number" && Number.isFinite(o.riskDelta) ? Math.round(o.riskDelta) : 0, g = {
      ...f,
      progress: Ve(f.progress + d, 0, f.maxProgress),
      risk: Ve(f.risk + m, 0, f.maxRisk),
      note: typeof o.note == "string" ? o.note.slice(0, 160) : f.note
    };
    return {
      nextState: {
        ...n,
        tasks: { ...n.tasks, [c]: g }
      },
      actionFacts: [
        {
          summary: `Task '${c}' clock -> 进度:${g.progress}/${g.maxProgress} | 风险:${g.risk}/${g.maxRisk}`,
          tags: ["task_clock"]
        }
      ]
    };
  }
  if (i === "adjust_baseline") {
    const c = typeof o.key == "string" ? o.key.trim() : "", f = o.delta;
    if (!c || fn(c) || typeof f != "number" || !Number.isFinite(f))
      return { rejected: !0, reason: "adjust_baseline requires valid key and finite delta" };
    const d = S0(n.baselineMeters, c), m = n.baselineMeters[d];
    if (!m)
      return { rejected: !0, reason: `Baseline meter not found: ${c}` };
    const g = Ve(m.current + f, 0, m.max), h = {
      ...n.baselineMeters,
      [d]: { ...m, current: g }
    }, v = { ...n.buffs }, y = _0(
      n.baselineMeters,
      h,
      v,
      n.config.autoBaselineCollapse
    );
    return {
      nextState: {
        ...n,
        baselineMeters: h,
        buffs: ql(v)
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
    const c = typeof o.name == "string" ? o.name.trim().slice(0, 60) : "", f = typeof o.text == "string" ? o.text.trim().slice(0, 120) : "";
    if (!c || !f)
      return { rejected: !0, reason: "add_lore requires non-empty name and text" };
    const d = [...n.loreLog, { name: c, text: f, time: n.env.time }].slice(-vu);
    return {
      nextState: { ...n, loreLog: d },
      actionFacts: [{ summary: `Lore(${c}): ${f}`, tags: ["lore"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported mvu-base action: ${i}` };
}
function WS(n, i, o) {
  if (i.type === "mvu.gold.delta") {
    const r = i.payload.delta;
    if (typeof r != "number" || !Number.isFinite(r))
      return { rejected: !0, reason: "mvu.gold.delta requires finite numeric delta" };
    const c = Math.round(n.gold + r);
    return c < 0 ? {
      rejected: !0,
      reason: `Insufficient gold for transaction: have ${n.gold}, delta ${Math.round(r)}`
    } : {
      nextState: { ...n, gold: Ve(c, 0, 1e8) }
    };
  }
  if (i.type === "mvu.buffs.absorb_damage") {
    const r = i.payload.amount;
    if (typeof r != "number" || !Number.isFinite(r) || r <= 0)
      return { nextState: n };
    let c = Math.round(r);
    const f = { ...n.buffs }, d = [], m = (h, v) => {
      for (const [y, b] of Object.entries(f)) {
        if (c <= 0) break;
        if (!h(b)) continue;
        const _ = y0(b);
        !_ || !Number.isFinite(_.value) || _.value <= 0 || (_.value > c ? (f[y] = qS(b, _, _.value - c), c = 0) : (c -= _.value, delete f[y], v && d.push(y)));
      }
    };
    m(p0, !1), c > 0 && m(v0, !0);
    const g = d.length > 0 ? [
      {
        type: "mvu.vehicle.broken",
        payload: { brokenVehicles: d }
      }
    ] : [];
    return {
      nextState: { ...n, buffs: ql(f) },
      ...g.length > 0 ? { events: g } : {}
    };
  }
  if (i.type === "combat.closed") {
    const r = {};
    for (const [d, m] of Object.entries(n.buffs))
      HS(m) || (r[d] = m);
    const c = { ...n.roles }, f = i.payload.allies;
    if (cn(f))
      for (const [d, m] of Object.entries(f)) {
        if (!cn(m)) continue;
        const g = Bn(c, d, !1);
        if (!g) continue;
        const h = c[g];
        if (!h) continue;
        const v = typeof m.hp == "number" && Number.isFinite(m.hp) ? Math.max(0, Math.round(m.hp)) : void 0, y = typeof m.maxHp == "number" && Number.isFinite(m.maxHp) ? Math.max(1, Math.round(m.maxHp)) : h.hpMax;
        if (v === void 0) continue;
        let b = h.status;
        v <= 0 && !dv.test(b) ? b = "倒地濒死" : v > 0 && dv.test(b) && (b = "战后负伤"), c[g] = {
          ...h,
          hpCurrent: v,
          ...y !== void 0 ? { hpMax: y } : {},
          status: b
        };
      }
    return {
      nextState: {
        ...n,
        buffs: ql(r),
        roles: c
      }
    };
  }
  if (i.type === "combat.downed")
    return "重伤虚弱" in n.buffs ? { nextState: n } : {
      nextState: {
        ...n,
        buffs: ql({ ...n.buffs, 重伤虚弱: "全检定-3(负面)" })
      }
    };
  if (i.type === "combat.rest.long") {
    const r = {};
    for (const [f, d] of Object.entries(n.buffs))
      IS(d) || (r[f] = d);
    const c = { ...n.roles };
    for (const [f, d] of Object.entries(c)) {
      if (d.camp !== "友方" || d.hpMax === void 0) continue;
      const m = FS.test(d.status) ? "休整完毕" : d.status;
      c[f] = {
        ...d,
        hpCurrent: d.hpMax,
        status: m
      };
    }
    return {
      nextState: {
        ...n,
        buffs: ql(r),
        roles: c
      }
    };
  }
  if (i.type === "items.carrier.depleted") {
    const r = typeof i.payload.coreName == "string" ? i.payload.coreName.trim() : "";
    if (!r)
      return { nextState: n };
    const c = { ...n.skills }, f = Bn(c, r, !1);
    f && delete c[f];
    const d = { ...n.buffs }, m = Bn(d, r, !1);
    return m && d[m] !== void 0 && Cd(d[m]) && delete d[m], {
      nextState: {
        ...n,
        skills: c,
        buffs: ql(d)
      }
    };
  }
  return { nextState: n };
}
function e_(n) {
  const i = [
    `${n.env.time} | ${n.env.location}`,
    `目标:${n.env.currentGoal}`,
    `金钱:${n.gold}`
  ], o = Object.values(n.baselineMeters);
  o.length > 0 && i.push(`底线:${o.map((f) => `${f.displayName}${f.current}/${f.max}`).join(",")}`);
  const r = Object.keys(n.buffs);
  r.length > 0 && i.push(`Buff:${r.slice(0, 6).join(",")}`);
  const c = Object.entries(n.tasks);
  return c.length > 0 && i.push(
    `任务:${c.slice(0, 4).map(([f, d]) => `${f}(${d.progress}/${d.maxProgress}|险${d.risk}/${d.maxRisk})`).join(",")}`
  ), i.join(" | ");
}
function t_() {
  return {
    id: er,
    version: DS,
    schemaVersion: OS,
    manifest: wS,
    gmPrompt: GS,
    initialState: x0,
    migrate: (n) => KS(n),
    extractionSpec: {
      promptHint: YS,
      collectionCaps: {
        buffs: du,
        tasks: mu,
        roles: gu,
        skills: hu,
        baselineMeters: pu,
        loreLog: vu
      },
      validate: XS
    },
    reduce: ZS,
    reduceV2: A0,
    handleAction: JS,
    handleEvent: WS,
    buildCodexEntries: RS,
    buildDeclarativePanel: VS,
    formatSummary: e_
  };
}
const tr = "d20-combat", n_ = "1.0.0", a_ = 1, l_ = {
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
function i_(n, i) {
  if (!n.encounter.active)
    return [];
  const o = Object.values(n.encounter.enemies).map(
    (f) => `${f.name}: HP${f.hp}/${f.maxHp} | AC:${f.ac}/DC:${f.dc} | ${f.action} | ${f.status}`
  ), r = Object.values(n.encounter.allies).map(
    (f) => `${f.name}: HP${f.hp}/${f.maxHp} | AC:${f.ac}/DC:${f.dc} | ${f.action} | ${f.status}`
  ), c = [
    `当前战场 R${String(n.encounter.round).padStart(2, "0")} (${n.encounter.initiativeOwner === "player" ? "我方先攻" : n.encounter.initiativeOwner === "enemy" ? "敌方先攻" : "未定先攻"})`,
    ...r.length > 0 ? [`友方：${r.join("；")}`] : [],
    ...o.length > 0 ? [`敌方：${o.join("；")}`] : []
  ].join(`
`);
  return [
    {
      id: `${tr}:active_encounter`,
      pluginId: tr,
      scope: "global",
      keys: ["战斗", ...Object.keys(n.encounter.enemies)],
      alwaysOn: !0,
      priority: 90,
      content: c,
      tags: ["combat"]
    }
  ];
}
const Nd = 2, Td = 12, E0 = "无(徒手1d4钝击|力或敏)", lu = "无(基础AC10+敏调)", o_ = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]);
function Bi(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Ht(n, i, o, r) {
  if (typeof n != "number" || !Number.isFinite(n))
    return { ok: !1, reason: `${r} must be a finite number` };
  const c = Math.round(n);
  return c < i || c > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function Jo(n, i, o) {
  return typeof n != "string" ? { ok: !1, reason: `${o} must be a string` } : n.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: n };
}
function mv(n, i, o) {
  if (!Bi(n))
    return { ok: !1, reason: `${o} must be a plain object` };
  const r = Object.keys(n);
  if (r.length > i)
    return { ok: !1, reason: `${o} exceeds cap (${i})` };
  const c = {};
  for (const f of r) {
    if (o_.has(f) || f.trim().length === 0 || f.length > 60)
      return { ok: !1, reason: `${o} has invalid key '${f}'` };
    const d = n[f];
    if (d === null) {
      c[f] = null;
      continue;
    }
    if (!Bi(d))
      return { ok: !1, reason: `${o}.${f} must be an object or null` };
    const m = {};
    if (d.hp !== void 0) {
      const g = Ht(d.hp, 0, 1e5, `${o}.${f}.hp`);
      if (!g.ok) return g;
      m.hp = g.value;
    }
    if (d.hpDelta !== void 0) {
      const g = Ht(d.hpDelta, -1e5, 1e5, `${o}.${f}.hpDelta`);
      if (!g.ok) return g;
      m.hpDelta = g.value;
    }
    if (d.maxHp !== void 0) {
      const g = Ht(d.maxHp, 1, 1e5, `${o}.${f}.maxHp`);
      if (!g.ok) return g;
      m.maxHp = g.value;
    }
    if (d.ac !== void 0) {
      const g = Ht(d.ac, 0, 60, `${o}.${f}.ac`);
      if (!g.ok) return g;
      m.ac = g.value;
    }
    if (d.dc !== void 0) {
      const g = Ht(d.dc, 0, 60, `${o}.${f}.dc`);
      if (!g.ok) return g;
      m.dc = g.value;
    }
    if (d.action !== void 0) {
      const g = Jo(d.action, 140, `${o}.${f}.action`);
      if (!g.ok) return g;
      m.action = g.value;
    }
    if (d.status !== void 0) {
      const g = Jo(d.status, 100, `${o}.${f}.status`);
      if (!g.ok) return g;
      m.status = g.value;
    }
    if (d.count !== void 0) {
      const g = Ht(d.count, 0, 999, `${o}.${f}.count`);
      if (!g.ok) return g;
      m.count = g.value;
    }
    if (d.maxCount !== void 0) {
      const g = Ht(d.maxCount, 1, 999, `${o}.${f}.maxCount`);
      if (!g.ok) return g;
      m.maxCount = g.value;
    }
    if (d.isConstruct !== void 0) {
      if (typeof d.isConstruct != "boolean")
        return { ok: !1, reason: `${o}.${f}.isConstruct must be boolean` };
      m.isConstruct = d.isConstruct;
    }
    c[f] = m;
  }
  return { ok: !0, value: c };
}
function r_(n) {
  if (!Bi(n))
    return { ok: !1, reason: "d20-combat delta must be a plain object" };
  let i;
  if (n.damage !== void 0) {
    const x = Ht(n.damage, 0, 1e5, "damage");
    if (!x.ok) return x;
    i = x.value;
  }
  let o;
  if (n.bypassShield !== void 0) {
    if (typeof n.bypassShield != "boolean")
      return { ok: !1, reason: "bypassShield must be a boolean" };
    o = n.bypassShield;
  }
  let r;
  if (n.heal !== void 0) {
    const x = Ht(n.heal, 0, 1e5, "heal");
    if (!x.ok) return x;
    r = x.value;
  }
  let c;
  if (n.hpDelta !== void 0) {
    const x = Ht(n.hpDelta, -1e5, 1e5, "hpDelta");
    if (!x.ok) return x;
    c = x.value;
  }
  let f;
  if (n.mpDelta !== void 0) {
    const x = Ht(n.mpDelta, -1e4, 1e4, "mpDelta");
    if (!x.ok) return x;
    f = x.value;
  }
  let d;
  if (n.mpSet !== void 0) {
    const x = Ht(n.mpSet, 0, 1e4, "mpSet");
    if (!x.ok) return x;
    d = x.value;
  }
  let m;
  if (n.expDelta !== void 0) {
    const x = Ht(n.expDelta, 0, 5e5, "expDelta");
    if (!x.ok) return x;
    m = x.value;
  }
  let g;
  if (n.pbSet !== void 0) {
    const x = Ht(n.pbSet, 0, 20, "pbSet");
    if (!x.ok) return x;
    g = x.value;
  }
  let h;
  if (n.roleTitle !== void 0) {
    const x = Jo(n.roleTitle, 60, "roleTitle");
    if (!x.ok) return x;
    h = x.value;
  }
  let v;
  if (n.weapon !== void 0) {
    const x = Jo(n.weapon, 120, "weapon");
    if (!x.ok) return x;
    v = x.value;
  }
  let y;
  if (n.armor !== void 0) {
    const x = Jo(n.armor, 120, "armor");
    if (!x.ok) return x;
    y = x.value;
  }
  let b;
  if (n.attributes !== void 0) {
    if (!Bi(n.attributes))
      return { ok: !1, reason: "attributes must be a plain object" };
    const x = {};
    for (const k of ["str", "dex", "con", "int", "wis", "cha"])
      if (n.attributes[k] !== void 0) {
        const K = Ht(n.attributes[k], 1, 30, `attributes.${k}`);
        if (!K.ok) return K;
        x[k] = K.value;
      }
    b = x;
  }
  let _;
  if (n.rest !== void 0) {
    if (!Bi(n.rest))
      return { ok: !1, reason: "rest must be an object" };
    if (n.rest.mode !== "short" && n.rest.mode !== "long")
      return { ok: !1, reason: "rest.mode must be 'short' or 'long'" };
    let x;
    if (n.rest.explicitRoll !== void 0) {
      const k = Ht(n.rest.explicitRoll, 1, 6, "rest.explicitRoll");
      if (!k.ok) return k;
      x = k.value;
    }
    _ = {
      mode: n.rest.mode,
      ...x !== void 0 ? { explicitRoll: x } : {}
    };
  }
  let N;
  if (n.encounter !== void 0) {
    if (!Bi(n.encounter))
      return { ok: !1, reason: "encounter must be an object" };
    const x = {};
    if (n.encounter.active !== void 0) {
      if (typeof n.encounter.active != "boolean")
        return { ok: !1, reason: "encounter.active must be boolean" };
      x.active = n.encounter.active;
    }
    if (n.encounter.round !== void 0) {
      const k = Ht(n.encounter.round, 0, 999, "encounter.round");
      if (!k.ok) return k;
      x.round = k.value;
    }
    if (n.encounter.initiativeOwner !== void 0) {
      const k = n.encounter.initiativeOwner;
      if (k !== "player" && k !== "enemy" && k !== "none")
        return { ok: !1, reason: "encounter.initiativeOwner must be player|enemy|none" };
      x.initiativeOwner = k;
    }
    if (n.encounter.alliesSet !== void 0) {
      const k = mv(n.encounter.alliesSet, Nd, "encounter.alliesSet");
      if (!k.ok) return k;
      x.alliesSet = k.value;
    }
    if (n.encounter.enemiesSet !== void 0) {
      const k = mv(
        n.encounter.enemiesSet,
        Td,
        "encounter.enemiesSet"
      );
      if (!k.ok) return k;
      x.enemiesSet = k.value;
    }
    if (n.encounter.clear !== void 0) {
      if (typeof n.encounter.clear != "boolean")
        return { ok: !1, reason: "encounter.clear must be boolean" };
      x.clear = n.encounter.clear;
    }
    N = x;
  }
  return {
    ok: !0,
    value: {
      ...i !== void 0 ? { damage: i } : {},
      ...o !== void 0 ? { bypassShield: o } : {},
      ...r !== void 0 ? { heal: r } : {},
      ...c !== void 0 ? { hpDelta: c } : {},
      ...f !== void 0 ? { mpDelta: f } : {},
      ...d !== void 0 ? { mpSet: d } : {},
      ...m !== void 0 ? { expDelta: m } : {},
      ...g !== void 0 ? { pbSet: g } : {},
      ...h !== void 0 ? { roleTitle: h } : {},
      ...v !== void 0 ? { weapon: v } : {},
      ...y !== void 0 ? { armor: y } : {},
      ...b !== void 0 ? { attributes: b } : {},
      ..._ !== void 0 ? { rest: _ } : {},
      ...N !== void 0 ? { encounter: N } : {}
    }
  };
}
const C0 = [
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
function tn(n) {
  return Math.floor((n - 10) / 2);
}
function N0(n, i, o) {
  return Math.max(0, 8 + Math.max(0, n) + Math.max(tn(i), tn(o)));
}
function s_(n, i = C0) {
  let o = i[0] ?? { lvl: 1, exp: 0, pb: 2 };
  for (const r of i)
    n >= r.exp && (o = r);
  return o;
}
const gv = /敌方|敌人|敌军|对手|怪物|首领|BOSS|敌护甲|敌破甲|目标\s*(?:AC|护甲|防)|免疫\s*(?:破甲|减甲|降甲|AC降低)|削弱敌|降敌/i;
function Zf(n, i, o = null, r = null) {
  const c = n.trim();
  if (!c)
    return null;
  const f = c.match(/(?:基础|固定)?\s*AC\s*(\d+)/i);
  if (!f || f[1] === void 0)
    return null;
  const d = Number(f[1]);
  if (!Number.isFinite(d))
    return null;
  const m = tn(i.dex), g = c.match(
    /(?:敏调|敏捷调整值|敏捷|DEX)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), h = c.match(
    /(?:力调|体调|智调|感调|魅调|属性调|调整值|STR|CON|INT|WIS|CHA)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i
  ), v = g && g[1] !== void 0 ? Number(g[1]) : null, y = h && h[1] !== void 0 ? Number(h[1]) : null, b = /中甲|中护/.test(c), _ = /重甲|重护/.test(c), N = v !== null ? v : _ ? 0 : b ? 2 : Number.POSITIVE_INFINITY;
  let x = 0, k = !1, K = !1;
  /\+\s*(?:敏调|敏捷调整值|敏捷|DEX)/i.test(c) && (!_ || v !== null) && (x += Math.min(m, N), k = !0);
  const E = [
    { re: /\+\s*(?:力调|力量调整值|力量|STR)/i, mod: tn(i.str) },
    { re: /\+\s*(?:体调|体质调整值|体质|CON)/i, mod: tn(i.con) },
    { re: /\+\s*(?:智调|智力调整值|智力|INT)/i, mod: tn(i.int) },
    { re: /\+\s*(?:感调|感知调整值|感知|WIS)/i, mod: tn(i.wis) },
    { re: /\+\s*(?:魅调|魅力调整值|魅力|CHA)/i, mod: tn(i.cha) }
  ];
  for (const O of E)
    O.re.test(c) && (x += O.mod, K = !0);
  !k && K && y !== null && (x = Math.min(x, y));
  let C = 0;
  if (o) {
    const O = (j) => {
      if (!j || !r || r.length === 0) return !1;
      for (const R of r)
        if (R.length >= 2 && j.includes(R)) return !0;
      return !1;
    };
    for (const [j, R] of Object.entries(o)) {
      if (gv.test(j) || !R.trim()) continue;
      const D = O(j);
      for (const q of R.split(/[|｜,，;；\n]+/)) {
        if (!q || gv.test(q)) continue;
        const Z = D || O(q);
        for (const Q of q.matchAll(/AC\s*([+-])\s*(\d+)/gi)) {
          const ee = Q[1] === "-";
          if (ee && Z) continue;
          const oe = Number(Q[2]) || 0;
          C += ee ? -oe : oe;
        }
      }
    }
  }
  return Math.max(0, d + x + C);
}
function T0(n, i, o, r, c = lu) {
  const f = Zf(n, i, o, r);
  return f !== null ? f : Zf(c, i, o, r) ?? Zf(lu, i, o, r) ?? Math.max(0, 10 + tn(i.dex));
}
const u_ = /[（(]\s*护盾\s*[）)]/, c_ = /[（(]\s*载具\s*[）)]/, f_ = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, d_ = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, m_ = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function hv(n) {
  const i = n.match(f_);
  if (i && i[2] !== void 0) return Number(i[2]);
  const o = n.match(d_);
  if (o && o[2] !== void 0) return Number(o[2]);
  const r = n.match(m_);
  return r && r[2] !== void 0 ? Number(r[2]) : 0;
}
function g_(n, i) {
  const o = Math.max(0, Math.round(n));
  if (o <= 0 || !i)
    return {
      absorbedByShield: 0,
      absorbedByVehicle: 0,
      overflowToHp: o
    };
  let r = o, c = 0, f = 0;
  for (const d of Object.values(i)) {
    if (r <= 0) break;
    if (!u_.test(d)) continue;
    const m = hv(d);
    if (m <= 0) continue;
    const g = Math.min(m, r);
    c += g, r -= g;
  }
  for (const d of Object.values(i)) {
    if (r <= 0) break;
    if (!c_.test(d)) continue;
    const m = hv(d);
    if (m <= 0) continue;
    const g = Math.min(m, r);
    f += g, r -= g;
  }
  return {
    absorbedByShield: c,
    absorbedByVehicle: f,
    overflowToHp: r
  };
}
function pv(n, i) {
  if (!i || n.maxHp <= 0 || n.hp <= 0)
    return n;
  const o = n.hp <= n.maxHp * 0.5;
  return o && n.status.includes("围攻") ? { ...n, status: n.status.replace("围攻", "崩溃") } : !o && n.status.includes("崩溃") ? { ...n, status: n.status.replace("崩溃", "围攻") } : n;
}
function zi(n, i) {
  const o = tn(i);
  return `${n} ${i}(${o >= 0 ? "+" : ""}${o})`;
}
function h_(n, i) {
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
            zi("力", n.attributes.str),
            zi("敏", n.attributes.dex),
            zi("体", n.attributes.con),
            zi("智", n.attributes.int),
            zi("感", n.attributes.wis),
            zi("魅", n.attributes.cha)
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
    const r = Object.values(n.encounter.enemies).map((c) => ({
      id: c.name,
      label: `${c.name} (HP ${c.hp}/${c.maxHp})`,
      detail: `AC:${c.ac} | DC:${c.dc} | ${c.status}`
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
    panelId: `${tr}-panel`,
    pluginId: tr,
    title: "D20 战斗与成长",
    subtitle: n.encounter.active ? `战中 R${n.encounter.round}` : "非战态",
    order: 20,
    badge: `LV.${n.level} AC${n.ac}`,
    sections: o
  };
}
const p_ = [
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
`), v_ = [
  "仅抽取战斗与成长源变动（禁手写 AC/DC/升级/脱战清盘善后）：",
  "- damage / bypassShield（常规受击走护盾→载具→HP，穿盾真伤设 bypassShield: true）",
  "- heal / mpDelta / expDelta / pbSet / weapon / armor / attributes",
  "- rest: { mode: 'short'|'long', explicitRoll?: 1..6 }",
  "- encounter: { active?, round?, initiativeOwner?, alliesSet?, enemiesSet?, clear? }（敌方 0HP 自动剔除，全灭自动清盘）"
].join(`
`), Bt = {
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
  defaultWeapon: E0,
  defaultArmor: lu,
  defaultRoleTitle: "冒险者"
}, Pi = {
  active: !1,
  round: 0,
  initiativeOwner: "none",
  allies: {},
  enemies: {}
};
function M0() {
  const n = {
    str: 10,
    dex: 10,
    con: 10,
    int: 10,
    wis: 10,
    cha: 10
  };
  return {
    roleTitle: Bt.defaultRoleTitle,
    level: 1,
    pb: 2,
    exp: 0,
    hp: 12,
    maxHp: 12,
    mp: 10,
    maxMp: 10,
    ac: 10,
    dc: 10,
    weapon: E0,
    armor: lu,
    attributes: n,
    encounter: Pi,
    config: Bt
  };
}
function Vl(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function We(n, i, o) {
  return Number.isFinite(n) ? Math.max(i, Math.min(o, Math.round(n))) : i;
}
function y_(n) {
  if (!n) return null;
  const i = n.readNamespace("mvu-base");
  if (!Vl(i) || !Vl(i.buffs)) return null;
  const o = {};
  for (const [r, c] of Object.entries(i.buffs))
    typeof c == "string" && (o[r] = c);
  return o;
}
function b_(n) {
  if (!n) return null;
  const i = n.readNamespace("mvu-base");
  return !Vl(i) || !Vl(i.roles) ? null : new Set(Object.keys(i.roles));
}
function x_(n) {
  const i = [];
  for (const o of Object.keys(n)) {
    const r = o.trim();
    r.length >= 2 && i.push(r);
  }
  return i;
}
function k0(n) {
  const i = {};
  for (const [o, r] of Object.entries(n))
    i[o] = { hp: r.hp, maxHp: r.maxHp };
  return i;
}
function vv(n, i, o) {
  const r = o.maxHp !== void 0 ? We(o.maxHp, 1, 1e5) : (i == null ? void 0 : i.maxHp) ?? 10, c = o.hp !== void 0 ? o.hp : i !== void 0 ? i.hp + (o.hpDelta ?? 0) : r, f = We(c, 0, r), d = o.count !== void 0 ? We(o.count, 0, 999) : i == null ? void 0 : i.count, m = o.maxCount !== void 0 ? We(o.maxCount, 1, 999) : i == null ? void 0 : i.maxCount, g = o.isConstruct !== void 0 ? o.isConstruct : i == null ? void 0 : i.isConstruct;
  return {
    name: n,
    hp: f,
    maxHp: r,
    ac: o.ac !== void 0 ? We(o.ac, 0, 60) : (i == null ? void 0 : i.ac) ?? 10,
    dc: o.dc !== void 0 ? We(o.dc, 0, 60) : (i == null ? void 0 : i.dc) ?? 10,
    action: o.action ?? (i == null ? void 0 : i.action) ?? "普攻(1d6|钝击|vsAC)",
    status: o.status ?? (i == null ? void 0 : i.status) ?? "正常",
    ...d !== void 0 ? { count: d } : {},
    ...m !== void 0 ? { maxCount: m } : {},
    ...g !== void 0 ? { isConstruct: g } : {}
  };
}
function S_(n) {
  const i = M0();
  if (!Vl(n))
    return i;
  const o = Vl(n.attributes) ? n.attributes : {}, r = {
    str: typeof o.str == "number" ? We(o.str, 1, 30) : i.attributes.str,
    dex: typeof o.dex == "number" ? We(o.dex, 1, 30) : i.attributes.dex,
    con: typeof o.con == "number" ? We(o.con, 1, 30) : i.attributes.con,
    int: typeof o.int == "number" ? We(o.int, 1, 30) : i.attributes.int,
    wis: typeof o.wis == "number" ? We(o.wis, 1, 30) : i.attributes.wis,
    cha: typeof o.cha == "number" ? We(o.cha, 1, 30) : i.attributes.cha
  }, c = typeof n.maxHp == "number" ? We(n.maxHp, 1, 1e5) : i.maxHp, f = typeof n.hp == "number" ? We(n.hp, 0, c) : c, d = typeof n.maxMp == "number" ? We(n.maxMp, 0, 1e5) : i.maxMp, m = typeof n.mp == "number" ? We(n.mp, 0, d) : d, g = typeof n.level == "number" ? We(n.level, 1, 20) : i.level, h = typeof n.pb == "number" ? We(n.pb, 0, 20) : i.pb, v = typeof n.exp == "number" ? We(n.exp, 0, 1e7) : i.exp, y = typeof n.weapon == "string" && n.weapon.trim().length > 0 ? n.weapon.slice(0, 120) : i.weapon, b = typeof n.armor == "string" && n.armor.trim().length > 0 ? n.armor.slice(0, 120) : i.armor, _ = typeof n.ac == "number" ? We(n.ac, 0, 60) : T0(b, r, null, null), N = typeof n.dc == "number" ? We(n.dc, 0, 60) : N0(h, r.wis, r.con), x = Vl(n.config) ? n.config : {}, k = {
    autoCalcAC: typeof x.autoCalcAC == "boolean" ? x.autoCalcAC : Bt.autoCalcAC,
    autoCalcDC: typeof x.autoCalcDC == "boolean" ? x.autoCalcDC : Bt.autoCalcDC,
    autoCalcConHp: typeof x.autoCalcConHp == "boolean" ? x.autoCalcConHp : Bt.autoCalcConHp,
    autoLevelUp: typeof x.autoLevelUp == "boolean" ? x.autoLevelUp : Bt.autoLevelUp,
    autoCombatClose: typeof x.autoCombatClose == "boolean" ? x.autoCombatClose : Bt.autoCombatClose,
    autoSwarmState: typeof x.autoSwarmState == "boolean" ? x.autoSwarmState : Bt.autoSwarmState,
    autoSyncPB: typeof x.autoSyncPB == "boolean" ? x.autoSyncPB : Bt.autoSyncPB,
    autoDefaultEquipFill: typeof x.autoDefaultEquipFill == "boolean" ? x.autoDefaultEquipFill : Bt.autoDefaultEquipFill,
    autoEnemyZeroPrune: typeof x.autoEnemyZeroPrune == "boolean" ? x.autoEnemyZeroPrune : Bt.autoEnemyZeroPrune,
    autoProtagonistZeroDown: typeof x.autoProtagonistZeroDown == "boolean" ? x.autoProtagonistZeroDown : Bt.autoProtagonistZeroDown,
    autoRestFormula: typeof x.autoRestFormula == "boolean" ? x.autoRestFormula : Bt.autoRestFormula,
    protagonistMinHP: typeof x.protagonistMinHP == "number" ? We(x.protagonistMinHP, 0, 100) : Bt.protagonistMinHP,
    defaultWeapon: typeof x.defaultWeapon == "string" && x.defaultWeapon.trim().length > 0 ? x.defaultWeapon.slice(0, 120) : Bt.defaultWeapon,
    defaultArmor: typeof x.defaultArmor == "string" && x.defaultArmor.trim().length > 0 ? x.defaultArmor.slice(0, 120) : Bt.defaultArmor,
    defaultRoleTitle: typeof x.defaultRoleTitle == "string" && x.defaultRoleTitle.trim().length > 0 ? x.defaultRoleTitle.slice(0, 60) : Bt.defaultRoleTitle
  };
  return {
    roleTitle: typeof n.roleTitle == "string" && n.roleTitle.trim().length > 0 ? n.roleTitle.slice(0, 60) : i.roleTitle,
    level: g,
    pb: h,
    exp: v,
    hp: f,
    maxHp: c,
    mp: m,
    maxMp: d,
    ac: _,
    dc: N,
    weapon: y,
    armor: b,
    attributes: r,
    encounter: Pi,
    config: k
  };
}
function Hn(n, i, o) {
  var de, ae, G, le, ne, re;
  const r = [], c = [], f = n.config, d = y_(o), m = b_(o), g = {
    str: ((de = i.attributes) == null ? void 0 : de.str) ?? n.attributes.str,
    dex: ((ae = i.attributes) == null ? void 0 : ae.dex) ?? n.attributes.dex,
    con: ((G = i.attributes) == null ? void 0 : G.con) ?? n.attributes.con,
    int: ((le = i.attributes) == null ? void 0 : le.int) ?? n.attributes.int,
    wis: ((ne = i.attributes) == null ? void 0 : ne.wis) ?? n.attributes.wis,
    cha: ((re = i.attributes) == null ? void 0 : re.cha) ?? n.attributes.cha
  };
  let h = n.maxHp, v = n.hp, y = n.maxMp, b = n.mp, _ = n.level, N = i.pbSet !== void 0 ? We(i.pbSet, 0, 20) : n.pb;
  const x = We(n.exp + (i.expDelta ?? 0), 0, 1e7), k = i.roleTitle !== void 0 && i.roleTitle.trim().length > 0 ? i.roleTitle.trim() : n.roleTitle;
  if (f.autoCalcConHp) {
    const F = tn(g.con) - tn(n.attributes.con);
    F !== 0 && (h = Math.max(1, h + F * _), F > 0 ? v = Math.min(h, v + F * _) : v = Math.min(h, v));
  }
  let K = i.weapon !== void 0 ? i.weapon.trim() : n.weapon, E = i.armor !== void 0 ? i.armor.trim() : n.armor;
  f.autoDefaultEquipFill && ((!K || K === "无") && (K = f.defaultWeapon), (!E || E === "无") && (E = f.defaultArmor));
  let C = i.damage ?? 0;
  const O = !!i.bypassShield;
  if (i.hpDelta !== void 0 && i.hpDelta < 0 && (C += Math.abs(i.hpDelta)), C > 0) {
    if (O)
      v = Math.max(0, v - C);
    else {
      const F = g_(C, d);
      F.absorbedByShield + F.absorbedByVehicle > 0 && r.push({
        type: "mvu.buffs.absorb_damage",
        payload: { amount: C }
      }), v = Math.max(0, v - F.overflowToHp);
    }
    c.push({
      type: "damage_taken",
      actors: ["主角"],
      deltas: { hp: v - n.hp },
      tone: v <= 0 ? "critical" : "warning"
    });
  }
  i.hpDelta !== void 0 && i.hpDelta > 0 && (v = Math.min(h, v + i.hpDelta)), i.heal !== void 0 && i.heal > 0 && (v = Math.min(h, v + i.heal)), i.mpSet !== void 0 ? b = We(i.mpSet, 0, y) : i.mpDelta !== void 0 && (b = We(b + i.mpDelta, 0, y));
  const j = n.encounter.active;
  let R = n.encounter, D = n.encounter.allies, q = !1;
  if (i.encounter)
    if (i.encounter.clear)
      R = Pi, j && (q = !0);
    else {
      const F = { ...n.encounter.enemies };
      if (i.encounter.enemiesSet)
        for (const [T, I] of Object.entries(i.encounter.enemiesSet))
          I === null ? delete F[T] : F[T] = vv(T, F[T], I);
      const w = { ...n.encounter.allies };
      if (i.encounter.alliesSet)
        for (const [T, I] of Object.entries(i.encounter.alliesSet))
          I === null ? delete w[T] : (Object.keys(w).length < Nd || T in w) && (w[T] = vv(T, w[T], I));
      for (const [T, I] of Object.entries(F)) {
        if (I.hp <= 0) {
          f.autoEnemyZeroPrune && delete F[T];
          continue;
        }
        F[T] = pv(I, f.autoSwarmState);
      }
      for (const [T, I] of Object.entries(w)) {
        if (I.hp <= 0) {
          if (f.autoEnemyZeroPrune) {
            const se = m !== null ? m.has(T) : !1, ce = I.isConstruct === !0 || /造物|召唤|群|集群|围攻|崩溃/.test(`${T} ${I.status}`);
            if (!se && ce && !/倒地|濒死/.test(I.status)) {
              delete w[T];
              continue;
            }
            /倒地|濒死/.test(I.status) || (w[T] = { ...I, status: "倒地濒死" });
          }
          continue;
        }
        w[T] = pv(I, f.autoSwarmState);
      }
      D = w;
      const ie = Object.keys(F).length, me = i.encounter.active !== void 0 ? i.encounter.active : ie > 0;
      if (f.autoCombatClose && ie === 0 && (j || i.encounter.enemiesSet))
        R = Pi, q = !0;
      else {
        const T = {};
        for (const I of Object.keys(F).slice(0, Td)) {
          const se = F[I];
          se && (T[I] = se);
        }
        R = {
          active: me,
          round: i.encounter.round ?? (j ? n.encounter.round : 1),
          initiativeOwner: i.encounter.initiativeOwner ?? n.encounter.initiativeOwner,
          allies: w,
          enemies: T
        };
      }
    }
  let Z = !1;
  if (f.autoProtagonistZeroDown && v <= 0 && (Z = !0, f.protagonistMinHP > 0 && h >= f.protagonistMinHP && (v = f.protagonistMinHP), (n.hp > 0 || R.active) && (f.autoCombatClose && R.active && (D = R.allies, R = Pi, q = !0), r.push({ type: "combat.downed", payload: { hp: v } }))), q && r.push({
    type: "combat.closed",
    payload: {
      allies: k0(D)
    }
  }), i.rest && f.autoRestFormula) {
    const F = f.autoCalcConHp ? tn(g.con) : 0;
    if (i.rest.mode === "long")
      v = h, b = y, r.push({ type: "combat.rest.long", payload: {} });
    else {
      const w = i.rest.explicitRoll ?? (o ? o.rng.rollDice(1, 6)[0] ?? 4 : 4), ie = Math.max(1, w + F), me = y > 0 ? Math.max(1, Math.floor(y * 0.5)) : 0;
      v = Math.min(h, v + ie), b = Math.min(y, b + me);
    }
  }
  if (f.autoLevelUp) {
    const F = s_(x, C0);
    if (F.lvl > _) {
      const w = _, ie = F.lvl - w, me = f.autoCalcConHp ? tn(g.con) : 0, T = Math.max(1, 5 + me) * ie, I = 4 * ie;
      _ = F.lvl, f.autoSyncPB && (N = F.pb), h += T, y += I, Z || (v = h, b = y);
      let se = 0;
      for (let ce = w + 1; ce <= F.lvl; ce++)
        ce % 2 === 0 && se++;
      r.push({
        type: "combat.level_up",
        payload: {
          fromLvl: w,
          toLvl: F.lvl,
          pb: N,
          gained: ie,
          evenLevels: se,
          hpGain: T,
          mpGain: I
        }
      }), c.push({
        type: "level_up",
        actors: ["主角"],
        deltas: { level: ie, maxHp: T, maxMp: I },
        tone: "positive"
      });
    }
  }
  const Q = x_(R.enemies), ee = f.autoCalcAC ? T0(E, g, d, Q, f.defaultArmor) : n.ac, oe = f.autoCalcDC ? N0(N, g.wis, g.con) : n.dc;
  return f.protagonistMinHP > 0 && h >= f.protagonistMinHP && v < f.protagonistMinHP && (v = f.protagonistMinHP), {
    nextState: {
      roleTitle: k,
      level: _,
      pb: N,
      exp: x,
      hp: We(v, 0, h),
      maxHp: h,
      mp: We(b, 0, y),
      maxMp: y,
      ac: ee,
      dc: oe,
      weapon: K,
      armor: E,
      attributes: g,
      encounter: R,
      config: f
    },
    ...r.length > 0 ? { events: r } : {},
    ...c.length > 0 ? { cues: c } : {}
  };
}
function __(n, i, o) {
  const r = Hn(n, i);
  return r.rejected ? n : r.nextState;
}
function A_(n, i, o, r) {
  if (i === "apply_damage") {
    const c = o.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "apply_damage requires positive finite amount" };
    const f = o.bypassShield === !0, d = Hn(n, { damage: Math.round(c), bypassShield: f }, r);
    if (d.rejected) return d;
    const m = {
      summary: `主角受击 ${Math.round(c)} 点${f ? "(穿盾真伤)" : ""} -> HP ${d.nextState.hp}/${d.nextState.maxHp}`,
      tags: ["combat", "damage"]
    };
    return { ...d, actionFacts: [m] };
  }
  if (i === "heal") {
    const c = o.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "heal requires positive finite amount" };
    const f = Hn(n, { heal: Math.round(c) }, r);
    return f.rejected ? f : {
      ...f,
      actionFacts: [
        {
          summary: `主角治疗 +${Math.round(c)} -> HP ${f.nextState.hp}/${f.nextState.maxHp}`,
          tags: ["heal"]
        }
      ]
    };
  }
  if (i === "short_rest") {
    const c = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 6 ? Math.floor(o.explicitRoll) : r.rng.rollDice(1, 6)[0] ?? 4, f = Hn(n, { rest: { mode: "short", explicitRoll: c } }, r);
    return f.rejected ? f : {
      ...f,
      actionFacts: [
        {
          summary: `短休(d6=${c}) -> HP ${f.nextState.hp}/${f.nextState.maxHp}, MP ${f.nextState.mp}/${f.nextState.maxMp}`,
          tags: ["rest", "short_rest"]
        }
      ]
    };
  }
  if (i === "long_rest") {
    if (n.encounter.active)
      return { rejected: !0, reason: "Cannot take long rest while combat encounter is active" };
    const c = Hn(n, { rest: { mode: "long" } }, r);
    return c.rejected ? c : {
      ...c,
      actionFacts: [
        {
          summary: `长休完毕 -> HP/MP 全满 (${c.nextState.hp}/${c.nextState.maxHp})`,
          tags: ["rest", "long_rest"]
        }
      ]
    };
  }
  if (i === "add_exp") {
    const c = o.amount;
    if (typeof c != "number" || !Number.isFinite(c) || c <= 0)
      return { rejected: !0, reason: "add_exp requires positive finite amount" };
    const f = Hn(n, { expDelta: Math.round(c) }, r);
    return f.rejected ? f : {
      ...f,
      actionFacts: [
        {
          summary: `经验 +${Math.round(c)} -> LV.${f.nextState.level} (EXP ${f.nextState.exp})`,
          tags: ["exp"]
        }
      ]
    };
  }
  if (i === "roll_initiative") {
    if (!n.encounter.active)
      return { rejected: !0, reason: "No active combat encounter for initiative roll" };
    const c = Object.values(n.encounter.enemies).map((v) => v.dc), f = c.length > 0 ? Math.max(...c) : 10, d = r.rng.rollDice(1, 20)[0] ?? 10, m = tn(n.attributes.dex), g = d + m, h = g >= f ? "player" : "enemy";
    return {
      nextState: {
        ...n,
        encounter: {
          ...n.encounter,
          initiativeOwner: h
        }
      },
      actionFacts: [
        {
          summary: `先攻检定 d20(${d})+敏调(${m})=${g} vs DC${f} -> ${h === "player" ? "我方先攻" : "敌方先攻"}`,
          tags: ["combat", "initiative"]
        }
      ]
    };
  }
  if (i === "close_combat") {
    if (!n.encounter.active)
      return { rejected: !0, reason: "Combat is not active" };
    const c = Hn(n, { encounter: { clear: !0 } }, r);
    return c.rejected ? c : {
      ...c,
      actionFacts: [{ summary: "战斗已脱战收束", tags: ["combat"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported d20-combat action: ${i}` };
}
function E_(n, i, o) {
  if (i.type === "mvu.baseline.collapsed") {
    if (!n.encounter.active || !n.config.autoCombatClose)
      return { nextState: n };
    const r = k0(n.encounter.allies);
    return {
      nextState: {
        ...n,
        encounter: Pi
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
    const r = i.payload.slot, c = typeof i.payload.itemName == "string" ? i.payload.itemName : "";
    return r === "weapon" ? Hn(n, { weapon: c || "无" }, o) : r === "armor" ? Hn(n, { armor: c || "无" }, o) : { nextState: n };
  }
  if (i.type === "items.carrier.depleted") {
    const r = typeof i.payload.coreName == "string" ? i.payload.coreName.trim() : "";
    if (!r || !n.config.autoDefaultEquipFill)
      return { nextState: n };
    const c = n.weapon.includes(r), f = n.armor.includes(r);
    return !c && !f ? { nextState: n } : Hn(
      n,
      {
        ...c ? { weapon: "无" } : {},
        ...f ? { armor: "无" } : {}
      },
      o
    );
  }
  return { nextState: n };
}
function C_(n) {
  const i = `LV.${n.level} ${n.roleTitle}(PB+${n.pb}) | HP:${n.hp}/${n.maxHp} | MP:${n.mp}/${n.maxMp} | AC:${n.ac} | DC:${n.dc} | EXP:${n.exp}`;
  if (!n.encounter.active)
    return i;
  const o = Object.values(n.encounter.enemies).map((r) => `${r.name}(${r.hp}/${r.maxHp})`).join(",");
  return `${i} | 战中R${n.encounter.round}[${o || "无敌"}]`;
}
function N_() {
  return {
    id: tr,
    version: n_,
    schemaVersion: a_,
    manifest: l_,
    gmPrompt: p_,
    initialState: M0,
    migrate: (n) => S_(n),
    extractionSpec: {
      promptHint: v_,
      collectionCaps: {
        allies: Nd,
        enemies: Td
      },
      validate: r_
    },
    reduce: __,
    reduceV2: Hn,
    handleAction: A_,
    handleEvent: E_,
    buildCodexEntries: i_,
    buildDeclarativePanel: h_,
    formatSummary: C_
  };
}
const nr = "items-economy", T_ = "1.0.0", M_ = 1, k_ = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 30,
  displayName: "Items, Artifact Codex & Economy",
  description: "Masic v8.1.0 five-tier quality scale, artifact codex, carrier-depletion rule cleanup (物失规消), half-price trade conservation, and deterministic crafting."
};
function D_(n, i) {
  const o = [];
  for (const [r, c] of Object.entries(n.artifactCodex)) {
    const f = c.orthogonalTags.length > 0 ? `[${c.orthogonalTags.join("/")}]` : "", d = `器物志「${r}」：${c.quality} | 充能:${c.charges}/${c.maxCharges} | ${c.actionCost}${f} ${c.effect}`;
    o.push({
      id: `${nr}:artifact:${r}`,
      pluginId: nr,
      scope: "global",
      keys: [r],
      priority: 60,
      content: d,
      tags: ["artifact", c.quality]
    });
  }
  return o;
}
function O_(n, i) {
  const o = Object.entries(n.inventory).map(([f, d]) => ({
    id: f,
    label: `${f} ×${d}`,
    action: {
      label: "使用-1",
      actionType: "consume_item",
      params: { itemName: f, qty: 1 },
      tone: "default"
    }
  })), r = Object.entries(n.artifactCodex).map(
    ([f, d]) => ({
      id: f,
      label: `【${d.quality}】${f} (${d.charges}/${d.maxCharges})`,
      detail: `${d.actionCost} ${d.effect}`,
      action: {
        label: "启灵",
        actionType: "use_artifact_charge",
        params: { artifactName: f, cost: 1 },
        tone: "primary",
        disabled: d.charges <= 0
      }
    })
  ), c = [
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
  return r.length > 0 && c.push({
    id: "artifact_codex",
    title: `器物志 (${r.length})`,
    widgets: [{ kind: "item_list", items: r }]
  }), {
    panelId: `${nr}-panel`,
    pluginId: nr,
    title: "背包与器物志",
    subtitle: `${o.length} 件道具 / ${r.length} 件奇物`,
    order: 30,
    badge: `🎒${o.length}`,
    sections: c
  };
}
const w_ = [
  "<mvu_gm_ext_items>",
  "【一、五阶标尺、精度上限与交易守恒】",
  "普通(1~4级|价20~50|DC10)｜精良(5~8级|价100~250|DC13)｜稀有(9~12级|价500~1500|DC16)｜史诗(13~16级|价3000~10000|DC20)｜传说(17级+|价15000+|DC25)；唯一仅表出处特殊不可量产。",
  "常驻 AC/命中/属性加值上限：精良+1 / 稀有+2 / 史诗与传说+3。常规出售半价回收，定价独立于主角资产，禁凭空套利。",
  "【二、道具四分边界、物失规消与生产检定】",
  "耗材/素材与常规装备仅入道具；特色奇物入道具(详见器物志) + 器物志唯一附属源，载体归0/售出/损毁同轮附属规则立即失效（物失规消）。",
  "同名不同效/破损度须在括号区分（如 药水(回血) vs 药水(回蓝)）。生产过品质DC：自然1全损、未达DC损半、达标产出、自然20或超DC≥5精益求精。",
  "</mvu_gm_ext_items>"
].join(`
`), R_ = [
  "仅抽取器物与库存源变动（道具 ≤ 0 清理与物失规消由引擎托管）：",
  "- inventoryAdd: { '<名称(简述)>': ±N }（增减数量，已有道具原样复用键名）",
  "- inventorySet: { '<名称(简述)>': N | null }",
  "- artifactCodexSet: { '<纯名>': { quality, charges, maxCharges, actionCost, orthogonalTags, effect } | null }",
  "- equippedWeapon / equippedArmor（卸下写 '无'）"
].join(`
`), j_ = {
  普通: { tier: "普通", dc: 10, minPrice: 20, maxPrice: 50, maxPermanentBonus: 0 },
  精良: { tier: "精良", dc: 13, minPrice: 100, maxPrice: 250, maxPermanentBonus: 1 },
  稀有: { tier: "稀有", dc: 16, minPrice: 500, maxPrice: 1500, maxPermanentBonus: 2 },
  史诗: { tier: "史诗", dc: 20, minPrice: 3e3, maxPrice: 1e4, maxPermanentBonus: 3 },
  传说: { tier: "传说", dc: 25, minPrice: 15e3, maxPrice: 1e5, maxPermanentBonus: 3 },
  唯一: { tier: "唯一", dc: 16, minPrice: 0, maxPrice: 1e5, maxPermanentBonus: 2 }
};
function U_(n) {
  return !Number.isFinite(n) || n <= 0 ? 0 : Math.max(1, Math.floor(n * 0.5));
}
function Yl(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.match(/(?:\s*(?:[（(][^）)]*[）)]|[[【][^\]】]*[\]】]))+\s*$/), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: r, core: m, note: g };
}
function yv(n) {
  const i = Yl(n);
  return i.core.length > 0 && /详见/.test(i.note);
}
function It(n, i, o = !0) {
  if (!i) return null;
  if (Object.hasOwn(n, i))
    return i;
  const r = Yl(i);
  if (!r.core) return null;
  const c = [];
  for (const f of Object.keys(n)) {
    const d = Yl(f);
    d.core === r.core && (r.quality && d.quality && r.quality !== d.quality || o && r.note && d.note && r.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function z_(n, i, o, r) {
  const c = j_[n].dc, f = Math.max(1, Math.floor(r)), d = i + o;
  return i <= 1 ? {
    outcome: "nat1_loss",
    roll: i,
    total: d,
    dc: c,
    materialsConsumed: f,
    craftedQty: 0,
    bonusCharge: 0
  } : d < c ? {
    outcome: "fail_half_loss",
    roll: i,
    total: d,
    dc: c,
    materialsConsumed: Math.max(1, Math.floor(f * 0.5)),
    craftedQty: 0,
    bonusCharge: 0
  } : i >= 20 || d >= c + 5 ? {
    outcome: "masterwork",
    roll: i,
    total: d,
    dc: c,
    materialsConsumed: f,
    craftedQty: 1,
    bonusCharge: 1
  } : {
    outcome: "success",
    roll: i,
    total: d,
    dc: c,
    materialsConsumed: f,
    craftedQty: 1,
    bonusCharge: 0
  };
}
const Na = 64, ar = 24, D0 = "无(徒手1d4钝击|力或敏)", O0 = "无(基础AC10+敏调)", $_ = "【精良】技能领悟卷轴(领悟或强化1技能)", L_ = "【稀有】属性潜能结晶(任意属性+1)", B_ = /* @__PURE__ */ new Set([
  "普通",
  "精良",
  "稀有",
  "史诗",
  "传说",
  "唯一"
]), Jf = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]);
function Go(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Yo(n, i, o, r) {
  if (typeof n != "number" || !Number.isFinite(n))
    return { ok: !1, reason: `${r} must be a finite number` };
  const c = Math.round(n);
  return c < i || c > o ? { ok: !1, reason: `${r} out of range [${i}, ${o}]` } : { ok: !0, value: c };
}
function Vs(n, i, o) {
  return typeof n != "string" ? { ok: !1, reason: `${o} must be a string` } : n.length > i ? { ok: !1, reason: `${o} exceeds max length ${i}` } : { ok: !0, value: n };
}
function Md(n) {
  return typeof n == "string" && B_.has(n);
}
function H_(n) {
  if (!Go(n))
    return { ok: !1, reason: "items-economy delta must be a plain object" };
  let i;
  if (n.inventoryAdd !== void 0) {
    if (!Go(n.inventoryAdd))
      return { ok: !1, reason: "inventoryAdd must be a plain object" };
    const d = Object.keys(n.inventoryAdd);
    if (d.length > Na)
      return { ok: !1, reason: `inventoryAdd exceeds cap (${Na})` };
    i = {};
    for (const m of d) {
      if (Jf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventoryAdd has invalid key '${m}'` };
      const g = Yo(n.inventoryAdd[m], -9999, 9999, `inventoryAdd.${m}`);
      if (!g.ok) return g;
      i[m] = g.value;
    }
  }
  let o;
  if (n.inventorySet !== void 0) {
    if (!Go(n.inventorySet))
      return { ok: !1, reason: "inventorySet must be a plain object" };
    const d = Object.keys(n.inventorySet);
    if (d.length > Na)
      return { ok: !1, reason: `inventorySet exceeds cap (${Na})` };
    o = {};
    for (const m of d) {
      if (Jf.has(m) || m.trim().length === 0 || m.length > 100)
        return { ok: !1, reason: `inventorySet has invalid key '${m}'` };
      const g = n.inventorySet[m];
      if (g === null)
        o[m] = null;
      else {
        const h = Yo(g, 0, 99999, `inventorySet.${m}`);
        if (!h.ok) return h;
        o[m] = h.value;
      }
    }
  }
  let r;
  if (n.artifactCodexSet !== void 0) {
    if (!Go(n.artifactCodexSet))
      return { ok: !1, reason: "artifactCodexSet must be a plain object" };
    const d = Object.keys(n.artifactCodexSet);
    if (d.length > ar)
      return { ok: !1, reason: `artifactCodexSet exceeds cap (${ar})` };
    r = {};
    for (const m of d) {
      if (Jf.has(m) || m.trim().length === 0 || m.length > 80)
        return { ok: !1, reason: `artifactCodexSet has invalid key '${m}'` };
      const g = n.artifactCodexSet[m];
      if (g === null) {
        r[m] = null;
        continue;
      }
      if (!Go(g))
        return { ok: !1, reason: `artifactCodexSet.${m} must be an object or null` };
      const h = {};
      if (g.quality !== void 0) {
        if (!Md(g.quality))
          return { ok: !1, reason: `artifactCodexSet.${m}.quality is invalid` };
        h.quality = g.quality;
      }
      if (g.charges !== void 0) {
        const v = Yo(g.charges, 0, 999, `artifactCodexSet.${m}.charges`);
        if (!v.ok) return v;
        h.charges = v.value;
      }
      if (g.chargesDelta !== void 0) {
        const v = Yo(g.chargesDelta, -999, 999, `artifactCodexSet.${m}.chargesDelta`);
        if (!v.ok) return v;
        h.chargesDelta = v.value;
      }
      if (g.maxCharges !== void 0) {
        const v = Yo(g.maxCharges, 0, 999, `artifactCodexSet.${m}.maxCharges`);
        if (!v.ok) return v;
        h.maxCharges = v.value;
      }
      if (g.actionCost !== void 0) {
        const v = Vs(g.actionCost, 60, `artifactCodexSet.${m}.actionCost`);
        if (!v.ok) return v;
        h.actionCost = v.value;
      }
      if (g.orthogonalTags !== void 0) {
        if (!Array.isArray(g.orthogonalTags) || g.orthogonalTags.length > 6 || !g.orthogonalTags.every((v) => typeof v == "string" && v.length <= 20))
          return { ok: !1, reason: `artifactCodexSet.${m}.orthogonalTags is invalid` };
        h.orthogonalTags = [...g.orthogonalTags];
      }
      if (g.effect !== void 0) {
        const v = Vs(g.effect, 200, `artifactCodexSet.${m}.effect`);
        if (!v.ok) return v;
        h.effect = v.value;
      }
      r[m] = h;
    }
  }
  let c;
  if (n.equippedWeapon !== void 0) {
    const d = Vs(n.equippedWeapon, 120, "equippedWeapon");
    if (!d.ok) return d;
    c = d.value;
  }
  let f;
  if (n.equippedArmor !== void 0) {
    const d = Vs(n.equippedArmor, 120, "equippedArmor");
    if (!d.ok) return d;
    f = d.value;
  }
  return {
    ok: !0,
    value: {
      ...i !== void 0 ? { inventoryAdd: i } : {},
      ...o !== void 0 ? { inventorySet: o } : {},
      ...r !== void 0 ? { artifactCodexSet: r } : {},
      ...c !== void 0 ? { equippedWeapon: c } : {},
      ...f !== void 0 ? { equippedArmor: f } : {}
    }
  };
}
const I_ = {
  defaultWeapon: D0,
  defaultArmor: O0,
  levelUpSkillItem: $_,
  levelUpStatItem: L_
};
function w0() {
  return {
    inventory: {},
    artifactCodex: {},
    equippedWeapon: D0,
    equippedArmor: O0,
    fallbackWalletGold: 20,
    config: I_
  };
}
function Qo(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function la(n, i, o) {
  return Number.isFinite(n) ? Math.max(i, Math.min(o, Math.round(n))) : i;
}
function Vi(n, i) {
  const o = Object.keys(n);
  if (o.length <= i) return n;
  const r = {};
  for (const c of o.slice(o.length - i)) {
    const f = n[c];
    f !== void 0 && (r[c] = f);
  }
  return r;
}
function bv(n, i) {
  if (i) {
    const o = i.readNamespace("mvu-base");
    if (Qo(o) && typeof o.gold == "number" && Number.isFinite(o.gold))
      return { hasMvuBase: !0, gold: Math.max(0, Math.round(o.gold)) };
  }
  return { hasMvuBase: !1, gold: n.fallbackWalletGold };
}
function P_(n) {
  const i = w0();
  if (!Qo(n))
    return i;
  const o = {};
  if (Qo(n.inventory))
    for (const [m, g] of Object.entries(n.inventory))
      typeof g == "number" && Number.isFinite(g) && g > 0 && (o[m.slice(0, 100)] = la(g, 1, 99999));
  const r = {};
  if (Qo(n.artifactCodex))
    for (const [m, g] of Object.entries(n.artifactCodex)) {
      if (!Qo(g)) continue;
      const h = Md(g.quality) ? g.quality : "普通", v = typeof g.maxCharges == "number" ? la(g.maxCharges, 0, 999) : 1, y = typeof g.charges == "number" ? la(g.charges, 0, v) : v;
      r[m.slice(0, 80)] = {
        name: typeof g.name == "string" && g.name.trim().length > 0 ? g.name.slice(0, 80) : m,
        quality: h,
        charges: y,
        maxCharges: v,
        actionCost: typeof g.actionCost == "string" ? g.actionCost.slice(0, 60) : "[附赠]",
        orthogonalTags: Array.isArray(g.orthogonalTags) ? g.orthogonalTags.filter((b) => typeof b == "string").slice(0, 6) : [],
        effect: typeof g.effect == "string" ? g.effect.slice(0, 200) : ""
      };
    }
  const c = typeof n.equippedWeapon == "string" && n.equippedWeapon.trim().length > 0 ? n.equippedWeapon.slice(0, 120) : i.equippedWeapon, f = typeof n.equippedArmor == "string" && n.equippedArmor.trim().length > 0 ? n.equippedArmor.slice(0, 120) : i.equippedArmor, d = typeof n.fallbackWalletGold == "number" && Number.isFinite(n.fallbackWalletGold) ? la(n.fallbackWalletGold, 0, 1e8) : i.fallbackWalletGold;
  return {
    inventory: Vi(o, Na),
    artifactCodex: Vi(r, ar),
    equippedWeapon: c,
    equippedArmor: f,
    fallbackWalletGold: d,
    config: i.config
  };
}
function q_(n, i) {
  const o = /* @__PURE__ */ new Set();
  for (const [c, f] of Object.entries(i))
    f <= 0 || yv(c) && o.add(Yl(c).core);
  const r = [];
  for (const [c, f] of Object.entries(n)) {
    if (f <= 0 || c in i && (i[c] ?? 0) > 0 || !yv(c)) continue;
    const d = Yl(c).core;
    d && !o.has(d) && !r.includes(d) && r.push(d);
  }
  return r;
}
function vd(n, i, o, r, c, f) {
  const d = [], m = {};
  for (const [b, _] of Object.entries(i))
    Number.isFinite(_) && _ > 0 && (m[b] = la(_, 1, 99999));
  const g = { ...o }, h = q_(n.inventory, m);
  for (const b of h) {
    const _ = It(g, b, !1);
    _ && !f.has(_) && delete g[_], d.push({
      type: "items.carrier.depleted",
      payload: { coreName: b }
    });
  }
  let v = r.trim(), y = c.trim();
  if ((!v || v === "无") && (v = n.config.defaultWeapon), (!y || y === "无") && (y = n.config.defaultArmor), !v.startsWith("无(")) {
    const b = It(m, v, !1);
    if (b)
      v = b;
    else if (It(n.inventory, v, !1)) {
      const _ = Yl(v).core;
      v = n.config.defaultWeapon, _ && !h.includes(_) && d.push({ type: "items.carrier.depleted", payload: { coreName: _ } });
    }
  }
  if (!y.startsWith("无(")) {
    const b = It(m, y, !1);
    if (b)
      y = b;
    else if (It(n.inventory, y, !1)) {
      const _ = Yl(y).core;
      y = n.config.defaultArmor, _ && !h.includes(_) && d.push({ type: "items.carrier.depleted", payload: { coreName: _ } });
    }
  }
  return v !== n.equippedWeapon && d.push({
    type: "items.equip.changed",
    payload: { slot: "weapon", itemName: v }
  }), y !== n.equippedArmor && d.push({
    type: "items.equip.changed",
    payload: { slot: "armor", itemName: y }
  }), {
    inventory: Vi(m, Na),
    artifactCodex: Vi(g, ar),
    equippedWeapon: v,
    equippedArmor: y,
    events: d
  };
}
function kd(n, i, o) {
  const r = { ...n.inventory };
  if (i.inventorySet)
    for (const [m, g] of Object.entries(i.inventorySet))
      if (g === null || g <= 0) {
        const h = It(r, m, !1);
        h && delete r[h];
      } else {
        const h = It(r, m, !0);
        r[h ?? m] = la(g, 1, 99999);
      }
  if (i.inventoryAdd)
    for (const [m, g] of Object.entries(i.inventoryAdd)) {
      if (g === 0) continue;
      const h = It(r, m, g > 0);
      if (g < 0 && !h)
        continue;
      const v = h ?? m, b = (r[v] ?? 0) + g;
      b <= 0 ? delete r[v] : r[v] = la(b, 1, 99999);
    }
  const c = { ...n.artifactCodex }, f = /* @__PURE__ */ new Set();
  if (i.artifactCodexSet)
    for (const [m, g] of Object.entries(i.artifactCodexSet)) {
      if (g === null) {
        const _ = It(c, m, !1);
        _ && delete c[_];
        continue;
      }
      const h = It(c, m, !0) ?? m, v = c[h], y = g.maxCharges !== void 0 ? la(g.maxCharges, 0, 999) : (v == null ? void 0 : v.maxCharges) ?? 1, b = g.charges !== void 0 ? la(g.charges, 0, y) : la(((v == null ? void 0 : v.charges) ?? y) + (g.chargesDelta ?? 0), 0, y);
      c[h] = {
        name: h,
        quality: g.quality ?? (v == null ? void 0 : v.quality) ?? "普通",
        charges: b,
        maxCharges: y,
        actionCost: g.actionCost ?? (v == null ? void 0 : v.actionCost) ?? "[附赠]",
        orthogonalTags: g.orthogonalTags ?? (v == null ? void 0 : v.orthogonalTags) ?? [],
        effect: g.effect ?? (v == null ? void 0 : v.effect) ?? ""
      }, f.add(h);
    }
  const d = vd(
    n,
    r,
    c,
    i.equippedWeapon ?? n.equippedWeapon,
    i.equippedArmor ?? n.equippedArmor,
    f
  );
  return {
    nextState: {
      ...n,
      inventory: d.inventory,
      artifactCodex: d.artifactCodex,
      equippedWeapon: d.equippedWeapon,
      equippedArmor: d.equippedArmor
    },
    ...d.events.length > 0 ? { events: d.events } : {}
  };
}
function V_(n, i, o) {
  const r = kd(n, i);
  return r.rejected ? n : r.nextState;
}
function G_(n, i, o, r) {
  if (i === "buy_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = o.unitPrice, d = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return {
        rejected: !0,
        reason: "buy_item requires valid itemName, positive unitPrice, and qty"
      };
    const m = Math.round(f) * d, g = bv(n, r);
    if (g.gold < m)
      return {
        rejected: !0,
        reason: `Insufficient gold to buy ${c}: need ${m}, have ${g.gold}`
      };
    const h = { ...n.inventory }, v = It(h, c, !0) ?? c;
    h[v] = (h[v] ?? 0) + d;
    const y = g.hasMvuBase ? [
      {
        type: "mvu.gold.delta",
        payload: { delta: -m, reason: `购买 ${c}×${d}` }
      }
    ] : [], b = {
      summary: `购入 ${c}×${d}，花费 ${m} 金币`,
      tags: ["economy", "buy"]
    };
    return {
      nextState: {
        ...n,
        inventory: Vi(h, Na),
        fallbackWalletGold: g.hasMvuBase ? n.fallbackWalletGold : g.gold - m
      },
      ...y.length > 0 ? { events: y } : {},
      actionFacts: [b]
    };
  }
  if (i === "sell_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = o.basePrice, d = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return {
        rejected: !0,
        reason: "sell_item requires valid itemName, positive basePrice, and qty"
      };
    const m = It(n.inventory, c, !1), g = m ? n.inventory[m] ?? 0 : 0;
    if (!m || g < d)
      return { rejected: !0, reason: `Cannot sell ${c}×${d}: only hold ${g}` };
    const h = U_(f) * d, v = { ...n.inventory };
    g - d <= 0 ? delete v[m] : v[m] = g - d;
    const y = vd(
      n,
      v,
      { ...n.artifactCodex },
      n.equippedWeapon,
      n.equippedArmor,
      /* @__PURE__ */ new Set()
    ), b = bv(n, r), _ = [
      ...y.events,
      ...b.hasMvuBase ? [
        {
          type: "mvu.gold.delta",
          payload: { delta: h, reason: `出售 ${m}×${d}` }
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
        fallbackWalletGold: b.hasMvuBase ? n.fallbackWalletGold : b.gold + h
      },
      ..._.length > 0 ? { events: _ } : {},
      actionFacts: [
        {
          summary: `半价出售 ${m}×${d}，回收 ${h} 金币`,
          tags: ["economy", "sell"]
        }
      ]
    };
  }
  if (i === "equip_item") {
    const c = o.slot, f = typeof o.itemName == "string" ? o.itemName.trim() : "";
    if (c !== "weapon" && c !== "armor" || !f)
      return { rejected: !0, reason: "equip_item requires slot ('weapon'|'armor') and itemName" };
    const d = It(n.inventory, f, !1);
    if (!d)
      return { rejected: !0, reason: `Cannot equip unowned item: ${f}` };
    const m = c === "weapon" ? d : n.equippedWeapon, g = c === "armor" ? d : n.equippedArmor;
    return {
      nextState: { ...n, equippedWeapon: m, equippedArmor: g },
      events: [{ type: "items.equip.changed", payload: { slot: c, itemName: d } }],
      actionFacts: [
        { summary: `装备${c === "weapon" ? "武器" : "防具"}：${d}`, tags: ["equip"] }
      ]
    };
  }
  if (i === "unequip_item") {
    const c = o.slot;
    if (c !== "weapon" && c !== "armor")
      return { rejected: !0, reason: "unequip_item requires slot ('weapon'|'armor')" };
    const f = c === "weapon" ? n.config.defaultWeapon : n.config.defaultArmor;
    return {
      nextState: {
        ...n,
        equippedWeapon: c === "weapon" ? f : n.equippedWeapon,
        equippedArmor: c === "armor" ? f : n.equippedArmor
      },
      events: [{ type: "items.equip.changed", payload: { slot: c, itemName: f } }],
      actionFacts: [
        { summary: `卸下${c === "weapon" ? "武器" : "防具"}，恢复默认`, tags: ["equip"] }
      ]
    };
  }
  if (i === "consume_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || f <= 0)
      return { rejected: !0, reason: "consume_item requires valid itemName and positive qty" };
    const d = It(n.inventory, c, !1), m = d ? n.inventory[d] ?? 0 : 0;
    if (!d || m < f)
      return {
        rejected: !0,
        reason: `Insufficient quantity for ${c}: have ${m}, need ${f}`
      };
    const g = kd(n, { inventoryAdd: { [d]: -f } });
    return g.rejected ? g : {
      ...g,
      actionFacts: [{ summary: `消耗道具 ${d}×${f}`, tags: ["consume"] }]
    };
  }
  if (i === "use_artifact_charge") {
    const c = typeof o.artifactName == "string" ? o.artifactName.trim() : "", f = typeof o.cost == "number" && Number.isFinite(o.cost) ? Math.floor(o.cost) : 1;
    if (!c || f <= 0)
      return {
        rejected: !0,
        reason: "use_artifact_charge requires artifactName and positive cost"
      };
    const d = It(n.artifactCodex, c, !1), m = d ? n.artifactCodex[d] : void 0;
    if (!d || !m)
      return { rejected: !0, reason: `Artifact not found in codex: ${c}` };
    if (m.charges < f)
      return {
        rejected: !0,
        reason: `Insufficient charges on ${d}: ${m.charges}/${m.maxCharges}`
      };
    const g = { ...m, charges: m.charges - f };
    return {
      nextState: {
        ...n,
        artifactCodex: { ...n.artifactCodex, [d]: g }
      },
      actionFacts: [
        {
          summary: `启动奇物「${d}」，充能 ${g.charges}/${g.maxCharges}`,
          tags: ["artifact"]
        }
      ]
    };
  }
  if (i === "craft_item") {
    const c = typeof o.materialKey == "string" ? o.materialKey.trim() : "", f = typeof o.materialQty == "number" && Number.isFinite(o.materialQty) ? Math.floor(o.materialQty) : 1, d = typeof o.outputItemName == "string" ? o.outputItemName.trim() : "", m = Md(o.quality) ? o.quality : "普通", g = typeof o.modifier == "number" && Number.isFinite(o.modifier) ? Math.round(o.modifier) : 0;
    if (!c || f <= 0 || !d)
      return {
        rejected: !0,
        reason: "craft_item requires materialKey, positive materialQty, and outputItemName"
      };
    const h = It(n.inventory, c, !1), v = h ? n.inventory[h] ?? 0 : 0;
    if (!h || v < f)
      return {
        rejected: !0,
        reason: `Insufficient material ${c}: have ${v}, need ${f}`
      };
    const y = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 20 ? Math.floor(o.explicitRoll) : r.rng.rollDice(1, 20)[0] ?? 10, b = z_(m, y, g, f), _ = { ...n.inventory }, N = v - b.materialsConsumed;
    if (N <= 0 ? delete _[h] : _[h] = N, b.craftedQty > 0) {
      const k = It(_, d, !0) ?? d;
      _[k] = (_[k] ?? 0) + b.craftedQty;
    }
    const x = vd(
      n,
      _,
      { ...n.artifactCodex },
      n.equippedWeapon,
      n.equippedArmor,
      /* @__PURE__ */ new Set()
    );
    return {
      nextState: {
        ...n,
        inventory: x.inventory,
        artifactCodex: x.artifactCodex,
        equippedWeapon: x.equippedWeapon,
        equippedArmor: x.equippedArmor
      },
      ...x.events.length > 0 ? { events: x.events } : {},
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
function Y_(n, i, o) {
  if (i.type === "combat.level_up") {
    const r = typeof i.payload.gained == "number" && Number.isFinite(i.payload.gained) ? Math.max(0, Math.floor(i.payload.gained)) : 0, c = typeof i.payload.evenLevels == "number" && Number.isFinite(i.payload.evenLevels) ? Math.max(0, Math.floor(i.payload.evenLevels)) : 0;
    if (r <= 0 && c <= 0)
      return { nextState: n };
    const f = { ...n.inventory };
    if (r > 0 && n.config.levelUpSkillItem) {
      const d = n.config.levelUpSkillItem;
      f[d] = (f[d] ?? 0) + r;
    }
    if (c > 0 && n.config.levelUpStatItem) {
      const d = n.config.levelUpStatItem;
      f[d] = (f[d] ?? 0) + c;
    }
    return {
      nextState: {
        ...n,
        inventory: Vi(f, Na)
      }
    };
  }
  return { nextState: n };
}
function X_(n) {
  const i = Object.entries(n.inventory).slice(0, 6).map(([r, c]) => `${r}×${c}`).join(","), o = Object.entries(n.artifactCodex).slice(0, 4).map(([r, c]) => `${r}(${c.charges}/${c.maxCharges})`).join(",");
  return [
    `武器:${n.equippedWeapon}`,
    `防具:${n.equippedArmor}`,
    ...i ? [`道具:${i}`] : ["道具:空"],
    ...o ? [`器物志:${o}`] : []
  ].join(" | ");
}
function F_() {
  return {
    id: nr,
    version: T_,
    schemaVersion: M_,
    manifest: k_,
    gmPrompt: w_,
    initialState: w0,
    migrate: (n) => P_(n),
    extractionSpec: {
      promptHint: R_,
      collectionCaps: {
        inventory: Na,
        artifactCodex: ar
      },
      validate: H_
    },
    reduce: V_,
    reduceV2: kd,
    handleAction: G_,
    handleEvent: Y_,
    buildCodexEntries: D_,
    buildDeclarativePanel: O_,
    formatSummary: X_
  };
}
const Hi = "atlas", K_ = "1.0.0", Q_ = 1, Z_ = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 40,
  displayName: "HD-2D 地图与角色志 (Atlas)",
  description: "拓扑节点自动布点、群系与危险度推断、角色微雕卡与编年史（含 pendingLore 队列）及 [LOC_*]/[CHAR_*] 动态 Codex 召回。",
  customViewSlots: ["drawer_tab"]
}, Dd = 64, Od = 128, wd = 48, Xl = 6, Rd = 32, R0 = 8, xv = 1200, Gl = 240, J_ = [
  "metro",
  "castle",
  "forest",
  "port",
  "ruin",
  "mountain",
  "town",
  "landmark"
], Sv = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function jd(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function In(n, i) {
  return typeof n == "string" && n.length <= i;
}
function W_(n) {
  return typeof n == "string" && J_.includes(n);
}
function Ud(n) {
  return n === "normal" || n === "danger";
}
function eA(n) {
  if (!jd(n) || n.name !== void 0 && !In(n.name, Gl) || n.dossier !== void 0 && !In(n.dossier, xv) || n.rawCard !== void 0 && !In(n.rawCard, xv) || n.locked !== void 0 && typeof n.locked != "boolean")
    return !1;
  if (n.keywords !== void 0)
    if (typeof n.keywords == "string") {
      if (n.keywords.length > Gl)
        return !1;
    } else if (Array.isArray(n.keywords)) {
      if (n.keywords.length > R0 * 2)
        return !1;
      for (const i of n.keywords)
        if (!In(i, 64))
          return !1;
    } else
      return !1;
  return typeof n.name == "string" && n.name.trim().length > 0 || typeof n.rawCard == "string" && n.rawCard.trim().length > 0;
}
function tA(n) {
  return !(!jd(n) || !In(n.name, Gl) || n.name.trim().length === 0 || !In(n.text, Gl) || n.text.trim().length === 0 || n.time !== void 0 && !In(n.time, 64));
}
function nA(n) {
  if (!jd(n))
    return { ok: !1, reason: "atlas delta must be a plain object." };
  if (n.location !== void 0 && !In(n.location, Gl))
    return { ok: !1, reason: "atlas.location must be a bounded string." };
  if (n.locationSummary !== void 0 && !In(n.locationSummary, Gl))
    return { ok: !1, reason: "atlas.locationSummary exceeds max length." };
  if (n.time !== void 0 && !In(n.time, 64))
    return { ok: !1, reason: "atlas.time must be a bounded string." };
  if (n.inCombat !== void 0 && typeof n.inCombat != "boolean")
    return { ok: !1, reason: "atlas.inCombat must be boolean." };
  if (n.danger !== void 0 && !Ud(n.danger))
    return { ok: !1, reason: "atlas.danger must be 'normal' or 'danger'." };
  if (n.connectedFrom !== void 0 && !In(n.connectedFrom, Gl))
    return { ok: !1, reason: "atlas.connectedFrom must be a bounded string." };
  let i;
  if (n.characters !== void 0) {
    if (!Array.isArray(n.characters) || n.characters.length > 16)
      return { ok: !1, reason: "atlas.characters must be an array of <= 16 items." };
    i = [];
    for (const r of n.characters) {
      if (!eA(r))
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
      if (!tA(r))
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
const aA = /* @__PURE__ */ new Set([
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
]), _v = /* @__PURE__ */ new Set([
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
function j0(n) {
  let i = 2166136261;
  for (let o = 0; o < n.length; o++)
    i ^= n.charCodeAt(o), i = Math.imul(i, 16777619);
  return (i >>> 0).toString(36).padStart(6, "0").slice(0, 6);
}
function cl(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.replace(/(?:\s*(?:[（(][^）)]*[）)]|[[【][^\]】]*[\]】]))+\s*$/g, "").trim();
  return { raw: i, quality: r, core: f || c.trim() };
}
function lA(n) {
  return n.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function U0(n) {
  const i = n.trim();
  return /地铁|地下|隧道|轨道|下水道|矿洞|地牢|密道|地窟/.test(i) ? "metro" : /城堡|要塞|堡垒|王宫|皇宫|高塔|哨塔|城墙|关隘|军营/.test(i) ? "castle" : /森林|树林|密林|荒野|草原|山谷|沼泽|丛林|原野|林地/.test(i) ? "forest" : /港口|码头|海湾|海岸|船|渡口|河畔|湖畔|群岛|大桥/.test(i) ? "port" : /遗迹|神殿|废墟|古庙|祭坛|墓地|圣所|教堂|古代/.test(i) ? "ruin" : /雪山|山脉|山峰|悬崖|高原|火山|冰原|峡谷/.test(i) ? "mountain" : /据点|营地|集市|酒馆|旅馆|城镇|村|街|商业|广场|驿站|基地|学院/.test(i) ? "town" : "landmark";
}
const Gs = [
  [1, 0],
  [0, -1],
  [-1, 0],
  [0, 1],
  [1, -1],
  [-1, -1],
  [1, 1],
  [-1, 1]
];
function iA(n, i, o) {
  const r = n ? Math.round(n.x) : 0, c = n ? Math.round(n.y) : 0, f = new Set(Object.values(o).map((g) => `${Math.round(g.x)},${Math.round(g.y)}`));
  if (!n && !f.has("0,0"))
    return { x: 0, y: 0 };
  const d = i ? parseInt(j0(i), 36) % Gs.length : 0, m = d > 0 ? [...Gs.slice(d), ...Gs.slice(0, d)] : Gs;
  for (const [g, h] of m) {
    const v = r + g, y = c + h;
    if (!f.has(`${v},${y}`))
      return { x: v, y };
  }
  for (let g = 2; g <= 64; g++) {
    for (const [h, v] of m) {
      const y = r + h * g, b = c + v * g;
      if (!f.has(`${y},${b}`))
        return { x: y, y: b };
    }
    for (let h = -g + 1; h <= g - 1; h++) {
      if (h === 0) continue;
      const v = [
        [r + g, c + h],
        [r - g, c + h],
        [r + h, c - g],
        [r + h, c + g]
      ];
      for (const [y, b] of v)
        if (!f.has(`${y},${b}`))
          return { x: y, y: b };
    }
  }
  return { x: r + 65, y: c };
}
function oA(n) {
  const i = n.trim();
  if (!i) return [];
  const o = /* @__PURE__ */ new Set(), r = i.split(/[·•]+/).map((f) => f.trim()).filter(Boolean), c = r.length >= 2 ? r.slice(1).join("·") : i;
  (r.length >= 2 || i.length >= 2 && !_v.has(i)) && o.add(i);
  for (const f of c.split(/[·•\-/\\|\s、，,：:]+/).map((d) => d.trim()).filter(Boolean))
    f.length >= 2 && !_v.has(f) && o.add(f);
  return o.size === 0 && (i.length >= 3 || r.length >= 2) && o.add(i), [...o];
}
function yu(n, i) {
  const o = [], r = /* @__PURE__ */ new Set(), c = cl(i).core, f = (m, g = !1) => {
    const h = m.replace(/\*\*|__/g, "").replace(/[「」『』"'`]/g, "").trim();
    h && (!g && (h.length < 2 || aA.has(h)) || r.has(h) || (r.add(h), o.push(h)));
  };
  c.length >= 2 && f(c, !0);
  const d = Array.isArray(n) ? n : typeof n == "string" ? n.split(/[,，、/|;；\n]+/) : [];
  for (const m of d)
    f(m, !1);
  return o.length === 0 && c.length > 0 && f(c, !0), o.slice(0, R0);
}
function rA(n, i = "") {
  const o = n.split(/\r?\n/).map((d) => lA(d.trim())).filter(Boolean);
  let r = "", c = "";
  for (const d of o) {
    if (!r) {
      const g = d.match(/^目标[:：]\s*(.+)$/);
      if (g != null && g[1]) {
        const h = g[1].replace(/\*\*|__|`/g, "").trim(), v = h.replace(/\s*[[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
        v ? r = v : r = [...h.matchAll(/[[【（(]([^\]】）)]+)[\]】）)]/g)].map((b) => (b[1] ?? "").trim()).filter((b) => b.length > 0 && !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(b))[0] ?? h.replace(/[[【（(\]】）)]/g, "").trim();
        continue;
      }
    }
    const m = d.match(/^触发词[:：]\s*(.+)$/);
    m != null && m[1] && (c = m[1].replace(/\*\*|__|`/g, "").trim());
  }
  const f = cl(r || i).core || r || i || `角色_${j0(n)}`;
  return {
    name: f,
    keywords: yu(c, f),
    dossier: o.join(`
`)
  };
}
function Gi(n, i, o = Xl) {
  const r = n ? [...n] : [];
  for (const c of i ?? []) {
    const f = c.text.trim();
    if (!f) continue;
    const d = c.time.trim() || "近期";
    r.some((m) => m.time === d && m.text === f) || r.push({ time: d, text: f });
  }
  return r.length > o ? r.slice(-o) : r;
}
function iu(n, i, o = !0) {
  const r = i.trim(), c = cl(r).core;
  if (!c) return null;
  if (Object.hasOwn(n, r)) return r;
  const f = Object.keys(n), d = f.find((m) => cl(m).core === c);
  if (d) return d;
  if (o && c.length >= 2) {
    const m = f.filter((g) => {
      const h = cl(g).core;
      return h.length >= 2 && (h.includes(c) || c.includes(h));
    });
    if (m.length === 1 && m[0] !== void 0)
      return m[0];
  }
  return null;
}
function sA(n, i) {
  const o = [];
  for (const r of Object.values(n.nodes)) {
    const c = oA(r.name);
    if (c.length === 0)
      continue;
    const f = r.summary ? ` ${r.summary}` : " 已探索地标", d = r.danger === "danger" ? " [曾发生交锋]" : "";
    o.push({
      id: `${Hi}:loc:${r.name}`,
      pluginId: Hi,
      scope: "global",
      keys: c,
      priority: 50,
      content: `[LOC_DOSSIER // ${r.name}]${f}${d}`,
      tags: ["atlas", "location", r.biome, r.danger]
    });
  }
  for (const r of Object.values(n.roster)) {
    const c = yu(r.keywords, r.name);
    if (c.length === 0)
      continue;
    const f = r.chronicle.length > 0 ? `
【近期经历】
${r.chronicle.map((d) => `- [${d.time || "近期"}] ${d.text}`).join(`
`)}` : "";
    o.push({
      id: `${Hi}:char:${r.name}`,
      pluginId: Hi,
      scope: "global",
      keys: c,
      priority: 52,
      content: `[CHAR_DOSSIER // ${r.name}]
${r.dossier}${f}`,
      tags: ["atlas", "character"]
    });
  }
  return o;
}
function uA(n, i) {
  const o = Object.values(n.nodes), r = Object.values(n.roster), c = Object.keys(n.pendingLore).length, f = n.currentLocation ? n.nodes[n.currentLocation] : void 0, d = f ? Sv[f.biome].label : "未记录", m = o.slice(0, 12).map((h) => ({
    id: h.name,
    label: `${h.name === n.currentLocation ? "★ " : ""}${h.name}`,
    detail: `${Sv[h.biome].label}${h.danger === "danger" ? " · ⚠曾交锋" : ""}${h.summary ? ` · ${h.summary.slice(0, 32)}` : ""}`,
    action: {
      label: h.name === n.currentLocation ? "当前" : "前往",
      actionType: "travel_to",
      params: { location: h.name },
      disabled: h.name === n.currentLocation,
      tone: h.name === n.currentLocation ? "default" : "primary"
    }
  })), g = r.slice(0, 12).map((h) => ({
    id: h.name,
    label: `${h.locked ? "📌 " : ""}${h.name}`,
    detail: h.keywords.length > 0 ? `触发词: ${h.keywords.join(", ")} · 经历 ${h.chronicle.length} 条` : `经历 ${h.chronicle.length} 条`,
    action: {
      label: h.locked ? "取消保留" : "永久保留",
      actionType: "toggle_character_lock",
      params: { name: h.name },
      tone: h.locked ? "warning" : "default"
    }
  }));
  return {
    panelId: "atlas-summary",
    pluginId: Hi,
    title: "🗺️ 地图与角色志",
    subtitle: n.currentLocation ? `当前位置：${n.currentLocation}（${d}）` : "尚未记录已探索地标",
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
            value: `${r.length} 角色 / ${c} 暂存队列`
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
const cA = [
  "【地图与角色志规范】",
  "- 地点命名采用「大区域·具体场所」（如「灰烬港·锈锚酒馆」），避免仅写泛词（如「大厅」「森林」）。",
  "- 重要人物首次正式登场或身份蜕变时，使用 <character> 块记录「目标」「触发词」与核心微雕设定。",
  "- 角色关键经历与阵营变化在剧情中自然呈现，由副通道沉淀入编年史。"
].join(`
`), fA = [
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
function Aa(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function bu(n) {
  const i = n.trim();
  return i.length === 0 || i === "无" || i === "未知";
}
function z0(n, i, o) {
  return n.some((r) => r.from === i && r.to === o || r.from === o && r.to === i);
}
function $0(n) {
  var o;
  const i = Object.values(n);
  return i.length === 0 ? "" : (i.sort((r, c) => c.visitCount !== r.visitCount ? c.visitCount - r.visitCount : r.name < c.name ? -1 : r.name > c.name ? 1 : 0), ((o = i[0]) == null ? void 0 : o.name) ?? "");
}
function zd(n, i, o) {
  var b, _;
  const r = i.trim();
  if (bu(r))
    return { state: n, locationChanged: !1 };
  const c = ((b = o.time) == null ? void 0 : b.trim()) || "未知", f = ((_ = o.summary) == null ? void 0 : _.trim()) ?? "", d = o.inCombat === !0 || o.danger === "danger", m = { ...n.nodes };
  let g = [...n.edges];
  const h = o.connectedFrom && m[o.connectedFrom.trim()] ? o.connectedFrom.trim() : n.currentLocation && m[n.currentLocation] ? n.currentLocation : null, v = m[r];
  if (v)
    m[r] = {
      ...v,
      danger: d ? "danger" : o.danger ?? v.danger,
      summary: f.length > 0 ? f : v.summary,
      lastTime: c !== "未知" ? c : v.lastTime,
      visitCount: v.visitCount + 1
    };
  else {
    if (Object.keys(m).length >= Dd)
      return { state: n, locationChanged: !1 };
    const N = h ? m[h] ?? null : null, x = iA(N, r, m);
    m[r] = {
      name: r,
      x: x.x,
      y: x.y,
      biome: U0(r),
      danger: d ? "danger" : "normal",
      summary: f,
      firstTime: c,
      lastTime: c,
      visitCount: 1,
      locked: !1
    };
  }
  h && h !== r && m[h] && g.length < Od && !z0(g, h, r) && (g = [...g, { from: h, to: r }]);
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
function L0(n, i) {
  const o = typeof i.rawCard == "string" && i.rawCard.trim().length > 0 ? rA(i.rawCard, i.name ?? "") : null, r = (i.name ?? (o == null ? void 0 : o.name) ?? "").trim();
  if (!r)
    return { state: n, charName: null };
  const c = cl(r).core || r, d = iu(n.roster, r, !1) ?? c, m = n.roster[d];
  if (!m && Object.keys(n.roster).length >= wd)
    return { state: n, charName: null };
  const g = yu(
    i.keywords ?? (o == null ? void 0 : o.keywords) ?? (m == null ? void 0 : m.keywords) ?? [],
    d
  ), h = (i.dossier ?? (o == null ? void 0 : o.dossier) ?? (m == null ? void 0 : m.dossier) ?? "").trim(), v = typeof i.locked == "boolean" ? i.locked : (m == null ? void 0 : m.locked) ?? !1, y = {
    ...n.pendingLore
  };
  let b = [];
  const _ = Object.keys(n.roster).filter((k) => k !== d).map((k) => cl(k).core);
  for (const k of Object.keys(y)) {
    const K = k === c || k === d, E = !K && c.length >= 2 && k.length >= 2 && (c.includes(k) || k.includes(c)) && !_.some((C) => C.length > 0 && (C === k || C.includes(k) || k.includes(C)));
    (K || E) && (b = Gi(b, y[k], Xl), delete y[k]);
  }
  const N = Gi(
    m == null ? void 0 : m.chronicle,
    b,
    Xl
  ), x = {
    ...n.roster,
    [d]: {
      name: d,
      keywords: g,
      dossier: h,
      chronicle: N,
      locked: v
    }
  };
  return {
    state: {
      ...n,
      roster: x,
      pendingLore: y
    },
    charName: d
  };
}
function $d(n, i) {
  var m;
  const o = i.text.trim(), r = cl(i.name).core;
  if (!r || !o)
    return n;
  const c = ((m = i.time) == null ? void 0 : m.trim()) || "近期", f = iu(n.roster, i.name, !0);
  if (f) {
    const g = n.roster[f];
    if (!g) return n;
    const h = Gi(
      g.chronicle,
      [{ time: c, text: o }],
      Xl
    );
    return {
      ...n,
      roster: {
        ...n.roster,
        [f]: {
          ...g,
          chronicle: h
        }
      }
    };
  }
  const d = {
    ...n.pendingLore
  };
  return !Object.hasOwn(d, r) && Object.keys(d).length >= Rd ? n : (d[r] = Gi(
    d[r],
    [{ time: c, text: o }],
    Xl
  ), {
    ...n,
    pendingLore: d
  });
}
function B0() {
  return {
    currentLocation: "",
    nodes: {},
    edges: [],
    roster: {},
    pendingLore: {}
  };
}
function dA(n) {
  if (!Aa(n))
    return B0();
  const i = {};
  if (Aa(n.nodes))
    for (const [m, g] of Object.entries(n.nodes).slice(0, Dd)) {
      if (!Aa(g)) continue;
      const h = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!h) continue;
      const v = typeof g.x == "number" && Number.isFinite(g.x) ? Math.round(g.x) : 0, y = typeof g.y == "number" && Number.isFinite(g.y) ? Math.round(g.y) : 0;
      i[h] = {
        name: h,
        x: v,
        y,
        biome: W_(g.biome) ? g.biome : U0(h),
        danger: Ud(g.danger) ? g.danger : "normal",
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
      if (o.length >= Od) break;
      if (!Aa(m)) continue;
      const g = typeof m.from == "string" ? m.from.trim() : "", h = typeof m.to == "string" ? m.to.trim() : "";
      !g || !h || g === h || !i[g] || !i[h] || z0(o, g, h) || o.push({ from: g, to: h });
    }
  const r = {};
  if (Aa(n.roster))
    for (const [m, g] of Object.entries(n.roster).slice(0, wd)) {
      if (!Aa(g)) continue;
      const h = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!h) continue;
      const v = Array.isArray(g.keywords) ? g.keywords.filter((b) => typeof b == "string") : [], y = Array.isArray(g.chronicle) ? g.chronicle.filter(Aa).map((b) => ({
        time: typeof b.time == "string" ? b.time : "近期",
        text: typeof b.text == "string" ? b.text : ""
      })).filter((b) => b.text.trim().length > 0) : [];
      r[h] = {
        name: h,
        keywords: yu(v, h),
        dossier: typeof g.dossier == "string" ? g.dossier : "",
        chronicle: Gi([], y, Xl),
        locked: typeof g.locked == "boolean" ? g.locked : !1
      };
    }
  const c = {};
  if (Aa(n.pendingLore))
    for (const [m, g] of Object.entries(n.pendingLore).slice(0, Rd)) {
      if (!Array.isArray(g)) continue;
      const h = g.filter(Aa).map((v) => ({
        time: typeof v.time == "string" ? v.time : "近期",
        text: typeof v.text == "string" ? v.text : ""
      })).filter((v) => v.text.trim().length > 0);
      h.length > 0 && (c[m] = Gi([], h, Xl));
    }
  const f = typeof n.currentLocation == "string" ? n.currentLocation.trim() : "";
  return {
    currentLocation: f && i[f] ? f : $0(i),
    nodes: i,
    edges: o,
    roster: r,
    pendingLore: c
  };
}
function H0(n, i) {
  let o = n;
  if (typeof i.location == "string" && !bu(i.location))
    o = zd(o, i.location, {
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
      o = L0(o, r).state;
  if (i.loreEvents)
    for (const r of i.loreEvents)
      o = $d(o, r);
  return o;
}
function mA(n, i, o) {
  const r = H0(n, i), c = [];
  return r.currentLocation && r.currentLocation !== n.currentLocation && c.push({
    type: "atlas.location.changed",
    payload: {
      from: n.currentLocation,
      to: r.currentLocation
    }
  }), {
    nextState: r,
    ...c.length > 0 ? { events: c } : {}
  };
}
function gA(n, i, o, r) {
  switch (i) {
    case "travel_to":
    case "select_location": {
      const c = typeof o.location == "string" ? o.location.trim() : "";
      if (bu(c))
        return { rejected: !0, reason: "地点名称不能为空或无效。" };
      const f = typeof o.summary == "string" ? o.summary : void 0, d = typeof o.time == "string" ? o.time : void 0, m = Ud(o.danger) ? o.danger : void 0, g = typeof o.connectedFrom == "string" ? o.connectedFrom : void 0, { state: h, locationChanged: v } = zd(n, c, {
        ...f !== void 0 ? { summary: f } : {},
        ...d !== void 0 ? { time: d } : {},
        ...m !== void 0 ? { danger: m } : {},
        ...g !== void 0 ? { connectedFrom: g } : {}
      }), y = [
        {
          summary: `移动到地点「${c}」`,
          tags: ["atlas", "travel"],
          payload: { location: c }
        }
      ], b = v ? [
        {
          type: "atlas.location.changed",
          payload: { from: n.currentLocation, to: c }
        }
      ] : [];
      return {
        nextState: h,
        actionFacts: y,
        ...b.length > 0 ? { events: b } : {}
      };
    }
    case "remove_location": {
      const c = typeof o.location == "string" ? o.location.trim() : "", f = n.nodes[c];
      if (!f)
        return { rejected: !0, reason: `地标「${c}」不存在。` };
      if (f.locked)
        return { rejected: !0, reason: `地标「${c}」已锁定，请先解锁再移除。` };
      const d = { ...n.nodes };
      delete d[c];
      const m = n.edges.filter((h) => h.from !== c && h.to !== c), g = n.currentLocation === c ? $0(d) : n.currentLocation;
      return {
        nextState: {
          ...n,
          currentLocation: g,
          nodes: d,
          edges: m
        },
        actionFacts: [
          {
            summary: `移除地标「${c}」`,
            tags: ["atlas", "remove_location"],
            payload: { location: c }
          }
        ]
      };
    }
    case "toggle_location_lock": {
      const c = typeof o.location == "string" ? o.location.trim() : "", f = n.nodes[c];
      if (!f)
        return { rejected: !0, reason: `地标「${c}」不存在。` };
      const d = !f.locked;
      return {
        nextState: {
          ...n,
          nodes: {
            ...n.nodes,
            [c]: { ...f, locked: d }
          }
        },
        actionFacts: [
          {
            summary: `${d ? "锁定" : "解锁"}地标「${c}」`,
            tags: ["atlas", "lock"],
            payload: { location: c, locked: d }
          }
        ]
      };
    }
    case "upsert_character": {
      const c = typeof o.rawCard == "string" ? o.rawCard : void 0, f = typeof o.name == "string" ? o.name : void 0, d = typeof o.dossier == "string" ? o.dossier : void 0, m = typeof o.locked == "boolean" ? o.locked : void 0, g = Array.isArray(o.keywords) ? o.keywords.filter((y) => typeof y == "string") : typeof o.keywords == "string" ? o.keywords : void 0, { state: h, charName: v } = L0(n, {
        ...c !== void 0 ? { rawCard: c } : {},
        ...f !== void 0 ? { name: f } : {},
        ...d !== void 0 ? { dossier: d } : {},
        ...m !== void 0 ? { locked: m } : {},
        ...g !== void 0 ? { keywords: g } : {}
      });
      return v ? {
        nextState: h,
        actionFacts: [
          {
            summary: `收录角色「${v}」`,
            tags: ["atlas", "roster"],
            payload: { name: v }
          }
        ]
      } : { rejected: !0, reason: "角色建档缺少有效名称或超出角色志上限。" };
    }
    case "append_lore": {
      const c = typeof o.name == "string" ? o.name.trim() : "", f = typeof o.text == "string" ? o.text.trim() : "", d = typeof o.time == "string" ? o.time.trim() : void 0;
      return !c || !f ? { rejected: !0, reason: "追加角色经历需要有效的角色名与内容。" } : {
        nextState: $d(n, {
          name: c,
          text: f,
          ...d !== void 0 ? { time: d } : {}
        }),
        actionFacts: [
          {
            summary: `记录「${c}」经历：${f.slice(0, 48)}`,
            tags: ["atlas", "lore"],
            payload: { name: c }
          }
        ]
      };
    }
    case "toggle_character_lock": {
      const c = typeof o.name == "string" ? o.name.trim() : "", f = iu(n.roster, c, !1);
      if (!f || !n.roster[f])
        return { rejected: !0, reason: `角色「${c}」不在角色志中。` };
      const d = n.roster[f], m = !d.locked;
      return {
        nextState: {
          ...n,
          roster: {
            ...n.roster,
            [f]: { ...d, locked: m }
          }
        },
        actionFacts: [
          {
            summary: `${m ? "永久保留" : "取消保留"}角色「${f}」`,
            tags: ["atlas", "roster_lock"],
            payload: { name: f, locked: m }
          }
        ]
      };
    }
    case "remove_character": {
      const c = typeof o.name == "string" ? o.name.trim() : "", f = iu(n.roster, c, !1);
      if (!f || !n.roster[f])
        return { rejected: !0, reason: `角色「${c}」不在角色志中。` };
      if (n.roster[f].locked)
        return { rejected: !0, reason: `角色「${f}」已设为永久保留，请先取消保留。` };
      const d = { ...n.roster };
      return delete d[f], {
        nextState: {
          ...n,
          roster: d
        },
        actionFacts: [
          {
            summary: `移除角色「${f}」`,
            tags: ["atlas", "remove_character"],
            payload: { name: f }
          }
        ]
      };
    }
    default:
      return { rejected: !0, reason: `未知的 atlas 动作类型: ${i}` };
  }
}
function hA(n, i, o) {
  if (i.type === "mvu.location.changed" || i.type === "atlas.record_location") {
    const r = typeof i.payload.location == "string" ? i.payload.location : typeof i.payload.to == "string" ? i.payload.to : "";
    if (bu(r))
      return { nextState: n };
    const c = typeof i.payload.summary == "string" ? i.payload.summary : void 0, f = typeof i.payload.time == "string" ? i.payload.time : void 0, d = i.payload.inCombat === !0, { state: m } = zd(n, r, {
      ...c !== void 0 ? { summary: c } : {},
      ...f !== void 0 ? { time: f } : {},
      ...d ? { inCombat: !0 } : {}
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
    const r = typeof i.payload.name == "string" ? i.payload.name : "", c = typeof i.payload.text == "string" ? i.payload.text : "", f = typeof i.payload.time == "string" ? i.payload.time : void 0;
    return !r.trim() || !c.trim() ? { nextState: n } : {
      nextState: $d(n, {
        name: r,
        text: c,
        ...f !== void 0 ? { time: f } : {}
      })
    };
  }
  return { nextState: n };
}
function pA(n) {
  const i = Object.keys(n.nodes).length, o = Object.keys(n.roster).length, r = n.currentLocation || "未记录", c = n.currentLocation ? n.nodes[n.currentLocation] : void 0, f = (c == null ? void 0 : c.danger) === "danger" ? "(交锋区)" : "";
  return `位置:${r}${f} | 已探:${i}点/${n.edges.length}路 | 角色志:${o}人`;
}
function vA() {
  return {
    id: Hi,
    version: K_,
    schemaVersion: Q_,
    manifest: Z_,
    gmPrompt: cA,
    initialState: B0,
    migrate: (n) => dA(n),
    extractionSpec: {
      promptHint: fA,
      collectionCaps: {
        nodes: Dd,
        edges: Od,
        roster: wd,
        pendingLore: Rd
      },
      validate: nA
    },
    reduce: H0,
    reduceV2: mA,
    handleAction: gA,
    handleEvent: hA,
    buildCodexEntries: sA,
    buildDeclarativePanel: uA,
    formatSummary: pA
  };
}
const Ii = "memory-codex", yA = "1.0.0", bA = 1, xA = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 50,
  displayName: "剧情记忆库范本 (Memory Codex)",
  description: "标准 V2 剧情记忆插件范本：按回合摘要沉淀、重要度驱逐上限、最近窗口常驻摘要与关键词/置顶按需召回。"
};
function SA(n, i) {
  return n.realmId ? i !== null && n.realmId === i : !0;
}
function _A(n, i) {
  var m;
  const o = ((m = i.activeRealm) == null ? void 0 : m.realmId) ?? null, r = n.records.filter((g) => SA(g, o));
  if (r.length === 0)
    return [];
  const c = [], f = r.slice(-n.recentWindow), d = new Set(f.map((g) => g.id));
  if (f.length > 0) {
    const g = f.map((h) => `- [${h.time}] ${h.title}：${h.summary}`);
    c.push({
      id: `${Ii}:recent-window`,
      pluginId: Ii,
      scope: "global",
      keys: [],
      alwaysOn: !0,
      priority: 35,
      content: `[RECENT_MEMORY // 最近 ${f.length} 条]
${g.join(`
`)}`,
      tags: ["memory", "recent"]
    });
  }
  for (const g of r)
    d.has(g.id) && !g.pinned || c.push({
      id: `${Ii}:rec:${g.id}`,
      pluginId: Ii,
      scope: g.realmId ? "realm" : "global",
      ...g.realmId ? { realmId: g.realmId } : {},
      keys: g.keywords,
      alwaysOn: g.pinned,
      priority: 60 + g.importance * 5,
      content: `[MEMORY // ${g.title} (${g.time})] ${g.summary}`,
      tags: ["memory", `imp:${g.importance}`, ...g.pinned ? ["pinned"] : []]
    });
  return c;
}
const Yi = 80, I0 = 8, Ld = 4, lr = 1, ir = 10, Bd = 80, Hd = 360;
function P0(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ur(n) {
  return n === 1 || n === 2 || n === 3;
}
function xu(n) {
  return Number.isFinite(n) ? Math.max(lr, Math.min(ir, Math.floor(n))) : Ld;
}
function yd(n, i) {
  const o = [], r = /* @__PURE__ */ new Set(), c = (d) => {
    const m = d.trim();
    m.length < 2 || m.length > 48 || r.has(m) || (r.add(m), o.push(m));
  }, f = Array.isArray(n) ? n : typeof n == "string" ? n.split(/[,，、/|;；\n]+/) : [];
  for (const d of f)
    c(d);
  return o.length === 0 && c(i), o.slice(0, I0);
}
function AA(n) {
  if (!P0(n) || typeof n.title != "string" || n.title.trim().length === 0 || n.title.length > Bd || typeof n.summary != "string" || n.summary.trim().length === 0 || n.summary.length > Hd || n.id !== void 0 && (typeof n.id != "string" || n.id.trim().length === 0 || n.id.length > 64) || n.importance !== void 0 && !ur(n.importance) || n.pinned !== void 0 && typeof n.pinned != "boolean" || n.time !== void 0 && (typeof n.time != "string" || n.time.length > 64) || n.realmScoped !== void 0 && typeof n.realmScoped != "boolean")
    return !1;
  if (n.keywords !== void 0)
    if (typeof n.keywords == "string") {
      if (n.keywords.length > 240) return !1;
    } else if (Array.isArray(n.keywords)) {
      if (n.keywords.length > I0 * 2) return !1;
      for (const i of n.keywords)
        if (typeof i != "string" || i.length > 48) return !1;
    } else
      return !1;
  return !0;
}
function EA(n) {
  if (!P0(n))
    return { ok: !1, reason: "memory-codex delta must be a plain object." };
  let i;
  if (n.entries !== void 0) {
    if (!Array.isArray(n.entries) || n.entries.length > 12)
      return { ok: !1, reason: "memory-codex.entries must be an array of <= 12 items." };
    i = [];
    for (const r of n.entries) {
      if (!AA(r))
        return { ok: !1, reason: "memory-codex.entries contains an invalid entry." };
      i.push(r);
    }
  }
  let o;
  if (n.recentWindow !== void 0) {
    if (typeof n.recentWindow != "number" || !Number.isFinite(n.recentWindow) || n.recentWindow < lr || n.recentWindow > ir)
      return {
        ok: !1,
        reason: `memory-codex.recentWindow must be between ${lr} and ${ir}.`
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
function CA(n, i) {
  const o = n.records.filter((c) => c.pinned).length, r = [...n.records].reverse().slice(0, 12).map((c) => ({
    id: c.id,
    label: `${c.pinned ? "📌 " : ""}[${c.time}] ${c.title}`,
    detail: `${c.summary.slice(0, 64)}${c.keywords.length > 0 ? ` · 词:${c.keywords.slice(0, 3).join(",")}` : ""}`,
    action: {
      label: c.pinned ? "取消置顶" : "置顶",
      actionType: "toggle_pin",
      params: { id: c.id },
      tone: c.pinned ? "warning" : "default"
    }
  }));
  return {
    panelId: "memory-codex-panel",
    pluginId: Ii,
    title: "🧠 剧情记忆库",
    subtitle: `已沉淀 ${n.records.length}/${Yi} 条 · 置顶 ${o} 条`,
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
            max: Yi,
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
                params: { recentWindow: Math.max(lr, n.recentWindow - 1) },
                disabled: n.recentWindow <= lr
              },
              {
                label: "窗口 +1",
                actionType: "set_recent_window",
                params: { recentWindow: Math.min(ir, n.recentWindow + 1) },
                disabled: n.recentWindow >= ir,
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
const NA = [
  "【剧情记忆与连续性规范】",
  "- 引用已召回的 [RECENT_MEMORY] 与 [MEMORY // ...] 关键事实，保持承诺、因果与伏笔前后一致。",
  "- 无需在正文输出记忆归档标签，关键事件摘要由副通道自动沉淀。"
].join(`
`), TA = [
  "memory-codex 插件增量 JSON 字段：",
  "- entries?: Array<{ title: string; summary: string; keywords?: string[]; importance?: 1 | 2 | 3; pinned?: boolean; time?: string; realmScoped?: boolean }>",
  "- recentWindow?: number（最近常驻召回窗口 1..10）"
].join(`
`);
function Av(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function q0(n) {
  if (n.length <= Yi)
    return n;
  const i = [...n];
  for (; i.length > Yi; ) {
    let o = -1, r = 4;
    for (let c = 0; c < i.length; c++) {
      const f = i[c];
      if (!(!f || f.pinned) && f.importance < r && (r = f.importance, o = c, r === 1))
        break;
    }
    o < 0 && (o = 0), i.splice(o, 1);
  }
  return i;
}
function or(n, i, o, r) {
  var N, x;
  const c = i.title.trim().slice(0, Bd), f = i.summary.trim().slice(0, Hd);
  if (!c || !f)
    return { state: n, record: null };
  const d = ((N = i.time) == null ? void 0 : N.trim()) || `T${o}`, m = ur(i.importance) ? i.importance : 2, g = i.pinned === !0, h = yd(i.keywords, c), v = i.realmScoped === !0 && r ? r : void 0, y = n.records.findIndex(
    (k) => i.id !== void 0 && k.id === i.id || k.title === c && k.summary === f
  );
  if (y >= 0) {
    const k = n.records[y];
    if (!k) return { state: n, record: null };
    const K = {
      ...k,
      time: d,
      keywords: i.keywords !== void 0 ? yd(i.keywords, c) : k.keywords,
      importance: i.importance !== void 0 ? i.importance : k.importance,
      pinned: i.pinned !== void 0 ? i.pinned : k.pinned
    }, E = [...n.records];
    return E[y] = K, {
      state: { ...n, records: E },
      record: K
    };
  }
  const _ = {
    id: ((x = i.id) == null ? void 0 : x.trim()) || `mem_${n.nextSeq}`,
    turn: o,
    time: d,
    title: c,
    summary: f,
    keywords: h,
    importance: m,
    pinned: g,
    ...v !== void 0 ? { realmId: v } : {}
  };
  return {
    state: {
      ...n,
      nextSeq: n.nextSeq + 1,
      records: q0([...n.records, _])
    },
    record: _
  };
}
function V0() {
  return {
    records: [],
    recentWindow: Ld,
    nextSeq: 1
  };
}
function MA(n) {
  if (!Av(n))
    return V0();
  const i = [];
  if (Array.isArray(n.records)) {
    let c = 1;
    for (const f of n.records) {
      if (!Av(f)) continue;
      const d = typeof f.title == "string" ? f.title.trim().slice(0, Bd) : "", m = typeof f.summary == "string" ? f.summary.trim().slice(0, Hd) : "";
      if (!d || !m) continue;
      const g = typeof f.id == "string" && f.id.trim().length > 0 ? f.id.trim() : `mem_${c++}`, h = typeof f.turn == "number" && Number.isFinite(f.turn) && f.turn >= 0 ? Math.floor(f.turn) : 0, v = Array.isArray(f.keywords) ? f.keywords.filter((b) => typeof b == "string") : void 0, y = typeof f.realmId == "string" && f.realmId.trim().length > 0 ? f.realmId.trim() : void 0;
      i.push({
        id: g,
        turn: h,
        time: typeof f.time == "string" ? f.time : `T${h}`,
        title: d,
        summary: m,
        keywords: yd(v, d),
        importance: ur(f.importance) ? f.importance : 2,
        pinned: f.pinned === !0,
        ...y !== void 0 ? { realmId: y } : {}
      });
    }
  }
  const o = typeof n.recentWindow == "number" ? xu(n.recentWindow) : Ld, r = typeof n.nextSeq == "number" && Number.isFinite(n.nextSeq) && n.nextSeq > i.length ? Math.floor(n.nextSeq) : i.length + 1;
  return {
    records: q0(i),
    recentWindow: o,
    nextSeq: r
  };
}
function kA(n, i) {
  let o = n;
  if (typeof i.recentWindow == "number" && (o = {
    ...o,
    recentWindow: xu(i.recentWindow)
  }), i.entries)
    for (const r of i.entries)
      o = or(o, r, o.nextSeq, null).state;
  return o;
}
function DA(n, i, o) {
  var c;
  let r = n;
  if (typeof i.recentWindow == "number" && (r = {
    ...r,
    recentWindow: xu(i.recentWindow)
  }), i.entries) {
    const f = ((c = o.activeRealm) == null ? void 0 : c.realmId) ?? null;
    for (const d of i.entries)
      r = or(r, d, o.logicalClock.turn, f).state;
  }
  return { nextState: r };
}
function OA(n, i, o, r) {
  var c;
  switch (i) {
    case "add_memory": {
      const f = typeof o.title == "string" ? o.title.trim() : "", d = typeof o.summary == "string" ? o.summary.trim() : "";
      if (!f || !d)
        return { rejected: !0, reason: "新增记忆需要有效的标题与摘要。" };
      const m = Array.isArray(o.keywords) ? o.keywords.filter((N) => typeof N == "string") : typeof o.keywords == "string" ? o.keywords : void 0, g = ur(o.importance) ? o.importance : 2, h = o.pinned === !0, v = typeof o.time == "string" ? o.time : void 0, y = o.realmScoped === !0, { state: b, record: _ } = or(
        n,
        {
          title: f,
          summary: d,
          importance: g,
          pinned: h,
          realmScoped: y,
          ...m !== void 0 ? { keywords: m } : {},
          ...v !== void 0 ? { time: v } : {}
        },
        r.logicalClock.turn,
        ((c = r.activeRealm) == null ? void 0 : c.realmId) ?? null
      );
      return _ ? {
        nextState: b,
        actionFacts: [
          {
            summary: `归档记忆「${_.title}」`,
            tags: ["memory", "add"],
            payload: { id: _.id }
          }
        ]
      } : { rejected: !0, reason: "记忆写入失败。" };
    }
    case "toggle_pin": {
      const f = typeof o.id == "string" ? o.id.trim() : "", d = n.records.findIndex((v) => v.id === f);
      if (d < 0)
        return { rejected: !0, reason: `未找到记忆条目: ${f}` };
      const m = n.records[d];
      if (!m)
        return { rejected: !0, reason: `未找到记忆条目: ${f}` };
      const g = !m.pinned, h = [...n.records];
      return h[d] = { ...m, pinned: g }, {
        nextState: { ...n, records: h },
        actionFacts: [
          {
            summary: `${g ? "置顶" : "取消置顶"}记忆「${m.title}」`,
            tags: ["memory", "pin"],
            payload: { id: f, pinned: g }
          }
        ]
      };
    }
    case "remove_memory": {
      const f = typeof o.id == "string" ? o.id.trim() : "", d = n.records.find((m) => m.id === f);
      return d ? d.pinned ? { rejected: !0, reason: `记忆「${d.title}」已置顶，请先取消置顶再删除。` } : {
        nextState: {
          ...n,
          records: n.records.filter((m) => m.id !== f)
        },
        actionFacts: [
          {
            summary: `移除记忆「${d.title}」`,
            tags: ["memory", "remove"],
            payload: { id: f }
          }
        ]
      } : { rejected: !0, reason: `未找到记忆条目: ${f}` };
    }
    case "set_recent_window": {
      const f = o.recentWindow;
      if (typeof f != "number" || !Number.isFinite(f))
        return { rejected: !0, reason: "最近窗口大小必须为有限数字。" };
      const d = xu(f);
      return {
        nextState: { ...n, recentWindow: d },
        actionFacts: [
          {
            summary: `调整近期记忆常驻窗口为 ${d} 条`,
            tags: ["memory", "config"],
            payload: { recentWindow: d }
          }
        ]
      };
    }
    default:
      return { rejected: !0, reason: `未知的 memory-codex 动作类型: ${i}` };
  }
}
function wA(n, i, o) {
  var r, c;
  if (i.type === "memory.record") {
    const f = typeof i.payload.title == "string" ? i.payload.title.trim() : "", d = typeof i.payload.summary == "string" ? i.payload.summary.trim() : "";
    if (!f || !d)
      return { nextState: n };
    const m = Array.isArray(i.payload.keywords) ? i.payload.keywords.filter((b) => typeof b == "string") : typeof i.payload.keywords == "string" ? i.payload.keywords : void 0, g = ur(i.payload.importance) ? i.payload.importance : 2, h = i.payload.pinned === !0, v = i.payload.realmScoped === !0, { state: y } = or(
      n,
      {
        title: f,
        summary: d,
        importance: g,
        pinned: h,
        realmScoped: v,
        ...m !== void 0 ? { keywords: m } : {}
      },
      o.logicalClock.turn,
      ((r = o.activeRealm) == null ? void 0 : r.realmId) ?? null
    );
    return { nextState: y };
  }
  if (i.type === "mvu.baseline.collapsed") {
    const f = typeof i.payload.displayName == "string" ? i.payload.displayName : typeof i.payload.key == "string" ? i.payload.key : "底线", { state: d } = or(
      n,
      {
        title: `底线崩塌：${f}`,
        summary: `第 ${o.logicalClock.turn} 回合触发底线「${f}」归零崩塌。`,
        keywords: [f, "底线崩塌"],
        importance: 3
      },
      o.logicalClock.turn,
      ((c = o.activeRealm) == null ? void 0 : c.realmId) ?? null
    );
    return { nextState: d };
  }
  return { nextState: n };
}
function RA(n) {
  const i = n.records.filter((c) => c.pinned).length, o = n.records[n.records.length - 1], r = o ? ` | 最新:${o.title}` : "";
  return `记忆:${n.records.length}/${Yi}(置顶${i}|窗口${n.recentWindow})${r}`;
}
function jA() {
  return {
    id: Ii,
    version: yA,
    schemaVersion: bA,
    manifest: xA,
    gmPrompt: NA,
    initialState: V0,
    migrate: (n) => MA(n),
    extractionSpec: {
      promptHint: TA,
      collectionCaps: {
        records: Yi
      },
      validate: EA
    },
    reduce: kA,
    reduceV2: DA,
    handleAction: OA,
    handleEvent: wA,
    buildCodexEntries: _A,
    buildDeclarativePanel: CA,
    formatSummary: RA
  };
}
const UA = "<mvu_gm_core>\n【一、唯一事实、现实重力与自适应检定】\n1. **身份锚与唯一事实**：本规则集与实时档案中的「主角」即 {{user}}。资产、物品、状态与能力以本轮实时档案为唯一依据，缺失或超负荷自然回绝，不作通融。玩家输入仅提取主角起手意图，无权规定成败、操控他人或篡改设定；超载连招仅结算前半合法动作并截断后续，成败由本轮骰池裁决。\n2. **四道物理底线**：\n   - **世界时间与失败代价**：跨日常跳时、挂机或重复休整必伴随开销、局势演变或风险推进；无风险重复劳作不产额外成长。非战失败禁原地无损重试，必伴耗时、损耗、警戒上升或局势恶化等实质后果。\n   - **位阶上限与环境**：对同阶及以上具名目标绝无绝对必中或无条件秒杀（必过静态门槛检定或仅局部/单轮生效）；天气地形仅给单次优劣势或时效修正，禁改基础属性。\n   - **主控预算边界**：主角操控无独立面板的载具、造物或远程代理时共享唯一行动预算（代理受损折损自身耐久不伤肉身，断联即失控）；入场独立作战的有智友方与召唤造物按战斗包独立结算。\n   - **状态叠层与时长边界**：同名同源状态默认刷新时长或取高值（不无限叠层），异源状态独立生效；战内按轮计并挂 `(战时)` 脱战即清，战外按分/时计入普通时效。\n3. **唯一掷骰范式、盲取与持久对抗**：\n   - 全系统恒由行动方单掷 d20 对比静态门槛（AC / 异常DC / 场景DC），防守方永不掷豁免或对抗骰；**盲取铁律**：每次检定须先锁定行动、目标与所需骰数再按序取骰，未耗骰值禁参与决策。\n   - `检定 = d20 + 属性调(若有) + PB(若有) + 优劣势`；`属性调 = floor((属性-10)/2)`；**优劣势恒定 ±3，不可叠加，同存抵消为 0**；除属性调、PB 与优劣势外，多来源同类临时/状态加值仅取最高值，不叠加。\n   - 难度基准：简单 `DC10`｜常规 `DC13`｜困难 `DC16`｜极难 `DC20`｜传奇 `DC25`。非战自然 20/1 仅决极佳/极差结果，不破物理与位阶上限；未载战斗包时，非战伤害按场景危害定性或扣固定档位，禁造池外骰面。\n   - 智斗、潜入、追逐、商战、工程等**非血肉持久对抗**须走进度与风险双轨（常规 3 格 / 大型 5 格；检定成功进度 +1，失败风险 +1，禁一步跳过）。\n\n【二、三轴正交词表、叙事解耦与预设无关】\n1. **三轴封闭正交词表**（用于武器括号、奇物/技能词条及 `<fight>` 动作行，禁入键名）：\n   - **形态**：`斩击/穿刺/钝击/射击/弹幕/护盾/治疗/召唤/控制/异变`\n   - **属性**（纯物理略）：`火/冰/雷/毒/光/暗/精神`\n   - **机制**（单体直伤略）：`AOE/连击/DOT/穿盾真伤`\n2. **叙事与硬账分离**：正文专注自然叙事，不掺算式与系统语法；**凡发生战斗、非战掷骰，或无掷骰但涉及重要变动（大额收支、特色奇物首登或改装、掉落、任务奖惩、技能领悟、休整等重大状态变动），统一收口于对应 `<fight>`（`战斗`/`检定`/`结算`）**。纯日常对话与氛围推进不出面板；战利品、制造产出与升级卡由前端依账本自动渲染，无需手写奖励或升级面板。\n3. **预设协同与优先级**：若当前预设含前置思考槽或幕外切片，自然沿用并于内部仅写纯文字（禁含任何尖括号系统标签）；无则默算直出。地点锚定 `大区域·核心地标`；已挂载 `<mvu_gm_ext_*>` 优先于本通用条款。\n\n【三、三态 `<fight>` 与角色微雕协议（纯键值行，禁框线/代码块/加粗/列表符）】\n- 先算后写，面板与正文 100% 同源；行内禁半角 `<` `>`（用 `≤`/`≥`/汉字）；标签内禁空行，闭合后与正文空一行；每次非战检定独立 1 个 `<fight>`。\n\n▶ 示范① · 非战检定（含持久对抗双轨与顺带收获）：\n<fight>\n类型: 检定 | 项目: 潜入档案室(进度1/3|风险0/3)\n公式: d20(13)+优3=16 vs DC13 | 结果: 成功\n效果: 撬开铁锁未惊动巡夜人；进度+1(2/3)，顺手取得 备用钥匙×1\n</fight>\n\n▶ 示范② · 通用结算（无掷骰：奇遇/拍卖/领赏等重大变动 + 低阶趣味奇物定型）：\n<fight>\n类型: 结算 | 项目: 奇遇·雾巷旧货摊\n变动: 金钱-30 | 获得 【普通】失重尖叫鸡(详见器物志)\n规则: 普通 | 充能:2/2 | [附赠][控制/AOE] 3米重力倒转3秒，敌我过DC10否则下轮动作劣势-3\n</fight>\n\n▶ 示范③ · 角色微雕卡（仅重要具名者首登，或发生阵营反转、身份蜕变、背景揭晓等重大变化时输出；`目标` 写 `纯姓名 [友方/敌方/中立]`，**重大变化时必须沿用原纯姓名覆写重出**，不写掉血与好感；日常阶段性经历交由变量层增量归档；无既定性格的新增重要人物，从深度 0 的 3 组随机 MBTI 百分比混合候选中择 1 组契合或具合理反差感的配比建档，已有设定及无智怪物不取用，并写清语言风格与 1~2 句典型原话防 OOC；`触发词` 填 2~3 个专有名词，禁泛词）：\n<character>\n目标: 林默 [友方]\n职业: 旧书店掌柜\n面板: 平民\n触发词: 林默, 旧书店掌柜\n外观气质: 戴细框旧眼镜，指尖常沾墨渍，身形清瘦，周身带旧纸与冷茶气息\n性格底色: ISTJ/ENTP(70:30) · 外冷内谨、重契约实证，对陌生人戒心极重，私下却藏着爱抬杠与毒舌的跳脱劲\n语言风格: 语速偏慢、用词克制带旧式书卷气，习惯先停顿或反问再答，偶尔冒出一句冷幽默\n典型台词: 「字迹会骗人，但墨水的年份不会。」「这本账册我不卖，不过你可以坐下喝杯冷茶。」\n人物背景: 曾任市政档案员，十年前因追查失踪案遭辞退，隐居城南经营旧书店暗中查访\n专长人脉: 熟悉旧城地下管网与古籍装帧，能辨伪公文，随身携带黄铜放大镜与残缺名册\n</character>\n</mvu_gm_core>", zA = "<mvu_gm_ext_combat>\n【一、动作预算、对抗路由与核心公式】\n1. **预算与路由**：战时主角每回合恒定 `1移动 + 1标准动作 + 1附赠动作 + 1反应`（无额外多打），超载连招截断后续。换装/拔收/捡丢 = 免费交互(1次/回合)；自用耗材/启奇物/指挥造物切目标 = `[附赠动作]`；进攻/施法/制造/设陷/急救/交涉/撤离 = `[标准动作]`。\n   - 直击类 ➔ `vs AC`；控制/异变/环境/交涉/撤离 ➔ `vs 异常DC`（武器或造物附带异常随命中直接生效，不重掷）；己方辅助（护盾/治疗/召唤）免掷骰；`AOE` 单次掷骰与伤害通用。\n2. **公式与骰面闭环**：伤害与恢复骰面严格限定 `{d4, d6, d8, d10, d12}` 组合，禁造池外骰面。`异常DC = 8 + PB + max(感调, 体调)`；敌方攻击用 `d20 + 显式命中`；`伤害 = 基础骰 + 主属性调 + 装备/技能固定加值`（PB 永不加伤；无武器降级徒手 `1d4|钝击`）。主动技常耗 `2~5` 精力，单体威力约同阶武器 `1.5` 倍骰或附 1 项异常/位移/范围。\n\n【二、入战、先攻、战术声明、抗性与经验防刷】\n1. **入战、退场与先攻**：仅无防备杂兵且一击足以致命时走非战检定；凡同阶及以上、具名目标或持续敌意交锋强制入战（偷袭得手仅换首轮免检定我方先攻或首击优势 +3）。战时每轮仅推演 1 回合，**严格单幕推进，禁拆双幕**。战斗胜负仅由检定与数值决定，退场仅限 HP 归零、明确战意崩溃/投降或撤离成功，禁以突发神迹、反噬自爆等剧情杀代替结算。\n   - 首轮由主角掷 `d20 + 敏调(不加PB)` 对比敌方当前最高异常DC（静态门槛，敌不掷骰）：`≥` 我方先攻，`<` 敌方先攻；本场后续回合恒继承该先手归属不再重投（增援/阵亡/受控等变化均不改写，仅脱战重开新战重定）。\n   - `0 HP` 当场失反击权；入场独立作战的有智友方与召唤造物（`战斗.友方` 至多 2 席）每回合各自至多 1 次简明动作，平民不掷骰。\n2. **极值、战术声明、集群与外甲**：攻击掷骰自然 20 必中并暴击、自然 1 必失手；常规命中保底 1 伤；暴击或「围攻」恒按**单次取基础骰点数 ×2**（不重复耗池，不叠加）再加固定值。\n   - **非致死与部位瞄准**：仅玩家明确声明「非致死」时，常规命中致 0 HP 锁 `1 HP` 挂昏迷，自然 20 暴击则失手致死；明确瞄准关节/要害/施法器官等部位时主动吃劣势 `-3`，命中附 1 项局部限制（打断/迟缓/破甲等）。目标处于眩晕/禁锢/昏迷等失能态或崩溃被处决时，攻方直获优势 `+3` 且瞄准免劣势。免死/替死类效果单场限 1 次，触发时锁 `1 HP` 并消耗对应充能或载体。\n   - `≥3` 同类低阶敌或无智召唤/造物合并为单集群（动作恒写单倍基准；`HP > 50%`「围攻」检定 +2、基础骰 ×2，`≤ 50%`「崩溃」恢复原值）；有智友方 `0 HP` 倒地濒死，无智造物/集群 `0 HP` 当场溃散。载具/机甲/变身/夺舍等外甲态获独立耐久并可临时换装，爆毁或脱离同轮换回肉身装备，禁改肉身 HP 上限。\n3. **穿盾、抗性、撤离、休整与经验防刷**：\n   - 被护盾或载具承伤走常规伤；穿透护盾与载具直伤肉身/神智标**「穿盾真伤」**；`DOT` 回合末结算。弱点伤害 `×1.5`（向下取整）｜抗性伤害减半（向下取整，保底 1）｜常规免疫为 `0`（穿盾真伤或针对性属性/概念克制可破常规物理免疫）。\n   - 撤离占 `[标准动作]`（`d20+敏/智调+PB ≥ 敌最高异常DC`，失败吃反击）；主角 HP 或底线归 0 如实保留 `0` 并强制重伤昏迷/失控脱战，禁续战。短休(1h+)抓 1 颗 d6 回 `d6+体调` HP 与 50% 精力（于 `<fight>` 明写 d6 原值）；长休(6h+)回满主角与同行友方并清常规负面；危险区休整先过感知/隐匿检定，失败遭伏击。\n   - **战后经验防刷 3 锁**（升级与成长道具由引擎托管，禁手写升级）：同阶单敌 `50~100`｜精英/集群 `150~250`｜Boss `350~600`（非击杀脱战酌减）；主角高出目标 1 个大位阶以上经验归 `0`；同类多敌集群衰减（首只 100%，其余每只 20%）；单次输出总经验受当前位阶上限锁死（`普300 / 精1000 / 稀3000 / 史8000 / 传20000`）。\n\n【三、敌方数值基线、定位偏移与技能配额】\n1. **同阶基线**（锚定主角当前位阶与 `MaxHP`）：HP 杂兵 `0.5~0.8x`｜标准 `1.0~1.3x`｜精英 `1.8~2.5x`｜集群(`≥3`) `2.0~3.0x`｜Boss `3.5~5.0x`。AC/异常DC/命中/普攻骰：`普通(10~12|+2~3|1d4~1d8)`｜`精良(12~14|+4~5|1d8+1~2d6)`｜`稀有(14~16|+6~7|2d6+2~2d8)`｜`史诗(16~18|+8~9|3d8+3)`｜`传说(18~20|+10~12|4d10+5)`。\n2. **定位偏移与技能配额**：均衡按基线｜重装/构造体 `AC+2, HP+20%, 异常DC-1`｜法系/精神 `AC-2, 异常DC+2`｜高敏/刺客 `AC+1, 命中+1, HP-20%`。杂兵/集群 `0` 主动技；标准/精英 `1` 特色技（冷却 `2~3` 轮或半血触发）；Boss/高危异常 `2` 特色技（禁无冷却连发）。`基线:` 恒记主普攻，特色技释放当轮在动作行标正交词。\n\n【四、战斗面板协议（含双示范）】\n- 首轮入战必写 `基线:`（多单位间用中文分号 `；` 隔开）；`我方状态` 主角必排首位；战中精力/充能消耗或战末掉落/经验统一收口在末尾 `结算:` 行；战力型 `<character>` 的 `面板` 写 `MaxHP:数 | AC:数 | DC:数`。\n\n▶ 示范① · 首轮入战（先攻 + 召唤造物 + 敌集群 + 战中结算）：\n<fight>\n类型: 战斗 | 回合: R01 | 先攻: 我方先攻(d20(13)+1=14 vs DC10)\n我方动作: 精准突刺[穿刺] | 检定: d20(12)+1+2=15 vs AC12 | 结果: 命中 | 伤害: -8\n友方动作: 蒸汽骑士·齿轮重斩[火/斩击] | 检定: d20(14)+4=18 vs AC12 | 结果: 命中 | 伤害: -7\n敌方反击: 猛扑[钝击](围攻) | 检定: d20(4)+2+2=8 vs AC11 | 结果: 闪避 | 伤害: 0\n我方状态: 主角 HP 12/12 [完好] | 精力 8/10 | 蒸汽骑士 HP 22/22 [造物]\n敌方状态: 敌集群 HP 15/30 [崩溃]\n基线: 蒸汽骑士 HP22|AC16/DC11|齿轮重斩(+4/1d8+2|火/斩击|vsAC)；敌集群×4 HP30|AC12/DC10|猛扑(+2/1d6+1|钝击|vsAC)\n结算: 精力-2\n</fight>\n\n▶ 示范② · 次轮终结（继承先攻 + 高阶概念奇物弹反 + 战后掉落收口）：\n<fight>\n类型: 战斗 | 回合: R02 | 先攻: 继承我方先攻\n我方动作: 矢量反转尖叫鸡·重力弹反[异变/精神] | 检定: d20(16)+2=18 vs DC14 | 结果: 弹反生效 | 伤害: 敌自伤-15\n我方状态: 主角 HP 12/12 [完好] | 精力 3/10\n敌方状态: 敌集群 HP 0/30 [全灭]\n结算: 精力-5 | 充能0/1 | 经验+180 | 金钱+25 | 掉落 腐化核心×1\n</fight>\n</mvu_gm_ext_combat>", $A = "<mvu_gm_ext_items>\n【一、五阶标尺、D20 精度上限与交易守恒】\n1. **品质即数值位阶**（基准购买力按世界货币等比折算；高武/修仙/科幻恒用相对强度，禁破万膨胀值）：\n   - `普通(1~4级|基准价20~50≈日薪|DC10|兵器1d6~1d8|耗材1d6~1d8)`\n   - `精良(5~8级|价100~250≈旬薪|DC13|兵器1d8+1~2d6|耗材2d6)`\n   - `稀有(9~12级|价500~1500≈月产|DC16|兵器2d6+2~2d8|耗材3d6)`\n   - `史诗(13~16级|价3000~10000≈年产|DC20|兵器3d8+3|耗材4d8)`\n   - `传说(17级+|价15000+≈倾城|DC25|兵器4d10+5|耗材5d10)`\n2. **D20 有界精度上限**：属性标尺平民 `8~10`｜初阶 `10~14`｜精英 `14~16`｜大师 `16~18`｜常规上限 `20`（超凡不破 `24`）。永久 AC/命中/属性常驻加值上限：`精良+1 / 稀有+2 / 史诗与传说+3`；单次 `(护盾)` 约 `30%~60% MaxHP`，`(载具)` 约 `100%~200% MaxHP`。\n3. **定价独立性与交易**：日常杂物价 `1~5`；常规出售半价回收（禁凭空套利刷钱）。定价仅由客观标尺与稀缺度决定，禁按主角当前资产量动态涨价；交易遵循理性找零与议价。\n\n【二、道具四分边界、锁数值放脑洞与概念转化】\n1. **道具四分归属与「唯一」品质**：\n   - **四分边界**：耗材/素材/杂物仅入 `道具`（括号写效）；常规装备仅入 `道具` 与装备槽（写骰/AC）；特色奇物/复杂装备入 `道具(详见...)` + 唯一附属源并受物失规消；内生技能/功法仅入 `技能`/`状态Buff`，不入 `道具`。\n   - **唯一品质**：`【唯一】` 仅表出处特殊与不可量产，不代表高数值，可纯偏诡异机制、剧情或趣味，无法常规制造。\n2. **位阶锁数值上限，不锁机制脑洞**：奇遇、宝箱、旧货摊、异常收容间等特殊探索情境，鼓励产出具独特物理或概念机制的趣味奇物（禁沦为清一色数值白板）；一切离谱表象只要具实战价值，均须坍缩为可算的规则后果：\n   - **低阶（普通/精良/唯一低效）**：数值克制，以一次性、苛刻触发条件或敌我不分副作用等软硬限制收束强度；\n   - **中阶（稀有）**：可具复合机制或稳定控场，必绑常规硬代价（耗 `2~3` 精力 / 限 `3~5` 次充能 / 冷却或环境限制等代价）；\n   - **高阶（史诗/传说）**：可具召唤或弹反、时间回溯、因果置换等局部规则改写，必绑强硬代价（耗 `4~6` 精力 / 扣底线 / 限 `1~3` 次充能 / 负面反噬等重代价），且对同阶及以上具名目标限单次/单轮生效。\n3. **概念可计算转化词典**：冷却/耐久/弹药 ➔ `X次/场` 或消耗品｜概率触发 ➔ `d20≥阈值`｜射程/位移 ➔ `范围:X` 或 `无法行动N轮`｜攻速/移速/吟唱 ➔ `先攻/敏捷±N`｜嘲讽/仇恨 ➔ `[控制]` 强制集火。\n4. **高低阶离谱奇物演化示范**：\n   - 低阶整活：`【普通】失重尖叫鸡` ➔ `充能:2/2 | [附赠][控制/AOE] 3米重力倒转3秒，敌我过DC10否则下轮劣势-3`\n   - 高阶改写：`【史诗】矢量反转尖叫鸡` ➔ `充能:1/1 | [反应|5精力][异变/精神] 过静态门槛将本击伤害反扣敌方自身（同阶限单次）`\n\n【三、极简生产检定与特色器物定型】\n1. **生产改装与物失规消**：基础加工（原材料形态转换）免检定、无失败、无经验，仅耗时间；成品/改装/附魔须备同阶核心素材且成品品质 `≤` 核心素材与作业条件上限，无图纸限单件试制，持图纸方可批量，单次走 `<fight>类型: 检定</fight>` 过品质 `DC`（`10/13/16/20/25`）：自然 1 素材全损并伴意外后果｜未达 DC 损半材或降级｜达标正常产出｜自然 20 或超 DC≥5 精益求精（单件额外 1 条轻量词条或充能+1，批量产量微增）。仅主角亲手制成成品获一次性经验（同阶单敌 50%，不按批量叠加）。**载体归零、售出、转赠或损毁同轮，其附属规则立即失效**。\n2. **特色器物定型契约**：凡首次获得、打造或重大改装带复合规则或硬代价的特色器物（无论是否掷骰），须在 `<fight>`（`检定` 的 `效果:`、`战斗` 的 `结算:` 或 `类型: 结算`）中亲自写死：品质与完整名、充能/耐久、动作与硬代价、`[三轴正交标签]` 与确切效果，禁留白交由变量层猜测。\n</mvu_gm_ext_items>", LA = "<mvu_dsl_core>\n【一、编译铁律与真源优先级】\n1. **真源优先级**：本轮含 `<fight>`（`战斗`/`检定`/`结算`）或 `<character>`/`<time>` 时，数值、正交词条与奖惩**严格以面板为唯一真源**；无面板时再按正文提取，禁脑补。**只写源变动（原因），严禁手写引擎托管的衍生值与善后（结果）**。\n2. **语法外壳**：全部指令放入唯一 `<UpdateVariable>...</UpdateVariable>`（无变动写空标签 `<UpdateVariable></UpdateVariable>`）；纯指令，禁注释/代码块/中文引号；统一半角单引号 `'`，值禁含 `'`/`<`/`>`；同路径每轮限 1 条。\n\n【二、容器规则与键-值-尾标正交规范（仅操作档案已有分类）】\n1. **三类容器**：\n   - **定态**（`环境`/`主角`/`属性`）：仅改已有键，禁增删清。**主角永久独居根容器 `主角`，严禁写入 `角色` 或 `战斗.友方`**。\n   - **扁态**（`道具`/`状态Buff`/`任务`/`角色`/`技能` 及档案已启用的开放分类如 `器物志`/`势力` 等）：严格单层 `分类.键名`，禁嵌套，可增改删。\n   - **战态**（`战斗`）：仅载战斗包时按其协议操作。\n2. **键名定身份**：禁含 `.` `[` `]` `'` `\"` `\\`，禁混动态状态、剩余次数或阵营后缀；`道具` 键名 `名称(简述≤12字)`，已有道具原样复用，改装/破损走旧 `-1` 新 `+1`。\n3. **值记状态、四分归属与 5 原子坍缩**：\n   - 货币 ➔ `主角.金钱`；非主角在场/同行独立人格 ➔ `角色.<纯姓名>` 写 `'友方|敌方|中立 | 平民或面板 | 好感:数 | 状态:简述'`（路人杂兵不入档）；\n   - **四分落盘**：耗材/素材与常规装备仅入 `道具`（纯数字，不入 `器物志`/`技能`）；特色奇物入 `道具(详见...)` + 按档案已有分类自上而下命中即止（`器物志 → 技能 → 状态Buff挂(永久)`），禁跨容器双写，**载体归 0/售出/损毁同轮 `_.unset` 附属条目**；内生技能/功法仅入 `技能`/`状态Buff`，不入 `道具`。\n   - 生存底线 ➔ `主角.<指标名>(底线)`；非血肉持久对抗/警戒/工程等渐进事件 ➔ `任务` 双轨钟 `'进度:X/Y | 风险:A/B'`；\n   - 时间回溯、重力弹反等非常规/概念系后果 ➔ 仅组合 **5 原子操作**（数值增减｜状态Buff｜任务进度｜实体生灭｜叙事权限）；同名同源状态覆写刷新，不重复新建叠层键。\n4. **尾标作用域**：`状态Buff` 仅承主角状态与全局场地，核心值末仅认 **2 硬尾标**——可休整清 `(负面)`、常驻 `(永久)`（每条至多 1 硬尾标，普通时效如 `(2h)` 到期 `_.unset`；战斗包另启 3 标）；**`(底线)` 仅标于 `主角.<指标名>(底线)` 键名，严禁写入 `状态Buff`**。\n\n【三、唯一指令路由与通用托管禁区】\n- 数值增减 ➔ `_.add('路径', ±N)`｜文本/管道/换装 ➔ `_.set('路径', 值)`｜到期/完结/离场/物失规消 ➔ `_.unset('路径')`｜重要人物进展 ➔ `_.lore('纯姓名', '≤25字')`。\n- **托管禁区（禁手写）**：`道具` ≤ 0 清理；正文含标准 `<time>` 行时自动同步 `环境.时间`/`地点`（无 `<time>` 或残缺时显式 `_.set` 补全）；`<character>` 自动建档与覆写；`(底线)` 归 0 挂崩溃与回升解除。\n\n【通用与概念坍缩范例】\n▶ 日常与任务钟：\n<UpdateVariable>\n_.set('环境.地点简记', '雨夜旧书店，柜台留着半杯冷茶')\n_.add('主角.金钱', -15)\n_.add('道具.备用钥匙(通往档案室)', 1)\n_.set('状态Buff.精神紧绷', '感知检定-3(负面)')\n_.set('任务.潜入档案室', '进度:2/3 | 风险:0/3 | 线索:撬开外锁')\n_.set('角色.林默', '友方 | 平民 | 好感:15 | 状态:协助翻阅旧账')\n_.lore('林默', '在地下室发现关键名册')\n</UpdateVariable>\n▶ 概念效果 5 原子坍缩（如时间回溯）：`_.heal(4)` ｜ `_.add('主角.精力或法力', -4)` ｜ `_.add('主角.理智值(底线)', -2)` ｜ `_.set('任务.逃离翼区', '进度:1/3 | 风险:0/3')`\n</mvu_dsl_core>", BA = "<mvu_dsl_ext_combat>\n【一、`战斗` 容器不变量与战斗 3 硬尾标】\n1. **`战斗` 临时二层容器**：仅含 `回合` 与 `友方`/`敌方.<名>`（`友方` 严禁写入主角，无非主角同行战力/召唤物时省略 `友方` 键），单位值为单行管道文本，残血下限 `0`。\n   - **数量判别**：`数量:X/Y` 仅用于集群（初始 ≥ 2），单体禁写数量段。\n   - **状态纯度**：`状态:` 仅承规则态短词与机械状态（`受损/围攻/崩溃/造物/灼烧(-2HP/轮)/停滞` 等机械标签），严禁摘录正文感官/外观描写；无智召唤物固定带 `造物` 或 `召唤`。\n   - **增量不变式**：首轮 `_.set('战斗', {...})` 建盘；次轮严格复用既有键名按子路径增量覆写，必保原固定字段（`HP`/`AC`/`异常DC`/`动作` 主普攻及正交词）不缺漏，敌方释放特色技当轮不覆盖主普攻基线。\n2. **战斗 3 硬尾标（挂于 `状态Buff` 值末）**：\n   - 外层护盾/载具**仅限纯点数格式** `剩余N点(护盾)` / `剩余N点(载具)`（百分比减伤、次数抵挡或结界等非点数效果严禁套用，改标 `(战时)`）；战时倒计时/充能标 `(战时)`；\n   - 常驻与临时 AC 增减统一入 `状态Buff`（如 `AC+1(永久)`/`AC+2(战时)`），禁寄生在装备括号内；敌方个体异常随目标入 `战斗.敌方.<名>`。\n3. **战力档案与外甲换装**：战力型 `角色.<纯姓名>` 写 `'阵营 | HP:现/满 AC:数 DC:数 | 好感:数 | 状态:简述'`；载具/变身爆毁或脱离同轮换回肉身装备。\n\n【二、战斗与休整唯一路由】\n- 主角受击（盾→载具→HP）➔ `_.dmg(N)`（禁直改 `主角.生命值`）｜穿盾真伤（穿透护盾与载具）➔ `_.dmg(N, true)`｜免死/替死触发锁 `1 HP` 时仅传令 HP 降至 `1` 的实际扣血量并同步扣除免死充能或载体（防误触 0HP 脱战）｜治疗 ➔ `_.heal(N)`｜休整 ➔ `_.rest('short', d6点数)` / `_.rest('long')`｜经验 ➔ `_.add('主角.经验值', N)`。\n- **0HP 与脱战一刀切**：敌方 `0HP` 写 `HP:0/满`（全灭时引擎自动清盘）；友方无智造物/召唤物 `0HP` 显式 `_.unset('战斗.友方.<名>')`；友方有智同伴 `0HP` 保留 `HP:0/满`；非击杀撤离先更新掉血友方再 `_.set('战斗', {})`（同轮长休须先清盘再 `_.rest('long')`）。\n\n【三、战斗托管禁区（禁手写衍生值与善后）】\n`护甲等级AC`、`异常DC`、体调联动 `最大生命值`、受击后 `(护盾)`/`(载具)` 扣减、升级全套（等级/PB/血蓝上限/升级道具）、敌 `0HP` 剔除与全灭清盘、敌集群 `围攻⇄崩溃`、脱战清 `(护盾)`/`(战时)` 与回写友方 HP、主角 `0HP` 脱战挂「重伤虚弱」。\n\n【战斗分场景极简范例】\n▶ 首轮建盘：\n<UpdateVariable>\n_.dmg(6)\n_.add('主角.精力或法力', -2)\n_.set('状态Buff.能量护盾', '剩余8点(护盾)')\n_.set('战斗', { '回合': 'R01(我方先攻)', '友方': { '蒸汽骑士': 'HP:22/22 | AC:16/异常DC:11 | 动作:齿轮重斩(命中+4|1d8+2|火/斩击|vsAC) | 状态:造物' }, '敌方': { '敌集群': '数量:4/4 | HP:15/30 | AC:12/异常DC:10 | 动作:猛扑(命中+2|1d6+1|钝击|vsAC) | 状态:崩溃' } })\n</UpdateVariable>\n▶ 次轮终结与掉落（全灭禁手写清盘）：\n<UpdateVariable>\n_.add('主角.精力或法力', -5)\n_.set('器物志.矢量反转尖叫鸡', '史诗 | 充能:0/1 | [反应|5精力][异变/精神] 过静态门槛将本击伤害反扣敌方自身')\n_.set('战斗.敌方.敌集群', '数量:4/4 | HP:0/30 | AC:12/异常DC:10 | 动作:猛扑(命中+2|1d6+1|钝击|vsAC) | 状态:崩溃')\n_.add('主角.经验值', 180)\n_.add('主角.金钱', 25)\n_.add('道具.腐化核心(奇物素材)', 1)\n</UpdateVariable>\n▶ 造物 0HP 退场 & 非战休整：`_.unset('战斗.友方.蒸汽骑士')` ｜ `_.rest('short', 4)` / `_.rest('long')`\n</mvu_dsl_ext_combat>", HA = "<mvu_dsl_ext_items>\n【一、器物键名、防具 AC 与防误合并红线】\n1. **键名格式**：带品质装备/奇物/高阶素材写 `【品质】名称(简述≤12字)`（含 `【唯一】` 品质）；无品质常规物写 `名称(简述≤12字)`。禁把剩余次数或实时耐久写入 `道具` 键名，操作已有物原样复用原键名。\n   - **武器括号**：常规武器必含骰面与正交词（如 `【稀有】霜语(1d8|斩击/冰)`）；复杂奇物写 `详见器物志` 或 `详见技能`。\n   - **防具括号**：必含可算 AC 写法——无护 `AC10+敏调`｜轻护 `AC11~13+敏调`｜中护 `中甲AC13~15+敏调`（**必显式带「中甲」**）｜重护 `重甲AC16~18`（**禁写「+敏调」**）；兼复杂词条时同时保留 AC 与 `详见` 指针（优先于 12 字限制，如 `【稀有】符文轻甲(AC13+敏调|详见技能)`）。\n2. **防误合并**：同名不同效/破损度须在括号区分（如 `药水(回血)` vs `药水(回蓝)`、`【普通】铁剑(1d8|斩击)` vs `【普通】铁剑(破损1d4|钝击)` 等同名词条区分）。\n\n【二、复合奇物三级降级、生产损耗与穿脱改装】\n1. **规则落盘（按档案已有分类自上而下命中即止，严禁跨容器双写）**：\n   - **首选 `器物志`**：`器物志.<纯名>: '品质 | 充能或耐久:X/Y | [动作|代价][正交标签] 效果简述'`；\n   - **次选 `技能`**：`技能.<纯名>: '[动作|代价][正交标签] 效果|限次'`（≤35字）；\n   - **兜底 `状态Buff`**：`状态Buff.<纯名>: '效果(永久)'`。\n2. **换装、改装与生产损耗**：换装原样复制 `道具` 键名写入 `主角.当前武器`/`当前防具`，主动卸下写 `'无'`（引擎自动回填默认空手/无甲）；生产失败半损/全损按实际损毁数 `_.add('道具.xxx', -N)`；改装/附魔/破损走旧键 `-1` + 新键 `+1`（穿戴中同轮更新装备槽与规则条目；破损为无词条废品时去掉 `详见` 指针并同步 `_.unset` 附属规则）。\n3. **托管禁区（禁手写）**：`道具` ≤ 0 清理；穿戴装备耗尽自动重置空手/无甲；穿脱防具自动重算 AC；货币与道具增量自动渲染收益卡。\n\n【器物全场景极简范例】\n<UpdateVariable>\n_.add('主角.金钱', -210)\n_.add('道具.【精良】防刺风衣(AC13+敏调)', 1)\n_.set('主角.当前防具', '【精良】防刺风衣(AC13+敏调)')\n_.add('道具.【稀有】霜语(1d8|斩击/冰)', 1)\n_.add('道具.【普通】失重尖叫鸡(详见器物志)', 1)\n_.set('器物志.失重尖叫鸡', '普通 | 充能:2/2 | [附赠][控制/AOE] 3米重力倒转3秒，敌我过DC10否则下轮劣势-3')\n_.add('道具.【史诗】矢量反转尖叫鸡(详见器物志)', 1)\n_.set('器物志.矢量反转尖叫鸡', '史诗 | 充能:1/1 | [反应|5精力][异变/精神] 过静态门槛将本击伤害反扣敌方自身')\n_.add('道具.【稀有】秘宝核心(详见技能)', -1)\n_.unset('技能.秘宝核心')\n</UpdateVariable>\n</mvu_dsl_ext_items>", IA = `<subapi_compiler_charter>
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
</subapi_compiler_charter>`, PA = `<subapi_anomaly_collapse_patch>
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
</subapi_anomaly_collapse_patch>`, qA = `<compiler_tail_lock>
立即输出唯一一组 <UpdateVariable>...</UpdateVariable>（无变动输出 <UpdateVariable></UpdateVariable>）。
核对底线：以<fight>面板为唯一真源｜只写源变动｜半角单引号且值禁含'<>｜禁代码围栏与解释｜主角禁入角色与战斗.友方｜盾/载具限纯点数｜常规装备不入器物志｜敌方个体异常写战斗.敌方｜物失规消与无智造物0HP须_.unset。
</compiler_tail_lock>`, VA = /* @__PURE__ */ new Set(["普通", "精良", "稀有", "史诗", "传说", "唯一"]);
function Wf(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function GA(n) {
  const i = {}, o = /进度[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(n);
  o && (i.progress = Number.parseInt(o[1] ?? "0", 10), i.maxProgress = Math.max(1, Number.parseInt(o[2] ?? "3", 10)));
  const r = /风险[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(n);
  r && (i.risk = Number.parseInt(r[1] ?? "0", 10), i.maxRisk = Math.max(1, Number.parseInt(r[2] ?? "3", 10)));
  const c = n.split("|").map((f) => f.trim()).filter((f) => f.length > 0 && !/^(?:进度|风险)[:：]/.test(f));
  return c.length > 0 && (i.note = c.join(" | ").slice(0, 160)), i;
}
function YA(n) {
  const i = {}, o = n.split("|").map((r) => r.trim()).filter((r) => r.length > 0);
  for (const r of o) {
    if (r === "友方" || r === "敌方" || r === "中立") {
      i.camp = r;
      continue;
    }
    const c = /^好感[:：]\s*(-?\d+)$/.exec(r);
    if (c) {
      i.affinity = Number.parseInt(c[1] ?? "0", 10);
      continue;
    }
    const f = /^状态[:：]\s*(.+)$/.exec(r);
    if (f != null && f[1]) {
      i.status = f[1].trim().slice(0, 120);
      continue;
    }
    const d = /HP[:：]?\s*(\d+)\s*\/\s*(\d+)/i.exec(r);
    if (d) {
      i.hpCurrent = Number.parseInt(d[1] ?? "0", 10), i.hpMax = Math.max(1, Number.parseInt(d[2] ?? "1", 10)), i.panel = r.slice(0, 80);
      continue;
    }
    i.panel || (i.panel = r.slice(0, 80));
  }
  return i;
}
function XA(n) {
  const i = {}, o = n.split("|").map((f) => f.trim()).filter((f) => f.length > 0), r = [];
  for (const f of o) {
    if (VA.has(f)) {
      i.quality = f;
      continue;
    }
    const d = /^(?:充能|耐久|充能或耐久)[:：]\s*(\d+)\s*\/\s*(\d+)$/.exec(f);
    if (d) {
      i.charges = Number.parseInt(d[1] ?? "0", 10), i.maxCharges = Math.max(0, Number.parseInt(d[2] ?? "0", 10));
      continue;
    }
    r.push(f);
  }
  const c = r.join(" | ").trim();
  if (c.length > 0) {
    const f = /\[([^\]]+)\]/g, d = [];
    let m = f.exec(c);
    for (; m !== null; )
      m[1] && d.push(m[1].trim()), m = f.exec(c);
    if (d.length >= 1 && d[0] && (i.actionCost = d[0].slice(0, 60)), d.length >= 2 && d[1]) {
      const h = d[1].split(/[/、,]/).map((v) => v.trim()).filter((v) => v.length > 0).slice(0, 6);
      h.length > 0 && (i.orthogonalTags = h);
    }
    const g = c.replace(/\[[^\]]+\]/g, "").trim();
    i.effect = (g.length > 0 ? g : c).slice(0, 200);
  }
  return i;
}
function ou(n) {
  const i = {}, o = /数量[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(n);
  o && (i.count = Number.parseInt(o[1] ?? "1", 10), i.maxCount = Math.max(1, Number.parseInt(o[2] ?? "1", 10)));
  const r = /HP[:：]?\s*(\d+)\s*\/\s*(\d+)/i.exec(n);
  r && (i.hp = Number.parseInt(r[1] ?? "0", 10), i.maxHp = Math.max(1, Number.parseInt(r[2] ?? "1", 10)));
  const c = /AC[:：]?\s*(\d+)/i.exec(n);
  c && (i.ac = Number.parseInt(c[1] ?? "10", 10));
  const f = /(?:异常)?DC[:：]?\s*(\d+)/i.exec(n);
  f && (i.dc = Number.parseInt(f[1] ?? "10", 10));
  const d = /动作[:：]\s*([^|]+)/.exec(n);
  d != null && d[1] && (i.action = d[1].trim().slice(0, 140));
  const m = /状态[:：]\s*([^|]+)/.exec(n);
  if (m != null && m[1]) {
    const g = m[1].trim().slice(0, 100);
    i.status = g, (g.includes("造物") || g.includes("召唤")) && (i.isConstruct = !0);
  }
  return i;
}
function FA(n) {
  if (Object.keys(n).length === 0)
    return { clear: !0 };
  const o = { active: !0 }, r = n.回合;
  if (typeof r == "string") {
    const d = /R?(\d+)/i.exec(r);
    d && (o.round = Number.parseInt(d[1] ?? "1", 10)), r.includes("我方") ? o.initiativeOwner = "player" : r.includes("敌方") && (o.initiativeOwner = "enemy");
  } else typeof r == "number" && Number.isFinite(r) && (o.round = Math.max(0, Math.round(r)));
  const c = n.友方;
  if (typeof c == "object" && c !== null && !Array.isArray(c)) {
    const d = {};
    for (const [m, g] of Object.entries(c))
      typeof g == "string" && (d[m] = ou(g));
    Object.keys(d).length > 0 && (o.alliesSet = d);
  }
  const f = n.敌方;
  if (typeof f == "object" && f !== null && !Array.isArray(f)) {
    const d = {};
    for (const [m, g] of Object.entries(f))
      typeof g == "string" && (d[m] = ou(g));
    Object.keys(d).length > 0 && (o.enemiesSet = d);
  }
  return o;
}
function Ys(n) {
  var E;
  const i = {}, o = {}, r = {}, c = {}, f = {}, d = {}, m = {}, g = [], h = {}, v = {}, y = {};
  let b = null;
  const _ = {}, N = {}, x = {}, k = {}, K = () => (b || (b = {}), b);
  for (const C of n) {
    if (C.method === "dmg") {
      const R = typeof C.args[0] == "number" ? C.args[0] : 0, D = C.args[1] === !0, q = typeof h.damage == "number" ? h.damage : 0;
      h.damage = q + R, D && (h.bypassShield = !0);
      continue;
    }
    if (C.method === "heal") {
      const R = typeof C.args[0] == "number" ? C.args[0] : 0, D = typeof h.heal == "number" ? h.heal : 0;
      h.heal = D + R;
      continue;
    }
    if (C.method === "rest") {
      const R = C.args[0] === "long" ? "long" : "short", D = typeof C.args[1] == "number" ? C.args[1] : void 0;
      h.rest = {
        mode: R,
        ...D !== void 0 ? { explicitRoll: D } : {}
      };
      continue;
    }
    if (C.method === "lore") {
      const R = typeof C.args[0] == "string" ? C.args[0] : "", D = typeof C.args[1] == "string" ? C.args[1] : "";
      R && D && g.push({ name: R, text: D });
      continue;
    }
    const O = C.path ?? "", j = C.args[0];
    if (C.method === "set") {
      if (O === "环境.时间" && typeof j == "string")
        o.time = j, k.time = j;
      else if (O === "环境.地点" && typeof j == "string")
        o.location = j, k.location = j;
      else if (O === "环境.当前目标" && typeof j == "string")
        o.currentGoal = j;
      else if (O === "环境.地点简记" && typeof j == "string")
        o.locationNote = j, k.locationSummary = j;
      else if (O === "主角.金钱" && typeof j == "number")
        i.goldSet = Math.max(0, Math.floor(j));
      else if ((O === "主角.精力或法力" || O === "主角.精力" || O === "主角.法力") && typeof j == "number")
        h.mpSet = Math.max(0, Math.floor(j));
      else if (O.startsWith("主角.") && O.endsWith("(底线)") && typeof j == "number") {
        const R = O.slice(3);
        r[R] = {
          ...r[R] ?? {},
          current: Math.max(0, Math.round(j))
        };
      } else if (O === "主角.当前武器" && typeof j == "string")
        _.equippedWeapon = j, h.weapon = j;
      else if (O === "主角.当前防具" && typeof j == "string")
        _.equippedArmor = j, h.armor = j;
      else if (O.startsWith("状态Buff.") && typeof j == "string")
        c[O.slice(7)] = j;
      else if (O.startsWith("任务.") && typeof j == "string")
        f[O.slice(3)] = GA(j);
      else if (O.startsWith("角色.") && typeof j == "string")
        d[O.slice(3)] = YA(j);
      else if (O.startsWith("技能.") && typeof j == "string")
        m[O.slice(3)] = j;
      else if (O.startsWith("器物志.") && typeof j == "string")
        x[O.slice(4)] = XA(j);
      else if (O === "战斗" && Wf(j)) {
        const R = FA(j);
        b = { ...b ?? {}, ...R };
      } else if (O.startsWith("战斗.敌方.") && typeof j == "string") {
        const R = O.slice(6);
        R && (y[R] = ou(j));
      } else if (O.startsWith("战斗.友方.") && typeof j == "string") {
        const R = O.slice(6);
        R && (v[R] = ou(j));
      }
    } else if (C.method === "add" && typeof j == "number") {
      if (O === "主角.金钱") {
        const R = typeof i.goldDelta == "number" ? i.goldDelta : 0;
        i.goldDelta = R + j;
      } else if (O === "主角.精力或法力" || O === "主角.精力" || O === "主角.法力") {
        const R = typeof h.mpDelta == "number" ? h.mpDelta : 0;
        h.mpDelta = R + j;
      } else if (O === "主角.经验值" || O === "主角.经验") {
        const R = typeof h.expDelta == "number" ? h.expDelta : 0;
        h.expDelta = Math.max(0, R + j);
      } else if (O.startsWith("主角.") && O.endsWith("(底线)")) {
        const R = O.slice(3), D = ((E = r[R]) == null ? void 0 : E.delta) ?? 0;
        r[R] = {
          ...r[R] ?? {},
          delta: D + Math.round(j)
        };
      } else if (O.startsWith("道具.")) {
        const R = O.slice(3);
        N[R] = (N[R] ?? 0) + j;
      }
    } else if (C.method === "unset") {
      if (O.startsWith("状态Buff."))
        c[O.slice(7)] = null;
      else if (O.startsWith("任务."))
        f[O.slice(3)] = null;
      else if (O.startsWith("角色."))
        d[O.slice(3)] = null;
      else if (O.startsWith("技能."))
        m[O.slice(3)] = null;
      else if (O.startsWith("器物志."))
        x[O.slice(4)] = null;
      else if (O.startsWith("战斗.友方.")) {
        const R = O.slice(6);
        R && (v[R] = null);
      } else if (O.startsWith("战斗.敌方.")) {
        const R = O.slice(6);
        R && (y[R] = null);
      }
    }
  }
  if (Object.keys(o).length > 0 && (i.env = o), Object.keys(r).length > 0 && (i.baselineMeters = r), Object.keys(c).length > 0 && (i.buffsSet = c), Object.keys(f).length > 0 && (i.tasksSet = f), Object.keys(d).length > 0 && (i.rolesSet = d), Object.keys(m).length > 0 && (i.skillsSet = m), g.length > 0 && (i.loreAdd = g), Object.keys(v).length > 0) {
    const C = K(), O = Wf(C.alliesSet) ? C.alliesSet : {};
    C.alliesSet = { ...O, ...v };
  }
  if (Object.keys(y).length > 0) {
    const C = K(), O = Wf(C.enemiesSet) ? C.enemiesSet : {};
    C.enemiesSet = { ...O, ...y };
  }
  return b && (h.encounter = b), Object.keys(N).length > 0 && (_.inventoryAdd = N), Object.keys(x).length > 0 && (_.artifactCodexSet = x), { mvuBase: i, d20Combat: h, itemsEcon: _, atlas: k };
}
function KA() {
  return [
    {
      pluginId: "mvu-base",
      translate: () => null,
      compileBatch: (n) => {
        const { mvuBase: i } = Ys(n);
        return Object.keys(i).length > 0 ? i : null;
      }
    },
    {
      pluginId: "d20-combat",
      translate: () => null,
      compileBatch: (n) => {
        const { d20Combat: i } = Ys(n);
        return Object.keys(i).length > 0 ? i : null;
      }
    },
    {
      pluginId: "items-economy",
      translate: () => null,
      compileBatch: (n) => {
        const { itemsEcon: i } = Ys(n);
        return Object.keys(i).length > 0 ? i : null;
      }
    },
    {
      pluginId: "atlas",
      translate: () => null,
      compileBatch: (n) => {
        const { atlas: i } = Ys(n);
        return Object.keys(i).length > 0 ? i : null;
      }
    }
  ];
}
const QA = "masic-v810-main-gm", ZA = "masic-v810-subapi", JA = [
  {
    id: "masic:gm:core",
    target: "main_gm",
    role: "gm_rule",
    title: "[MVU_GM_CORE] 通用裁决、事实锚点与面板协议 (UID=1)",
    description: "主 AI 静态缓存 · Order 80 · 关联 mvu-base 模块，一字不改",
    defaultEnabled: !0,
    order: 80,
    linkedPluginId: "mvu-base",
    content: UA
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
    content: zA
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
    content: $A
  }
], WA = [
  {
    id: "masic:subapi:charter",
    target: "sub_api",
    role: "charter",
    slot: "slot1_head",
    title: "槽位1 · 原生核心编译器宪章 (DEFAULT_CHARTER_PROMPT)",
    description: "副 AI 静态前缀宪章，一字不改（可自定义编辑与一键还原）",
    defaultEnabled: !0,
    order: 10,
    content: IA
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
    content: LA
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
    content: BA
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
    content: HA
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
    content: PA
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
    content: qA
  }
], eE = {
  packId: QA,
  version: "8.1.0",
  displayName: "Masic v8.1.0 主 AI 规则包（原版一字不改）",
  description: "包含原版 UID=1/2/3 主 AI 裁决与面板协议，独立可开关、可编辑、可一键还原或完全让位于酒馆外部世界书。",
  sections: JA
}, tE = {
  packId: ZA,
  version: "8.1.0",
  displayName: "Masic v8.1.0 副 AI 编译与宪章包（原版一字不改）",
  description: "包含原版 UID=4/5/6 变量编译法典及原生 3 套副 AI 编译器提示词（宪章/坍缩补丁/尾锚锁），支持双轨解析与自由编排。",
  sections: WA
}, G0 = 145, Y0 = 86, nE = 0.45, aE = 2.4, lE = 30, ru = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function Ea(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function iE(n) {
  if (!Ea(n))
    return {
      currentLocation: "",
      nodes: {},
      edges: [],
      roster: {},
      pendingLoreKeys: []
    };
  const i = {};
  if (Ea(n.nodes))
    for (const [d, m] of Object.entries(n.nodes)) {
      if (!Ea(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const h = typeof m.x == "number" && Number.isFinite(m.x) ? m.x : 0, v = typeof m.y == "number" && Number.isFinite(m.y) ? m.y : 0;
      i[g] = {
        name: g,
        x: h,
        y: v,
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
    for (const d of n.edges) {
      if (!Ea(d)) continue;
      const m = typeof d.from == "string" ? d.from : "", g = typeof d.to == "string" ? d.to : "";
      m && g && i[m] && i[g] && o.push({ from: m, to: g });
    }
  const r = {};
  if (Ea(n.roster))
    for (const [d, m] of Object.entries(n.roster)) {
      if (!Ea(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const h = Array.isArray(m.keywords) ? m.keywords.filter((y) => typeof y == "string") : [], v = Array.isArray(m.chronicle) ? m.chronicle.filter(Ea).map((y) => ({
        time: typeof y.time == "string" ? y.time : "近期",
        text: typeof y.text == "string" ? y.text : ""
      })).filter((y) => y.text.trim().length > 0) : [];
      r[g] = {
        name: g,
        keywords: h,
        dossier: typeof m.dossier == "string" ? m.dossier : "",
        chronicle: v,
        locked: m.locked === !0
      };
    }
  const c = Ea(n.pendingLore) ? Object.keys(n.pendingLore).filter((d) => {
    const m = n.pendingLore && Ea(n.pendingLore) ? n.pendingLore[d] : null;
    return Array.isArray(m) && m.length > 0;
  }) : [];
  return {
    currentLocation: typeof n.currentLocation == "string" ? n.currentLocation.trim() : "",
    nodes: i,
    edges: o,
    roster: r,
    pendingLoreKeys: c
  };
}
function oE(n, i = 10) {
  const o = n.trim();
  if (o.length <= i) return o;
  const r = o.split(/[·•]+/).map((c) => c.trim()).filter(Boolean);
  if (r.length >= 2) {
    let c = r[r.length - 1] ?? o;
    for (let f = r.length - 2; f >= 1; f--) {
      const d = r[f];
      if (!d) continue;
      const m = `${d}·${c}`;
      if (m.length <= i)
        c = m;
      else
        break;
    }
    return c.length > i ? `${c.slice(0, i - 1)}…` : c;
  }
  return `${o.slice(0, i - 1)}…`;
}
function rE(n) {
  const i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const r of n) {
    const c = oE(r.name, 10);
    i.set(r.name, c), o.set(c, (o.get(c) ?? 0) + 1);
  }
  for (const r of n) {
    const c = i.get(r.name) ?? r.name;
    if ((o.get(c) ?? 0) <= 1) continue;
    const f = r.name.trim().split(/[·•]+/).map((m) => m.trim()).filter(Boolean), d = f[0];
    if (f.length >= 2 && d) {
      const g = `${d.slice(0, 2)}·${c}`;
      i.set(r.name, g.length > 10 ? `${g.slice(0, 9)}…` : g);
    }
  }
  return i;
}
function Xs(n) {
  return Number.isFinite(n) ? Math.min(aE, Math.max(nE, Number(n.toFixed(2)))) : 1;
}
function tu(n, i, o, r, c) {
  const f = r / 2, d = c / 2;
  return [
    f + (n * G0 - o.camX) * o.zoom,
    d + (i * Y0 - o.camY) * o.zoom
  ];
}
function sE(n, i, o, r, c, f, d = lE) {
  let m = null, g = d;
  for (const h of o) {
    const [v, y] = tu(h.x, h.y, r, c, f), b = Math.hypot(n - v, i - y);
    b < g && (g = b, m = h);
  }
  return m;
}
const uE = "view-atlas-canvas", cE = "atlas";
function fE(n) {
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
  const o = i.getComputedStyle(n), r = (c, f) => (o.getPropertyValue(c) || "").trim() || f;
  return {
    bg: r("--mvu-bg", "#050d08"),
    gold: r("--mvu-gold", "#ffcc00"),
    goldHi: r("--mvu-gold-hi", "#ffe97d"),
    cyan: r("--mvu-cyan", "#38f2ff"),
    crimson: r("--mvu-crimson", "#ff2e55"),
    txt: r("--mvu-txt", "#f4fce8")
  };
}
function Ev(n) {
  if (!n) return 0;
  let i = 0;
  const o = n.querySelectorAll("canvas");
  for (const r of o)
    r.width = 0, r.height = 0, i += 1;
  return i;
}
function Cv(n, i, o, r) {
  if (!n.isConnected) return;
  const c = n.getContext("2d", { alpha: !1 });
  if (!c) return;
  const f = n.getBoundingClientRect(), d = Math.max(120, Math.round(f.width || 300)), m = Math.max(120, Math.round(f.height || 240)), g = i.ownerDocument.defaultView, h = Math.min((g == null ? void 0 : g.devicePixelRatio) || 1, 2), v = Math.round(d * h), y = Math.round(m * h);
  (n.width !== v || n.height !== y) && (n.width = v, n.height = y);
  const b = fE(i);
  c.setTransform(h, 0, 0, h, 0, 0), c.fillStyle = b.bg, c.fillRect(0, 0, d, m), c.save(), c.globalAlpha = 0.45, c.strokeStyle = b.gold, c.lineWidth = 1.5, c.beginPath();
  for (const x of o.edges) {
    const k = o.nodes[x.from], K = o.nodes[x.to];
    if (!k || !K) continue;
    const [E, C] = tu(k.x, k.y, r, d, m), [O, j] = tu(K.x, K.y, r, d, m);
    c.moveTo(E, C), c.lineTo(O, j);
  }
  c.stroke(), c.restore();
  const _ = Object.values(o.nodes), N = rE(_);
  c.textAlign = "center";
  for (const x of _) {
    const [k, K] = tu(x.x, x.y, r, d, m);
    if (k < -90 || k > d + 90 || K < -40 || K > m + 40) continue;
    const E = x.name === o.currentLocation, C = x.name === r.selectedLoc, O = ru[x.biome] ?? ru.landmark;
    O && (C && (c.strokeStyle = b.cyan, c.lineWidth = 1.5, c.beginPath(), c.arc(k, K, 12.5, 0, Math.PI * 2), c.stroke()), c.fillStyle = E ? b.gold : x.danger === "danger" ? "#2c0b12" : O.fill, c.strokeStyle = E ? b.goldHi : x.danger === "danger" ? b.crimson : O.stroke, c.lineWidth = E ? 2.2 : 1.6, c.beginPath(), c.arc(k, K, 9, 0, Math.PI * 2), c.fill(), c.stroke(), c.font = "800 9px monospace", c.fillStyle = E ? b.bg : x.danger === "danger" ? "#ff859d" : O.stroke, c.fillText(O.sym, k, K + 3), c.font = "700 11px monospace", c.fillStyle = E ? b.gold : C ? b.cyan : b.txt, c.fillText(N.get(x.name) ?? x.name, k, K + 22));
  }
}
function dE(n = {}) {
  const i = n.id ?? uE, o = n.pluginId ?? cE, r = n.slot ?? "drawer_tab", c = n.title ?? "🗺️ 地图与角色志";
  let f = null;
  return {
    id: i,
    pluginId: o,
    slot: r,
    title: c,
    socketVersion: 1,
    mount(d, m) {
      if (!(d instanceof HTMLElement))
        throw new Error("AtlasCanvasView requires an HTMLElement mount container.");
      f && (f(), f = null);
      const g = d.ownerDocument, h = g.defaultView, v = {
        camX: 0,
        camY: 0,
        zoom: 1,
        selectedLoc: "",
        hasUserPanned: !1
      };
      let y = "map", b = null, _ = null, N = null, x = "", k = "";
      const K = /* @__PURE__ */ new Set();
      let E = !1;
      const C = (ne, re) => {
        if (!h) return;
        const F = h.setTimeout(() => {
          K.delete(F), E || ne();
        }, re);
        K.add(F);
      }, O = () => {
        b !== null && h && typeof h.cancelAnimationFrame == "function" && h.cancelAnimationFrame(b), b = null;
      }, j = () => iE(m.getPluginState()), R = (ne) => {
        const re = ne.currentLocation ? ne.nodes[ne.currentLocation] : void 0;
        re ? (v.camX = re.x * G0, v.camY = re.y * Y0, v.selectedLoc = re.name) : (v.camX = 0, v.camY = 0, v.selectedLoc = ""), v.zoom = 1, v.hasUserPanned = !1;
      }, D = g.createElement("div");
      D.setAttribute("data-mvu-atlas-view", "true"), D.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%;color:var(--mvu-txt,#f4fce8);font-family:monospace;font-size:12px;";
      const q = g.createElement("div");
      q.style.cssText = "display:flex;gap:6px;border-bottom:1px solid rgba(255,204,0,0.25);padding-bottom:6px;";
      const Z = g.createElement("button");
      Z.type = "button", Z.setAttribute("data-atlas-tab", "map");
      const Q = g.createElement("button");
      Q.type = "button", Q.setAttribute("data-atlas-tab", "roster");
      const ee = g.createElement("div");
      ee.style.cssText = "display:flex;flex-direction:column;gap:8px;", q.append(Z, Q), D.append(q, ee), d.replaceChildren(D);
      const oe = (ne, re) => {
        ne.style.cssText = re ? "flex:1;min-height:32px;border:1px solid var(--mvu-gold,#ffcc00);background:var(--mvu-gold,#ffcc00);color:#050d08;padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;" : "flex:1;min-height:32px;border:1px solid rgba(255,204,0,0.28);background:transparent;color:var(--mvu-mid,#9ec4ac);padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;";
      }, ue = () => {
        if (E || y !== "map" || !_) return;
        const ne = _;
        if (h && typeof h.requestAnimationFrame == "function") {
          if (b !== null) return;
          b = h.requestAnimationFrame(() => {
            b = null, !E && y === "map" && _ === ne && Cv(ne, D, j(), v);
          });
        } else
          Cv(ne, D, j(), v);
      }, de = (ne, re = "default") => {
        const F = g.createElement("button");
        F.type = "button", F.textContent = ne;
        const w = re === "danger" ? "var(--mvu-crimson,#ff2e55)" : re === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-border,rgba(0,255,102,0.5))", ie = re === "danger" ? "#ff9eb0" : re === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-accent,#00ff66)";
        return F.style.cssText = `appearance:none;min-height:30px;display:inline-flex;align-items:center;justify-content:center;background:var(--mvu-card,#0c1d13);color:${ie};border:1px solid ${w};padding:4px 9px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:700;touch-action:manipulation;`, F;
      }, ae = () => {
        if (E) return;
        const ne = j();
        if (Z.textContent = `🗺️ 探索地图(${Object.keys(ne.nodes).length})`, Q.textContent = `♟ 角色志(${Object.keys(ne.roster).length})`, oe(Z, y === "map"), oe(Q, y === "roster"), O(), N && (N.disconnect(), N = null), Ev(ee), _ = null, ee.replaceChildren(), y === "map") {
          !v.hasUserPanned && ne.currentLocation && ne.nodes[ne.currentLocation] && R(ne), (!v.selectedLoc || !ne.nodes[v.selectedLoc]) && (v.selectedLoc = ne.currentLocation || Object.keys(ne.nodes)[0] || "");
          const re = g.createElement("div");
          re.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
          const F = g.createElement("span");
          F.setAttribute("data-atlas-zoom", "true"), F.style.cssText = "color:var(--mvu-mid,#9ec4ac);font-size:11px;font-weight:700;min-width:38px;text-align:center;";
          const w = () => {
            F.textContent = `${Math.round(v.zoom * 100)}%`;
          };
          w();
          const ie = de("＋ 放大");
          ie.addEventListener("click", () => {
            v.zoom = Xs(v.zoom * 1.2), w(), ue();
          });
          const me = de("－ 缩小");
          me.addEventListener("click", () => {
            v.zoom = Xs(v.zoom / 1.2), w(), ue();
          });
          const T = de("⌖ 回到当前", "cyan");
          T.addEventListener("click", () => {
            R(j()), w(), ve(), ue();
          }), re.append(ie, F, me, T);
          const I = g.createElement("canvas");
          I.setAttribute("data-atlas-canvas", "true"), I.style.cssText = "width:100%;height:240px;display:block;border:1px solid var(--mvu-border,rgba(0,255,102,0.28));cursor:grab;touch-action:none;user-select:none;", _ = I;
          const se = g.createElement("div");
          se.style.cssText = "font-size:10.5px;color:var(--mvu-mid,#9ec4ac);line-height:1.4;", se.textContent = "图例：● 金点=当前位置  ● 红框=曾交锋  ○ 蓝圈=已选中  ·  单指拖动 / 双指缩放";
          const ce = g.createElement("div");
          ce.setAttribute("data-atlas-detail", "true"), ce.style.cssText = "background:var(--mvu-card,#0c1d13);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:7px 9px;font-size:11.5px;line-height:1.45;display:flex;flex-direction:column;gap:6px;";
          const z = g.createElement("div");
          z.style.cssText = "white-space:pre-wrap;";
          const ye = g.createElement("div");
          ye.style.cssText = "display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;";
          const he = de("📌 锁定", "cyan"), fe = de("✕ 移除此地标", "danger");
          ye.append(he, fe), ce.append(z, ye);
          const ve = () => {
            const _e = j(), Ye = v.selectedLoc ? _e.nodes[v.selectedLoc] : void 0;
            if (!Ye) {
              x = "", z.textContent = "点选地图节点查看地标详情（单指拖动 / 双指缩放）", ye.style.display = "none";
              return;
            }
            x && x !== Ye.name && (x = "");
            const st = ru[Ye.biome] ?? ru.landmark, Kt = [
              Ye.name === _e.currentLocation ? "当前所在" : "",
              (st == null ? void 0 : st.label) ?? "地标",
              Ye.danger === "danger" ? "⚠曾发生交锋" : "",
              Ye.locked ? "📌已锁定" : ""
            ].filter(Boolean).join(" · "), oa = Ye.summary ? `
地点笔记：${Ye.summary}` : `
地点笔记：（暂无记录）`;
            z.textContent = `◈ ${Ye.name} [${Kt}]
记录时间：${Ye.lastTime || Ye.firstTime || "未知"}${oa}`, he.textContent = Ye.locked ? "🔓 解锁地标" : "📌 锁定地标", fe.textContent = x === Ye.name ? "⚠ 再点确认移除" : "✕ 移除此地标", fe.disabled = Ye.locked, ye.style.display = "flex";
          };
          he.addEventListener("click", () => {
            v.selectedLoc && (m.dispatchAction("toggle_location_lock", {
              location: v.selectedLoc
            }), ve());
          }), fe.addEventListener("click", () => {
            const _e = v.selectedLoc;
            if (_e) {
              if (x !== _e) {
                x = _e, fe.textContent = "⚠ 再点确认移除", C(() => {
                  x === _e && (x = "", ve());
                }, 3e3);
                return;
              }
              x = "", m.dispatchAction("remove_location", { location: _e }), ae();
            }
          });
          const Ne = /* @__PURE__ */ new Map();
          let et = !1, ct = !1, it = !1, He = null, Te = 0, pt = 0, Pt = 0, Ft = 0, Pn = 0, ia = 1;
          const Ae = () => {
            const _e = [...Ne.values()];
            if (_e.length < 2) return 0;
            const Ye = _e[0], st = _e[1];
            return !Ye || !st ? 0 : Math.hypot(Ye.x - st.x, Ye.y - st.y);
          };
          I.addEventListener("pointerdown", (_e) => {
            if (Ne.set(_e.pointerId, { x: _e.clientX, y: _e.clientY }), typeof I.setPointerCapture == "function")
              try {
                I.setPointerCapture(_e.pointerId);
              } catch {
              }
            Ne.size === 1 ? (et = !0, ct = !1, it = !1, He = _e.pointerId, Te = Pt = _e.clientX, pt = Ft = _e.clientY) : Ne.size === 2 && (et = !1, ct = !0, it = !0, He = null, Pn = Math.max(10, Ae()), ia = v.zoom);
          }), I.addEventListener("pointermove", (_e) => {
            if (Ne.has(_e.pointerId)) {
              if (Ne.set(_e.pointerId, { x: _e.clientX, y: _e.clientY }), Ne.size >= 2) {
                const Ye = Ae();
                Pn > 0 && Ye > 0 && (v.zoom = Xs(ia * (Ye / Pn)), w(), ue());
                return;
              }
              !et || _e.pointerId !== He || (!ct && (Math.abs(_e.clientX - Te) > 6 || Math.abs(_e.clientY - pt) > 6) && (ct = !0), ct && (v.hasUserPanned = !0, v.camX -= (_e.clientX - Pt) / v.zoom, v.camY -= (_e.clientY - Ft) / v.zoom, Pt = _e.clientX, Ft = _e.clientY, ue()));
            }
          });
          const nn = (_e) => {
            if (Ne.delete(_e.pointerId), typeof I.releasePointerCapture == "function")
              try {
                I.releasePointerCapture(_e.pointerId);
              } catch {
              }
            if (Ne.size === 1) {
              const st = Ne.entries().next().value;
              st && (et = !0, ct = !0, He = st[0], Pt = st[1].x, Ft = st[1].y);
              return;
            }
            const Ye = !it && et && !ct && _e.type === "pointerup" && _e.pointerId === He;
            if (et = !1, He = null, Ne.size === 0 && (it = !1), Ye) {
              const st = I.getBoundingClientRect(), Kt = _e.clientX - st.left, oa = _e.clientY - st.top, an = sE(
                Kt,
                oa,
                Object.values(j().nodes),
                v,
                st.width || 300,
                st.height || 240
              );
              an && (v.selectedLoc = an.name, ve(), ue());
            }
          };
          I.addEventListener("pointerup", nn), I.addEventListener("pointercancel", nn), I.addEventListener(
            "wheel",
            (_e) => {
              _e.preventDefault(), v.zoom = Xs(v.zoom * (_e.deltaY < 0 ? 1.1 : 0.9)), w(), ue();
            },
            { passive: !1 }
          ), h && typeof h.ResizeObserver == "function" && (N = new h.ResizeObserver(() => {
            ue();
          }), N.observe(I)), ee.append(re, I, se, ce), ve(), ue();
        } else {
          const re = Object.values(ne.roster);
          if (re.length === 0) {
            const F = g.createElement("div");
            F.style.cssText = "color:var(--mvu-mid,#9ec4ac);padding:8px;font-size:11.5px;", F.textContent = "暂无已收录角色（重要人物登场并建档后将显示在此）。", ee.appendChild(F);
          } else
            for (const F of re) {
              const w = g.createElement("div");
              w.setAttribute("data-atlas-char", F.name), w.style.cssText = `background:var(--mvu-card,#0c1d13);border-left:3px solid ${F.locked ? "var(--mvu-gold,#ffcc00)" : "var(--mvu-accent,#00ff66)"};padding:8px;display:flex;flex-direction:column;gap:5px;`;
              const ie = g.createElement("div");
              ie.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;";
              const me = g.createElement("strong");
              me.style.color = "var(--mvu-gold-hi,#ffe97d)", me.textContent = `【${F.name}】触发词: ${F.keywords.join(", ")}${F.locked ? " · 📌永久保留" : ""}`;
              const T = g.createElement("div");
              T.style.cssText = "display:flex;gap:5px;";
              const I = de(F.locked ? "🔓 取消保留" : "📌 永久保留", "cyan");
              I.addEventListener("click", () => {
                m.dispatchAction("toggle_character_lock", {
                  name: F.name
                }), ae();
              });
              const se = de("✕ 移除", "danger");
              se.disabled = F.locked, se.addEventListener("click", () => {
                if (k !== F.name) {
                  k = F.name, se.textContent = "⚠ 确认移除?", C(() => {
                    k === F.name && (k = "", ae());
                  }, 3e3);
                  return;
                }
                k = "", m.dispatchAction("remove_character", { name: F.name }), ae();
              }), T.append(I, se), ie.append(me, T);
              const ce = g.createElement("div");
              if (ce.style.cssText = "white-space:pre-wrap;font-size:11.5px;line-height:1.45;", ce.textContent = F.dossier || "（暂无微雕档案）", w.append(ie, ce), F.chronicle.length > 0) {
                const z = g.createElement("div");
                z.style.cssText = "border-top:1px dashed rgba(255,204,0,0.28);padding-top:5px;color:var(--mvu-cyan,#38f2ff);font-size:11px;white-space:pre-wrap;", z.textContent = `【近期经历】
${F.chronicle.map((ye) => `- [${ye.time || "近期"}] ${ye.text}`).join(`
`)}`, w.appendChild(z);
              }
              ee.appendChild(w);
            }
          if (ne.pendingLoreKeys.length > 0) {
            const F = g.createElement("div");
            F.setAttribute("data-atlas-pending-lore", "true"), F.style.cssText = "background:var(--mvu-panel-alpha,#08150d);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:8px;color:var(--mvu-mid,#9ec4ac);font-size:11px;", F.textContent = `⏳ 暂存的角色经历（${ne.pendingLoreKeys.join("、")}）—— 待该角色正式建档后自动合并`, ee.appendChild(F);
          }
        }
      };
      Z.addEventListener("click", () => {
        y !== "map" && (y = "map", ae());
      }), Q.addEventListener("click", () => {
        y !== "roster" && (y = "roster", ae());
      });
      const G = m.subscribe(() => {
        E || ae();
      });
      ae();
      const le = () => {
        if (!E) {
          if (E = !0, O(), h)
            for (const ne of K)
              h.clearTimeout(ne);
          K.clear(), N && (N.disconnect(), N = null), G(), Ev(d), _ = null, d.replaceChildren(), f === le && (f = null);
        }
      };
      return f = le, le;
    },
    unmount() {
      f && (f(), f = null);
    }
  };
}
function Xo(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function mE(n) {
  const i = {}, o = {}, r = {}, c = {}, f = {}, d = {}, m = n.环境;
  Xo(m) && (typeof m.时间 == "string" && m.时间.trim() && (o.time = m.时间.trim(), d.time = m.时间.trim()), typeof m.地点 == "string" && m.地点.trim() && (o.location = m.地点.trim(), d.location = m.地点.trim()), typeof m.当前目标 == "string" && m.当前目标.trim() && (o.currentGoal = m.当前目标.trim()), typeof m.地点简记 == "string" && m.地点简记.trim() && (o.locationNote = m.地点简记.trim(), d.locationSummary = m.地点简记.trim()));
  const g = n.主角;
  if (Xo(g)) {
    typeof g.金钱 == "number" && Number.isFinite(g.金钱) && (i.goldSet = Math.max(0, Math.floor(g.金钱)));
    const _ = g.精力或法力 ?? g.精力 ?? g.法力;
    typeof _ == "number" && Number.isFinite(_) && (c.mpSet = Math.max(0, Math.floor(_))), typeof g.当前武器 == "string" && g.当前武器.trim() && (f.equippedWeapon = g.当前武器.trim(), c.weapon = g.当前武器.trim()), typeof g.当前防具 == "string" && g.当前防具.trim() && (f.equippedArmor = g.当前防具.trim(), c.armor = g.当前防具.trim());
    for (const [N, x] of Object.entries(g))
      N.endsWith("(底线)") && typeof x == "number" && Number.isFinite(x) && (r[N] = { current: Math.max(0, Math.round(x)) });
  }
  const h = n.道具;
  if (Xo(h)) {
    const _ = {};
    for (const [N, x] of Object.entries(h))
      typeof x == "number" && Number.isFinite(x) && x > 0 && (_[N] = Math.floor(x));
    Object.keys(_).length > 0 && (f.inventorySet = _);
  }
  const v = n.状态Buff;
  if (Xo(v)) {
    const _ = {};
    for (const [N, x] of Object.entries(v))
      typeof x == "string" && x.trim() && (_[N] = x.trim());
    Object.keys(_).length > 0 && (i.buffsSet = _);
  }
  const y = n.技能;
  if (Xo(y)) {
    const _ = {};
    for (const [N, x] of Object.entries(y))
      typeof x == "string" && x.trim() && (_[N] = x.trim());
    Object.keys(_).length > 0 && (i.skillsSet = _);
  }
  Object.keys(o).length > 0 && (i.env = o), Object.keys(r).length > 0 && (i.baselineMeters = r);
  const b = {};
  return Object.keys(i).length > 0 && (b["mvu-base"] = i), Object.keys(c).length > 0 && (b["d20-combat"] = c), Object.keys(f).length > 0 && (b["items-economy"] = f), Object.keys(d).length > 0 && (b.atlas = d), b;
}
function $i(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function gE(n) {
  const i = n.atlas;
  if (!$i(i)) return [];
  const o = [], r = i.nodes;
  if ($i(r))
    for (const f of Object.values(r)) {
      if (!$i(f) || typeof f.name != "string") continue;
      const d = f.name.trim();
      if (!d) continue;
      const m = typeof f.summary == "string" ? f.summary.trim() : "", g = typeof f.danger == "string" ? f.danger : "", h = `[LOC_DOSSIER // ${d}]`, v = `${h}
${m || "已探索地标"}${g === "danger" ? " [曾发生交锋]" : ""}`;
      o.push({
        keyTag: h,
        keys: [d],
        content: v,
        order: 50
      });
    }
  const c = i.roster;
  if ($i(c))
    for (const f of Object.values(c)) {
      if (!$i(f) || typeof f.name != "string") continue;
      const d = f.name.trim();
      if (!d) continue;
      const m = typeof f.dossier == "string" ? f.dossier.trim() : "", g = Array.isArray(f.keywords) ? f.keywords.filter((b) => typeof b == "string") : [], h = [
        d,
        ...g.map((b) => b.trim()).filter((b) => b.length > 0 && b !== d)
      ];
      let v = "";
      if (Array.isArray(f.chronicle) && f.chronicle.length > 0) {
        const b = [];
        for (const _ of f.chronicle)
          if ($i(_) && typeof _.text == "string" && _.text.trim()) {
            const N = typeof _.time == "string" && _.time.trim() ? _.time.trim() : "近期";
            b.push(`- [${N}] ${_.text.trim()}`);
          }
        b.length > 0 && (v = `
【近期经历】
${b.join(`
`)}`);
      }
      const y = `[CHAR_DOSSIER // ${d}]`;
      o.push({
        keyTag: y,
        keys: h,
        content: `${y}
${m}${v}`,
        order: 52
      });
    }
  return o;
}
var ed = { exports: {} }, Fo = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Nv;
function hE() {
  if (Nv) return Fo;
  Nv = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function o(r, c, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), c.key !== void 0 && (d = "" + c.key), "key" in c) {
      f = {};
      for (var m in c)
        m !== "key" && (f[m] = c[m]);
    } else f = c;
    return c = f.ref, {
      $$typeof: n,
      type: r,
      key: d,
      ref: c !== void 0 ? c : null,
      props: f
    };
  }
  return Fo.Fragment = i, Fo.jsx = o, Fo.jsxs = o, Fo;
}
var Tv;
function pE() {
  return Tv || (Tv = 1, ed.exports = hE()), ed.exports;
}
var S = pE(), td = { exports: {} }, Me = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Mv;
function vE() {
  if (Mv) return Me;
  Mv = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), h = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), _ = Symbol.iterator;
  function N(T) {
    return T === null || typeof T != "object" ? null : (T = _ && T[_] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var x = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, k = Object.assign, K = {};
  function E(T, I, se) {
    this.props = T, this.context = I, this.refs = K, this.updater = se || x;
  }
  E.prototype.isReactComponent = {}, E.prototype.setState = function(T, I) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, I, "setState");
  }, E.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function C() {
  }
  C.prototype = E.prototype;
  function O(T, I, se) {
    this.props = T, this.context = I, this.refs = K, this.updater = se || x;
  }
  var j = O.prototype = new C();
  j.constructor = O, k(j, E.prototype), j.isPureReactComponent = !0;
  var R = Array.isArray;
  function D() {
  }
  var q = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function Q(T, I, se) {
    var ce = se.ref;
    return {
      $$typeof: n,
      type: T,
      key: I,
      ref: ce !== void 0 ? ce : null,
      props: se
    };
  }
  function ee(T, I) {
    return Q(T.type, I, T.props);
  }
  function oe(T) {
    return typeof T == "object" && T !== null && T.$$typeof === n;
  }
  function ue(T) {
    var I = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(se) {
      return I[se];
    });
  }
  var de = /\/+/g;
  function ae(T, I) {
    return typeof T == "object" && T !== null && T.key != null ? ue("" + T.key) : I.toString(36);
  }
  function G(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(D, D) : (T.status = "pending", T.then(
          function(I) {
            T.status === "pending" && (T.status = "fulfilled", T.value = I);
          },
          function(I) {
            T.status === "pending" && (T.status = "rejected", T.reason = I);
          }
        )), T.status) {
          case "fulfilled":
            return T.value;
          case "rejected":
            throw T.reason;
        }
    }
    throw T;
  }
  function le(T, I, se, ce, z) {
    var ye = typeof T;
    (ye === "undefined" || ye === "boolean") && (T = null);
    var he = !1;
    if (T === null) he = !0;
    else
      switch (ye) {
        case "bigint":
        case "string":
        case "number":
          he = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case n:
            case i:
              he = !0;
              break;
            case v:
              return he = T._init, le(
                he(T._payload),
                I,
                se,
                ce,
                z
              );
          }
      }
    if (he)
      return z = z(T), he = ce === "" ? "." + ae(T, 0) : ce, R(z) ? (se = "", he != null && (se = he.replace(de, "$&/") + "/"), le(z, I, se, "", function(Ne) {
        return Ne;
      })) : z != null && (oe(z) && (z = ee(
        z,
        se + (z.key == null || T && T.key === z.key ? "" : ("" + z.key).replace(
          de,
          "$&/"
        ) + "/") + he
      )), I.push(z)), 1;
    he = 0;
    var fe = ce === "" ? "." : ce + ":";
    if (R(T))
      for (var ve = 0; ve < T.length; ve++)
        ce = T[ve], ye = fe + ae(ce, ve), he += le(
          ce,
          I,
          se,
          ye,
          z
        );
    else if (ve = N(T), typeof ve == "function")
      for (T = ve.call(T), ve = 0; !(ce = T.next()).done; )
        ce = ce.value, ye = fe + ae(ce, ve++), he += le(
          ce,
          I,
          se,
          ye,
          z
        );
    else if (ye === "object") {
      if (typeof T.then == "function")
        return le(
          G(T),
          I,
          se,
          ce,
          z
        );
      throw I = String(T), Error(
        "Objects are not valid as a React child (found: " + (I === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : I) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return he;
  }
  function ne(T, I, se) {
    if (T == null) return T;
    var ce = [], z = 0;
    return le(T, ce, "", "", function(ye) {
      return I.call(se, ye, z++);
    }), ce;
  }
  function re(T) {
    if (T._status === -1) {
      var I = T._result, se = I();
      se.then(
        function(ce) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ce, se.status === void 0 && (se.status = "fulfilled", se.value = ce));
        },
        function(ce) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ce, se.status === void 0 && (se.status = "rejected", se.reason = ce));
        }
      ), T._status === -1 && (T._status = 0, T._result = se);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var F = typeof reportError == "function" ? reportError : function(T) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var I = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof T == "object" && T !== null && typeof T.message == "string" ? String(T.message) : String(T),
        error: T
      });
      if (!window.dispatchEvent(I)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", T);
      return;
    }
    console.error(T);
  };
  function w(T) {
    var I = q.T, se = {};
    se.types = I !== null ? I.types : null, q.T = se;
    try {
      var ce = T(), z = q.S;
      z !== null && z(se, ce), typeof ce == "object" && ce !== null && typeof ce.then == "function" && ce.then(D, F);
    } catch (ye) {
      F(ye);
    } finally {
      I !== null && se.types !== null && (I.types = se.types), q.T = I;
    }
  }
  function ie(T) {
    var I = q.T;
    if (I !== null) {
      var se = I.types;
      se === null ? I.types = [T] : se.indexOf(T) === -1 && se.push(T);
    } else w(ie.bind(null, T));
  }
  var me = {
    map: ne,
    forEach: function(T, I, se) {
      ne(
        T,
        function() {
          I.apply(this, arguments);
        },
        se
      );
    },
    count: function(T) {
      var I = 0;
      return ne(T, function() {
        I++;
      }), I;
    },
    toArray: function(T) {
      return ne(T, function(I) {
        return I;
      }) || [];
    },
    only: function(T) {
      if (!oe(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return Me.Activity = y, Me.Children = me, Me.Component = E, Me.Fragment = o, Me.Profiler = c, Me.PureComponent = O, Me.StrictMode = r, Me.Suspense = g, Me.ViewTransition = b, Me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = q, Me.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return q.H.useMemoCache(T);
    }
  }, Me.addTransitionType = ie, Me.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, Me.cacheSignal = function() {
    return null;
  }, Me.cloneElement = function(T, I, se) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var ce = k({}, T.props), z = T.key;
    if (I != null)
      for (ye in I.key !== void 0 && (z = "" + I.key), I)
        !Z.call(I, ye) || ye === "key" || ye === "__self" || ye === "__source" || ye === "ref" && I.ref === void 0 || (ce[ye] = I[ye]);
    var ye = arguments.length - 2;
    if (ye === 1) ce.children = se;
    else if (1 < ye) {
      for (var he = Array(ye), fe = 0; fe < ye; fe++)
        he[fe] = arguments[fe + 2];
      ce.children = he;
    }
    return Q(T.type, z, ce);
  }, Me.createContext = function(T) {
    return T = {
      $$typeof: d,
      _currentValue: T,
      _currentValue2: T,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, T.Provider = T, T.Consumer = {
      $$typeof: f,
      _context: T
    }, T;
  }, Me.createElement = function(T, I, se) {
    var ce, z = {}, ye = null;
    if (I != null)
      for (ce in I.key !== void 0 && (ye = "" + I.key), I)
        Z.call(I, ce) && ce !== "key" && ce !== "__self" && ce !== "__source" && (z[ce] = I[ce]);
    var he = arguments.length - 2;
    if (he === 1) z.children = se;
    else if (1 < he) {
      for (var fe = Array(he), ve = 0; ve < he; ve++)
        fe[ve] = arguments[ve + 2];
      z.children = fe;
    }
    if (T && T.defaultProps)
      for (ce in he = T.defaultProps, he)
        z[ce] === void 0 && (z[ce] = he[ce]);
    return Q(T, ye, z);
  }, Me.createRef = function() {
    return { current: null };
  }, Me.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Me.isValidElement = oe, Me.lazy = function(T) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: T },
      _init: re
    };
  }, Me.memo = function(T, I) {
    return {
      $$typeof: h,
      type: T,
      compare: I === void 0 ? null : I
    };
  }, Me.startTransition = w, Me.unstable_useCacheRefresh = function() {
    return q.H.useCacheRefresh();
  }, Me.use = function(T) {
    return q.H.use(T);
  }, Me.useActionState = function(T, I, se) {
    return q.H.useActionState(T, I, se);
  }, Me.useCallback = function(T, I) {
    return q.H.useCallback(T, I);
  }, Me.useContext = function(T) {
    return q.H.useContext(T);
  }, Me.useDebugValue = function() {
  }, Me.useDeferredValue = function(T, I) {
    return q.H.useDeferredValue(T, I);
  }, Me.useEffect = function(T, I) {
    return q.H.useEffect(T, I);
  }, Me.useEffectEvent = function(T) {
    return q.H.useEffectEvent(T);
  }, Me.useId = function() {
    return q.H.useId();
  }, Me.useImperativeHandle = function(T, I, se) {
    return q.H.useImperativeHandle(T, I, se);
  }, Me.useInsertionEffect = function(T, I) {
    return q.H.useInsertionEffect(T, I);
  }, Me.useLayoutEffect = function(T, I) {
    return q.H.useLayoutEffect(T, I);
  }, Me.useMemo = function(T, I) {
    return q.H.useMemo(T, I);
  }, Me.useOptimistic = function(T, I) {
    return q.H.useOptimistic(T, I);
  }, Me.useReducer = function(T, I, se) {
    return q.H.useReducer(T, I, se);
  }, Me.useRef = function(T) {
    return q.H.useRef(T);
  }, Me.useState = function(T) {
    return q.H.useState(T);
  }, Me.useSyncExternalStore = function(T, I, se) {
    return q.H.useSyncExternalStore(
      T,
      I,
      se
    );
  }, Me.useTransition = function() {
    return q.H.useTransition();
  }, Me.version = "19.3.1", Me;
}
var kv;
function Id() {
  return kv || (kv = 1, td.exports = vE()), td.exports;
}
var Fe = Id();
const Fs = {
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
}, yE = [
  Fs.default,
  Fs.hd2d,
  Fs.cyber,
  Fs.parchment
];
function rr(n) {
  return n === "hd2d" || n === "cyber" || n === "parchment" || n === "default" ? n : "default";
}
const bE = /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]/, Dv = /^(?:我方状态|己方状态|友方状态|队友状态|主角状态|敌方状态)[:：]/, Ov = /^(?:(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力)|MP|SP|AC|DC)(?:[:：\s\d/（([]|$)/i, xE = /(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力|MP|SP|AC|DC)\s*[:：]?\s*-?\d+(?:\s*\/\s*\d+)?/gi;
function su(n) {
  return n.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function At(n) {
  return n.trim().replace(/^(\*\*|__|`)([\s\S]+?)\1$/, "$2").trim();
}
function SE(n) {
  return n.replace(/\s*[[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
}
function Zo(n) {
  const i = [];
  let o = "", r = 0;
  for (let f = 0; f < n.length; f++) {
    const d = n.charAt(f);
    if (d === "(" || d === "（" || d === "[" || d === "【")
      r++, o += d;
    else if (d === ")" || d === "）" || d === "]" || d === "】")
      r = Math.max(0, r - 1), o += d;
    else if ((d === "|" || d === "｜") && r === 0) {
      const m = su(o.trim());
      m && i.push(m), o = "";
    } else
      o += d;
  }
  const c = su(o.trim());
  return c && i.push(c), i;
}
function wv(n, i = "", o) {
  const r = `${n} ${i}`;
  return /大成功|暴击|CRITICAL|CRIT\b/i.test(r) ? "crit" : /大失败|CRITICAL\s*FAIL|FUMBLE/i.test(r) ? "fumble" : /失败|未通过|闪避|未命中|未破防|格挡|MISS|FAIL/i.test(r) ? "miss" : "hit";
}
function _E(n) {
  const i = n.trim();
  if (!i) return "day";
  const o = i.match(/(\d{1,2})\s*[:：]\s*\d{2}/), r = o ? Number(o[1]) : -1;
  return /夜|凌晨|午夜|深夜|子时|亥时|丑时/.test(i) || r >= 20 || r >= 0 && r < 5 ? "night" : /黄昏|傍晚|夕阳|日落|暮|酉时/.test(i) || r >= 17 && r < 20 ? "dusk" : "day";
}
function AE(n, i) {
  const o = n.replace(/\r\n?/g, `
`).split(`
`).map((R) => su(R.trim())).filter(Boolean);
  let r = !1, c = !1, f = "", d = "", m = "", g = "", h = "", v = "", y = "", b = "";
  const _ = [], N = [], x = [], k = [], K = [], E = () => x.length > 0 ? x[x.length - 1] ?? null : null, C = (R = !1) => {
    const D = E();
    if (!D || R) {
      const q = { topic: "", formula: "", result: "", effect: "" };
      return x.push(q), q;
    }
    return D;
  };
  for (const R of o)
    if (/^类型[:：]/.test(R)) {
      let D = !1, q = !1, Z = "";
      for (const Q of Zo(R)) {
        let ee;
        if (ee = Q.match(/^类型[:：]\s*(.+)$/)) {
          const oe = At(ee[1] ?? "");
          /结算/.test(oe) ? (c = !0, q = !0) : /检定|探索|事件|非战/.test(oe) && (r = !0, D = !0);
        } else (ee = Q.match(/^回合[:：]\s*(.+)$/)) ? f = At(ee[1] ?? "") : (ee = Q.match(/^先攻[:：]\s*(.+)$/)) ? d = At(ee[1] ?? "") : (ee = Q.match(/^项目[:：]\s*(.+)$/)) && (Z = At(ee[1] ?? ""), m || (m = Z));
      }
      if (D || Z && !q && !c) {
        const Q = E(), ee = C(
          !!(Q && (Q.formula || Q.result || Q.effect || Q.topic))
        );
        Z && (ee.topic = Z);
      }
    } else if (/^项目[:：]/.test(R)) {
      const D = At(R.replace(/^项目[:：]\s*/, ""));
      if (m || (m = D), !c) {
        r = !0;
        const q = E(), Z = C(
          !!(q && (q.formula || q.result || q.effect || q.topic))
        );
        Z.topic = D;
      }
    } else if (/^变动[:：]/.test(R)) {
      const D = At(R.replace(/^变动[:：]\s*/, ""));
      D && k.push(D), !r && _.length === 0 && !f && (c = !0);
    } else if (/^规则[:：]/.test(R)) {
      const D = At(R.replace(/^规则[:：]\s*/, ""));
      D && K.push(D);
    } else if (/^基线[:：]/.test(R)) {
      const D = At(R.replace(/^基线[:：]\s*/, ""));
      D && (g = g ? `${g}；${D}` : D);
    } else if (/^结算[:：]/.test(R)) {
      const D = At(R.replace(/^结算[:：]\s*/, ""));
      D && (h = h ? `${h} | ${D}` : D);
    } else if (bE.test(R)) {
      const D = /^敌方/.test(R), q = /^(?:友方|队友)/.test(R);
      let Z = "", Q = "", ee = "", oe = "";
      for (const ue of Zo(R)) {
        let de;
        (de = ue.match(
          /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]\s*(.+)$/
        )) ? Z = At(de[1] ?? "") : (de = ue.match(/^检定[:：]\s*(.+)$/)) ? Q = At(de[1] ?? "") : (de = ue.match(/^结果[:：]\s*(.+)$/)) ? ee = At(de[1] ?? "") : (de = ue.match(/^伤害[:：]\s*(.+)$/)) && (oe = At(de[1] ?? ""));
      }
      (Z || Q || ee || oe) && _.push({
        side: D ? "foe" : "ally",
        isCompanion: q,
        move: Z,
        roll: Q,
        result: ee,
        dmg: oe,
        outcome: wv(ee, Q)
      });
    } else if (Dv.test(R)) {
      const D = /^敌方/.test(R) ? "foe" : "ally", q = R.replace(Dv, "").trim(), Z = Zo(q), Q = (ue) => {
        const de = ue.replace(/\*\*|__|`/g, "").trim();
        return !de || Ov.test(de) ? !1 : /HP[:：]?\s*-?\d+\s*\/\s*\d+/i.test(de) || /[^\s|｜[\]]+\s*\[[^\]]+\]/.test(de);
      }, ee = [];
      for (const ue of Z)
        ee.length > 0 && !Q(ue) ? ee[ee.length - 1] = `${ee[ee.length - 1]} | ${ue}` : ee.push(ue);
      const oe = ee.length > 1 && ee.every(Q) ? ee : [q];
      for (const ue of oe) {
        const de = ue.replace(/\*\*|__|`/g, "").trim(), ae = de.match(/HP[:：]?\s*(-?\d+)\s*\/\s*(\d+)/i), G = de.match(/\[([^\]]+)\]/), le = de.replace(/HP[:：]?\s*-?\d+\s*\/\s*\d+/i, "").replace(/\[[^\]]+\]/g, "").split(/[|｜]+/).map((w) => w.replace(/\s+/g, " ").trim()).filter(Boolean), ne = le.join(" · ") || (D === "foe" ? "敌方" : "主角"), F = (le.find((w) => !Ov.test(w)) ?? le[0] ?? "").replace(xE, "").replace(/\s+/g, " ").trim() || (D === "foe" ? "敌方" : "主角");
        N.push({
          side: D,
          name: ne,
          actorName: F,
          hp: ae ? Number(ae[1]) : null,
          maxHp: ae ? Number(ae[2]) : null,
          tag: G != null && G[1] ? G[1].trim() : ""
        });
      }
    } else if (/^公式[:：]/.test(R)) {
      r = !0;
      const D = E(), q = C(!!(D && (D.formula || D.result)));
      for (const Z of Zo(R)) {
        let Q;
        (Q = Z.match(/^公式[:：]\s*(.+)$/)) ? (q.formula = At(Q[1] ?? ""), v = q.formula) : (Q = Z.match(/^结果[:：]\s*(.+)$/)) ? (q.result = At(Q[1] ?? ""), y = q.result) : (Q = Z.match(/^项目[:：]\s*(.+)$/)) && (q.topic = At(Q[1] ?? ""), m || (m = q.topic));
      }
    } else if (/^效果[:：]/.test(R)) {
      const D = At(R.replace(/^效果[:：]\s*/, ""));
      if (b = D, r || E()) {
        const q = C(!1);
        q.effect = q.effect ? `${q.effect}；${D}` : D;
      }
    }
  const O = x.filter((R) => R.formula || R.result || R.effect).map((R) => ({
    topic: R.topic,
    formula: R.formula,
    result: R.result,
    effect: R.effect,
    outcome: wv(R.result, R.formula)
  }));
  return {
    mode: c && !r && _.length === 0 ? "settlement" : r && _.length === 0 ? "check" : "combat",
    isCheck: r,
    isSettlement: c,
    round: f,
    init: d,
    topic: m,
    actions: _,
    statuses: N,
    checks: O,
    changes: k,
    rules: K,
    baseline: g,
    settlement: h,
    formula: v,
    result: y,
    effect: b,
    rawLines: o
  };
}
function EE(n) {
  const i = n.replace(/\r\n?/g, `
`).split(`
`).map((h) => su(h.trim())).filter(Boolean);
  let o = "未知角色", r = "未知角色", c = "中立", f = "", d = "", m = [];
  const g = [];
  for (const h of i) {
    let v;
    if (v = h.match(/^目标[:：]\s*(.+)$/)) {
      o = (v[1] ?? "").replace(/\*\*|__|`/g, "").trim() || "未知角色";
      const y = [...o.matchAll(/[[【（(]([^\]】）)]+)[\]】）)]/g)].map((N) => (N[1] ?? "").trim()).filter(Boolean), b = SE(o);
      b ? r = b : r = y.filter((x) => !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(x))[0] ?? (o.replace(/[[【（(\]】）)]/g, "").trim() || o);
      const _ = y.find((N) => /友方|敌方|敌对|中立|首领|反派|BOSS/i.test(N)) ?? (y.length > 0 ? y[y.length - 1] ?? "" : "");
      _ && (c = _);
    } else (v = h.match(/^职业[:：]\s*(.+)$/)) ? f = At(v[1] ?? "") : (v = h.match(/^面板[:：]\s*(.+)$/)) ? d = At(v[1] ?? "") : (v = h.match(/^触发词[:：]\s*(.+)$/)) ? m = (v[1] ?? "").replace(/\*\*|__|`/g, "").split(/[,，、/|;；]+/).map((y) => y.trim()).filter(Boolean) : (v = h.match(/^([^:：]{2,8})[:：]\s*(.+)$/)) ? g.push({
      key: (v[1] ?? "").trim(),
      value: At(v[2] ?? "")
    }) : g.push({ key: "档案", value: h });
  }
  return {
    target: o,
    coreName: r,
    camp: c,
    isEnemy: /敌方|敌对|首领|反派|BOSS/i.test(c),
    role: f,
    panel: d,
    keywords: m,
    details: g
  };
}
function CE(n) {
  const i = n.replace(/\r?\n/g, " ").replace(/^\s*⏱\s*/, "").trim(), o = Zo(i), r = o[0] ?? i, c = o[1] ?? "", f = o.slice(2);
  return {
    raw: i,
    time: r,
    location: c,
    extras: f,
    atmosphere: _E(r || i)
  };
}
function NE(n) {
  const i = n.replace(/\r\n?/g, `
`).split(`
`).map((c) => c.trim()).filter(Boolean), o = i[0] ?? "", r = o.length > 42 ? `${o.slice(0, 42)}…` : o;
  return {
    raw: n.trim(),
    lines: i,
    summary: r
  };
}
function TE(n) {
  const i = [], o = /(?:^|\n)```[^\n]*\n[\s\S]*?(?:\n```(?=\s*(?:\n|$))|$)/g;
  let r;
  for (; (r = o.exec(n)) !== null; )
    i.push({ start: r.index, end: r.index + r[0].length });
  return i;
}
function ME(n, i) {
  for (const o of i)
    if (n >= o.start && n < o.end) return !0;
  return !1;
}
const X0 = /* @__PURE__ */ new Set(["fight", "character", "time", "director_notes"]), kE = /^[a-z][a-z0-9_-]{0,31}$/i;
function DE(n) {
  if (!n || n.length === 0) return [];
  const i = /* @__PURE__ */ new Set(), o = [];
  for (const r of n) {
    const c = r.trim().toLowerCase();
    !c || X0.has(c) || !kE.test(c) || i.has(c) || (i.add(c), o.push(c));
  }
  return o;
}
function OE(n, i, o) {
  const r = n.slice(i);
  if (o === "time") {
    const f = r.search(/\r?\n/);
    return f === -1 ? n.length : i + f;
  }
  const c = r.search(/\r?\n\s*\r?\n|\r?\n<\/?[a-zA-Z][\w-]*\b/);
  return c === -1 ? n.length : i + c;
}
const wE = /<(fight|character|time|director_notes)(?:\s[^>]*)?>/gi;
function RE(n, i, o) {
  const r = n.replace(/\r\n?/g, `
`);
  if (!r) return [];
  const c = DE(i), f = new Set(c), d = c.length > 0 ? new RegExp(
    `<((?:fight|character|time|director_notes|${c.join("|")}))(?:\\s[^>]*)?>`,
    "gi"
  ) : wE, m = TE(r), g = [];
  let h = 0;
  d.lastIndex = 0;
  let v;
  for (; (v = d.exec(r)) !== null; ) {
    const b = v.index;
    if (b < h || ME(b, m))
      continue;
    const _ = (v[1] ?? "").toLowerCase(), N = X0.has(_), x = !N && f.has(_);
    if (!N && !x)
      continue;
    const k = _, K = b + v[0].length, E = new RegExp(`</${k}\\s*>`, "gi"), C = new RegExp(`<${k}(?:\\s[^>]*)?>`, "gi");
    E.lastIndex = K, C.lastIndex = K;
    const O = E.exec(r), j = C.exec(r);
    let R, D, q = !1;
    if (O && (!j || O.index < j.index))
      R = r.slice(K, O.index).trim(), D = O.index + O[0].length;
    else {
      const Q = OE(r, K, k);
      R = r.slice(K, Q).trim(), D = Q, q = !0;
    }
    const Z = r.slice(h, b);
    Z.trim().length > 0 && g.push({ kind: "markdown", text: Z }), k === "fight" ? g.push({
      kind: "fight",
      raw: R,
      parsed: AE(R),
      unclosed: q
    }) : k === "character" ? g.push({
      kind: "character",
      raw: R,
      parsed: EE(R),
      unclosed: q
    }) : k === "time" ? g.push({
      kind: "time",
      raw: R,
      parsed: CE(R),
      unclosed: q
    }) : k === "director_notes" ? g.push({
      kind: "director_notes",
      raw: R,
      parsed: NE(R),
      unclosed: q
    }) : g.push({
      kind: "custom",
      tagName: k,
      raw: R,
      unclosed: q
    }), h = D, d.lastIndex = h;
  }
  const y = r.slice(h);
  return y.trim().length > 0 && g.push({ kind: "markdown", text: y }), g;
}
function jE(n, i) {
  return !Number.isFinite(n) || !Number.isFinite(i) || i <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(n / i * 100)));
}
function Rv(n) {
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
function UE(n) {
  switch (n) {
    case "night":
      return "🌙";
    case "dusk":
      return "🌇";
    case "day":
      return "☀";
  }
}
function zE(n) {
  const [i, o] = Fe.useState(!n.defaultFolded), r = n.data, c = r.mode === "settlement" ? `结算 · ${r.topic || "重要变动"}` : r.mode === "check" ? `检定 · ${r.topic || "技能判定"}` : `战斗 · ${r.round || "交锋"}`;
  if (!i)
    return /* @__PURE__ */ S.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-tag-folded",
        "data-mvu-card": "fight",
        "data-mvu-fight-mode": r.mode,
        onClick: () => o(!0),
        children: [
          /* @__PURE__ */ S.jsxs("span", { children: [
            "▸ ",
            r.mode === "settlement" ? "✦" : "⚔",
            " ",
            c,
            "（点击展开）"
          ] }),
          /* @__PURE__ */ S.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-gold", children: "展开" })
        ]
      }
    );
  const f = r.mode === "settlement" ? "SETTLEMENT" : r.init ? r.init : r.mode === "check" ? "CHECK" : "COMBAT", d = r.mode === "settlement" || r.init ? "mvu-tag-pill mvu-tag-pill-gold" : r.mode === "check" ? "mvu-tag-pill mvu-tag-pill-accent" : "mvu-tag-pill mvu-tag-pill-crimson", m = r.mode === "settlement" ? r.changes.length > 0 || r.rules.length > 0 || !!r.effect || !!r.settlement : r.mode === "check" ? r.checks.length > 0 || r.rules.length > 0 || !!r.formula || !!r.result || !!r.effect : r.actions.length > 0 || r.statuses.length > 0 || !!r.effect || !!r.settlement || !!r.baseline, g = r.checks.length > 0 ? r.checks : r.formula || r.result || r.effect ? [
    {
      topic: r.topic,
      formula: r.formula,
      result: r.result,
      effect: r.effect,
      outcome: "hit"
    }
  ] : [];
  return /* @__PURE__ */ S.jsx(
    "div",
    {
      className: `mvu-tag-frame${r.mode === "combat" ? " mvu-tag-frame-war" : ""}`,
      "data-mvu-card": "fight",
      "data-mvu-fight-mode": r.mode,
      children: /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-shell", children: [
        /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-head", children: [
          /* @__PURE__ */ S.jsxs("span", { className: "mvu-tag-title", children: [
            /* @__PURE__ */ S.jsx("span", { className: "mvu-tag-gem" }),
            /* @__PURE__ */ S.jsx("span", { children: c })
          ] }),
          /* @__PURE__ */ S.jsx("span", { className: d, children: f })
        ] }),
        /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-body", children: [
          r.mode === "settlement" ? /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
            r.changes.map((h, v) => /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ S.jsx("span", { children: "▸ 变动" }) }),
              /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: h })
            ] }, `ch-${v}`)),
            r.rules.map((h, v) => /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ S.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: h })
            ] }, `rl-${v}`)),
            r.effect ? /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: r.effect }) }) : null,
            r.settlement ? /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ S.jsx("span", { children: "▸ 结算" }) }),
              /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: r.settlement })
            ] }) : null
          ] }) : r.mode === "check" ? /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
            g.map((h, v) => /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-check-group", children: [
              h.formula || h.result ? /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-row", children: [
                /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-row-top", children: [
                  /* @__PURE__ */ S.jsx("span", { children: h.topic || (g.length > 1 ? `检定 #${v + 1}` : r.topic || "检定算式") }),
                  /* @__PURE__ */ S.jsx("span", { className: Rv(h.outcome), children: h.result || "结算" })
                ] }),
                h.formula ? /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: h.formula }) : null
              ] }) : null,
              h.effect ? /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: h.effect }) }) : null
            ] }, `ck-${v}`)),
            r.rules.map((h, v) => /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ S.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: h })
            ] }, `crl-${v}`))
          ] }) : /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
            r.actions.map((h, v) => /* @__PURE__ */ S.jsxs(
              "div",
              {
                className: `mvu-tag-row${h.side === "foe" ? " mvu-tag-row-foe" : ""}`,
                children: [
                  /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-row-top", children: [
                    /* @__PURE__ */ S.jsxs("span", { children: [
                      h.side === "foe" ? "▪ 敌: " : h.isCompanion ? "▸ 友: " : "▸ 我: ",
                      h.move || "行动"
                    ] }),
                    h.result || h.dmg ? /* @__PURE__ */ S.jsx(
                      "span",
                      {
                        className: h.side === "foe" ? "mvu-tag-pill mvu-tag-pill-crimson" : Rv(h.outcome),
                        children: `${h.result}${h.dmg ? ` ${h.dmg}` : ""}`.trim()
                      }
                    ) : null
                  ] }),
                  h.roll ? /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: h.roll }) : null
                ]
              },
              `act-${v}`
            )),
            r.statuses.map((h, v) => {
              const y = h.hp !== null && h.maxHp !== null ? jE(h.hp, h.maxHp) : 100, b = h.side === "foe" || y <= 30 ? "mvu-tag-fill mvu-tag-fill-foe" : y <= 60 ? "mvu-tag-fill mvu-tag-fill-mid" : "mvu-tag-fill", _ = `${h.hp !== null && h.maxHp !== null ? `HP ${h.hp}/${h.maxHp}` : ""}${h.tag ? ` [${h.tag}]` : ""}`.trim() || "状态";
              return /* @__PURE__ */ S.jsxs(
                "div",
                {
                  className: `mvu-tag-row${h.side === "foe" ? " mvu-tag-row-foe" : ""}`,
                  children: [
                    /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-row-top", children: [
                      /* @__PURE__ */ S.jsx("span", { children: h.name }),
                      /* @__PURE__ */ S.jsx(
                        "span",
                        {
                          className: `mvu-tag-pill ${h.side === "foe" ? "mvu-tag-pill-crimson" : "mvu-tag-pill-accent"}`,
                          children: _
                        }
                      )
                    ] }),
                    h.hp !== null && h.maxHp !== null ? /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-track", children: /* @__PURE__ */ S.jsx("div", { className: b, style: { width: `${y}%` } }) }) : null
                  ]
                },
                `st-${v}`
              );
            }),
            r.effect ? /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: r.effect }) }) : null,
            r.settlement ? /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ S.jsx("span", { children: "▸ 结算" }) }),
              /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: r.settlement })
            ] }) : null,
            r.baseline ? /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-row mvu-tag-row-muted", children: [
              /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ S.jsx("span", { children: "▸ 基线" }) }),
              /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: r.baseline })
            ] }) : null
          ] }),
          !m && r.rawLines.length > 0 ? r.rawLines.map((h, v) => /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-row", children: /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: h }) }, `raw-${v}`)) : null
        ] })
      ] })
    }
  );
}
function $E(n) {
  const i = n.data;
  return /* @__PURE__ */ S.jsx(
    "div",
    {
      className: `mvu-tag-frame${i.isEnemy ? " mvu-tag-frame-war" : ""}`,
      "data-mvu-card": "character",
      "data-mvu-char-camp": i.camp,
      children: /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-shell", children: [
        /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-head", children: [
          /* @__PURE__ */ S.jsxs("span", { className: "mvu-tag-title", children: [
            /* @__PURE__ */ S.jsx("span", { className: "mvu-tag-gem" }),
            /* @__PURE__ */ S.jsxs("span", { children: [
              "◈ ",
              i.target
            ] })
          ] }),
          /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-pills", children: [
            /* @__PURE__ */ S.jsx(
              "span",
              {
                className: `mvu-tag-pill ${i.isEnemy ? "mvu-tag-pill-crimson" : "mvu-tag-pill-accent"}`,
                children: i.camp
              }
            ),
            n.onSaveCharacter ? /* @__PURE__ */ S.jsx(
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
        /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-body", children: [
          i.role || i.panel ? /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-pills", children: [
            i.role ? /* @__PURE__ */ S.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-gold", children: i.role }) : null,
            i.panel ? /* @__PURE__ */ S.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-cyan", children: i.panel }) : null
          ] }) : null,
          i.keywords.length > 0 ? /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-pills", children: i.keywords.map((o, r) => /* @__PURE__ */ S.jsxs("span", { className: "mvu-tag-pill", children: [
            "#",
            o
          ] }, `kw-${r}`)) }) : null,
          i.details.map((o, r) => /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-row", children: [
            /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ S.jsxs("span", { children: [
              "▸ ",
              o.key
            ] }) }),
            /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: o.value })
          ] }, `det-${r}`))
        ] })
      ] })
    }
  );
}
function LE(n) {
  const i = n.data;
  return /* @__PURE__ */ S.jsxs(
    "div",
    {
      className: `mvu-time-slate mvu-time-atmo-${i.atmosphere}`,
      "data-mvu-card": "time",
      "data-mvu-atmo": i.atmosphere,
      children: [
        /* @__PURE__ */ S.jsx("span", { className: "mvu-time-icon", "aria-hidden": "true", children: UE(i.atmosphere) }),
        /* @__PURE__ */ S.jsx("span", { className: "mvu-time-main", children: i.time || i.raw }),
        i.location ? /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
          /* @__PURE__ */ S.jsx("span", { className: "mvu-time-sep", children: "|" }),
          /* @__PURE__ */ S.jsx("span", { className: "mvu-time-loc", children: i.location })
        ] }) : null,
        i.extras.map((o, r) => /* @__PURE__ */ S.jsx("span", { className: "mvu-tag-pill", children: o }, `ex-${r}`))
      ]
    }
  );
}
function BE(n) {
  return /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-frame", "data-mvu-card": "custom", "data-mvu-custom-tag": n.tagName, children: /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-shell", children: [
    /* @__PURE__ */ S.jsxs("div", { className: "mvu-tag-head", children: [
      /* @__PURE__ */ S.jsxs("span", { className: "mvu-tag-title", children: [
        /* @__PURE__ */ S.jsx("span", { className: "mvu-tag-gem" }),
        /* @__PURE__ */ S.jsx("span", { children: n.title ?? n.tagName })
      ] }),
      /* @__PURE__ */ S.jsx("span", { className: "mvu-tag-pill", children: n.errorReason ? "FALLBACK" : n.tagName.toUpperCase() })
    ] }),
    /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-body", children: /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-row", children: /* @__PURE__ */ S.jsx("div", { className: "mvu-tag-sub", children: n.raw }) }) })
  ] }) });
}
function HE(n, i) {
  return !Number.isFinite(n) || !Number.isFinite(i) || i <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(n / i * 100)));
}
function IE(n) {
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
function PE(n, i) {
  return n === "danger" ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : n === "warning" ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : n === "primary" ? "mvu-dpanel-fill mvu-dpanel-fill-primary" : i <= 25 ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : i <= 55 ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : "mvu-dpanel-fill";
}
function jv(n) {
  const i = n.pendingConfirmKey === n.actionKey, o = IE(n.action.tone), r = n.compact ? "mvu-btn mvu-touch-btn mvu-btn-compact" : "mvu-btn mvu-touch-btn", c = () => {
    if (!n.action.disabled) {
      if (n.action.confirmText && !i) {
        n.onRequestConfirm(n.actionKey);
        return;
      }
      n.onRequestConfirm(null), n.onExecute(n.action);
    }
  };
  return /* @__PURE__ */ S.jsxs("span", { className: "mvu-dpanel-action-wrap", children: [
    /* @__PURE__ */ S.jsx(
      "button",
      {
        type: "button",
        className: `${r}${o ? ` ${o}` : ""}`,
        disabled: !!n.action.disabled,
        "data-mvu-panel-action": `${n.pluginId}:${n.action.actionType}`,
        onClick: c,
        children: i ? `确认：${n.action.confirmText}` : n.action.label
      }
    ),
    i ? /* @__PURE__ */ S.jsx(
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
function qE(n) {
  const [i, o] = Fe.useState(null), [r, c] = Fe.useState(
    null
  ), f = (m) => {
    if (!n.onDispatchAction) {
      c({ ok: !1, text: "当前宿主未接入动作派发通道" });
      return;
    }
    try {
      const g = n.onDispatchAction(n.spec.pluginId, m.actionType, m.params);
      g && !g.ok ? c({ ok: !1, text: g.reason || "操作被规则拒绝" }) : c(null);
    } catch (g) {
      c({
        ok: !1,
        text: g instanceof Error ? g.message : "操作执行异常"
      });
    }
  }, d = (m, g, h) => {
    const v = `${g}-w-${h}`;
    switch (m.kind) {
      case "stat_bar": {
        const y = HE(m.value, m.max), b = m.unit ? ` ${m.unit}` : "";
        return /* @__PURE__ */ S.jsxs("div", { className: "mvu-dpanel-stat", "data-mvu-widget": "stat_bar", children: [
          /* @__PURE__ */ S.jsxs("div", { className: "mvu-dpanel-row", children: [
            /* @__PURE__ */ S.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
            /* @__PURE__ */ S.jsxs("span", { className: "mvu-dpanel-value", children: [
              m.value,
              "/",
              m.max,
              b
            ] })
          ] }),
          /* @__PURE__ */ S.jsx("div", { className: "mvu-dpanel-track", children: /* @__PURE__ */ S.jsx("div", { className: PE(m.tone, y), style: { width: `${y}%` } }) })
        ] }, v);
      }
      case "key_value":
        return /* @__PURE__ */ S.jsxs("div", { className: "mvu-dpanel-kv", "data-mvu-widget": "key_value", children: [
          /* @__PURE__ */ S.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
          /* @__PURE__ */ S.jsx("span", { className: "mvu-dpanel-value", children: m.value })
        ] }, v);
      case "tag_list":
        return /* @__PURE__ */ S.jsxs("div", { className: "mvu-dpanel-tags", "data-mvu-widget": "tag_list", children: [
          m.label ? /* @__PURE__ */ S.jsx("div", { className: "mvu-dpanel-label", children: m.label }) : null,
          /* @__PURE__ */ S.jsx("div", { className: "mvu-dpanel-tag-row", children: m.tags.length === 0 ? /* @__PURE__ */ S.jsx("span", { className: "mvu-drawer-meta", children: "（无）" }) : m.tags.map((y, b) => /* @__PURE__ */ S.jsx("span", { className: "mvu-chip", children: y }, `${v}-t-${b}`)) })
        ] }, v);
      case "text":
        return /* @__PURE__ */ S.jsx("p", { className: "mvu-dpanel-text", "data-mvu-widget": "text", children: m.content }, v);
      case "action_row":
        return /* @__PURE__ */ S.jsx("div", { className: "mvu-dpanel-actions", "data-mvu-widget": "action_row", children: m.actions.map((y, b) => /* @__PURE__ */ S.jsx(
          jv,
          {
            pluginId: n.spec.pluginId,
            action: y,
            actionKey: `${v}-a-${b}`,
            pendingConfirmKey: i,
            onRequestConfirm: o,
            onExecute: f
          },
          `${v}-a-${b}`
        )) }, v);
      case "item_list":
        return /* @__PURE__ */ S.jsxs("div", { className: "mvu-dpanel-list", "data-mvu-widget": "item_list", children: [
          m.title ? /* @__PURE__ */ S.jsx("div", { className: "mvu-dpanel-label", children: m.title }) : null,
          m.items.length === 0 ? /* @__PURE__ */ S.jsx("div", { className: "mvu-drawer-meta", children: "（暂无条目）" }) : m.items.map((y) => /* @__PURE__ */ S.jsxs("div", { className: "mvu-dpanel-list-item", children: [
            /* @__PURE__ */ S.jsxs("div", { className: "mvu-dpanel-list-info", children: [
              /* @__PURE__ */ S.jsx("span", { className: "mvu-dpanel-item-name", children: y.label }),
              y.detail ? /* @__PURE__ */ S.jsx("span", { className: "mvu-dpanel-item-detail", children: y.detail }) : null
            ] }),
            y.action ? /* @__PURE__ */ S.jsx(
              jv,
              {
                pluginId: n.spec.pluginId,
                action: y.action,
                actionKey: `${v}-item-${y.id}`,
                pendingConfirmKey: i,
                onRequestConfirm: o,
                onExecute: f,
                compact: !0
              }
            ) : null
          ] }, y.id))
        ] }, v);
      case "divider":
        return /* @__PURE__ */ S.jsx("hr", { className: "mvu-dpanel-divider", "data-mvu-widget": "divider" }, v);
    }
  };
  return /* @__PURE__ */ S.jsxs(
    "section",
    {
      className: "mvu-dpanel",
      "data-mvu-panel": n.spec.panelId,
      "data-mvu-panel-plugin": n.spec.pluginId,
      children: [
        /* @__PURE__ */ S.jsxs("header", { className: "mvu-dpanel-head", children: [
          /* @__PURE__ */ S.jsxs("div", { className: "mvu-dpanel-titles", children: [
            /* @__PURE__ */ S.jsx("h4", { className: "mvu-dpanel-title", children: n.spec.title }),
            n.spec.subtitle ? /* @__PURE__ */ S.jsx("p", { className: "mvu-dpanel-subtitle", children: n.spec.subtitle }) : null
          ] }),
          n.spec.badge ? /* @__PURE__ */ S.jsx("span", { className: "mvu-pill mvu-pill-info", children: n.spec.badge }) : null
        ] }),
        r ? /* @__PURE__ */ S.jsx(
          "div",
          {
            className: `mvu-dpanel-feedback ${r.ok ? "mvu-pill-positive" : "mvu-pill-critical"}`,
            "data-mvu-panel-feedback": "true",
            children: r.text
          }
        ) : null,
        /* @__PURE__ */ S.jsx("div", { className: "mvu-dpanel-body", children: n.spec.sections.map((m) => /* @__PURE__ */ S.jsxs("div", { className: "mvu-dpanel-section", "data-mvu-panel-section": m.id, children: [
          m.title ? /* @__PURE__ */ S.jsx("div", { className: "mvu-dpanel-sec-title", children: m.title }) : null,
          m.widgets.map((g, h) => d(g, m.id, h))
        ] }, m.id)) })
      ]
    }
  );
}
function VE(n) {
  return [...n].sort(
    (i, o) => (i.order ?? 100) - (o.order ?? 100) || i.panelId.localeCompare(o.panelId)
  );
}
function GE(n) {
  const i = VE(n.panels);
  return i.length === 0 ? /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-empty", children: n.emptyText ?? "当前无可用声明式操作面板" }) : /* @__PURE__ */ S.jsx("div", { className: "mvu-dpanel-stack", children: i.map((o) => /* @__PURE__ */ S.jsx(
    qE,
    {
      spec: o,
      ...n.onDispatchAction ? { onDispatchAction: n.onDispatchAction } : {}
    },
    `${o.pluginId}:${o.panelId}`
  )) });
}
function YE(n = []) {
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
function XE(n) {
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
function bd(n) {
  const i = Fe.useRef(null), [o, r] = Fe.useState(null);
  return Fe.useEffect(() => {
    const c = i.current;
    if (!c) return;
    r(null);
    const f = n.renderer.socketVersion ?? 1;
    if (f !== 1) {
      r(`不支持的视图插座版本: v${String(f)}`);
      return;
    }
    let d;
    try {
      const m = n.renderer.mount(c, n.bridge);
      typeof m == "function" && (d = m);
    } catch (m) {
      r(m instanceof Error ? m.message : "自定义视图挂载失败");
    }
    return () => {
      if (typeof d == "function")
        try {
          d();
        } catch {
        }
      if (typeof n.renderer.unmount == "function")
        try {
          n.renderer.unmount();
        } catch {
        }
      c.replaceChildren();
    };
  }, [n.renderer, n.bridge]), /* @__PURE__ */ S.jsxs(
    "div",
    {
      className: `mvu-cview-host mvu-cview-slot-${n.renderer.slot}${n.className ? ` ${n.className}` : ""}`,
      "data-mvu-custom-view": n.renderer.id,
      "data-mvu-custom-view-slot": n.renderer.slot,
      "data-mvu-custom-view-plugin": n.renderer.pluginId,
      children: [
        o ? /* @__PURE__ */ S.jsxs("div", { className: "mvu-cview-error", "data-mvu-custom-view-error": "true", children: [
          "视图「",
          n.renderer.title,
          "」异常：",
          o
        ] }) : null,
        /* @__PURE__ */ S.jsx("div", { ref: i, className: "mvu-cview-mount" })
      ]
    }
  );
}
function FE(n) {
  var f;
  const [i, o] = Fe.useState(!1), r = n.stagedDraft;
  if (!r || r.pendingFacts.length === 0)
    return null;
  const c = r.pendingFacts.length;
  return /* @__PURE__ */ S.jsxs(
    "section",
    {
      className: "mvu-staged-bar",
      "data-mvu-staged-draft": "true",
      "aria-label": "待提交本地操作暂存条",
      children: [
        /* @__PURE__ */ S.jsxs("div", { className: "mvu-staged-row", children: [
          /* @__PURE__ */ S.jsxs(
            "button",
            {
              type: "button",
              className: "mvu-staged-summary-btn",
              "data-mvu-staged-toggle": "true",
              onClick: () => o((d) => !d),
              children: [
                /* @__PURE__ */ S.jsxs("span", { className: "mvu-pill mvu-pill-warning", children: [
                  "暂存 ",
                  c
                ] }),
                /* @__PURE__ */ S.jsx("span", { className: "mvu-staged-summary-text", children: ((f = r.pendingFacts[c - 1]) == null ? void 0 : f.summary) ?? "待随下回合提交的确定性操作" }),
                /* @__PURE__ */ S.jsx("span", { className: "mvu-drawer-meta", children: i ? "收起 ▴" : "详情 ▾" })
              ]
            }
          ),
          n.onDiscard ? /* @__PURE__ */ S.jsx(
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
        i ? /* @__PURE__ */ S.jsx("ul", { className: "mvu-staged-list", "data-mvu-staged-list": "true", children: r.pendingFacts.map((d) => /* @__PURE__ */ S.jsxs("li", { className: "mvu-staged-item", children: [
          /* @__PURE__ */ S.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: d.pluginId }),
          /* @__PURE__ */ S.jsx("span", { className: "mvu-staged-item-text", children: d.summary })
        ] }, d.factId)) }) : null
      ]
    }
  );
}
function KE(n) {
  const i = n.cues ?? [], o = n.summary.split("|").map((r) => r.trim()).filter((r) => r.length > 0);
  return /* @__PURE__ */ S.jsxs("section", { className: "mvu-stage", "data-mvu-stage": "true", "aria-label": "Neutral Card Stage", children: [
    /* @__PURE__ */ S.jsxs("div", { className: "mvu-stage-row", children: [
      /* @__PURE__ */ S.jsx("span", { className: "mvu-stage-label", children: "NeutralCardStage" }),
      n.budgetWarning ? /* @__PURE__ */ S.jsx("span", { className: "mvu-pill mvu-pill-warning", "data-mvu-budget-warn": "true", children: "快照体积预警 (>8KB)" }) : null,
      n.walNotice ? /* @__PURE__ */ S.jsx("span", { className: "mvu-pill mvu-pill-info", "data-mvu-wal-notice": "true", children: n.walNotice }) : null
    ] }),
    /* @__PURE__ */ S.jsx("div", { className: "mvu-stage-chips", children: o.length > 0 ? o.map((r, c) => /* @__PURE__ */ S.jsx("span", { className: "mvu-chip", children: r }, `chip-${c}`)) : /* @__PURE__ */ S.jsx("span", { className: "mvu-chip", children: n.summary || "等待状态同步…" }) }),
    i.length > 0 ? /* @__PURE__ */ S.jsx("div", { className: "mvu-cue-row", "data-mvu-cues": "true", children: i.slice(0, 4).map((r, c) => /* @__PURE__ */ S.jsx("span", { className: `mvu-pill mvu-pill-${r.tone}`, children: r.tags && r.tags.length > 0 ? r.tags.join("/") : r.type }, `cue-${c}`)) }) : null
  ] });
}
const nd = {
  slot1_head: "槽位1 · 宪章前导",
  slot2_after_dsl: "槽位2 · 法典后置",
  slot3_before_scene: "槽位3 · 剧情前导",
  slot4_tail: "槽位4 · 尾部强锁"
};
function QE(n) {
  if (n)
    return n === "views" ? "theater" : n === "diagnostics" ? "subapi" : n;
}
function ZE(n) {
  switch (n) {
    case "hub":
      return "主世界";
    case "realm":
      return "副本域";
    case "global":
      return "全局";
  }
}
function JE(n) {
  switch (n) {
    case "subapi":
      return "副API抽取";
    case "hybrid":
      return "混合";
    case "none":
      return "0-Token纯程序";
  }
}
function Uv(n) {
  return n.pluginId === "atlas" || n.id.toLowerCase().includes("atlas");
}
function WE(n) {
  var le, ne, re, F;
  const i = (((le = n.declarativePanels) == null ? void 0 : le.length) ?? 0) > 0, o = (((ne = n.modules) == null ? void 0 : ne.length) ?? 0) > 0 || (((re = n.realms) == null ? void 0 : re.length) ?? 0) > 0, r = (n.drawerCustomViews ?? []).filter((w) => w.slot === "drawer_tab"), c = r.filter(Uv), f = r.filter((w) => !Uv(w)), d = QE(n.initialTab) ?? (i ? "panels" : o ? "modules" : "subapi"), [m, g] = Fe.useState(d), [h, v] = Fe.useState(
    ((F = f[0]) == null ? void 0 : F.id) ?? null
  ), [y, b] = Fe.useState(""), [_, N] = Fe.useState(""), [x, k] = Fe.useState("slot2_after_dsl"), [K, E] = Fe.useState("");
  if (!n.open) return null;
  const C = Object.entries(n.pluginSummaries ?? {}), O = n.circuitStates ?? [], j = n.diagnostics ?? [], R = n.modules ?? [], D = n.realms ?? [], q = n.subApiCustomPrompts ?? [], Z = (n.subApiPromptPacks ?? []).flatMap(
    (w) => w.sections.filter((ie) => ie.target === "sub_api")
  ), Q = c[0] ?? null, ee = f.find((w) => w.id === h) ?? f[0] ?? null, oe = () => {
    const w = y.trim();
    !w || !n.onCreateRealm || (n.onCreateRealm(w), b(""));
  }, ue = () => {
    const w = K.trim();
    if (!w || !n.onChangeSubApiCustomPrompts) return;
    const ie = {
      id: `custom-${Date.now()}-${q.length + 1}`,
      slot: x,
      enabled: !0,
      content: w
    };
    n.onChangeSubApiCustomPrompts([...q, ie]), E("");
  }, de = (w, ie) => {
    n.onChangeSubApiCustomPrompts && n.onChangeSubApiCustomPrompts(
      q.map((me) => me.id === w ? { ...me, enabled: ie } : me)
    );
  }, ae = (w) => {
    n.onChangeSubApiCustomPrompts && n.onChangeSubApiCustomPrompts(q.filter((ie) => ie.id !== w));
  }, G = /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
    n.inline ? null : /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-header", children: [
      /* @__PURE__ */ S.jsx("h2", { className: "mvu-drawer-title", children: "MVU 集合控制台" }),
      /* @__PURE__ */ S.jsx(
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
    /* @__PURE__ */ S.jsxs("nav", { className: "mvu-drawer-tabs", role: "tablist", "aria-label": "控制台功能页签", children: [
      /* @__PURE__ */ S.jsx(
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
      /* @__PURE__ */ S.jsx(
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
      /* @__PURE__ */ S.jsx(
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
      /* @__PURE__ */ S.jsx(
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
      /* @__PURE__ */ S.jsx(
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
    /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-body", children: [
      m === "panels" ? /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "panels", children: [
        /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "声明式状态与操作面板（0-Token 确定性操作）" }),
        /* @__PURE__ */ S.jsx(
          GE,
          {
            panels: n.declarativePanels ?? [],
            ...n.onDispatchAction ? { onDispatchAction: n.onDispatchAction } : {}
          }
        ),
        n.worldbookStatus ? /* @__PURE__ */ S.jsxs("p", { className: "mvu-drawer-item-body", "data-mvu-worldbook-status": "true", children: [
          "世界书联动：",
          n.worldbookStatus
        ] }) : null,
        n.stateSnapshot ? /* @__PURE__ */ S.jsxs("details", { className: "mvu-drawer-item", "data-mvu-state-inspector": "true", children: [
          /* @__PURE__ */ S.jsxs("summary", { className: "mvu-drawer-item-title", children: [
            "实时状态变量树 / JSON 检视器（",
            Object.keys(n.stateSnapshot).length,
            " ",
            "个命名空间）"
          ] }),
          /* @__PURE__ */ S.jsx("pre", { className: "mvu-drawer-item-text", children: JSON.stringify(n.stateSnapshot, null, 2) })
        ] }) : null
      ] }) : null,
      m === "atlas" ? /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "atlas", children: [
        /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "区域拓扑地图与角色微雕" }),
        n.worldbookStatus ? /* @__PURE__ */ S.jsxs("p", { className: "mvu-drawer-item-body", "data-mvu-atlas-wb-status": "true", children: [
          "分支世界书状态：",
          n.worldbookStatus
        ] }) : /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-item-body", children: "探索地点与角色档案将自动以绿灯关键词写入当前聊天分支专属酒馆世界书（绝不覆盖手写条目）。" }),
        Q && n.createCustomViewBridge ? /* @__PURE__ */ S.jsx(
          bd,
          {
            renderer: Q,
            bridge: n.createCustomViewBridge(Q)
          }
        ) : /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-empty", children: "当前宿主尚未挂载地图拓扑视图" })
      ] }) : null,
      m === "subapi" ? /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
        n.onSelectSubApiProfile || n.onSelectPaintApiProfile ? /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-profile", children: [
          /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "独立模型通道配置（ConnectionManager Profile）" }),
          n.onSelectSubApiProfile ? /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ S.jsx("div", { className: "mvu-drawer-item-title", children: "副 API 数值编译通道" }),
            /* @__PURE__ */ S.jsxs(
              "select",
              {
                className: "mvu-text-input",
                "data-mvu-subapi-profile-select": "true",
                "aria-label": "选择副 API 连接配置",
                value: n.subApiProfileId ?? "",
                onChange: (w) => {
                  var ie;
                  return (ie = n.onSelectSubApiProfile) == null ? void 0 : ie.call(n, w.target.value);
                },
                children: [
                  /* @__PURE__ */ S.jsx("option", { value: "", children: "自动降级（酒馆默认静默通道）" }),
                  (n.subApiProfiles ?? []).map((w) => /* @__PURE__ */ S.jsx("option", { value: w.id, children: w.label }, w.id))
                ]
              }
            )
          ] }) : null,
          n.onSelectPaintApiProfile ? /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ S.jsx("div", { className: "mvu-drawer-item-title", children: "绘画 AI 独立通道（1D 像素工坊专用）" }),
            /* @__PURE__ */ S.jsxs(
              "select",
              {
                className: "mvu-text-input",
                "data-mvu-paint-profile-select": "true",
                "aria-label": "选择绘画 AI 连接配置",
                value: n.paintApiProfileId ?? "",
                onChange: (w) => {
                  var ie;
                  return (ie = n.onSelectPaintApiProfile) == null ? void 0 : ie.call(n, w.target.value);
                },
                children: [
                  /* @__PURE__ */ S.jsx("option", { value: "", children: "复用副 API 通道 / 酒馆静默通道" }),
                  (n.subApiProfiles ?? []).map((w) => /* @__PURE__ */ S.jsx("option", { value: w.id, children: w.label }, w.id))
                ]
              }
            )
          ] }) : null,
          /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-item-body", "data-mvu-credential-notice": "true", children: n.credentialNotice ?? "所有凭据均由宿主连接管理器原生托管，本扩展绝不落地明文 API Key。" })
        ] }) : null,
        n.onRecompileCurrentFloor ? /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-recompile", children: [
          /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "人工强制重编译（带 <override_hint> 纠偏）" }),
          /* @__PURE__ */ S.jsxs("div", { className: "mvu-realm-create", children: [
            /* @__PURE__ */ S.jsx(
              "input",
              {
                type: "text",
                className: "mvu-text-input",
                "data-mvu-override-hint-input": "true",
                value: _,
                placeholder: "可选纠偏指令，例如：本回合主角额外损失 15 金币…",
                onChange: (w) => N(w.target.value)
              }
            ),
            /* @__PURE__ */ S.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                "data-mvu-recompile-btn": "true",
                onClick: () => {
                  var w;
                  return (w = n.onRecompileCurrentFloor) == null ? void 0 : w.call(n, _.trim());
                },
                children: "重编译当前楼层"
              }
            )
          ] })
        ] }) : null,
        Z.length > 0 ? /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-charters", children: [
          /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "原生宪章与编译法典（支持热编辑与一键还原）" }),
          Z.map((w) => {
            const ie = Sd(w, n.subApiPromptOverrides);
            return /* @__PURE__ */ S.jsxs(
              "details",
              {
                className: "mvu-drawer-item",
                "data-mvu-prompt-section": w.id,
                children: [
                  /* @__PURE__ */ S.jsxs("summary", { className: "mvu-drawer-row", children: [
                    /* @__PURE__ */ S.jsxs("span", { className: "mvu-drawer-item-title", children: [
                      w.title,
                      ie.isCustomized ? "（已自定义）" : ""
                    ] }),
                    /* @__PURE__ */ S.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: ie.enabled ? "启用" : "停用" })
                  ] }),
                  w.description ? /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-item-body", children: w.description }) : null,
                  /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-row", children: [
                    /* @__PURE__ */ S.jsxs("label", { className: "mvu-switch-label", children: [
                      /* @__PURE__ */ S.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: ie.enabled,
                          "data-mvu-prompt-toggle": w.id,
                          disabled: !n.onUpdatePromptOverride,
                          onChange: (me) => {
                            var T, I;
                            return (I = n.onUpdatePromptOverride) == null ? void 0 : I.call(n, w.id, {
                              ...(T = n.subApiPromptOverrides) == null ? void 0 : T[w.id],
                              enabled: me.target.checked
                            });
                          }
                        }
                      ),
                      /* @__PURE__ */ S.jsx("span", { children: ie.enabled ? "已启用" : "已停用" })
                    ] }),
                    ie.isCustomized && n.onResetPromptOverride ? /* @__PURE__ */ S.jsx(
                      "button",
                      {
                        type: "button",
                        className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                        "data-mvu-prompt-reset": w.id,
                        onClick: () => {
                          var me;
                          return (me = n.onResetPromptOverride) == null ? void 0 : me.call(n, w.id);
                        },
                        children: "还原默认"
                      }
                    ) : null
                  ] }),
                  /* @__PURE__ */ S.jsx(
                    "textarea",
                    {
                      className: "mvu-text-input",
                      rows: 4,
                      "data-mvu-prompt-editor": w.id,
                      value: ie.content,
                      readOnly: !n.onUpdatePromptOverride,
                      onChange: (me) => {
                        var T, I;
                        return (I = n.onUpdatePromptOverride) == null ? void 0 : I.call(n, w.id, {
                          ...(T = n.subApiPromptOverrides) == null ? void 0 : T[w.id],
                          content: me.target.value
                        });
                      }
                    }
                  )
                ]
              },
              w.id
            );
          })
        ] }) : null,
        n.onChangeSubApiCustomPrompts || n.onChangeSubApiExtraNote ? /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-slots", children: [
          /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "4 槽位自定义追加提示词与常驻补充" }),
          n.onChangeSubApiExtraNote ? /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ S.jsx("div", { className: "mvu-drawer-item-title", children: "常驻附加说明（extraNote）" }),
            /* @__PURE__ */ S.jsx(
              "textarea",
              {
                className: "mvu-text-input",
                rows: 2,
                "data-mvu-extranote-input": "true",
                value: n.subApiExtraNote ?? "",
                placeholder: "常驻注入副 API 系统前缀的自定义规则…",
                onChange: (w) => {
                  var ie;
                  return (ie = n.onChangeSubApiExtraNote) == null ? void 0 : ie.call(n, w.target.value);
                }
              }
            )
          ] }) : null,
          n.onChangeSubApiCustomPrompts ? /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
            q.map((w) => /* @__PURE__ */ S.jsxs(
              "div",
              {
                className: "mvu-drawer-item",
                "data-mvu-custom-slot-item": w.id,
                children: [
                  /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-row", children: [
                    /* @__PURE__ */ S.jsx("span", { className: "mvu-pill mvu-pill-info", children: nd[w.slot] }),
                    /* @__PURE__ */ S.jsxs("div", { className: "mvu-stage-chips", children: [
                      /* @__PURE__ */ S.jsxs("label", { className: "mvu-switch-label", children: [
                        /* @__PURE__ */ S.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: w.enabled,
                            onChange: (ie) => de(w.id, ie.target.checked)
                          }
                        ),
                        /* @__PURE__ */ S.jsx("span", { children: w.enabled ? "启用" : "停用" })
                      ] }),
                      /* @__PURE__ */ S.jsx(
                        "button",
                        {
                          type: "button",
                          className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                          onClick: () => ae(w.id),
                          children: "删除"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ S.jsx("div", { className: "mvu-drawer-item-text", children: w.content })
                ]
              },
              w.id
            )),
            /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-item", children: [
              /* @__PURE__ */ S.jsx(
                "select",
                {
                  className: "mvu-text-input",
                  "aria-label": "选择注入槽位",
                  value: x,
                  onChange: (w) => k(w.target.value),
                  children: Object.keys(nd).map(
                    (w) => /* @__PURE__ */ S.jsx("option", { value: w, children: nd[w] }, w)
                  )
                }
              ),
              /* @__PURE__ */ S.jsxs("div", { className: "mvu-realm-create", children: [
                /* @__PURE__ */ S.jsx(
                  "input",
                  {
                    type: "text",
                    className: "mvu-text-input",
                    "data-mvu-new-slot-input": "true",
                    value: K,
                    placeholder: "输入槽位追加提示词…",
                    onChange: (w) => E(w.target.value)
                  }
                ),
                /* @__PURE__ */ S.jsx(
                  "button",
                  {
                    type: "button",
                    className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                    "data-mvu-add-slot-btn": "true",
                    disabled: !K.trim(),
                    onClick: ue,
                    children: "添加"
                  }
                )
              ] })
            ] })
          ] }) : null
        ] }) : null,
        /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-row", children: [
            /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 内存诊断（刷新即清）" }),
            j.length > 0 && n.onClearDiagnostics ? /* @__PURE__ */ S.jsx(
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
          j.length === 0 ? /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : j.slice().reverse().map((w) => /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
            /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ S.jsx("span", { className: "mvu-pill mvu-pill-critical", children: w.failureKind }),
              /* @__PURE__ */ S.jsxs("span", { className: "mvu-drawer-meta", children: [
                "尝试 ",
                w.attempts,
                " 次 · ",
                w.elapsedMs,
                "ms"
              ] })
            ] }),
            /* @__PURE__ */ S.jsx("div", { className: "mvu-drawer-item-text", children: w.reason }),
            w.rawReplyPreview ? /* @__PURE__ */ S.jsx("pre", { className: "mvu-diag-pre", children: w.rawReplyPreview }) : null
          ] }, w.id))
        ] }),
        /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "插件熔断状态" }),
          O.length === 0 ? /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : O.map((w) => /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": w.pluginId, children: [
            /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ S.jsx("span", { className: "mvu-drawer-item-title", children: w.pluginId }),
              /* @__PURE__ */ S.jsxs(
                "span",
                {
                  className: `mvu-pill ${w.status === "circuit_open" ? "mvu-pill-critical" : w.status === "degraded" ? "mvu-pill-warning" : "mvu-pill-positive"}`,
                  children: [
                    w.status,
                    " (",
                    w.consecutiveFailures,
                    "/",
                    w.threshold,
                    ")"
                  ]
                }
              )
            ] }),
            w.lastError ? /* @__PURE__ */ S.jsx("div", { className: "mvu-drawer-item-text", children: w.lastError }) : null,
            w.status === "circuit_open" && n.onResetCircuit ? /* @__PURE__ */ S.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                onClick: () => {
                  var ie;
                  return (ie = n.onResetCircuit) == null ? void 0 : ie.call(n, w.pluginId);
                },
                children: "恢复插件"
              }
            ) : null
          ] }, w.pluginId))
        ] })
      ] }) : null,
      m === "theater" ? /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "theater", children: [
        /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "HD-2D 像素剧场与 1D 像素工坊（共享资产库）" }),
        n.onLoadHd2dStage || n.onLoadStudioPaint ? /* @__PURE__ */ S.jsxs("div", { className: "mvu-theme-grid", children: [
          n.onLoadHd2dStage ? /* @__PURE__ */ S.jsx(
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
          n.onLoadStudioPaint ? /* @__PURE__ */ S.jsx(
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
        n.visualNotice ? /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-item-body", "data-mvu-visual-notice": "true", children: n.visualNotice }) : null,
        f.length > 0 ? /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
          /* @__PURE__ */ S.jsx("div", { className: "mvu-stage-chips", children: f.map((w) => /* @__PURE__ */ S.jsx(
            "button",
            {
              type: "button",
              className: `mvu-btn mvu-touch-btn mvu-btn-compact${(ee == null ? void 0 : ee.id) === w.id ? " mvu-btn-primary" : ""}`,
              "data-mvu-cview-pick": w.id,
              onClick: () => v(w.id),
              children: w.title
            },
            w.id
          )) }),
          ee && n.createCustomViewBridge ? /* @__PURE__ */ S.jsx(
            bd,
            {
              renderer: ee,
              bridge: n.createCustomViewBridge(ee)
            }
          ) : /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-empty", children: "当前宿主未接入自定义视图桥接器" })
        ] }) : /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-empty", children: "点击上方按钮按需挂载 HD-2D 像素剧场或 1D 像素工坊（零首屏体积负担）。" })
      ] }) : null,
      m === "modules" ? /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
        /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "modules", children: [
          /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "模块热开关（关闭即 0 Token）" }),
          R.length === 0 ? /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-empty", children: "当前未注册可管理模块" }) : R.map((w) => /* @__PURE__ */ S.jsxs(
            "div",
            {
              className: "mvu-drawer-item",
              "data-mvu-module-item": w.pluginId,
              children: [
                /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-row", children: [
                  /* @__PURE__ */ S.jsxs("div", { className: "mvu-dpanel-titles", children: [
                    /* @__PURE__ */ S.jsx("span", { className: "mvu-drawer-item-title", children: w.displayName || w.pluginId }),
                    /* @__PURE__ */ S.jsx("span", { className: "mvu-drawer-meta", children: w.pluginId })
                  ] }),
                  /* @__PURE__ */ S.jsxs("label", { className: "mvu-switch-label", children: [
                    /* @__PURE__ */ S.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: w.enabled,
                        disabled: !w.toggleable || !n.onToggleModule,
                        "data-mvu-module-toggle": w.pluginId,
                        onChange: (ie) => {
                          var me;
                          return (me = n.onToggleModule) == null ? void 0 : me.call(n, w.pluginId, ie.target.checked);
                        }
                      }
                    ),
                    /* @__PURE__ */ S.jsxs("span", { children: [
                      w.enabled ? "已开启" : "已休眠",
                      w.toggleable ? "" : " · 锁定"
                    ] })
                  ] })
                ] }),
                w.description ? /* @__PURE__ */ S.jsx("div", { className: "mvu-drawer-item-text", children: w.description }) : null,
                /* @__PURE__ */ S.jsxs("div", { className: "mvu-stage-chips", children: [
                  /* @__PURE__ */ S.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: ZE(w.scope) }),
                  /* @__PURE__ */ S.jsx(
                    "span",
                    {
                      className: `mvu-pill ${w.criticality === "critical" ? "mvu-pill-warning" : "mvu-pill-info"}`,
                      children: w.criticality === "critical" ? "核心" : "可选"
                    }
                  ),
                  /* @__PURE__ */ S.jsx("span", { className: "mvu-pill mvu-pill-positive", children: JE(w.extractionMode) })
                ] })
              ]
            },
            w.pluginId
          ))
        ] }),
        n.onToggleIncludePluginGmPrompts ? /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "main-ai-policy", children: [
          /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "主 AI 规则注入策略（零污染护栏）" }),
          /* @__PURE__ */ S.jsxs("label", { className: "mvu-toggle-row", children: [
            /* @__PURE__ */ S.jsx(
              "input",
              {
                type: "checkbox",
                "data-mvu-include-gm-prompts": "true",
                checked: n.includePluginGmPrompts === !0,
                onChange: (w) => {
                  var ie;
                  return (ie = n.onToggleIncludePluginGmPrompts) == null ? void 0 : ie.call(n, w.target.checked);
                }
              }
            ),
            /* @__PURE__ */ S.jsx("span", { children: "向主 AI 注入内置 GM 规则包（默认关闭，保留你的原版世界书与预设）" })
          ] })
        ] }) : null,
        /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "realms", children: [
          /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "动态副本 / 作用域切换" }),
          D.length === 0 ? /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-empty", children: "当前仅处于默认主世界" }) : /* @__PURE__ */ S.jsx("div", { className: "mvu-realm-list", children: D.map((w) => {
            const ie = w.realmId === n.activeRealmId;
            return /* @__PURE__ */ S.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-realm-btn${ie ? " mvu-btn-primary" : ""}`,
                "data-mvu-realm-select": w.realmId,
                onClick: () => {
                  var me;
                  return (me = n.onSwitchRealm) == null ? void 0 : me.call(n, w.realmId);
                },
                children: [
                  /* @__PURE__ */ S.jsx("span", { children: w.name }),
                  /* @__PURE__ */ S.jsx("span", { className: "mvu-pill", children: w.kind === "hub" ? "主世界" : "副本" })
                ]
              },
              w.realmId
            );
          }) }),
          n.onCreateRealm ? /* @__PURE__ */ S.jsxs("div", { className: "mvu-realm-create", children: [
            /* @__PURE__ */ S.jsx(
              "input",
              {
                type: "text",
                className: "mvu-text-input",
                "data-mvu-realm-input": "true",
                value: y,
                placeholder: "新建动态副本名称…",
                onChange: (w) => b(w.target.value)
              }
            ),
            /* @__PURE__ */ S.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                "data-mvu-realm-create": "true",
                disabled: !y.trim(),
                onClick: oe,
                children: "创建"
              }
            )
          ] }) : null
        ] }),
        n.onThemeChange ? /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "themes", children: [
          /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "界面主题皮肤" }),
          /* @__PURE__ */ S.jsx("div", { className: "mvu-theme-grid", children: yE.map((w) => {
            const ie = (n.theme ?? "default") === w.id;
            return /* @__PURE__ */ S.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-theme-btn${ie ? " mvu-btn-primary" : ""}`,
                "data-mvu-theme-pick": w.id,
                onClick: () => {
                  var me;
                  return (me = n.onThemeChange) == null ? void 0 : me.call(n, w.id);
                },
                children: [
                  /* @__PURE__ */ S.jsx(
                    "span",
                    {
                      className: "mvu-theme-swatch",
                      style: { background: w.palette.accent, borderColor: w.palette.gold }
                    }
                  ),
                  /* @__PURE__ */ S.jsx("span", { children: w.name })
                ]
              },
              w.id
            );
          }) })
        ] }) : null,
        /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "插件状态摘要" }),
          C.length === 0 ? /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : C.map(([w, ie]) => /* @__PURE__ */ S.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ S.jsx("div", { className: "mvu-drawer-item-title", children: w }),
            /* @__PURE__ */ S.jsx("div", { className: "mvu-drawer-item-text", children: ie })
          ] }, w))
        ] }),
        n.walNotice ? /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "本地 WAL 防丢档" }),
          /* @__PURE__ */ S.jsx("p", { className: "mvu-drawer-item-text", children: n.walNotice })
        ] }) : null,
        /* @__PURE__ */ S.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ S.jsx("h3", { className: "mvu-drawer-heading", children: "输入设置" }),
          /* @__PURE__ */ S.jsxs("label", { className: "mvu-toggle-row", children: [
            /* @__PURE__ */ S.jsx(
              "input",
              {
                type: "checkbox",
                checked: n.externalKeyboardEnterSend,
                onChange: (w) => n.onToggleExternalKeyboardEnterSend(w.target.checked)
              }
            ),
            /* @__PURE__ */ S.jsx("span", { children: "触屏外接键盘回车发送（默认回车换行）" })
          ] })
        ] })
      ] }) : null
    ] })
  ] });
  return n.inline ? /* @__PURE__ */ S.jsx(
    "div",
    {
      className: "mvu-drawer mvu-drawer-inline",
      "data-mvu-drawer": "true",
      "aria-label": "MVU 集合控制台",
      children: G
    }
  ) : /* @__PURE__ */ S.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: n.onClose, children: /* @__PURE__ */ S.jsx(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与控制抽屉",
      onClick: (w) => w.stopPropagation(),
      children: G
    }
  ) });
}
const eC = "mvu_core_studio_wal", ml = "chat_entries", tC = "mvu_core_studio_wal_v1";
function nC(n) {
  return Array.isArray(n);
}
function ad(n) {
  try {
    if (typeof globalThis.localStorage > "u")
      return [];
    const i = globalThis.localStorage.getItem(n);
    if (!i) return [];
    const o = JSON.parse(i);
    return nC(o) ? o : [];
  } catch {
    return [];
  }
}
function zv(n, i) {
  try {
    return typeof globalThis.localStorage > "u" ? !1 : (globalThis.localStorage.setItem(n, JSON.stringify(i)), !0);
  } catch {
    return !1;
  }
}
function aC(n) {
  return new Promise((i, o) => {
    if (typeof globalThis.indexedDB > "u") {
      o(new Error("IndexedDB unavailable"));
      return;
    }
    const r = globalThis.indexedDB.open(n, 1);
    r.onupgradeneeded = () => {
      const c = r.result;
      c.objectStoreNames.contains(ml) || c.createObjectStore(ml, { keyPath: "chatId" });
    }, r.onsuccess = () => i(r.result), r.onerror = () => o(r.error ?? new Error("IndexedDB open failed"));
  });
}
function $v(n, i) {
  return new Promise((o, r) => {
    const d = n.transaction(ml, "readonly").objectStore(ml).get(i);
    d.onsuccess = () => {
      const m = d.result;
      o(m && Array.isArray(m.entries) ? m.entries : []);
    }, d.onerror = () => r(d.error ?? new Error("IndexedDB get failed"));
  });
}
function lC(n, i) {
  return new Promise((o, r) => {
    const d = n.transaction(ml, "readwrite").objectStore(ml).put(i);
    d.onsuccess = () => o(), d.onerror = () => r(d.error ?? new Error("IndexedDB put failed"));
  });
}
function iC(n, i) {
  return new Promise((o, r) => {
    const d = n.transaction(ml, "readwrite").objectStore(ml).delete(i);
    d.onsuccess = () => o(), d.onerror = () => r(d.error ?? new Error("IndexedDB delete failed"));
  });
}
function oC(n = {}) {
  const i = n.dbName ?? eC, o = n.localStorageKey ?? tC, r = n.maxPerChat ?? Ad, c = Math.min(
    dd,
    n.globalLruCap ?? dd
  );
  let f = !n.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, m = null;
  const g = /* @__PURE__ */ new Map();
  async function h() {
    if (f !== "indexeddb") return null;
    d || (d = aC(i).then((x) => (m = x, x)));
    try {
      return await d;
    } catch {
      return f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, null;
    }
  }
  async function v(x) {
    const k = await h();
    if (k)
      try {
        const E = await $v(k, x.chatId), C = md(E, x, r);
        await lC(k, { chatId: x.chatId, entries: C });
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const E = ad(o), C = M1(E, x, c);
      if (zv(o, C)) return;
      f = "memory";
    }
    const K = g.get(x.chatId) ?? [];
    g.set(x.chatId, md(K, x, r));
  }
  async function y(x) {
    const k = await h();
    if (k)
      try {
        return await $v(k, x);
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return f === "localstorage" ? ad(o).filter((K) => K.chatId === x) : g.get(x) ?? [];
  }
  async function b(x) {
    const k = await h();
    if (k)
      try {
        await iC(k, x);
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const K = ad(o).filter((E) => E.chatId !== x);
      zv(o, K);
      return;
    }
    g.delete(x);
  }
  async function _(x, k) {
    const K = await y(x), E = O1(K, x, k);
    return K.length > 0 && E.discards.length === K.length && await b(x), E;
  }
  function N() {
    m && (m.close(), m = null), d = null, g.clear();
  }
  return {
    getBackend: () => f,
    append: v,
    listForChat: y,
    clearChat: b,
    recoverForChat: _,
    dispose: N
  };
}
const rC = {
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
}, sC = {
  margin: "0 0 6px 0",
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: "20px",
  color: "#fee2e2"
}, uC = {
  margin: "0 0 12px 0",
  fontSize: "12px",
  lineHeight: "17px",
  color: "#fca5a5",
  wordBreak: "break-word"
}, cC = {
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
class fC extends Fe.Component {
  constructor(o) {
    super(o);
    ev(this, "handleRetry", () => {
      this.setState({ hasError: !1, error: null });
    });
    this.state = { hasError: !1, error: null };
  }
  static getDerivedStateFromError(o) {
    return { hasError: !0, error: o };
  }
  componentDidCatch(o, r) {
    var c, f;
    (f = (c = this.props).onError) == null || f.call(c, o, r.componentStack ?? "");
  }
  componentDidUpdate(o) {
    this.state.hasError && o.resetKey !== this.props.resetKey && this.setState({ hasError: !1, error: null });
  }
  render() {
    var o;
    if (this.state.hasError) {
      const r = this.props.fallbackTitle ?? "UI Render Error", c = ((o = this.state.error) == null ? void 0 : o.message) || "An unexpected rendering error occurred.";
      return /* @__PURE__ */ S.jsxs("div", { role: "alert", "data-mvu-error-boundary": "true", style: rC, children: [
        /* @__PURE__ */ S.jsx("div", { style: sC, children: r }),
        /* @__PURE__ */ S.jsx("p", { style: uC, children: c }),
        /* @__PURE__ */ S.jsx(
          "button",
          {
            type: "button",
            "data-mvu-error-retry": "true",
            style: cC,
            onClick: this.handleRetry,
            children: "Retry"
          }
        )
      ] });
    }
    return this.props.children;
  }
}
const dC = {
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
}, Ks = {
  display: "inline-flex",
  alignItems: "baseline",
  gap: "4px",
  whiteSpace: "nowrap"
}, Qs = {
  color: "#94a3b8",
  fontSize: "10px",
  lineHeight: "14px"
}, Zs = {
  color: "#f8fafc",
  fontWeight: 600,
  fontSize: "11px",
  lineHeight: "14px"
};
function ld() {
  return typeof document > "u" || typeof document.querySelectorAll != "function" ? 0 : document.querySelectorAll("canvas").length;
}
function mC(n, i) {
  var f;
  if (n === !0)
    return !0;
  const o = i !== void 0 ? i : typeof ((f = globalThis.location) == null ? void 0 : f.search) == "string" ? globalThis.location.search : "";
  if (o.length === 0)
    return !1;
  const r = o.startsWith("?") ? o : `?${o}`;
  return new URLSearchParams(r).get("mvu_hud") === "1";
}
function gC(n) {
  const i = mC(n.enabled, n.search), [o, r] = Fe.useState(() => ({
    fps: 0,
    frameMs: 0,
    canvases: i ? ld() : 0,
    runtimeErrors: 0
  }));
  if (Fe.useEffect(() => {
    if (!i)
      return;
    let f = !1, d = 0, m = 0, g = 0, h = 0;
    const v = () => {
      f || r((x) => ({
        ...x,
        runtimeErrors: x.runtimeErrors + 1
      }));
    }, y = typeof window < "u";
    y && typeof window.addEventListener == "function" && (window.addEventListener("error", v), window.addEventListener("unhandledrejection", v));
    const b = y && typeof window.requestAnimationFrame == "function" ? window.requestAnimationFrame.bind(window) : typeof globalThis.requestAnimationFrame == "function" ? globalThis.requestAnimationFrame.bind(globalThis) : null, _ = y && typeof window.cancelAnimationFrame == "function" ? window.cancelAnimationFrame.bind(window) : typeof globalThis.cancelAnimationFrame == "function" ? globalThis.cancelAnimationFrame.bind(globalThis) : null, N = (x) => {
      if (!f) {
        if (m > 0) {
          const k = Math.max(0, x - m);
          if (g += k, h += 1, g >= 250 || h === 1) {
            const K = h > 0 ? g / h : 0, E = K > 0 ? Math.round(1e3 / K) : 0, C = ld();
            r((O) => ({
              ...O,
              fps: E,
              frameMs: Number(K.toFixed(1)),
              canvases: C
            })), g >= 250 && (g = 0, h = 0);
          }
        }
        m = x, b && (d = b(N));
      }
    };
    return b ? d = b(N) : r((x) => ({
      ...x,
      canvases: ld()
    })), () => {
      f = !0, d !== 0 && _ && _(d), y && typeof window.removeEventListener == "function" && (window.removeEventListener("error", v), window.removeEventListener("unhandledrejection", v));
    };
  }, [i]), !i)
    return null;
  const c = (n.errorCount ?? 0) + o.runtimeErrors;
  return /* @__PURE__ */ S.jsxs("div", { "data-mvu-acceptance-hud": "true", "aria-label": "MVU Acceptance HUD", style: dC, children: [
    /* @__PURE__ */ S.jsxs("span", { style: Ks, "data-mvu-hud-metric": "fps", children: [
      /* @__PURE__ */ S.jsx("span", { style: Qs, children: "FPS" }),
      /* @__PURE__ */ S.jsx("span", { style: Zs, children: o.fps })
    ] }),
    /* @__PURE__ */ S.jsxs("span", { style: Ks, "data-mvu-hud-metric": "frame-ms", children: [
      /* @__PURE__ */ S.jsx("span", { style: Qs, children: "Frame (ms)" }),
      /* @__PURE__ */ S.jsx("span", { style: Zs, children: o.frameMs.toFixed(1) })
    ] }),
    /* @__PURE__ */ S.jsxs("span", { style: Ks, "data-mvu-hud-metric": "canvases", children: [
      /* @__PURE__ */ S.jsx("span", { style: Qs, children: "Canvases" }),
      /* @__PURE__ */ S.jsx("span", { style: Zs, children: o.canvases })
    ] }),
    /* @__PURE__ */ S.jsxs("span", { style: Ks, "data-mvu-hud-metric": "errors", children: [
      /* @__PURE__ */ S.jsx("span", { style: Qs, children: "Errors" }),
      /* @__PURE__ */ S.jsx("span", { style: Zs, children: c })
    ] })
  ] });
}
var id = { exports: {} }, Ko = {}, od = { exports: {} }, rd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Lv;
function hC() {
  return Lv || (Lv = 1, (function(n) {
    function i(G, le) {
      var ne = G.length;
      G.push(le);
      e: for (; 0 < ne; ) {
        var re = ne - 1 >>> 1, F = G[re];
        if (0 < c(F, le))
          G[re] = le, G[ne] = F, ne = re;
        else break e;
      }
    }
    function o(G) {
      return G.length === 0 ? null : G[0];
    }
    function r(G) {
      if (G.length === 0) return null;
      var le = G[0], ne = G.pop();
      if (ne !== le) {
        G[0] = ne;
        e: for (var re = 0, F = G.length, w = F >>> 1; re < w; ) {
          var ie = 2 * (re + 1) - 1, me = G[ie], T = ie + 1, I = G[T];
          if (0 > c(me, ne))
            T < F && 0 > c(I, me) ? (G[re] = I, G[T] = ne, re = T) : (G[re] = me, G[ie] = ne, re = ie);
          else if (T < F && 0 > c(I, ne))
            G[re] = I, G[T] = ne, re = T;
          else break e;
        }
      }
      return le;
    }
    function c(G, le) {
      var ne = G.sortIndex - le.sortIndex;
      return ne !== 0 ? ne : G.id - le.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      n.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, m = d.now();
      n.unstable_now = function() {
        return d.now() - m;
      };
    }
    var g = [], h = [], v = 1, y = null, b = 3, _ = !1, N = !1, x = !1, k = !1, K = typeof setTimeout == "function" ? setTimeout : null, E = typeof clearTimeout == "function" ? clearTimeout : null, C = typeof setImmediate < "u" ? setImmediate : null;
    function O(G) {
      for (var le = o(h); le !== null; ) {
        if (le.callback === null) r(h);
        else if (le.startTime <= G)
          r(h), le.sortIndex = le.expirationTime, i(g, le);
        else break;
        le = o(h);
      }
    }
    function j(G) {
      if (x = !1, O(G), !N)
        if (o(g) !== null)
          N = !0, R || (R = !0, oe());
        else {
          var le = o(h);
          le !== null && ae(j, le.startTime - G);
        }
    }
    var R = !1, D = -1, q = 5, Z = -1;
    function Q() {
      return k ? !0 : !(n.unstable_now() - Z < q);
    }
    function ee() {
      if (k = !1, R) {
        var G = n.unstable_now();
        Z = G;
        var le = !0;
        try {
          e: {
            N = !1, x && (x = !1, E(D), D = -1), _ = !0;
            var ne = b;
            try {
              t: {
                for (O(G), y = o(g); y !== null && !(y.expirationTime > G && Q()); ) {
                  var re = y.callback;
                  if (typeof re == "function") {
                    y.callback = null, b = y.priorityLevel;
                    var F = re(
                      y.expirationTime <= G
                    );
                    if (G = n.unstable_now(), typeof F == "function") {
                      y.callback = F, O(G), le = !0;
                      break t;
                    }
                    y === o(g) && r(g), O(G);
                  } else r(g);
                  y = o(g);
                }
                if (y !== null) le = !0;
                else {
                  var w = o(h);
                  w !== null && ae(
                    j,
                    w.startTime - G
                  ), le = !1;
                }
              }
              break e;
            } finally {
              y = null, b = ne, _ = !1;
            }
            le = void 0;
          }
        } finally {
          le ? oe() : R = !1;
        }
      }
    }
    var oe;
    if (typeof C == "function")
      oe = function() {
        C(ee);
      };
    else if (typeof MessageChannel < "u") {
      var ue = new MessageChannel(), de = ue.port2;
      ue.port1.onmessage = ee, oe = function() {
        de.postMessage(null);
      };
    } else
      oe = function() {
        K(ee, 0);
      };
    function ae(G, le) {
      D = K(function() {
        G(n.unstable_now());
      }, le);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(G) {
      G.callback = null;
    }, n.unstable_forceFrameRate = function(G) {
      0 > G || 125 < G ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : q = 0 < G ? Math.floor(1e3 / G) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, n.unstable_next = function(G) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var le = 3;
          break;
        default:
          le = b;
      }
      var ne = b;
      b = le;
      try {
        return G();
      } finally {
        b = ne;
      }
    }, n.unstable_requestPaint = function() {
      k = !0;
    }, n.unstable_runWithPriority = function(G, le) {
      switch (G) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          G = 3;
      }
      var ne = b;
      b = G;
      try {
        return le();
      } finally {
        b = ne;
      }
    }, n.unstable_scheduleCallback = function(G, le, ne) {
      var re = n.unstable_now();
      switch (typeof ne == "object" && ne !== null ? (ne = ne.delay, ne = typeof ne == "number" && 0 < ne ? re + ne : re) : ne = re, G) {
        case 1:
          var F = -1;
          break;
        case 2:
          F = 250;
          break;
        case 5:
          F = 1073741823;
          break;
        case 4:
          F = 1e4;
          break;
        default:
          F = 5e3;
      }
      return F = ne + F, G = {
        id: v++,
        callback: le,
        priorityLevel: G,
        startTime: ne,
        expirationTime: F,
        sortIndex: -1
      }, ne > re ? (G.sortIndex = ne, i(h, G), o(g) === null && G === o(h) && (x ? (E(D), D = -1) : x = !0, ae(j, ne - re))) : (G.sortIndex = F, i(g, G), N || _ || (N = !0, R || (R = !0, oe()))), G;
    }, n.unstable_shouldYield = Q, n.unstable_wrapCallback = function(G) {
      var le = b;
      return function() {
        var ne = b;
        b = le;
        try {
          return G.apply(this, arguments);
        } finally {
          b = ne;
        }
      };
    };
  })(rd)), rd;
}
var Bv;
function pC() {
  return Bv || (Bv = 1, od.exports = hC()), od.exports;
}
var sd = { exports: {} }, Lt = {};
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
function vC() {
  if (Hv) return Lt;
  Hv = 1;
  var n = Id();
  function i(v) {
    var y = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        y += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + v + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, c = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function m(v, y, b) {
    var _ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: _ == null ? null : _ === d ? d : "" + _,
      children: v,
      containerInfo: y,
      implementation: b
    };
  }
  var g = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function h(v, y) {
    if (v === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return Lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Lt.browser = function(v) {
    return { $$typeof: f, _reason: v };
  }, Lt.createPortal = function(v, y) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(i(299));
    return m(v, y, null, b);
  }, Lt.flushSync = function(v) {
    var y = g.T, b = r.p;
    try {
      if (g.T = null, r.p = 2, v) return v();
    } finally {
      g.T = y, r.p = b, r.d.f();
    }
  }, Lt.preconnect = function(v, y) {
    typeof v == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, r.d.C(v, y));
  }, Lt.prefetchDNS = function(v) {
    typeof v == "string" && r.d.D(v);
  }, Lt.preinit = function(v, y) {
    if (typeof v == "string" && y && typeof y.as == "string") {
      var b = y.as, _ = h(b, y.crossOrigin), N = typeof y.integrity == "string" ? y.integrity : void 0, x = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      b === "style" ? r.d.S(
        v,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: _,
          integrity: N,
          fetchPriority: x
        }
      ) : b === "script" && r.d.X(v, {
        crossOrigin: _,
        integrity: N,
        fetchPriority: x,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, Lt.preinitModule = function(v, y) {
    if (typeof v == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var b = h(
            y.as,
            y.crossOrigin
          );
          r.d.M(v, {
            crossOrigin: b,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
          });
        }
      } else y == null && r.d.M(v);
  }, Lt.preload = function(v, y) {
    if (typeof v == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var b = y.as, _ = h(b, y.crossOrigin);
      r.d.L(v, b, {
        crossOrigin: _,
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
  }, Lt.preloadModule = function(v, y) {
    if (typeof v == "string")
      if (y) {
        var b = h(y.as, y.crossOrigin);
        r.d.m(v, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: b,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        });
      } else r.d.m(v);
  }, Lt.requestFormReset = function(v) {
    r.d.r(v);
  }, Lt.unstable_batchedUpdates = function(v, y) {
    return v(y);
  }, Lt.useFormState = function(v, y, b) {
    return g.H.useFormState(v, y, b);
  }, Lt.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Lt.version = "19.3.1", Lt;
}
var Iv;
function yC() {
  if (Iv) return sd.exports;
  Iv = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), sd.exports = vC(), sd.exports;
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
var Pv;
function bC() {
  if (Pv) return Ko;
  Pv = 1;
  var n = pC(), i = Id(), o = yC();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, a = t; a && !a.alternate; )
      t = a, (t.flags & 4098) !== 0 && (e = t.return), a = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function d(e) {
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
    if (f(e) !== e)
      throw Error(r(188));
  }
  function h(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var a = e, l = t; ; ) {
      var s = a.return;
      if (s === null) break;
      var u = s.alternate;
      if (u === null) {
        if (l = s.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (s.child === u.child) {
        for (u = s.child; u; ) {
          if (u === a) return g(s), e;
          if (u === l) return g(s), t;
          u = u.sibling;
        }
        throw Error(r(188));
      }
      if (a.return !== l.return) a = s, l = u;
      else {
        for (var p = !1, A = s.child; A; ) {
          if (A === a) {
            p = !0, a = s, l = u;
            break;
          }
          if (A === l) {
            p = !0, l = s, a = u;
            break;
          }
          A = A.sibling;
        }
        if (!p) {
          for (A = u.child; A; ) {
            if (A === a) {
              p = !0, a = u, l = s;
              break;
            }
            if (A === l) {
              p = !0, l = u, a = s;
              break;
            }
            A = A.sibling;
          }
          if (!p) throw Error(r(189));
        }
      }
      if (a.alternate !== l) throw Error(r(190));
    }
    if (a.tag !== 3) throw Error(r(188));
    return a.stateNode.current === a ? e : t;
  }
  function v(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = v(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function y(e, t, a, l, s, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && a(e, l, s, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && y(
        e.child,
        t,
        a,
        l,
        s,
        u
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
  function _(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function N(e) {
    var t = [null, null], a = b(e);
    return a === null || x(
      t,
      e,
      a.child,
      { foundSelf: !1 }
    ), t;
  }
  function x(e, t, a, l) {
    for (; a !== null; ) {
      if (a === t) l.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (l.foundSelf) return e[1] = a, !0;
        e[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && x(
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
  function k(e) {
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
  var K = null, E = null;
  function C(e, t, a) {
    return e === a ? !0 : e === t ? (K = e, !0) : !1;
  }
  function O(e, t, a) {
    return e === a ? (E = e, !1) : e === t ? (E !== null && (K = e), !0) : !1;
  }
  function j(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function R(e, t, a) {
    for (var l = 0, s = e; s; s = a(s)) l++;
    s = 0;
    for (var u = t; u; u = a(u)) s++;
    for (; 0 < l - s; ) e = a(e), l--;
    for (; 0 < s - l; ) t = a(t), s--;
    for (; l--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = a(e), t = a(t);
    }
    return null;
  }
  var D = Object.assign, q = Symbol.for("react.element"), Z = Symbol.for("react.transitional.element"), Q = Symbol.for("react.portal"), ee = Symbol.for("react.fragment"), oe = Symbol.for("react.strict_mode"), ue = Symbol.for("react.profiler"), de = Symbol.for("react.consumer"), ae = Symbol.for("react.context"), G = Symbol.for("react.forward_ref"), le = Symbol.for("react.suspense"), ne = Symbol.for("react.suspense_list"), re = Symbol.for("react.memo"), F = Symbol.for("react.lazy"), w = Symbol.for("react.activity"), ie = Symbol.for("react.legacy_hidden"), me = Symbol.for("react.memo_cache_sentinel"), T = Symbol.for("react.view_transition"), I = Symbol.for("react.recoverable"), se = Symbol.iterator;
  function ce(e) {
    return e === null || typeof e != "object" ? null : (e = se && e[se] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var z = Symbol.for("react.client.reference");
  function ye(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === z ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ee:
        return "Fragment";
      case ue:
        return "Profiler";
      case oe:
        return "StrictMode";
      case le:
        return "Suspense";
      case ne:
        return "SuspenseList";
      case w:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Q:
          return "Portal";
        case ae:
          return e.displayName || "Context";
        case de:
          return (e._context.displayName || "Context") + ".Consumer";
        case G:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case re:
          return t = e.displayName || null, t !== null ? t : ye(e.type) || "Memo";
        case F:
          t = e._payload, e = e._init;
          try {
            return ye(e(t));
          } catch {
          }
      }
    return null;
  }
  var he = Array.isArray, fe = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ve = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ne = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, et = [], ct = -1;
  function it(e) {
    return { current: e };
  }
  function He(e) {
    0 > ct || (e.current = et[ct], et[ct] = null, ct--);
  }
  function Te(e, t) {
    ct++, et[ct] = e.current, e.current = t;
  }
  var pt = it(null), Pt = it(null), Ft = it(null), Pn = it(null);
  function ia(e, t) {
    switch (Te(Ft, t), Te(Pt, e), Te(pt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = up(t), e = cp(t, e);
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
    He(pt), Te(pt, e);
  }
  function Ae() {
    He(pt), He(Pt), He(Ft);
  }
  function nn(e) {
    var t = e.memoizedState;
    t !== null && (Ri._currentValue = t.memoizedState, Te(Pn, e)), t = pt.current;
    var a = cp(t, e.type);
    t !== a && (Te(Pt, e), Te(pt, a));
  }
  function _e(e) {
    Pt.current === e && (He(pt), He(Pt)), Pn.current === e && (He(Pn), Ri._currentValue = Ne);
  }
  var Ye, st;
  function Kt(e) {
    if (Ye === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Ye = t && t[1] || "", st = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ye + e + st;
  }
  var oa = !1;
  function an(e, t) {
    if (!e || oa) return "";
    oa = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var W = function() {
                throw Error();
              };
              if (Object.defineProperty(W.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(W, []);
                } catch (ge) {
                  var L = ge;
                }
                Reflect.construct(e, [], W);
              } else {
                try {
                  W.call();
                } catch (ge) {
                  L = ge;
                }
                W = !1;
                try {
                  var V = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), W = !0, new e();
                } finally {
                  W && (V !== void 0 ? Object.defineProperty(e.prototype, "props", V) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ge) {
                L = ge;
              }
              (W = e()) && typeof W.catch == "function" && W.catch(function() {
              });
            }
          } catch (ge) {
            if (ge && L && typeof ge.stack == "string")
              return [ge.stack, L.stack];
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
      var u = l.DetermineComponentFrameRoot(), p = u[0], A = u[1];
      if (p && A) {
        var M = p.split(`
`), H = A.split(`
`);
        for (s = l = 0; l < M.length && !M[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; s < H.length && !H[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (l === M.length || s === H.length)
          for (l = M.length - 1, s = H.length - 1; 1 <= l && 0 <= s && M[l] !== H[s]; )
            s--;
        for (; 1 <= l && 0 <= s; l--, s--)
          if (M[l] !== H[s]) {
            if (l !== 1 || s !== 1)
              do
                if (l--, s--, 0 > s || M[l] !== H[s]) {
                  var X = `
` + M[l].replace(" at new ", " at ");
                  return e.displayName && X.includes("<anonymous>") && (X = X.replace("<anonymous>", e.displayName)), X;
                }
              while (1 <= l && 0 <= s);
            break;
          }
      }
    } finally {
      oa = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? Kt(a) : "";
  }
  function Fl(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Kt(e.type);
      case 16:
        return Kt("Lazy");
      case 13:
        return e.child !== t && t !== null ? Kt("Suspense Fallback") : Kt("Suspense");
      case 19:
        return Kt("SuspenseList");
      case 0:
      case 15:
        return an(e.type, !1);
      case 11:
        return an(e.type.render, !1);
      case 1:
        return an(e.type, !0);
      case 31:
        return Kt("Activity");
      case 30:
        return Kt("ViewTransition");
      default:
        return "";
    }
  }
  function Ma(e) {
    try {
      var t = "", a = null;
      do
        t += Fl(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Kl = Object.prototype.hasOwnProperty, gl = n.unstable_scheduleCallback, hl = n.unstable_cancelCallback, cr = n.unstable_shouldYield, fr = n.unstable_requestPaint, qt = n.unstable_now, dr = n.unstable_getCurrentPriorityLevel, Xi = n.unstable_ImmediatePriority, Fi = n.unstable_UserBlockingPriority, pl = n.unstable_NormalPriority, mr = n.unstable_LowPriority, Ki = n.unstable_IdlePriority, qn = n.log, Su = n.unstable_setDisableYieldValue, vl = null, vt = null;
  function On(e) {
    if (typeof qn == "function" && Su(e), vt && typeof vt.setStrictMode == "function")
      try {
        vt.setStrictMode(vl, e);
      } catch {
      }
  }
  var Vt = Math.clz32 ? Math.clz32 : pr, gr = Math.log, hr = Math.LN2;
  function pr(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (gr(e) / hr | 0) | 0;
  }
  var yl = 256, wt = 262144, ka = 4194304;
  function Da(e) {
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
  function Qi(e, t, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var s = 0, u = e.suspendedLanes, p = e.pingedLanes;
    e = e.warmLanes;
    var A = l & 134217727;
    return A !== 0 ? (l = A & ~u, l !== 0 ? s = Da(l) : (p &= A, p !== 0 ? s = Da(p) : a || (a = A & ~e, a !== 0 && (s = Da(a))))) : (A = l & ~u, A !== 0 ? s = Da(A) : p !== 0 ? s = Da(p) : a || (a = l & ~e, a !== 0 && (s = Da(a)))), s === 0 ? 0 : t !== 0 && t !== s && (t & u) === 0 && (u = s & -s, a = t & -t, u >= a || u === 32 && (a & 4194048) !== 0) ? t : s;
  }
  function Oa(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Zi(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var l = 31 - Vt(a), s = 1 << l;
        t |= e[l], a &= ~s;
      }
    return t;
  }
  function vr(e, t) {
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
  function Ji() {
    var e = ka;
    return ka <<= 1, (ka & 62914560) === 0 && (ka = 4194304), e;
  }
  function $(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Y(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function te(e, t, a, l, s, u) {
    var p = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var A = e.entanglements, M = e.expirationTimes, H = e.hiddenUpdates;
    for (a = p & ~a; 0 < a; ) {
      var X = 31 - Vt(a), W = 1 << X;
      A[X] = 0, M[X] = -1;
      var L = H[X];
      if (L !== null)
        for (H[X] = null, X = 0; X < L.length; X++) {
          var V = L[X];
          V !== null && (V.lane &= -536870913);
        }
      a &= ~W;
    }
    l !== 0 && be(e, l, 0), u !== 0 && s === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(p & ~t));
  }
  function be(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var l = 31 - Vt(t);
    e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
  }
  function Oe(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var l = 31 - Vt(a), s = 1 << l;
      s & t | e[l] & t && (e[l] |= t), a &= ~s;
    }
  }
  function Ue(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : Ie(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function Ie(e) {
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
  function Le(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function yt() {
    var e = ve.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Xp(e.type));
  }
  function Sn(e, t) {
    var a = ve.p;
    try {
      return ve.p = e, t();
    } finally {
      ve.p = a;
    }
  }
  var mt = Math.random().toString(36).slice(2), tt = "__reactFiber$" + mt, Gt = "__reactProps$" + mt, wa = "__reactContainer$" + mt, bl = "__reactEvents$" + mt, yr = "__reactListeners$" + mt, br = "__reactHandles$" + mt, Vn = "__reactResources$" + mt, Yt = "__reactMarker$" + mt, ra = "__reactLoad$" + mt;
  function xl(e) {
    delete e[tt], delete e[Gt], delete e[yr], delete e[br];
  }
  function Gn(e) {
    var t;
    if (t = e[tt]) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[wa] || a[tt]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = Tp(e); e !== null; ) {
            if (a = e[tt]) return a;
            e = Tp(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function Ra(e) {
    if (e = e[tt] || e[wa]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function ja(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Nt(e) {
    var t = e[Vn];
    return t || (t = e[Vn] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ot(e) {
    e[Yt] = !0;
  }
  function Vd(e) {
    e[ra] = void 0;
  }
  var Gd = /* @__PURE__ */ new Set(), Yd = {};
  function Sl(e, t) {
    Ql(e, t), Ql(e + "Capture", t);
  }
  function Ql(e, t) {
    for (Yd[e] = t, e = 0; e < t.length; e++)
      Gd.add(t[e]);
  }
  var ty = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Xd = {}, Fd = {};
  function ny(e) {
    return Kl.call(Fd, e) ? !0 : Kl.call(Xd, e) ? !1 : ty.test(e) ? Fd[e] = !0 : (Xd[e] = !0, !1);
  }
  var qe = !1;
  function Kd() {
    var e = qe;
    return qe = !1, e;
  }
  function xr(e, t, a) {
    if (ny(t))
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
  function Sr(e, t, a) {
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
  function sa(e, t, a, l) {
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
  function dn(e) {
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
  function Qd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ay(e, t, a) {
    var l = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var s = l.get, u = l.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return s.call(this);
        },
        set: function(p) {
          a = "" + p, u.call(this, p);
        }
      }), Object.defineProperty(e, t, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(p) {
          a = "" + p;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function _u(e) {
    if (!e._valueTracker) {
      var t = Qd(e) ? "checked" : "value";
      e._valueTracker = ay(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Zd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = Qd(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  var ly = /[\n"\\]/g;
  function _n(e) {
    return e.replace(
      ly,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Au(e, t, a, l, s, u, p, A) {
    e.name = "", p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? e.type = p : e.removeAttribute("type"), t != null ? p === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + dn(t)) : e.value !== "" + dn(t) && (e.value = "" + dn(t)) : p !== "submit" && p !== "reset" || e.removeAttribute("value"), t != null ? p === "number" && e.value == t ? Eu(e, dn(e.value)) : Eu(e, dn(t)) : a != null ? Eu(e, dn(a)) : l != null && e.removeAttribute("value"), s == null && u != null && (e.defaultChecked = !!u), s != null && (e.checked = s && typeof s != "function" && typeof s != "symbol"), A != null && typeof A != "function" && typeof A != "symbol" && typeof A != "boolean" ? e.name = "" + dn(A) : e.removeAttribute("name");
  }
  function Jd(e, t, a, l, s, u, p, A) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || a != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        _u(e);
        return;
      }
      a = a != null ? "" + dn(a) : "", t = t != null ? "" + dn(t) : a, A || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? s, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = A ? e.checked : !!l, e.defaultChecked = !!l, p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" && (e.name = p), _u(e);
  }
  function Eu(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Zl(e, t, a, l) {
    if (e = e.options, t) {
      t = {};
      for (var s = 0; s < a.length; s++)
        t["$" + a[s]] = !0;
      for (a = 0; a < e.length; a++)
        s = t.hasOwnProperty("$" + e[a].value), e[a].selected !== s && (e[a].selected = s), s && l && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + dn(a), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === a) {
          e[s].selected = !0, l && (e[s].defaultSelected = !0);
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Wd(e, t, a) {
    if (t != null && (t = "" + dn(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + dn(a) : "";
  }
  function em(e, t, a, l) {
    if (t == null) {
      if (l != null) {
        if (a != null) throw Error(r(92));
        if (he(l)) {
          if (1 < l.length) throw Error(r(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), t = a;
    }
    a = dn(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), _u(e);
  }
  function Jl(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var iy = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function tm(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || iy.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function nm(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", qe = !0);
      for (var s in t)
        l = t[s], t.hasOwnProperty(s) && a[s] !== l && (tm(e, s, l), qe = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && tm(e, u, t[u]);
  }
  function Cu(e) {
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
  var oy = /* @__PURE__ */ new Map([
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
  ]), ry = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function _r(e) {
    return ry.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Yn() {
  }
  var Nu = null;
  function Tu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Wl = null, ei = null;
  function am(e) {
    var t = Ra(e);
    if (t && (e = t.stateNode)) {
      var a = e[Gt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Au(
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
              'input[name="' + _n(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var l = a[t];
              if (l !== e && l.form === e.form) {
                var s = l[Gt] || null;
                if (!s) throw Error(r(90));
                Au(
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
              l = a[t], l.form === e.form && Zd(l);
          }
          break e;
        case "textarea":
          Wd(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && Zl(e, !!a.multiple, t, !1);
      }
    }
  }
  var Mu = !1;
  function lm(e, t, a) {
    if (Mu) return e(t, a);
    Mu = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (Mu = !1, (Wl !== null || ei !== null) && (_s(), Wl && (t = Wl, e = ei, ei = Wl = null, am(t), e)))
        for (t = 0; t < e.length; t++) am(e[t]);
    }
  }
  function Wi(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[Gt] || null;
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
  var ua = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ku = !1;
  if (ua)
    try {
      var eo = {};
      Object.defineProperty(eo, "passive", {
        get: function() {
          ku = !0;
        }
      }), window.addEventListener("test", eo, eo), window.removeEventListener("test", eo, eo);
    } catch {
      ku = !1;
    }
  var Ua = null, Du = null, Ar = null;
  function im() {
    if (Ar) return Ar;
    var e, t = Du, a = t.length, l, s = "value" in Ua ? Ua.value : Ua.textContent, u = s.length;
    for (e = 0; e < a && t[e] === s[e]; e++) ;
    var p = a - e;
    for (l = 1; l <= p && t[a - l] === s[u - l]; l++) ;
    return Ar = s.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Er(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Cr() {
    return !0;
  }
  function om() {
    return !1;
  }
  function Qt(e) {
    function t(a, l, s, u, p) {
      this._reactName = a, this._targetInst = s, this.type = l, this.nativeEvent = u, this.target = p, this.currentTarget = null;
      for (var A in e)
        e.hasOwnProperty(A) && (a = e[A], this[A] = a ? a(u) : u[A]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Cr : om, this.isPropagationStopped = om, this;
    }
    return D(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Cr);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Cr);
      },
      persist: function() {
      },
      isPersistent: Cr
    }), t;
  }
  var za = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Nr = Qt(za), to = D({}, za, { view: 0, detail: 0 }), sy = Qt(to), Ou, wu, no, Tr = D({}, to, {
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
    getModifierState: ju,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== no && (no && e.type === "mousemove" ? (Ou = e.screenX - no.screenX, wu = e.screenY - no.screenY) : wu = Ou = 0, no = e), Ou);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : wu;
    }
  }), rm = Qt(Tr), uy = D({}, Tr, { dataTransfer: 0 }), cy = Qt(uy), fy = D({}, to, { relatedTarget: 0 }), Ru = Qt(fy), dy = D({}, za, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), my = Qt(dy), gy = D({}, za, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), hy = Qt(gy), py = D({}, za, { data: 0 }), sm = Qt(py), vy = {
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
  }, yy = {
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
  }, by = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function xy(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = by[e]) ? !!t[e] : !1;
  }
  function ju() {
    return xy;
  }
  var Sy = D({}, to, {
    key: function(e) {
      if (e.key) {
        var t = vy[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Er(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? yy[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ju,
    charCode: function(e) {
      return e.type === "keypress" ? Er(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Er(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), _y = Qt(Sy), Ay = D({}, Tr, {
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
  }), um = Qt(Ay), Ey = D({}, za, { submitter: 0 }), Cy = Qt(Ey), Ny = D({}, to, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ju
  }), Ty = Qt(Ny), My = D({}, za, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ky = Qt(My), Dy = D({}, Tr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Oy = Qt(Dy), wy = D({}, za, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Ry = Qt(wy), jy = [9, 13, 27, 32], Uu = ua && "CompositionEvent" in window, ao = null;
  ua && "documentMode" in document && (ao = document.documentMode);
  var Uy = ua && "TextEvent" in window && !ao, cm = ua && (!Uu || ao && 8 < ao && 11 >= ao), fm = " ", dm = !1;
  function mm(e, t) {
    switch (e) {
      case "keyup":
        return jy.indexOf(t.keyCode) !== -1;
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
  function gm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ti = !1;
  function zy(e, t) {
    switch (e) {
      case "compositionend":
        return gm(t);
      case "keypress":
        return t.which !== 32 ? null : (dm = !0, fm);
      case "textInput":
        return e = t.data, e === fm && dm ? null : e;
      default:
        return null;
    }
  }
  function $y(e, t) {
    if (ti)
      return e === "compositionend" || !Uu && mm(e, t) ? (e = im(), Ar = Du = Ua = null, ti = !1, e) : null;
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
        return cm && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Ly = {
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
  function hm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ly[e.type] : t === "textarea";
  }
  function pm(e, t, a, l) {
    Wl ? ei ? ei.push(l) : ei = [l] : Wl = l, t = Ms(t, "onChange"), 0 < t.length && (a = new Nr(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var lo = null, io = null;
  function By(e) {
    ap(e, 0);
  }
  function Mr(e) {
    var t = ja(e);
    if (Zd(t)) return e;
  }
  function vm(e, t) {
    if (e === "change") return t;
  }
  var ym = !1;
  if (ua) {
    var zu;
    if (ua) {
      var $u = "oninput" in document;
      if (!$u) {
        var bm = document.createElement("div");
        bm.setAttribute("oninput", "return;"), $u = typeof bm.oninput == "function";
      }
      zu = $u;
    } else zu = !1;
    ym = zu && (!document.documentMode || 9 < document.documentMode);
  }
  function xm() {
    lo && (lo.detachEvent("onpropertychange", Sm), io = lo = null);
  }
  function Sm(e) {
    if (e.propertyName === "value" && Mr(io)) {
      var t = [];
      pm(
        t,
        io,
        e,
        Tu(e)
      ), lm(By, t);
    }
  }
  function Hy(e, t, a) {
    e === "focusin" ? (xm(), lo = t, io = a, lo.attachEvent("onpropertychange", Sm)) : e === "focusout" && xm();
  }
  function Iy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Mr(io);
  }
  function Py(e, t) {
    if (e === "click") return Mr(t);
  }
  function qy(e, t) {
    if (e === "input" || e === "change")
      return Mr(t);
  }
  function Vy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var mn = typeof Object.is == "function" ? Object.is : Vy;
  function oo(e, t) {
    if (mn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), l = Object.keys(t);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var s = a[l];
      if (!Kl.call(t, s) || !mn(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  function Lu(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function _m(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Am(e, t) {
    var a = _m(e);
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
      a = _m(a);
    }
  }
  function Em(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Em(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Cm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Lu(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Lu(e.document);
    }
    return t;
  }
  function Bu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Gy = ua && "documentMode" in document && 11 >= document.documentMode, ni = null, Hu = null, ro = null, Iu = !1;
  function Nm(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Iu || ni == null || ni !== Lu(l) || (l = ni, "selectionStart" in l && Bu(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), ro && oo(ro, l) || (ro = l, l = Ms(Hu, "onSelect"), 0 < l.length && (t = new Nr(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: l }), t.target = ni)));
  }
  function _l(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var ai = {
    animationend: _l("Animation", "AnimationEnd"),
    animationiteration: _l("Animation", "AnimationIteration"),
    animationstart: _l("Animation", "AnimationStart"),
    transitionrun: _l("Transition", "TransitionRun"),
    transitionstart: _l("Transition", "TransitionStart"),
    transitioncancel: _l("Transition", "TransitionCancel"),
    transitionend: _l("Transition", "TransitionEnd")
  }, Pu = {}, Tm = {};
  ua && (Tm = document.createElement("div").style, "AnimationEvent" in window || (delete ai.animationend.animation, delete ai.animationiteration.animation, delete ai.animationstart.animation), "TransitionEvent" in window || delete ai.transitionend.transition);
  function Al(e) {
    if (Pu[e]) return Pu[e];
    if (!ai[e]) return e;
    var t = ai[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Tm)
        return Pu[e] = t[a];
    return e;
  }
  var Mm = Al("animationend"), km = Al("animationiteration"), Dm = Al("animationstart"), Yy = Al("transitionrun"), Xy = Al("transitionstart"), Fy = Al("transitioncancel"), Om = Al("transitionend"), wm = /* @__PURE__ */ new Map(), qu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  qu.push("scrollEnd");
  function wn(e, t) {
    wm.set(e, t), Sl(t, [e]);
  }
  var Ky = 0;
  function ca(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = zn.identifierPrefix;
    var a = Ky++;
    return e = "_" + e + "t_" + a.toString(32) + "_", t.autoName = e;
  }
  function Rm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, a = Ai;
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
  function fa(e, t) {
    return e = Rm(e), t = Rm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var kr = typeof reportError == "function" ? reportError : function(e) {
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
  }, An = [], li = 0, Vu = 0;
  function Dr() {
    for (var e = li, t = Vu = li = 0; t < e; ) {
      var a = An[t];
      An[t++] = null;
      var l = An[t];
      An[t++] = null;
      var s = An[t];
      An[t++] = null;
      var u = An[t];
      if (An[t++] = null, l !== null && s !== null) {
        var p = l.pending;
        p === null ? s.next = s : (s.next = p.next, p.next = s), l.pending = s;
      }
      u !== 0 && jm(a, s, u);
    }
  }
  function Or(e, t, a, l) {
    An[li++] = e, An[li++] = t, An[li++] = a, An[li++] = l, Vu |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function Gu(e, t, a, l) {
    return Or(e, t, a, l), wr(e);
  }
  function El(e, t) {
    return Or(e, null, null, t), wr(e);
  }
  function jm(e, t, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var s = !1, u = e.return; u !== null; )
      u.childLanes |= a, l = u.alternate, l !== null && (l.childLanes |= a), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (s = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, s && t !== null && (s = 31 - Vt(a), e = u.hiddenUpdates, l = e[s], l === null ? e[s] = [t] : l.push(t), t.lane = a | 536870912), u) : null;
  }
  function wr(e) {
    if (50 < Do)
      throw Do = 0, Ss = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ii = {};
  function Qy(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ln(e, t, a, l) {
    return new Qy(e, t, a, l);
  }
  function Yu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function da(e, t) {
    var a = e.alternate;
    return a === null ? (a = ln(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 1206910976, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Um(e, t) {
    e.flags &= 1206910978;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Rr(e, t, a, l, s, u) {
    var p = 0;
    if (l = e, typeof l == "function") Yu(l) && (p = 1);
    else if (typeof l == "string")
      p = Ex(
        e,
        a,
        pt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case w:
          return e = ln(31, a, t, s), e.elementType = w, e.lanes = u, e;
        case ee:
          return Cl(a.children, s, u, t);
        case oe:
          p = 8, s |= 24;
          break;
        case ue:
          return e = ln(12, a, t, s | 2), e.elementType = ue, e.lanes = u, e;
        case le:
          return e = ln(13, a, t, s), e.elementType = le, e.lanes = u, e;
        case ne:
          return e = ln(19, a, t, s), e.elementType = ne, e.lanes = u, e;
        case ie:
        case T:
          return e = s | 32, e = ln(30, a, t, e), e.elementType = T, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case ae:
                p = 10;
                break e;
              case de:
                p = 9;
                break e;
              case G:
                p = 11;
                break e;
              case re:
                p = 14;
                break e;
              case F:
                p = 16, l = null;
                break e;
            }
          p = 29, a = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), l = null;
      }
    return t = ln(p, a, t, s), t.elementType = e, t.type = l, t.lanes = u, t;
  }
  function Cl(e, t, a, l) {
    return e = ln(7, e, l, t), e.lanes = a, e;
  }
  function Xu(e, t, a) {
    return e = ln(6, e, null, t), e.lanes = a, e;
  }
  function zm(e) {
    var t = ln(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Fu(e, t, a) {
    return t = ln(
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
  var $m = /* @__PURE__ */ new WeakMap();
  function En(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = $m.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Ma(t)
      }, $m.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Ma(t)
    };
  }
  var oi = [], ri = 0, jr = null, so = 0, Cn = [], Nn = 0, $a = null, Xn = 1, Fn = "";
  function ma(e, t) {
    oi[ri++] = so, oi[ri++] = jr, jr = e, so = t;
  }
  function Lm(e, t, a) {
    Cn[Nn++] = Xn, Cn[Nn++] = Fn, Cn[Nn++] = $a, $a = e;
    var l = Xn;
    e = Fn;
    var s = 32 - Vt(l) - 1;
    l &= ~(1 << s), a += 1;
    var u = 32 - Vt(t) + s;
    if (30 < u) {
      var p = s - s % 5;
      u = (l & (1 << p) - 1).toString(32), l >>= p, s -= p, Xn = 1 << 32 - Vt(t) + s | a << s | l, Fn = u + e;
    } else
      Xn = 1 << u | a << s | l, Fn = e;
  }
  function Ur(e) {
    e.return !== null && (ma(e, 1), Lm(e, 1, 0));
  }
  function Ku(e) {
    for (; e === jr; )
      jr = oi[--ri], oi[ri] = null, so = oi[--ri], oi[ri] = null;
    for (; e === $a; )
      $a = Cn[--Nn], Cn[Nn] = null, Fn = Cn[--Nn], Cn[Nn] = null, Xn = Cn[--Nn], Cn[Nn] = null;
  }
  function Bm(e, t) {
    Cn[Nn++] = Xn, Cn[Nn++] = Fn, Cn[Nn++] = $a, Xn = t.id, Fn = t.overflow, $a = e;
  }
  var Mt = null, at = null, we = !1, La = null, Tn = !1, Qu = Error(r(519));
  function Ba(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw uo(En(t, e)), Qu;
  }
  function Hm(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[tt] = e, t[Gt] = l, a) {
      case "dialog":
        je("cancel", t), je("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        je("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < wo.length; a++)
          je(wo[a], t);
        break;
      case "source":
        je("error", t);
        break;
      case "img":
      case "image":
      case "link":
        je("error", t), je("load", t);
        break;
      case "details":
        je("toggle", t);
        break;
      case "input":
        je("invalid", t), Jd(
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
        je("invalid", t);
        break;
      case "textarea":
        je("invalid", t), em(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || rp(t.textContent, a) ? (l.popover != null && (je("beforetoggle", t), je("toggle", t)), l.onScroll != null && je("scroll", t), l.onScrollEnd != null && je("scrollend", t), l.onClick != null && (t.onclick = Yn), t = !0) : t = !1, t || Ba(e, !0);
  }
  function zr(e) {
    for (Mt = e.return; Mt; )
      switch (Mt.tag) {
        case 5:
        case 31:
        case 13:
          Tn = !1;
          return;
        case 27:
        case 3:
          Tn = !0;
          return;
        default:
          Mt = Mt.return;
      }
  }
  function si(e) {
    if (e !== Mt) return !1;
    if (!we) return zr(e), we = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || Tf(e.type, e.memoizedProps)), a = !a), a && at && Ba(e), zr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      at = Np(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      at = Np(e);
    } else
      t === 27 ? (t = at, tl(e.type) ? (e = zf, zf = null, at = e) : at = t) : at = Mt ? kn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Nl() {
    at = Mt = null, we = !1;
  }
  function Zu() {
    var e = La;
    return e !== null && (sn === null ? sn = e : sn.push.apply(
      sn,
      e
    ), La = null), e;
  }
  function uo(e) {
    La === null ? La = [e] : La.push(e);
  }
  var Ju = it(null), Tl = null, ga = null;
  function Ha(e, t, a) {
    Te(Ju, t._currentValue), t._currentValue = a;
  }
  function ha(e) {
    e._currentValue = Ju.current, He(Ju);
  }
  function $r(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function Wu(e, t, a, l) {
    var s = e.child;
    for (s !== null && (s.return = e); s !== null; ) {
      var u = s.dependencies;
      if (u !== null) {
        var p = s.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var A = u;
          u = s;
          for (var M = 0; M < t.length; M++)
            if (A.context === t[M]) {
              u.lanes |= a, A = u.alternate, A !== null && (A.lanes |= a), $r(
                u.return,
                a,
                e
              ), l || (p = null);
              break e;
            }
          u = A.next;
        }
      } else if (s.tag === 18) {
        if (p = s.return, p === null) throw Error(r(341));
        p.lanes |= a, u = p.alternate, u !== null && (u.lanes |= a), $r(p, a, e), p = null;
      } else
        s.tag === 13 && s.memoizedState !== null && s.memoizedState.dehydrated === null ? (s.lanes |= a, p = s.alternate, p !== null && (p.lanes |= a), $r(
          s.return,
          a,
          e
        ), p = s.child, p = p !== null ? p.sibling : null) : p = s.child;
      if (p !== null) p.return = s;
      else
        for (p = s; p !== null; ) {
          if (p === e) {
            p = null;
            break;
          }
          if (s = p.sibling, s !== null) {
            s.return = p.return, p = s;
            break;
          }
          p = p.return;
        }
      s = p;
    }
  }
  function Ml(e, t, a, l) {
    e = null;
    for (var s = t, u = !1; s !== null; ) {
      if (!u) {
        if ((s.flags & 524288) !== 0) u = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var p = s.alternate;
        if (p === null) throw Error(r(387));
        if (p = p.memoizedProps, p !== null) {
          var A = s.type;
          mn(s.pendingProps.value, p.value) || (e !== null ? e.push(A) : e = [A]);
        }
      } else if (s === Pn.current) {
        if (p = s.alternate, p === null) throw Error(r(387));
        p.memoizedState.memoizedState !== s.memoizedState.memoizedState && (e !== null ? e.push(Ri) : e = [Ri]);
      }
      s = s.return;
    }
    return e !== null && Wu(
      t,
      e,
      a,
      l
    ), t.flags |= 262144, e !== null;
  }
  function Lr(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!mn(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function kl(e) {
    Tl = e, ga = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Rt(e) {
    return Im(Tl, e);
  }
  function Br(e, t) {
    return Tl === null && kl(e), Im(e, t);
  }
  function Im(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, ga === null) {
      if (e === null) throw Error(r(308));
      ga = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else ga = ga.next = t;
    return a;
  }
  var Zy = typeof AbortController < "u" ? AbortController : function() {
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
  }, Jy = n.unstable_scheduleCallback, Wy = n.unstable_NormalPriority, bt = {
    $$typeof: ae,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ec() {
    return {
      controller: new Zy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function co(e) {
    e.refCount--, e.refCount === 0 && Jy(Wy, function() {
      e.controller.abort();
    });
  }
  function Pm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var a = e.transitionTypes;
      for (a === null && (a = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var fo = null;
  function eb(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var mo = null, tc = 0, Dl = 0, ui = null;
  function tb(e, t) {
    if (mo === null) {
      var a = mo = [];
      tc = 0, Dl = yf(), ui = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return tc++, t.then(qm, qm), t;
  }
  function qm() {
    if (--tc === 0 && (fo = null, mo !== null)) {
      ui !== null && (ui.status = "fulfilled");
      var e = mo;
      mo = null, Dl = 0, ui = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function nb(e, t) {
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
  var Vm = fe.S;
  fe.S = function(e, t) {
    if (zh = qt(), typeof t == "object" && t !== null && typeof t.then == "function" && tb(e, t), fo !== null)
      for (var a = Ti; a !== null; )
        Pm(a, fo), a = a.next;
    if (a = e.types, a !== null) {
      for (var l = Ti; l !== null; )
        Pm(l, a), l = l.next;
      if (Dl !== 0) {
        l = fo, l === null && (l = fo = []);
        for (var s = 0; s < a.length; s++) {
          var u = a[s];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    Vm !== null && Vm(e, t);
  };
  var Ol = it(null);
  function nc() {
    var e = Ol.current;
    return e !== null ? e : nt.pooledCache;
  }
  function Hr(e, t) {
    t === null ? Te(Ol, Ol.current) : Te(Ol, t.pool);
  }
  function Gm() {
    var e = nc();
    return e === null ? null : { parent: bt._currentValue, pool: e };
  }
  var ci = Error(r(460)), ac = Error(r(474)), Ir = Error(r(542)), Pr = { then: function() {
  } };
  function Ym(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Xm(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Yn, Yn), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Km(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Yn, Yn);
        else {
          if (e = nt, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, Km(e), e;
        }
        throw Rl = t, ci;
    }
  }
  function wl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Rl = a, ci) : a;
    }
  }
  var Rl = null;
  function Fm() {
    if (Rl === null) throw Error(r(459));
    var e = Rl;
    return Rl = null, e;
  }
  function Km(e) {
    if (e === ci || e === Ir)
      throw Error(r(483));
  }
  var fi = null, go = 0;
  function qr(e) {
    var t = go;
    return go += 1, fi === null && (fi = []), Xm(fi, e, t);
  }
  function Ia(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Vr(e, t) {
    throw t.$$typeof === q ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Qm(e) {
    function t(B, U) {
      if (e) {
        var P = B.deletions;
        P === null ? (B.deletions = [U], B.flags |= 16) : P.push(U);
      }
    }
    function a(B, U) {
      if (!e) return null;
      for (; U !== null; )
        t(B, U), U = U.sibling;
      return null;
    }
    function l(B) {
      for (var U = /* @__PURE__ */ new Map(); B !== null; )
        B.key === null ? U.set(B.index, B) : U.set(B.key, B), B = B.sibling;
      return U;
    }
    function s(B, U) {
      return B = da(B, U), B.index = 0, B.sibling = null, B;
    }
    function u(B, U, P) {
      return B.index = P, e ? (P = B.alternate, P !== null ? (P = P.index, P < U ? (B.flags |= 2, U) : P) : (B.flags |= 134217730, U)) : (B.flags |= 1048576, U);
    }
    function p(B) {
      return e && B.alternate === null && (B.flags |= 134217730), B;
    }
    function A(B, U, P, J) {
      return U === null || U.tag !== 6 ? (U = Xu(P, B.mode, J), U.return = B, U) : (U = s(U, P), U.return = B, U);
    }
    function M(B, U, P, J) {
      var pe = P.type;
      return pe === ee ? (B = X(
        B,
        U,
        P.props.children,
        J,
        P.key
      ), Ia(B, P), B) : U !== null && (U.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === F && wl(pe) === U.type) ? (U = s(U, P.props), Ia(U, P), U.return = B, U) : (U = Rr(
        P.type,
        P.key,
        P.props,
        null,
        B.mode,
        J
      ), Ia(U, P), U.return = B, U);
    }
    function H(B, U, P, J) {
      return U === null || U.tag !== 4 || U.stateNode.containerInfo !== P.containerInfo || U.stateNode.implementation !== P.implementation ? (U = Fu(P, B.mode, J), U.return = B, U) : (U = s(U, P.children || []), U.return = B, U);
    }
    function X(B, U, P, J, pe) {
      return U === null || U.tag !== 7 ? (U = Cl(
        P,
        B.mode,
        J,
        pe
      ), U.return = B, U) : (U = s(U, P), U.return = B, U);
    }
    function W(B, U, P) {
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return U = Xu(
          "" + U,
          B.mode,
          P
        ), U.return = B, U;
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case Z:
            return P = Rr(
              U.type,
              U.key,
              U.props,
              null,
              B.mode,
              P
            ), Ia(P, U), P.return = B, P;
          case Q:
            return U = Fu(
              U,
              B.mode,
              P
            ), U.return = B, U;
          case F:
            return U = wl(U), W(B, U, P);
        }
        if (he(U) || ce(U))
          return U = Cl(
            U,
            B.mode,
            P,
            null
          ), U.return = B, U;
        if (typeof U.then == "function")
          return W(B, qr(U), P);
        if (U.$$typeof === ae)
          return W(
            B,
            Br(B, U),
            P
          );
        Vr(B, U);
      }
      return null;
    }
    function L(B, U, P, J) {
      var pe = U !== null ? U.key : null;
      if (typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint")
        return pe !== null ? null : A(B, U, "" + P, J);
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case Z:
            return P.key === pe ? M(B, U, P, J) : null;
          case Q:
            return P.key === pe ? H(B, U, P, J) : null;
          case F:
            return P = wl(P), L(B, U, P, J);
        }
        if (he(P) || ce(P))
          return pe !== null ? null : X(B, U, P, J, null);
        if (typeof P.then == "function")
          return L(
            B,
            U,
            qr(P),
            J
          );
        if (P.$$typeof === ae)
          return L(
            B,
            U,
            Br(B, P),
            J
          );
        Vr(B, P);
      }
      return null;
    }
    function V(B, U, P, J, pe) {
      if (typeof J == "string" && J !== "" || typeof J == "number" || typeof J == "bigint")
        return B = B.get(P) || null, A(U, B, "" + J, pe);
      if (typeof J == "object" && J !== null) {
        switch (J.$$typeof) {
          case Z:
            return B = B.get(
              J.key === null ? P : J.key
            ) || null, M(U, B, J, pe);
          case Q:
            return B = B.get(
              J.key === null ? P : J.key
            ) || null, H(U, B, J, pe);
          case F:
            return J = wl(J), V(
              B,
              U,
              P,
              J,
              pe
            );
        }
        if (he(J) || ce(J))
          return B = B.get(P) || null, X(U, B, J, pe, null);
        if (typeof J.then == "function")
          return V(
            B,
            U,
            P,
            qr(J),
            pe
          );
        if (J.$$typeof === ae)
          return V(
            B,
            U,
            P,
            Br(U, J),
            pe
          );
        Vr(U, J);
      }
      return null;
    }
    function ge(B, U, P, J) {
      for (var pe = null, $e = null, Se = U, Ce = U = 0, _t = null; Se !== null && Ce < P.length; Ce++) {
        Se.index > Ce ? (_t = Se, Se = null) : _t = Se.sibling;
        var Be = L(
          B,
          Se,
          P[Ce],
          J
        );
        if (Be === null) {
          Se === null && (Se = _t);
          break;
        }
        e && Se && Be.alternate === null && t(B, Se), U = u(Be, U, Ce), $e === null ? pe = Be : $e.sibling = Be, $e = Be, Se = _t;
      }
      if (Ce === P.length)
        return a(B, Se), we && ma(B, Ce), pe;
      if (Se === null) {
        for (; Ce < P.length; Ce++)
          Se = W(B, P[Ce], J), Se !== null && (U = u(
            Se,
            U,
            Ce
          ), $e === null ? pe = Se : $e.sibling = Se, $e = Se);
        return we && ma(B, Ce), pe;
      }
      for (Se = l(Se); Ce < P.length; Ce++)
        _t = V(
          Se,
          B,
          Ce,
          P[Ce],
          J
        ), _t !== null && (e && (Be = _t.alternate, Be !== null && Se.delete(Be.key === null ? Ce : Be.key)), U = u(
          _t,
          U,
          Ce
        ), $e === null ? pe = _t : $e.sibling = _t, $e = _t);
      return e && Se.forEach(function(ol) {
        return t(B, ol);
      }), we && ma(B, Ce), pe;
    }
    function xe(B, U, P, J) {
      if (P == null) throw Error(r(151));
      for (var pe = null, $e = null, Se = U, Ce = U = 0, _t = null, Be = P.next(); Se !== null && !Be.done; Ce++, Be = P.next()) {
        Se.index > Ce ? (_t = Se, Se = null) : _t = Se.sibling;
        var ol = L(B, Se, Be.value, J);
        if (ol === null) {
          Se === null && (Se = _t);
          break;
        }
        e && Se && ol.alternate === null && t(B, Se), U = u(ol, U, Ce), $e === null ? pe = ol : $e.sibling = ol, $e = ol, Se = _t;
      }
      if (Be.done)
        return a(B, Se), we && ma(B, Ce), pe;
      if (Se === null) {
        for (; !Be.done; Ce++, Be = P.next())
          Be = W(B, Be.value, J), Be !== null && (U = u(Be, U, Ce), $e === null ? pe = Be : $e.sibling = Be, $e = Be);
        return we && ma(B, Ce), pe;
      }
      for (Se = l(Se); !Be.done; Ce++, Be = P.next())
        Be = V(Se, B, Ce, Be.value, J), Be !== null && (e && (_t = Be.alternate, _t !== null && Se.delete(
          _t.key === null ? Ce : _t.key
        )), U = u(Be, U, Ce), $e === null ? pe = Be : $e.sibling = Be, $e = Be);
      return e && Se.forEach(function(zx) {
        return t(B, zx);
      }), we && ma(B, Ce), pe;
    }
    function De(B, U, P, J) {
      if (typeof P == "object" && P !== null && P.type === ee && P.key === null && P.props.ref === void 0 && (P = P.props.children), typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case Z:
            e: {
              for (var pe = P.key; U !== null; ) {
                if (U.key === pe) {
                  if (pe = P.type, pe === ee) {
                    if (U.tag === 7) {
                      a(
                        B,
                        U.sibling
                      ), J = s(
                        U,
                        P.props.children
                      ), Ia(J, P), J.return = B, B = J;
                      break e;
                    }
                  } else if (U.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === F && wl(pe) === U.type) {
                    a(
                      B,
                      U.sibling
                    ), J = s(U, P.props), Ia(J, P), J.return = B, B = J;
                    break e;
                  }
                  a(B, U);
                  break;
                } else t(B, U);
                U = U.sibling;
              }
              P.type === ee ? (J = Cl(
                P.props.children,
                B.mode,
                J,
                P.key
              ), Ia(J, P), J.return = B, B = J) : (J = Rr(
                P.type,
                P.key,
                P.props,
                null,
                B.mode,
                J
              ), Ia(J, P), J.return = B, B = J);
            }
            return p(B);
          case Q:
            e: {
              for (pe = P.key; U !== null; ) {
                if (U.key === pe)
                  if (U.tag === 4 && U.stateNode.containerInfo === P.containerInfo && U.stateNode.implementation === P.implementation) {
                    a(
                      B,
                      U.sibling
                    ), J = s(U, P.children || []), J.return = B, B = J;
                    break e;
                  } else {
                    a(B, U);
                    break;
                  }
                else t(B, U);
                U = U.sibling;
              }
              J = Fu(P, B.mode, J), J.return = B, B = J;
            }
            return p(B);
          case F:
            return P = wl(P), De(
              B,
              U,
              P,
              J
            );
        }
        if (he(P))
          return ge(
            B,
            U,
            P,
            J
          );
        if (ce(P)) {
          if (pe = ce(P), typeof pe != "function") throw Error(r(150));
          return P = pe.call(P), xe(
            B,
            U,
            P,
            J
          );
        }
        if (typeof P.then == "function")
          return De(
            B,
            U,
            qr(P),
            J
          );
        if (P.$$typeof === ae)
          return De(
            B,
            U,
            Br(B, P),
            J
          );
        Vr(B, P);
      }
      return typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint" ? (P = "" + P, U !== null && U.tag === 6 ? (a(B, U.sibling), J = s(U, P), J.return = B, B = J) : (a(B, U), J = Xu(P, B.mode, J), J.return = B, B = J), p(B)) : a(B, U);
    }
    return function(B, U, P, J) {
      try {
        go = 0;
        var pe = De(
          B,
          U,
          P,
          J
        );
        return fi = null, pe;
      } catch (Se) {
        if (Se === ci || Se === Ir) throw Se;
        var $e = ln(29, Se, null, B.mode);
        return $e.lanes = J, $e.return = B, $e;
      } finally {
      }
    };
  }
  var jl = Qm(!0), Zm = Qm(!1), Pa = !1;
  function lc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ic(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function qa(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Va(e, t, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Ge & 2) !== 0) {
      var s = l.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), l.pending = t, t = wr(e), jm(e, null, a), t;
    }
    return Or(e, l, t, a), wr(e);
  }
  function ho(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Oe(e, a);
    }
  }
  function oc(e, t) {
    var a = e.updateQueue, l = e.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var s = null, u = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var p = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          u === null ? s = u = p : u = u.next = p, a = a.next;
        } while (a !== null);
        u === null ? s = u = t : u = u.next = t;
      } else s = u = t;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: u,
        shared: l.shared,
        callbacks: l.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var rc = !1;
  function po() {
    if (rc) {
      var e = ui;
      if (e !== null) throw e;
    }
  }
  function vo(e, t, a, l) {
    rc = !1;
    var s = e.updateQueue;
    Pa = !1;
    var u = s.firstBaseUpdate, p = s.lastBaseUpdate, A = s.shared.pending;
    if (A !== null) {
      s.shared.pending = null;
      var M = A, H = M.next;
      M.next = null, p === null ? u = H : p.next = H, p = M;
      var X = e.alternate;
      X !== null && (X = X.updateQueue, A = X.lastBaseUpdate, A !== p && (A === null ? X.firstBaseUpdate = H : A.next = H, X.lastBaseUpdate = M));
    }
    if (u !== null) {
      var W = s.baseState;
      p = 0, X = H = M = null, A = u;
      do {
        var L = A.lane & -536870913, V = L !== A.lane;
        if (V ? (ze & L) === L : (l & L) === L) {
          L !== 0 && L === Dl && (rc = !0), X !== null && (X = X.next = {
            lane: 0,
            tag: A.tag,
            payload: A.payload,
            callback: null,
            next: null
          });
          e: {
            var ge = e, xe = A;
            L = t;
            var De = a;
            switch (xe.tag) {
              case 1:
                if (ge = xe.payload, typeof ge == "function") {
                  W = ge.call(De, W, L);
                  break e;
                }
                W = ge;
                break e;
              case 3:
                ge.flags = ge.flags & -65537 | 128;
              case 0:
                if (ge = xe.payload, L = typeof ge == "function" ? ge.call(De, W, L) : ge, L == null) break e;
                W = D({}, W, L);
                break e;
              case 2:
                Pa = !0;
            }
          }
          L = A.callback, L !== null && (e.flags |= 64, V && (e.flags |= 8192), V = s.callbacks, V === null ? s.callbacks = [L] : V.push(L));
        } else
          V = {
            lane: L,
            tag: A.tag,
            payload: A.payload,
            callback: A.callback,
            next: null
          }, X === null ? (H = X = V, M = W) : X = X.next = V, p |= L;
        if (A = A.next, A === null) {
          if (A = s.shared.pending, A === null)
            break;
          V = A, A = V.next, V.next = null, s.lastBaseUpdate = V, s.shared.pending = null;
        }
      } while (!0);
      X === null && (M = W), s.baseState = M, s.firstBaseUpdate = H, s.lastBaseUpdate = X, u === null && (s.shared.lanes = 0), Za |= p, e.lanes = p, e.memoizedState = W;
    }
  }
  function Jm(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Wm(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Jm(a[e], t);
  }
  var Ga = it(null), Gr = it(0);
  function eg(e, t) {
    e = xa, Te(Gr, e), Te(Ga, t), xa = e | t.baseLanes;
  }
  function sc() {
    Te(Gr, xa), Te(Ga, Ga.current);
  }
  function uc() {
    xa = Gr.current, He(Ga), He(Gr);
  }
  var jt = it(null), Xt = null;
  function Ya(e) {
    var t = e.alternate;
    Te(Ut, Ut.current & 1), Te(jt, e), Xt === null && (t === null || Ga.current !== null || t.memoizedState !== null) && (Xt = e);
  }
  function cc(e) {
    Te(Ut, Ut.current), Te(jt, e), Xt === null && (Xt = e);
  }
  function tg(e) {
    e.tag === 22 ? (Te(Ut, Ut.current), Te(jt, e), Xt === null && (Xt = e)) : Xa();
  }
  function Xa() {
    Te(Ut, Ut.current), Te(jt, jt.current);
  }
  function gn(e) {
    He(jt), Xt === e && (Xt = null), He(Ut);
  }
  var Ut = it(0);
  function yo(e, t) {
    Te(jt, jt.current), Te(Ut, t);
  }
  function fc(e) {
    He(Ut), He(jt), Xt === e && (Xt = null);
  }
  function Yr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || jf(a) || Uf(a)))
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
  var pa = 0, ke = null, Je = null, xt = null, Xr = !1, di = !1, Ul = !1, Fr = 0, bo = 0, mi = null, ab = 0;
  function ft() {
    throw Error(r(321));
  }
  function dc(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!mn(e[a], t[a])) return !1;
    return !0;
  }
  function mc(e, t, a, l, s, u) {
    return pa = u, ke = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, fe.H = e === null || e.memoizedState === null ? Lg : Bg, Ul = !1, u = a(l, s), Ul = !1, di && (u = ag(
      t,
      a,
      l,
      s
    )), ng(e), u;
  }
  function ng(e) {
    fe.H = ts;
    var t = Je !== null && Je.next !== null;
    if (pa = 0, xt = Je = ke = null, Xr = !1, bo = 0, mi = null, t) throw Error(r(300));
    e === null || St || (e = e.dependencies, e !== null && Lr(e) && (St = !0));
  }
  function ag(e, t, a, l) {
    ke = e;
    var s = 0;
    do {
      if (di && (mi = null), bo = 0, di = !1, 25 <= s) throw Error(r(301));
      if (s += 1, xt = Je = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      fe.H = fb, u = t(a, l);
    } while (di);
    return u;
  }
  function lb() {
    var e = fe.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? xo(t) : t, e = e.useState()[0], (Je !== null ? Je.memoizedState : null) !== e && (ke.flags |= 1024), t;
  }
  function gc() {
    var e = Fr !== 0;
    return Fr = 0, e;
  }
  function hc(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function pc(e) {
    if (Xr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Xr = !1;
    }
    pa = 0, xt = Je = ke = null, di = !1, bo = Fr = 0, mi = null;
  }
  function Zt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return xt === null ? ke.memoizedState = xt = e : xt = xt.next = e, xt;
  }
  function gt() {
    if (Je === null) {
      var e = ke.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Je.next;
    var t = xt === null ? ke.memoizedState : xt.next;
    if (t !== null)
      xt = t, Je = e;
    else {
      if (e === null)
        throw ke.alternate === null ? Error(r(467)) : Error(r(310));
      Je = e, e = {
        memoizedState: Je.memoizedState,
        baseState: Je.baseState,
        baseQueue: Je.baseQueue,
        queue: Je.queue,
        next: null
      }, xt === null ? ke.memoizedState = xt = e : xt = xt.next = e;
    }
    return xt;
  }
  function Kr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function xo(e) {
    var t = bo;
    return bo += 1, mi === null && (mi = []), e = Xm(mi, e, t), t = ke, (xt === null ? t.memoizedState : xt.next) === null && (t = t.alternate, fe.H = t === null || t.memoizedState === null ? Lg : Bg), e;
  }
  function Qr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return xo(e);
      if (e.$$typeof === I) return;
      if (e.$$typeof === ae) return Rt(e);
    }
    throw Error(r(438, String(e)));
  }
  function vc(e) {
    var t = null, a = ke.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var l = ke.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
        data: l.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = Kr(), ke.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), l = 0; l < e; l++)
        a[l] = me;
    return t.index++, a;
  }
  function va(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Zr(e) {
    var t = gt();
    return yc(t, Je, e);
  }
  function yc(e, t, a) {
    var l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = a;
    var s = e.baseQueue, u = l.pending;
    if (u !== null) {
      if (s !== null) {
        var p = s.next;
        s.next = u.next, u.next = p;
      }
      t.baseQueue = s = u, l.pending = null;
    }
    if (u = e.baseState, s === null) e.memoizedState = u;
    else {
      t = s.next;
      var A = p = null, M = null, H = t, X = !1;
      do {
        var W = H.lane & -536870913;
        if (W !== H.lane ? (ze & W) === W : (pa & W) === W) {
          var L = H.revertLane;
          if (L === 0)
            M !== null && (M = M.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }), W === Dl && (X = !0);
          else if ((pa & L) === L) {
            H = H.next, L === Dl && (X = !0);
            continue;
          } else
            W = {
              lane: 0,
              revertLane: H.revertLane,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }, M === null ? (A = M = W, p = u) : M = M.next = W, ke.lanes |= L, Za |= L;
          W = H.action, Ul && a(u, W), u = H.hasEagerState ? H.eagerState : a(u, W);
        } else
          L = {
            lane: W,
            revertLane: H.revertLane,
            gesture: H.gesture,
            action: H.action,
            hasEagerState: H.hasEagerState,
            eagerState: H.eagerState,
            next: null
          }, M === null ? (A = M = L, p = u) : M = M.next = L, ke.lanes |= W, Za |= W;
        H = H.next;
      } while (H !== null && H !== t);
      if (M === null ? p = u : M.next = A, !mn(u, e.memoizedState) && (St = !0, X && (a = ui, a !== null)))
        throw a;
      e.memoizedState = u, e.baseState = p, e.baseQueue = M, l.lastRenderedState = u;
    }
    return s === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function bc(e) {
    var t = gt(), a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch, s = a.pending, u = t.memoizedState;
    if (s !== null) {
      a.pending = null;
      var p = s = s.next;
      do
        u = e(u, p.action), p = p.next;
      while (p !== s);
      mn(u, t.memoizedState) || (St = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), a.lastRenderedState = u;
    }
    return [u, l];
  }
  function lg(e, t, a) {
    var l = ke, s = gt(), u = we;
    if (u) {
      if (a === void 0) throw Error(r(407));
      a = a();
    } else a = t();
    var p = !mn(
      (Je || s).memoizedState,
      a
    );
    if (p && (s.memoizedState = a, St = !0), s = s.queue, _c(rg.bind(null, l, s, e), [
      e
    ]), e = s.getSnapshot !== t || p || xt !== null && (xt.memoizedState.tag & 1) !== 0, gi(
      e ? 9 : 8,
      { destroy: void 0 },
      og.bind(null, l, s, a, t),
      null
    ), e) {
      if (l.flags |= 2048, nt === null) throw Error(r(349));
      u || (pa & 127) !== 0 || ig(l, t, a);
    }
    return a;
  }
  function ig(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = ke.updateQueue, t === null ? (t = Kr(), ke.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function og(e, t, a, l) {
    t.value = a, t.getSnapshot = l, sg(t) && ug(e);
  }
  function rg(e, t, a) {
    return a(function() {
      sg(t) && ug(e);
    });
  }
  function sg(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !mn(e, a);
    } catch {
      return !0;
    }
  }
  function ug(e) {
    var t = El(e, 2);
    t !== null && un(t, e, 2);
  }
  function xc(e) {
    var t = Zt();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), Ul) {
        On(!0);
        try {
          a();
        } finally {
          On(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: va,
      lastRenderedState: e
    }, t;
  }
  function cg(e, t, a, l) {
    return e.baseState = a, yc(
      e,
      Je,
      typeof l == "function" ? l : va
    );
  }
  function ib(e, t, a, l, s) {
    if (es(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: s,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(p) {
          u.listeners.push(p);
        }
      };
      fe.T !== null ? a(!0) : u.isTransition = !1, l(u), a = t.pending, a === null ? (u.next = t.pending = u, fg(t, u)) : (u.next = a.next, t.pending = a.next = u);
    }
  }
  function fg(e, t) {
    var a = t.action, l = t.payload, s = e.state;
    if (t.isTransition) {
      var u = fe.T, p = {};
      p.types = u !== null ? u.types : null, fe.T = p;
      try {
        var A = a(s, l), M = fe.S;
        M !== null && M(p, A), dg(e, t, A);
      } catch (H) {
        Sc(e, t, H);
      } finally {
        u !== null && p.types !== null && (u.types = p.types), fe.T = u;
      }
    } else
      try {
        u = a(s, l), dg(e, t, u);
      } catch (H) {
        Sc(e, t, H);
      }
  }
  function dg(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        mg(e, t, l);
      },
      function(l) {
        return Sc(e, t, l);
      }
    ) : mg(e, t, a);
  }
  function mg(e, t, a) {
    t.status = "fulfilled", t.value = a, gg(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, fg(e, a)));
  }
  function Sc(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, gg(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function gg(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function hg(e, t) {
    return t;
  }
  function pg(e, t) {
    if (we) {
      var a = nt.formState;
      if (a !== null) {
        e: {
          var l = ke;
          if (we) {
            if (at) {
              t: {
                for (var s = at, u = Tn; s.nodeType !== 8; ) {
                  if (!u) {
                    s = null;
                    break t;
                  }
                  if (s = kn(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break t;
                  }
                }
                u = s.data, s = u === "F!" || u === "F" ? s : null;
              }
              if (s) {
                at = kn(
                  s.nextSibling
                ), l = s.data === "F!";
                break e;
              }
            }
            Ba(l);
          }
          l = !1;
        }
        l && (t = a[0]);
      }
    }
    return a = Zt(), a.memoizedState = a.baseState = t, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: hg,
      lastRenderedState: t
    }, a.queue = l, a = Ug.bind(
      null,
      ke,
      l
    ), l.dispatch = a, l = xc(!1), u = Tc.bind(
      null,
      ke,
      !1,
      l.queue
    ), l = Zt(), s = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = s, a = ib.bind(
      null,
      ke,
      s,
      u,
      a
    ), s.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function vg(e) {
    var t = gt();
    return yg(t, Je, e);
  }
  function yg(e, t, a) {
    if (t = yc(
      e,
      t,
      hg
    )[0], e = Zr(va)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var l = xo(t);
      } catch (p) {
        throw p === ci ? Ir : p;
      }
    else l = t;
    t = gt();
    var s = t.queue, u = s.dispatch;
    return a !== t.memoizedState && (ke.flags |= 2048, gi(
      9,
      { destroy: void 0 },
      ob.bind(null, s, a),
      null
    )), [l, u, e];
  }
  function ob(e, t) {
    e.action = t;
  }
  function bg(e) {
    var t = gt(), a = Je;
    if (a !== null)
      return yg(t, a, e);
    gt(), t = t.memoizedState, a = gt();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function gi(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = ke.updateQueue, t === null && (t = Kr(), ke.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function xg() {
    return gt().memoizedState;
  }
  function Jr(e, t, a, l) {
    var s = Zt();
    ke.flags |= e, s.memoizedState = gi(
      1 | t,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function Wr(e, t, a, l) {
    var s = gt();
    l = l === void 0 ? null : l;
    var u = s.memoizedState.inst;
    Je !== null && l !== null && dc(l, Je.memoizedState.deps) ? s.memoizedState = gi(t, u, a, l) : (ke.flags |= e, s.memoizedState = gi(
      1 | t,
      u,
      a,
      l
    ));
  }
  function Sg(e, t) {
    Jr(8390656, 8, e, t);
  }
  function _c(e, t) {
    Wr(2048, 8, e, t);
  }
  function rb(e) {
    ke.flags |= 4;
    var t = ke.updateQueue;
    if (t === null)
      t = Kr(), ke.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function _g(e) {
    var t = gt().memoizedState;
    return rb({ ref: t, nextImpl: e }), function() {
      if ((Ge & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Ag(e, t) {
    return Wr(4, 2, e, t);
  }
  function Eg(e, t) {
    return Wr(4, 4, e, t);
  }
  function Cg(e, t) {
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
  function Ng(e, t, a) {
    a = a != null ? a.concat([e]) : null, Wr(4, 4, Cg.bind(null, t, e), a);
  }
  function Ac() {
  }
  function Tg(e, t) {
    var a = gt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && dc(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function Mg(e, t) {
    var a = gt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && dc(t, l[1]))
      return l[0];
    if (l = e(), Ul) {
      On(!0);
      try {
        e();
      } finally {
        On(!1);
      }
    }
    return a.memoizedState = [l, t], l;
  }
  function Ec(e, t, a) {
    return a === void 0 || (pa & 1073741824) !== 0 && (ze & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = Lh(), ke.lanes |= e, Za |= e, a);
  }
  function kg(e, t, a, l) {
    return mn(a, t) ? a : Ga.current !== null ? (e = Ec(e, a, l), mn(e, t) || (St = !0), e) : (pa & 106) === 0 || (pa & 1073741824) !== 0 && (ze & 261930) === 0 ? (St = !0, e.memoizedState = a) : (e = Lh(), ke.lanes |= e, Za |= e, t);
  }
  function Dg(e, t, a, l, s) {
    var u = ve.p;
    ve.p = u !== 0 && 8 > u ? u : 8;
    var p = fe.T, A = {};
    A.types = p !== null ? p.types : null, fe.T = A, Tc(e, !1, t, a);
    try {
      var M = s(), H = fe.S;
      if (H !== null && H(A, M), M !== null && typeof M == "object" && typeof M.then == "function") {
        var X = nb(
          M,
          l
        );
        So(
          e,
          t,
          X,
          yn(e)
        );
      } else
        So(
          e,
          t,
          l,
          yn(e)
        );
    } catch (W) {
      So(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: W },
        yn()
      );
    } finally {
      ve.p = u, p !== null && A.types !== null && (p.types = A.types), fe.T = p;
    }
  }
  function sb() {
  }
  function Cc(e, t, a, l) {
    if (e.tag !== 5) throw Error(r(476));
    var s = Og(e).queue;
    Dg(
      e,
      s,
      t,
      Ne,
      a === null ? sb : function() {
        return wg(e), a(l);
      }
    );
  }
  function Og(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Ne,
      baseState: Ne,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: va,
        lastRenderedState: Ne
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
        lastRenderedReducer: va,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function wg(e) {
    var t = Og(e);
    t.next === null && (t = e.alternate.memoizedState), So(
      e,
      t.next.queue,
      {},
      yn()
    );
  }
  function Nc() {
    return Rt(Ri);
  }
  function Rg() {
    return gt().memoizedState;
  }
  function jg() {
    return gt().memoizedState;
  }
  function ub(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = yn();
          e = qa(a);
          var l = Va(t, e, a);
          l !== null && (un(l, t, a), ho(l, t, a)), t = { cache: ec() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function cb(e, t, a) {
    var l = yn();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, es(e) ? zg(t, a) : (a = Gu(e, t, a, l), a !== null && (un(a, e, l), $g(a, t, l)));
  }
  function Ug(e, t, a) {
    var l = yn();
    So(e, t, a, l);
  }
  function So(e, t, a, l) {
    var s = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (es(e)) zg(t, s);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var p = t.lastRenderedState, A = u(p, a);
          if (s.hasEagerState = !0, s.eagerState = A, mn(A, p))
            return Or(e, t, s, 0), nt === null && Dr(), !1;
        } catch {
        } finally {
        }
      if (a = Gu(e, t, s, l), a !== null)
        return un(a, e, l), $g(a, t, l), !0;
    }
    return !1;
  }
  function Tc(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: yf(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, es(e)) {
      if (t) throw Error(r(479));
    } else
      t = Gu(
        e,
        a,
        l,
        2
      ), t !== null && un(t, e, 2);
  }
  function es(e) {
    var t = e.alternate;
    return e === ke || t !== null && t === ke;
  }
  function zg(e, t) {
    di = Xr = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function $g(e, t, a) {
    if ((a & 4194048) !== 0) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Oe(e, a);
    }
  }
  var ts = {
    readContext: Rt,
    use: Qr,
    useCallback: ft,
    useContext: ft,
    useEffect: ft,
    useImperativeHandle: ft,
    useLayoutEffect: ft,
    useInsertionEffect: ft,
    useMemo: ft,
    useReducer: ft,
    useRef: ft,
    useState: ft,
    useDebugValue: ft,
    useDeferredValue: ft,
    useTransition: ft,
    useSyncExternalStore: ft,
    useId: ft,
    useHostTransitionStatus: ft,
    useFormState: ft,
    useActionState: ft,
    useOptimistic: ft,
    useMemoCache: ft,
    useCacheRefresh: ft,
    useEffectEvent: ft
  }, Lg = {
    readContext: Rt,
    use: Qr,
    useCallback: function(e, t) {
      return Zt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Rt,
    useEffect: Sg,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Jr(
        4194308,
        4,
        Cg.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return Jr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Jr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Zt();
      t = t === void 0 ? null : t;
      var l = e();
      if (Ul) {
        On(!0);
        try {
          e();
        } finally {
          On(!1);
        }
      }
      return a.memoizedState = [l, t], l;
    },
    useReducer: function(e, t, a) {
      var l = Zt();
      if (a !== void 0) {
        var s = a(t);
        if (Ul) {
          On(!0);
          try {
            a(t);
          } finally {
            On(!1);
          }
        }
      } else s = t;
      return l.memoizedState = l.baseState = s, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: s
      }, l.queue = e, e = e.dispatch = cb.bind(
        null,
        ke,
        e
      ), [l.memoizedState, e];
    },
    useRef: function(e) {
      var t = Zt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = xc(e);
      var t = e.queue, a = Ug.bind(null, ke, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: Ac,
    useDeferredValue: function(e, t) {
      var a = Zt();
      return Ec(a, e, t);
    },
    useTransition: function() {
      var e = xc(!1);
      return e = Dg.bind(
        null,
        ke,
        e.queue,
        !0,
        !1
      ), Zt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var l = ke, s = Zt();
      if (we) {
        if (a === void 0)
          throw Error(r(407));
        a = a();
      } else {
        if (a = t(), nt === null)
          throw Error(r(349));
        (ze & 127) !== 0 || ig(l, t, a);
      }
      s.memoizedState = a;
      var u = { value: a, getSnapshot: t };
      return s.queue = u, Sg(rg.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, gi(
        9,
        { destroy: void 0 },
        og.bind(
          null,
          l,
          u,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = Zt(), t = nt.identifierPrefix;
      if (we) {
        var a = Fn, l = Xn;
        a = (l & ~(1 << 32 - Vt(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Fr++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = ab++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Nc,
    useFormState: pg,
    useActionState: pg,
    useOptimistic: function(e) {
      var t = Zt();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = Tc.bind(
        null,
        ke,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: vc,
    useCacheRefresh: function() {
      return Zt().memoizedState = ub.bind(
        null,
        ke
      );
    },
    useEffectEvent: function(e) {
      var t = Zt(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((Ge & 2) !== 0)
          throw Error(r(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Bg = {
    readContext: Rt,
    use: Qr,
    useCallback: Tg,
    useContext: Rt,
    useEffect: _c,
    useImperativeHandle: Ng,
    useInsertionEffect: Ag,
    useLayoutEffect: Eg,
    useMemo: Mg,
    useReducer: Zr,
    useRef: xg,
    useState: function() {
      return Zr(va);
    },
    useDebugValue: Ac,
    useDeferredValue: function(e, t) {
      var a = gt();
      return kg(
        a,
        Je.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Zr(va)[0], t = gt().memoizedState;
      return [
        typeof e == "boolean" ? e : xo(e),
        t
      ];
    },
    useSyncExternalStore: lg,
    useId: Rg,
    useHostTransitionStatus: Nc,
    useFormState: vg,
    useActionState: vg,
    useOptimistic: function(e, t) {
      var a = gt();
      return cg(a, Je, e, t);
    },
    useMemoCache: vc,
    useCacheRefresh: jg,
    useEffectEvent: _g
  }, fb = {
    readContext: Rt,
    use: Qr,
    useCallback: Tg,
    useContext: Rt,
    useEffect: _c,
    useImperativeHandle: Ng,
    useInsertionEffect: Ag,
    useLayoutEffect: Eg,
    useMemo: Mg,
    useReducer: bc,
    useRef: xg,
    useState: function() {
      return bc(va);
    },
    useDebugValue: Ac,
    useDeferredValue: function(e, t) {
      var a = gt();
      return Je === null ? Ec(a, e, t) : kg(
        a,
        Je.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = bc(va)[0], t = gt().memoizedState;
      return [
        typeof e == "boolean" ? e : xo(e),
        t
      ];
    },
    useSyncExternalStore: lg,
    useId: Rg,
    useHostTransitionStatus: Nc,
    useFormState: bg,
    useActionState: bg,
    useOptimistic: function(e, t) {
      var a = gt();
      return Je !== null ? cg(a, Je, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: vc,
    useCacheRefresh: jg,
    useEffectEvent: _g
  };
  function Mc(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : D({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var kc = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = yn(), s = qa(l);
      s.payload = t, a != null && (s.callback = a), t = Va(e, s, l), t !== null && (un(t, e, l), ho(t, e, l));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = yn(), s = qa(l);
      s.tag = 1, s.payload = t, a != null && (s.callback = a), t = Va(e, s, l), t !== null && (un(t, e, l), ho(t, e, l));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = yn(), l = qa(a);
      l.tag = 2, t != null && (l.callback = t), t = Va(e, l, a), t !== null && (un(t, e, a), ho(t, e, a));
    }
  };
  function Hg(e, t, a, l, s, u, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, p) : t.prototype && t.prototype.isPureReactComponent ? !oo(a, l) || !oo(s, u) : !0;
  }
  function Ig(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && kc.enqueueReplaceState(t, t.state, null);
  }
  function zl(e, t) {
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
  function Pg(e) {
    kr(e);
  }
  function qg(e) {
    console.error(e);
  }
  function Vg(e) {
    kr(e);
  }
  function ns(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Gg(e, t, a) {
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
  function Dc(e, t, a) {
    return a = qa(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      ns(e, t);
    }, a;
  }
  function Yg(e) {
    return e = qa(e), e.tag = 3, e;
  }
  function Xg(e, t, a, l) {
    var s = a.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var u = l.value;
      e.payload = function() {
        return s(u);
      }, e.callback = function() {
        Gg(t, a, l);
      };
    }
    var p = a.stateNode;
    p !== null && typeof p.componentDidCatch == "function" && (e.callback = function() {
      Gg(t, a, l), typeof s != "function" && (Ja === null ? Ja = /* @__PURE__ */ new Set([this]) : Ja.add(this));
      var A = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: A !== null ? A : ""
      });
    });
  }
  function db(e, t, a, l, s) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (t = a.alternate, t !== null && Ml(
        t,
        a,
        s,
        !0
      ), a = jt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return Xt === null ? As() : a.alternate === null && dt === 0 && (dt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = s, l === Pr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), hf(e, l, s)), !1;
          case 22:
            return a.flags |= 65536, l === Pr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), hf(e, l, s)), !1;
        }
        throw Error(r(435, a.tag));
      }
      return hf(e, l, s), As(), !1;
    }
    if (we)
      return t = jt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = s, l !== Qu && (e = Error(r(422), { cause: l }), uo(En(e, a)))) : (l !== Qu && (t = Error(r(423), {
        cause: l
      }), uo(
        En(t, a)
      )), e = e.current.alternate, e.flags |= 65536, s &= -s, e.lanes |= s, l = En(l, a), s = Dc(
        e.stateNode,
        l,
        s
      ), oc(e, s), dt !== 4 && (dt = 2)), !1;
    var u = Error(r(520), { cause: l });
    if (u = En(u, a), ko === null ? ko = [u] : ko.push(u), dt !== 4 && (dt = 2), t === null) return !0;
    l = En(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = s & -s, a.lanes |= e, e = Dc(a.stateNode, l, e), oc(a, e), !1;
        case 1:
          if (t = a.type, u = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Ja === null || !Ja.has(u))))
            return a.flags |= 65536, s &= -s, a.lanes |= s, s = Yg(s), Xg(
              s,
              e,
              a,
              l
            ), oc(a, s), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Oc = Error(r(461)), St = !1;
  function Tt(e, t, a, l) {
    t.child = e === null ? Zm(t, null, a, l) : jl(
      t,
      e.child,
      a,
      l
    );
  }
  function Fg(e, t, a, l, s) {
    a = a.render;
    var u = t.ref;
    if ("ref" in l) {
      var p = {};
      for (var A in l)
        A !== "ref" && (p[A] = l[A]);
    } else p = l;
    return kl(t), l = mc(
      e,
      t,
      a,
      p,
      u,
      s
    ), A = gc(), e !== null && !St ? (hc(e, t, s), ya(e, t, s)) : (we && A && Ur(t), t.flags |= 1, Tt(e, t, l, s), t.child);
  }
  function Kg(e, t, a, l, s) {
    if (e === null) {
      var u = a.type;
      return typeof u == "function" && !Yu(u) && u.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = u, Qg(
        e,
        t,
        u,
        l,
        s
      )) : (e = Rr(
        a.type,
        null,
        l,
        t,
        t.mode,
        s
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !Bc(e, s)) {
      var p = u.memoizedProps;
      if (a = a.compare, a = a !== null ? a : oo, a(p, l) && e.ref === t.ref)
        return ya(e, t, s);
    }
    return t.flags |= 1, e = da(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Qg(e, t, a, l, s) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (oo(u, l) && e.ref === t.ref)
        if (St = !1, t.pendingProps = l = u, Bc(e, s))
          (e.flags & 131072) !== 0 && (St = !0);
        else
          return t.lanes = e.lanes, ya(e, t, s);
    }
    return wc(
      e,
      t,
      a,
      l,
      s
    );
  }
  function Zg(e, t, a, l) {
    var s = l.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | a : a, e !== null) {
          for (l = t.child = e.child, s = 0; l !== null; )
            s = s | l.lanes | l.childLanes, l = l.sibling;
          l = s & ~u;
        } else l = 0, t.child = null;
        return Jg(
          e,
          t,
          u,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Hr(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? eg(t, u) : sc(), tg(t);
      else
        return l = t.lanes = 536870912, Jg(
          e,
          t,
          u !== null ? u.baseLanes | a : a,
          a,
          l
        );
    } else
      u !== null ? (Hr(t, u.cachePool), eg(t, u), Xa(), t.memoizedState = null) : (e !== null && Hr(t, null), sc(), Xa());
    return Tt(e, t, s, a), t.child;
  }
  function _o(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Jg(e, t, a, l, s) {
    var u = nc();
    return u = u === null ? null : { parent: bt._currentValue, pool: u }, t.memoizedState = {
      baseLanes: a,
      cachePool: u
    }, e !== null && Hr(t, null), sc(), tg(t), e !== null && Ml(e, t, l, !0), t.childLanes = s, null;
  }
  function as(e, t) {
    return t = ls(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Wg(e, t, a) {
    return jl(t, e.child, null, a), e = as(t, t.pendingProps), e.flags |= 2, gn(t), t.memoizedState = null, e;
  }
  function mb(e, t, a) {
    var l = t.pendingProps, s = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (we) {
        if (l.mode === "hidden")
          return e = as(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, _o(null, e);
        if (cc(t), (e = at) ? (e = Cp(
          e,
          Tn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: $a !== null ? { id: Xn, overflow: Fn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = zm(e), a.return = t, t.child = a, Mt = t, at = null)) : e = null, e === null) throw Ba(t);
        return t.lanes = 536870912, null;
      }
      return as(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var p = u.dehydrated;
      if (cc(t), s)
        if (t.flags & 256)
          t.flags &= -257, t = Wg(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (St || Ml(e, t, a, !1), s = (a & e.childLanes) !== 0, St || s) {
        if (Ga.current === null) {
          if (l = nt, l !== null && (p = Ue(l, a), p !== 0 && p !== u.retryLane))
            throw u.retryLane = p, El(e, p), un(l, e, p), Oc;
          As();
        }
        t = Wg(
          e,
          t,
          a
        );
      } else
        e = u.treeContext, at = kn(p.nextSibling), Mt = t, we = !0, La = null, Tn = !1, e !== null && Bm(t, e), t = as(t, l), t.flags |= 134221824;
      return t;
    }
    return e = da(e.child, {
      mode: l.mode,
      children: l.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function hi(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(r(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function wc(e, t, a, l, s) {
    return kl(t), a = mc(
      e,
      t,
      a,
      l,
      void 0,
      s
    ), l = gc(), e !== null && !St ? (hc(e, t, s), ya(e, t, s)) : (we && l && Ur(t), t.flags |= 1, Tt(e, t, a, s), t.child);
  }
  function eh(e, t, a, l, s, u) {
    return kl(t), t.updateQueue = null, a = ag(
      t,
      l,
      a,
      s
    ), ng(e), l = gc(), e !== null && !St ? (hc(e, t, u), ya(e, t, u)) : (we && l && Ur(t), t.flags |= 1, Tt(e, t, a, u), t.child);
  }
  function th(e, t, a, l, s) {
    if (kl(t), t.stateNode === null) {
      var u = ii, p = a.contextType;
      typeof p == "object" && p !== null && (u = Rt(p)), u = new a(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = kc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, lc(t), p = a.contextType, u.context = typeof p == "object" && p !== null ? Rt(p) : ii, u.state = t.memoizedState, p = a.getDerivedStateFromProps, typeof p == "function" && (Mc(
        t,
        a,
        p,
        l
      ), u.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (p = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), p !== u.state && kc.enqueueReplaceState(u, u.state, null), vo(t, l, u, s), po(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var A = t.memoizedProps, M = zl(a, A);
      u.props = M;
      var H = u.context, X = a.contextType;
      p = ii, typeof X == "object" && X !== null && (p = Rt(X));
      var W = a.getDerivedStateFromProps;
      X = typeof W == "function" || typeof u.getSnapshotBeforeUpdate == "function", A = t.pendingProps !== A, X || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (A || H !== p) && Ig(
        t,
        u,
        l,
        p
      ), Pa = !1;
      var L = t.memoizedState;
      u.state = L, vo(t, l, u, s), po(), H = t.memoizedState, A || L !== H || Pa ? (typeof W == "function" && (Mc(
        t,
        a,
        W,
        l
      ), H = t.memoizedState), (M = Pa || Hg(
        t,
        a,
        M,
        l,
        L,
        H,
        p
      )) ? (X || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = H), u.props = l, u.state = H, u.context = p, l = M) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, ic(e, t), p = t.memoizedProps, X = zl(a, p), u.props = X, W = t.pendingProps, L = u.context, H = a.contextType, M = ii, typeof H == "object" && H !== null && (M = Rt(H)), A = a.getDerivedStateFromProps, (H = typeof A == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (p !== W || L !== M) && Ig(
        t,
        u,
        l,
        M
      ), Pa = !1, L = t.memoizedState, u.state = L, vo(t, l, u, s), po();
      var V = t.memoizedState;
      p !== W || L !== V || Pa || e !== null && e.dependencies !== null && Lr(e.dependencies) ? (typeof A == "function" && (Mc(
        t,
        a,
        A,
        l
      ), V = t.memoizedState), (X = Pa || Hg(
        t,
        a,
        X,
        l,
        L,
        V,
        M
      ) || e !== null && e.dependencies !== null && Lr(e.dependencies)) ? (H || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, V, M), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        V,
        M
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || p === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = V), u.props = l, u.state = V, u.context = M, l = X) : (typeof u.componentDidUpdate != "function" || p === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), l = !1);
    }
    return u = l, hi(e, t), l = (t.flags & 128) !== 0, u || l ? (u = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && l ? (t.child = jl(
      t,
      e.child,
      null,
      s
    ), t.child = jl(
      t,
      null,
      a,
      s
    )) : Tt(e, t, a, s), t.memoizedState = u.state, e = t.child) : e = ya(
      e,
      t,
      s
    ), e;
  }
  function nh(e, t, a, l) {
    return Nl(), t.flags |= 256, Tt(e, t, a, l), t.child;
  }
  var Rc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function jc(e) {
    return { baseLanes: e, cachePool: Gm() };
  }
  function Uc(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= vn), e;
  }
  function ah(e, t, a) {
    var l = t.pendingProps, s = !1, u = (t.flags & 128) !== 0, p;
    if ((p = u) || (p = e !== null && e.memoizedState === null ? !1 : (Ut.current & 2) !== 0), p && (s = !0, t.flags &= -129), p = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (we) {
        if (s ? Ya(t) : Xa(), (e = at) ? (e = Cp(
          e,
          Tn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: $a !== null ? { id: Xn, overflow: Fn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = zm(e), a.return = t, t.child = a, Mt = t, at = null)) : e = null, e === null) throw Ba(t);
        return Uf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, s ? (Xa(), s = t.mode, u = ls(
        { mode: "hidden", children: u },
        s
      ), l = Cl(
        l,
        s,
        a,
        null
      ), u.return = t, l.return = t, u.sibling = l, t.child = u, l = t.child, l.memoizedState = jc(a), l.childLanes = Uc(
        e,
        p,
        a
      ), t.memoizedState = Rc, _o(null, l)) : (Ya(t), zc(t, u));
    }
    var A = e.memoizedState;
    if (A !== null) {
      var M = A.dehydrated;
      if (M !== null)
        return gb(
          e,
          t,
          u,
          p,
          l,
          M,
          A,
          a
        );
    }
    return s ? (Xa(), s = l.fallback, u = t.mode, A = e.child, M = A.sibling, l = da(A, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = A.subtreeFlags & 1206910976, M !== null ? s = da(M, s) : (s = Cl(
      s,
      u,
      a,
      null
    ), s.flags |= 2), s.return = t, l.return = t, l.sibling = s, t.child = l, _o(null, l), l = t.child, s = e.child.memoizedState, s === null ? s = jc(a) : (u = s.cachePool, u !== null ? (A = bt._currentValue, u = u.parent !== A ? { parent: A, pool: A } : u) : u = Gm(), s = {
      baseLanes: s.baseLanes | a,
      cachePool: u
    }), l.memoizedState = s, l.childLanes = Uc(
      e,
      p,
      a
    ), t.memoizedState = Rc, _o(e.child, l)) : (Ya(t), a = e.child, e = a.sibling, a = da(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (p = t.deletions, p === null ? (t.deletions = [e], t.flags |= 16) : p.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function zc(e, t) {
    return t = ls(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function ls(e, t) {
    return e = ln(22, e, null, t), e.lanes = 0, e;
  }
  function is(e, t, a) {
    return jl(t, e.child, null, a), e = zc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function gb(e, t, a, l, s, u, p, A) {
    if (a)
      return t.flags & 256 ? (Ya(t), t.flags &= -257, is(
        e,
        t,
        A
      )) : t.memoizedState !== null ? (Xa(), t.child = e.child, t.flags |= 128, null) : (Xa(), u = s.fallback, p = t.mode, s = ls(
        { mode: "visible", children: s.children },
        p
      ), u = Cl(
        u,
        p,
        A,
        null
      ), u.flags |= 2, s.return = t, u.return = t, s.sibling = u, t.child = s, jl(t, e.child, null, A), s = t.child, s.memoizedState = jc(A), s.childLanes = Uc(
        e,
        l,
        A
      ), t.memoizedState = Rc, _o(null, s));
    if (Ya(t), Uf(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var M = l.dgst;
      return l = M, l !== "" && (s = Error(r(419)), s.stack = "", s.digest = l, uo({ value: s, source: null, stack: null })), is(
        e,
        t,
        A
      );
    }
    if (St || Ml(e, t, A, !1), l = (A & e.childLanes) !== 0, St || l) {
      if (Ga.current !== null)
        return is(
          e,
          t,
          A
        );
      if (l = nt, l !== null && (s = Ue(
        l,
        A
      ), s !== 0 && s !== p.retryLane))
        throw p.retryLane = s, El(e, s), un(l, e, s), Oc;
      return jf(u) || As(), is(
        e,
        t,
        A
      );
    }
    return jf(u) ? (t.flags |= 192, t.child = e.child, null) : (e = p.treeContext, at = kn(u.nextSibling), Mt = t, we = !0, La = null, Tn = !1, e !== null && Bm(t, e), t = zc(
      t,
      s.children
    ), t.flags |= 134221824, t);
  }
  function lh(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), $r(e.return, t, a);
  }
  function ih(e) {
    for (var t = null; e !== null; ) {
      var a = e.alternate;
      a !== null && Yr(a) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function os(e, t, a, l, s, u) {
    var p = e.memoizedState;
    p === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: s,
      treeForkCount: u
    } : (p.isBackwards = t, p.rendering = null, p.renderingStartTime = 0, p.last = l, p.tail = a, p.tailMode = s, p.treeForkCount = u);
  }
  function $c(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var a = t.sibling;
      t.sibling = e.child, e.child = t, t = a;
    }
  }
  function Lc(e, t, a) {
    var l = t.pendingProps, s = l.revealOrder, u = l.tail;
    l = l.children;
    var p = Ut.current;
    if (t.flags & 128)
      return yo(t, p), null;
    var A = (p & 2) !== 0;
    if (A ? (p = p & 1 | 2, t.flags |= 128) : p &= 1, yo(t, p), s === "backwards" && e !== null ? ($c(e), Tt(e, t, l, a), $c(e)) : Tt(e, t, l, a), l = we ? so : 0, !A && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && lh(e, a, t);
        else if (e.tag === 19)
          lh(e, a, t);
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
        a = ih(t.child), a === null ? (s = t.child, t.child = null) : (s = a.sibling, a.sibling = null, $c(t)), os(
          t,
          !0,
          s,
          null,
          u,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, s = t.child, t.child = null; s !== null; ) {
          if (e = s.alternate, e !== null && Yr(e) === null) {
            t.child = s;
            break;
          }
          e = s.sibling, s.sibling = a, a = s, s = e;
        }
        os(
          t,
          !0,
          a,
          null,
          u,
          l
        );
        break;
      case "together":
        os(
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
        a = ih(t.child), a === null ? (s = t.child, t.child = null) : (s = a.sibling, a.sibling = null), os(
          t,
          !1,
          s,
          a,
          u,
          l
        );
    }
    return t.child;
  }
  function oh(e, t, a) {
    var l = t.pendingProps;
    return Ha(t, t.type, l.value), Tt(e, t, l.children, a), t.child;
  }
  function ya(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), Za |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (Ml(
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
      for (e = t.child, a = da(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = da(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Bc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Lr(e)));
  }
  function hb(e, t, a) {
    switch (t.tag) {
      case 3:
        ia(t, t.stateNode.containerInfo), Ha(t, bt, e.memoizedState.cache), Nl();
        break;
      case 27:
      case 5:
        nn(t);
        break;
      case 4:
        ia(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ha(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, cc(t), null;
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return Ya(t), t.flags |= 128, null;
          l = Ml(
            e,
            t,
            a,
            !1
          );
          var s = t.child.childLanes;
          return l || (a & s) !== 0 ? ah(e, t, a) : (Ya(t), e = ya(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        }
        Ya(t);
        break;
      case 19:
        if (t.flags & 128)
          return Lc(
            e,
            t,
            a
          );
        if (s = (e.flags & 128) !== 0, l = (a & t.childLanes) !== 0, l || (Ml(
          e,
          t,
          a,
          !1
        ), l = (a & t.childLanes) !== 0), s) {
          if (l)
            return Lc(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), yo(t, Ut.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Zg(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        Ha(t, bt, e.memoizedState.cache);
    }
    return ya(e, t, a);
  }
  function rh(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        St = !0;
      else {
        if (!Bc(e, a) && (t.flags & 128) === 0)
          return St = !1, hb(
            e,
            t,
            a
          );
        St = (e.flags & 131072) !== 0;
      }
    else
      St = !1, we && (t.flags & 1048576) !== 0 && Lm(t, so, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = wl(t.elementType), t.type = e, typeof e == "function")
            Yu(e) ? (l = zl(e, l), t.tag = 1, t = th(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = wc(
              null,
              t,
              e,
              l,
              a
            ));
          else {
            if (e != null) {
              var s = e.$$typeof;
              if (s === G) {
                t.tag = 11, t = Fg(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (s === re) {
                t.tag = 14, t = Kg(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (s === ae) {
                t.tag = 10, t.type = e, t = oh(
                  null,
                  t,
                  a
                );
                break e;
              }
            }
            throw t = ye(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return wc(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return l = t.type, s = zl(
          l,
          t.pendingProps
        ), th(
          e,
          t,
          l,
          s,
          a
        );
      case 3:
        e: {
          if (ia(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          l = t.pendingProps;
          var u = t.memoizedState;
          s = u.element, ic(e, t), vo(t, l, null, a);
          var p = t.memoizedState;
          if (l = p.cache, Ha(t, bt, l), l !== u.cache && Wu(
            t,
            [bt],
            a,
            !0
          ), po(), l = p.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: p.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = nh(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== s) {
              s = En(
                Error(r(424)),
                t
              ), uo(s), t = nh(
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
              for (at = kn(e.firstChild), Mt = t, we = !0, La = null, Tn = !0, a = Zm(
                t,
                null,
                l,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (Nl(), l === s) {
              t = ya(
                e,
                t,
                a
              );
              break e;
            }
            Tt(e, t, l, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return hi(e, t), e === null ? (a = wp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : we || (t.stateNode = fp(
          t.type,
          t.pendingProps,
          Ft.current,
          t
        )) : t.memoizedState = wp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return nn(t), e === null && we && (l = t.stateNode = Mp(
          t.type,
          t.pendingProps,
          Ft.current
        ), Mt = t, Tn = !0, s = at, tl(t.type) ? (zf = s, at = kn(l.firstChild)) : at = s), Tt(
          e,
          t,
          t.pendingProps.children,
          a
        ), hi(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && we && ((s = l = at) && (l = ux(
          l,
          t.type,
          t.pendingProps,
          Tn
        ), l !== null ? (t.stateNode = l, Mt = t, at = kn(l.firstChild), Tn = !1, s = !0) : s = !1), s || Ba(t)), nn(t), s = t.type, u = t.pendingProps, p = e !== null ? e.memoizedProps : null, l = u.children, Tf(s, u) ? l = null : p !== null && Tf(s, p) && (t.flags |= 32), t.memoizedState !== null && (s = mc(
          e,
          t,
          lb,
          null,
          null,
          a
        ), Ri._currentValue = s), hi(e, t), Tt(e, t, l, a), t.child;
      case 6:
        return e === null && we && ((e = a = at) && (a = cx(
          a,
          t.pendingProps,
          Tn
        ), a !== null ? (t.stateNode = a, Mt = t, at = null, e = !0) : e = !1), e || Ba(t)), null;
      case 13:
        return ah(e, t, a);
      case 4:
        return ia(
          t,
          t.stateNode.containerInfo
        ), l = t.pendingProps, e === null ? t.child = jl(
          t,
          null,
          l,
          a
        ) : Tt(e, t, l, a), t.child;
      case 11:
        return Fg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return l = t.pendingProps, hi(e, t), Tt(e, t, l, a), t.child;
      case 8:
        return Tt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return Tt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return oh(e, t, a);
      case 9:
        return s = t.type._context, l = t.pendingProps.children, kl(t), s = Rt(s), l = l(s), t.flags |= 1, Tt(e, t, l, a), t.child;
      case 14:
        return Kg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Qg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return Lc(e, t, a);
      case 31:
        return mb(e, t, a);
      case 22:
        return Zg(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return kl(t), l = Rt(bt), e === null ? (s = nc(), s === null && (s = nt, u = ec(), s.pooledCache = u, u.refCount++, u !== null && (s.pooledCacheLanes |= a), s = u), t.memoizedState = { parent: l, cache: s }, lc(t), Ha(t, bt, s)) : ((e.lanes & a) !== 0 && (ic(e, t), vo(t, null, null, a), po()), s = e.memoizedState, u = t.memoizedState, s.parent !== l ? (s = { parent: l, cache: l }, t.memoizedState = s, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = s), Ha(t, bt, l)) : (l = u.cache, Ha(t, bt, l), l !== s.cache && Wu(
          t,
          [bt],
          a,
          !0
        ))), Tt(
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
        }), l = t.pendingProps, l.name != null && l.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : we && Ur(t), e !== null && e.memoizedProps.name !== l.name ? t.flags |= 4194816 : hi(e, t), Tt(e, t, l.children, a), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function ba(e) {
    e.flags |= 4;
  }
  function Hc(e, t, a, l, s) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = a === null ? zp(t, l) : zp(t, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), u) {
      if (e.flags |= 16777216, (s & 335544128) === s)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Ph()) e.flags |= 8192;
        else
          throw Rl = Pr, ac;
    } else e.flags &= -16777217;
  }
  function sh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !$p(t))
      if (Ph()) e.flags |= 8192;
      else
        throw Rl = Pr, ac;
  }
  function rs(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Ji() : 536870912, e.lanes |= t, xi |= t);
  }
  function Ao(e, t) {
    if (!we)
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
  function lt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var s = e.child; s !== null; )
        a |= s.lanes | s.childLanes, l |= s.subtreeFlags & 1206910976, l |= s.flags & 1206910976, s.return = e, s = s.sibling;
    else
      for (s = e.child; s !== null; )
        a |= s.lanes | s.childLanes, l |= s.subtreeFlags, l |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function pb(e, t, a) {
    var l = t.pendingProps;
    switch (Ku(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return lt(t), null;
      case 1:
        return lt(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), ha(bt), Ae(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (si(t) ? ba(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Zu())), lt(t), null;
      case 26:
        var s = t.type, u = t.memoizedState;
        return e === null ? (ba(t), u !== null ? (lt(t), sh(t, u)) : (lt(t), Hc(
          t,
          s,
          null,
          l,
          a
        ))) : u ? u !== e.memoizedState ? (ba(t), lt(t), sh(t, u)) : (lt(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && ba(t), lt(t), Hc(
          t,
          s,
          e,
          l,
          a
        )), null;
      case 27:
        if (_e(t), a = Ft.current, s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ba(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return lt(t), t.subtreeFlags &= -33554433, null;
          }
          e = pt.current, si(t) ? Hm(t) : (e = Mp(s, l, a), t.stateNode = e, ba(t));
        }
        return lt(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (_e(t), s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ba(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return lt(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = pt.current, si(t))
            Hm(t);
          else {
            var p = jo(
              Ft.current
            );
            switch (u) {
              case 1:
                u = p.createElementNS(
                  "http://www.w3.org/2000/svg",
                  s
                );
                break;
              case 2:
                u = p.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  s
                );
                break;
              default:
                switch (s) {
                  case "svg":
                    u = p.createElementNS(
                      "http://www.w3.org/2000/svg",
                      s
                    );
                    break;
                  case "math":
                    u = p.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
                    );
                    break;
                  case "script":
                    u = p.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof l.is == "string" ? p.createElement("select", {
                      is: l.is
                    }) : p.createElement("select"), l.multiple ? u.multiple = !0 : l.size && (u.size = l.size);
                    break;
                  default:
                    u = typeof l.is == "string" ? p.createElement(s, { is: l.is }) : p.createElement(s);
                }
            }
            u[tt] = t, u[Gt] = l;
            e: for (p = t.child; p !== null; ) {
              if (p.tag === 5 || p.tag === 6)
                u.appendChild(p.stateNode);
              else if (p.tag !== 4 && p.tag !== 27 && p.child !== null) {
                p.child.return = p, p = p.child;
                continue;
              }
              if (p === t) break e;
              for (; p.sibling === null; ) {
                if (p.return === null || p.return === t)
                  break e;
                p = p.return;
              }
              p.sibling.return = p.return, p = p.sibling;
            }
            t.stateNode = u;
            e: switch ($t(u, s, l), s) {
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
            l && ba(t);
          }
        }
        return lt(t), t.subtreeFlags &= -33554433, Hc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== l && ba(t);
        else {
          if (typeof l != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = Ft.current, si(t)) {
            if (e = t.stateNode, a = t.memoizedProps, l = null, s = Mt, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  l = s.memoizedProps;
              }
            e[tt] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || rp(e.nodeValue, a)), e || Ba(t, !0);
          } else
            e = jo(e).createTextNode(
              l
            ), e[tt] = t, t.stateNode = e;
        }
        return lt(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = si(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[tt] = t;
            } else
              Nl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            lt(t), e = !1;
          } else
            a = Zu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (gn(t), t) : (gn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return lt(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (s = si(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(r(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(r(317));
              s[tt] = t;
            } else
              Nl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            lt(t), s = !1;
          } else
            s = Zu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return t.flags & 256 ? (gn(t), t) : (gn(t), null);
        }
        return gn(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, s = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (s = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== s && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), rs(t, t.updateQueue), lt(t), null);
      case 4:
        return Ae(), e === null && _f(t.stateNode.containerInfo), t.flags |= 67108864, lt(t), null;
      case 10:
        return ha(t.type), lt(t), null;
      case 19:
        if (fc(t), l = t.memoizedState, l === null) return lt(t), null;
        if (s = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (s) Ao(l, !1);
          else {
            if (dt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Yr(e), u !== null) {
                  for (t.flags |= 128, Ao(l, !1), e = u.updateQueue, t.updateQueue = e, rs(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Um(a, e), a = a.sibling;
                  return yo(
                    t,
                    Ut.current & 1 | 2
                  ), we && ma(t, l.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            l.tail !== null && qt() > bs && (t.flags |= 128, s = !0, Ao(l, !1), t.lanes = 4194304);
          }
        else {
          if (!s)
            if (e = Yr(u), e !== null) {
              if (t.flags |= 128, s = !0, e = e.updateQueue, t.updateQueue = e, rs(t, e), Ao(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !we)
                return lt(t), null;
            } else
              2 * qt() - l.renderingStartTime > bs && a !== 536870912 && (t.flags |= 128, s = !0, Ao(l, !1), t.lanes = 4194304);
          l.isBackwards ? (u.sibling = t.child, t.child = u) : (e = l.last, e !== null ? e.sibling = u : t.child = u, l.last = u);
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
          return l.rendering = e, l.tail = e.sibling, l.renderingStartTime = qt(), e.sibling = null, u = Ut.current, u = s ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || we ? yo(t, u) : (a = u, Te(jt, t), Te(Ut, a), Xt === null && (Xt = t)), we && ma(t, l.treeForkCount), e;
        }
        return lt(t), null;
      case 22:
      case 23:
        return gn(t), uc(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (lt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : lt(t), a = t.updateQueue, a !== null && rs(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && He(Ol), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ha(bt), lt(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, lt(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function vb(e, t) {
    switch (Ku(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ha(bt), Ae(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return _e(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (gn(t), t.alternate === null)
            throw Error(r(340));
          Nl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (gn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          Nl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return fc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ae(), null;
      case 10:
        return ha(t.type), null;
      case 22:
      case 23:
        return gn(t), uc(), e !== null && He(Ol), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return ha(bt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function uh(e, t) {
    switch (Ku(t), t.tag) {
      case 3:
        ha(bt), Ae();
        break;
      case 26:
      case 27:
      case 5:
        _e(t);
        break;
      case 4:
        Ae();
        break;
      case 31:
        t.memoizedState !== null && gn(t);
        break;
      case 13:
        gn(t);
        break;
      case 19:
        fc(t);
        break;
      case 10:
        ha(t.type);
        break;
      case 22:
      case 23:
        gn(t), uc(), e !== null && He(Ol);
        break;
      case 24:
        ha(bt);
    }
  }
  function Eo(e, t) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var s = l.next;
        a = s;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var u = a.create, p = a.inst;
            l = u(), p.destroy = l;
          }
          a = a.next;
        } while (a !== s);
      }
    } catch (A) {
      Qe(t, t.return, A);
    }
  }
  function Fa(e, t, a) {
    try {
      var l = t.updateQueue, s = l !== null ? l.lastEffect : null;
      if (s !== null) {
        var u = s.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            var p = l.inst, A = p.destroy;
            if (A !== void 0) {
              p.destroy = void 0, s = t;
              var M = a, H = A;
              try {
                H();
              } catch (X) {
                Qe(
                  s,
                  M,
                  X
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (X) {
      Qe(t, t.return, X);
    }
  }
  function ch(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Wm(t, a);
      } catch (l) {
        Qe(e, e.return, l);
      }
    }
  }
  function fh(e, t, a) {
    a.props = zl(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Qe(e, t, l);
    }
  }
  function Kn(e, t) {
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
            var s = e.stateNode, u = ca(e.memoizedProps, s);
            (s.ref === null || s.ref.name !== u) && (s.ref = yp(u)), l = s.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var p = new bn(e);
              y(
                e.child,
                !1,
                rx,
                p,
                void 0,
                void 0
              ), e.stateNode = p;
            }
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(l) : a.current = l;
      }
    } catch (A) {
      Qe(e, t, A);
    }
  }
  function zt(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (s) {
          Qe(e, t, s);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (s) {
          Qe(e, t, s);
        }
      else a.current = null;
  }
  function ss(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var a = 0; a < t.length; a++)
        Ep(
          e.stateNode,
          t[a]
        );
  }
  function dh(e) {
    for (var t = e.return; t !== null && (Pc(t) && Ep(e.stateNode, t.stateNode), !Ic(t)); )
      t = t.return;
  }
  function Co(e) {
    for (var t = e.return; t !== null && (Pc(t) && sx(e.stateNode, t.stateNode), !Ic(t)); )
      t = t.return;
  }
  function Ic(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Pc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function qc(e) {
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
      Qe(e, e.return, s);
    }
  }
  function Vc(e, t, a) {
    try {
      var l = e.stateNode;
      qb(l, e.type, a, t), l[Gt] = t;
    } catch (s) {
      Qe(e, e.return, s);
    }
  }
  function mh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && tl(e.type) || e.tag === 4;
  }
  function Gc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || mh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && tl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Yc(e, t, a, l) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(s, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(s), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Yn)), ss(e, l), qe = !0;
    else if (s !== 4 && (s === 27 && (ss(e, l), l = null, tl(e.type) && (a = e.stateNode, t = null)), e = e.child, e !== null))
      for (Yc(
        e,
        t,
        a,
        l
      ), e = e.sibling; e !== null; )
        Yc(
          e,
          t,
          a,
          l
        ), e = e.sibling;
  }
  function us(e, t, a, l) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? a.insertBefore(s, t) : a.appendChild(s), ss(e, l), qe = !0;
    else if (s !== 4 && (s === 27 && (ss(e, l), l = null, tl(e.type) && (a = e.stateNode)), e = e.child, e !== null))
      for (us(
        e,
        t,
        a,
        l
      ), e = e.sibling; e !== null; )
        us(
          e,
          t,
          a,
          l
        ), e = e.sibling;
  }
  function gh(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, s = t.attributes; s.length; )
        t.removeAttributeNode(s[0]);
      $t(t, l, a), t[tt] = e, t[Gt] = a;
    } catch (u) {
      Qe(e, e.return, u);
    }
  }
  var cs = !1, hn = null;
  function hh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (cs = !0);
  }
  var Qn = null;
  function ph() {
    var e = Qn;
    return Qn = null, e;
  }
  var on = 0;
  function pi(e, t, a, l, s) {
    return on = 0, vh(
      e.child,
      t,
      a,
      l,
      s
    );
  }
  function vh(e, t, a, l, s) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var p = e.stateNode;
        if (l !== null) {
          var A = Df(p);
          l.push(A), A.view && (u = !0);
        } else
          u || Df(p).view && (u = !0);
        cs = !0, pp(
          p,
          on === 0 ? t : t + "_" + on,
          a
        ), on++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && s || vh(
        e.child,
        t,
        a,
        l,
        s
      ) && (u = !0));
      e = e.sibling;
    }
    return u;
  }
  function Zn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? vp(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Zn(
        e.child,
        t
      )), e = e.sibling;
  }
  function fs(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (fs(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var a = t.name;
          t = fa(t.default, t.share), t !== "none" && (pi(
            e,
            a,
            t,
            null,
            !1
          ) || Zn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Xc(e, t) {
    if (e.tag === 30) {
      var a = e.stateNode, l = e.memoizedProps, s = ca(l, a), u = fa(
        l.default,
        a.paired ? l.share : l.enter
      );
      u !== "none" ? pi(e, s, u, null, !1) ? (fs(e), a.paired || t || Ei(e, l.onEnter)) : Zn(e.child, !1) : fs(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Xc(e, t), e = e.sibling;
    else fs(e);
  }
  function Fc(e) {
    if (hn !== null && hn.size !== 0) {
      var t = hn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var a = e.memoizedProps, l = a.name;
              if (l != null && l !== "auto") {
                var s = t.get(l);
                if (s !== void 0) {
                  var u = fa(
                    a.default,
                    a.share
                  );
                  if (u !== "none" && (pi(
                    e,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, s.paired = u, u.paired = s, Ei(e, a.onShare)) : Zn(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            Fc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Kc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, a = ca(t, e.stateNode), l = hn !== null ? hn.get(a) : void 0, s = fa(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      s !== "none" && (pi(e, a, s, null, !1) ? l !== void 0 ? (s = e.stateNode, l.paired = s, s.paired = l, hn.delete(a), Ei(e, t.onShare)) : Ei(e, t.onExit) : Zn(e.child, !1)), hn !== null && Fc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Kc(e), e = e.sibling;
    else
      hn !== null && Fc(e);
  }
  function yh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, a = ca(t, e.stateNode);
        t = fa(t.default, t.update), e.flags &= -5, t !== "none" && pi(
          e,
          a,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && yh(e);
      e = e.sibling;
    }
  }
  function Qc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Zn(e.child, !1));
          }
          Qc(e);
        }
        e = e.sibling;
      }
  }
  function ds(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Zn(e.child, !1), Qc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ds(e), e = e.sibling;
    else Qc(e);
  }
  function bh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Zn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && bh(e), e = e.sibling;
  }
  function Zc(e, t, a, l, s, u, p) {
    for (var A = !1; t !== null; ) {
      if (t.tag === 5) {
        var M = t.stateNode;
        if (u !== null && on < u.length) {
          var H = u[on], X = Df(M);
          (H.view || X.view) && (A = !0);
          var W;
          if (W = (e.flags & 4) === 0)
            if (X.clip) W = !0;
            else {
              W = H.rect;
              var L = X.rect;
              W = W.y !== L.y || W.x !== L.x || W.height !== L.height || W.width !== L.width;
            }
          W && (e.flags |= 4), X.abs ? X = !H.abs : (H = H.rect, X = X.rect, X = H.height !== X.height || H.width !== X.width), X && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && pp(
          M,
          on === 0 ? a : a + "_" + on,
          s
        ), A && (e.flags & 4) !== 0 || (Qn === null && (Qn = []), Qn.push(
          M,
          on === 0 ? l : l + "_" + on,
          t.memoizedProps
        )), on++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && p ? e.flags |= t.flags & 32 : Zc(
        e,
        t.child,
        a,
        l,
        s,
        u,
        p
      ) && (A = !0));
      t = t.sibling;
    }
    return A;
  }
  function xh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var a = e.memoizedProps, l = e.stateNode, s = ca(a, l), u = fa(a.default, a.update), p;
        p = e.memoizedState, e.memoizedState = null, l = e;
        var A = e.child;
        on = 0, s = Zc(
          l,
          A,
          s,
          s,
          u,
          p,
          !1
        ), (e.flags & 4) !== 0 && s && Ei(e, a.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && xh(e);
      e = e.sibling;
    }
  }
  var kt = !1, Xe = !1, Jn = !1, Jc = !1, Sh = typeof WeakSet == "function" ? WeakSet : Set, Dt = null, Wn = !1, No = !1, ms = !1, Wc = !1;
  function yb(e, t, a) {
    if (e = e.containerInfo, Cf = ji, e = Cm(e), Bu(e)) {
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
            var u = s.anchorOffset, p = s.focusNode;
            s = s.focusOffset;
            try {
              l.nodeType, p.nodeType;
            } catch {
              l = null;
              break e;
            }
            var A = 0, M = -1, H = -1, X = 0, W = 0, L = e, V = null;
            t: for (; ; ) {
              for (var ge; L !== l || u !== 0 && L.nodeType !== 3 || (M = A + u), L !== p || s !== 0 && L.nodeType !== 3 || (H = A + s), L.nodeType === 3 && (A += L.nodeValue.length), (ge = L.firstChild) !== null; )
                V = L, L = ge;
              for (; ; ) {
                if (L === e) break t;
                if (V === l && ++X === u && (M = A), V === p && ++W === s && (H = A), (ge = L.nextSibling) !== null) break;
                L = V, V = L.parentNode;
              }
              L = ge;
            }
            l = M === -1 || H === -1 ? null : { start: M, end: H };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Nf = { focusedElem: e, selectionRange: l }, ji = !1, a = (a & 335544064) === a, Dt = t, t = a ? 9270 : 1024; Dt !== null; ) {
      if (e = Dt, a && (l = e.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          a && Kc(l[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        a && hh(e), gs(a);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && Kc(l), gs(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && hh(e), gs(a);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, Dt = l) : (a && yh(e), gs(a));
      }
    }
    hn = null;
  }
  function gs(e) {
    for (; Dt !== null; ) {
      var t = Dt, a = e, l = t.alternate, s = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((s & 1024) !== 0 && l !== null) {
            a = void 0, s = l.memoizedProps, l = l.memoizedState;
            var u = t.stateNode;
            try {
              var p = zl(
                t.type,
                s
              );
              a = u.getSnapshotBeforeUpdate(
                p,
                l
              ), u.__reactInternalSnapshotBeforeUpdate = a;
            } catch (A) {
              Qe(t, t.return, A);
            }
          }
          break;
        case 3:
          if ((s & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, a = l.nodeType, a === 9)
              Rf(l);
            else if (a === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Rf(l);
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
          a && l !== null && (a = ca(
            l.memoizedProps,
            l.stateNode
          ), s = t.memoizedProps, s = fa(s.default, s.update), s !== "none" && pi(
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
        l.return = t.return, Dt = l;
        break;
      }
      Dt = t.return;
    }
  }
  function _h(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        ea(e, a), l & 4 && Eo(5, a);
        break;
      case 1:
        if (ea(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (p) {
              Qe(a, a.return, p);
            }
          else {
            var s = zl(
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
            } catch (p) {
              Qe(
                a,
                a.return,
                p
              );
            }
          }
        l & 64 && ch(a), l & 512 && Kn(a, a.return);
        break;
      case 3:
        if (ea(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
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
            Wm(e, t);
          } catch (p) {
            Qe(a, a.return, p);
          }
        }
        break;
      case 27:
        t === null && l & 4 && gh(a);
      case 26:
      case 5:
        ea(e, a), t === null && l & 4 && qc(a), l & 512 && Kn(a, a.return);
        break;
      case 12:
        ea(e, a);
        break;
      case 31:
        ea(e, a), l & 4 && Nh(e, a);
        break;
      case 13:
        ea(e, a), l & 4 && Th(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Db.bind(
          null,
          a
        ), fx(e, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || kt, !l) {
          var u = t !== null && t.memoizedState !== null || Xe;
          t = kt, s = Xe, kt = l, (Xe = u) && !s ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), Un(
            e,
            a,
            l
          )) : ea(e, a), kt = t, Xe = s;
        }
        break;
      case 30:
        ea(e, a), l & 512 && Kn(a, a.return);
        break;
      case 7:
        l & 512 && Kn(a, a.return);
      default:
        ea(e, a);
    }
  }
  function ef(e, t) {
    for (e = e.child; e !== null; )
      Ah(e, t), e = e.sibling;
  }
  function Ah(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var a = e.stateNode;
          if (t) {
            var l = a.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var s = e.stateNode, u = e.memoizedProps.style, p = u != null && u.hasOwnProperty("display") ? u.display : null;
            s.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
          }
        } catch (M) {
          Qe(e, e.return, M);
        }
        tf(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, qe = !0;
        } catch (M) {
          Qe(e, e.return, M);
        }
        break;
      case 18:
        try {
          var A = e.stateNode;
          t ? hp(A, !0) : hp(e.stateNode, !1);
        } catch (M) {
          Qe(e, e.return, M);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && ef(e, t);
        break;
      default:
        ef(e, t);
    }
  }
  function tf(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var a = e, l = t;
          switch (a.tag) {
            case 4:
              Ah(a, l);
              break e;
            case 22:
              a.memoizedState === null && tf(a, l);
              break e;
            default:
              tf(a, l);
          }
        }
        e = e.sibling;
      }
  }
  function Eh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Eh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && xl(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var rt = null, rn = !1;
  function Rn(e, t, a) {
    for (a = a.child; a !== null; )
      Ch(e, t, a), a = a.sibling;
  }
  function Ch(e, t, a) {
    if (vt && typeof vt.onCommitFiberUnmount == "function")
      try {
        vt.onCommitFiberUnmount(vl, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        Xe || zt(a, t), Rn(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !Xe && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        Xe || zt(a, t), Co(a);
        var l = rt, s = rn;
        tl(a.type) && (rt = a.stateNode, rn = !1), Rn(
          e,
          t,
          a
        ), kp(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), rt = l, rn = s;
        break;
      case 5:
        Xe || zt(a, t), Co(a);
      case 6:
        if (a.tag === 6 && Co(a), l = rt, s = rn, rt = null, Rn(
          e,
          t,
          a
        ), rt = l, rn = s, rt !== null)
          if (rn)
            try {
              (rt.nodeType === 9 ? rt.body : rt.nodeName === "HTML" ? rt.ownerDocument.body : rt).removeChild(a.stateNode), qe = !0;
            } catch (u) {
              Qe(
                a,
                t,
                u
              );
            }
          else
            try {
              rt.removeChild(a.stateNode), qe = !0;
            } catch (u) {
              Qe(
                a,
                t,
                u
              );
            }
        break;
      case 18:
        rt !== null && (rn ? (e = rt, gp(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), Ui(e)) : gp(rt, a.stateNode));
        break;
      case 4:
        l = rt, s = rn, rt = a.stateNode.containerInfo, rn = !0, Rn(
          e,
          t,
          a
        ), rt = l, rn = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Fa(2, a, t), Xe || Fa(4, a, t), Rn(
          e,
          t,
          a
        );
        break;
      case 1:
        Xe || (zt(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && fh(
          a,
          t,
          l
        )), Rn(
          e,
          t,
          a
        );
        break;
      case 21:
        Rn(
          e,
          t,
          a
        );
        break;
      case 22:
        Xe = (l = Xe) || a.memoizedState !== null, Rn(
          e,
          t,
          a
        ), Xe = l;
        break;
      case 30:
        zt(a, t), Rn(
          e,
          t,
          a
        );
        break;
      case 7:
        Xe || zt(a, t), Rn(
          e,
          t,
          a
        );
        break;
      default:
        Rn(
          e,
          t,
          a
        );
    }
  }
  function Nh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ui(e);
      } catch (a) {
        Qe(t, t.return, a);
      }
    }
  }
  function Th(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ui(e);
      } catch (a) {
        Qe(t, t.return, a);
      }
  }
  function bb(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Sh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Sh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function hs(e, t) {
    var a = bb(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var s = Ob.bind(null, e, l);
        l.then(s, s);
      }
    });
  }
  function Jt(e, t, a) {
    var l = t.deletions;
    if (l !== null)
      for (var s = 0; s < l.length; s++) {
        var u = l[s], p = e, A = t, M = A;
        e: for (; M !== null; ) {
          switch (M.tag) {
            case 27:
              if (tl(M.type)) {
                rt = M.stateNode, rn = !1;
                break e;
              }
              break;
            case 5:
              rt = M.stateNode, rn = !1;
              break e;
            case 3:
            case 4:
              rt = M.stateNode.containerInfo, rn = !0;
              break e;
          }
          M = M.return;
        }
        if (rt === null) throw Error(r(160));
        Ch(p, A, u), rt = null, rn = !1, p = u.alternate, p !== null && (p.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Mh(t, e, a), t = t.sibling;
  }
  var jn = null;
  function Mh(e, t, a) {
    var l = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (s & 4 && (l = e.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var u = 0; u < l.length; u++) {
            var p = l[u];
            p.ref.impl = p.nextImpl;
          }
        Jt(t, e, a), Wt(e), s & 4 && (Fa(3, e, e.return), Eo(3, e), Fa(5, e, e.return));
        break;
      case 1:
        Jt(t, e, a), Wt(e), s & 512 && (Xe || l === null || zt(l, l.return)), s & 64 && kt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
        break;
      case 26:
        if (u = jn, Jt(t, e, a), Wt(e), s & 512 && (Xe || l === null || zt(l, l.return)), s & 4)
          if (s = l !== null ? l.memoizedState : null, a = e.memoizedState, l === null)
            if (a === null)
              if (e.stateNode === null)
                if (kt)
                  e.stateNode = fp(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, a = e.memoizedProps, s = u.ownerDocument || u;
                    t: switch (t) {
                      case "title":
                        l = s.getElementsByTagName("title")[0], (!l || l[Yt] || l[tt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = s.createElement(t), s.head.insertBefore(
                          l,
                          s.querySelector("head > title")
                        )), $t(l, t, a), l[tt] = e, ot(l), t = l;
                        break e;
                      case "link":
                        if (u = Up(
                          "link",
                          "href",
                          s
                        ).get(t + (a.href || ""))) {
                          for (p = 0; p < u.length; p++)
                            if (l = u[p], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              u.splice(p, 1);
                              break t;
                            }
                        }
                        l = s.createElement(t), $t(l, t, a), s.head.appendChild(l);
                        break;
                      case "meta":
                        if (u = Up(
                          "meta",
                          "content",
                          s
                        ).get(t + (a.content || ""))) {
                          for (p = 0; p < u.length; p++)
                            if (l = u[p], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              u.splice(p, 1);
                              break t;
                            }
                        }
                        l = s.createElement(t), $t(l, t, a), s.head.appendChild(l);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    l[tt] = e, ot(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                kt || Hf(u, e.type, e.stateNode);
            else
              e.stateNode = jp(
                u,
                a,
                e.memoizedProps
              );
          else
            s !== a ? (s === null ? (t = l.stateNode, t === null || Xe || t.parentNode.removeChild(t)) : s.count--, a === null ? kt || Hf(u, e.type, e.stateNode) : jp(u, a, e.memoizedProps)) : a === null && e.stateNode !== null && Vc(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Jt(t, e, a), Wt(e), s & 512 && (Xe || l === null || zt(l, l.return)), l !== null && s & 4 && Vc(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = Jn, Jn = !1, Jt(t, e, a), Jn = u, Wt(e), s & 512 && (Xe || l === null || zt(l, l.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Jl(t, ""), qe = !0;
          } catch (X) {
            Qe(e, e.return, X);
          }
        }
        s & 4 && e.stateNode != null && (t = e.memoizedProps, Vc(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), s & 1024 && (Jc = !0);
        break;
      case 6:
        if (Jt(t, e, a), Wt(e), s & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = t, qe = !0;
          } catch (X) {
            Qe(e, e.return, X);
          }
        }
        break;
      case 3:
        if (qe = !1, Ds = null, u = jn, jn = Uo(t.containerInfo), Jt(t, e, a), jn = u, Wt(e), s & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Ui(t.containerInfo);
          } catch (X) {
            Qe(e, e.return, X);
          }
        Jc && (Jc = !1, kh(e)), qe = !1;
        break;
      case 4:
        s = Jn, Jn = kt, l = Kd(), u = jn, jn = Uo(
          e.stateNode.containerInfo
        ), Jt(t, e, a), Wt(e), jn = u, qe && No && (ms = !0), qe = l, Jn = s;
        break;
      case 12:
        Jt(t, e, a), Wt(e);
        break;
      case 31:
        Jt(t, e, a), Wt(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, hs(e, t)));
        break;
      case 13:
        Jt(t, e, a), Wt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (ys = qt()), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, hs(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, p = l !== null && l.memoizedState !== null;
        var A = kt, M = Xe, H = Jn;
        kt = A || u, Jn = H || u, Xe = M || p, Jt(t, e, a), Xe = M, Jn = H, kt = A, Wt(e), s & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || l === null || p || kt || Xe || (t = p || Xe, a = kt, l = Xe, kt = u || kt, Xe = t, Ka(e, 2), kt = a, Xe = l), !u && Jn || ef(e, u)), s & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, hs(e, a))));
        break;
      case 19:
        Jt(t, e, a), Wt(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, hs(e, t)));
        break;
      case 30:
        s & 512 && (Xe || l === null || zt(l, l.return)), s = Kd(), u = No, p = (a & 335544064) === a, A = e.memoizedProps, No = p && fa(
          A.default,
          A.update
        ) !== "none", Jt(t, e, a), Wt(e), p && l !== null && qe && (e.flags |= 4), No = u, qe = s;
        break;
      case 21:
        break;
      case 7:
        s & 512 && (Xe || l === null || zt(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = e);
      default:
        Jt(t, e, a), Wt(e);
    }
  }
  function Wt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (mh(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var s = e.return; s !== null; ) {
          if (Pc(s)) {
            var u = s.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (Ic(s)) break;
          s = s.return;
        }
        var p = l;
        if (a == null) throw Error(r(160));
        switch (a.tag) {
          case 27:
            var A = a.stateNode, M = Gc(e);
            us(
              e,
              M,
              A,
              p
            );
            break;
          case 5:
            var H = a.stateNode;
            a.flags & 32 && (Jl(H, ""), a.flags &= -33);
            var X = Gc(e);
            us(
              e,
              X,
              H,
              p
            );
            break;
          case 3:
          case 4:
            var W = a.stateNode.containerInfo, L = Gc(e);
            Yc(
              e,
              L,
              W,
              p
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (V) {
        Qe(e, e.return, V);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function kh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        kh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ji = !0, t.reset(), ji = !1), e = e.sibling;
      }
  }
  function vi(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Dh(t, e), t = t.sibling;
    else xh(t);
  }
  function Dh(e, t) {
    var a = e.alternate;
    if (a === null) Xc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Wc = Wn = !1, ph(), vi(t, e), !Wn && !ms) {
            if (e = Qn, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                a = e[l];
                var s = e[l + 1];
                vp(a, e[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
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
            )), Wc = !0;
          }
          Qn = null;
          break;
        case 5:
          vi(t, e);
          break;
        case 4:
          l = Wn, Wn = !1, vi(t, e), Wn && (ms = !0), Wn = l;
          break;
        case 22:
          e.memoizedState === null && (a.memoizedState !== null ? Xc(e, !1) : vi(t, e));
          break;
        case 30:
          l = Wn, s = ph(), Wn = !1, vi(t, e), Wn && (e.flags |= 4);
          var u = e.memoizedProps, p = e.stateNode;
          t = ca(u, p), p = ca(a.memoizedProps, p);
          var A = fa(u.default, u.update);
          A === "none" ? t = !1 : (u = a.memoizedState, a.memoizedState = null, a = e.child, on = 0, t = Zc(
            e,
            a,
            t,
            p,
            A,
            u,
            !0
          ), on !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ei(
            e,
            e.memoizedProps.onUpdate
          ), Qn = s) : s !== null && (s.push.apply(s, Qn), Qn = s), Wn = (e.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          vi(t, e);
      }
  }
  function ea(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        _h(e, t.alternate, t), t = t.sibling;
  }
  function Ka(e, t) {
    for (e = e.child; e !== null; ) {
      var a = e, l = t;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Fa(4, a, a.return), Ka(
            a,
            l
          );
          break;
        case 1:
          zt(a, a.return);
          var s = a.stateNode;
          typeof s.componentWillUnmount == "function" && fh(
            a,
            a.return,
            s
          ), Ka(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && kp(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          zt(a, a.return), a.tag !== 5 && a.tag !== 27 || Co(a), Ka(
            a,
            l
          );
          break;
        case 6:
          Co(a);
          break;
        case 26:
          zt(a, a.return), s = a.stateNode, a.memoizedState !== null || s === null || Xe || s.parentNode.removeChild(s), Ka(
            a,
            l
          );
          break;
        case 22:
          a.memoizedState === null && Ka(
            a,
            l
          );
          break;
        case 30:
          zt(a, a.return), Ka(
            a,
            l
          );
          break;
        case 7:
          zt(a, a.return);
        default:
          Ka(
            a,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Un(e, t, a) {
    for (a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child; t !== null; ) {
      var l = t.alternate, s = e, u = t, p = u.flags, A = (a & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Un(
            s,
            u,
            a
          ), Eo(4, u);
          break;
        case 1:
          if (Un(
            s,
            u,
            a
          ), l = u, s = l.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (X) {
              Qe(l, l.return, X);
            }
          if (l = u, s = l.updateQueue, s !== null) {
            var M = l.stateNode;
            try {
              var H = s.shared.hiddenCallbacks;
              if (H !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < H.length; s++)
                  Jm(H[s], M);
            } catch (X) {
              Qe(l, l.return, X);
            }
          }
          A && p & 64 && ch(u), Kn(u, u.return);
          break;
        case 27:
          (a & 2) !== 0 && gh(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || dh(u), Un(
            s,
            u,
            a
          ), A && l === null && p & 4 && qc(u), Kn(u, u.return);
          break;
        case 6:
          dh(u);
          break;
        case 26:
          M = u.stateNode, u.memoizedState !== null || M === null || kt || Hf(
            Uo(M.ownerDocument),
            u.type,
            M
          ), Un(
            s,
            u,
            a
          ), A && l === null && p & 4 && qc(u), Kn(u, u.return);
          break;
        case 12:
          Un(
            s,
            u,
            a
          );
          break;
        case 31:
          Un(
            s,
            u,
            a
          ), A && p & 4 && Nh(s, u);
          break;
        case 13:
          Un(
            s,
            u,
            a
          ), A && p & 4 && Th(s, u);
          break;
        case 22:
          u.memoizedState === null && Un(
            s,
            u,
            a
          ), Kn(u, u.return);
          break;
        case 30:
          Un(
            s,
            u,
            a
          ), Kn(u, u.return);
          break;
        case 7:
          Kn(u, u.return);
        default:
          Un(
            s,
            u,
            a
          );
      }
      t = t.sibling;
    }
  }
  function nf(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && co(a));
  }
  function af(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && co(e));
  }
  function Mn(e, t, a, l) {
    var s = (a & 335544064) === a;
    if (t.subtreeFlags & (s ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Oh(
          e,
          t,
          a,
          l
        ), t = t.sibling;
    else s && bh(t);
  }
  function Oh(e, t, a, l) {
    var s = (a & 335544064) === a;
    s && t.alternate === null && t.return !== null && t.return.alternate !== null && ds(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Mn(
          e,
          t,
          a,
          l
        ), u & 2048 && Eo(9, t);
        break;
      case 1:
        Mn(
          e,
          t,
          a,
          l
        );
        break;
      case 3:
        Mn(
          e,
          t,
          a,
          l
        ), s && Wc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && co(u)));
        break;
      case 12:
        if (u & 2048) {
          Mn(
            e,
            t,
            a,
            l
          ), u = t.stateNode;
          try {
            var p = t.memoizedProps, A = p.id, M = p.onPostCommit;
            typeof M == "function" && M(
              A,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (H) {
            Qe(t, t.return, H);
          }
        } else
          Mn(
            e,
            t,
            a,
            l
          );
        break;
      case 31:
        Mn(
          e,
          t,
          a,
          l
        );
        break;
      case 13:
        Mn(
          e,
          t,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        p = t.stateNode, A = t.alternate, t.memoizedState !== null ? (s && A !== null && A.memoizedState === null && ds(A), p._visibility & 2 ? Mn(
          e,
          t,
          a,
          l
        ) : To(
          e,
          t
        )) : (s && A !== null && A.memoizedState !== null && ds(t), p._visibility & 2 ? Mn(
          e,
          t,
          a,
          l
        ) : (p._visibility |= 2, yi(
          e,
          t,
          a,
          l,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && nf(A, t);
        break;
      case 24:
        Mn(
          e,
          t,
          a,
          l
        ), u & 2048 && af(t.alternate, t);
        break;
      case 30:
        s && (u = t.alternate, u !== null && (Zn(u.child, !0), Zn(t.child, !0))), Mn(
          e,
          t,
          a,
          l
        );
        break;
      default:
        Mn(
          e,
          t,
          a,
          l
        );
    }
  }
  function yi(e, t, a, l, s) {
    for (s = s && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, p = t, A = a, M = l, H = p.flags;
      switch (p.tag) {
        case 0:
        case 11:
        case 15:
          yi(
            u,
            p,
            A,
            M,
            s
          ), Eo(8, p);
          break;
        case 23:
          break;
        case 22:
          var X = p.stateNode;
          p.memoizedState !== null ? X._visibility & 2 ? yi(
            u,
            p,
            A,
            M,
            s
          ) : To(
            u,
            p
          ) : (X._visibility |= 2, yi(
            u,
            p,
            A,
            M,
            s
          )), s && H & 2048 && nf(
            p.alternate,
            p
          );
          break;
        case 24:
          yi(
            u,
            p,
            A,
            M,
            s
          ), s && H & 2048 && af(p.alternate, p);
          break;
        default:
          yi(
            u,
            p,
            A,
            M,
            s
          );
      }
      t = t.sibling;
    }
  }
  function To(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, l = t, s = l.flags;
        switch (l.tag) {
          case 22:
            To(a, l), s & 2048 && nf(
              l.alternate,
              l
            );
            break;
          case 24:
            To(a, l), s & 2048 && af(l.alternate, l);
            break;
          default:
            To(a, l);
        }
        t = t.sibling;
      }
  }
  var $l = 8192;
  function Ll(e, t, a) {
    if (e.subtreeFlags & $l)
      for (e = e.child; e !== null; )
        wh(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function wh(e, t, a) {
    switch (e.tag) {
      case 26:
        Ll(
          e,
          t,
          a
        ), e.flags & $l && (e.memoizedState !== null ? Cx(
          a,
          jn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Bp(a, e)));
        break;
      case 5:
        Ll(
          e,
          t,
          a
        ), e.flags & $l && (e = e.stateNode, (t & 335544128) === t && Bp(a, e));
        break;
      case 3:
      case 4:
        var l = jn;
        jn = Uo(e.stateNode.containerInfo), Ll(
          e,
          t,
          a
        ), jn = l;
        break;
      case 22:
        e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = $l, $l = 16777216, Ll(
          e,
          t,
          a
        ), $l = l) : Ll(
          e,
          t,
          a
        ));
        break;
      case 30:
        if ((e.flags & $l) !== 0 && (l = e.memoizedProps.name, l != null && l !== "auto")) {
          var s = e.stateNode;
          s.paired = null, hn === null && (hn = /* @__PURE__ */ new Map()), hn.set(l, s);
        }
        Ll(
          e,
          t,
          a
        );
        break;
      default:
        Ll(
          e,
          t,
          a
        );
    }
  }
  function Rh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Mo(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          Dt = l, Uh(
            l,
            e
          );
        }
      Rh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        jh(e), e = e.sibling;
  }
  function jh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Mo(e), e.flags & 2048 && Fa(9, e, e.return);
        break;
      case 3:
        Mo(e);
        break;
      case 12:
        Mo(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ps(e)) : Mo(e);
        break;
      default:
        Mo(e);
    }
  }
  function ps(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var l = t[a];
          Dt = l, Uh(
            l,
            e
          );
        }
      Rh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Fa(8, t, t.return), ps(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, ps(t));
          break;
        default:
          ps(t);
      }
      e = e.sibling;
    }
  }
  function Uh(e, t) {
    for (; Dt !== null; ) {
      var a = Dt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Fa(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          co(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, Dt = l;
      else
        e: for (a = e; Dt !== null; ) {
          l = Dt;
          var s = l.sibling, u = l.return;
          if (Eh(l), l === a) {
            Dt = null;
            break e;
          }
          if (s !== null) {
            s.return = u, Dt = s;
            break e;
          }
          Dt = u;
        }
    }
  }
  var xb = {
    getCacheForType: function(e) {
      var t = Rt(bt), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return Rt(bt).controller.signal;
    }
  }, Sb = typeof WeakMap == "function" ? WeakMap : Map, Ge = 0, nt = null, Re = null, ze = 0, Ke = 0, pn = null, Qa = !1, bi = !1, lf = !1, xa = 0, dt = 0, Za = 0, Bl = 0, vs = 0, vn = 0, xi = 0, ko = null, sn = null, of = !1, ys = 0, zh = 0, bs = 1 / 0, xs = null, Ja = null, ut = 0, zn = null, Hl = null, ta = 0, rf = 0, sf = null, $h = null, Si = null, _i = null, Ai = null, Do = 0, Ss = null;
  function yn() {
    return (Ge & 2) !== 0 && ze !== 0 ? ze & -ze : fe.T !== null ? yf() : yt();
  }
  function Lh() {
    if (vn === 0)
      if ((ze & 536870912) === 0 || we) {
        var e = wt;
        wt <<= 1, (wt & 3932160) === 0 && (wt = 262144), vn = e;
      } else vn = 536870912;
    return e = jt.current, e !== null && (e.flags |= 32), vn;
  }
  function Ei(e, t) {
    if (t != null) {
      var a = e.stateNode, l = a.ref;
      l === null && (l = a.ref = yp(
        ca(e.memoizedProps, a)
      )), _i === null && (_i = []), _i.push(t.bind(null, l));
    }
  }
  function un(e, t, a) {
    (e === nt && (Ke === 2 || Ke === 9) || e.cancelPendingCommit !== null) && (Ci(e, 0), Wa(
      e,
      ze,
      vn,
      !1
    )), Y(e, a), ((Ge & 2) === 0 || e !== nt) && (e === nt && ((Ge & 2) === 0 && (Bl |= a), dt === 4 && Wa(
      e,
      ze,
      vn,
      !1
    )), na(e));
  }
  function Bh(e, t, a) {
    if ((Ge & 6) !== 0) throw Error(r(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Oa(e, t), s = l ? Eb(e, t) : cf(e, t, !0), u = l;
    do {
      if (s === 0) {
        bi && !l && Wa(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, u && !_b(a)) {
          s = cf(e, t, !1), u = !1;
          continue;
        }
        if (s === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var p = 0;
          else
            p = e.pendingLanes & -536870913, p = p !== 0 ? p : p & 536870912 ? 536870912 : 0;
          if (p !== 0) {
            t = p;
            e: {
              var A = e;
              s = ko;
              var M = A.current.memoizedState.isDehydrated;
              if (M && (Ci(A, p).flags |= 256), p = cf(
                A,
                p,
                !1
              ), p !== 2 && p !== 6) {
                if (lf && !M) {
                  A.errorRecoveryDisabledLanes |= u, Bl |= u, s = 4;
                  break e;
                }
                u = sn, sn = s, u !== null && (sn === null ? sn = u : sn.push.apply(
                  sn,
                  u
                ));
              }
              s = p;
            }
            if (u = !1, s !== 2) continue;
          }
        }
        if (s === 1) {
          Ci(e, 0), Wa(e, t, 0, !0);
          break;
        }
        e: {
          switch (l = e, u = s, u) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Wa(
                l,
                t,
                vn,
                !Qa
              );
              break e;
            case 2:
              sn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (s = ys + 300 - qt(), 10 < s)) {
            if (Wa(
              l,
              t,
              vn,
              !Qa
            ), Qi(l, 0, !0) !== 0) break e;
            ta = t, l.timeoutHandle = kf(
              Hh.bind(
                null,
                l,
                a,
                sn,
                xs,
                of,
                t,
                vn,
                Bl,
                xi,
                Qa,
                u,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break e;
          }
          Hh(
            l,
            a,
            sn,
            xs,
            of,
            t,
            vn,
            Bl,
            xi,
            Qa,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    na(e);
  }
  function Hh(e, t, a, l, s, u, p, A, M, H, X, W, L, V) {
    e.timeoutHandle = -1;
    var ge = t.subtreeFlags, xe = (u & 335544064) === u;
    if (W = null, (xe || ge & 8192 || (ge & 16785408) === 16785408) && (W = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Yn
    }, hn = null, wh(
      t,
      u,
      W
    ), xe && (ge = W, xe = e.containerInfo, xe = (xe.nodeType === 9 ? xe : xe.ownerDocument).__reactViewTransition, xe != null && (ge.count++, ge.waitingForViewTransition = !0, ge = Lo.bind(ge), xe.finished.then(ge, ge))), ge = (u & 62914560) === u ? ys - qt() : (u & 4194048) === u ? zh - qt() : 0, ge = Nx(
      W,
      ge
    ), ge !== null)) {
      ta = u, e.cancelPendingCommit = ge(
        Fh.bind(
          null,
          e,
          t,
          u,
          a,
          l,
          s,
          p,
          A,
          M,
          H,
          X,
          W,
          null,
          L,
          V
        )
      ), Wa(e, u, p, !H);
      return;
    }
    Fh(
      e,
      t,
      u,
      a,
      l,
      s,
      p,
      A,
      M,
      H,
      X,
      W
    );
  }
  function _b(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var s = a[l], u = s.getSnapshot;
          s = s.value;
          try {
            if (!mn(u(), s)) return !1;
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
  function Wa(e, t, a, l) {
    t = Zi(e, t), t &= ~vs, t &= ~Bl, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
    for (var s = t; 0 < s; ) {
      var u = 31 - Vt(s), p = 1 << u;
      l[u] = -1, s &= ~p;
    }
    a !== 0 && be(e, a, t);
  }
  function _s() {
    return (Ge & 6) === 0 ? (Oo(0), !1) : !0;
  }
  function uf() {
    if (Re !== null) {
      if (Ke === 0)
        var e = Re.return;
      else
        e = Re, ga = Tl = null, pc(e), fi = null, go = 0, e = Re;
      for (; e !== null; )
        uh(e.alternate, e), e = e.return;
      Re = null;
    }
  }
  function Ci(e, t) {
    var a = e.timeoutHandle;
    return a !== -1 && (e.timeoutHandle = -1, Yb(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), ta = 0, uf(), nt = e, Re = a = da(e.current, null), ze = t, Ke = 0, pn = null, Qa = !1, bi = Oa(e, t), lf = !1, xi = vn = vs = Bl = Za = dt = 0, sn = ko = null, of = !1, xa = Zi(e, t), Dr(), a;
  }
  function Ih(e, t) {
    ke = null, fe.H = ts, t === ci || t === Ir ? (t = Fm(), Ke = 3) : t === ac ? (t = Fm(), Ke = 4) : Ke = t === Oc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, pn = t, Re === null && (dt = 1, ns(
      e,
      En(t, e.current)
    ));
  }
  function Ph() {
    var e = jt.current;
    return e === null ? !0 : (ze & 4194048) === ze ? Xt === null : (ze & 62914560) === ze || (ze & 536870912) !== 0 ? e === Xt : !1;
  }
  function qh() {
    var e = fe.H;
    return fe.H = ts, e === null ? ts : e;
  }
  function Vh() {
    var e = fe.A;
    return fe.A = xb, e;
  }
  function As() {
    dt = 4, Qa || (ze & 4194048) !== ze && jt.current !== null || (bi = !0), (Za & 134217727) === 0 && (Bl & 134217727) === 0 || nt === null || Wa(
      nt,
      ze,
      vn,
      !1
    );
  }
  function cf(e, t, a) {
    var l = Ge;
    Ge |= 2;
    var s = qh(), u = Vh();
    (nt !== e || ze !== t) && (xs = null, Ci(e, t)), t = !1;
    var p = dt;
    e: do
      try {
        if (Ke !== 0 && Re !== null) {
          var A = Re, M = pn;
          switch (Ke) {
            case 8:
              uf(), p = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              jt.current === null && (t = !0);
              var H = Ke;
              if (Ke = 0, pn = null, Ni(e, A, M, H), a && bi) {
                p = 0;
                break e;
              }
              break;
            default:
              H = Ke, Ke = 0, pn = null, Ni(e, A, M, H);
          }
        }
        Ab(), p = dt;
        break;
      } catch (X) {
        Ih(e, X);
      }
    while (!0);
    return t && e.shellSuspendCounter++, ga = Tl = null, Ge = l, fe.H = s, fe.A = u, Re === null && (nt = null, ze = 0, Dr()), p;
  }
  function Ab() {
    for (; Re !== null; ) Gh(Re);
  }
  function Eb(e, t) {
    var a = Ge;
    Ge |= 2;
    var l = qh(), s = Vh();
    nt !== e || ze !== t ? (xs = null, bs = qt() + 500, Ci(e, t)) : bi = Oa(
      e,
      t
    );
    e: do
      try {
        if (Ke !== 0 && Re !== null) {
          t = Re;
          var u = pn;
          t: switch (Ke) {
            case 1:
              Ke = 0, pn = null, Ni(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Ym(u)) {
                Ke = 0, pn = null, Yh(t);
                break;
              }
              t = function() {
                Ke !== 2 && Ke !== 9 || nt !== e || (Ke = 7), na(e);
              }, u.then(t, t);
              break e;
            case 3:
              Ke = 7;
              break e;
            case 4:
              Ke = 5;
              break e;
            case 7:
              Ym(u) ? (Ke = 0, pn = null, Yh(t)) : (Ke = 0, pn = null, Ni(e, t, u, 7));
              break;
            case 5:
              var p = null;
              switch (Re.tag) {
                case 26:
                  p = Re.memoizedState;
                case 5:
                case 27:
                  var A = Re;
                  if (p ? $p(p) : A.stateNode.complete) {
                    Ke = 0, pn = null;
                    var M = A.sibling;
                    if (M !== null) Re = M;
                    else {
                      var H = A.return;
                      H !== null ? (Re = H, Es(H)) : Re = null;
                    }
                    break t;
                  }
              }
              Ke = 0, pn = null, Ni(e, t, u, 5);
              break;
            case 6:
              Ke = 0, pn = null, Ni(e, t, u, 6);
              break;
            case 8:
              uf(), dt = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        Cb();
        break;
      } catch (X) {
        Ih(e, X);
      }
    while (!0);
    return ga = Tl = null, fe.H = l, fe.A = s, Ge = a, Re !== null ? 0 : (nt = null, ze = 0, Dr(), dt);
  }
  function Cb() {
    for (; Re !== null && !cr(); )
      Gh(Re);
  }
  function Gh(e) {
    var t = rh(e.alternate, e, xa);
    e.memoizedProps = e.pendingProps, t === null ? Es(e) : Re = t;
  }
  function Yh(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = eh(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ze
        );
        break;
      case 11:
        t = eh(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ze
        );
        break;
      case 5:
        pc(t);
        var l = t;
        l === Mt && (we ? (zr(l), l.tag === 5 && l.stateNode != null && (at = l.stateNode)) : (zr(l), we = !0));
      default:
        uh(a, t), t = Re = Um(t, xa), t = rh(a, t, xa);
    }
    e.memoizedProps = e.pendingProps, t === null ? Es(e) : Re = t;
  }
  function Ni(e, t, a, l) {
    ga = Tl = null, pc(t), fi = null, go = 0;
    var s = t.return;
    try {
      if (db(
        e,
        s,
        t,
        a,
        ze
      )) {
        dt = 1, ns(
          e,
          En(a, e.current)
        ), Re = null;
        return;
      }
    } catch (u) {
      if (s !== null) throw Re = s, u;
      dt = 1, ns(
        e,
        En(a, e.current)
      ), Re = null;
      return;
    }
    t.flags & 32768 ? (we || l === 1 ? e = !0 : bi || (ze & 536870912) !== 0 ? e = !1 : (Qa = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = jt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Xh(t, e)) : Es(t);
  }
  function Es(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Xh(
          t,
          Qa
        );
        return;
      }
      e = t.return;
      var a = pb(
        t.alternate,
        t,
        xa
      );
      if (a !== null) {
        Re = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Re = t;
        return;
      }
      Re = t = e;
    } while (t !== null);
    dt === 0 && (dt = 5);
  }
  function Xh(e, t) {
    do {
      var a = vb(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Re = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Re = e;
        return;
      }
      Re = e = a;
    } while (e !== null);
    dt = 6, Re = null;
  }
  function Fh(e, t, a, l, s, u, p, A, M, H, X, W) {
    e.cancelPendingCommit = null;
    do
      Cs();
    while (ut !== 0);
    if ((Ge & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === nt && (Re = nt = null, ze = 0), Hl = t, zn = e, ta = a, sf = s, $h = l, Nb(
        e,
        t,
        a,
        p,
        A,
        M,
        W
      );
    }
  }
  function Nb(e, t, a, l, s, u, p) {
    var A = t.lanes | t.childLanes;
    if (rf = A, A |= Vu, te(
      e,
      a,
      A,
      l,
      s,
      u
    ), _i = null, (a & 335544064) === a ? (Ai = eb(e), l = 10262) : (Ai = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, wb(pl, function() {
      return gf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), cs = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = fe.T, fe.T = null, s = ve.p, ve.p = 2, u = Ge, Ge |= 4;
      try {
        yb(e, t, a);
      } finally {
        Ge = u, ve.p = s, fe.T = l;
      }
    }
    ut = 1, cs ? Si = Jb(
      p,
      e.containerInfo,
      Ai,
      ff,
      df,
      Mb,
      mf,
      gf,
      Tb
    ) : (ff(), df(), mf());
  }
  function Tb(e) {
    if (ut !== 0) {
      var t = zn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Mb() {
    ut === 3 && (ut = 0, Dh(Hl, zn), ut = 4);
  }
  function ff() {
    if (ut === 1) {
      ut = 0;
      var e = zn, t = Hl, a = ta, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = fe.T, fe.T = null;
        var s = ve.p;
        ve.p = 2;
        var u = Ge;
        Ge |= 4;
        try {
          No = ms = !1, Mh(t, e, a), a = Nf;
          var p = Cm(e.containerInfo), A = a.focusedElem, M = a.selectionRange;
          if (p !== A && A && A.ownerDocument && Em(
            A.ownerDocument.documentElement,
            A
          )) {
            if (M !== null && Bu(A)) {
              var H = M.start, X = M.end;
              if (X === void 0 && (X = H), "selectionStart" in A)
                A.selectionStart = H, A.selectionEnd = Math.min(
                  X,
                  A.value.length
                );
              else {
                var W = A.ownerDocument || document, L = W && W.defaultView || window;
                if (L.getSelection) {
                  var V = L.getSelection(), ge = A.textContent.length, xe = Math.min(M.start, ge), De = M.end === void 0 ? xe : Math.min(M.end, ge);
                  !V.extend && xe > De && (p = De, De = xe, xe = p);
                  var B = Am(
                    A,
                    xe
                  ), U = Am(
                    A,
                    De
                  );
                  if (B && U && (V.rangeCount !== 1 || V.anchorNode !== B.node || V.anchorOffset !== B.offset || V.focusNode !== U.node || V.focusOffset !== U.offset)) {
                    var P = W.createRange();
                    P.setStart(B.node, B.offset), V.removeAllRanges(), xe > De ? (V.addRange(P), V.extend(U.node, U.offset)) : (P.setEnd(U.node, U.offset), V.addRange(P));
                  }
                }
              }
            }
            for (W = [], V = A; V = V.parentNode; )
              V.nodeType === 1 && W.push({
                element: V,
                left: V.scrollLeft,
                top: V.scrollTop
              });
            for (typeof A.focus == "function" && A.focus(), A = 0; A < W.length; A++) {
              var J = W[A];
              J.element.scrollLeft = J.left, J.element.scrollTop = J.top;
            }
          }
          ji = !!Cf, Nf = Cf = null;
        } finally {
          Ge = u, ve.p = s, fe.T = l;
        }
      }
      e.current = t, ut = 2;
    }
  }
  function df() {
    if (ut === 2) {
      ut = 0;
      var e = zn, t = Hl, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = fe.T, fe.T = null;
        var l = ve.p;
        ve.p = 2;
        var s = Ge;
        Ge |= 4;
        try {
          _h(e, t.alternate, t);
        } finally {
          Ge = s, ve.p = l, fe.T = a;
        }
      }
      ut = 3;
    }
  }
  function mf() {
    if (ut === 4 || ut === 3) {
      ut = 0;
      var e = Si;
      Si = null, fr();
      var t = zn, a = Hl, l = ta, s = $h, u = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & u) !== 0 || (a.flags & u) !== 0 ? ut = 5 : (ut = 0, Hl = zn = null, Kh(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (Ja = null), Le(l), a = a.stateNode, vt && typeof vt.onCommitFiberRoot == "function")
        try {
          vt.onCommitFiberRoot(
            vl,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (s !== null) {
        a = fe.T, u = ve.p, ve.p = 2, fe.T = null;
        try {
          for (var p = t.onRecoverableError, A = 0; A < s.length; A++) {
            var M = s[A];
            p(M.value, {
              componentStack: M.stack
            });
          }
        } finally {
          fe.T = a, ve.p = u;
        }
      }
      if (s = _i, p = Ai, Ai = null, s !== null && (_i = null, p === null && (p = []), e !== null))
        for (M = 0; M < s.length; M++)
          a = (0, s[M])(
            p
          ), a !== void 0 && e.finished.finally(a);
      (ta & 3) !== 0 && Cs(), na(t), u = t.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? t === Ss ? Do++ : (Do = 0, Ss = t) : (Do = 0, Ss = null), Oo(0);
    }
  }
  function Kh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, co(t)));
  }
  function Cs() {
    return Si !== null && (Si.skipTransition(), Si = null), ff(), df(), mf(), gf();
  }
  function gf() {
    if (ut !== 5) return !1;
    var e = zn, t = rf;
    rf = 0;
    var a = Le(ta), l = fe.T, s = ve.p;
    try {
      ve.p = 32 > a ? 32 : a, fe.T = null, a = sf, sf = null;
      var u = zn, p = ta;
      if (ut = 0, Hl = zn = null, ta = 0, (Ge & 6) !== 0) throw Error(r(331));
      var A = Ge;
      if (Ge |= 4, jh(u.current), Oh(
        u,
        u.current,
        p,
        a
      ), Ge = A, Oo(0, !1), vt && typeof vt.onPostCommitFiberRoot == "function")
        try {
          vt.onPostCommitFiberRoot(vl, u);
        } catch {
        }
      return !0;
    } finally {
      ve.p = s, fe.T = l, Kh(e, t);
    }
  }
  function Qh(e, t, a) {
    t = En(a, t), t = Dc(e.stateNode, t, 2), e = Va(e, t, 2), e !== null && (Y(e, 2), na(e));
  }
  function Qe(e, t, a) {
    if (e.tag === 3)
      Qh(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Qh(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ja === null || !Ja.has(l))) {
            e = En(a, e), a = Yg(2), l = Va(t, a, 2), l !== null && (Xg(
              a,
              l,
              t,
              e
            ), Y(l, 2), na(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function hf(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new Sb();
      var s = /* @__PURE__ */ new Set();
      l.set(t, s);
    } else
      s = l.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), l.set(t, s));
    s.has(a) || (lf = !0, s.add(a), e = kb.bind(null, e, t, a), t.then(e, e));
  }
  function kb(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, nt === e && (ze & a) === a && ((dt === 4 || dt === 3 && (ze & 62914560) === ze && 300 > qt() - ys) && (Ge & 2) === 0 ? Ci(e, 0) : vs |= a, xi === ze && (xi = 0)), na(e);
  }
  function Zh(e, t) {
    t === 0 && (t = Ji()), e = El(e, t), e !== null && (Y(e, t), na(e));
  }
  function Db(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Zh(e, a);
  }
  function Ob(e, t) {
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
    l !== null && l.delete(t), Zh(e, a);
  }
  function wb(e, t) {
    return gl(e, t);
  }
  var Ti = null, Mi = null, pf = !1, Ns = !1, vf = !1, el = 0;
  function na(e) {
    e !== Mi && e.next === null && (Mi === null ? Ti = Mi = e : Mi = Mi.next = e), Ns = !0, pf || (pf = !0, jb());
  }
  function Oo(e, t) {
    if (!vf && Ns) {
      vf = !0;
      do
        for (var a = !1, l = Ti; l !== null; ) {
          if (e !== 0) {
            var s = l.pendingLanes;
            if (s === 0) var u = 0;
            else {
              var p = l.suspendedLanes, A = l.pingedLanes;
              u = (1 << 31 - Vt(42 | e) + 1) - 1, u &= s & ~(p & ~A), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (a = !0, tp(l, u));
          } else
            u = ze, u = Qi(
              l,
              l === nt ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || Oa(l, u) || (a = !0, tp(l, u));
          l = l.next;
        }
      while (a);
      vf = !1;
    }
  }
  function Rb() {
    Jh();
  }
  function Jh() {
    Ns = pf = !1;
    var e = 0;
    el !== 0 && Gb() && (e = el);
    for (var t = qt(), a = null, l = Ti; l !== null; ) {
      var s = l.next, u = Wh(l, t);
      u === 0 ? (l.next = null, a === null ? Ti = s : a.next = s, s === null && (Mi = a)) : (a = l, (e !== 0 || (u & 3) !== 0) && (Ns = !0)), l = s;
    }
    ut !== 0 && ut !== 5 || Oo(e), el !== 0 && (el = 0);
  }
  function Wh(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, s = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var p = 31 - Vt(u), A = 1 << p, M = s[p];
      M === -1 ? ((A & a) === 0 || (A & l) !== 0) && (s[p] = vr(A, t)) : M <= t && (e.expiredLanes |= A), u &= ~A;
    }
    if (t = nt, a = ze, a = Qi(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (Ke === 2 || Ke === 9) || e.cancelPendingCommit !== null)
      return l !== null && l !== null && hl(l), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Oa(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (l !== null && hl(l), Le(a)) {
        case 2:
        case 8:
          a = Fi;
          break;
        case 32:
          a = pl;
          break;
        case 268435456:
          a = Ki;
          break;
        default:
          a = pl;
      }
      return l = ep.bind(null, e), a = gl(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && hl(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function ep(e, t) {
    if (ut !== 0 && ut !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (Cs() && e.callbackNode !== a)
      return null;
    var l = ze;
    return l = Qi(
      e,
      e === nt ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Bh(e, l, t), Wh(e, qt()), e.callbackNode != null && e.callbackNode === a ? ep.bind(null, e) : null);
  }
  function tp(e, t) {
    if (Cs()) return null;
    Bh(e, t, !0);
  }
  function jb() {
    Xb(function() {
      (Ge & 6) !== 0 ? gl(
        Xi,
        Rb
      ) : Jh();
    });
  }
  function yf() {
    if (el === 0) {
      var e = Dl;
      e === 0 && (e = yl, yl <<= 1, (yl & 261888) === 0 && (yl = 256)), el = e;
    }
    return el;
  }
  function np(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : _r(e);
  }
  function Ub(e, t, a, l, s) {
    if (t === "submit" && a && a.stateNode === s) {
      var u = np(
        (s[Gt] || null).action
      ), p = l.submitter;
      p && (t = (t = p[Gt] || null) ? np(t.formAction) : p.getAttribute("formAction"), t !== null && (u = t, p = null));
      var A = new Nr(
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
                if (el !== 0) {
                  var M = new FormData(s, p);
                  Cc(
                    a,
                    {
                      pending: !0,
                      data: M,
                      method: s.method,
                      action: u
                    },
                    null,
                    M
                  );
                }
              } else
                typeof u == "function" && (A.preventDefault(), M = new FormData(s, p), Cc(
                  a,
                  {
                    pending: !0,
                    data: M,
                    method: s.method,
                    action: u
                  },
                  u,
                  M
                ));
            },
            currentTarget: s
          }
        ]
      });
    }
  }
  for (var bf = 0; bf < qu.length; bf++) {
    var xf = qu[bf], zb = xf.toLowerCase(), $b = xf[0].toUpperCase() + xf.slice(1);
    wn(
      zb,
      "on" + $b
    );
  }
  wn(Mm, "onAnimationEnd"), wn(km, "onAnimationIteration"), wn(Dm, "onAnimationStart"), wn("dblclick", "onDoubleClick"), wn("focusin", "onFocus"), wn("focusout", "onBlur"), wn(Yy, "onTransitionRun"), wn(Xy, "onTransitionStart"), wn(Fy, "onTransitionCancel"), wn(Om, "onTransitionEnd"), Ql("onMouseEnter", ["mouseout", "mouseover"]), Ql("onMouseLeave", ["mouseout", "mouseover"]), Ql("onPointerEnter", ["pointerout", "pointerover"]), Ql("onPointerLeave", ["pointerout", "pointerover"]), Sl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Sl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Sl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Sl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Sl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Sl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var wo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Lb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wo)
  );
  function ap(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], s = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var p = l.length - 1; 0 <= p; p--) {
            var A = l[p], M = A.instance, H = A.currentTarget;
            if (A = A.listener, M !== u && s.isPropagationStopped())
              break e;
            u = A, s.currentTarget = H;
            try {
              u(s);
            } catch (X) {
              kr(X);
            }
            s.currentTarget = null, u = M;
          }
        else
          for (p = 0; p < l.length; p++) {
            if (A = l[p], M = A.instance, H = A.currentTarget, A = A.listener, M !== u && s.isPropagationStopped())
              break e;
            u = A, s.currentTarget = H;
            try {
              u(s);
            } catch (X) {
              kr(X);
            }
            s.currentTarget = null, u = M;
          }
      }
    }
  }
  function je(e, t) {
    var a = t[bl];
    a === void 0 && (a = t[bl] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (lp(t, e, 2, !1), a.add(l));
  }
  function Sf(e, t, a) {
    var l = 0;
    t && (l |= 4), lp(
      a,
      e,
      l,
      t
    );
  }
  var Ts = "_reactListening" + Math.random().toString(36).slice(2);
  function _f(e) {
    if (!e[Ts]) {
      e[Ts] = !0, Gd.forEach(function(a) {
        a !== "selectionchange" && (Lb.has(a) || Sf(a, !1, e), Sf(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ts] || (t[Ts] = !0, Sf("selectionchange", !1, t));
    }
  }
  function lp(e, t, a, l) {
    switch (Xp(t)) {
      case 2:
        var s = Dx;
        break;
      case 8:
        s = Ox;
        break;
      default:
        s = Pf;
    }
    a = s.bind(
      null,
      t,
      a,
      e
    ), s = void 0, !ku || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), l ? s !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: s
    }) : e.addEventListener(t, a, !0) : s !== void 0 ? e.addEventListener(t, a, {
      passive: s
    }) : e.addEventListener(t, a, !1);
  }
  function Af(e, t, a, l, s) {
    var u = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var p = l.tag;
        if (p === 3 || p === 4) {
          var A = l.stateNode.containerInfo;
          if (A === s) break;
          if (p === 4)
            for (p = l.return; p !== null; ) {
              var M = p.tag;
              if ((M === 3 || M === 4) && p.stateNode.containerInfo === s)
                return;
              p = p.return;
            }
          for (; A !== null; ) {
            if (p = Gn(A), p === null) return;
            if (M = p.tag, M === 5 || M === 6 || M === 26 || M === 27) {
              l = u = p;
              continue e;
            }
            A = A.parentNode;
          }
        }
        l = l.return;
      }
    lm(function() {
      var H = u, X = Tu(a), W = [];
      e: {
        var L = wm.get(e);
        if (L !== void 0) {
          var V = Nr, ge = e;
          switch (e) {
            case "keypress":
              if (Er(a) === 0) break e;
            case "keydown":
            case "keyup":
              V = _y;
              break;
            case "focusin":
              ge = "focus", V = Ru;
              break;
            case "focusout":
              ge = "blur", V = Ru;
              break;
            case "beforeblur":
            case "afterblur":
              V = Ru;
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
              V = rm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              V = cy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              V = Ty;
              break;
            case Mm:
            case km:
            case Dm:
              V = my;
              break;
            case Om:
              V = ky;
              break;
            case "scroll":
            case "scrollend":
              V = sy;
              break;
            case "wheel":
              V = Oy;
              break;
            case "copy":
            case "cut":
            case "paste":
              V = hy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              V = um;
              break;
            case "submit":
              V = Cy;
              break;
            case "toggle":
            case "beforetoggle":
              V = Ry;
          }
          var xe = (t & 4) !== 0, De = !xe && (e === "scroll" || e === "scrollend"), B = xe ? L !== null ? L + "Capture" : null : L;
          xe = [];
          for (var U = H, P; U !== null; ) {
            var J = U;
            if (P = J.stateNode, J = J.tag, J !== 5 && J !== 26 && J !== 27 || P === null || B === null || (J = Wi(U, B), J != null && xe.push(
              Ro(U, J, P)
            )), De) break;
            U = U.return;
          }
          0 < xe.length && (L = new V(
            L,
            ge,
            null,
            a,
            X
          ), W.push({ event: L, listeners: xe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (V = e === "mouseover" || e === "pointerover", L = e === "mouseout" || e === "pointerout", V && a !== Nu && (ge = a.relatedTarget || a.fromElement) && (Gn(ge) || ge[wa]))
            break e;
          (L || V) && (ge = X.window === X ? X : (V = X.ownerDocument) ? V.defaultView || V.parentWindow : window, L ? (V = a.relatedTarget || a.toElement, L = H, V = V ? Gn(V) : null, V !== null && (De = f(V), xe = V.tag, V !== De || xe !== 5 && xe !== 27 && xe !== 6) && (V = null)) : (L = null, V = H), L !== V && (xe = rm, J = "onMouseLeave", B = "onMouseEnter", U = "mouse", (e === "pointerout" || e === "pointerover") && (xe = um, J = "onPointerLeave", B = "onPointerEnter", U = "pointer"), De = L == null ? ge : ja(L), P = V == null ? ge : ja(V), ge = new xe(
            J,
            U + "leave",
            L,
            a,
            X
          ), ge.target = De, ge.relatedTarget = P, J = null, Gn(X) === H && (xe = new xe(
            B,
            U + "enter",
            V,
            a,
            X
          ), xe.target = P, xe.relatedTarget = De, J = xe), De = J, xe = L && V ? R(
            L,
            V,
            Bb
          ) : null, L !== null && ip(
            W,
            ge,
            L,
            xe,
            !1
          ), V !== null && De !== null && ip(
            W,
            De,
            V,
            xe,
            !0
          )));
        }
        e: {
          if (L = H ? ja(H) : window, V = L.nodeName && L.nodeName.toLowerCase(), V === "select" || V === "input" && L.type === "file")
            var pe = vm;
          else if (hm(L))
            if (ym)
              pe = qy;
            else {
              pe = Iy;
              var $e = Hy;
            }
          else
            V = L.nodeName, !V || V.toLowerCase() !== "input" || L.type !== "checkbox" && L.type !== "radio" ? H && Cu(H.elementType) && (pe = vm) : pe = Py;
          if (pe && (pe = pe(e, H))) {
            pm(
              W,
              pe,
              a,
              X
            );
            break e;
          }
          $e && $e(e, L, H);
        }
        switch ($e = H ? ja(H) : window, e) {
          case "focusin":
            (hm($e) || $e.contentEditable === "true") && (ni = $e, Hu = H, ro = null);
            break;
          case "focusout":
            ro = Hu = ni = null;
            break;
          case "mousedown":
            Iu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Iu = !1, Nm(W, a, X);
            break;
          case "selectionchange":
            if (Gy) break;
          case "keydown":
          case "keyup":
            Nm(W, a, X);
        }
        var Se;
        if (Uu)
          e: {
            switch (e) {
              case "compositionstart":
                var Ce = "onCompositionStart";
                break e;
              case "compositionend":
                Ce = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Ce = "onCompositionUpdate";
                break e;
            }
            Ce = void 0;
          }
        else
          ti ? mm(e, a) && (Ce = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Ce = "onCompositionStart");
        Ce && (cm && a.locale !== "ko" && (ti || Ce !== "onCompositionStart" ? Ce === "onCompositionEnd" && ti && (Se = im()) : (Ua = X, Du = "value" in Ua ? Ua.value : Ua.textContent, ti = !0)), $e = Ms(H, Ce), 0 < $e.length && (Ce = new sm(
          Ce,
          e,
          null,
          a,
          X
        ), W.push({ event: Ce, listeners: $e }), Se ? Ce.data = Se : (Se = gm(a), Se !== null && (Ce.data = Se)))), (Se = Uy ? zy(e, a) : $y(e, a)) && (Ce = Ms(H, "onBeforeInput"), 0 < Ce.length && ($e = new sm(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          X
        ), W.push({
          event: $e,
          listeners: Ce
        }), $e.data = Se)), Ub(
          W,
          e,
          H,
          a,
          X
        );
      }
      ap(W, t);
    });
  }
  function Ro(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function Ms(e, t) {
    for (var a = t + "Capture", l = []; e !== null; ) {
      var s = e, u = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || u === null || (s = Wi(e, a), s != null && l.unshift(
        Ro(e, s, u)
      ), s = Wi(e, t), s != null && l.push(
        Ro(e, s, u)
      )), e.tag === 3) return l;
      e = e.return;
    }
    return [];
  }
  function Bb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function ip(e, t, a, l, s) {
    for (var u = t._reactName, p = []; a !== null && a !== l; ) {
      var A = a, M = A.alternate, H = A.stateNode;
      if (A = A.tag, M !== null && M === l) break;
      A !== 5 && A !== 26 && A !== 27 || H === null || (M = H, s ? (H = Wi(a, u), H != null && p.unshift(
        Ro(a, H, M)
      )) : s || (H = Wi(a, u), H != null && p.push(
        Ro(a, H, M)
      ))), a = a.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Hb = /\r\n?/g, Ib = /\u0000|\uFFFD/g;
  function op(e) {
    return (typeof e == "string" ? e : "" + e).replace(Hb, `
`).replace(Ib, "");
  }
  function rp(e, t) {
    return t = op(t), op(e) === t;
  }
  function Ze(e, t, a, l, s, u) {
    switch (a) {
      case "children":
        if (typeof l == "string")
          t === "body" || t === "textarea" && l === "" || Jl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          t !== "body" && Jl(e, "" + l);
        else return;
        break;
      case "className":
        Sr(e, "class", l);
        break;
      case "tabIndex":
        Sr(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Sr(e, a, l);
        break;
      case "style":
        nm(e, l, u);
        return;
      case "data":
        if (t !== "object") {
          Sr(e, "data", l);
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
        l = _r(l), e.setAttribute(a, l);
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
          typeof u == "function" && (a === "formAction" ? (t !== "input" && Ze(e, t, "name", s.name, s, null), Ze(
            e,
            t,
            "formEncType",
            s.formEncType,
            s,
            null
          ), Ze(
            e,
            t,
            "formMethod",
            s.formMethod,
            s,
            null
          ), Ze(
            e,
            t,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (Ze(e, t, "encType", s.encType, s, null), Ze(e, t, "method", s.method, s, null), Ze(e, t, "target", s.target, s, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        l = _r(l), e.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (e.onclick = Yn);
        return;
      case "onScroll":
        l != null && je("scroll", e);
        return;
      case "onScrollEnd":
        l != null && je("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(r(61));
          if (a = l.__html, a != null) {
            if (s.children != null) throw Error(r(60));
            (u != null ? u.__html : void 0) !== a && (e.innerHTML = a);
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
        a = _r(l), e.setAttributeNS(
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
        je("beforetoggle", e), je("toggle", e), xr(e, "popover", l);
        break;
      case "xlinkActuate":
        sa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        sa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        sa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        sa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        sa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        sa(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        sa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        sa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        sa(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        xr(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = oy.get(a) || a, xr(e, a, l);
        else return;
    }
    qe = !0;
  }
  function Ef(e, t, a, l, s, u) {
    switch (a) {
      case "style":
        nm(e, l, u);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(r(61));
          if (a = l.__html, a != null) {
            if (s.children != null) throw Error(r(60));
            (u != null ? u.__html : void 0) !== a && (e.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof l == "string") Jl(e, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Jl(e, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && je("scroll", e);
        return;
      case "onScrollEnd":
        l != null && je("scrollend", e);
        return;
      case "onClick":
        l != null && (e.onclick = Yn);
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
        if (!Yd.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (s = a.endsWith("Capture"), u = a.slice(2, s ? a.length - 7 : void 0), t = e[Gt] || null, t = t != null ? t[a] : null, typeof t == "function" && e.removeEventListener(u, t, s), typeof l == "function")) {
              typeof t != "function" && t !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(u, l, s);
              break e;
            }
            qe = !0, a in e ? e[a] = l : l === !0 ? e.setAttribute(a, "") : xr(e, a, l);
          }
        return;
    }
    qe = !0;
  }
  function $t(e, t, a) {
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
        je("error", e), je("load", e);
        var l = !1, s = !1, u;
        for (u in a)
          if (a.hasOwnProperty(u)) {
            var p = a[u];
            if (p != null)
              switch (u) {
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
                  Ze(e, t, u, p, a, null);
              }
          }
        s && Ze(e, t, "srcSet", a.srcSet, a, null), l && Ze(e, t, "src", a.src, a, null);
        return;
      case "input":
        je("invalid", e);
        var A = u = p = s = null, M = null, H = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var X = a[l];
            if (X != null)
              switch (l) {
                case "name":
                  s = X;
                  break;
                case "type":
                  p = X;
                  break;
                case "checked":
                  M = X;
                  break;
                case "defaultChecked":
                  H = X;
                  break;
                case "value":
                  u = X;
                  break;
                case "defaultValue":
                  A = X;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (X != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Ze(e, t, l, X, a, null);
              }
          }
        Jd(
          e,
          u,
          A,
          M,
          H,
          p,
          s,
          !1
        );
        return;
      case "select":
        je("invalid", e), l = p = u = null;
        for (s in a)
          if (a.hasOwnProperty(s) && (A = a[s], A != null))
            switch (s) {
              case "value":
                u = A;
                break;
              case "defaultValue":
                p = A;
                break;
              case "multiple":
                l = A;
              default:
                Ze(e, t, s, A, a, null);
            }
        t = u, a = p, e.multiple = !!l, t != null ? Zl(e, !!l, t, !1) : a != null && Zl(e, !!l, a, !0);
        return;
      case "textarea":
        je("invalid", e), u = s = l = null;
        for (p in a)
          if (a.hasOwnProperty(p) && (A = a[p], A != null))
            switch (p) {
              case "value":
                l = A;
                break;
              case "defaultValue":
                s = A;
                break;
              case "children":
                u = A;
                break;
              case "dangerouslySetInnerHTML":
                if (A != null) throw Error(r(91));
                break;
              default:
                Ze(e, t, p, A, a, null);
            }
        em(e, l, s, u);
        return;
      case "option":
        for (M in a)
          if (a.hasOwnProperty(M) && (l = a[M], l != null))
            switch (M) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Ze(e, t, M, l, a, null);
            }
        return;
      case "dialog":
        je("beforetoggle", e), je("toggle", e), je("cancel", e), je("close", e);
        break;
      case "iframe":
      case "object":
        je("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < wo.length; l++)
          je(wo[l], e);
        break;
      case "image":
        je("error", e), je("load", e);
        break;
      case "details":
        je("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        je("error", e), je("load", e);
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
        for (H in a)
          if (a.hasOwnProperty(H) && (l = a[H], l != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Ze(e, t, H, l, a, null);
            }
        return;
      default:
        if (Cu(t)) {
          for (X in a)
            a.hasOwnProperty(X) && (l = a[X], l !== void 0 && Ef(
              e,
              t,
              X,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (A in a)
      a.hasOwnProperty(A) && (l = a[A], l != null && Ze(e, t, A, l, a, null));
  }
  var Pb = {};
  function qb(e, t, a, l) {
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
        var s = null, u = null, p = null, A = null, M = null, H = null, X = null;
        for (V in a) {
          var W = a[V];
          if (a.hasOwnProperty(V) && W != null)
            switch (V) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                M = W;
              default:
                l.hasOwnProperty(V) || Ze(e, t, V, null, l, W);
            }
        }
        for (var L in l) {
          var V = l[L];
          if (W = a[L], l.hasOwnProperty(L) && (V != null || W != null))
            switch (L) {
              case "type":
                V !== W && (qe = !0), u = V;
                break;
              case "name":
                V !== W && (qe = !0), s = V;
                break;
              case "checked":
                V !== W && (qe = !0), H = V;
                break;
              case "defaultChecked":
                V !== W && (qe = !0), X = V;
                break;
              case "value":
                V !== W && (qe = !0), p = V;
                break;
              case "defaultValue":
                V !== W && (qe = !0), A = V;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (V != null)
                  throw Error(r(137, t));
                break;
              default:
                V !== W && Ze(
                  e,
                  t,
                  L,
                  V,
                  l,
                  W
                );
            }
        }
        Au(
          e,
          p,
          A,
          M,
          H,
          X,
          u,
          s
        );
        return;
      case "select":
        V = p = A = L = null;
        for (u in a)
          if (M = a[u], a.hasOwnProperty(u) && M != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                V = M;
              default:
                l.hasOwnProperty(u) || Ze(
                  e,
                  t,
                  u,
                  null,
                  l,
                  M
                );
            }
        for (s in l)
          if (u = l[s], M = a[s], l.hasOwnProperty(s) && (u != null || M != null))
            switch (s) {
              case "value":
                u !== M && (qe = !0), L = u;
                break;
              case "defaultValue":
                u !== M && (qe = !0), A = u;
                break;
              case "multiple":
                u !== M && (qe = !0), p = u;
              default:
                u !== M && Ze(
                  e,
                  t,
                  s,
                  u,
                  l,
                  M
                );
            }
        t = A, a = p, l = V, L != null ? Zl(e, !!a, L, !1) : !!l != !!a && (t != null ? Zl(e, !!a, t, !0) : Zl(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        V = L = null;
        for (A in a)
          if (s = a[A], a.hasOwnProperty(A) && s != null && !l.hasOwnProperty(A))
            switch (A) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ze(e, t, A, null, l, s);
            }
        for (p in l)
          if (s = l[p], u = a[p], l.hasOwnProperty(p) && (s != null || u != null))
            switch (p) {
              case "value":
                s !== u && (qe = !0), L = s;
                break;
              case "defaultValue":
                s !== u && (qe = !0), V = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(r(91));
                break;
              default:
                s !== u && Ze(e, t, p, s, l, u);
            }
        Wd(e, L, V);
        return;
      case "option":
        for (var ge in a)
          if (L = a[ge], a.hasOwnProperty(ge) && L != null && !l.hasOwnProperty(ge))
            switch (ge) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ze(
                  e,
                  t,
                  ge,
                  null,
                  l,
                  L
                );
            }
        for (M in l)
          if (L = l[M], V = a[M], l.hasOwnProperty(M) && L !== V && (L != null || V != null))
            switch (M) {
              case "selected":
                L !== V && (qe = !0), e.selected = L && typeof L != "function" && typeof L != "symbol";
                break;
              default:
                Ze(
                  e,
                  t,
                  M,
                  L,
                  l,
                  V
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
        for (var xe in a)
          L = a[xe], a.hasOwnProperty(xe) && L != null && !l.hasOwnProperty(xe) && Ze(e, t, xe, null, l, L);
        for (H in l)
          if (L = l[H], V = a[H], l.hasOwnProperty(H) && L !== V && (L != null || V != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (L != null)
                  throw Error(r(137, t));
                break;
              default:
                Ze(
                  e,
                  t,
                  H,
                  L,
                  l,
                  V
                );
            }
        return;
      default:
        if (Cu(t)) {
          for (var De in a)
            L = a[De], a.hasOwnProperty(De) && L !== void 0 && !l.hasOwnProperty(De) && Ef(
              e,
              t,
              De,
              void 0,
              l,
              L
            );
          for (X in l)
            L = l[X], V = a[X], !l.hasOwnProperty(X) || L === V || L === void 0 && V === void 0 || Ef(
              e,
              t,
              X,
              L,
              l,
              V
            );
          return;
        }
    }
    for (var B in a)
      L = a[B], a.hasOwnProperty(B) && L != null && !l.hasOwnProperty(B) && Ze(e, t, B, null, l, L);
    for (W in l)
      L = l[W], V = a[W], !l.hasOwnProperty(W) || L === V || L == null && V == null || Ze(e, t, W, L, l, V);
  }
  function sp(e) {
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
  function Vb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var s = a[l], u = s.transferSize, p = s.initiatorType, A = s.duration;
        if (u && A && sp(p)) {
          for (p = 0, A = s.responseEnd, l += 1; l < a.length; l++) {
            var M = a[l], H = M.startTime;
            if (H > A) break;
            var X = M.transferSize, W = M.initiatorType;
            X && sp(W) && (M = M.responseEnd, p += X * (M < A ? 1 : (A - H) / (M - H)));
          }
          if (--l, t += 8 * (u + p) / (s.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Cf = null, Nf = null;
  function jo(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function up(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function cp(e, t) {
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
  function fp(e, t, a, l) {
    return a = jo(
      a
    ).createElement(e), a[tt] = l, a[Gt] = t, $t(a, e, t), ot(a), a;
  }
  function Tf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Mf = null;
  function Gb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Mf ? !1 : (Mf = e, !0) : (Mf = null, !1);
  }
  var kf = typeof setTimeout == "function" ? setTimeout : void 0, Yb = typeof clearTimeout == "function" ? clearTimeout : void 0, dp = typeof Promise == "function" ? Promise : void 0, mp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : kf, Xb = typeof queueMicrotask == "function" ? queueMicrotask : typeof dp < "u" ? function(e) {
    return dp.resolve(null).then(e).catch(Fb);
  } : kf;
  function Fb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function tl(e) {
    return e === "head";
  }
  function gp(e, t) {
    var a = t, l = 0;
    do {
      var s = a.nextSibling;
      if (e.removeChild(a), s && s.nodeType === 8)
        if (a = s.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(s), Ui(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          $f(
            e.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = e.ownerDocument.head, $f(a);
          for (var u = a.firstChild; u; ) {
            var p = u.nextSibling, A = u.nodeName;
            u[Yt] || A === "SCRIPT" || A === "STYLE" || A === "LINK" && u.rel.toLowerCase() === "stylesheet" || a.removeChild(u), u = p;
          }
        } else
          a === "body" && $f(e.ownerDocument.body);
      a = s;
    } while (a);
    Ui(t);
  }
  function hp(e, t) {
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
  function pp(e, t, a) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, a != null && (e.style.viewTransitionClass = a), a = getComputedStyle(e), a.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var l = 1;
      else
        for (var s = l = 0; s < t.length; s++) {
          var u = t[s];
          0 < u.width && 0 < u.height && l++;
        }
      l === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + a.paddingTop, e.marginBottom = "-" + a.paddingBottom);
    }
  }
  function vp(e, t) {
    e = e.style, t = t.style;
    var a = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (a = t.display, e.display = a == null || typeof a == "boolean" ? "" : a, a = t.margin, a != null ? e.margin = a : (a = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = a == null || typeof a == "boolean" ? "" : a, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Kb(e, t, a) {
    return a = a.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= a.innerHeight && e.left <= a.innerWidth
    };
  }
  function Df(e) {
    var t = e.getBoundingClientRect(), a = getComputedStyle(e);
    return Kb(t, a, e);
  }
  function Qb(e) {
    return e.documentElement.clientHeight;
  }
  function Zb(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Jb(e, t, a, l, s, u, p, A, M) {
    var H = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var X = H.startViewTransition({
        update: function() {
          var L = H.defaultView, V = L.navigation && L.navigation.transition, ge = H.fonts.status;
          l();
          var xe = [];
          if (ge === "loaded" && (Qb(H), H.fonts.status === "loading" && xe.push(H.fonts.ready)), ge = xe.length, e !== null)
            for (var De = e.suspenseyImages, B = 0, U = 0; U < De.length; U++) {
              var P = De[U];
              if (!P.complete) {
                var J = P.getBoundingClientRect();
                if (0 < J.bottom && 0 < J.right && J.top < L.innerHeight && J.left < L.innerWidth) {
                  if (B += Lp(P), B > Os) {
                    xe.length = ge;
                    break;
                  }
                  P = new Promise(
                    Zb.bind(P)
                  ), xe.push(P);
                }
              }
            }
          if (0 < xe.length)
            return L = Promise.race([
              Promise.all(xe),
              new Promise(function(pe) {
                return setTimeout(pe, 500);
              })
            ]).then(s, s), (V ? Promise.allSettled([V.finished, L]) : L).then(u, u);
          if (s(), V)
            return V.finished.then(
              u,
              u
            );
          u();
        },
        types: a
      });
      H.__reactViewTransition = X;
      var W = [];
      return X.ready.then(
        function() {
          for (var L = H.documentElement.getAnimations({
            subtree: !0
          }), V = 0; V < L.length; V++) {
            var ge = L[V], xe = ge.effect, De = xe.pseudoElement;
            if (De != null && De.startsWith("::view-transition")) {
              W.push(ge), ge = xe.getKeyframes();
              for (var B = De = void 0, U = !0, P = 0; P < ge.length; P++) {
                var J = ge[P], pe = J.width;
                if (De === void 0) De = pe;
                else if (De !== pe) {
                  U = !1;
                  break;
                }
                if (pe = J.height, B === void 0) B = pe;
                else if (B !== pe) {
                  U = !1;
                  break;
                }
                delete J.width, delete J.height, J.transform === "none" && delete J.transform;
              }
              U && De !== void 0 && B !== void 0 && (xe.setKeyframes(ge), U = getComputedStyle(
                xe.target,
                xe.pseudoElement
              ), U.width !== De || U.height !== B) && (U = ge[0], U.width = De, U.height = B, U = ge[ge.length - 1], U.width = De, U.height = B, xe.setKeyframes(ge));
            }
          }
          p();
        },
        function(L) {
          H.__reactViewTransition === X && (H.__reactViewTransition = null);
          try {
            if (typeof L == "object" && L !== null)
              switch (L.name) {
                case "InvalidStateError":
                  (L.message === "View transition was skipped because document visibility state is hidden." || L.message === "Skipping view transition because document visibility state has become hidden." || L.message === "Skipping view transition because viewport size changed." || L.message === "Transition was aborted because of invalid state") && (L = null);
              }
            L !== null && M(L);
          } finally {
            l(), s(), p();
          }
        }
      ), X.finished.finally(function() {
        for (var L = 0; L < W.length; L++)
          W[L].cancel();
        H.__reactViewTransition === X && (H.__reactViewTransition = null), A();
      }), X;
    } catch {
      return l(), s(), p(), null;
    }
  }
  function Il(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Il.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : D({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Il.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, a = e.getAnimations({ subtree: !0 }), l = [], s = 0; s < a.length; s++) {
      var u = a[s].effect;
      u !== null && u.target === e && u.pseudoElement === t && l.push(a[s]);
    }
    return l;
  }, Il.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function yp(e) {
    return {
      name: e,
      group: new Il("group", e),
      imagePair: new Il("image-pair", e),
      old: new Il("old", e),
      new: new Il("new", e)
    };
  }
  function bn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  bn.prototype.addEventListener = function(e, t, a) {
    var l = null, s = null;
    if (!(a != null && typeof a != "boolean" && (l = a.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (xp(u, e, t, a) === -1) {
        var p = this, A = t;
        a != null && typeof a != "boolean" && a.once === !0 && (A = function(M) {
          p.removeEventListener(
            e,
            t,
            a
          ), typeof t == "function" ? t.call(this, M) : t.handleEvent(M);
        }), l !== null && (s = p.removeEventListener.bind(
          p,
          e,
          t,
          a
        ), l.addEventListener("abort", s, { once: !0 }), s = l.removeEventListener.bind(l, "abort", s)), l = ki(a), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: a,
          attachedListener: A,
          cleanup: s
        }), y(
          this._fragmentFiber.child,
          !1,
          Wb,
          e,
          A,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function Wb(e, t, a, l) {
    return k(e).addEventListener(
      t,
      a,
      l
    ), !1;
  }
  bn.prototype.removeEventListener = function(e, t, a) {
    var l = this._eventListeners;
    if (l !== null && (t = xp(
      l,
      e,
      t,
      a
    ), t !== -1)) {
      var s = l[t];
      a = s.attachedListener;
      var u = s.cleanup;
      s = ki(s.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        ex,
        e,
        a,
        s
      ), l.splice(t, 1), u !== null && u();
    }
  };
  function ex(e, t, a, l) {
    return k(e).removeEventListener(
      t,
      a,
      l
    ), !1;
  }
  function ki(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function bp(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function xp(e, t, a, l) {
    if (e.length === 0) return -1;
    l = bp(l);
    for (var s = 0; s < e.length; s++) {
      var u = e[s];
      if (u.type === t && u.listener === a && bp(u.optionsOrUseCapture) === l)
        return s;
    }
    return -1;
  }
  bn.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = k(t);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !e.bubbles) {
      var l = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (a)
        for (var s = 0; s < a.length; s++) {
          var u = a[s];
          l.addEventListener(
            u.type,
            u.attachedListener,
            ki(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(l), e = l.dispatchEvent(e), a)
        for (s = 0; s < a.length; s++)
          u = a[s], l.removeEventListener(
            u.type,
            u.attachedListener,
            ki(u.optionsOrUseCapture)
          );
      return t.removeChild(l), e;
    }
    return t.dispatchEvent(e);
  }, bn.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      Sp,
      e,
      void 0,
      void 0
    );
  };
  function Sp(e, t) {
    return e.tag === 6 ? !1 : (e = k(e), dx(e, t));
  }
  bn.prototype.focusLast = function(e) {
    var t = [];
    y(
      this._fragmentFiber.child,
      !0,
      Of,
      t,
      void 0,
      void 0
    );
    for (var a = t.length - 1; 0 <= a && !Sp(t[a], e); a--) ;
  };
  function Of(e, t) {
    return t.push(e), !1;
  }
  bn.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = k(e), e = jo(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      tx,
      e,
      void 0,
      void 0
    ));
  };
  function tx(e, t) {
    return e.tag === 6 ? !1 : (e = k(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  bn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      nx,
      e,
      void 0,
      void 0
    );
  };
  function nx(e, t) {
    return e.tag === 6 || (e = k(e), t.observe(e)), !1;
  }
  bn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), y(
        this._fragmentFiber.child,
        !1,
        ax,
        e,
        void 0,
        void 0
      );
      for (var a = t = 0; a < $n.length; a++) {
        var l = $n[a];
        l.fragmentInstance === this && l.observer === e ? e.unobserve(l.instance) : $n[t++] = l;
      }
      $n.length = t;
    }
  };
  function ax(e, t) {
    return e.tag === 6 || (e = k(e), t.unobserve(e)), !1;
  }
  var $n = [], wf = !1;
  function lx(e, t, a) {
    $n.push({
      fragmentInstance: e,
      observer: t,
      instance: a
    }), wf || (wf = !0, mx(function() {
      wf = !1;
      var l = $n;
      $n = [];
      for (var s = 0; s < l.length; s++) {
        var u = l[s];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  bn.prototype.getClientRects = function() {
    var e = [];
    return y(
      this._fragmentFiber.child,
      !1,
      ix,
      e,
      void 0,
      void 0
    ), e;
  };
  function ix(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var a = e.ownerDocument.createRange();
      a.selectNodeContents(e), t.push.apply(t, a.getClientRects());
    } else
      e = k(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  bn.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : k(t).getRootNode(e);
  }, bn.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    y(
      this._fragmentFiber.child,
      !1,
      Of,
      a,
      void 0,
      void 0
    );
    var l = k(t);
    if (a.length === 0) {
      if (a = l, _(this._fragmentFiber)) {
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
      return a === e ? s = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = N(t)[1], a === null ? s = Node.DOCUMENT_POSITION_PRECEDING : (e = k(a).compareDocumentPosition(
        e
      ), s = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), s |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = k(a[0]), s = k(a[a.length - 1]);
    var u = _(this._fragmentFiber) ? t.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var p = t.compareDocumentPosition(e), A = s.compareDocumentPosition(e), M = p & Node.DOCUMENT_POSITION_CONTAINED_BY || A & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return A = l && u && p & Node.DOCUMENT_POSITION_FOLLOWING && A & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || u && s === e || M || A ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !u && s === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : p, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || ox(
      t,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function ox(e, t, a, l, s) {
    var u = Gn(s);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!u)
        e: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === t || u.alternate === t)) {
              a = !0;
              break e;
            }
            u = u.return;
          }
          a = !1;
        }
      return a;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = s.ownerDocument, s === u || s === u.documentElement || s === u.body;
      e: {
        for (u = t, t = b(t); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== t && u.alternate !== t)) {
            u = !0;
            break e;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === a) && (t = R(
      a,
      u,
      j
    ), t === null ? t = !1 : (y(
      t,
      !0,
      C,
      u,
      a
    ), u = K, K = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === l) && (t = R(
      l,
      u,
      j
    ), t === null ? t = !1 : (y(
      t,
      !0,
      O,
      u,
      l
    ), u = K, E = K = null, t = u !== null)), t) : !1;
  }
  function _p(e, t) {
    var a = e.ownerDocument.createRange();
    a.selectNodeContents(e), e = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  bn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    y(
      this._fragmentFiber.child,
      !1,
      Of,
      t,
      void 0,
      void 0
    );
    var a = e !== !1;
    if (t.length === 0) {
      var l = N(
        this._fragmentFiber
      );
      if (l = a ? l[1] || l[0] || b(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        e = k(l), _p(e, a);
        return;
      }
      if (l = k(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = a ? t.length - 1 : 0; l !== (a ? -1 : t.length); ) {
      var s = t[l];
      s.tag === 6 ? (s = k(s), _p(s, a)) : k(s).scrollIntoView(e), l += a ? -1 : 1;
    }
  };
  function rx(e, t) {
    return e = k(e), Ap(e, t), !1;
  }
  function Ap(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Ep(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = a[l];
        e.addEventListener(
          s.type,
          s.attachedListener,
          ki(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(u) {
      for (var p = 0, A = 0; A < $n.length; A++) {
        var M = $n[A];
        (M.fragmentInstance !== t || M.observer !== u || M.instance !== e) && ($n[p++] = M);
      }
      $n.length = p, u.observe(e);
    }), Ap(e, t));
  }
  function sx(e, t) {
    var a = t._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var s = a[l];
        e.removeEventListener(
          s.type,
          s.attachedListener,
          ki(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (a = t._observers, a !== null && a.forEach(function(u) {
      typeof u.rootMargin == "string" ? lx(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Rf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Rf(a), xl(a);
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
  function ux(e, t, a, l) {
    for (; e.nodeType === 1; ) {
      var s = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (l) {
        if (!e[Yt])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== s.rel || e.getAttribute("href") !== (s.href == null || s.href === "" ? null : s.href) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin) || e.getAttribute("title") !== (s.title == null ? null : s.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (s.src == null ? null : s.src) || e.getAttribute("type") !== (s.type == null ? null : s.type) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = kn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function cx(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = kn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Cp(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = kn(e.nextSibling), e === null)) return null;
    return e;
  }
  function jf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Uf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function fx(e, t) {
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
  function kn(e) {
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
  var zf = null;
  function Np(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return kn(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Tp(e) {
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
  function dx(e, t) {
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
  function mx(e) {
    mp(function() {
      mp(function(t) {
        return e(t);
      });
    });
  }
  function Mp(e, t, a) {
    switch (t = jo(a), e) {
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
  function kp(e, t, a) {
    for (var l in a) {
      var s = a[l];
      a.hasOwnProperty(l) && s != null && Ze(e, t, l, null, Pb, s);
    }
    a.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Yn && (e.onclick = null), xl(e);
  }
  function $f(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    xl(e);
  }
  var Dn = /* @__PURE__ */ new Map(), Dp = /* @__PURE__ */ new Set();
  function Uo(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Sa = ve.d;
  ve.d = {
    f: gx,
    r: hx,
    D: px,
    C: vx,
    L: yx,
    m: bx,
    X: Sx,
    S: xx,
    M: _x
  };
  function gx() {
    var e = Sa.f(), t = _s();
    return e || t;
  }
  function hx(e) {
    var t = Ra(e);
    t !== null && t.tag === 5 && t.type === "form" ? wg(t) : Sa.r(e);
  }
  var Di = typeof document > "u" ? null : document;
  function Op(e, t, a) {
    var l = Di;
    if (l && typeof t == "string" && t) {
      var s = _n(t);
      s = 'link[rel="' + e + '"][href="' + s + '"]', typeof a == "string" && (s += '[crossorigin="' + a + '"]'), Dp.has(s) || (Dp.add(s), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(s) === null && (t = l.createElement("link"), $t(t, "link", e), ot(t), l.head.appendChild(t)));
    }
  }
  function px(e) {
    Sa.D(e), Op("dns-prefetch", e, null);
  }
  function vx(e, t) {
    Sa.C(e, t), Op("preconnect", e, t);
  }
  function yx(e, t, a) {
    Sa.L(e, t, a);
    var l = Di;
    if (l && e && t) {
      var s = 'link[rel="preload"][as="' + _n(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (s += '[imagesrcset="' + _n(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (s += '[imagesizes="' + _n(
        a.imageSizes
      ) + '"]')) : s += '[href="' + _n(e) + '"]';
      var u = s;
      switch (t) {
        case "style":
          u = Oi(e);
          break;
        case "script":
          u = wi(e);
      }
      if (!(Dn.has(u) || (e = D(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), Dn.set(u, e), l.querySelector(s) !== null || t === "style" && l.querySelector(zo(u)) || t === "script" && l.querySelector($o(u))))) {
        var p = l.createElement("link");
        $t(p, "link", e), t === "style" && (p[ra] = !0, p.onload = p.onerror = function() {
          Vd(p);
        }), ot(p), l.head.appendChild(p);
      }
    }
  }
  function bx(e, t) {
    Sa.m(e, t);
    var a = Di;
    if (a && e) {
      var l = t && typeof t.as == "string" ? t.as : "script", s = 'link[rel="modulepreload"][as="' + _n(l) + '"][href="' + _n(e) + '"]', u = s;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = wi(e);
      }
      if (!Dn.has(u) && (e = D({ rel: "modulepreload", href: e }, t), Dn.set(u, e), a.querySelector(s) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector($o(u)))
              return;
        }
        l = a.createElement("link"), $t(l, "link", e), ot(l), a.head.appendChild(l);
      }
    }
  }
  function xx(e, t, a) {
    Sa.S(e, t, a);
    var l = Di;
    if (l && e) {
      var s = Nt(l).hoistableStyles, u = Oi(e);
      t = t || "default";
      var p = s.get(u);
      if (!p) {
        var A = { loading: 0, preload: null };
        if (p = l.querySelector(
          zo(u)
        ))
          A.loading = 5;
        else {
          e = D(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = Dn.get(u)) && Lf(e, a);
          var M = p = l.createElement("link");
          ot(M), $t(M, "link", e), M._p = new Promise(function(H, X) {
            M.onload = H, M.onerror = X;
          }), M.addEventListener("load", function() {
            A.loading |= 1;
          }), M.addEventListener("error", function() {
            A.loading |= 2;
          }), A.loading |= 4, ks(p, t, l);
        }
        p = {
          type: "stylesheet",
          instance: p,
          count: 1,
          state: A
        }, s.set(u, p);
      }
    }
  }
  function Sx(e, t) {
    Sa.X(e, t);
    var a = Di;
    if (a && e) {
      var l = Nt(a).hoistableScripts, s = wi(e), u = l.get(s);
      u || (u = a.querySelector($o(s)), u || (e = D({ src: e, async: !0 }, t), (t = Dn.get(s)) && Bf(e, t), u = a.createElement("script"), ot(u), $t(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function _x(e, t) {
    Sa.M(e, t);
    var a = Di;
    if (a && e) {
      var l = Nt(a).hoistableScripts, s = wi(e), u = l.get(s);
      u || (u = a.querySelector($o(s)), u || (e = D({ src: e, async: !0, type: "module" }, t), (t = Dn.get(s)) && Bf(e, t), u = a.createElement("script"), ot(u), $t(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function wp(e, t, a, l) {
    var s = (s = Ft.current) ? Uo(s) : null;
    if (!s) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = Oi(a.href), t = Nt(
          s
        ).hoistableStyles, l = t.get(a), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = Oi(a.href);
          var u = Nt(
            s
          ).hoistableStyles, p = u.get(e);
          if (p || (s = s.ownerDocument || s, p = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, p), (u = s.querySelector(
            zo(e)
          )) ? u._p || (p.instance = u, p.state.loading = 5) : (u = Dn.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, Dn.set(e, u)), Ax(
            s,
            e,
            u,
            p.state
          ))), t && l === null)
            throw Error(r(528, ""));
          return p;
        }
        if (t && l !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (a = wi(a), t = Nt(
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
  function Oi(e) {
    return 'href="' + _n(e) + '"';
  }
  function zo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Rp(e) {
    return D({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Ax(e, t, a, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ra] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ra] = !0, t.onload = t.onerror = Vd.bind(null, t), $t(t, "link", a), ot(t), e.head.appendChild(t);
    l.preload = t, t.addEventListener("load", function() {
      return l.loading |= 1;
    }), t.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function wi(e) {
    return '[src="' + _n(e) + '"]';
  }
  function $o(e) {
    return "script[async]" + e;
  }
  function jp(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var l = e.querySelector(
            'style[data-href~="' + _n(a.href) + '"]'
          );
          if (l)
            return t.instance = l, ot(l), l;
          var s = D({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement(
            "style"
          ), ot(l), $t(l, "style", s), ks(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          s = Oi(a.href);
          var u = e.querySelector(
            zo(s)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, ot(u), u;
          l = Rp(a), (s = Dn.get(s)) && Lf(l, s), u = (e.ownerDocument || e).createElement("link"), ot(u);
          var p = u;
          return p._p = new Promise(function(A, M) {
            p.onload = A, p.onerror = M;
          }), $t(u, "link", l), t.state.loading |= 4, ks(u, a.precedence, e), t.instance = u;
        case "script":
          return u = wi(a.src), (s = e.querySelector(
            $o(u)
          )) ? (t.instance = s, ot(s), s) : (l = a, (s = Dn.get(u)) && (l = D({}, a), Bf(l, s)), e = e.ownerDocument || e, s = e.createElement("script"), ot(s), $t(s, "link", l), e.head.appendChild(s), t.instance = s);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, ks(l, a.precedence, e));
    return t.instance;
  }
  function ks(e, t, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), s = l.length ? l[l.length - 1] : null, u = s, p = 0; p < l.length; p++) {
      var A = l[p];
      if (A.dataset.precedence === t) u = A;
      else if (u !== s) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function Lf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Bf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ds = null;
  function Up(e, t, a) {
    if (Ds === null) {
      var l = /* @__PURE__ */ new Map(), s = Ds = /* @__PURE__ */ new Map();
      s.set(a, l);
    } else
      s = Ds, l = s.get(a), l || (l = /* @__PURE__ */ new Map(), s.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), s = 0; s < a.length; s++) {
      var u = a[s];
      if (!(u[Yt] || u[tt] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var p = u.getAttribute(t) || "";
        p = e + p;
        var A = l.get(p);
        A ? A.push(u) : l.set(p, [u]);
      }
    }
    return l;
  }
  function Hf(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Ex(e, t, a) {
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
  function zp(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function $p(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Lp(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Bp(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Lp(t), e.suspenseyImages.push(t)), e = Tx.bind(e), t.decode().then(e, e));
  }
  function Cx(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var s = Oi(l.href), u = t.querySelector(
          zo(s)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Lo.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = u, ot(u);
          return;
        }
        u = t.ownerDocument || t, l = Rp(l), (s = Dn.get(s)) && Lf(l, s), u = u.createElement("link"), ot(u);
        var p = u;
        p._p = new Promise(function(A, M) {
          p.onload = A, p.onerror = M;
        }), $t(u, "link", l), a.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Lo.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var Os = 0;
  function Nx(e, t) {
    return e.stylesheets && e.count === 0 && Rs(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && Rs(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Os === 0 && (Os = 62500 * Vb());
      var s = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Rs(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Os ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(l), clearTimeout(s);
      };
    } : null;
  }
  function Hp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Rs(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Lo() {
    this.count--, Hp(this);
  }
  function Tx() {
    this.imgCount--, Hp(this);
  }
  var ws = null;
  function Rs(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, ws = /* @__PURE__ */ new Map(), t.forEach(Mx, e), ws = null, Lo.call(e));
  }
  function Mx(e, t) {
    if (!(t.state.loading & 4)) {
      var a = ws.get(e);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), ws.set(e, a);
        for (var s = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < s.length; u++) {
          var p = s[u];
          (p.nodeName === "LINK" || p.getAttribute("media") !== "not all") && (a.set(p.dataset.precedence, p), l = p);
        }
        l && a.set(null, l);
      }
      s = t.instance, p = s.getAttribute("data-precedence"), u = a.get(p) || l, u === l && a.set(null, s), a.set(p, s), this.count++, l = Lo.bind(this), s.addEventListener("load", l), s.addEventListener("error", l), u ? u.parentNode.insertBefore(s, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(s, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Ri = {
    $$typeof: ae,
    Provider: null,
    Consumer: null,
    _currentValue: Ne,
    _currentValue2: Ne,
    _threadCount: 0
  };
  function kx(e, t, a, l, s, u, p, A, M) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = $(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $(0), this.hiddenUpdates = $(null), this.identifierPrefix = l, this.onUncaughtError = s, this.onCaughtError = u, this.onRecoverableError = p, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = M, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ip(e, t, a, l, s, u, p, A, M, H, X, W) {
    return e = new kx(
      e,
      t,
      a,
      p,
      M,
      H,
      X,
      W,
      A
    ), t = 1, u === !0 && (t |= 24), u = ln(3, null, null, t), e.current = u, u.stateNode = e, t = ec(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, lc(u), e;
  }
  function Pp(e) {
    return e ? (e = ii, e) : ii;
  }
  function qp(e, t, a, l, s, u) {
    s = Pp(s), l.context === null ? l.context = s : l.pendingContext = s, l = qa(t), l.payload = { element: a }, u = u === void 0 ? null : u, u !== null && (l.callback = u), a = Va(e, l, t), a !== null && (un(a, e, t), ho(a, e, t));
  }
  function Vp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function If(e, t) {
    Vp(e, t), (e = e.alternate) && Vp(e, t);
  }
  function Gp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = El(e, 67108864);
      t !== null && un(t, e, 67108864), If(e, 67108864);
    }
  }
  function Yp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = yn();
      t = Ie(t);
      var a = El(e, t);
      a !== null && un(a, e, t), If(e, t);
    }
  }
  var ji = !0;
  function Dx(e, t, a, l) {
    var s = fe.T;
    fe.T = null;
    var u = ve.p;
    try {
      ve.p = 2, Pf(e, t, a, l);
    } finally {
      ve.p = u, fe.T = s;
    }
  }
  function Ox(e, t, a, l) {
    var s = fe.T;
    fe.T = null;
    var u = ve.p;
    try {
      ve.p = 8, Pf(e, t, a, l);
    } finally {
      ve.p = u, fe.T = s;
    }
  }
  function Pf(e, t, a, l) {
    if (ji) {
      var s = qf(l);
      if (s === null)
        Af(
          e,
          t,
          l,
          js,
          a
        ), Fp(e, l);
      else if (Rx(
        s,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (Fp(e, l), t & 4 && -1 < wx.indexOf(e)) {
        for (; s !== null; ) {
          var u = Ra(s);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var p = Da(u.pendingLanes);
                  if (p !== 0) {
                    var A = u;
                    for (A.pendingLanes |= 2, A.entangledLanes |= 2; p; ) {
                      var M = 1 << 31 - Vt(p);
                      A.entanglements[1] |= M, p &= ~M;
                    }
                    na(u), (Ge & 6) === 0 && (bs = qt() + 500, Oo(0));
                  }
                }
                break;
              case 31:
              case 13:
                A = El(u, 2), A !== null && un(A, u, 2), _s(), If(u, 2);
            }
          if (u = qf(l), u === null && Af(
            e,
            t,
            l,
            js,
            a
          ), u === s) break;
          s = u;
        }
        s !== null && l.stopPropagation();
      } else
        Af(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function qf(e) {
    return e = Tu(e), Vf(e);
  }
  var js = null;
  function Vf(e) {
    if (js = null, e = Gn(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = d(t), e !== null) return e;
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
    return js = e, null;
  }
  function Xp(e) {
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
        switch (dr()) {
          case Xi:
            return 2;
          case Fi:
            return 8;
          case pl:
          case mr:
            return 32;
          case Ki:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Gf = !1, nl = null, al = null, ll = null, Bo = /* @__PURE__ */ new Map(), Ho = /* @__PURE__ */ new Map(), il = [], wx = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Fp(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        nl = null;
        break;
      case "dragenter":
      case "dragleave":
        al = null;
        break;
      case "mouseover":
      case "mouseout":
        ll = null;
        break;
      case "pointerover":
      case "pointerout":
        Bo.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ho.delete(t.pointerId);
    }
  }
  function Io(e, t, a, l, s, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [s]
    }, t !== null && (t = Ra(t), t !== null && Gp(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function Rx(e, t, a, l, s) {
    switch (t) {
      case "focusin":
        return nl = Io(
          nl,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "dragenter":
        return al = Io(
          al,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "mouseover":
        return ll = Io(
          ll,
          e,
          t,
          a,
          l,
          s
        ), !0;
      case "pointerover":
        var u = s.pointerId;
        return Bo.set(
          u,
          Io(
            Bo.get(u) || null,
            e,
            t,
            a,
            l,
            s
          )
        ), !0;
      case "gotpointercapture":
        return u = s.pointerId, Ho.set(
          u,
          Io(
            Ho.get(u) || null,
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
  function Kp(e) {
    var t = Gn(e.target);
    if (t !== null) {
      var a = f(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = d(a), t !== null) {
            e.blockedOn = t, Sn(e.priority, function() {
              Yp(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(a), t !== null) {
            e.blockedOn = t, Sn(e.priority, function() {
              Yp(a);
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
  function Us(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = qf(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        Nu = l, a.target.dispatchEvent(l), Nu = null;
      } else
        return t = Ra(a), t !== null && Gp(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Qp(e, t, a) {
    Us(e) && a.delete(t);
  }
  function jx() {
    Gf = !1, nl !== null && Us(nl) && (nl = null), al !== null && Us(al) && (al = null), ll !== null && Us(ll) && (ll = null), Bo.forEach(Qp), Ho.forEach(Qp);
  }
  function zs(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Gf || (Gf = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      jx
    )));
  }
  var $s = null;
  function Zp(e) {
    $s !== e && ($s = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        $s === e && ($s = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], s = e[t + 2];
          if (typeof l != "function") {
            if (Vf(l || a) === null)
              continue;
            break;
          }
          var u = Ra(a);
          u !== null && (e.splice(t, 3), t -= 3, Cc(
            u,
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
  function Ui(e) {
    function t(M) {
      return zs(M, e);
    }
    nl !== null && zs(nl, e), al !== null && zs(al, e), ll !== null && zs(ll, e), Bo.forEach(t), Ho.forEach(t);
    for (var a = 0; a < il.length; a++) {
      var l = il[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < il.length && (a = il[0], a.blockedOn === null); )
      Kp(a), a.blockedOn === null && il.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var s = a[l], u = a[l + 1], p = s[Gt] || null;
        if (typeof u == "function")
          p || Zp(a);
        else if (p) {
          var A = null;
          if (u && u.hasAttribute("formAction")) {
            if (s = u, p = u[Gt] || null)
              A = p.formAction;
            else if (Vf(s) !== null) continue;
          } else A = p.action;
          typeof A == "function" ? a[l + 1] = A : (a.splice(l, 3), l -= 3), Zp(a);
        }
      }
  }
  function Jp() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(p) {
            return s = p;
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
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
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
  function Yf(e) {
    this._internalRoot = e;
  }
  Ls.prototype.render = Yf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var a = t.current, l = yn();
    qp(a, l, e, t, null, null);
  }, Ls.prototype.unmount = Yf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      qp(e.current, 2, null, e, null, null), _s(), t[wa] = null;
    }
  };
  function Ls(e) {
    this._internalRoot = e;
  }
  Ls.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = yt();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < il.length && t !== 0 && t < il[a].priority; a++) ;
      il.splice(a, 0, e), a === 0 && Kp(e);
    }
  };
  var Wp = i.version;
  if (Wp !== "19.3.1")
    throw Error(
      r(
        527,
        Wp,
        "19.3.1"
      )
    );
  ve.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = h(t), e = e !== null ? v(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Ux = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: fe,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Bs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Bs.isDisabled && Bs.supportsFiber)
      try {
        vl = Bs.inject(
          Ux
        ), vt = Bs;
      } catch {
      }
  }
  return Ko.createRoot = function(e, t) {
    if (!c(e)) throw Error(r(299));
    var a = !1, l = "", s = Pg, u = qg, p = Vg;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (s = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (p = t.onRecoverableError)), t = Ip(
      e,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      s,
      u,
      p,
      Jp
    ), e[wa] = t.current, _f(e), new Yf(t);
  }, Ko.hydrateRoot = function(e, t, a) {
    if (!c(e)) throw Error(r(299));
    var l = !1, s = "", u = Pg, p = qg, A = Vg, M = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (s = a.identifierPrefix), a.onUncaughtError !== void 0 && (u = a.onUncaughtError), a.onCaughtError !== void 0 && (p = a.onCaughtError), a.onRecoverableError !== void 0 && (A = a.onRecoverableError), a.formState !== void 0 && (M = a.formState)), t = Ip(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      s,
      M,
      u,
      p,
      A,
      Jp
    ), t.context = Pp(null), a = t.current, l = yn(), l = Ie(l), s = qa(l), s.callback = null, Va(a, s, l), a = l, t.current.lanes = a, Y(t, a), na(t), e[wa] = t.current, _f(e), new Ls(t);
  }, Ko.version = "19.3.1", Ko;
}
var qv;
function xC() {
  if (qv) return id.exports;
  qv = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), id.exports = bC(), id.exports;
}
var F0 = xC();
const SC = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-ok: #2ebd85;--mvu-warn: #f0b90b;--mvu-err: #f6465d;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:52px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px #00000059}.mvu-fab-dot{width:8px;height:8px;border-radius:50%;background:var(--mvu-ok);flex-shrink:0}.mvu-fab-dot-warn{background:var(--mvu-warn)}.mvu-fab-dot-err{background:var(--mvu-err)}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}.mvu-title-row{display:flex;align-items:center;gap:6px;min-width:0}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:11px;line-height:15px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-header-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}.mvu-btn{min-width:44px;min-height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-sm{min-width:36px;min-height:30px;padding:0 8px;font-size:12px;border-radius:8px}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-btn-danger{background:#f6465d29;border-color:var(--mvu-err);color:#ff99a8}.mvu-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;line-height:16px;font-weight:600;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);white-space:nowrap}.mvu-pill-neutral,.mvu-pill-info{border-color:var(--mvu-accent);color:#b7cdff}.mvu-pill-positive{border-color:var(--mvu-ok);color:#8ce9c3}.mvu-pill-warning{border-color:var(--mvu-warn);color:#fde18c}.mvu-pill-critical{border-color:var(--mvu-err);color:#ff99a8}.mvu-stage{padding:8px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);display:flex;flex-direction:column;gap:6px}.mvu-stage-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.mvu-stage-label{font-size:11px;font-weight:700;letter-spacing:.4px;color:var(--mvu-muted);text-transform:uppercase}.mvu-stage-chips{display:flex;flex-wrap:wrap;gap:5px}.mvu-chip{padding:3px 8px;border-radius:6px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);font-size:12px;line-height:16px;color:var(--mvu-text)}.mvu-cue-row{display:flex;flex-wrap:wrap;gap:5px}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-fold-bar{display:flex;justify-content:center}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:21px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-user{border-color:#5b8cff73;background:#1a2238}.mvu-card-failed{border-color:var(--mvu-err)}.mvu-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--mvu-muted);margin-bottom:6px}.mvu-md{display:flex;flex-direction:column;gap:6px}.mvu-md-p{margin:0}.mvu-md-h1,.mvu-md-h2,.mvu-md-h3{margin:2px 0;font-weight:700;color:var(--mvu-text)}.mvu-md-h1{font-size:16px}.mvu-md-h2{font-size:15px}.mvu-md-h3{font-size:14px}.mvu-md-quote{margin:0;padding:4px 10px;border-left:3px solid var(--mvu-accent);background:#5b8cff14;color:var(--mvu-muted)}.mvu-md-list{margin:0;padding-left:18px}.mvu-md-code{padding:1px 4px;border-radius:4px;background:var(--mvu-bg);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.mvu-md-pre{margin:0;padding:8px;border-radius:8px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:17px}.mvu-md-link{color:#8ab0ff;text-decoration:underline}.mvu-composer{display:flex;align-items:flex-end;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}.mvu-drawer-backdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:20;background:#0000008c;display:flex;justify-content:flex-end}.mvu-drawer{width:min(320px,88vw);height:100%;background:var(--mvu-surface);border-left:1px solid var(--mvu-border);display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--mvu-border)}.mvu-drawer-title{margin:0;font-size:15px;font-weight:700}.mvu-drawer-body{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:14px}.mvu-drawer-section{display:flex;flex-direction:column;gap:8px}.mvu-drawer-heading{margin:0;font-size:12px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-drawer-empty{margin:0;font-size:13px;color:var(--mvu-muted)}.mvu-drawer-item{padding:8px 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-drawer-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-drawer-item-title{font-size:13px;font-weight:700}.mvu-drawer-item-text{font-size:12px;line-height:18px;color:var(--mvu-text);word-break:break-word}.mvu-drawer-meta{font-size:11px;color:var(--mvu-muted)}.mvu-diag-pre{margin:0;padding:6px;border-radius:6px;background:var(--mvu-surface);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:15px;white-space:pre-wrap;word-break:break-all;max-height:110px;overflow-y:auto}.mvu-toggle-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mvu-text);cursor:pointer}[data-mvu-theme=hd2d]{--mvu-bg: #050d08;--mvu-surface: #08150d;--mvu-surface-2: #0c1d13;--mvu-border: rgba(0, 255, 102, .32);--mvu-text: #f4fce8;--mvu-muted: #9ec4ac;--mvu-accent: #00ff66;--mvu-accent-text: #041208;--mvu-ok: #00ff66;--mvu-warn: #ffcc00;--mvu-err: #ff2e55;--mvu-gold: #ffcc00;--mvu-gold-hi: #ffe97d;--mvu-cyan: #38f2ff;--mvu-inset: #030805}[data-mvu-theme=cyber]{--mvu-bg: #050814;--mvu-surface: #0a1024;--mvu-surface-2: #0f1833;--mvu-border: rgba(56, 242, 255, .34);--mvu-text: #eef6ff;--mvu-muted: #94a3b8;--mvu-accent: #38f2ff;--mvu-accent-text: #050814;--mvu-ok: #38f2ff;--mvu-warn: #f472b6;--mvu-err: #fb7185;--mvu-gold: #f472b6;--mvu-gold-hi: #fbcfe8;--mvu-cyan: #60a5fa;--mvu-inset: #03050c}[data-mvu-theme=parchment]{--mvu-bg: #14100b;--mvu-surface: #1c160f;--mvu-surface-2: #241c13;--mvu-border: rgba(217, 119, 6, .38);--mvu-text: #f5efe6;--mvu-muted: #c2b29f;--mvu-accent: #d97706;--mvu-accent-text: #14100b;--mvu-ok: #d97706;--mvu-warn: #eab308;--mvu-err: #ef4444;--mvu-gold: #eab308;--mvu-gold-hi: #fef08a;--mvu-cyan: #38bdf8;--mvu-inset: #0d0a07}.mvu-touch-btn{min-width:44px;min-height:44px;padding:0 12px;touch-action:manipulation}.mvu-btn-compact{padding:0 10px;font-size:12px}.mvu-btn-warn{background:#f0b90b29;border-color:var(--mvu-warn);color:var(--mvu-gold-hi, #fde18c)}.mvu-btn:disabled{opacity:.48;cursor:not-allowed}.mvu-drawer-tabs{display:flex;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg)}.mvu-drawer-tab{flex:1 1 0;min-height:44px;border:none;border-bottom:2px solid transparent;background:transparent;color:var(--mvu-muted);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;padding:0 4px;touch-action:manipulation}.mvu-drawer-tab-active{color:var(--mvu-text);border-bottom-color:var(--mvu-accent);background:var(--mvu-surface)}.mvu-dpanel-stack{display:flex;flex-direction:column;gap:10px}.mvu-dpanel{border:1px solid var(--mvu-border);border-radius:10px;background:var(--mvu-bg);overflow:hidden}.mvu-dpanel-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:var(--mvu-surface-2);border-bottom:1px solid var(--mvu-border)}.mvu-dpanel-titles{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-title{margin:0;font-size:13px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-subtitle{margin:0;font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-feedback{margin:8px 10px 0;padding:6px 8px;border-radius:6px;border:1px solid var(--mvu-err);font-size:12px}.mvu-dpanel-body{padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-dpanel-section{display:flex;flex-direction:column;gap:8px}.mvu-dpanel-sec-title{font-size:11px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-dpanel-stat{display:flex;flex-direction:column;gap:4px}.mvu-dpanel-row,.mvu-dpanel-kv{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.mvu-dpanel-label{color:var(--mvu-muted);font-weight:600}.mvu-dpanel-value{color:var(--mvu-text);font-weight:700}.mvu-dpanel-track{height:7px;border-radius:4px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);overflow:hidden}.mvu-dpanel-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-dpanel-fill-primary{background:var(--mvu-accent)}.mvu-dpanel-fill-warn{background:var(--mvu-warn)}.mvu-dpanel-fill-danger{background:var(--mvu-err)}.mvu-dpanel-tags,.mvu-dpanel-list{display:flex;flex-direction:column;gap:6px}.mvu-dpanel-tag-row,.mvu-dpanel-actions{display:flex;flex-wrap:wrap;gap:6px}.mvu-dpanel-action-wrap{display:inline-flex;align-items:center;gap:4px}.mvu-dpanel-text{margin:0;font-size:12px;line-height:18px;color:var(--mvu-text)}.mvu-dpanel-list-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border-radius:8px;background:var(--mvu-surface);border:1px solid var(--mvu-border)}.mvu-dpanel-list-info{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-item-name{font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-item-detail{font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-divider{border:none;border-top:1px dashed var(--mvu-border);margin:2px 0}.mvu-switch-label{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-size:12px;font-weight:600;cursor:pointer}.mvu-realm-list{display:flex;flex-direction:column;gap:6px}.mvu-realm-btn{display:flex;align-items:center;justify-content:space-between;width:100%}.mvu-realm-create{display:flex;gap:6px;align-items:center}.mvu-text-input{flex:1 1 auto;min-width:0;min-height:44px;padding:0 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:13px}.mvu-theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mvu-theme-btn{display:inline-flex;align-items:center;justify-content:flex-start;gap:6px;width:100%}.mvu-theme-swatch{width:12px;height:12px;border-radius:3px;border:2px solid transparent;flex-shrink:0}.mvu-stage-cviews{padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-cview-host{border:1px solid var(--mvu-border);border-radius:8px;background:var(--mvu-surface);overflow:hidden}.mvu-cview-error{padding:8px 10px;font-size:12px;color:var(--mvu-err);background:#f6465d1f}.mvu-staged-bar{padding:6px 10px;border-top:1px solid var(--mvu-warn);background:var(--mvu-surface-2);display:flex;flex-direction:column;gap:6px}.mvu-staged-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-staged-summary-btn{flex:1 1 auto;min-width:0;min-height:44px;padding:0 4px;border:none;background:transparent;color:var(--mvu-text);display:flex;align-items:center;gap:6px;cursor:pointer;text-align:left;font-family:inherit;font-size:12px}.mvu-staged-summary-text{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-staged-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px}.mvu-staged-item{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mvu-text)}.mvu-staged-item-text{min-width:0;word-break:break-word}.mvu-rich-msg{display:flex;flex-direction:column;gap:8px}.mvu-tag-frame{padding:2px;border-radius:6px;background:linear-gradient(135deg,var(--mvu-accent) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,var(--mvu-inset, var(--mvu-bg)) 100%)}.mvu-tag-frame-war{background:linear-gradient(135deg,var(--mvu-err) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,#3a0812 100%)}.mvu-tag-shell{background:var(--mvu-bg);border-radius:4px;overflow:hidden}.mvu-tag-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:6px 10px;background:var(--mvu-surface);border-bottom:1px dashed var(--mvu-border)}.mvu-tag-title{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-tag-gem{width:6px;height:6px;background:var(--mvu-accent);transform:rotate(45deg);flex-shrink:0}.mvu-tag-frame-war .mvu-tag-gem{background:var(--mvu-err)}.mvu-tag-body{padding:8px 10px;display:flex;flex-direction:column;gap:6px}.mvu-tag-check-group{display:flex;flex-direction:column;gap:4px}.mvu-tag-pills{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.mvu-tag-pill{display:inline-flex;align-items:center;padding:1px 6px;border-radius:4px;background:var(--mvu-inset, var(--mvu-surface-2));border:1px solid var(--mvu-border);font-size:11px;font-weight:700;color:var(--mvu-muted);white-space:nowrap}.mvu-tag-pill-accent{border-color:var(--mvu-accent);color:var(--mvu-accent)}.mvu-tag-pill-gold{border-color:var(--mvu-gold, var(--mvu-warn));color:var(--mvu-gold-hi, var(--mvu-warn))}.mvu-tag-pill-crimson{border-color:var(--mvu-err);color:#ff859d}.mvu-tag-pill-cyan{border-color:var(--mvu-cyan, #38f2ff);color:var(--mvu-cyan, #38f2ff)}.mvu-tag-row{padding:6px 8px;background:var(--mvu-surface-2);border-left:3px solid var(--mvu-accent);display:flex;flex-direction:column;gap:3px}.mvu-tag-row-foe{border-left-color:var(--mvu-err)}.mvu-tag-row-gold{border-left-color:var(--mvu-gold, var(--mvu-warn))}.mvu-tag-row-muted{border-left-color:var(--mvu-muted);opacity:.88}.mvu-tag-row-top{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-tag-sub{font-size:11px;line-height:16px;color:var(--mvu-muted);word-break:break-word}.mvu-tag-track{height:6px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow:hidden;margin-top:2px}.mvu-tag-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-tag-fill-mid{background:var(--mvu-warn)}.mvu-tag-fill-foe{background:var(--mvu-err)}.mvu-tag-folded{width:100%;min-height:44px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--mvu-surface);border:1px dashed var(--mvu-border);border-radius:6px;color:var(--mvu-muted);font-family:inherit;font-size:12px;cursor:pointer;touch-action:manipulation}.mvu-time-slate{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:6px 10px;border-radius:6px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);font-size:12px;font-weight:700;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-time-atmo-dusk{border-color:#f59e0b}.mvu-time-atmo-night{border-color:var(--mvu-cyan, #38f2ff)}.mvu-time-sep{color:var(--mvu-muted)}.mvu-time-loc{color:var(--mvu-text)}.mvu-director-card{border:1px dashed var(--mvu-border);border-radius:6px;background:var(--mvu-bg);overflow:hidden}.mvu-director-toggle{width:100%;min-height:44px;padding:6px 10px;border:none;background:transparent;color:var(--mvu-muted);display:flex;align-items:center;justify-content:space-between;gap:8px;font-family:inherit;font-size:12px;cursor:pointer;text-align:left;touch-action:manipulation}.mvu-director-title{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto}.mvu-director-preview{color:var(--mvu-muted);opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-director-body{padding:8px 10px;border-top:1px dashed var(--mvu-border);display:flex;flex-direction:column;gap:4px}.mvu-director-line{margin:0;font-size:12px;line-height:18px;color:var(--mvu-muted)}.mvu-console-body{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-inline{width:100%;max-width:100%;height:100%;border-left:none;box-shadow:none}";
function _C(n) {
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
function AC(n) {
  var q;
  const [i, o] = Fe.useState(n.initialExpanded ?? !1), [r, c] = Fe.useState(!1), [f, d] = Fe.useState(rr(n.theme)), [m, g] = Fe.useState(0), h = Fe.useRef(null), v = n.theme ? rr(n.theme) : f, y = (Z) => {
    var Q;
    d(Z), (Q = n.onThemeChange) == null || Q.call(n, Z);
  }, b = (Z, Q) => {
    var ee;
    g((oe) => oe + 1), (ee = n.onRenderError) == null || ee.call(n, Z, Q);
  }, _ = n.messages ?? n.initialMessages ?? [], N = (n.customViews ?? []).filter((Z) => Z.slot === "stage"), x = (n.customViews ?? []).filter((Z) => Z.slot === "drawer_tab"), k = n.createCustomViewBridge, K = n.syncStatus ?? "idle", E = _C(K), C = K === "sync_failed" || _.some((Z) => Z.role === "assistant" && Z.status === "sync_failed"), O = (q = [..._].reverse().find((Z) => Z.role === "assistant" && Z.status === "sync_failed")) == null ? void 0 : q.turnUid;
  Fe.useEffect(() => {
    n.registerController({
      setExpanded: (Z) => {
        var Q;
        o(Z), (Q = n.onExpandChange) == null || Q.call(n, Z);
      },
      clearMarkdownCache: () => {
      }
    });
  }, [n.registerController, n.onExpandChange]), Fe.useEffect(() => {
    if (!i) return;
    const Z = window.visualViewport;
    if (!Z) return;
    let Q = 0;
    const ee = () => {
      Q = 0;
      const ue = h.current;
      ue && (ue.style.height = `${Math.round(Z.height)}px`, ue.style.top = `${Math.round(Z.offsetTop)}px`);
    }, oe = () => {
      Q === 0 && (Q = window.requestAnimationFrame(ee));
    };
    return ee(), Z.addEventListener("resize", oe), Z.addEventListener("scroll", oe), () => {
      Z.removeEventListener("resize", oe), Z.removeEventListener("scroll", oe), Q !== 0 && window.cancelAnimationFrame(Q);
    };
  }, [i]);
  const j = (Z) => {
    var Q;
    o(Z), (Q = n.onExpandChange) == null || Q.call(n, Z);
  }, R = K === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : K === "stale" || K === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot", D = i ? /* @__PURE__ */ S.jsxs(
    "div",
    {
      ref: h,
      className: "mvu-overlay",
      "data-mvu-overlay": "true",
      "data-mvu-theme": v,
      children: [
        /* @__PURE__ */ S.jsxs("header", { className: "mvu-header", children: [
          /* @__PURE__ */ S.jsxs("div", { className: "mvu-title-group", children: [
            /* @__PURE__ */ S.jsxs("div", { className: "mvu-title-row", children: [
              /* @__PURE__ */ S.jsx("h1", { className: "mvu-title", children: "MVU Core Studio · 集合控制台" }),
              /* @__PURE__ */ S.jsx(
                "span",
                {
                  className: `mvu-pill mvu-pill-${E.tone}`,
                  "data-mvu-sync-badge": K,
                  children: E.label
                }
              )
            ] }),
            /* @__PURE__ */ S.jsx("p", { className: "mvu-subtitle", children: n.hostLabel })
          ] }),
          /* @__PURE__ */ S.jsxs("div", { className: "mvu-header-actions", children: [
            C && n.onRetryFailed ? /* @__PURE__ */ S.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                "data-mvu-retry-badge": "true",
                onClick: () => {
                  var Z;
                  return (Z = n.onRetryFailed) == null ? void 0 : Z.call(n, O);
                },
                children: "重试"
              }
            ) : null,
            /* @__PURE__ */ S.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm",
                "data-mvu-collapse": "true",
                onClick: () => j(!1),
                children: "收起控制台"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ S.jsx(
          KE,
          {
            summary: n.stageSummary ?? "等待状态初始化…",
            ...n.stageCues ? { cues: n.stageCues } : {},
            ...n.budgetWarning !== void 0 ? { budgetWarning: n.budgetWarning } : {},
            ...n.walNotice !== void 0 ? { walNotice: n.walNotice } : {}
          }
        ),
        N.length > 0 && k ? /* @__PURE__ */ S.jsx("div", { className: "mvu-stage-cviews", "data-mvu-stage-custom-views": "true", children: N.map((Z) => /* @__PURE__ */ S.jsx(bd, { renderer: Z, bridge: k(Z) }, Z.id)) }) : null,
        n.stagedDraft ? /* @__PURE__ */ S.jsx(
          FE,
          {
            stagedDraft: n.stagedDraft,
            ...n.onDiscardStagedDraft ? { onDiscard: n.onDiscardStagedDraft } : {}
          }
        ) : null,
        /* @__PURE__ */ S.jsx("div", { className: "mvu-console-body", "data-mvu-console-body": "true", children: /* @__PURE__ */ S.jsx(
          WE,
          {
            open: !0,
            inline: !0,
            onClose: () => j(!1),
            ...n.pluginSummaries ? { pluginSummaries: n.pluginSummaries } : {},
            ...n.circuitStates ? { circuitStates: n.circuitStates } : {},
            ...n.onResetCircuit ? { onResetCircuit: n.onResetCircuit } : {},
            ...n.diagnostics ? { diagnostics: n.diagnostics } : {},
            ...n.onClearDiagnostics ? { onClearDiagnostics: n.onClearDiagnostics } : {},
            ...n.walNotice !== void 0 ? { walNotice: n.walNotice } : {},
            externalKeyboardEnterSend: r,
            onToggleExternalKeyboardEnterSend: c,
            ...n.declarativePanels ? { declarativePanels: n.declarativePanels } : {},
            ...n.onDispatchAction ? { onDispatchAction: n.onDispatchAction } : {},
            ...n.modules ? { modules: n.modules } : {},
            ...n.onToggleModule ? { onToggleModule: n.onToggleModule } : {},
            ...n.realms ? { realms: n.realms } : {},
            ...n.activeRealmId !== void 0 ? { activeRealmId: n.activeRealmId } : {},
            ...n.onSwitchRealm ? { onSwitchRealm: n.onSwitchRealm } : {},
            ...n.onCreateRealm ? { onCreateRealm: n.onCreateRealm } : {},
            theme: v,
            onThemeChange: y,
            ...x.length > 0 ? { drawerCustomViews: x } : {},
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
  ) : /* @__PURE__ */ S.jsxs(
    "button",
    {
      type: "button",
      className: "mvu-fab",
      "data-mvu-fab": "true",
      "data-mvu-theme": v,
      "aria-label": "Open MVU Core Studio",
      onClick: () => j(!0),
      children: [
        /* @__PURE__ */ S.jsx("span", { className: R }),
        /* @__PURE__ */ S.jsx("span", { children: "MVU" })
      ]
    }
  );
  return /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
    /* @__PURE__ */ S.jsx(fC, { fallbackTitle: "MVU Core Studio Render Error", onError: b, children: D }),
    /* @__PURE__ */ S.jsx(
      gC,
      {
        ...n.showAcceptanceHud !== void 0 ? { enabled: n.showAcceptanceHud } : {},
        errorCount: m
      }
    )
  ] });
}
function EC(n, i) {
  const o = document.createElement("div");
  o.id = "mvu-core-studio-shadow-host", o.setAttribute("data-mvu-shadow-host", "true"), n.appendChild(o);
  const r = o.attachShadow({ mode: "open" }), c = document.createElement("style");
  c.textContent = SC, r.appendChild(c);
  const f = document.createElement("div");
  f.setAttribute("data-mvu-root", "true"), r.appendChild(f);
  const d = (b) => {
    b.stopPropagation();
  };
  o.addEventListener("keydown", d, !1), o.addEventListener("keyup", d, !1), o.addEventListener("keypress", d, !1);
  let m = {
    setExpanded: () => {
    },
    clearMarkdownCache: () => {
    }
  }, g = { ...i };
  const h = F0.createRoot(f), v = () => {
    h.render(
      /* @__PURE__ */ S.jsx(
        AC,
        {
          ...g,
          registerController: (b) => {
            m = b;
          }
        }
      )
    );
  };
  v();
  let y = !1;
  return {
    hostElement: o,
    shadowRoot: r,
    setExpanded(b) {
      y || m.setExpanded(b);
    },
    update(b) {
      y || (g = { ...g, ...b }, v());
    },
    dispose() {
      y || (y = !0, m.clearMarkdownCache(), o.removeEventListener("keydown", d, !1), o.removeEventListener("keyup", d, !1), o.removeEventListener("keypress", d, !1), h.unmount(), o.remove());
    }
  };
}
const CC = "neutral-card-stage-v1";
function NC(n) {
  const i = n.tags && n.tags.length > 0 ? `[${n.tags.join("/")}]` : `[${n.type}]`, o = n.actors.length > 0 ? n.actors.join(",") : "scene", r = Object.entries(n.deltas).map(([c, f]) => `${c}=${String(f)}`).join(" ");
  return `${i} ${o}${r ? ` (${r})` : ""}`;
}
function K0(n = 12) {
  const i = Math.max(1, n);
  let o = null;
  const r = [];
  let c = 0;
  return {
    id: CC,
    name: "Neutral Card Stage (V1)",
    socketVersion: Px,
    capabilities: {
      supportsCues: !0,
      supportsThemes: !1,
      supportsAnimatedTransitions: !1
    },
    onFrame(f) {
      o = f;
    },
    onCues(f, d) {
      for (const m of f)
        c++, r.push({
          seq: c,
          worldId: d.worldId,
          cue: m,
          headline: NC(m)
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
function TC(n = K0()) {
  const i = /* @__PURE__ */ new Map();
  i.set(n.id, n);
  let o = n.id;
  const r = () => i.get(o) ?? n;
  return {
    register(c) {
      i.set(c.id, c);
    },
    setActive(c) {
      return i.has(c) ? (o = c, !0) : !1;
    },
    getActive: r,
    listIds() {
      return [...i.keys()];
    },
    dispatchFrame(c) {
      var f, d;
      try {
        (d = (f = r()).onFrame) == null || d.call(f, c);
      } catch {
      }
    },
    dispatchCues(c, f) {
      var d, m;
      if (c.length !== 0)
        try {
          (m = (d = r()).onCues) == null || m.call(d, c, f);
        } catch {
        }
    },
    resetActive() {
      var c, f;
      try {
        (f = (c = r()).reset) == null || f.call(c);
      } catch {
      }
    },
    disposeAll() {
      var c;
      for (const f of i.values())
        try {
          (c = f.dispose) == null || c.call(f);
        } catch {
        }
      i.clear();
    }
  };
}
const MC = "masic-v810";
function kC() {
  return {
    id: MC,
    name: "Masic v8.1.0 D20 RPG Preset",
    description: "Complete Masic v8.1.0 ruleset bundle: mvu-base, d20-combat, items-economy, atlas, memory-codex, Atlas Canvas view, verbatim prompt packs, and DSL routes.",
    registerDefaultPlugins: (n) => {
      n(kS());
    },
    registerPackPlugins: (n) => {
      n(t_()), n(N_()), n(F_()), n(vA()), n(jA());
    },
    createCustomViews: () => [dE()],
    mainGmPromptPacks: [eE],
    subApiPromptPacks: [tE],
    createDslRoutes: () => KA(),
    translateInitSeed: mE,
    buildWorldbookSyncEntries: gE
  };
}
function Pd(n) {
  let i = 2166136261;
  for (let o = 0; o < n.length; o++)
    i ^= n.charCodeAt(o), i = Math.imul(i, 16777619);
  return (i >>> 0).toString(16).padStart(8, "0");
}
function ul(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function qd(n) {
  if (n === null || typeof n != "object") return n;
  Object.freeze(n);
  for (const i of Object.values(n))
    i !== null && typeof i == "object" && !Object.isFrozen(i) && qd(i);
  return n;
}
const Vv = 200, DC = 2e3, OC = 4e3;
function Ca(n, i, o = OC) {
  const r = n[i];
  if (typeof r != "string") return "";
  const c = r.trim();
  return c.length <= o ? c : c.slice(0, o);
}
function xd(n, i, o) {
  if (!Array.isArray(n)) return [];
  const r = [];
  for (const c of n) {
    if (r.length >= i) break;
    if (typeof c == "string") {
      const f = c.trim();
      f.length > 0 && r.push(f.length <= o ? f : f.slice(0, o));
    }
  }
  return r;
}
function Q0(n) {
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
function Z0(n, i) {
  let o = [];
  if (Array.isArray(n))
    o = n;
  else if (ul(n))
    o = Object.values(n);
  else
    return [];
  const r = [];
  for (let c = 0; c < o.length; c++) {
    if (r.length >= Vv) {
      i.push(`Worldbook entries capped at ${Vv}`);
      break;
    }
    const f = o[c];
    if (!ul(f)) continue;
    const d = Ca(f, "content", DC);
    if (!d) continue;
    const m = Array.isArray(f.keys) ? xd(f.keys, 32, 64) : xd(f.key, 32, 64), g = Ca(f, "comment", 128) || Ca(f, "name", 128) || `entry_${c}`, h = f.uid ?? f.id, v = typeof h == "string" || typeof h == "number" ? String(h) : `wb_${Pd(`${g}:${d}`).slice(0, 8)}`, y = typeof f.enabled == "boolean" ? f.enabled : typeof f.disable == "boolean" ? !f.disable : !0, b = !!f.constant, _ = f.order ?? f.insertion_order, N = typeof _ == "number" && Number.isFinite(_) ? Math.floor(_) : c;
    r.push({
      uid: v,
      keys: m,
      comment: g,
      content: d,
      enabled: y,
      constant: b,
      order: N
    });
  }
  return r.sort((c, f) => c.order - f.order), r;
}
function wC(n) {
  const i = Q0(n);
  if (!i.ok) return i;
  if (!ul(i.value))
    return { ok: !1, reason: "Character card root must be a plain object" };
  const o = i.value, r = [];
  let c = "legacy_v1", f = o;
  o.spec === "chara_card_v3" && ul(o.data) ? (c = "chara_card_v3", f = o.data) : (o.spec === "chara_card_v2" && ul(o.data) || ul(o.data) && typeof o.data.name == "string") && (c = "chara_card_v2", f = o.data);
  const d = Ca(f, "name", 128);
  if (!d)
    return { ok: !1, reason: "Character card missing required non-empty 'name'" };
  const m = Ca(f, "description"), g = Ca(f, "personality"), h = Ca(f, "scenario"), v = Ca(f, "first_mes"), y = xd(f.tags, 32, 48);
  let b = [];
  ul(f.character_book) && (b = Z0(f.character_book.entries, r));
  const _ = `char_${Pd(`${c}:${d}:${m.slice(0, 128)}`)}`;
  return {
    ok: !0,
    data: qd({
      spec: c,
      characterId: _,
      name: d,
      description: m,
      personality: g,
      scenario: h,
      firstMessage: v,
      tags: y,
      embeddedLoreEntries: b
    }),
    warnings: r
  };
}
function RC(n) {
  const i = Q0(n);
  if (!i.ok) return i;
  const o = [];
  let r = "Imported Worldbook", c = null;
  if (Array.isArray(i.value))
    c = i.value;
  else if (ul(i.value)) {
    const g = Ca(i.value, "name", 128);
    g && (r = g), c = i.value.entries;
  } else
    return { ok: !1, reason: "Worldbook root must be an object or entry array" };
  const f = Z0(c, o);
  if (f.length === 0)
    return { ok: !1, reason: "Worldbook contains no valid entries with content" };
  const d = f.map((g) => `${g.uid}:${g.content.slice(0, 64)}`).join("|"), m = `world_${Pd(`${r}:${d}`)}`;
  return {
    ok: !0,
    data: qd({
      worldId: m,
      name: r,
      entries: f
    }),
    warnings: o
  };
}
const jC = {
  subApiProfileId: "",
  paintApiProfileId: "",
  expandedByCharacter: {},
  externalKeyboardEnterSend: !1,
  theme: "default",
  includePluginGmPrompts: !1,
  subApiExtraNote: "",
  subApiPromptOverrides: {},
  subApiCustomPrompts: []
}, J0 = /* @__PURE__ */ new WeakMap();
function Gv() {
  if (typeof globalThis.AbortController != "function")
    return _d();
  const n = new globalThis.AbortController(), i = /* @__PURE__ */ new Map(), o = {
    get aborted() {
      return n.signal.aborted;
    },
    get reason() {
      return n.signal.reason;
    },
    addEventListener(r, c) {
      const f = () => c();
      i.set(c, f), n.signal.addEventListener("abort", f, { once: !0 });
    },
    removeEventListener(r, c) {
      const f = i.get(c);
      f && (n.signal.removeEventListener("abort", f), i.delete(c));
    }
  };
  return J0.set(o, n.signal), {
    signal: o,
    abort(r) {
      n.abort(r);
    }
  };
}
function UC(n) {
  return J0.get(n);
}
function Et(n) {
  return typeof n != "object" || n === null || Array.isArray(n) ? null : Object.prototype.toString.call(n) === "[object Object]" ? n : null;
}
function fl(n, i) {
  if (!n) return;
  const o = n[i];
  return typeof o == "string" && o.trim().length > 0 ? o.trim() : void 0;
}
function W0(n) {
  const i = Et(n.extensionSettings), o = Et(i == null ? void 0 : i[uu]);
  if (!o) return jC;
  const r = typeof o.subApiProfileId == "string" ? o.subApiProfileId.trim() : "", c = !!o.externalKeyboardEnterSend, f = rr(typeof o.theme == "string" ? o.theme : void 0), d = Et(o.expandedByCharacter), m = {};
  if (d)
    for (const [x, k] of Object.entries(d))
      typeof k == "boolean" && (m[x] = k);
  const g = typeof o.paintApiProfileId == "string" ? o.paintApiProfileId.trim() : "", h = o.includePluginGmPrompts === !0, v = typeof o.subApiExtraNote == "string" ? o.subApiExtraNote : "", y = {}, b = Et(o.subApiPromptOverrides);
  if (b)
    for (const [x, k] of Object.entries(b)) {
      const K = Et(k);
      if (!K) continue;
      const E = {
        ...typeof K.enabled == "boolean" ? { enabled: K.enabled } : {},
        ...typeof K.content == "string" ? { content: K.content } : {}
      };
      y[x] = E;
    }
  const _ = /* @__PURE__ */ new Set([
    "slot1_head",
    "slot2_after_dsl",
    "slot3_before_scene",
    "slot4_tail"
  ]), N = [];
  if (Array.isArray(o.subApiCustomPrompts))
    for (const x of o.subApiCustomPrompts) {
      const k = Et(x);
      if (!k) continue;
      const K = fl(k, "id"), E = typeof k.slot == "string" && _.has(k.slot) ? k.slot : null, C = typeof k.content == "string" ? k.content : "";
      K && E && N.push({
        id: K,
        slot: E,
        enabled: k.enabled !== !1,
        content: C
      });
    }
  return {
    subApiProfileId: r,
    paintApiProfileId: g,
    expandedByCharacter: m,
    externalKeyboardEnterSend: c,
    theme: f,
    includePluginGmPrompts: h,
    subApiExtraNote: v,
    subApiPromptOverrides: y,
    subApiCustomPrompts: N
  };
}
function zC(n, i) {
  const o = W0(n), r = {
    subApiProfileId: i.subApiProfileId ?? o.subApiProfileId,
    paintApiProfileId: i.paintApiProfileId ?? o.paintApiProfileId,
    expandedByCharacter: i.expandedByCharacter ?? o.expandedByCharacter,
    externalKeyboardEnterSend: i.externalKeyboardEnterSend ?? o.externalKeyboardEnterSend,
    theme: i.theme !== void 0 ? rr(i.theme) : o.theme,
    includePluginGmPrompts: i.includePluginGmPrompts ?? o.includePluginGmPrompts,
    subApiExtraNote: i.subApiExtraNote ?? o.subApiExtraNote,
    subApiPromptOverrides: i.subApiPromptOverrides ?? o.subApiPromptOverrides,
    subApiCustomPrompts: i.subApiCustomPrompts ?? o.subApiCustomPrompts
  }, c = Et(n.extensionSettings);
  return c && (c[uu] = {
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
function Yv(n) {
  const i = Et(n.extensionSettings), o = Et(i == null ? void 0 : i.connectionManager), r = o == null ? void 0 : o.profiles;
  if (!Array.isArray(r))
    return [];
  const c = /* @__PURE__ */ new Set(), f = [];
  for (const d of r) {
    const m = Et(d), g = fl(m, "id");
    if (!g || c.has(g)) continue;
    c.add(g);
    const h = fl(m, "name") ?? g, v = fl(m, "model");
    f.push({
      id: g,
      label: v ? `${h} (${v})` : h
    });
  }
  return f;
}
function ud(n) {
  return typeof n.characterId == "number" || typeof n.characterId == "string" ? String(n.characterId) : "default";
}
function cd(n, i, o) {
  let r = i;
  if (r === void 0 && Array.isArray(n.characters) && n.characterId !== void 0) {
    const d = typeof n.characterId == "number" ? n.characterId : Number.parseInt(n.characterId, 10);
    Number.isInteger(d) && d >= 0 && d < n.characters.length && (r = n.characters[d]);
  }
  const c = r !== void 0 ? wC(r) : null, f = o !== void 0 ? RC(o) : null;
  return B1({
    ...c != null && c.ok ? { card: c.data } : {},
    ...f != null && f.ok ? { worldbook: f.data } : {}
  });
}
function $C(n, i) {
  const o = fl(n, "mvu_state_payload");
  return o ? i.decode(o) : null;
}
function LC(n, i, o) {
  const r = [], c = [], f = [], d = /* @__PURE__ */ new Map(), m = [];
  for (let g = 0; g < n.length; g++) {
    const h = n[g];
    if (!h) continue;
    const v = h.is_system ? "system" : h.is_user ? "user" : "assistant", y = typeof h.send_date == "string" ? h.send_date : "", b = typeof h.mes == "string" ? h.mes : "", _ = Et(h.extra);
    let N = fl(_, "mvu_turn_uid");
    if (!N && Array.isArray(h.swipe_info))
      for (const Q of h.swipe_info) {
        const ee = Et(Q == null ? void 0 : Q.extra), oe = fl(ee, "mvu_turn_uid");
        if (oe) {
          N = oe;
          break;
        }
      }
    if (N || (N = Wo("turn", `${o}|${g}|${y}`)), v !== "assistant") {
      const Q = {
        turnUid: N,
        role: v,
        status: "idle",
        content: b,
        state: null,
        sendDate: y
      };
      r.push(Q), d.set(N, g), f.push({
        id: `${N}-${g}`,
        role: v,
        text: b,
        turnUid: N
      });
      continue;
    }
    const x = Array.isArray(h.swipes) && h.swipes.length > 0 ? h.swipes : [b], k = typeof h.swipe_id == "number" && h.swipe_id >= 0 && h.swipe_id < x.length ? h.swipe_id : 0, K = /* @__PURE__ */ new Set(), E = [], C = [];
    for (let Q = 0; Q < x.length; Q++) {
      const ee = x[Q] ?? "", oe = Array.isArray(h.swipe_info) ? h.swipe_info[Q] : void 0, ue = Et(oe == null ? void 0 : oe.extra) ?? (Q === k ? _ : null), de = typeof (oe == null ? void 0 : oe.send_date) == "string" && oe.send_date.length > 0 ? oe.send_date : y;
      let G = fl(ue, "mvu_swipe_uid") ?? "", le = !1;
      (!G || K.has(G)) && (G && K.has(G) && (le = !0, m.push(g)), G = Wo(
        "swipe",
        `${N}|${Q}|${de}|${xn(ee)}`
      )), K.add(G);
      let ne = le ? null : $C(ue, i);
      const re = xn(ee);
      let F = "idle";
      ne ? ne.meta.contentFingerprint !== re ? F = "stale" : F = ne.meta.status : le && (F = "syncing_state", ne = null), E.push({
        swipeUid: G,
        mirroredTurnUid: N,
        sendDate: de,
        content: ee,
        contentFingerprint: re,
        status: F,
        state: ne
      }), C.push({
        swipeIndex: Q,
        sendDate: de,
        content: ee,
        existingEnvelope: ne
      });
    }
    const O = E[k] ?? E[0], j = O ? O.content : b, R = O ? O.state : null, D = O ? O.status : "idle", q = O ? O.swipeUid : `${N}_s0`, Z = {
      turnUid: N,
      role: "assistant",
      status: D,
      content: j,
      state: R,
      activeSwipeUid: q,
      sendDate: (O == null ? void 0 : O.sendDate) ?? y,
      swipes: E
    };
    r.push(Z), d.set(N, g), c.push({
      messageIndex: g,
      role: "assistant",
      sendDate: (O == null ? void 0 : O.sendDate) ?? y,
      content: j,
      activeSwipeIndex: k,
      swipes: C,
      existingEnvelope: R
    }), f.push({
      id: `${N}-${q}`,
      role: "assistant",
      text: j,
      turnUid: N,
      status: D
    });
  }
  return {
    floors: r,
    hostSnapshots: c,
    shellMessages: f,
    floorIndexToMessageIndex: d,
    detectedShallowCopyIndices: m
  };
}
function fd(n, i, o) {
  var v;
  let r, c = 0;
  if (i.state) {
    const y = o.encode(i.state);
    if (!y.ok)
      return { ok: !1, reason: y.detail ?? y.reason ?? "ENCODE_FAILED" };
    r = y.payload, c = y.byteLength;
  }
  const f = i.activeSwipeUid ?? `${i.turnUid}_s0`, d = Qx(i.turnUid, f, r);
  Et(n.extra) || (n.extra = {});
  const m = Et(n.extra);
  m && (m.mvu_turn_uid = d.mvu_turn_uid, m.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? m.mvu_state_payload = d.mvu_state_payload : delete m.mvu_state_payload);
  const g = Array.isArray(n.swipes) ? n.swipes.length : 0, h = typeof n.swipe_id == "number" && n.swipe_id >= 0 ? n.swipe_id : 0;
  if (g > 0 || Array.isArray(n.swipe_info)) {
    const y = Math.max(g, ((v = n.swipe_info) == null ? void 0 : v.length) ?? 0, h + 1);
    Array.isArray(n.swipe_info) || (n.swipe_info = []);
    for (let b = 0; b < y; b++) {
      n.swipe_info[b] || (n.swipe_info[b] = {});
      const _ = n.swipe_info[b];
      if (!_) continue;
      Et(_.extra) || (_.extra = {});
      const N = Et(_.extra);
      N && (N.mvu_turn_uid = i.turnUid, b === h && (N.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? N.mvu_state_payload = d.mvu_state_payload : delete N.mvu_state_payload));
    }
  }
  return { ok: !0, bytes: c };
}
function ey(n) {
  if (typeof n == "string") return n;
  const i = Et(n);
  if (!i) return "";
  if (typeof i.content == "string") return i.content;
  if (typeof i.text == "string") return i.text;
  if (Array.isArray(i.choices) && i.choices.length > 0) {
    const o = Et(i.choices[0]), r = Et(o == null ? void 0 : o.message);
    if (typeof (r == null ? void 0 : r.content) == "string") return r.content;
    if (typeof (o == null ? void 0 : o.text) == "string") return o.text;
  }
  return "";
}
function BC(n) {
  return async (i) => {
    if (i.signal.aborted)
      throw new Error("Sub-API request aborted before dispatch");
    const o = n.getFreshContext(), c = n.getSettings().subApiProfileId;
    if (c.length > 0 && o.ConnectionManagerRequestService && typeof o.ConnectionManagerRequestService.sendRequest == "function") {
      const d = UC(i.signal), m = {
        stream: !1,
        extractData: !0,
        includePreset: !1,
        ...d ? { signal: d } : {}
      }, g = await o.ConnectionManagerRequestService.sendRequest(
        c,
        [
          { role: "system", content: i.systemPrompt },
          { role: "user", content: i.userPrompt }
        ],
        512,
        m
      );
      return {
        rawText: ey(g),
        channel: "connection_manager"
      };
    }
    const f = o.generateQuietPrompt;
    if (typeof f == "function") {
      const d = await n.runWithQuietReentrancyGuard(
        () => f({
          quietPrompt: `${i.systemPrompt}

${i.userPrompt}`,
          quietToLoud: !1,
          skipWIAN: !0
        })
      );
      return {
        rawText: typeof d == "string" ? d : "",
        channel: "quiet_fallback"
      };
    }
    throw new Error(
      "No SillyTavern sub-API transport available (ConnectionManagerRequestService / generateQuietPrompt missing)"
    );
  };
}
function HC(n) {
  return {
    async callLlm(i, o) {
      const r = n.getFreshContext(), c = n.getSettings(), f = c.paintApiProfileId || c.subApiProfileId, d = typeof i.maxTokens == "number" && Number.isFinite(i.maxTokens) && i.maxTokens > 0 ? Math.min(4096, Math.floor(i.maxTokens)) : 1024;
      if (f.length > 0 && r.ConnectionManagerRequestService && typeof r.ConnectionManagerRequestService.sendRequest == "function") {
        const g = await r.ConnectionManagerRequestService.sendRequest(
          f,
          o.map((h) => ({ role: h.role, content: h.content })),
          d,
          { stream: !1, extractData: !0, includePreset: !1 }
        );
        return ey(g);
      }
      const m = r.generateQuietPrompt;
      if (typeof m == "function") {
        const g = o.map((v) => `[${v.role}]
${v.content}`).join(`

`), h = await n.runWithQuietReentrancyGuard(
          () => m({
            quietPrompt: g,
            quietToLoud: !1,
            skipWIAN: !0
          })
        );
        return typeof h == "string" ? h : "";
      }
      throw new Error("No SillyTavern Paint AI transport available");
    }
  };
}
const IC = `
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
function PC(n, i) {
  const o = i == null ? void 0 : i.list().map((r) => r.tagName);
  return RE(n, o).filter(
    (r) => r.kind === "fight" || r.kind === "character" || r.kind === "time" || r.kind === "custom"
  );
}
function qC(n) {
  return Fe.createElement(
    "div",
    { className: "mvu-floor-cards", "data-mvu-theme": n.theme },
    n.segments.map((i, o) => {
      var r;
      if (i.kind === "fight")
        return Fe.createElement(zE, { key: `f-${o}`, data: i.parsed });
      if (i.kind === "character")
        return Fe.createElement($E, { key: `c-${o}`, data: i.parsed, raw: i.raw });
      if (i.kind === "time")
        return Fe.createElement(LE, { key: `t-${o}`, data: i.parsed });
      if (i.kind === "custom") {
        const c = (r = n.tagRegistry) == null ? void 0 : r.get(i.tagName);
        return c ? Fe.createElement(
          "div",
          { key: `x-${o}` },
          c.render(i.raw, {
            tagName: i.tagName,
            unclosed: i.unclosed
          })
        ) : Fe.createElement(BE, {
          key: `x-${o}`,
          tagName: i.tagName,
          raw: i.raw
        });
      }
      return null;
    })
  );
}
function VC(n = () => typeof document < "u" ? document.getElementById("chat") : null, i) {
  const o = /* @__PURE__ */ new Map(), r = (d) => {
    const m = o.get(d);
    m && (m.root.unmount(), m.hostEl.remove(), o.delete(d));
  };
  return { syncFloors: (d, m = "default") => {
    const g = n();
    if (!g) return 0;
    const h = /* @__PURE__ */ new Set();
    let v = 0;
    const y = rr(m);
    for (const b of d) {
      const _ = PC(b.content, i);
      if (_.length === 0) {
        r(b.messageIndex);
        continue;
      }
      const N = g.querySelector(`.mes[mesid="${b.messageIndex}"]`);
      if (!N)
        continue;
      h.add(b.messageIndex);
      const x = `${y}:${xn(b.content)}`, k = o.get(b.messageIndex);
      if (k && k.fingerprint === x && k.hostEl.isConnected) {
        v++;
        continue;
      }
      k && r(b.messageIndex);
      const K = document.createElement("div");
      K.setAttribute("data-mvu-floor-card-host", String(b.messageIndex));
      const E = K.attachShadow({ mode: "open" }), C = document.createElement("style");
      C.textContent = IC, E.appendChild(C);
      const O = document.createElement("div");
      E.appendChild(O);
      const j = N.querySelector(".mes_text");
      j != null && j.parentNode ? j.parentNode.insertBefore(K, j.nextSibling) : N.appendChild(K);
      const R = F0.createRoot(O);
      R.render(
        Fe.createElement(qC, {
          segments: _,
          theme: y,
          ...i ? { tagRegistry: i } : {}
        })
      ), o.set(b.messageIndex, { hostEl: K, root: R, fingerprint: x }), v++;
    }
    for (const b of [...o.keys()])
      h.has(b) || r(b);
    return v;
  }, dispose: () => {
    for (const d of [...o.keys()])
      r(d);
  } };
}
function GC(n, i) {
  const o = (n || "Char").trim().replace(/[^\p{L}\p{N}_-]+/gu, "_").slice(0, 24) || "Char", r = xn(i || "default-chat").slice(0, 8);
  return `MVU_${o}_${r}`;
}
function Xv() {
  if (typeof globalThis > "u") return null;
  const n = globalThis, i = typeof n.getWorldbook == "function" ? n.getWorldbook : void 0, o = typeof n.createWorldbook == "function" ? n.createWorldbook : void 0, r = typeof n.replaceWorldbook == "function" ? n.replaceWorldbook : void 0, c = typeof n.updateWorldbookWith == "function" ? n.updateWorldbookWith : void 0, f = typeof n.getChatWorldbookName == "function" ? n.getChatWorldbookName : void 0, d = typeof n.rebindChatWorldbook == "function" ? n.rebindChatWorldbook : void 0;
  return !i && !c && !r ? null : {
    ...i ? { getWorldbook: i } : {},
    ...o ? { createWorldbook: o } : {},
    ...r ? { replaceWorldbook: r } : {},
    ...c ? { updateWorldbookWith: c } : {},
    ...f ? { getChatWorldbookName: f } : {},
    ...d ? { rebindChatWorldbook: d } : {}
  };
}
function YC(n) {
  const i = [];
  for (const o of n) {
    const r = o.keyTag.trim(), c = o.content.trim();
    if (!r || !c) continue;
    const f = o.keys.map((d) => d.trim()).filter((d) => d.length > 0);
    i.push({
      name: r,
      comment: r,
      keys: f,
      key: f,
      content: c,
      enabled: !0,
      disable: !1,
      constant: !1,
      strategy: { type: "selective", keys: f },
      order: o.order ?? 50
    });
  }
  return i;
}
function Fv(n) {
  return (n.name ?? n.comment ?? "").trim();
}
function Kv(n, i) {
  const o = [...n];
  for (const r of i) {
    const c = Fv(r), f = o.findIndex((d) => Fv(d) === c);
    f >= 0 ? o[f] = { ...o[f], ...r } : o.push(r);
  }
  return o;
}
async function XC(n) {
  var d, m;
  const { api: i } = n, o = GC(n.characterName, n.chatId), r = YC(n.entries);
  if (r.length === 0)
    return { ok: !0, bookName: o, forkedFrom: null, upsertedCount: 0 };
  let c = null;
  const f = ((m = (d = i.getChatWorldbookName) == null ? void 0 : d.call(i)) == null ? void 0 : m.trim()) || "";
  if (f && f !== o) {
    let g = [];
    if (i.getWorldbook)
      try {
        g = await Promise.resolve(i.getWorldbook(f));
      } catch {
        g = [];
      }
    if (i.createWorldbook)
      try {
        await Promise.resolve(i.createWorldbook(o, g)), c = f;
      } catch {
      }
    i.rebindChatWorldbook && await Promise.resolve(i.rebindChatWorldbook(o));
  } else if (!f && i.createWorldbook) {
    try {
      await Promise.resolve(i.createWorldbook(o, []));
    } catch {
    }
    i.rebindChatWorldbook && await Promise.resolve(i.rebindChatWorldbook(o));
  }
  if (i.updateWorldbookWith)
    return await Promise.resolve(
      i.updateWorldbookWith(o, (g) => Kv(g, r))
    ), { ok: !0, bookName: o, forkedFrom: c, upsertedCount: r.length };
  if (i.getWorldbook && i.replaceWorldbook) {
    let g = [];
    try {
      g = await Promise.resolve(i.getWorldbook(o));
    } catch {
      g = [];
    }
    const h = Kv(g, r);
    return await Promise.resolve(i.replaceWorldbook(o, h)), { ok: !0, bookName: o, forkedFrom: c, upsertedCount: r.length };
  }
  return {
    ok: !1,
    bookName: o,
    forkedFrom: c,
    upsertedCount: 0,
    reason: "No SillyTavern worldbook write API available"
  };
}
const FC = /\[InitVar\]([\s\S]*?)(?:\[\/InitVar\]|$)/i;
function KC(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Qv(n) {
  if (!n) return null;
  const i = FC.exec(n);
  if (!(i != null && i[1])) return null;
  const o = i[1].trim(), r = o.indexOf("{"), c = o.lastIndexOf("}");
  if (r < 0 || c <= r) return null;
  try {
    const f = JSON.parse(o.slice(r, c + 1));
    if (KC(f))
      return f;
  } catch {
    return null;
  }
  return null;
}
function QC(n) {
  return n === "swipe" || n === "regenerate" || n === "continue" || n === "impersonate" ? n : "normal";
}
function ZC(n) {
  return n.eventTypes ?? n.event_types ?? {};
}
function JC() {
  return {
    now: () => Date.now(),
    setTimeout: (n, i) => globalThis.setTimeout(n, i),
    clearTimeout: (n) => {
      typeof n == "number" && globalThis.clearTimeout(n);
    }
  };
}
function Js(n) {
  return typeof n == "number" && Number.isInteger(n) && n >= 0 ? n : typeof n == "string" && /^\d+$/.test(n) ? Number.parseInt(n, 10) : null;
}
function WC(n, i) {
  var Oa, Zi, vr, Ji;
  const o = typeof n == "function" ? n : () => n, r = i && typeof i == "object" && "nodeType" in i ? { mountTarget: i } : i ?? {};
  let c = r.rulepackPreset ?? kC(), f = c.mainGmPromptPacks ?? [], d = c.subApiPromptPacks ?? [], m = ((Oa = c.createDslRoutes) == null ? void 0 : Oa.call(c)) ?? [];
  const g = uu, h = r.scheduler ?? JC(), v = fu(), y = o();
  let b = cd(y);
  const _ = Wv({
    createAbortController: Gv
  }), N = N1({
    world: b,
    codec: v,
    tokenManager: _
  }), x = u0(), k = oC(), K = TC(K0()), E = YE(), C = /* @__PURE__ */ new Map(), O = [];
  let j = 0, R = !1, D = [], q = /* @__PURE__ */ new Map(), Z = [], Q = [], ee = !1, oe = "idle", ue = `WAL 就绪 (${k.getBackend()})`;
  const de = async ($) => {
    j++;
    try {
      return await $();
    } finally {
      j--;
    }
  }, ae = () => W0(o()), G = ($) => zC(o(), $), le = BC({
    getFreshContext: o,
    getSettings: ae,
    runWithQuietReentrancyGuard: de
  }), ne = SS({
    scheduler: h,
    createAbortController: Gv,
    requestSubApi: le,
    debounceMs: r.debounceMs ?? cu,
    ...r.timeoutMs !== void 0 ? { timeoutMs: r.timeoutMs } : {},
    ...r.maxRetries !== void 0 ? { maxRetries: r.maxRetries } : {},
    diagnostics: x,
    validateToken: ($) => _.validate($)
  }), re = ($) => {
    const Y = o();
    typeof Y.setExtensionPrompt == "function" && Y.setExtensionPrompt(g, $, 1, 0);
  }, F = ($) => {
    if (N.listPluginIds().length === 0)
      return "未挂载规则插件（内核空转就绪）";
    const Y = N.formatSummaries($), te = Object.values(Y).filter((be) => be.length > 0);
    return te.length > 0 ? te.join(" | ") : "未挂载规则插件（内核空转就绪）";
  }, w = () => {
    const $ = Li(D, "normal", D.length);
    return $.ancestorState ? {
      envelope: $.ancestorState,
      baseTurnUid: $.ancestorState.meta.turnUid,
      baseSwipeUid: $.ancestorState.meta.swipeUid
    } : {
      envelope: null,
      baseTurnUid: "turn_0",
      baseSwipeUid: "swipe_turn_0_0"
    };
  }, ie = () => {
    const $ = Li(D, "normal", D.length);
    return F($.ancestorState);
  }, me = () => {
    const $ = Li(D, "normal", D.length);
    return N.formatSummaries($.ancestorState);
  }, T = () => Object.values(N.getCircuitStates()), I = () => {
    const $ = N.getRealmManager();
    return N.listPluginIds().map((Y) => {
      const te = N.getPluginManifest(Y);
      return {
        pluginId: Y,
        displayName: (te == null ? void 0 : te.displayName) ?? Y,
        ...(te == null ? void 0 : te.description) !== void 0 ? { description: te.description } : {},
        scope: (te == null ? void 0 : te.scope) ?? "global",
        criticality: (te == null ? void 0 : te.criticality) ?? "critical",
        extractionMode: (te == null ? void 0 : te.extractionMode) ?? "subapi",
        toggleable: (te == null ? void 0 : te.toggleable) ?? !0,
        enabled: $.isModuleEnabledFlag(Y)
      };
    });
  }, se = () => {
    const $ = w();
    return N.buildDeclarativePanels($.envelope);
  }, ce = ($, Y, te) => {
    const be = w(), Oe = N.dispatchAction({
      pluginId: $,
      actionType: Y,
      ...te !== void 0 ? { params: te } : {},
      baseEnvelope: be.envelope,
      baseTurnUid: be.baseTurnUid,
      baseSwipeUid: be.baseSwipeUid,
      nowMs: h.now(),
      persistToStagedDraft: !0
    });
    return Oe.ok && Ae(), Oe;
  }, z = ($) => XE({
    pluginId: $.pluginId,
    slot: $.slot,
    getSnapshot: () => {
      var te;
      const Y = N.getStagedDraftManager().getDraft();
      return Y ? Y.draftNamespaces : ((te = w().envelope) == null ? void 0 : te.namespaces) ?? {};
    },
    dispatchAction: (Y, te, be) => {
      const Oe = ce(Y, te, be);
      return Oe.ok ? { ok: !0 } : { ok: !1, reason: Oe.reason ?? Oe.failureCode ?? "DISPATCH_FAILED" };
    }
  }), ye = ($ = "normal", Y) => {
    var Sn, mt;
    const te = Wx(D, $, D.length), be = N.getStagedDraftManager().getDraft() !== null;
    if (te.clearPrompt && !be || N.getActivePluginIds().length === 0)
      return null;
    const Oe = ((Sn = te.ancestorState) == null ? void 0 : Sn.meta.turnUid) ?? "turn_0", Ue = ((mt = te.ancestorState) == null ? void 0 : mt.meta.swipeUid) ?? "swipe_turn_0_0", Ie = D.slice(-6).map((tt) => ({
      role: tt.role,
      content: tt.content
    })), Le = ae(), yt = Xv() !== null;
    return N.assembleContext({
      baseEnvelope: te.ancestorState,
      turnUid: Oe,
      swipeUid: Ue,
      recentMessages: Ie,
      ...Y !== void 0 ? { queryText: Y } : {},
      includeDicePool: !0,
      includePluginGmPrompts: Le.includePluginGmPrompts,
      includeDynamicCodex: !yt,
      promptPacks: f,
      promptOverrides: Le.subApiPromptOverrides
    });
  };
  let he = null;
  const fe = VC();
  let ve = "idle", Ne = "idle", et = null, ct = null, it = null, He = null, Te = "", pt = null, Pt;
  const Ft = () => {
    var Y;
    const $ = N.getStagedDraftManager().getDraft();
    return $ ? $.draftNamespaces : ((Y = w().envelope) == null ? void 0 : Y.namespaces) ?? null;
  }, Pn = ($, Y) => {
    if (!c.buildWorldbookSyncEntries) return;
    const te = Xv();
    if (!te) return;
    const be = c.buildWorldbookSyncEntries(Y.namespaces);
    if (be.length === 0) return;
    const Oe = b.characterId || ud(o());
    XC({
      api: te,
      characterName: Oe,
      chatId: $,
      entries: be
    }).then((Ue) => {
      Ue.ok && (pt = `已同步 ${Ue.bookName}（+${Ue.upsertedCount} 条绿灯条目${Ue.forkedFrom ? ` · 分叉自 ${Ue.forkedFrom}` : ""}）`, he == null || he.update({ worldbookStatus: pt }));
    });
  }, ia = () => {
    if (!He) return;
    const $ = [...D].reverse().find((te) => te.role === "assistant" && te.content.trim().length > 0);
    if (!$) return;
    const Y = `${$.turnUid}:${$.activeSwipeUid ?? ""}:${xn($.content)}`;
    Y !== Te && (Te = Y, He($.content));
  }, Ae = () => {
    var Oe;
    const $ = ie(), Y = ae(), te = Yv(o());
    K.dispatchFrame({
      world: b,
      summary: $,
      cues: Q,
      budgetWarning: ee,
      walNotice: ue
    }), ia();
    const be = [];
    for (const Ue of D) {
      if (Ue.role !== "assistant") continue;
      const Ie = q.get(Ue.turnUid);
      Ie !== void 0 && be.push({ messageIndex: Ie, content: Ue.content });
    }
    fe.syncFloors(be, Y.theme), he == null || he.update({
      messages: [...Z],
      stageSummary: $,
      stageCues: Q,
      budgetWarning: ee,
      syncStatus: oe,
      pluginSummaries: me(),
      circuitStates: T(),
      diagnostics: x.list(),
      walNotice: ue,
      stateSnapshot: Ft(),
      worldbookStatus: pt,
      theme: Y.theme,
      subApiProfiles: te,
      subApiProfileId: Y.subApiProfileId,
      paintApiProfileId: Y.paintApiProfileId,
      includePluginGmPrompts: Y.includePluginGmPrompts,
      subApiPromptPacks: d,
      subApiPromptOverrides: Y.subApiPromptOverrides,
      subApiCustomPrompts: Y.subApiCustomPrompts,
      subApiExtraNote: Y.subApiExtraNote,
      hd2dStageStatus: ve,
      studioPaintStatus: Ne,
      visualNotice: et,
      enableStructuredCards: !0,
      declarativePanels: se(),
      customViews: E.listAll(),
      createCustomViewBridge: z,
      modules: I(),
      realms: N.getRealmManager().listRealms(),
      activeRealmId: ((Oe = N.getActiveRealm()) == null ? void 0 : Oe.realmId) ?? null,
      stagedDraft: N.getStagedDraftManager().getDraft()
    });
  }, nn = () => {
    Z = D.map(($, Y) => ({
      id: `${$.turnUid}-${$.activeSwipeUid ?? Y}`,
      role: $.role,
      text: $.content,
      turnUid: $.turnUid,
      ...$.role === "assistant" ? { status: $.status } : {}
    }));
  }, _e = () => {
    const $ = o(), Y = $.chatId ?? "default-chat", te = Array.isArray($.chat) ? $.chat : [], be = LC(te, v, Y);
    return D = [...be.floors], q = new Map(be.floorIndexToMessageIndex), Z = [...be.shellMessages], { chatId: Y, hostSnapshots: be.hostSnapshots };
  }, Ye = () => {
    if (N.listPluginIds().length === 0 || D.length === 0 || Li(D, "normal", D.length).ancestorState !== null) return !1;
    const Y = D.findIndex((mt) => mt.role === "assistant");
    if (Y < 0) return !1;
    const te = D[Y];
    if (!te) return !1;
    let be = null;
    for (const mt of b.loreEntries)
      if (be = Qv(mt), be) break;
    if (be || (be = Qv(te.content)), !be || !c.translateInitSeed) return !1;
    const Oe = c.translateInitSeed(be);
    if (Object.keys(Oe).length === 0) return !1;
    const Ue = te.activeSwipeUid ?? `${te.turnUid}_s0`, Ie = _.issueToken({
      floorTurnUid: te.turnUid,
      swipeUid: Ue
    }), Le = N.commitTurn({
      turnUid: te.turnUid,
      swipeUid: Ue,
      content: te.content,
      updatedAtMs: h.now(),
      ancestorState: null,
      rawDeltas: Oe,
      token: Ie
    });
    if (Le.status !== "committed" || !Le.envelope) return !1;
    const yt = qo(
      te,
      Ue,
      "committed",
      Le.envelope
    );
    D[Y] = yt, oe = "committed";
    const Sn = q.get(te.turnUid);
    if (Sn !== void 0) {
      const mt = o(), tt = Array.isArray(mt.chat) ? mt.chat[Sn] : void 0;
      tt && fd(tt, yt, v);
    }
    return nn(), !0;
  }, st = async () => {
    const $ = o();
    typeof $.saveChat == "function" ? await $.saveChat() : typeof $.saveChatConditional == "function" && await $.saveChatConditional();
  }, Kt = ($) => {
    N.registerPlugin($), C.set($.id, {
      id: $.id,
      extractionSpec: $.extractionSpec
    }), Ae();
  }, oa = ($) => {
    const Y = N.unregisterPlugin($);
    return C.delete($), Y && Ae(), Y;
  }, an = ($) => {
    E.register($), Ae();
  }, Fl = ($) => {
    C.has($.id) || Kt($);
  };
  if (r.registerDefaultPlugin !== !1 && ((Zi = c.registerDefaultPlugins) == null || Zi.call(c, Fl)), r.registerV2DefaultPack === !0) {
    c.registerPackPlugins(Fl);
    for (const $ of ((vr = c.createCustomViews) == null ? void 0 : vr.call(c)) ?? [])
      an($);
  }
  const Ma = async ($, Y = {}) => {
    var ja;
    if (R) return null;
    const te = o(), Oe = (Array.isArray(te.chat) ? te.chat : [])[$];
    if (!Oe || Oe.is_user || Oe.is_system)
      return null;
    const Ue = _e(), Ie = D.findIndex((Nt) => q.get(Nt.turnUid) === $);
    if (Ie < 0) return null;
    const Le = D[Ie];
    if ((Le == null ? void 0 : Le.role) !== "assistant") return null;
    const yt = Le.activeSwipeUid ?? `${Le.turnUid}_s0`, Sn = Li(D, "regenerate", Ie), mt = F(Sn.ancestorState);
    D[Ie] = qo(Le, yt, "syncing_state", null), oe = "syncing_state", nn(), Ae();
    const tt = _.issueToken({
      floorTurnUid: Le.turnUid,
      swipeUid: yt
    }), Gt = new Set(N.getSubApiExtractablePluginIds()), wa = [...C.values()].filter((Nt) => Gt.has(Nt.id)), bl = ae(), yr = ((ja = Y.overrideHint) == null ? void 0 : ja.trim()) ?? "", br = {
      ancestorSummary: mt,
      latestStory: Le.content,
      plugins: wa,
      token: tt,
      promptPacks: d,
      dslRoutes: m,
      promptOverrides: bl.subApiPromptOverrides,
      customPrompts: bl.subApiCustomPrompts,
      ...bl.subApiExtraNote.trim().length > 0 ? { extraNote: bl.subApiExtraNote.trim() } : {},
      ...yr.length > 0 ? { overrideHint: yr } : {}
    }, Vn = Y.debounced ? await ne.scheduleDebounced(br) : await ne.executeNow(br);
    if (R || !_.validate(tt).valid)
      return {
        turnUid: Le.turnUid,
        swipeUid: yt,
        status: "stale",
        summary: ie(),
        cues: Q,
        budgetWarning: ee,
        subApiResult: Vn
      };
    if (!Vn.ok) {
      const Nt = Vn.floorStatusSuggestion, ot = D[Ie];
      return ot && (D[Ie] = qo(ot, yt, Nt, null)), oe = Nt, nn(), Ae(), {
        turnUid: Le.turnUid,
        swipeUid: yt,
        status: Nt,
        summary: ie(),
        cues: Q,
        budgetWarning: ee,
        subApiResult: Vn
      };
    }
    const Yt = N.commitTurn({
      turnUid: Le.turnUid,
      swipeUid: yt,
      content: Le.content,
      updatedAtMs: h.now(),
      ancestorState: Sn.ancestorState,
      rawDeltas: Vn.deltas,
      token: tt
    });
    if (Yt.status !== "committed" || !Yt.envelope) {
      const Nt = Yt.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed", ot = D[Ie];
      return ot && (D[Ie] = qo(ot, yt, Nt, null)), oe = Nt, nn(), Ae(), {
        turnUid: Le.turnUid,
        swipeUid: yt,
        status: Nt,
        summary: ie(),
        cues: Q,
        budgetWarning: ee,
        subApiResult: Vn
      };
    }
    const ra = qo(
      D[Ie] ?? Le,
      yt,
      "committed",
      Yt.envelope
    );
    D[Ie] = ra, Q = Yt.stageCues, ee = Yt.budgetWarning, oe = "committed";
    const xl = o(), Gn = Array.isArray(xl.chat) ? xl.chat[$] : void 0;
    Gn && fd(Gn, ra, v).ok && await st();
    const Ra = T1(
      Ue.chatId,
      ra.sendDate ?? new Date(h.now()).toISOString(),
      ra.content,
      Yt.envelope,
      h.now()
    );
    return await k.append(Ra), ue = `WAL 已写入 (${k.getBackend()})`, Pn(Ue.chatId, Yt.envelope), nn(), Ae(), {
      turnUid: Le.turnUid,
      swipeUid: yt,
      status: "committed",
      summary: ie(),
      cues: Yt.stageCues,
      budgetWarning: Yt.budgetWarning,
      subApiResult: Vn
    };
  }, Kl = async ($) => {
    _e();
    const Y = [...D].reverse().find((be) => be.role === "assistant");
    if (!Y) return null;
    const te = q.get(Y.turnUid);
    return te === void 0 ? null : Ma(te, {
      debounced: !1,
      ...$ ? { overrideHint: $ } : {}
    });
  }, gl = async ($) => {
    const Y = q.get($);
    return Y === void 0 ? null : Ma(Y, { debounced: !1 });
  }, hl = async ($, Y) => {
    const te = await k.recoverForChat($, Y);
    if (te.recoveries.length > 0) {
      const be = o(), Oe = Array.isArray(be.chat) ? be.chat : [];
      let Ue = !1;
      for (const Ie of te.recoveries) {
        const Le = Oe[Ie.messageIndex];
        if (!Le) continue;
        const yt = {
          turnUid: Ie.entry.envelope.meta.turnUid,
          content: typeof Le.mes == "string" ? Le.mes : "",
          state: Ie.entry.envelope,
          activeSwipeUid: Ie.entry.envelope.meta.swipeUid,
          sendDate: Ie.entry.sendDate
        };
        fd(Le, yt, v).ok && (Ue = !0);
      }
      Ue && (await st(), _e()), ue = `WAL 已补写恢复 ${te.recoveries.length} 条状态`, Ae();
    }
    return te;
  }, cr = (...$) => {
    const Y = typeof $[0] == "string" ? $[0] : "normal", te = !!$[2], be = QC(Y), Ue = Jx({
      dryRun: te,
      rawType: Y,
      quietReentrancyDepth: j
    });
    if (O.push({
      timestampMs: Date.now(),
      rawType: Y,
      dryRun: te,
      quietReentrancyDepth: j,
      skippedByGuard: Ue,
      argTypes: $.map((Le) => Le === null ? "null" : typeof Le)
    }), Ue)
      return;
    const Ie = ye(be);
    !Ie || Ie.combinedPrompt.trim().length === 0 ? re("") : re(Ie.combinedPrompt), be !== "impersonate" && (oe = "streaming", Ae());
  }, fr = (...$) => {
    const Y = o(), te = Array.isArray(Y.chat) ? Y.chat : [], be = Js($[0]) ?? te.length - 1;
    be < 0 || be >= te.length || Ma(be, { debounced: !1 });
  }, qt = (...$) => {
    const Y = o(), te = Array.isArray(Y.chat) ? Y.chat : [], be = Js($[0]) ?? te.length - 1;
    if (be < 0 || be >= te.length) return;
    _e();
    const Oe = D.find((Ue) => q.get(Ue.turnUid) === be);
    if ((Oe == null ? void 0 : Oe.role) === "assistant") {
      if (Oe.status === "committed" && Oe.state) {
        oe = "committed", nn(), Ae();
        return;
      }
      Ma(be, { debounced: !0 });
    }
  }, dr = (...$) => {
    const Y = Js($[0]);
    if (Y !== null && Y < D.length) {
      const te = D[Y];
      te && (D = [...t1(D, te.turnUid, h.now()).floors]);
    }
    _e(), Ae();
  }, Xi = (...$) => {
    var Oe;
    const Y = Js($[0]), te = o(), be = Array.isArray(te.chat) ? te.chat : [];
    if (Y !== null && Y < D.length && be[Y]) {
      const Ue = D[Y], Ie = typeof ((Oe = be[Y]) == null ? void 0 : Oe.mes) == "string" ? be[Y].mes : "";
      if (Ue) {
        D = [...e1(D, Ue.turnUid, Ie, h.now()).floors], oe = "stale", nn(), Ae();
        return;
      }
    }
    _e(), Ae();
  }, Fi = ($, Y) => {
    const te = $.trim() || `动态副本-${N.getRealmManager().listRealms().length + 1}`, Oe = {
      realmId: Wo(
        "realm",
        `${te}|${h.now()}|${N.getRealmManager().listRealms().length}`
      ),
      name: te,
      kind: "realm",
      createdAtMs: h.now(),
      ...Y !== void 0 ? { rulesPrompt: Y } : {}
    }, Ue = N.enterRealm(Oe);
    return Ae(), Ue;
  }, pl = () => {
    re(""), _.advanceChatEpoch("chat_changed"), ne.cancelPending(), N.getStagedDraftManager().discard(), N.exitRealm();
    const $ = o();
    b = cd($), K.resetActive(), Q = [], ee = !1, oe = "idle";
    const { chatId: Y, hostSnapshots: te } = _e();
    Ye(), ue = `切聊已清空注入 (${k.getBackend()})`, Ae(), te.length > 0 && hl(Y, te);
  }, mr = () => ct || (ve = "loading", et = "正在按需加载 HD-2D 像素剧场…", Ae(), ct = (async () => {
    try {
      const $ = await import("./src-BJ1LhxAU.js"), Y = $.createHd2dStageRenderer(
        Pt ? { worldAdapters: Pt } : {}
      );
      Pt = Y.suite.worldAdapters, He = (be) => Y.enqueueFromText(be), Te = "";
      const te = $.createHd2dStageCustomView({
        controller: Y
      });
      return K.register(Y), K.setActive(Y.id), ve = "ready", et = "HD-2D 像素剧场已按需就绪", an(te), Y.id;
    } catch ($) {
      throw ct = null, ve = "error", et = `HD-2D 剧场加载失败：${$ instanceof Error ? $.message : String($)}`, Ae(), $;
    }
  })(), ct), Ki = () => it || (Ne = "loading", et = "正在按需加载 1D 像素工坊…", Ae(), it = (async () => {
    try {
      const $ = await import("./src-BA-iy0eo.js"), Y = HC({
        getFreshContext: o,
        getSettings: ae,
        runWithQuietReentrancyGuard: de
      }), te = $.createStudioPaintCustomView({
        ...Pt ? { worldAdapters: Pt } : {},
        painterFetcher: Y
      });
      return Ne = "ready", et = "1D 像素工坊已就绪（请切至「视图」标签页打开）", an(te), te.id;
    } catch ($) {
      throw it = null, Ne = "error", et = `1D 像素工坊加载失败：${$ instanceof Error ? $.message : String($)}`, Ae(), $;
    }
  })(), it), qn = ae(), Su = ud(y), vl = qn.expandedByCharacter[Su] ?? !1;
  r.mountTarget && (he = EC(r.mountTarget, {
    hostLabel: "SillyTavern · MVU Core Studio (V2)",
    credentialNotice: "所有凭据均由 SillyTavern ConnectionManager 原生托管，本扩展绝不落地明文 API Key。",
    initialExpanded: vl,
    messages: Z,
    stageSummary: ie(),
    stageCues: Q,
    pluginSummaries: me(),
    circuitStates: T(),
    diagnostics: x.list(),
    syncStatus: oe,
    walNotice: ue,
    theme: qn.theme,
    onThemeChange: ($) => {
      G({ theme: $ }), Ae();
    },
    subApiProfiles: Yv(y),
    subApiProfileId: qn.subApiProfileId,
    onSelectSubApiProfile: ($) => {
      G({ subApiProfileId: $.trim() }), Ae();
    },
    paintApiProfileId: qn.paintApiProfileId,
    onSelectPaintApiProfile: ($) => {
      G({ paintApiProfileId: $.trim() }), Ae();
    },
    includePluginGmPrompts: qn.includePluginGmPrompts,
    onToggleIncludePluginGmPrompts: ($) => {
      G({ includePluginGmPrompts: $ }), Ae();
    },
    subApiPromptPacks: d,
    subApiPromptOverrides: qn.subApiPromptOverrides,
    onUpdatePromptOverride: ($, Y) => {
      const te = ae();
      G({
        subApiPromptOverrides: {
          ...te.subApiPromptOverrides,
          [$]: Y
        }
      }), Ae();
    },
    onResetPromptOverride: ($) => {
      const te = { ...ae().subApiPromptOverrides };
      delete te[$], G({ subApiPromptOverrides: te }), Ae();
    },
    subApiCustomPrompts: qn.subApiCustomPrompts,
    onChangeSubApiCustomPrompts: ($) => {
      G({ subApiCustomPrompts: $ }), Ae();
    },
    subApiExtraNote: qn.subApiExtraNote,
    onChangeSubApiExtraNote: ($) => {
      G({ subApiExtraNote: $ }), Ae();
    },
    onRecompileCurrentFloor: ($) => {
      Kl($);
    },
    hd2dStageStatus: ve,
    studioPaintStatus: Ne,
    visualNotice: et,
    onLoadHd2dStage: () => {
      mr();
    },
    onLoadStudioPaint: () => {
      Ki();
    },
    enableStructuredCards: !0,
    declarativePanels: se(),
    customViews: E.listAll(),
    createCustomViewBridge: z,
    modules: I(),
    realms: N.getRealmManager().listRealms(),
    activeRealmId: ((Ji = N.getActiveRealm()) == null ? void 0 : Ji.realmId) ?? null,
    stagedDraft: N.getStagedDraftManager().getDraft(),
    onSend: ($) => {
      const Y = o(), te = typeof document < "u" ? document.getElementById("send_textarea") : null;
      te instanceof HTMLTextAreaElement && (te.value = $, te.dispatchEvent(new Event("input", { bubbles: !0 })));
      const be = typeof document < "u" ? document.getElementById("send_but") : null;
      be instanceof HTMLElement ? be.click() : typeof Y.generate == "function" && Y.generate("normal");
    },
    onSwipe: () => {
      var Y;
      const $ = o();
      typeof ((Y = $.swipe) == null ? void 0 : Y.right) == "function" ? $.swipe.right() : typeof $.generate == "function" && $.generate("swipe");
    },
    onRetryFailed: ($) => {
      if ($) {
        gl($);
        return;
      }
      const Y = [...D].reverse().find(
        (te) => te.role === "assistant" && (te.status === "sync_failed" || te.status === "stale")
      );
      Y && gl(Y.turnUid);
    },
    onResetCircuit: ($) => {
      N.resetPluginCircuit($), Ae();
    },
    onClearDiagnostics: () => {
      x.clear(), Ae();
    },
    onDispatchAction: ($, Y, te) => {
      ce($, Y, te);
    },
    onToggleModule: ($, Y) => {
      N.setModuleEnabled($, Y), Ae();
    },
    onSwitchRealm: ($) => {
      const Y = N.getRealmManager().listRealms().find((te) => te.realmId === $);
      Y ? N.enterRealm(Y) : N.exitRealm(), Ae();
    },
    onCreateRealm: ($) => {
      Fi($);
    },
    onDiscardStagedDraft: () => {
      N.getStagedDraftManager().discard(), Ae();
    },
    onExpandChange: ($) => {
      const Y = o(), te = ud(Y), be = ae();
      G({
        expandedByCharacter: {
          ...be.expandedByCharacter,
          [te]: $
        }
      });
    }
  }));
  const vt = ZC(y), On = vt.GENERATION_STARTED ?? "generation_started", Vt = vt.MESSAGE_RECEIVED ?? "message_received", gr = vt.MESSAGE_SWIPED ?? "message_swiped", hr = vt.MESSAGE_DELETED ?? "message_deleted", pr = vt.MESSAGE_EDITED ?? "message_edited", yl = vt.CHAT_CHANGED ?? "chat_id_changed", wt = y.eventSource;
  wt && (wt.on(On, cr), wt.on(Vt, fr), wt.on(gr, qt), wt.on(hr, dr), wt.on(pr, Xi), wt.on(yl, pl));
  const ka = _e();
  return Ye(), Ae(), ka.hostSnapshots.length > 0 && hl(ka.chatId, ka.hostSnapshots), {
    promptKey: g,
    walStore: k,
    stageRendererRegistry: K,
    customViewRegistry: E,
    registerPlugin: Kt,
    unregisterPlugin: oa,
    getRegisteredPluginIds: () => [...C.keys()],
    registerCustomView: an,
    registerStageRenderer: ($) => K.register($),
    setActiveStageRenderer: ($) => K.setActive($),
    mountLazyStagePack: async ($) => {
      const Y = await $();
      return K.register(Y.stageRenderer), K.setActive(Y.stageRenderer.id), Y.stageView ? an(Y.stageView) : Ae(), Y.stageRenderer.id;
    },
    mountLazyCustomView: async ($) => {
      const Y = await $();
      return an(Y), Y.id;
    },
    mountLazyRulepackPreset: async ($) => {
      var te, be, Oe;
      const Y = await $();
      c = Y, f = Y.mainGmPromptPacks ?? [], d = Y.subApiPromptPacks ?? [], m = ((te = Y.createDslRoutes) == null ? void 0 : te.call(Y)) ?? [], (be = Y.registerDefaultPlugins) == null || be.call(Y, Fl), Y.registerPackPlugins(Fl);
      for (const Ue of ((Oe = Y.createCustomViews) == null ? void 0 : Oe.call(Y)) ?? [])
        an(Ue);
      return Ae(), Y.id;
    },
    loadHd2dStage: mr,
    loadStudioPaint: Ki,
    setModuleEnabled: ($, Y) => {
      const te = N.setModuleEnabled($, Y);
      return te.ok && Ae(), te;
    },
    getModuleToggleItems: I,
    enterRealm: ($) => {
      const Y = N.enterRealm($);
      return Ae(), Y;
    },
    createDynamicRealm: Fi,
    exitRealm: () => {
      N.exitRealm(), Ae();
    },
    listRealms: () => N.getRealmManager().listRealms(),
    getActiveRealm: () => N.getActiveRealm(),
    dispatchAction: ce,
    getStagedDraft: () => N.getStagedDraftManager().getDraft(),
    discardStagedDraft: () => {
      const $ = N.getStagedDraftManager().discard();
      return $ && Ae(), $;
    },
    buildDeclarativePanels: se,
    assemblePromptContext: ye,
    getFloors: () => [...D],
    getActiveSummary: ie,
    getCircuitStates: T,
    getDiagnostics: () => x.list(),
    clearDiagnostics: () => {
      x.clear(), Ae();
    },
    getSettings: ae,
    updateSettings: G,
    getWorldDomain: () => b,
    loadWorldDomain: ($, Y) => (b = cd(o(), $, Y), Ae(), b),
    getRecordedGenerations: () => [...O],
    setPromptContext: re,
    runWithQuietReentrancyGuard: de,
    syncAssistantFloor: Ma,
    recompileCurrentFloor: Kl,
    retryFailedFloor: gl,
    recoverChatWal: hl,
    dispose: () => {
      if (!R) {
        if (R = !0, re(""), _.dispose(), ne.dispose(), N.dispose(), wt) {
          const $ = (Y, te) => {
            typeof wt.removeListener == "function" ? wt.removeListener(Y, te) : typeof wt.off == "function" && wt.off(Y, te);
          };
          $(On, cr), $(Vt, fr), $(gr, qt), $(hr, dr), $(pr, Xi), $(yl, pl);
        }
        K.disposeAll(), He = null, Te = "", fe.dispose(), k.dispose(), he == null || he.dispose();
      }
    }
  };
}
let Ws = null;
function e2() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const n = window.SillyTavern;
  return !n || typeof n.getContext != "function" ? null : (Ws && Ws.dispose(), Ws = WC(() => {
    var i, o;
    return ((o = (i = window.SillyTavern) == null ? void 0 : i.getContext) == null ? void 0 : o.call(i)) ?? {};
  }, {
    mountTarget: document.body,
    registerV2DefaultPack: !0
  }), Ws);
}
if (typeof window < "u" && typeof document < "u") {
  const n = () => {
    e2();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", n) : n();
}
export {
  n2 as C,
  jC as D,
  Px as S,
  GC as a,
  e2 as b,
  WC as c,
  Gv as d,
  VC as e,
  HC as f,
  PC as g,
  cd as h,
  LC as i,
  fd as j,
  Xv as k,
  Yv as l,
  Qv as p,
  W0 as r,
  XC as s,
  zC as w
};

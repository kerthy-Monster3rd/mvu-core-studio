const Po = "clock.tick";
const HE = 1;
function vd(n, i) {
  const o = i == null ? void 0 : i[n.id], r = (o == null ? void 0 : o.enabled) !== void 0 ? o.enabled : n.defaultEnabled, c = typeof (o == null ? void 0 : o.content) == "string", f = c ? o.content : n.content, d = (o == null ? void 0 : o.enabled) !== void 0 && o.enabled !== n.defaultEnabled || c && o.content !== n.content;
  return { section: n, enabled: r, content: f, isCustomized: d };
}
function yd() {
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
const wx = 8 * 1024, Rx = 16 * 1024, ou = "mvu_core_studio", jx = 3, ru = 600, bd = 3, sd = 6, Ux = 1;
function Yv(n, i = 2166136261) {
  let o = i >>> 0;
  for (let r = 0; r < n.length; r++)
    o ^= n.charCodeAt(r), o = Math.imul(o, 16777619);
  return o >>> 0;
}
function Qp(n, i = 2166136261) {
  return Yv(n, i).toString(16).padStart(8, "0");
}
function zx(n) {
  return n.replace(/\r\n?/g, `
`).trim();
}
function xn(n) {
  const i = zx(n), o = Qp(i, 2166136261), r = Qp(`${i.length}${i}`, 2654435769);
  return `${o}${r}`;
}
function $x(n) {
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
function Et(n) {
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
      if (!Et(c))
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
function Ce(n) {
  const i = /* @__PURE__ */ new Set(), o = (r) => {
    if (!(typeof r != "object" || r === null) && !i.has(r)) {
      if (i.add(r), Array.isArray(r)) {
        for (const c of r)
          o(c);
        Object.freeze(r);
        return;
      }
      if (Et(r)) {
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
    if (Et(c)) {
      const f = {};
      for (const d of Object.keys(c))
        f[d] = r(c[d]);
      return f;
    }
    return c;
  };
  return r(n);
}
const Lx = "mvu-full-snapshot-v1";
function Bx(n) {
  return n === "idle" || n === "streaming" || n === "syncing_state" || n === "committed" || n === "sync_failed" || n === "stale";
}
function Hx(n) {
  if (!Et(n))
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
function Ix(n) {
  if (!Et(n))
    return null;
  const i = n.turn, o = n.elapsedHours, r = n.elapsedMinutes;
  return typeof i != "number" || !Number.isInteger(i) || i < 0 || typeof o != "number" || !Number.isFinite(o) || o < 0 || typeof r != "number" || !Number.isFinite(r) || r < 0 ? null : { turn: i, elapsedHours: o, elapsedMinutes: r };
}
function Px(n) {
  if (!Et(n))
    return null;
  const i = n.turnUid, o = n.swipeUid, r = n.contentFingerprint, c = n.status, f = n.updatedAtMs, d = Hx(n.schemaVersions);
  if (typeof i != "string" || i.length === 0 || typeof o != "string" || o.length === 0 || typeof r != "string" || r.length === 0 || !Bx(c) || typeof f != "number" || !Number.isFinite(f) || f < 0 || d === null)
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
    const v = Ix(n.logicalClock);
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
function Vf(n) {
  if (!Et(n))
    return null;
  const i = Px(n.meta);
  if (i === null)
    return null;
  const o = n.namespaces;
  if (!Et(o) || !Ot(o).ok)
    return null;
  const c = {};
  for (const f of Object.keys(o))
    c[f] = Pe(o[f]);
  return Ce({
    meta: i,
    namespaces: c
  });
}
function su(n) {
  const i = wx, o = Rx;
  if (!Number.isFinite(i) || i <= 0 || !Number.isFinite(o) || o < i)
    throw new RangeError("Invalid snapshot codec byte thresholds");
  return {
    id: Lx,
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
      const f = Vf(r);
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
          return Vf(c);
        } catch {
          return null;
        }
      }
      return Vf(r);
    }
  };
}
function qx(n, i, o) {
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
  const c = Vx(n);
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
function Vx(n) {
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
function Gx(n) {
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
function Yx(n, i, o) {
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
function Xv(n, i) {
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
function Xx(n, i, o, r) {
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
        const S = (b = v.swipes) == null ? void 0 : b.map((N) => {
          if (v.activeSwipeUid !== void 0 && N.swipeUid !== v.activeSwipeUid)
            return N;
          const _ = N.state ? {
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
            state: _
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
            ...S ? { swipes: S } : {}
          };
        }
        return {
          ...v,
          content: o,
          ...S ? { swipes: S } : {}
        };
      }
      return v.role === "assistant" && v.status !== "idle" ? (g.push(v.turnUid), Xv(v, r)) : v;
    }),
    staleTurnUids: g,
    changed: !0
  };
}
function Fx(n, i, o) {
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
    !m || d === r || (d > r && m.role === "assistant" && m.status !== "idle" ? (c.push(m.turnUid), f.push(Xv(m, o))) : f.push(m));
  }
  return {
    floors: f,
    staleTurnUids: c,
    changed: !0
  };
}
function Fv(n) {
  const i = (n == null ? void 0 : n.createAbortController) ?? yd, o = (n == null ? void 0 : n.swipeDebounceMs) ?? ru;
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
        for (const [b, S] of d.entries())
          S.token.floorTurnUid === g.floorTurnUid && (d.delete(b), S.controller.abort("floor_superseded"));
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
const xd = Ce([
  { tagName: "think", minDepth: 0, mode: "strip" }
]);
function Kx(n, i) {
  const o = /* @__PURE__ */ new Map();
  for (const r of n) {
    const c = r.tagName.trim().toLowerCase();
    c && o.set(c, r);
  }
  for (const r of i) {
    const c = r.tagName.trim().toLowerCase();
    c && o.set(c, r);
  }
  return Ce([...o.values()]);
}
function Qx(n) {
  return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Zx(n, i) {
  const o = Qx(i.tagName.trim());
  if (!o)
    return n;
  const r = new RegExp(`<${o}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${o}>`, "gi"), c = i.mode === "collapse" ? i.placeholder ?? "" : "";
  return n.replace(r, c);
}
function Jx(n, i, o = xd) {
  let r = n;
  for (const c of o)
    i >= c.minDepth && (r = Zx(r, c));
  return r.replace(/\n{3,}/g, `

`).trim();
}
function Wx(n, i = xd) {
  const o = n.length;
  return Ce(
    n.map((r, c) => {
      const f = o - 1 - c;
      return {
        role: r.role,
        content: Jx(r.content, f, i)
      };
    })
  );
}
const Zp = [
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
function Kv(n, i, o = 0, r = "mvu-v2-rng") {
  const c = Number.isInteger(o) && o >= 0 ? o : 0, f = Yv(`${r}${n}${i}${c}`), d = $x(f), m = () => d(), g = (y, b) => {
    const S = Math.ceil(Math.min(y, b)), N = Math.floor(Math.max(y, b));
    if (N <= S)
      return S;
    const _ = N - S + 1;
    return S + Math.floor(d() * _);
  };
  return {
    nextFloat: m,
    nextInt: g,
    rollDice: (y, b) => {
      const S = Math.max(0, Math.min(64, Math.floor(y))), N = Math.max(2, Math.min(1e3, Math.floor(b))), _ = [];
      for (let O = 0; O < S; O++)
        _.push(g(1, N));
      return _;
    },
    pick: (y) => {
      if (y.length === 0)
        throw new RangeError("Cannot pick from an empty array");
      const b = g(0, y.length - 1);
      return y[b];
    }
  };
}
function e1(n) {
  var N;
  const i = n.salt ?? "mvu-v2-dice-pool", o = Math.max(0, Math.min(20, Math.floor(n.d20Count ?? 6))), r = Math.max(0, Math.min(20, Math.floor(n.d100Count ?? 3))), c = Math.max(0, Math.min(12, Math.floor(n.damageCountPerDie ?? 4))), f = Math.max(0, Math.min(Zp.length, Math.floor(n.mbtiCount ?? 3))), d = Kv(n.turnUid, n.swipeUid, 0, i), m = d.rollDice(o, 20), g = d.rollDice(r, 100), h = {
    d4: d.rollDice(c, 4),
    d6: d.rollDice(c, 6),
    d8: d.rollDice(c, 8),
    d10: d.rollDice(c, 10),
    d12: d.rollDice(c, 12)
  }, v = [...Zp], y = [];
  for (let _ = 0; _ < f && v.length > 0; _++) {
    const O = d.nextInt(0, v.length - 1), K = v[O];
    K !== void 0 && (y.push(K), v.splice(O, 1));
  }
  const b = [];
  if (n.customDice && n.customDice.length > 0)
    for (const _ of n.customDice) {
      const O = Math.max(2, Math.min(1e3, Math.floor(_.sides))), K = Math.max(0, Math.min(20, Math.floor(_.count)));
      if (K === 0) continue;
      const C = ((N = _.label) == null ? void 0 : N.trim()) || `d${O}`;
      b.push({
        label: C,
        sides: O,
        rolls: d.rollDice(K, O)
      });
    }
  const S = {};
  m.length > 0 && (S.d20 = m), g.length > 0 && (S.d100 = g);
  for (const [_, O] of Object.entries(h))
    O.length > 0 && (S[_] = O);
  for (const _ of b)
    S[_.label] = _.rolls;
  return Ce({
    seedKey: `${n.turnUid}:${n.swipeUid}`,
    pools: S,
    d20: m,
    d100: g,
    damageDice: h,
    ...b.length > 0 ? { customDice: b } : {},
    mbtiCandidates: y
  });
}
function t1(n) {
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
const n1 = 4096;
function a1(n) {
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
function l1(n, i) {
  return n.scope === "global" ? !0 : n.scope === "hub" ? i === null : !(i === null || n.realmId !== void 0 && n.realmId !== i.realmId);
}
function i1(n, i) {
  for (const o of i) {
    const r = o.trim().toLowerCase();
    if (r.length > 0 && n.includes(r))
      return !0;
  }
  return !1;
}
function o1(n) {
  const i = n.activeRealm ?? null, o = n.includePluginGmPrompts !== !1, r = n.includeDynamicCodex !== !1, c = [], f = [];
  if (o) {
    const te = new Set(n.activeModulePrompts.map((oe) => oe.pluginId)), G = /* @__PURE__ */ new Set(), ne = [];
    for (const oe of n.promptPacks ?? [])
      for (const F of oe.sections) {
        if (F.target !== "main_gm" || F.linkedPluginId && (G.add(F.linkedPluginId), !te.has(F.linkedPluginId)))
          continue;
        const R = vd(F, n.promptOverrides);
        if (!R.enabled) continue;
        const le = R.content.trim();
        le && ne.push({
          order: F.order,
          id: F.linkedPluginId ?? F.id,
          content: le
        });
      }
    const ee = [
      ...ne.map((oe) => ({ ...oe, raw: !0 })),
      ...n.activeModulePrompts.filter(
        (oe) => !G.has(oe.pluginId) && oe.gmPrompt.trim().length > 0
      ).map((oe) => ({
        order: oe.order,
        id: oe.pluginId,
        content: oe.gmPrompt.trim(),
        raw: !1
      }))
    ].sort((oe, F) => oe.order !== F.order ? oe.order - F.order : oe.id < F.id ? -1 : oe.id > F.id ? 1 : 0);
    for (const oe of ee)
      f.push(oe.id), c.push(oe.raw ? oe.content : `[MODULE:${oe.id}]
${oe.content}`);
  }
  i != null && i.rulesPrompt && i.rulesPrompt.trim().length > 0 && c.push(`[REALM:${i.realmId}]
${i.rulesPrompt.trim()}`);
  const d = c.join(`

`), m = sl(d), g = n.recentMessages ?? [], h = [];
  for (const te of n.activeModulePrompts)
    te.denoiseRules && h.push(...te.denoiseRules);
  const v = n.denoiseRules ? n.denoiseRules : Kx(xd, h), y = Wx(g, v), b = Math.max(1, Math.floor(n.codexScanWindow ?? 4)), N = y.slice(-b).map((te) => te.content);
  n.queryText && n.queryText.trim().length > 0 && N.push(n.queryText), i && N.push(i.name, i.realmId);
  const _ = N.join(`
`).toLowerCase(), O = [];
  if (r)
    for (const te of n.dynamicCodexEntries ?? []) {
      if (!l1(te, i))
        continue;
      const G = te.content.trim();
      G && O.push({
        id: te.id,
        keys: te.keys,
        alwaysOn: !!te.alwaysOn,
        priority: te.priority,
        content: G
      });
    }
  for (const te of n.staticWorldbookEntries ?? []) {
    const G = a1(te);
    G !== null && O.push(G);
  }
  O.sort((te, G) => te.priority !== G.priority ? G.priority - te.priority : te.id < G.id ? -1 : te.id > G.id ? 1 : 0);
  const K = Math.max(0, Math.floor(n.maxCodexBytes ?? n1)), C = [], E = [];
  let M = 0;
  for (const te of O) {
    if (!(te.alwaysOn || i1(_, te.keys)))
      continue;
    const ne = `[CODEX:${te.id}]
${te.content}`, ee = E.length > 0 ? 2 : 0, oe = sl(ne);
    M + ee + oe > K || (E.push(ne), C.push(te.id), M += ee + oe);
  }
  const w = E.join(`

`), j = sl(w), D = [];
  n.logicalClock && D.push(
    `[LOGICAL_CLOCK] Turn ${n.logicalClock.turn} | +${n.logicalClock.elapsedHours}h ${n.logicalClock.elapsedMinutes}m`
  );
  const q = Object.entries(n.activeSummaries ?? {}).filter(([, te]) => te.trim().length > 0).sort(([te], [G]) => te < G ? -1 : te > G ? 1 : 0);
  if (q.length > 0) {
    const te = q.map(([G, ne]) => `- ${G}: ${ne.trim()}`);
    D.push(`[LIVE_STATE]
${te.join(`
`)}`);
  }
  const se = n.pendingFacts ?? [];
  if (se.length > 0) {
    const te = se.map(
      (G) => `- (#${G.seq} ${G.pluginId}.${G.actionType}) ${G.summary}`
    );
    D.push(`[EXECUTED_ACTIONS]
${te.join(`
`)}`);
  }
  const Z = n.dicePool ?? null;
  Z !== null && D.push(t1(Z));
  const ae = D.join(`

`), ie = sl(ae), de = [d, w, ae].filter((te) => te.length > 0).join(`

`);
  return Ce({
    layerA: {
      text: d,
      byteLength: m,
      includedPluginIds: f
    },
    layerB: {
      text: w,
      byteLength: j,
      denoisedMessages: y,
      recalledCodexIds: C
    },
    layerC: {
      text: ae,
      byteLength: ie,
      pendingFactCount: se.length,
      dicePool: Z
    },
    combinedPrompt: de,
    totalBytes: sl(de)
  });
}
function r1(n) {
  const i = (n == null ? void 0 : n.scope) ?? "global", o = (n == null ? void 0 : n.criticality) ?? "critical", r = (n == null ? void 0 : n.extractionMode) ?? "subapi", c = (n == null ? void 0 : n.toggleable) ?? !0, f = (n == null ? void 0 : n.defaultEnabled) ?? !0, d = n == null ? void 0 : n.order, m = typeof d == "number" && Number.isFinite(d) ? Math.floor(d) : 100, g = n != null && n.customViewSlots ? [...n.customViewSlots] : [], h = n != null && n.emits ? [...n.emits] : [], v = n != null && n.listens ? [...n.listens] : [];
  return Ce({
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
function s1(n) {
  if (!n.realmId || n.realmId.trim().length === 0)
    throw new Error("RealmStateSlot.realmId must be a non-empty string");
  const i = Ot(n);
  if (!i.ok)
    throw new TypeError(
      `RealmStateSlot is not JSON-serializable at ${i.path}: ${i.detail}`
    );
  const o = Pe(n);
  return Ce(o);
}
function u1() {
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
      const g = r1(m);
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
      const m = s1(d);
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
      return Ce(d);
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
const Jp = Ce({
  turn: 0,
  elapsedHours: 0,
  elapsedMinutes: 0
});
function c1(n) {
  return Et(n) ? typeof n.turn == "number" && Number.isInteger(n.turn) && n.turn >= 0 && typeof n.elapsedHours == "number" && Number.isFinite(n.elapsedHours) && n.elapsedHours >= 0 && typeof n.elapsedMinutes == "number" && Number.isFinite(n.elapsedMinutes) && n.elapsedMinutes >= 0 : !1;
}
function f1(n) {
  return !(!Et(n) || typeof n.factId != "string" || n.factId.length === 0 || typeof n.seq != "number" || !Number.isInteger(n.seq) || n.seq < 1 || typeof n.pluginId != "string" || n.pluginId.length === 0 || typeof n.actionType != "string" || n.actionType.length === 0 || typeof n.summary != "string" || typeof n.createdAtMs != "number" || !Number.isFinite(n.createdAtMs) || n.createdAtMs < 0 || n.tags !== void 0 && (!Array.isArray(n.tags) || !n.tags.every((i) => typeof i == "string")) || n.payload !== void 0 && !Et(n.payload));
}
function d1(n) {
  if (!Et(n) || typeof n.baseTurnUid != "string" || typeof n.baseSwipeUid != "string" || typeof n.actionSeq != "number" || !Number.isInteger(n.actionSeq) || n.actionSeq < 0 || typeof n.updatedAtMs != "number" || !Number.isFinite(n.updatedAtMs) || n.updatedAtMs < 0 || n.activeRealmId !== null && typeof n.activeRealmId != "string" || !c1(n.logicalClock) || !Et(n.draftNamespaces) || !Array.isArray(n.pendingFacts) || !n.pendingFacts.every(f1) || !Ot(n).ok)
    return null;
  const o = Pe(n);
  return Ce(o);
}
function m1() {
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
      ], m = Ce({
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
      const c = d1(r);
      return c === null ? null : (n = c, c);
    }
  };
}
function Pl(n) {
  return n instanceof Error ? n.message || n.name : String(n);
}
function g1(n, i) {
  const o = typeof i.turnsDelta == "number" && Number.isFinite(i.turnsDelta) ? Math.max(0, Math.floor(i.turnsDelta)) : 0, r = typeof i.hoursDelta == "number" && Number.isFinite(i.hoursDelta) ? Math.max(0, Math.floor(i.hoursDelta)) : 0, c = typeof i.minutesDelta == "number" && Number.isFinite(i.minutesDelta) ? Math.max(0, Math.floor(i.minutesDelta)) : 0, f = n.elapsedMinutes + c, d = Math.floor(f / 60), m = f % 60;
  return {
    turn: n.turn + o,
    elapsedHours: n.elapsedHours + r + d,
    elapsedMinutes: m
  };
}
function Wp(n) {
  return n.turn > 0 || n.elapsedHours > 0 || n.elapsedMinutes > 0;
}
function h1(n) {
  return Et(n) ? !!(n.rejected === !0 && typeof n.reason == "string" || Object.hasOwn(n, "nextState")) : !1;
}
function p1(n) {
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
  return Ce(r);
}
function v1(n) {
  return n === "neutral" || n === "positive" || n === "warning" || n === "critical";
}
function Hs(n) {
  if (!Array.isArray(n))
    return { ok: !1, message: "Stage cues must be an array of StageCue objects" };
  const i = [];
  for (let o = 0; o < n.length; o++) {
    const r = n[o];
    if (!Et(r))
      return { ok: !1, message: `StageCue[${o}] must be a plain object` };
    if (typeof r.type != "string" || r.type.trim().length === 0)
      return { ok: !1, message: `StageCue[${o}].type must be a non-empty string` };
    if (!Array.isArray(r.actors) || !r.actors.every((g) => typeof g == "string"))
      return { ok: !1, message: `StageCue[${o}].actors must be a string array` };
    if (!v1(r.tone))
      return { ok: !1, message: `StageCue[${o}].tone is invalid` };
    if (!Et(r.deltas))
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
      if (!Et(r.payload))
        return { ok: !1, message: `StageCue[${o}].payload must be a plain object` };
      const g = Ot(r.payload);
      if (!g.ok)
        return {
          ok: !1,
          message: `StageCue[${o}].payload is not serializable at ${g.path}: ${g.detail}`
        };
      const h = Pe(r.payload);
      if (!Et(h))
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
    i.push(Ce(m));
  }
  return { ok: !0, cues: Ce(i) };
}
function ev(n, i, o, r, c, f, d, m) {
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
      Et(N) && (y = N);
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
    g.push(Ce(b));
  }
  return g;
}
function y1(n, i) {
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
function b1(n) {
  const i = p1(n.world), o = n.codec ?? su(), r = n.circuitBreakerThreshold ?? jx;
  if (!Number.isInteger(r) || r < 1)
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  const c = n.tokenManager ?? Fv(), f = n.realmManager ?? u1(), d = n.stagedDraftManager ?? m1(), m = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), h = () => {
    const C = /* @__PURE__ */ new Set();
    for (const [E, M] of g.entries())
      M.status === "circuit_open" && C.add(E);
    return C;
  }, v = () => {
    const C = {};
    for (const [E, M] of g.entries())
      C[E] = Ce({
        pluginId: E,
        consecutiveFailures: M.consecutiveFailures,
        threshold: r,
        status: M.status,
        ...M.lastError !== void 0 ? { lastError: M.lastError } : {},
        ...M.trippedAtMs !== void 0 ? { trippedAtMs: M.trippedAtMs } : {}
      });
    return Ce(C);
  }, y = (C, E, M) => {
    const w = g.get(C);
    w && (w.consecutiveFailures += 1, w.lastError = E, w.consecutiveFailures >= r ? (w.status = "circuit_open", w.trippedAtMs = M) : w.status = "degraded");
  }, b = (C) => {
    const E = g.get(C);
    E && (E.consecutiveFailures = 0, E.status = "healthy", delete E.lastError, delete E.trippedAtMs);
  }, S = (C, E) => ({
    world: i,
    activeRealm: f.getActiveRealm(),
    logicalClock: Ce({ ...E }),
    readNamespace(M) {
      if (Object.hasOwn(C, M))
        return C[M];
    }
  }), N = (C, E, M, w, j) => ({
    ...S(C, E),
    turnUid: M,
    swipeUid: w,
    actionSeq: j,
    rng: Kv(M, w, j)
  }), _ = (C, E, M, w, j, D, q, se) => {
    const Z = [...C];
    let ae = M;
    const ie = [], ue = [], de = [];
    let te = 0, G = se;
    for (; Z.length > 0; ) {
      const ne = Z.shift();
      if (!ne)
        break;
      if (ne.hop > 8)
        return {
          ok: !1,
          failureCode: "MAX_EVENT_HOPS_EXCEEDED",
          reason: `DomainEvent '${ne.input.type}' exceeded max hop limit (8)`,
          logicalClock: ae,
          emittedEvents: ie,
          emittedFacts: ue,
          stageCues: de
        };
      const ee = Ot(ne.input.payload);
      if (!ee.ok)
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${ne.input.type}' payload not serializable at ${ee.path}: ${ee.detail}`,
          logicalClock: ae,
          emittedEvents: ie,
          emittedFacts: ue,
          stageCues: de
        };
      const oe = Pe(ne.input.payload);
      if (!Et(oe))
        return {
          ok: !1,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `DomainEvent '${ne.input.type}' payload must be a plain object`,
          logicalClock: ae,
          emittedEvents: ie,
          emittedFacts: ue,
          stageCues: de
        };
      const F = Ce({
        eventId: Wo(
          "evt",
          `${w}:${j}:${D}:${ne.sourcePluginId}:${ne.input.type}:${ne.hop}`,
          te++
        ),
        sourcePluginId: ne.sourcePluginId,
        hop: ne.hop,
        type: ne.input.type,
        ...ne.input.targetPluginId !== void 0 ? { targetPluginId: ne.input.targetPluginId } : {},
        payload: oe
      });
      ie.push(F), F.type === Po && (ae = g1(ae, F.payload));
      const R = [];
      if (F.targetPluginId !== void 0) {
        const le = m.get(F.targetPluginId), me = g.get(F.targetPluginId);
        le != null && le.handleEvent && (me == null ? void 0 : me.status) !== "circuit_open" && f.isModuleActive(le.id) && R.push(le.id);
      } else {
        const le = [...m.keys()].sort();
        for (const me of le) {
          if (me === F.sourcePluginId)
            continue;
          const T = m.get(me), I = g.get(me);
          T != null && T.handleEvent && (I == null ? void 0 : I.status) !== "circuit_open" && f.isModuleActive(me) && R.push(me);
        }
      }
      for (const le of R) {
        const me = m.get(le);
        if (!(me != null && me.handleEvent))
          continue;
        const T = Object.hasOwn(E, le) ? Ce(Pe(E[le])) : Ce(
          Pe(
            me.resolveBaseState(null).ok ? me.resolveBaseState(null).state : {}
          )
        ), I = N(
          E,
          ae,
          w,
          j,
          D
        );
        let re;
        try {
          re = me.handleEvent(T, F, I);
        } catch (z) {
          return {
            ok: !1,
            failureCode: "PLUGIN_EXCEPTION",
            reason: `Plugin '${le}' threw in handleEvent('${F.type}'): ${Pl(z)}`,
            logicalClock: ae,
            emittedEvents: ie,
            emittedFacts: ue,
            stageCues: de
          };
        }
        if (re.rejected === !0)
          return {
            ok: !1,
            failureCode: "TRANSACTION_REJECTED",
            reason: re.reason,
            logicalClock: ae,
            emittedEvents: ie,
            emittedFacts: ue,
            stageCues: de
          };
        const ce = Ot(re.nextState);
        if (!ce.ok)
          return {
            ok: !1,
            failureCode: "NON_SERIALIZABLE_STATE",
            reason: `Plugin '${le}' produced non-serializable state at ${ce.path}: ${ce.detail}`,
            logicalClock: ae,
            emittedEvents: ie,
            emittedFacts: ue,
            stageCues: de
          };
        if (E[le] = Ce(Pe(re.nextState)), re.cues && re.cues.length > 0) {
          const z = Hs(re.cues);
          if (!z.ok)
            return {
              ok: !1,
              failureCode: "NON_SERIALIZABLE_STATE",
              reason: `Plugin '${le}' emitted invalid StageCue: ${z.message}`,
              logicalClock: ae,
              emittedEvents: ie,
              emittedFacts: ue,
              stageCues: de
            };
          de.push(...z.cues);
        }
        if (re.actionFacts && re.actionFacts.length > 0) {
          const z = ev(
            re.actionFacts,
            le,
            `event:${F.type}`,
            D,
            q,
            w,
            j,
            G
          );
          G += z.length, ue.push(...z);
        }
        if (re.events && re.events.length > 0)
          for (const z of re.events)
            Z.push({
              sourcePluginId: le,
              hop: F.hop + 1,
              input: z
            });
      }
    }
    return {
      ok: !0,
      logicalClock: ae,
      emittedEvents: ie,
      emittedFacts: ue,
      stageCues: de
    };
  }, O = (C, E, M) => {
    const w = E ?? (C == null ? void 0 : C.meta.turnUid) ?? "", j = M ?? (C == null ? void 0 : C.meta.swipeUid) ?? "", D = d.isCompatibleWith(w, j) ? d.getDraft() : null, q = {};
    if (C)
      for (const Z of Object.keys(C.namespaces))
        q[Z] = Pe(C.namespaces[Z]);
    if (D)
      for (const Z of Object.keys(D.draftNamespaces))
        q[Z] = Pe(D.draftNamespaces[Z]);
    for (const [Z, ae] of m.entries())
      if (!Object.hasOwn(q, Z)) {
        const ie = ae.resolveBaseState(C);
        ie.ok && Ot(ie.state).ok && (q[Z] = Pe(ie.state));
      }
    const se = D ? { ...D.logicalClock } : C != null && C.meta.logicalClock ? { ...C.meta.logicalClock } : { ...Jp };
    return { namespaces: q, logicalClock: se, compatibleDraft: D };
  }, K = (C) => {
    var le, me;
    const E = O(
      C.baseEnvelope,
      C.baseTurnUid,
      C.baseSwipeUid
    ), M = Ce(
      Pe(E.namespaces)
    ), w = Ce({ ...E.logicalClock }), j = (((le = E.compatibleDraft) == null ? void 0 : le.actionSeq) ?? 0) + 1, D = (T, I) => ({
      ok: !1,
      failureCode: T,
      reason: I,
      draftNamespaces: M,
      logicalClock: w,
      emittedEvents: [],
      emittedFacts: [],
      stageCues: [],
      stagedDraft: d.getDraft()
    }), q = C.params ?? {}, se = Ot(q);
    if (!se.ok)
      return D(
        "NON_SERIALIZABLE_STATE",
        `Action params not serializable at ${se.path}: ${se.detail}`
      );
    const Z = Ce(Pe(q)), ae = Pe(
      E.namespaces
    );
    let ie = { ...E.logicalClock };
    const ue = [], de = [], te = [];
    if (C.pluginId === "kernel" && C.actionType === Po)
      ue.push({
        sourcePluginId: "kernel",
        hop: 1,
        input: {
          type: Po,
          payload: Z
        }
      });
    else {
      const T = m.get(C.pluginId);
      if (!T)
        return D("PLUGIN_NOT_FOUND", `Plugin '${C.pluginId}' is not registered`);
      const I = g.get(C.pluginId);
      if ((I == null ? void 0 : I.status) === "circuit_open")
        return D("PLUGIN_CIRCUIT_OPEN", `Plugin '${C.pluginId}' circuit breaker is open`);
      if (!f.isModuleActive(C.pluginId))
        return D("PLUGIN_INACTIVE", `Plugin '${C.pluginId}' is currently inactive`);
      if (!T.handleAction)
        return D(
          "ACTION_NOT_SUPPORTED",
          `Plugin '${C.pluginId}' does not implement handleAction`
        );
      const re = Ce(Pe(ae[C.pluginId])), ce = N(
        ae,
        ie,
        C.baseTurnUid,
        C.baseSwipeUid,
        j
      );
      let z;
      try {
        z = T.handleAction(re, C.actionType, Z, ce);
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
      if (ae[C.pluginId] = Ce(Pe(z.nextState)), z.cues && z.cues.length > 0) {
        const he = Hs(z.cues);
        if (!he.ok)
          return D("NON_SERIALIZABLE_STATE", he.message);
        te.push(...he.cues);
      }
      if (z.actionFacts && z.actionFacts.length > 0 && de.push(
        ...ev(
          z.actionFacts,
          C.pluginId,
          C.actionType,
          j,
          C.nowMs,
          C.baseTurnUid,
          C.baseSwipeUid,
          0
        )
      ), z.events && z.events.length > 0)
        for (const he of z.events)
          ue.push({
            sourcePluginId: C.pluginId,
            hop: 1,
            input: he
          });
    }
    const G = _(
      ue,
      ae,
      ie,
      C.baseTurnUid,
      C.baseSwipeUid,
      j,
      C.nowMs,
      de.length
    );
    if (!G.ok)
      return D(
        G.failureCode ?? "TRANSACTION_REJECTED",
        G.reason ?? "Event cascade rejected"
      );
    ie = G.logicalClock;
    const ne = Ce([...de, ...G.emittedFacts]), ee = Ce([...te, ...G.stageCues]), oe = Ce(
      Pe(ae)
    ), F = Ce({ ...ie });
    let R = d.getDraft();
    return C.persistToStagedDraft !== !1 && (R = d.commitDraftStep({
      baseTurnUid: C.baseTurnUid,
      baseSwipeUid: C.baseSwipeUid,
      updatedAtMs: C.nowMs,
      activeRealmId: ((me = f.getActiveRealm()) == null ? void 0 : me.realmId) ?? null,
      logicalClock: F,
      draftNamespaces: oe,
      appendedFacts: ne
    })), {
      ok: !0,
      draftNamespaces: oe,
      logicalClock: F,
      emittedEvents: Ce(G.emittedEvents),
      emittedFacts: ne,
      stageCues: ee,
      stagedDraft: R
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
    registerPlugin(C) {
      if (!C.id || C.id.trim().length === 0)
        throw new Error("Plugin id must be a non-empty string");
      if (!Number.isInteger(C.schemaVersion) || C.schemaVersion < 1)
        throw new Error(`Plugin '${C.id}' schemaVersion must be a positive integer`);
      if (m.has(C.id))
        throw new Error(`Plugin '${C.id}' is already registered`);
      const E = f.registerModule(C.id, C.manifest);
      m.set(C.id, y1(C, E)), g.set(C.id, {
        consecutiveFailures: 0,
        status: "healthy"
      });
    },
    unregisterPlugin(C) {
      return g.delete(C), f.unregisterModule(C), m.delete(C);
    },
    listPluginIds() {
      return [...m.keys()];
    },
    getPluginManifest(C) {
      return f.getManifest(C);
    },
    setModuleEnabled(C, E) {
      return f.setModuleEnabled(C, E);
    },
    enterRealm(C) {
      return f.enterRealm(C);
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
    resetPluginCircuit(C) {
      const E = g.get(C);
      return E ? (E.consecutiveFailures = 0, E.status = "healthy", delete E.lastError, delete E.trippedAtMs, !0) : !1;
    },
    formatSummaries(C) {
      const E = {};
      if (!C)
        return E;
      for (const [M, w] of m.entries()) {
        const j = g.get(M);
        if ((j == null ? void 0 : j.status) !== "circuit_open" && f.isModuleActive(M) && Object.hasOwn(C.namespaces, M))
          try {
            E[M] = w.formatSummary(C.namespaces[M]);
          } catch {
          }
      }
      return E;
    },
    dispatchAction: K,
    tickClock(C) {
      const E = {};
      return C.payload.turnsDelta !== void 0 && (E.turnsDelta = C.payload.turnsDelta), C.payload.hoursDelta !== void 0 && (E.hoursDelta = C.payload.hoursDelta), C.payload.minutesDelta !== void 0 && (E.minutesDelta = C.payload.minutesDelta), C.payload.reason !== void 0 && (E.reason = C.payload.reason), K({
        pluginId: "kernel",
        actionType: Po,
        params: E,
        baseEnvelope: C.baseEnvelope,
        baseTurnUid: C.baseTurnUid,
        baseSwipeUid: C.baseSwipeUid,
        nowMs: C.nowMs,
        ...C.persistToStagedDraft !== void 0 ? { persistToStagedDraft: C.persistToStagedDraft } : {}
      });
    },
    assembleContext(C) {
      var Z, ae, ie;
      const E = O(
        C.baseEnvelope,
        ((Z = C.baseEnvelope) == null ? void 0 : Z.meta.turnUid) ?? "",
        ((ae = C.baseEnvelope) == null ? void 0 : ae.meta.swipeUid) ?? ""
      ), M = f.getOrderedActiveModuleIds(h()), w = S(E.namespaces, E.logicalClock), j = [], D = [], q = {};
      for (const ue of M) {
        const de = m.get(ue);
        if (de && (de.gmPrompt && de.gmPrompt.trim().length > 0 && j.push({
          pluginId: ue,
          order: de.manifest.order,
          gmPrompt: de.gmPrompt
        }), Object.hasOwn(E.namespaces, ue))) {
          const te = Ce(Pe(E.namespaces[ue]));
          try {
            const G = de.formatSummary(te);
            G.trim().length > 0 && (q[ue] = G);
          } catch {
          }
          if (de.buildCodexEntries)
            try {
              const G = de.buildCodexEntries(te, w);
              Array.isArray(G) && D.push(...G);
            } catch {
            }
        }
      }
      const se = C.includeDicePool ? e1({
        turnUid: C.turnUid,
        swipeUid: C.swipeUid
      }) : null;
      return o1({
        activeModulePrompts: j,
        activeRealm: f.getActiveRealm(),
        ...C.recentMessages ? { recentMessages: C.recentMessages } : {},
        ...C.queryText !== void 0 ? { queryText: C.queryText } : {},
        dynamicCodexEntries: D,
        ...C.staticWorldbookEntries ? { staticWorldbookEntries: C.staticWorldbookEntries } : {},
        activeSummaries: q,
        pendingFacts: ((ie = E.compatibleDraft) == null ? void 0 : ie.pendingFacts) ?? [],
        logicalClock: Wp(E.logicalClock) ? E.logicalClock : null,
        dicePool: se,
        ...C.denoiseRules ? { denoiseRules: C.denoiseRules } : {},
        ...C.maxCodexBytes !== void 0 ? { maxCodexBytes: C.maxCodexBytes } : {},
        ...C.codexScanWindow !== void 0 ? { codexScanWindow: C.codexScanWindow } : {},
        ...C.promptPacks ? { promptPacks: C.promptPacks } : {},
        ...C.promptOverrides ? { promptOverrides: C.promptOverrides } : {},
        ...C.includePluginGmPrompts !== void 0 ? { includePluginGmPrompts: C.includePluginGmPrompts } : {},
        ...C.includeDynamicCodex !== void 0 ? { includeDynamicCodex: C.includeDynamicCodex } : {}
      });
    },
    buildDeclarativePanels(C) {
      const E = O(
        C,
        (C == null ? void 0 : C.meta.turnUid) ?? "",
        (C == null ? void 0 : C.meta.swipeUid) ?? ""
      ), M = f.getOrderedActiveModuleIds(h()), w = S(E.namespaces, E.logicalClock), j = [];
      for (const D of M) {
        const q = m.get(D);
        if (q != null && q.buildDeclarativePanel && Object.hasOwn(E.namespaces, D))
          try {
            const se = Ce(Pe(E.namespaces[D])), Z = q.buildDeclarativePanel(se, w);
            if (Z !== null && Ot(Z).ok) {
              const ie = Ce(Pe(Z));
              j.push({
                spec: ie,
                order: Z.order ?? q.manifest.order
              });
            }
          } catch {
          }
      }
      return j.sort((D, q) => D.order !== q.order ? D.order - q.order : D.spec.pluginId < q.spec.pluginId ? -1 : D.spec.pluginId > q.spec.pluginId ? 1 : 0), Ce(j.map((D) => D.spec));
    },
    commitTurn(C) {
      if (C.token !== void 0) {
        const z = c.validate(C.token);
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
      const E = C.ancestorState ? Ce({
        meta: {
          ...C.ancestorState.meta,
          schemaVersions: { ...C.ancestorState.meta.schemaVersions }
        },
        namespaces: Pe(C.ancestorState.namespaces)
      }) : null, M = (E == null ? void 0 : E.meta.turnUid) ?? "", w = (E == null ? void 0 : E.meta.swipeUid) ?? "", j = d.isCompatibleWith(M, w) ? d.getDraft() : null;
      let D = j ? { ...j.logicalClock } : E != null && E.meta.logicalClock ? { ...E.meta.logicalClock } : { ...Jp };
      const q = [], se = [], Z = C.rawDeltas ?? {}, ae = [], ie = {}, ue = {}, de = [...m.values()];
      for (const z of de) {
        const ye = g.get(z.id), he = z.manifest.criticality === "optional";
        if ((ye == null ? void 0 : ye.status) === "circuit_open") {
          se.push(z.id), j && Object.hasOwn(j.draftNamespaces, z.id) ? (ie[z.id] = Pe(j.draftNamespaces[z.id]), ue[z.id] = z.schemaVersion) : E && Object.hasOwn(E.namespaces, z.id) && (ie[z.id] = Pe(E.namespaces[z.id]), ue[z.id] = E.meta.schemaVersions[z.id] ?? z.schemaVersion);
          continue;
        }
        if (!f.isModuleActive(z.id)) {
          j && Object.hasOwn(j.draftNamespaces, z.id) ? (ie[z.id] = Pe(j.draftNamespaces[z.id]), ue[z.id] = z.schemaVersion) : E && Object.hasOwn(E.namespaces, z.id) && (ie[z.id] = Pe(E.namespaces[z.id]), ue[z.id] = E.meta.schemaVersions[z.id] ?? z.schemaVersion);
          continue;
        }
        const fe = z.resolveBaseState(E, j == null ? void 0 : j.draftNamespaces);
        if (!fe.ok) {
          q.push({
            pluginId: z.id,
            phase: fe.phase,
            message: fe.message
          }), y(z.id, fe.message, C.updatedAtMs), E && Object.hasOwn(E.namespaces, z.id) && (ie[z.id] = Pe(E.namespaces[z.id]), ue[z.id] = E.meta.schemaVersions[z.id] ?? z.schemaVersion);
          continue;
        }
        const ve = Ot(fe.state);
        if (!ve.ok) {
          const Te = `Non-serializable base state at ${ve.path}: ${ve.detail}`;
          q.push({
            pluginId: z.id,
            phase: "serialize",
            message: Te
          }), y(z.id, Te, C.updatedAtMs);
          continue;
        }
        const Ne = Ce(Pe(fe.state)), We = Object.hasOwn(Z, z.id);
        if (z.manifest.extractionMode === "none" && !We) {
          ie[z.id] = Ne, ue[z.id] = z.schemaVersion, ae.push({
            entry: z,
            frozenBaseState: Ne,
            validatedDelta: void 0,
            skipReduce: !0
          });
          continue;
        }
        const ct = We ? Z[z.id] : {};
        let it;
        try {
          const Te = z.validateDelta(ct);
          if (!Te.ok) {
            if (q.push({
              pluginId: z.id,
              phase: "validate",
              message: Te.message
            }), he) {
              y(z.id, Te.message, C.updatedAtMs), ie[z.id] = Ne, ue[z.id] = z.schemaVersion;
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
              skippedCircuitOpenPlugins: se,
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
          }), y(z.id, pt, C.updatedAtMs), ie[z.id] = Ne, ue[z.id] = z.schemaVersion;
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
            y(z.id, Te, C.updatedAtMs), ie[z.id] = Ne, ue[z.id] = z.schemaVersion;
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
            skippedCircuitOpenPlugins: se,
            circuitStates: v()
          };
        }
        ae.push({
          entry: z,
          frozenBaseState: Ne,
          validatedDelta: Ce(Pe(it)),
          skipReduce: !1
        });
      }
      const te = /* @__PURE__ */ new Set(), G = [], ne = [], ee = {};
      for (const z of ae)
        ee[z.entry.id] = z.frozenBaseState;
      for (const z of ae) {
        if (z.skipReduce) {
          te.add(z.entry.id);
          continue;
        }
        const ye = z.entry.manifest.criticality === "optional";
        try {
          let he;
          if (z.entry.reduceV2) {
            const ve = N(
              ee,
              D,
              C.turnUid,
              C.swipeUid,
              0
            ), Ne = z.entry.reduceV2(z.frozenBaseState, z.validatedDelta, ve);
            if (h1(Ne)) {
              if (Ne.rejected === !0) {
                if (q.push({
                  pluginId: z.entry.id,
                  phase: "reduce",
                  message: Ne.reason
                }), ye) {
                  y(z.entry.id, Ne.reason, C.updatedAtMs), ie[z.entry.id] = z.frozenBaseState, ue[z.entry.id] = z.entry.schemaVersion;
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
                  skippedCircuitOpenPlugins: se,
                  circuitStates: v()
                };
              }
              if (he = Ne.nextState, Ne.cues && Ne.cues.length > 0) {
                const We = Hs(Ne.cues);
                We.ok && ne.push(...We.cues);
              }
              if (Ne.events && Ne.events.length > 0)
                for (const We of Ne.events)
                  G.push({
                    sourcePluginId: z.entry.id,
                    hop: 1,
                    input: We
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
            }), y(z.entry.id, ve, C.updatedAtMs), ie[z.entry.id] = z.frozenBaseState, ue[z.entry.id] = z.entry.schemaVersion;
            continue;
          }
          ie[z.entry.id] = Ce(Pe(he)), ue[z.entry.id] = z.entry.schemaVersion, te.add(z.entry.id);
        } catch (he) {
          const fe = Pl(he);
          q.push({
            pluginId: z.entry.id,
            phase: "reduce",
            message: fe
          }), y(z.entry.id, fe, C.updatedAtMs), ie[z.entry.id] = z.frozenBaseState, ue[z.entry.id] = z.entry.schemaVersion;
        }
      }
      if (C.clockTick) {
        const z = {};
        C.clockTick.turnsDelta !== void 0 && (z.turnsDelta = C.clockTick.turnsDelta), C.clockTick.hoursDelta !== void 0 && (z.hoursDelta = C.clockTick.hoursDelta), C.clockTick.minutesDelta !== void 0 && (z.minutesDelta = C.clockTick.minutesDelta), C.clockTick.reason !== void 0 && (z.reason = C.clockTick.reason), G.push({
          sourcePluginId: "kernel",
          hop: 1,
          input: {
            type: Po,
            payload: z
          }
        });
      }
      if (G.length > 0) {
        const z = _(
          G,
          ie,
          D,
          C.turnUid,
          C.swipeUid,
          0,
          C.updatedAtMs,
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
            skippedCircuitOpenPlugins: se,
            circuitStates: v()
          };
        D = z.logicalClock, ne.push(...z.stageCues);
      }
      const oe = Object.keys(ie).sort(), F = {}, R = {};
      for (const z of oe) {
        F[z] = ie[z];
        const ye = ue[z];
        ye !== void 0 && (R[z] = ye);
      }
      const le = f.getActiveRealm(), me = [...m.keys()].some(
        (z) => !f.isModuleActive(z)
      ), T = f.getOrderedActiveModuleIds(h()), I = Wp(D) || (E == null ? void 0 : E.meta.logicalClock) !== void 0, re = Ce({
        meta: {
          turnUid: C.turnUid,
          swipeUid: C.swipeUid,
          contentFingerprint: xn(C.content),
          status: "committed",
          updatedAtMs: C.updatedAtMs,
          schemaVersions: R,
          ...le !== null ? { activeRealmId: le.realmId } : {},
          ...me || le !== null ? { enabledModuleIds: T } : {},
          ...I ? { logicalClock: D } : {}
        },
        namespaces: F
      }), ce = o.encode(re);
      if (!ce.ok)
        return {
          status: "sync_failed",
          failureReason: "CODEC_REJECTED",
          envelope: null,
          encodeResult: ce,
          budgetWarning: ce.warning,
          stageCues: [],
          pluginErrors: q,
          skippedCircuitOpenPlugins: se,
          circuitStates: v()
        };
      j !== null && d.consumeIfCompatible(M, w);
      for (const z of ae) {
        const ye = z.entry.id;
        if (te.has(ye)) {
          if (!z.entry.postCommit) {
            b(ye);
            continue;
          }
          try {
            const he = z.entry.postCommit(re.namespaces, i), fe = Hs(he);
            if (!fe.ok) {
              q.push({
                pluginId: ye,
                phase: "postCommit",
                message: fe.message
              }), y(ye, fe.message, C.updatedAtMs);
              continue;
            }
            ne.push(...fe.cues), b(ye);
          } catch (he) {
            const fe = Pl(he);
            q.push({
              pluginId: ye,
              phase: "postCommit",
              message: fe
            }), y(ye, fe, C.updatedAtMs);
          }
        }
      }
      return C.token !== void 0 && c.completeToken(C.token), {
        status: "committed",
        envelope: re,
        encodeResult: ce,
        budgetWarning: ce.warning,
        stageCues: Ce(ne),
        pluginErrors: q,
        skippedCircuitOpenPlugins: se,
        circuitStates: v()
      };
    },
    dispose() {
      d.discard(), c.dispose();
    }
  };
}
function x1(n, i, o, r, c) {
  return {
    chatId: n,
    sendDate: i,
    normalizedContentFingerprint: xn(o),
    envelope: r,
    savedAtMs: c
  };
}
function ud(n, i, o = bd) {
  const r = Math.max(1, Math.floor(o)), c = n.filter((m) => m.chatId !== i.chatId), d = n.filter((m) => m.chatId === i.chatId).concat(i).sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-r);
  return [...c, ...d];
}
function S1(n, i, o = sd, r = bd) {
  const c = ud(n, i, r), f = Math.max(1, Math.floor(o));
  return [...c].sort((m, g) => m.savedAtMs - g.savedAtMs).slice(-f);
}
function _1(n, i) {
  return n === null ? !0 : n.meta.updatedAtMs < i.meta.updatedAtMs;
}
function A1(n, i, o, r) {
  if (n.chatId !== i)
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry: n
    };
  const f = (r ?? su()).decode(n.envelope);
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
    const y = v.swipes && v.activeSwipeIndex >= 0 && v.activeSwipeIndex < v.swipes.length ? v.swipes[v.activeSwipeIndex] : void 0, b = (y == null ? void 0 : y.sendDate) ?? v.sendDate, S = (y == null ? void 0 : y.content) ?? v.content, N = xn(S);
    if (b === n.sendDate && N === n.normalizedContentFingerprint) {
      d = v.messageIndex, m = v.activeSwipeIndex, g = "active", h = y ? y.existingEnvelope : v.existingEnvelope;
      break;
    }
    if (v.swipes && v.swipes.length > 0) {
      for (let _ = 0; _ < v.swipes.length; _++) {
        if (_ === v.activeSwipeIndex)
          continue;
        const O = v.swipes[_];
        if (!O)
          continue;
        const K = O.sendDate ?? v.sendDate, C = xn(O.content);
        if (K === n.sendDate && C === n.normalizedContentFingerprint) {
          d = v.messageIndex, m = _, g = "swipe_scan", h = O.existingEnvelope;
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
  } : _1(h, f) ? {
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
function C1(n, i, o, r) {
  const c = su(), f = [], d = /* @__PURE__ */ new Map();
  for (const m of n) {
    const g = A1(m, i, o, c);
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
const E1 = Ce({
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
    lockedSwipeDebounceMs: ru
  }
}), N1 = Ce({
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
}), T1 = Ce({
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
}), M1 = Ce({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: !0,
  consoleErrorCount: 0,
  pageErrorCount: 0
}), k1 = Ce({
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
  promptStoreKey: ou,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: !1
}), D1 = Ce({
  probeId: "f",
  releaseBranch: "st-release",
  v001Files: ["index.js", "legacy-v1.txt", "manifest.json"],
  duplicatePublishSkipped: !0,
  v002Files: ["index.js", "manifest.json"],
  removedLegacyFiles: ["legacy-v1.txt"],
  ffOnlyPullExitCode: 0,
  forcePushUsed: !1
});
Ce({
  environment: {
    stVersion: "1.19.1",
    stCommit: "82b64a4",
    viewport: "390x844",
    consoleErrors: 0,
    pageErrors: 0
  },
  probeA: E1,
  probeB: N1,
  probeC: T1,
  probeD: M1,
  probeE: k1,
  probeF: D1
});
const O1 = 200;
function w1(n) {
  var g, h, v, y, b, S, N, _;
  const i = [], o = /* @__PURE__ */ new Set(), r = (O) => {
    if (O)
      for (const K of O)
        K.enabled && (o.has(K.uid) || (o.add(K.uid), i.push(K)));
  };
  r((g = n.worldbook) == null ? void 0 : g.entries), r((h = n.card) == null ? void 0 : h.embeddedLoreEntries), i.sort((O, K) => O.order - K.order);
  const c = i.slice(0, O1).map((O) => `${O.keys.length > 0 ? `[${O.keys.join(", ")}] ` : ""}${O.comment}: ${O.content}`), f = n.worldIdOverride ?? ((v = n.worldbook) == null ? void 0 : v.worldId) ?? (n.card ? `world_from_${n.card.characterId}` : "world_default"), d = n.characterIdOverride ?? ((y = n.card) == null ? void 0 : y.characterId) ?? "char_default", m = {
    sourceSpec: ((b = n.card) == null ? void 0 : b.spec) ?? "worldbook_only",
    characterName: ((S = n.card) == null ? void 0 : S.name) ?? "",
    worldbookName: ((N = n.worldbook) == null ? void 0 : N.name) ?? "",
    scenario: ((_ = n.card) == null ? void 0 : _.scenario) ?? "",
    tags: n.card ? [...n.card.tags] : [],
    activeLoreCount: c.length
  };
  return Ce({
    worldId: f,
    characterId: d,
    loreEntries: c,
    metadata: m
  });
}
const R1 = {
  lang: void 0,
  message: void 0,
  abortEarly: void 0,
  abortPipeEarly: void 0
};
// @__NO_SIDE_EFFECTS__
function Qv(n) {
  return R1;
}
let Gf;
// @__NO_SIDE_EFFECTS__
function j1(n) {
  return Gf == null ? void 0 : Gf.get(n);
}
let Yf;
// @__NO_SIDE_EFFECTS__
function U1(n) {
  return Yf == null ? void 0 : Yf.get(n);
}
let Xf;
// @__NO_SIDE_EFFECTS__
function z1(n, i) {
  var o;
  return (o = Xf == null ? void 0 : Xf.get(n)) == null ? void 0 : o.get(i);
}
// @__NO_SIDE_EFFECTS__
function $1(n) {
  var o, r;
  const i = typeof n;
  return i === "string" ? `"${n}"` : i === "number" || i === "bigint" || i === "boolean" ? `${n}` : i === "object" || i === "function" ? (n && ((r = (o = Object.getPrototypeOf(n)) == null ? void 0 : o.constructor) == null ? void 0 : r.name)) ?? "null" : i;
}
function qi(n, i, o, r, c) {
  const f = c && "input" in c ? c.input : o.value, d = (c == null ? void 0 : c.expected) ?? n.expects ?? null, m = (c == null ? void 0 : c.received) ?? /* @__PURE__ */ $1(f), g = {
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
  }, h = n.kind === "schema", v = (c == null ? void 0 : c.message) ?? n.message ?? /* @__PURE__ */ z1(n.reference, g.lang) ?? (h ? /* @__PURE__ */ U1(g.lang) : null) ?? r.message ?? /* @__PURE__ */ j1(g.lang);
  v !== void 0 && (g.message = typeof v == "function" ? v(g) : v), h && (o.typed = !1), o.issues ? o.issues.push(g) : o.issues = [g];
}
// @__NO_SIDE_EFFECTS__
function L1(n, i) {
  return Object.prototype.hasOwnProperty.call(n, i) && i !== "__proto__" && i !== "prototype" && i !== "constructor";
}
function sr(n) {
  return n["~standard"] = {
    version: 1,
    vendor: "valibot",
    validate: (i) => n["~run"]({ value: i }, /* @__PURE__ */ Qv())
  }, n;
}
// @__NO_SIDE_EFFECTS__
function Zv(n, i) {
  return {
    kind: "validation",
    type: "max_length",
    reference: Zv,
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
function Jv(n, i) {
  return {
    kind: "validation",
    type: "min_length",
    reference: Jv,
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
function B1(n, i, o) {
  return typeof n.fallback == "function" ? n.fallback(i, o) : n.fallback;
}
// @__NO_SIDE_EFFECTS__
function H1(n, i, o) {
  return typeof n.default == "function" ? n.default(i, o) : n.default;
}
// @__NO_SIDE_EFFECTS__
function Wv(n, i) {
  return sr({
    kind: "schema",
    type: "object",
    reference: Wv,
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
            const h = g ? c[d] : /* @__PURE__ */ H1(m), v = m["~run"]({ value: h }, r);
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
          } else if (m.fallback !== void 0) o.value[d] = /* @__PURE__ */ B1(m);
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
function e0(n, i, o) {
  return sr({
    kind: "schema",
    type: "record",
    reference: e0,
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
        for (const g in f) if (/* @__PURE__ */ L1(f, g)) {
          const h = f[g], v = this.key["~run"]({ value: g }, c);
          if (v.issues) {
            const b = {
              type: "object",
              origin: "key",
              input: f,
              key: g,
              value: h
            };
            for (const S of v.issues)
              S.path = [b], (d = r.issues) == null || d.push(S);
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
            for (const S of y.issues)
              S.path ? S.path.unshift(b) : S.path = [b], (m = r.issues) == null || m.push(S);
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
function t0(n) {
  return sr({
    kind: "schema",
    type: "string",
    reference: t0,
    expects: "string",
    async: !1,
    message: n,
    "~run"(i, o) {
      return typeof i.value == "string" ? i.typed = !0 : qi(this, "type", i, o), i;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function n0() {
  return sr({
    kind: "schema",
    type: "unknown",
    reference: n0,
    expects: "unknown",
    async: !1,
    "~run"(n) {
      return n.typed = !0, n;
    }
  });
}
// @__NO_SIDE_EFFECTS__
function I1(...n) {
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
function P1(n, i, o) {
  const r = n["~run"]({ value: i }, /* @__PURE__ */ Qv());
  return {
    typed: r.typed,
    success: !r.issues,
    output: r.value,
    issues: r.issues
  };
}
const Is = /<UpdateVariable\b[^>]*>([\s\S]*?)<\/UpdateVariable>/gi;
function q1(n) {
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
function V1(n) {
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
function G1(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function tv(n) {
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
    if (G1(c))
      return c;
  } catch {
    return null;
  }
  return null;
}
function Y1(n) {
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
function X1(n) {
  const { found: i, block: o } = q1(n);
  if (!i)
    return { found: !1, rawBlock: "", calls: [] };
  if (o.length === 0)
    return { found: !0, rawBlock: "", calls: [] };
  const r = [];
  for (const { method: c, argStr: f } of Y1(o)) {
    const d = V1(f);
    if (c === "set" && d.length >= 2) {
      const m = rl(d[0] ?? ""), g = (d[1] ?? "").trim();
      if (m)
        if (g.startsWith("{") && g.endsWith("}")) {
          const h = tv(g);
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
          const v = tv(h);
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
function nv(n, i, o) {
  const r = n[i] ?? {};
  n[i] = { ...r, ...o };
}
function F1(n) {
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
function K1(n, i) {
  var g, h, v;
  const o = X1(n);
  if (!o.found)
    return { found: !1, rawBlock: "", deltas: {} };
  const r = i ?? [], c = {};
  if (r.length === 0)
    return { found: !0, rawBlock: o.rawBlock, deltas: c };
  const f = r.filter((y) => !y.compileBatch), d = r.filter((y) => typeof y.compileBatch == "function"), m = [];
  for (const y of o.calls) {
    const b = F1(y);
    let S = !1;
    for (const N of f) {
      const _ = (g = N.methods) == null ? void 0 : g.includes(b.method), O = b.path, K = O !== void 0 && ((h = N.pathPrefixes) == null ? void 0 : h.some((E) => O.startsWith(E)));
      if (!_ && !K)
        continue;
      const C = N.translate(b);
      C && Object.keys(C).length > 0 && (nv(c, N.pluginId, C), S = !0);
    }
    S || m.push(b);
  }
  if (d.length > 0 && m.length > 0)
    for (const y of d) {
      const b = (v = y.compileBatch) == null ? void 0 : v.call(y, m);
      b && Object.keys(b).length > 0 && nv(c, y.pluginId, b);
    }
  return { found: !0, rawBlock: o.rawBlock, deltas: c };
}
function Q1(n) {
  let i = n.replace(/<think\b[^>]*>[\s\S]*?<\/think>/gi, "");
  const o = /<\/think>/gi;
  let r = -1;
  for (let f = o.exec(i); f !== null; f = o.exec(i))
    r = f.index + f[0].length;
  r >= 0 && (i = i.slice(r));
  const c = i.search(/<think\b[^>]*>/i);
  return c >= 0 && (i = i.slice(0, c)), i.trim();
}
function Z1(n) {
  var r;
  const i = [], o = /```(?:json|JSON)?[ \t]*\r?\n([\s\S]*?)```/g;
  for (let c = o.exec(n); c !== null; c = o.exec(n)) {
    const f = (r = c[1]) == null ? void 0 : r.trim();
    f && f.length > 0 && i.push(f);
  }
  return i;
}
function J1(n) {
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
const W1 = /* @__PURE__ */ Wv({
  deltas: /* @__PURE__ */ e0(/* @__PURE__ */ I1(/* @__PURE__ */ t0(), /* @__PURE__ */ Jv(1), /* @__PURE__ */ Zv(64)), /* @__PURE__ */ n0())
});
function eS(n) {
  const i = /* @__PURE__ */ P1(W1, n);
  return i.success ? { ok: !0, data: i.output } : { ok: !1, reason: i.issues.map((r) => r.message).join("; ") || "Invalid sub-API envelope" };
}
function av(n, i) {
  var d;
  let o;
  try {
    o = JSON.parse(n);
  } catch (m) {
    return { ok: !1, code: "ENVELOPE_INVALID", reason: `JSON parse failed: ${m instanceof Error ? m.message : "JSON parse error"}` };
  }
  const r = eS(o);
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
function tS(n, i, o) {
  var N;
  const r = Q1(n);
  if (r.length === 0)
    return {
      ok: !1,
      code: "EMPTY_RESPONSE",
      reason: "Sub-API reply is empty after stripping <think> tags",
      strippedText: r,
      candidateCount: 0
    };
  const c = /* @__PURE__ */ new Map();
  for (const _ of i)
    c.set(_.id, _);
  let f = 0;
  const d = (_, O) => {
    let K = null;
    for (let C = _.length - 1; C >= 0; C--) {
      const E = _[C];
      if (!E) continue;
      f++;
      const M = av(E, c);
      if (M.ok)
        return {
          hit: {
            ok: !0,
            stage: O,
            matchedSlice: E,
            deltas: M.deltas,
            candidateCount: f,
            optionalPluginErrors: M.optionalPluginErrors
          }
        };
      (!K || M.code === "PLUGIN_SCHEMA_INVALID") && (K = { code: M.code, reason: M.reason });
    }
    return { hit: null, error: K };
  }, m = Z1(r), g = d(m, "fence");
  if (g.hit)
    return g.hit;
  const h = J1(r), v = d(h, "balanced_brace");
  if (v.hit)
    return v.hit;
  const y = [];
  for (const _ of i)
    _.dslRoute && y.push(_.dslRoute);
  o && y.push(...o);
  const b = K1(r, y);
  if (b.found) {
    f++;
    const _ = JSON.stringify({ deltas: b.deltas }), O = av(_, c);
    return O.ok ? {
      ok: !0,
      stage: "update_variable_dsl",
      matchedSlice: b.rawBlock,
      deltas: O.deltas,
      candidateCount: f,
      optionalPluginErrors: O.optionalPluginErrors
    } : {
      ok: !1,
      code: O.code,
      reason: O.reason,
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
  const S = ((N = g.error) == null ? void 0 : N.code) === "PLUGIN_SCHEMA_INVALID" ? g.error : v.error ?? g.error;
  return {
    ok: !1,
    code: S ? S.code : "ENVELOPE_INVALID",
    reason: S ? S.reason : "All JSON candidates failed validation",
    strippedText: r,
    candidateCount: f
  };
}
const nS = 2e3, aS = 4e3;
function a0(n) {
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
function lv(n, i, o) {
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
      const g = vd(d, i);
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
function lS(n) {
  var ae, ie, ue, de, te, G, ne;
  const i = Math.max(
    128,
    n.maxAncestorSummaryChars ?? nS
  ), o = Math.max(256, n.maxStoryChars ?? aS), r = lv(n.ancestorSummary, i, !1), c = lv(n.latestStory, o, !0), { extractable: f, skippedIds: d } = a0(n.plugins), m = f.map((ee) => ee.id), g = new Set(m), h = f.map((ee) => {
    var le;
    const oe = Object.entries(ee.extractionSpec.collectionCaps).map(([me, T]) => `${me}<=${T}`).join(", "), F = oe.length > 0 ? ` [caps: ${oe}]` : "", R = ((le = ee.manifest) == null ? void 0 : le.criticality) === "optional" ? " (optional)" : "";
    return `- "${ee.id}"${R}: ${ee.extractionSpec.promptHint}${F}`;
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
  ), S = qs(
    n.promptPacks,
    n.promptOverrides,
    g,
    "slot4_tail"
  ), N = [];
  N.push(...Ps(n.customPrompts, "slot1_head"));
  const _ = ((ae = n.charterPrompt) == null ? void 0 : ae.trim()) ?? "";
  _.length > 0 && N.push(_), N.push(...v.texts), _.length === 0 && !v.hasCharter ? N.push(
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
  const O = ((ie = n.anomalyPatchPrompt) == null ? void 0 : ie.trim()) ?? "";
  O.length > 0 && N.push(O), N.push(...y.texts);
  const K = ((ue = n.extraNote) == null ? void 0 : ue.trim()) ?? "";
  K.length > 0 && N.push(`<user_custom_compiler_note>
${K}
</user_custom_compiler_note>`), N.push(...Ps(n.customPrompts, "slot2_after_dsl"));
  const C = N.join(`

`), E = [];
  E.push(...b.texts), E.push(...Ps(n.customPrompts, "slot3_before_scene"));
  const M = ["[ANCESTOR_STATE_SUMMARY]", r.value || "(initial state)"], w = ((de = n.userInput) == null ? void 0 : de.trim()) ?? "";
  w.length > 0 && M.push("", "[USER_INPUT]", w), M.push("", "[LATEST_STORY_FLOOR]", c.value || "(empty story)"), E.push(M.join(`
`));
  const j = ((te = n.overrideHint) == null ? void 0 : te.trim()) ?? "";
  j.length > 0 && E.push(
    `<override_hint priority="HIGHEST">
用户已明确指定本轮人工纠偏指令，必须优先执行并覆盖正文模糊处：
${j}
</override_hint>`
  ), E.push(...S.texts);
  const D = ((G = n.tailLockPrompt) == null ? void 0 : G.trim()) ?? "";
  D.length > 0 && E.push(D), E.push(...Ps(n.customPrompts, "slot4_tail"));
  const q = ((ne = n.repairFeedback) == null ? void 0 : ne.trim()) ?? "";
  q.length > 0 && E.push(
    `<syntax_repair_feedback>
你上一次的输出未通过结构与 Schema 校验，失败原因：${q}。
请勿解释，不要道歉，严格修正语法与字段范围后仅重新输出单个合法 JSON 对象：{"deltas": {...}} 或合法 <UpdateVariable> 指令。
</syntax_repair_feedback>`
  );
  const se = E.join(`

`), Z = sl(C) + sl(se);
  return {
    systemPrompt: C,
    userPrompt: se,
    estimatedBytes: Z,
    activePluginIds: m,
    skippedPluginIds: d,
    storyTruncated: c.truncated,
    summaryTruncated: r.truncated,
    hasOverrideHint: j.length > 0,
    hasRepairFeedback: q.length > 0
  };
}
const iS = 20, oS = 600;
function rS(n, i = oS) {
  return n.length <= i ? n : `${n.slice(0, i)}...(truncated ${n.length - i} chars)`;
}
function l0(n = iS) {
  const i = Math.max(1, n), o = [];
  let r = 0;
  return {
    record(c) {
      r++;
      const f = {
        ...c,
        id: `diag_${r}`,
        rawReplyPreview: rS(c.rawReplyPreview)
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
const sS = 35e3, uS = 2, cS = 300;
function fS(n) {
  if (typeof n != "object" || n === null) return null;
  if ("status" in n) {
    const i = n.status;
    if (typeof i == "number" && Number.isFinite(i))
      return i;
  }
  return null;
}
function dS(n) {
  const i = n instanceof Error ? n.message : typeof n == "string" ? n : "Unknown sub-API error", o = i.toLowerCase(), r = fS(n);
  return n instanceof Error && n.name === "AbortError" || o.includes("abort") ? { kind: "aborted", retryable: !1, message: i } : r === 429 || o.includes("429") || o.includes("rate limit") || o.includes("too many requests") ? { kind: "rate_limited", retryable: !0, message: i } : r !== null && r >= 500 && r <= 599 || o.includes("network") || o.includes("fetch") || o.includes("econnreset") || o.includes("econnrefused") || o.includes("socket") || o.includes("temporarily unavailable") || o.includes("502") || o.includes("503") || o.includes("504") ? { kind: "network", retryable: !0, message: i } : { kind: "unknown", retryable: !1, message: i };
}
function mS(n, i, o) {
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
function gS(n) {
  const { scheduler: i } = n, o = n.createAbortController ?? yd, r = n.timeoutMs ?? sS, c = n.debounceMs ?? ru, f = Math.max(0, n.maxRetries ?? uS), d = Math.max(
    10,
    n.retryBaseDelayMs ?? cS
  ), m = Math.max(0, Math.min(2, n.maxRepairAttempts ?? 0)), g = n.diagnostics ?? l0(), h = n.validateToken;
  let v = !1, y = null, b = null, S = null;
  function N(E) {
    if (v)
      return { valid: !1, kind: "aborted", reason: "Sub-API orchestrator disposed" };
    if (!E)
      return { valid: !0 };
    if (E.signal.aborted)
      return { valid: !1, kind: "aborted", reason: "Concurrency token signal aborted" };
    if (h) {
      const M = h(E);
      if (!M.valid)
        return {
          valid: !1,
          kind: M.reason === "SIGNAL_ABORTED" ? "aborted" : "token_invalidated",
          reason: `Token invalidated: ${M.reason}`
        };
    }
    return { valid: !0 };
  }
  function _(E, M, w, j, D, q) {
    return g.record({
      timestampMs: i.now(),
      ...E.token ? { floorTurnUid: E.token.floorTurnUid, swipeUid: E.token.swipeUid } : {},
      ...E.provider ? { provider: E.provider } : {},
      failureKind: M,
      reason: w,
      rawReplyPreview: j,
      attempts: D,
      elapsedMs: q
    });
  }
  async function O(E, M, w, j) {
    const D = o();
    let q = !1;
    const se = () => {
      D.abort(j.reason ?? "Outer signal aborted");
    };
    j.aborted ? D.abort(j.reason ?? "Outer signal aborted") : j.addEventListener("abort", se);
    let Z = null;
    try {
      const ae = new Promise((de) => {
        Z = i.setTimeout(() => {
          q = !0, D.abort("SUBAPI_TIMEOUT"), de({ timedOut: !0 });
        }, r);
      }), ie = E({
        systemPrompt: M,
        userPrompt: w,
        signal: D.signal
      }).then((de) => ({ timedOut: !1, response: de })), ue = await Promise.race([ie, ae]);
      return ue.timedOut || q ? (ie.catch(() => {
      }), { timedOut: !0 }) : ue;
    } finally {
      Z !== null && i.clearTimeout(Z), j.removeEventListener("abort", se);
    }
  }
  async function K(E, M) {
    var ee, oe;
    const w = i.now(), { extractable: j } = a0(E.plugins);
    if (j.length === 0)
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
      const F = "No requestSubApi transport configured", R = _(E, "unknown", F, "", 0, i.now() - w);
      return {
        ok: !1,
        failureKind: "unknown",
        reason: F,
        floorStatusSuggestion: "sync_failed",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - w,
        diagnostic: R
      };
    }
    const q = N(E.token);
    if (!q.valid)
      return {
        ok: !1,
        failureKind: q.kind,
        reason: q.reason,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: i.now() - w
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
        elapsedMs: i.now() - w
      };
    const se = o(), Z = () => se.abort("TOKEN_ABORTED"), ae = () => se.abort("SUPERSEDED");
    (ee = E.token) == null || ee.signal.addEventListener("abort", Z), M == null || M.addEventListener("abort", ae);
    const ie = Math.max(
      0,
      Math.min(2, E.maxRepairAttempts ?? m)
    ), ue = (F) => lS({
      ancestorSummary: E.ancestorSummary,
      latestStory: E.latestStory,
      plugins: j,
      ...E.provider ? { provider: E.provider } : {},
      ...E.maxAncestorSummaryChars !== void 0 ? { maxAncestorSummaryChars: E.maxAncestorSummaryChars } : {},
      ...E.maxStoryChars !== void 0 ? { maxStoryChars: E.maxStoryChars } : {},
      ...E.userInput !== void 0 ? { userInput: E.userInput } : {},
      ...E.overrideHint !== void 0 ? { overrideHint: E.overrideHint } : {},
      ...E.charterPrompt !== void 0 ? { charterPrompt: E.charterPrompt } : {},
      ...E.anomalyPatchPrompt !== void 0 ? { anomalyPatchPrompt: E.anomalyPatchPrompt } : {},
      ...E.extraNote !== void 0 ? { extraNote: E.extraNote } : {},
      ...E.tailLockPrompt !== void 0 ? { tailLockPrompt: E.tailLockPrompt } : {},
      ...E.promptPacks ? { promptPacks: E.promptPacks } : {},
      ...E.promptOverrides ? { promptOverrides: E.promptOverrides } : {},
      ...E.customPrompts ? { customPrompts: E.customPrompts } : {},
      ...F !== void 0 ? { repairFeedback: F } : {}
    });
    let de = ue(), te = 0, G = 0, ne = 0;
    try {
      for (; ; ) {
        const F = N(E.token);
        if (!F.valid)
          return {
            ok: !1,
            failureKind: F.kind,
            reason: F.reason,
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: te,
            repairAttemptsUsed: ne,
            elapsedMs: i.now() - w
          };
        if (M != null && M.aborted)
          return {
            ok: !1,
            failureKind: "token_invalidated",
            reason: "Superseded by newer request",
            floorStatusSuggestion: "stale",
            retryable: !1,
            attempts: te,
            repairAttemptsUsed: ne,
            elapsedMs: i.now() - w
          };
        te++;
        try {
          const R = await O(
            D,
            de.systemPrompt,
            de.userPrompt,
            se.signal
          );
          if (R.timedOut) {
            const I = i.now() - w, re = `Sub-API request timed out after ${r}ms`, ce = _(E, "timeout", re, "", te, I);
            return {
              ok: !1,
              failureKind: "timeout",
              reason: re,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: te,
              repairAttemptsUsed: ne,
              elapsedMs: I,
              diagnostic: ce
            };
          }
          const le = N(E.token);
          if (!le.valid)
            return {
              ok: !1,
              failureKind: le.kind,
              reason: le.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: te,
              repairAttemptsUsed: ne,
              elapsedMs: i.now() - w
            };
          if (M != null && M.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded while awaiting sub-API response",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: te,
              repairAttemptsUsed: ne,
              elapsedMs: i.now() - w
            };
          const me = tS(
            R.response.rawText,
            j,
            E.dslRoutes
          ), T = i.now() - w;
          if (!me.ok) {
            if (ne < ie) {
              ne++, de = ue(me.reason);
              continue;
            }
            const I = _(
              E,
              "schema_invalid",
              me.reason,
              R.response.rawText,
              te,
              T
            );
            return {
              ok: !1,
              failureKind: "schema_invalid",
              reason: me.reason,
              floorStatusSuggestion: "sync_failed",
              retryable: !0,
              attempts: te,
              repairAttemptsUsed: ne,
              elapsedMs: T,
              diagnostic: I
            };
          }
          return {
            ok: !0,
            deltas: me.deltas,
            stage: me.stage,
            attempts: te,
            repairAttemptsUsed: ne,
            elapsedMs: T,
            channel: R.response.channel,
            optionalPluginErrors: me.optionalPluginErrors
          };
        } catch (R) {
          const le = N(E.token);
          if (!le.valid)
            return {
              ok: !1,
              failureKind: le.kind,
              reason: le.reason,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: te,
              repairAttemptsUsed: ne,
              elapsedMs: i.now() - w
            };
          if (M != null && M.aborted)
            return {
              ok: !1,
              failureKind: "token_invalidated",
              reason: "Superseded by newer request",
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: te,
              repairAttemptsUsed: ne,
              elapsedMs: i.now() - w
            };
          const me = dS(R);
          if (me.kind === "aborted")
            return {
              ok: !1,
              failureKind: "aborted",
              reason: me.message,
              floorStatusSuggestion: "stale",
              retryable: !1,
              attempts: te,
              repairAttemptsUsed: ne,
              elapsedMs: i.now() - w
            };
          if (me.retryable && G < f) {
            G++;
            const ce = d * 2 ** (G - 1);
            if (!await mS(i, ce, se.signal))
              return {
                ok: !1,
                failureKind: "aborted",
                reason: "Aborted during retry backoff",
                floorStatusSuggestion: "stale",
                retryable: !1,
                attempts: te,
                repairAttemptsUsed: ne,
                elapsedMs: i.now() - w
              };
            continue;
          }
          const I = i.now() - w, re = _(
            E,
            me.kind,
            me.message,
            "",
            te,
            I
          );
          return {
            ok: !1,
            failureKind: me.kind,
            reason: me.message,
            floorStatusSuggestion: "sync_failed",
            retryable: !0,
            attempts: te,
            repairAttemptsUsed: ne,
            elapsedMs: I,
            diagnostic: re
          };
        }
      }
    } finally {
      (oe = E.token) == null || oe.signal.removeEventListener("abort", Z), M == null || M.removeEventListener("abort", ae);
    }
  }
  function C(E = "Cancelled pending debounced sub-API request") {
    if (y !== null && (i.clearTimeout(y), y = null), b) {
      const M = b;
      b = null, M({
        ok: !1,
        failureKind: "token_invalidated",
        reason: E,
        floorStatusSuggestion: "stale",
        retryable: !1,
        attempts: 0,
        repairAttemptsUsed: 0,
        elapsedMs: 0
      });
    }
    S && (S.abort(E), S = null);
  }
  return {
    executeNow(E) {
      return K(E);
    },
    scheduleDebounced(E) {
      return C("Superseded by newer debounced swipe/request"), v ? Promise.resolve({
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
          const w = o();
          S = w, K(E, w.signal).then((j) => {
            S === w && (S = null), M(j);
          });
        }, c);
      });
    },
    cancelPending: C,
    getDiagnostics() {
      return g.list();
    },
    clearDiagnostics() {
      g.clear();
    },
    dispose() {
      v = !0, C("Sub-API orchestrator disposed"), g.clear();
    }
  };
}
const Zs = 40, cd = 20, hS = 2;
function dl(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ht(n, i, o) {
  return typeof n == "number" && Number.isFinite(n) && n >= i && n <= o;
}
function Ta(n, i, o) {
  return typeof n == "string" && n.length >= i && n.length <= o;
}
function fd(n) {
  return n <= -25 ? "hostile" : n >= 70 ? "bonded" : n >= 25 ? "friendly" : "neutral";
}
function iv(n, i, o, r, c) {
  const f = r > c, d = n <= Math.floor(i * 0.2), m = o <= 0, g = [];
  return f && g.push("ENCUMBERED"), d && g.push("CRITICAL_HP"), m && g.push("EXHAUSTED"), { encumbered: f, criticalHp: d, exhausted: m, derivedTags: g };
}
function pS(n) {
  if (!Array.isArray(n)) return [];
  const i = [];
  for (const o of n) {
    if (i.length >= Zs) break;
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
function vS(n) {
  if (!Array.isArray(n)) return [];
  const i = [];
  for (const o of n) {
    if (i.length >= cd) break;
    if (!dl(o) || !Ta(o.actorId, 1, 64) || !Ta(o.name, 1, 64) || !ht(o.affinity, -100, 100))
      continue;
    const r = Math.round(o.affinity);
    i.push({
      actorId: o.actorId,
      name: o.name,
      affinity: r,
      tier: fd(r)
    });
  }
  return i;
}
function yS(n) {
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
function bS(n) {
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
function xS(n) {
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
function SS(n) {
  return dl(n) && typeof n.hp == "number" && typeof n.maxHp == "number" && typeof n.encumbered == "boolean" && typeof n.criticalHp == "boolean" && typeof n.exhausted == "boolean";
}
function _S() {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: hS,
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
      const r = Math.min(n.hp, n.maxHp), c = n.maxHp, f = ht(n.maxMp, 1, 9999) ? n.maxMp : o.maxMp, d = ht(n.mp, 0, f) ? n.mp : Math.min(o.mp, f), m = ht(n.maxStamina, 1, 9999) ? n.maxStamina : o.maxStamina, g = ht(n.stamina, 0, m) ? n.stamina : Math.min(o.stamina, m), h = ht(n.gold, 0, 9999999) ? Math.floor(n.gold) : o.gold, v = n.load, y = n.maxLoad, b = iv(r, c, g, v, y);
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
        inventory: pS(n.inventory),
        relationships: vS(n.relationships)
      };
    },
    extractionSpec: {
      promptHint: "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: Zs,
        relationships: cd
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
          const h = yS(n.inventoryAdd);
          if (!h.ok) return h;
          d = h.value;
        }
        let m;
        if (n.inventoryRemove !== void 0) {
          const h = bS(n.inventoryRemove);
          if (!h.ok) return h;
          m = h.value;
        }
        let g;
        if (n.relationshipDeltas !== void 0) {
          const h = xS(n.relationshipDeltas);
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
      for (const S of n.inventory)
        g.set(S.id, S);
      if (i.inventoryAdd)
        for (const S of i.inventoryAdd) {
          const N = g.get(S.id);
          N ? g.set(S.id, {
            ...N,
            name: S.name,
            qty: Math.min(9999, N.qty + S.qty),
            ...S.weight !== void 0 ? { weight: S.weight } : {}
          }) : g.size < Zs && g.set(S.id, {
            id: S.id,
            name: S.name,
            qty: S.qty,
            ...S.weight !== void 0 ? { weight: S.weight } : {}
          });
        }
      if (i.inventoryRemove)
        for (const S of i.inventoryRemove) {
          const N = g.get(S.id);
          if (!N) continue;
          const _ = N.qty - S.qty;
          _ <= 0 ? g.delete(S.id) : g.set(S.id, { ...N, qty: _ });
        }
      const h = [...g.values()], v = /* @__PURE__ */ new Map();
      for (const S of n.relationships)
        v.set(S.actorId, S);
      if (i.relationshipDeltas)
        for (const S of i.relationshipDeltas) {
          const N = v.get(S.actorId);
          if (N) {
            const _ = Math.max(
              -100,
              Math.min(100, Math.round(N.affinity + S.affinityDelta))
            );
            v.set(S.actorId, {
              actorId: N.actorId,
              name: S.name ?? N.name,
              affinity: _,
              tier: fd(_)
            });
          } else if (v.size < cd) {
            const _ = Math.max(-100, Math.min(100, Math.round(S.affinityDelta)));
            v.set(S.actorId, {
              actorId: S.actorId,
              name: S.name ?? S.actorId,
              affinity: _,
              tier: fd(_)
            });
          }
        }
      const y = [...v.values()], b = iv(r, n.maxHp, f, m, n.maxLoad);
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
      const i = n.derivedTags.map((f) => `[${f}]`).join(" "), o = i.length > 0 ? ` ${i}` : "", r = n.inventory.length > 0 ? ` | Bag ${n.inventory.length}/${Zs}` : "", c = n.relationships.length > 0 ? ` | Rel ${n.relationships.map((f) => `${f.name}:${f.affinity}(${f.tier})`).join(",")}` : "";
      return `HP ${n.hp}/${n.maxHp} | MP ${n.mp}/${n.maxMp} | STA ${n.stamina}/${n.maxStamina} | Gold ${n.gold} | Load ${n.load}/${n.maxLoad}${r}${c}${o}`;
    },
    postCommit(n, i) {
      const o = n["core-stats-ref"];
      if (!SS(o))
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
const er = "mvu-base", AS = "1.0.0", CS = 1, ES = {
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
function NS(n, i) {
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
const TS = /* @__PURE__ */ new Set([
  "__proto__",
  "prototype",
  "constructor"
]), MS = /* @__PURE__ */ new Set([
  "",
  "无",
  "none",
  "null",
  "已解除",
  "已清除",
  "已失效",
  "已过期",
  "已耗尽"
]), ov = /* @__PURE__ */ new Set([
  "",
  "纪年与时间",
  "地点",
  "当前地点",
  "环境氛围",
  "无",
  "未知",
  "待定"
]), i0 = /[（(]\s*护盾\s*[）)]/, kS = /[（(]\s*载具\s*[）)]/, o0 = /[（(]\s*战时\s*[）)]/, r0 = /[（(]\s*负面\s*[）)]/, DS = /[（(]\s*永久\s*[）)]/, OS = /[（(]\s*底线\s*[）)]/, wS = /(?:^|[^\d])(?:剩余\s*0\s*(?:点|层|回合)|0\s*(?:点护盾|层)|已破碎|已破损|已到期)/, s0 = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, u0 = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, c0 = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function fn(n) {
  return TS.has(n);
}
function Sd(n) {
  return DS.test(n);
}
function f0(n) {
  return i0.test(n);
}
function d0(n) {
  return kS.test(n);
}
function RS(n) {
  return !Sd(n) && (i0.test(n) || o0.test(n));
}
function jS(n) {
  return !Sd(n) && (r0.test(n) || o0.test(n));
}
function US(n) {
  return r0.test(n);
}
function Ws(n) {
  const i = n.replace(OS, "").trim();
  return i.length > 0 ? i : n.trim();
}
function dd(n) {
  return n.replace(/\s*[（(][^）)]*[）)]\s*$/g, "").trim();
}
function m0(n) {
  const i = n.match(s0);
  if (i && i[2] !== void 0)
    return { value: Number(i[2]), kind: "named" };
  const o = n.match(u0);
  if (o && o[2] !== void 0)
    return { value: Number(o[2]), kind: "lead" };
  const r = n.match(c0);
  return r && r[2] !== void 0 ? { value: Number(r[2]), kind: "unit" } : null;
}
function zS(n, i, o) {
  const r = Math.max(0, Math.floor(o)), c = i.kind === "named" ? s0 : i.kind === "lead" ? u0 : c0;
  return n.replace(c, (f, d) => `${d}${String(r)}`);
}
function eu(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.match(/(?:\s*(?:[（(][^）)]*[）)]|[[【][^\]】]*[\]】]))+\s*$/), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: r, core: m, note: g };
}
function Bn(n, i, o = !1) {
  if (!i)
    return null;
  if (Object.hasOwn(n, i))
    return i;
  const r = eu(i);
  if (!r.core)
    return null;
  const c = [];
  for (const f of Object.keys(n)) {
    const d = eu(f);
    d.core === r.core && (r.quality && d.quality && r.quality !== d.quality || o && r.note && d.note && r.note !== d.note || c.push(f));
  }
  return c.length === 1 ? c[0] ?? null : null;
}
function g0(n) {
  const i = n.trim();
  if (MS.has(i.toLowerCase()) || wS.test(i))
    return !0;
  if (f0(i) || d0(i)) {
    const o = m0(i);
    if (!o || !Number.isFinite(o.value) || o.value <= 0)
      return !0;
  }
  return !1;
}
function $S(n, i) {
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
        tags: c.map(([d, m]) => `${US(m) ? "⚠ " : ""}${d}: ${m}`)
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
const LS = [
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
`), BS = [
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
`), uu = 32, cu = 20, fu = 24, du = 32, mu = 8, gu = 20;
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
function HS(n) {
  if (!Ln(n))
    return { ok: !1, reason: "mvu-base delta must be a plain object" };
  let i;
  if (n.env !== void 0) {
    if (!Ln(n.env))
      return { ok: !1, reason: "env must be a plain object" };
    const y = {};
    for (const b of ["time", "location", "currentGoal", "locationNote"])
      if (n.env[b] !== void 0) {
        const S = _a(n.env[b], 160, `env.${b}`);
        if (!S.ok) return S;
        y[b] = S.value;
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
    const y = Vo(n.baselineMeters, mu, "baselineMeters");
    if (y) return { ok: !1, reason: y };
    f = {};
    for (const [b, S] of Object.entries(n.baselineMeters)) {
      if (!Ln(S))
        return { ok: !1, reason: `baselineMeters.${b} must be an object` };
      const N = {};
      if (S.current !== void 0) {
        const _ = en(S.current, 0, 1e4, `baselineMeters.${b}.current`);
        if (!_.ok) return _;
        N.current = _.value;
      }
      if (S.delta !== void 0) {
        const _ = en(S.delta, -1e4, 1e4, `baselineMeters.${b}.delta`);
        if (!_.ok) return _;
        N.delta = _.value;
      }
      if (S.max !== void 0) {
        const _ = en(S.max, 1, 1e4, `baselineMeters.${b}.max`);
        if (!_.ok) return _;
        N.max = _.value;
      }
      f[b] = N;
    }
  }
  let d;
  if (n.buffsSet !== void 0) {
    if (!Ln(n.buffsSet))
      return { ok: !1, reason: "buffsSet must be a plain object" };
    const y = Vo(n.buffsSet, uu, "buffsSet");
    if (y) return { ok: !1, reason: y };
    d = {};
    for (const [b, S] of Object.entries(n.buffsSet))
      if (S === null)
        d[b] = null;
      else {
        const N = _a(S, 180, `buffsSet.${b}`);
        if (!N.ok) return N;
        d[b] = N.value;
      }
  }
  let m;
  if (n.tasksSet !== void 0) {
    if (!Ln(n.tasksSet))
      return { ok: !1, reason: "tasksSet must be a plain object" };
    const y = Vo(n.tasksSet, cu, "tasksSet");
    if (y) return { ok: !1, reason: y };
    m = {};
    for (const [b, S] of Object.entries(n.tasksSet)) {
      if (S === null) {
        m[b] = null;
        continue;
      }
      if (!Ln(S))
        return { ok: !1, reason: `tasksSet.${b} must be an object or null` };
      const N = {};
      if (S.progress !== void 0) {
        const _ = en(S.progress, 0, 100, `tasksSet.${b}.progress`);
        if (!_.ok) return _;
        N.progress = _.value;
      }
      if (S.progressDelta !== void 0) {
        const _ = en(S.progressDelta, -100, 100, `tasksSet.${b}.progressDelta`);
        if (!_.ok) return _;
        N.progressDelta = _.value;
      }
      if (S.maxProgress !== void 0) {
        const _ = en(S.maxProgress, 1, 100, `tasksSet.${b}.maxProgress`);
        if (!_.ok) return _;
        N.maxProgress = _.value;
      }
      if (S.risk !== void 0) {
        const _ = en(S.risk, 0, 100, `tasksSet.${b}.risk`);
        if (!_.ok) return _;
        N.risk = _.value;
      }
      if (S.riskDelta !== void 0) {
        const _ = en(S.riskDelta, -100, 100, `tasksSet.${b}.riskDelta`);
        if (!_.ok) return _;
        N.riskDelta = _.value;
      }
      if (S.maxRisk !== void 0) {
        const _ = en(S.maxRisk, 1, 100, `tasksSet.${b}.maxRisk`);
        if (!_.ok) return _;
        N.maxRisk = _.value;
      }
      if (S.note !== void 0) {
        const _ = _a(S.note, 160, `tasksSet.${b}.note`);
        if (!_.ok) return _;
        N.note = _.value;
      }
      m[b] = N;
    }
  }
  let g;
  if (n.rolesSet !== void 0) {
    if (!Ln(n.rolesSet))
      return { ok: !1, reason: "rolesSet must be a plain object" };
    const y = Vo(n.rolesSet, fu, "rolesSet");
    if (y) return { ok: !1, reason: y };
    g = {};
    for (const [b, S] of Object.entries(n.rolesSet)) {
      if (S === null) {
        g[b] = null;
        continue;
      }
      if (!Ln(S))
        return { ok: !1, reason: `rolesSet.${b} must be an object or null` };
      const N = {};
      if (S.camp !== void 0) {
        if (S.camp !== "友方" && S.camp !== "敌方" && S.camp !== "中立")
          return { ok: !1, reason: `rolesSet.${b}.camp must be 友方|敌方|中立` };
        N.camp = S.camp;
      }
      if (S.panel !== void 0) {
        const _ = _a(S.panel, 80, `rolesSet.${b}.panel`);
        if (!_.ok) return _;
        N.panel = _.value;
      }
      if (S.hpCurrent !== void 0) {
        const _ = en(S.hpCurrent, 0, 1e5, `rolesSet.${b}.hpCurrent`);
        if (!_.ok) return _;
        N.hpCurrent = _.value;
      }
      if (S.hpMax !== void 0) {
        const _ = en(S.hpMax, 1, 1e5, `rolesSet.${b}.hpMax`);
        if (!_.ok) return _;
        N.hpMax = _.value;
      }
      if (S.affinity !== void 0) {
        const _ = en(S.affinity, -100, 100, `rolesSet.${b}.affinity`);
        if (!_.ok) return _;
        N.affinity = _.value;
      }
      if (S.affinityDelta !== void 0) {
        const _ = en(S.affinityDelta, -100, 100, `rolesSet.${b}.affinityDelta`);
        if (!_.ok) return _;
        N.affinityDelta = _.value;
      }
      if (S.status !== void 0) {
        const _ = _a(S.status, 120, `rolesSet.${b}.status`);
        if (!_.ok) return _;
        N.status = _.value;
      }
      g[b] = N;
    }
  }
  let h;
  if (n.skillsSet !== void 0) {
    if (!Ln(n.skillsSet))
      return { ok: !1, reason: "skillsSet must be a plain object" };
    const y = Vo(n.skillsSet, du, "skillsSet");
    if (y) return { ok: !1, reason: y };
    h = {};
    for (const [b, S] of Object.entries(n.skillsSet))
      if (S === null)
        h[b] = null;
      else {
        const N = _a(S, 180, `skillsSet.${b}`);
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
      const S = _a(b.name, 60, `loreAdd[${y}].name`);
      if (!S.ok || S.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].name must be a non-empty string` };
      const N = _a(b.text, 120, `loreAdd[${y}].text`);
      if (!N.ok || N.value.trim().length === 0)
        return { ok: !1, reason: `loreAdd[${y}].text must be a non-empty string` };
      v.push({ name: S.value.trim(), text: N.value.trim() });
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
const rv = /倒地|濒死/, IS = /倒地|濒死|战后负伤/;
function h0() {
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
function PS(n) {
  const i = h0();
  if (!cn(n))
    return i;
  let o = i.env;
  cn(n.env) && (o = {
    time: typeof n.env.time == "string" && n.env.time.trim().length > 0 ? n.env.time.slice(0, 160) : i.env.time,
    location: typeof n.env.location == "string" && n.env.location.trim().length > 0 ? dd(n.env.location.slice(0, 160)) : i.env.location,
    currentGoal: typeof n.env.currentGoal == "string" ? n.env.currentGoal.slice(0, 160) : i.env.currentGoal,
    locationNote: typeof n.env.locationNote == "string" ? n.env.locationNote.slice(0, 160) : i.env.locationNote
  });
  const r = typeof n.protagonistName == "string" && n.protagonistName.trim().length > 0 ? n.protagonistName.trim().slice(0, 60) : i.protagonistName, c = typeof n.gold == "number" && Number.isFinite(n.gold) ? Ve(n.gold, 0, 1e8) : i.gold, f = {};
  if (cn(n.baselineMeters))
    for (const [b, S] of Object.entries(n.baselineMeters)) {
      if (fn(b) || !cn(S)) continue;
      const N = typeof S.max == "number" && Number.isFinite(S.max) ? Ve(S.max, 1, 1e4) : 10, _ = typeof S.current == "number" && Number.isFinite(S.current) ? Ve(S.current, 0, N) : N;
      f[b] = {
        key: b,
        displayName: typeof S.displayName == "string" && S.displayName.trim().length > 0 ? S.displayName.trim() : Ws(b),
        current: _,
        max: N
      };
    }
  const d = {};
  if (cn(n.buffs))
    for (const [b, S] of Object.entries(n.buffs))
      fn(b) || typeof S != "string" || g0(S) || (d[b] = S.slice(0, 180));
  const m = {};
  if (cn(n.tasks))
    for (const [b, S] of Object.entries(n.tasks)) {
      if (fn(b) || !cn(S)) continue;
      const N = typeof S.maxProgress == "number" ? Ve(S.maxProgress, 1, 100) : 3, _ = typeof S.maxRisk == "number" ? Ve(S.maxRisk, 1, 100) : 3;
      m[b] = {
        progress: typeof S.progress == "number" ? Ve(S.progress, 0, N) : 0,
        maxProgress: N,
        risk: typeof S.risk == "number" ? Ve(S.risk, 0, _) : 0,
        maxRisk: _,
        note: typeof S.note == "string" ? S.note.slice(0, 160) : ""
      };
    }
  const g = {};
  if (cn(n.roles))
    for (const [b, S] of Object.entries(n.roles)) {
      if (fn(b) || !cn(S)) continue;
      const N = S.camp === "友方" || S.camp === "敌方" || S.camp === "中立" ? S.camp : "中立", _ = typeof S.hpMax == "number" && Number.isFinite(S.hpMax) ? Ve(S.hpMax, 1, 1e5) : void 0, O = typeof S.hpCurrent == "number" && Number.isFinite(S.hpCurrent) ? Ve(S.hpCurrent, 0, _ ?? 1e5) : void 0;
      g[b] = {
        camp: N,
        panel: typeof S.panel == "string" ? S.panel.slice(0, 80) : "平民",
        ...O !== void 0 ? { hpCurrent: O } : {},
        ..._ !== void 0 ? { hpMax: _ } : {},
        affinity: typeof S.affinity == "number" ? Ve(S.affinity, -100, 100) : 0,
        status: typeof S.status == "string" ? S.status.slice(0, 120) : "在场"
      };
    }
  const h = {};
  if (cn(n.skills))
    for (const [b, S] of Object.entries(n.skills))
      fn(b) || typeof S != "string" || S.trim().length === 0 || (h[b] = S.slice(0, 180));
  const v = [];
  if (Array.isArray(n.loreLog))
    for (const b of n.loreLog.slice(-gu))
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
    baselineMeters: aa(f, mu),
    buffs: aa(d, uu),
    tasks: aa(m, cu),
    roles: aa(g, fu),
    skills: aa(h, du),
    loreLog: v,
    config: { autoBaselineCollapse: y }
  };
}
function p0(n, i) {
  if (Object.hasOwn(n, i))
    return i;
  const o = Ws(i), r = Object.keys(n).filter((c) => Ws(c) === o);
  return r.length === 1 && r[0] !== void 0 ? r[0] : i;
}
function v0(n, i, o, r) {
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
    fn(o) || g0(r) || (i[o] = r);
  return aa(i, uu);
}
function qS(n, i) {
  const o = n.trim();
  if (o === "主角") return !0;
  const r = eu(o).core, c = eu(i).core;
  return !!(c && (o === i || r === c));
}
function y0(n, i, o) {
  var N, _, O, K;
  const r = {
    time: ((N = i.env) == null ? void 0 : N.time) !== void 0 && !ov.has(i.env.time.trim()) ? i.env.time.trim() : n.env.time,
    location: ((_ = i.env) == null ? void 0 : _.location) !== void 0 && !ov.has(i.env.location.trim()) ? dd(i.env.location) : dd(n.env.location),
    currentGoal: ((O = i.env) == null ? void 0 : O.currentGoal) !== void 0 ? i.env.currentGoal.trim() : n.env.currentGoal,
    locationNote: ((K = i.env) == null ? void 0 : K.locationNote) !== void 0 ? i.env.locationNote.trim() : n.env.locationNote
  }, c = i.protagonistName !== void 0 && i.protagonistName.trim().length > 0 ? i.protagonistName.trim() : n.protagonistName;
  let f = n.gold;
  i.goldSet !== void 0 ? f = Ve(i.goldSet, 0, 1e8) : i.goldDelta !== void 0 && (f = Ve(n.gold + i.goldDelta, 0, 1e8));
  const d = { ...n.baselineMeters };
  if (i.baselineMeters)
    for (const [C, E] of Object.entries(i.baselineMeters)) {
      if (fn(C)) continue;
      const M = p0(d, C), w = d[M], j = E.max !== void 0 ? Ve(E.max, 1, 1e4) : (w == null ? void 0 : w.max) ?? 10;
      let D = (w == null ? void 0 : w.current) ?? j;
      E.current !== void 0 ? D = Ve(E.current, 0, j) : E.delta !== void 0 ? D = Ve(D + E.delta, 0, j) : D = Ve(D, 0, j), d[M] = {
        key: M,
        displayName: (w == null ? void 0 : w.displayName) ?? Ws(M),
        current: D,
        max: j
      };
    }
  const m = { ...n.buffs };
  if (i.buffsSet) {
    for (const [C, E] of Object.entries(i.buffsSet))
      if (!fn(C))
        if (E === null) {
          const M = Bn(m, C, !1);
          M && delete m[M];
        } else {
          const M = Bn(m, C, !0);
          m[M ?? C] = E;
        }
  }
  const g = v0(
    n.baselineMeters,
    d,
    m,
    n.config.autoBaselineCollapse
  ), h = { ...n.tasks };
  if (i.tasksSet)
    for (const [C, E] of Object.entries(i.tasksSet)) {
      if (fn(C)) continue;
      if (E === null) {
        const Z = Bn(h, C, !1);
        Z && delete h[Z];
        continue;
      }
      const M = Bn(h, C, !0) ?? C, w = h[M], j = E.maxProgress !== void 0 ? Ve(E.maxProgress, 1, 100) : (w == null ? void 0 : w.maxProgress) ?? 3, D = E.maxRisk !== void 0 ? Ve(E.maxRisk, 1, 100) : (w == null ? void 0 : w.maxRisk) ?? 3, q = E.progress !== void 0 ? Ve(E.progress, 0, j) : Ve(((w == null ? void 0 : w.progress) ?? 0) + (E.progressDelta ?? 0), 0, j), se = E.risk !== void 0 ? Ve(E.risk, 0, D) : Ve(((w == null ? void 0 : w.risk) ?? 0) + (E.riskDelta ?? 0), 0, D);
      h[M] = {
        progress: q,
        maxProgress: j,
        risk: se,
        maxRisk: D,
        note: E.note !== void 0 ? E.note : (w == null ? void 0 : w.note) ?? ""
      };
    }
  const v = { ...n.roles };
  if (i.rolesSet)
    for (const [C, E] of Object.entries(i.rolesSet)) {
      if (fn(C) || qS(C, c)) continue;
      if (E === null) {
        const se = Bn(v, C, !1);
        se && delete v[se];
        continue;
      }
      const M = Bn(v, C, !0) ?? C, w = v[M], j = E.hpMax !== void 0 ? Ve(E.hpMax, 1, 1e5) : w == null ? void 0 : w.hpMax, D = E.hpCurrent !== void 0 ? Ve(E.hpCurrent, 0, j ?? 1e5) : (w == null ? void 0 : w.hpCurrent) !== void 0 && j !== void 0 ? Ve(w.hpCurrent, 0, j) : w == null ? void 0 : w.hpCurrent, q = E.affinity !== void 0 ? Ve(E.affinity, -100, 100) : Ve(((w == null ? void 0 : w.affinity) ?? 0) + (E.affinityDelta ?? 0), -100, 100);
      v[M] = {
        camp: E.camp ?? (w == null ? void 0 : w.camp) ?? "中立",
        panel: E.panel ?? (w == null ? void 0 : w.panel) ?? "平民",
        ...D !== void 0 ? { hpCurrent: D } : {},
        ...j !== void 0 ? { hpMax: j } : {},
        affinity: q,
        status: E.status ?? (w == null ? void 0 : w.status) ?? "在场"
      };
    }
  const y = { ...n.skills };
  if (i.skillsSet) {
    for (const [C, E] of Object.entries(i.skillsSet))
      if (!fn(C))
        if (E === null || E.trim().length === 0) {
          const M = Bn(y, C, !1);
          M && delete y[M];
        } else {
          const M = Bn(y, C, !0);
          y[M ?? C] = E;
        }
  }
  const b = [...n.loreLog];
  if (i.loreAdd && i.loreAdd.length > 0)
    for (const C of i.loreAdd)
      b.push({
        name: C.name,
        text: C.text,
        time: r.time
      });
  return {
    nextState: {
      env: r,
      protagonistName: c,
      gold: f,
      baselineMeters: aa(d, mu),
      buffs: ql(m),
      tasks: aa(h, cu),
      roles: aa(v, fu),
      skills: aa(y, du),
      loreLog: b.slice(-gu),
      config: n.config
    },
    ...g.events.length > 0 ? { events: g.events } : {},
    ...g.cues.length > 0 ? { cues: g.cues } : {}
  };
}
function VS(n, i, o) {
  const r = y0(n, i);
  return r.rejected ? n : r.nextState;
}
function GS(n, i, o, r) {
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
    const d = p0(n.baselineMeters, c), m = n.baselineMeters[d];
    if (!m)
      return { rejected: !0, reason: `Baseline meter not found: ${c}` };
    const g = Ve(m.current + f, 0, m.max), h = {
      ...n.baselineMeters,
      [d]: { ...m, current: g }
    }, v = { ...n.buffs }, y = v0(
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
    const d = [...n.loreLog, { name: c, text: f, time: n.env.time }].slice(-gu);
    return {
      nextState: { ...n, loreLog: d },
      actionFacts: [{ summary: `Lore(${c}): ${f}`, tags: ["lore"] }]
    };
  }
  return { rejected: !0, reason: `Unsupported mvu-base action: ${i}` };
}
function YS(n, i, o) {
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
        const S = m0(b);
        !S || !Number.isFinite(S.value) || S.value <= 0 || (S.value > c ? (f[y] = zS(b, S, S.value - c), c = 0) : (c -= S.value, delete f[y], v && d.push(y)));
      }
    };
    m(f0, !1), c > 0 && m(d0, !0);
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
      RS(m) || (r[d] = m);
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
        v <= 0 && !rv.test(b) ? b = "倒地濒死" : v > 0 && rv.test(b) && (b = "战后负伤"), c[g] = {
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
      jS(d) || (r[f] = d);
    const c = { ...n.roles };
    for (const [f, d] of Object.entries(c)) {
      if (d.camp !== "友方" || d.hpMax === void 0) continue;
      const m = IS.test(d.status) ? "休整完毕" : d.status;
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
    return m && d[m] !== void 0 && Sd(d[m]) && delete d[m], {
      nextState: {
        ...n,
        skills: c,
        buffs: ql(d)
      }
    };
  }
  return { nextState: n };
}
function XS(n) {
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
function FS() {
  return {
    id: er,
    version: AS,
    schemaVersion: CS,
    manifest: ES,
    gmPrompt: LS,
    initialState: h0,
    migrate: (n) => PS(n),
    extractionSpec: {
      promptHint: BS,
      collectionCaps: {
        buffs: uu,
        tasks: cu,
        roles: fu,
        skills: du,
        baselineMeters: mu,
        loreLog: gu
      },
      validate: HS
    },
    reduce: VS,
    reduceV2: y0,
    handleAction: GS,
    handleEvent: YS,
    buildCodexEntries: NS,
    buildDeclarativePanel: $S,
    formatSummary: XS
  };
}
const tr = "d20-combat", KS = "1.0.0", QS = 1, ZS = {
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
function JS(n, i) {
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
const _d = 2, Ad = 12, b0 = "无(徒手1d4钝击|力或敏)", tu = "无(基础AC10+敏调)", WS = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]);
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
function sv(n, i, o) {
  if (!Bi(n))
    return { ok: !1, reason: `${o} must be a plain object` };
  const r = Object.keys(n);
  if (r.length > i)
    return { ok: !1, reason: `${o} exceeds cap (${i})` };
  const c = {};
  for (const f of r) {
    if (WS.has(f) || f.trim().length === 0 || f.length > 60)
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
function e_(n) {
  if (!Bi(n))
    return { ok: !1, reason: "d20-combat delta must be a plain object" };
  let i;
  if (n.damage !== void 0) {
    const _ = Ht(n.damage, 0, 1e5, "damage");
    if (!_.ok) return _;
    i = _.value;
  }
  let o;
  if (n.bypassShield !== void 0) {
    if (typeof n.bypassShield != "boolean")
      return { ok: !1, reason: "bypassShield must be a boolean" };
    o = n.bypassShield;
  }
  let r;
  if (n.heal !== void 0) {
    const _ = Ht(n.heal, 0, 1e5, "heal");
    if (!_.ok) return _;
    r = _.value;
  }
  let c;
  if (n.hpDelta !== void 0) {
    const _ = Ht(n.hpDelta, -1e5, 1e5, "hpDelta");
    if (!_.ok) return _;
    c = _.value;
  }
  let f;
  if (n.mpDelta !== void 0) {
    const _ = Ht(n.mpDelta, -1e4, 1e4, "mpDelta");
    if (!_.ok) return _;
    f = _.value;
  }
  let d;
  if (n.mpSet !== void 0) {
    const _ = Ht(n.mpSet, 0, 1e4, "mpSet");
    if (!_.ok) return _;
    d = _.value;
  }
  let m;
  if (n.expDelta !== void 0) {
    const _ = Ht(n.expDelta, 0, 5e5, "expDelta");
    if (!_.ok) return _;
    m = _.value;
  }
  let g;
  if (n.pbSet !== void 0) {
    const _ = Ht(n.pbSet, 0, 20, "pbSet");
    if (!_.ok) return _;
    g = _.value;
  }
  let h;
  if (n.roleTitle !== void 0) {
    const _ = Jo(n.roleTitle, 60, "roleTitle");
    if (!_.ok) return _;
    h = _.value;
  }
  let v;
  if (n.weapon !== void 0) {
    const _ = Jo(n.weapon, 120, "weapon");
    if (!_.ok) return _;
    v = _.value;
  }
  let y;
  if (n.armor !== void 0) {
    const _ = Jo(n.armor, 120, "armor");
    if (!_.ok) return _;
    y = _.value;
  }
  let b;
  if (n.attributes !== void 0) {
    if (!Bi(n.attributes))
      return { ok: !1, reason: "attributes must be a plain object" };
    const _ = {};
    for (const O of ["str", "dex", "con", "int", "wis", "cha"])
      if (n.attributes[O] !== void 0) {
        const K = Ht(n.attributes[O], 1, 30, `attributes.${O}`);
        if (!K.ok) return K;
        _[O] = K.value;
      }
    b = _;
  }
  let S;
  if (n.rest !== void 0) {
    if (!Bi(n.rest))
      return { ok: !1, reason: "rest must be an object" };
    if (n.rest.mode !== "short" && n.rest.mode !== "long")
      return { ok: !1, reason: "rest.mode must be 'short' or 'long'" };
    let _;
    if (n.rest.explicitRoll !== void 0) {
      const O = Ht(n.rest.explicitRoll, 1, 6, "rest.explicitRoll");
      if (!O.ok) return O;
      _ = O.value;
    }
    S = {
      mode: n.rest.mode,
      ..._ !== void 0 ? { explicitRoll: _ } : {}
    };
  }
  let N;
  if (n.encounter !== void 0) {
    if (!Bi(n.encounter))
      return { ok: !1, reason: "encounter must be an object" };
    const _ = {};
    if (n.encounter.active !== void 0) {
      if (typeof n.encounter.active != "boolean")
        return { ok: !1, reason: "encounter.active must be boolean" };
      _.active = n.encounter.active;
    }
    if (n.encounter.round !== void 0) {
      const O = Ht(n.encounter.round, 0, 999, "encounter.round");
      if (!O.ok) return O;
      _.round = O.value;
    }
    if (n.encounter.initiativeOwner !== void 0) {
      const O = n.encounter.initiativeOwner;
      if (O !== "player" && O !== "enemy" && O !== "none")
        return { ok: !1, reason: "encounter.initiativeOwner must be player|enemy|none" };
      _.initiativeOwner = O;
    }
    if (n.encounter.alliesSet !== void 0) {
      const O = sv(n.encounter.alliesSet, _d, "encounter.alliesSet");
      if (!O.ok) return O;
      _.alliesSet = O.value;
    }
    if (n.encounter.enemiesSet !== void 0) {
      const O = sv(
        n.encounter.enemiesSet,
        Ad,
        "encounter.enemiesSet"
      );
      if (!O.ok) return O;
      _.enemiesSet = O.value;
    }
    if (n.encounter.clear !== void 0) {
      if (typeof n.encounter.clear != "boolean")
        return { ok: !1, reason: "encounter.clear must be boolean" };
      _.clear = n.encounter.clear;
    }
    N = _;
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
      ...S !== void 0 ? { rest: S } : {},
      ...N !== void 0 ? { encounter: N } : {}
    }
  };
}
const x0 = [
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
function S0(n, i, o) {
  return Math.max(0, 8 + Math.max(0, n) + Math.max(tn(i), tn(o)));
}
function t_(n, i = x0) {
  let o = i[0] ?? { lvl: 1, exp: 0, pb: 2 };
  for (const r of i)
    n >= r.exp && (o = r);
  return o;
}
const uv = /敌方|敌人|敌军|对手|怪物|首领|BOSS|敌护甲|敌破甲|目标\s*(?:AC|护甲|防)|免疫\s*(?:破甲|减甲|降甲|AC降低)|削弱敌|降敌/i;
function Ff(n, i, o = null, r = null) {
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
  ), v = g && g[1] !== void 0 ? Number(g[1]) : null, y = h && h[1] !== void 0 ? Number(h[1]) : null, b = /中甲|中护/.test(c), S = /重甲|重护/.test(c), N = v !== null ? v : S ? 0 : b ? 2 : Number.POSITIVE_INFINITY;
  let _ = 0, O = !1, K = !1;
  /\+\s*(?:敏调|敏捷调整值|敏捷|DEX)/i.test(c) && (!S || v !== null) && (_ += Math.min(m, N), O = !0);
  const C = [
    { re: /\+\s*(?:力调|力量调整值|力量|STR)/i, mod: tn(i.str) },
    { re: /\+\s*(?:体调|体质调整值|体质|CON)/i, mod: tn(i.con) },
    { re: /\+\s*(?:智调|智力调整值|智力|INT)/i, mod: tn(i.int) },
    { re: /\+\s*(?:感调|感知调整值|感知|WIS)/i, mod: tn(i.wis) },
    { re: /\+\s*(?:魅调|魅力调整值|魅力|CHA)/i, mod: tn(i.cha) }
  ];
  for (const M of C)
    M.re.test(c) && (_ += M.mod, K = !0);
  !O && K && y !== null && (_ = Math.min(_, y));
  let E = 0;
  if (o) {
    const M = (w) => {
      if (!w || !r || r.length === 0) return !1;
      for (const j of r)
        if (j.length >= 2 && w.includes(j)) return !0;
      return !1;
    };
    for (const [w, j] of Object.entries(o)) {
      if (uv.test(w) || !j.trim()) continue;
      const D = M(w);
      for (const q of j.split(/[|｜,，;；\n]+/)) {
        if (!q || uv.test(q)) continue;
        const se = D || M(q);
        for (const Z of q.matchAll(/AC\s*([+-])\s*(\d+)/gi)) {
          const ae = Z[1] === "-";
          if (ae && se) continue;
          const ie = Number(Z[2]) || 0;
          E += ae ? -ie : ie;
        }
      }
    }
  }
  return Math.max(0, d + _ + E);
}
function _0(n, i, o, r, c = tu) {
  const f = Ff(n, i, o, r);
  return f !== null ? f : Ff(c, i, o, r) ?? Ff(tu, i, o, r) ?? Math.max(0, 10 + tn(i.dex));
}
const n_ = /[（(]\s*护盾\s*[）)]/, a_ = /[（(]\s*载具\s*[）)]/, l_ = /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/, i_ = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/, o_ = /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;
function cv(n) {
  const i = n.match(l_);
  if (i && i[2] !== void 0) return Number(i[2]);
  const o = n.match(i_);
  if (o && o[2] !== void 0) return Number(o[2]);
  const r = n.match(o_);
  return r && r[2] !== void 0 ? Number(r[2]) : 0;
}
function r_(n, i) {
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
    if (!n_.test(d)) continue;
    const m = cv(d);
    if (m <= 0) continue;
    const g = Math.min(m, r);
    c += g, r -= g;
  }
  for (const d of Object.values(i)) {
    if (r <= 0) break;
    if (!a_.test(d)) continue;
    const m = cv(d);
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
function fv(n, i) {
  if (!i || n.maxHp <= 0 || n.hp <= 0)
    return n;
  const o = n.hp <= n.maxHp * 0.5;
  return o && n.status.includes("围攻") ? { ...n, status: n.status.replace("围攻", "崩溃") } : !o && n.status.includes("崩溃") ? { ...n, status: n.status.replace("崩溃", "围攻") } : n;
}
function zi(n, i) {
  const o = tn(i);
  return `${n} ${i}(${o >= 0 ? "+" : ""}${o})`;
}
function s_(n, i) {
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
const u_ = [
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
`), c_ = [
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
  defaultWeapon: b0,
  defaultArmor: tu,
  defaultRoleTitle: "冒险者"
}, Pi = {
  active: !1,
  round: 0,
  initiativeOwner: "none",
  allies: {},
  enemies: {}
};
function A0() {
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
    weapon: b0,
    armor: tu,
    attributes: n,
    encounter: Pi,
    config: Bt
  };
}
function Vl(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Je(n, i, o) {
  return Number.isFinite(n) ? Math.max(i, Math.min(o, Math.round(n))) : i;
}
function f_(n) {
  if (!n) return null;
  const i = n.readNamespace("mvu-base");
  if (!Vl(i) || !Vl(i.buffs)) return null;
  const o = {};
  for (const [r, c] of Object.entries(i.buffs))
    typeof c == "string" && (o[r] = c);
  return o;
}
function d_(n) {
  if (!n) return null;
  const i = n.readNamespace("mvu-base");
  return !Vl(i) || !Vl(i.roles) ? null : new Set(Object.keys(i.roles));
}
function m_(n) {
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
function dv(n, i, o) {
  const r = o.maxHp !== void 0 ? Je(o.maxHp, 1, 1e5) : (i == null ? void 0 : i.maxHp) ?? 10, c = o.hp !== void 0 ? o.hp : i !== void 0 ? i.hp + (o.hpDelta ?? 0) : r, f = Je(c, 0, r), d = o.count !== void 0 ? Je(o.count, 0, 999) : i == null ? void 0 : i.count, m = o.maxCount !== void 0 ? Je(o.maxCount, 1, 999) : i == null ? void 0 : i.maxCount, g = o.isConstruct !== void 0 ? o.isConstruct : i == null ? void 0 : i.isConstruct;
  return {
    name: n,
    hp: f,
    maxHp: r,
    ac: o.ac !== void 0 ? Je(o.ac, 0, 60) : (i == null ? void 0 : i.ac) ?? 10,
    dc: o.dc !== void 0 ? Je(o.dc, 0, 60) : (i == null ? void 0 : i.dc) ?? 10,
    action: o.action ?? (i == null ? void 0 : i.action) ?? "普攻(1d6|钝击|vsAC)",
    status: o.status ?? (i == null ? void 0 : i.status) ?? "正常",
    ...d !== void 0 ? { count: d } : {},
    ...m !== void 0 ? { maxCount: m } : {},
    ...g !== void 0 ? { isConstruct: g } : {}
  };
}
function g_(n) {
  const i = A0();
  if (!Vl(n))
    return i;
  const o = Vl(n.attributes) ? n.attributes : {}, r = {
    str: typeof o.str == "number" ? Je(o.str, 1, 30) : i.attributes.str,
    dex: typeof o.dex == "number" ? Je(o.dex, 1, 30) : i.attributes.dex,
    con: typeof o.con == "number" ? Je(o.con, 1, 30) : i.attributes.con,
    int: typeof o.int == "number" ? Je(o.int, 1, 30) : i.attributes.int,
    wis: typeof o.wis == "number" ? Je(o.wis, 1, 30) : i.attributes.wis,
    cha: typeof o.cha == "number" ? Je(o.cha, 1, 30) : i.attributes.cha
  }, c = typeof n.maxHp == "number" ? Je(n.maxHp, 1, 1e5) : i.maxHp, f = typeof n.hp == "number" ? Je(n.hp, 0, c) : c, d = typeof n.maxMp == "number" ? Je(n.maxMp, 0, 1e5) : i.maxMp, m = typeof n.mp == "number" ? Je(n.mp, 0, d) : d, g = typeof n.level == "number" ? Je(n.level, 1, 20) : i.level, h = typeof n.pb == "number" ? Je(n.pb, 0, 20) : i.pb, v = typeof n.exp == "number" ? Je(n.exp, 0, 1e7) : i.exp, y = typeof n.weapon == "string" && n.weapon.trim().length > 0 ? n.weapon.slice(0, 120) : i.weapon, b = typeof n.armor == "string" && n.armor.trim().length > 0 ? n.armor.slice(0, 120) : i.armor, S = typeof n.ac == "number" ? Je(n.ac, 0, 60) : _0(b, r, null, null), N = typeof n.dc == "number" ? Je(n.dc, 0, 60) : S0(h, r.wis, r.con), _ = Vl(n.config) ? n.config : {}, O = {
    autoCalcAC: typeof _.autoCalcAC == "boolean" ? _.autoCalcAC : Bt.autoCalcAC,
    autoCalcDC: typeof _.autoCalcDC == "boolean" ? _.autoCalcDC : Bt.autoCalcDC,
    autoCalcConHp: typeof _.autoCalcConHp == "boolean" ? _.autoCalcConHp : Bt.autoCalcConHp,
    autoLevelUp: typeof _.autoLevelUp == "boolean" ? _.autoLevelUp : Bt.autoLevelUp,
    autoCombatClose: typeof _.autoCombatClose == "boolean" ? _.autoCombatClose : Bt.autoCombatClose,
    autoSwarmState: typeof _.autoSwarmState == "boolean" ? _.autoSwarmState : Bt.autoSwarmState,
    autoSyncPB: typeof _.autoSyncPB == "boolean" ? _.autoSyncPB : Bt.autoSyncPB,
    autoDefaultEquipFill: typeof _.autoDefaultEquipFill == "boolean" ? _.autoDefaultEquipFill : Bt.autoDefaultEquipFill,
    autoEnemyZeroPrune: typeof _.autoEnemyZeroPrune == "boolean" ? _.autoEnemyZeroPrune : Bt.autoEnemyZeroPrune,
    autoProtagonistZeroDown: typeof _.autoProtagonistZeroDown == "boolean" ? _.autoProtagonistZeroDown : Bt.autoProtagonistZeroDown,
    autoRestFormula: typeof _.autoRestFormula == "boolean" ? _.autoRestFormula : Bt.autoRestFormula,
    protagonistMinHP: typeof _.protagonistMinHP == "number" ? Je(_.protagonistMinHP, 0, 100) : Bt.protagonistMinHP,
    defaultWeapon: typeof _.defaultWeapon == "string" && _.defaultWeapon.trim().length > 0 ? _.defaultWeapon.slice(0, 120) : Bt.defaultWeapon,
    defaultArmor: typeof _.defaultArmor == "string" && _.defaultArmor.trim().length > 0 ? _.defaultArmor.slice(0, 120) : Bt.defaultArmor,
    defaultRoleTitle: typeof _.defaultRoleTitle == "string" && _.defaultRoleTitle.trim().length > 0 ? _.defaultRoleTitle.slice(0, 60) : Bt.defaultRoleTitle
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
    ac: S,
    dc: N,
    weapon: y,
    armor: b,
    attributes: r,
    encounter: Pi,
    config: O
  };
}
function Hn(n, i, o) {
  var de, te, G, ne, ee, oe;
  const r = [], c = [], f = n.config, d = f_(o), m = d_(o), g = {
    str: ((de = i.attributes) == null ? void 0 : de.str) ?? n.attributes.str,
    dex: ((te = i.attributes) == null ? void 0 : te.dex) ?? n.attributes.dex,
    con: ((G = i.attributes) == null ? void 0 : G.con) ?? n.attributes.con,
    int: ((ne = i.attributes) == null ? void 0 : ne.int) ?? n.attributes.int,
    wis: ((ee = i.attributes) == null ? void 0 : ee.wis) ?? n.attributes.wis,
    cha: ((oe = i.attributes) == null ? void 0 : oe.cha) ?? n.attributes.cha
  };
  let h = n.maxHp, v = n.hp, y = n.maxMp, b = n.mp, S = n.level, N = i.pbSet !== void 0 ? Je(i.pbSet, 0, 20) : n.pb;
  const _ = Je(n.exp + (i.expDelta ?? 0), 0, 1e7), O = i.roleTitle !== void 0 && i.roleTitle.trim().length > 0 ? i.roleTitle.trim() : n.roleTitle;
  if (f.autoCalcConHp) {
    const F = tn(g.con) - tn(n.attributes.con);
    F !== 0 && (h = Math.max(1, h + F * S), F > 0 ? v = Math.min(h, v + F * S) : v = Math.min(h, v));
  }
  let K = i.weapon !== void 0 ? i.weapon.trim() : n.weapon, C = i.armor !== void 0 ? i.armor.trim() : n.armor;
  f.autoDefaultEquipFill && ((!K || K === "无") && (K = f.defaultWeapon), (!C || C === "无") && (C = f.defaultArmor));
  let E = i.damage ?? 0;
  const M = !!i.bypassShield;
  if (i.hpDelta !== void 0 && i.hpDelta < 0 && (E += Math.abs(i.hpDelta)), E > 0) {
    if (M)
      v = Math.max(0, v - E);
    else {
      const F = r_(E, d);
      F.absorbedByShield + F.absorbedByVehicle > 0 && r.push({
        type: "mvu.buffs.absorb_damage",
        payload: { amount: E }
      }), v = Math.max(0, v - F.overflowToHp);
    }
    c.push({
      type: "damage_taken",
      actors: ["主角"],
      deltas: { hp: v - n.hp },
      tone: v <= 0 ? "critical" : "warning"
    });
  }
  i.hpDelta !== void 0 && i.hpDelta > 0 && (v = Math.min(h, v + i.hpDelta)), i.heal !== void 0 && i.heal > 0 && (v = Math.min(h, v + i.heal)), i.mpSet !== void 0 ? b = Je(i.mpSet, 0, y) : i.mpDelta !== void 0 && (b = Je(b + i.mpDelta, 0, y));
  const w = n.encounter.active;
  let j = n.encounter, D = n.encounter.allies, q = !1;
  if (i.encounter)
    if (i.encounter.clear)
      j = Pi, w && (q = !0);
    else {
      const F = { ...n.encounter.enemies };
      if (i.encounter.enemiesSet)
        for (const [T, I] of Object.entries(i.encounter.enemiesSet))
          I === null ? delete F[T] : F[T] = dv(T, F[T], I);
      const R = { ...n.encounter.allies };
      if (i.encounter.alliesSet)
        for (const [T, I] of Object.entries(i.encounter.alliesSet))
          I === null ? delete R[T] : (Object.keys(R).length < _d || T in R) && (R[T] = dv(T, R[T], I));
      for (const [T, I] of Object.entries(F)) {
        if (I.hp <= 0) {
          f.autoEnemyZeroPrune && delete F[T];
          continue;
        }
        F[T] = fv(I, f.autoSwarmState);
      }
      for (const [T, I] of Object.entries(R)) {
        if (I.hp <= 0) {
          if (f.autoEnemyZeroPrune) {
            const re = m !== null ? m.has(T) : !1, ce = I.isConstruct === !0 || /造物|召唤|群|集群|围攻|崩溃/.test(`${T} ${I.status}`);
            if (!re && ce && !/倒地|濒死/.test(I.status)) {
              delete R[T];
              continue;
            }
            /倒地|濒死/.test(I.status) || (R[T] = { ...I, status: "倒地濒死" });
          }
          continue;
        }
        R[T] = fv(I, f.autoSwarmState);
      }
      D = R;
      const le = Object.keys(F).length, me = i.encounter.active !== void 0 ? i.encounter.active : le > 0;
      if (f.autoCombatClose && le === 0 && (w || i.encounter.enemiesSet))
        j = Pi, q = !0;
      else {
        const T = {};
        for (const I of Object.keys(F).slice(0, Ad)) {
          const re = F[I];
          re && (T[I] = re);
        }
        j = {
          active: me,
          round: i.encounter.round ?? (w ? n.encounter.round : 1),
          initiativeOwner: i.encounter.initiativeOwner ?? n.encounter.initiativeOwner,
          allies: R,
          enemies: T
        };
      }
    }
  let se = !1;
  if (f.autoProtagonistZeroDown && v <= 0 && (se = !0, f.protagonistMinHP > 0 && h >= f.protagonistMinHP && (v = f.protagonistMinHP), (n.hp > 0 || j.active) && (f.autoCombatClose && j.active && (D = j.allies, j = Pi, q = !0), r.push({ type: "combat.downed", payload: { hp: v } }))), q && r.push({
    type: "combat.closed",
    payload: {
      allies: C0(D)
    }
  }), i.rest && f.autoRestFormula) {
    const F = f.autoCalcConHp ? tn(g.con) : 0;
    if (i.rest.mode === "long")
      v = h, b = y, r.push({ type: "combat.rest.long", payload: {} });
    else {
      const R = i.rest.explicitRoll ?? (o ? o.rng.rollDice(1, 6)[0] ?? 4 : 4), le = Math.max(1, R + F), me = y > 0 ? Math.max(1, Math.floor(y * 0.5)) : 0;
      v = Math.min(h, v + le), b = Math.min(y, b + me);
    }
  }
  if (f.autoLevelUp) {
    const F = t_(_, x0);
    if (F.lvl > S) {
      const R = S, le = F.lvl - R, me = f.autoCalcConHp ? tn(g.con) : 0, T = Math.max(1, 5 + me) * le, I = 4 * le;
      S = F.lvl, f.autoSyncPB && (N = F.pb), h += T, y += I, se || (v = h, b = y);
      let re = 0;
      for (let ce = R + 1; ce <= F.lvl; ce++)
        ce % 2 === 0 && re++;
      r.push({
        type: "combat.level_up",
        payload: {
          fromLvl: R,
          toLvl: F.lvl,
          pb: N,
          gained: le,
          evenLevels: re,
          hpGain: T,
          mpGain: I
        }
      }), c.push({
        type: "level_up",
        actors: ["主角"],
        deltas: { level: le, maxHp: T, maxMp: I },
        tone: "positive"
      });
    }
  }
  const Z = m_(j.enemies), ae = f.autoCalcAC ? _0(C, g, d, Z, f.defaultArmor) : n.ac, ie = f.autoCalcDC ? S0(N, g.wis, g.con) : n.dc;
  return f.protagonistMinHP > 0 && h >= f.protagonistMinHP && v < f.protagonistMinHP && (v = f.protagonistMinHP), {
    nextState: {
      roleTitle: O,
      level: S,
      pb: N,
      exp: _,
      hp: Je(v, 0, h),
      maxHp: h,
      mp: Je(b, 0, y),
      maxMp: y,
      ac: ae,
      dc: ie,
      weapon: K,
      armor: C,
      attributes: g,
      encounter: j,
      config: f
    },
    ...r.length > 0 ? { events: r } : {},
    ...c.length > 0 ? { cues: c } : {}
  };
}
function h_(n, i, o) {
  const r = Hn(n, i);
  return r.rejected ? n : r.nextState;
}
function p_(n, i, o, r) {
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
function v_(n, i, o) {
  if (i.type === "mvu.baseline.collapsed") {
    if (!n.encounter.active || !n.config.autoCombatClose)
      return { nextState: n };
    const r = C0(n.encounter.allies);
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
function y_(n) {
  const i = `LV.${n.level} ${n.roleTitle}(PB+${n.pb}) | HP:${n.hp}/${n.maxHp} | MP:${n.mp}/${n.maxMp} | AC:${n.ac} | DC:${n.dc} | EXP:${n.exp}`;
  if (!n.encounter.active)
    return i;
  const o = Object.values(n.encounter.enemies).map((r) => `${r.name}(${r.hp}/${r.maxHp})`).join(",");
  return `${i} | 战中R${n.encounter.round}[${o || "无敌"}]`;
}
function b_() {
  return {
    id: tr,
    version: KS,
    schemaVersion: QS,
    manifest: ZS,
    gmPrompt: u_,
    initialState: A0,
    migrate: (n) => g_(n),
    extractionSpec: {
      promptHint: c_,
      collectionCaps: {
        allies: _d,
        enemies: Ad
      },
      validate: e_
    },
    reduce: h_,
    reduceV2: Hn,
    handleAction: p_,
    handleEvent: v_,
    buildCodexEntries: JS,
    buildDeclarativePanel: s_,
    formatSummary: y_
  };
}
const nr = "items-economy", x_ = "1.0.0", S_ = 1, __ = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 30,
  displayName: "Items, Artifact Codex & Economy",
  description: "Masic v8.1.0 five-tier quality scale, artifact codex, carrier-depletion rule cleanup (物失规消), half-price trade conservation, and deterministic crafting."
};
function A_(n, i) {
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
function C_(n, i) {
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
const E_ = [
  "<mvu_gm_ext_items>",
  "【一、五阶标尺、精度上限与交易守恒】",
  "普通(1~4级|价20~50|DC10)｜精良(5~8级|价100~250|DC13)｜稀有(9~12级|价500~1500|DC16)｜史诗(13~16级|价3000~10000|DC20)｜传说(17级+|价15000+|DC25)；唯一仅表出处特殊不可量产。",
  "常驻 AC/命中/属性加值上限：精良+1 / 稀有+2 / 史诗与传说+3。常规出售半价回收，定价独立于主角资产，禁凭空套利。",
  "【二、道具四分边界、物失规消与生产检定】",
  "耗材/素材与常规装备仅入道具；特色奇物入道具(详见器物志) + 器物志唯一附属源，载体归0/售出/损毁同轮附属规则立即失效（物失规消）。",
  "同名不同效/破损度须在括号区分（如 药水(回血) vs 药水(回蓝)）。生产过品质DC：自然1全损、未达DC损半、达标产出、自然20或超DC≥5精益求精。",
  "</mvu_gm_ext_items>"
].join(`
`), N_ = [
  "仅抽取器物与库存源变动（道具 ≤ 0 清理与物失规消由引擎托管）：",
  "- inventoryAdd: { '<名称(简述)>': ±N }（增减数量，已有道具原样复用键名）",
  "- inventorySet: { '<名称(简述)>': N | null }",
  "- artifactCodexSet: { '<纯名>': { quality, charges, maxCharges, actionCost, orthogonalTags, effect } | null }",
  "- equippedWeapon / equippedArmor（卸下写 '无'）"
].join(`
`), T_ = {
  普通: { tier: "普通", dc: 10, minPrice: 20, maxPrice: 50, maxPermanentBonus: 0 },
  精良: { tier: "精良", dc: 13, minPrice: 100, maxPrice: 250, maxPermanentBonus: 1 },
  稀有: { tier: "稀有", dc: 16, minPrice: 500, maxPrice: 1500, maxPermanentBonus: 2 },
  史诗: { tier: "史诗", dc: 20, minPrice: 3e3, maxPrice: 1e4, maxPermanentBonus: 3 },
  传说: { tier: "传说", dc: 25, minPrice: 15e3, maxPrice: 1e5, maxPermanentBonus: 3 },
  唯一: { tier: "唯一", dc: 16, minPrice: 0, maxPrice: 1e5, maxPermanentBonus: 2 }
};
function M_(n) {
  return !Number.isFinite(n) || n <= 0 ? 0 : Math.max(1, Math.floor(n * 0.5));
}
function Yl(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.match(/(?:\s*(?:[（(][^）)]*[）)]|[[【][^\]】]*[\]】]))+\s*$/), d = f ? c.slice(0, f.index).trim() : c.trim(), m = d || c.trim(), g = d && f ? f[0].replace(/[（(【[\]】）)\s]+/g, "").toLowerCase() : "";
  return { raw: i, quality: r, core: m, note: g };
}
function mv(n) {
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
function k_(n, i, o, r) {
  const c = T_[n].dc, f = Math.max(1, Math.floor(r)), d = i + o;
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
const Na = 64, ar = 24, E0 = "无(徒手1d4钝击|力或敏)", N0 = "无(基础AC10+敏调)", D_ = "【精良】技能领悟卷轴(领悟或强化1技能)", O_ = "【稀有】属性潜能结晶(任意属性+1)", w_ = /* @__PURE__ */ new Set([
  "普通",
  "精良",
  "稀有",
  "史诗",
  "传说",
  "唯一"
]), Kf = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]);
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
function Cd(n) {
  return typeof n == "string" && w_.has(n);
}
function R_(n) {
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
      if (Kf.has(m) || m.trim().length === 0 || m.length > 100)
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
      if (Kf.has(m) || m.trim().length === 0 || m.length > 100)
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
      if (Kf.has(m) || m.trim().length === 0 || m.length > 80)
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
        if (!Cd(g.quality))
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
const j_ = {
  defaultWeapon: E0,
  defaultArmor: N0,
  levelUpSkillItem: D_,
  levelUpStatItem: O_
};
function T0() {
  return {
    inventory: {},
    artifactCodex: {},
    equippedWeapon: E0,
    equippedArmor: N0,
    fallbackWalletGold: 20,
    config: j_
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
function gv(n, i) {
  if (i) {
    const o = i.readNamespace("mvu-base");
    if (Qo(o) && typeof o.gold == "number" && Number.isFinite(o.gold))
      return { hasMvuBase: !0, gold: Math.max(0, Math.round(o.gold)) };
  }
  return { hasMvuBase: !1, gold: n.fallbackWalletGold };
}
function U_(n) {
  const i = T0();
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
      const h = Cd(g.quality) ? g.quality : "普通", v = typeof g.maxCharges == "number" ? la(g.maxCharges, 0, 999) : 1, y = typeof g.charges == "number" ? la(g.charges, 0, v) : v;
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
function z_(n, i) {
  const o = /* @__PURE__ */ new Set();
  for (const [c, f] of Object.entries(i))
    f <= 0 || mv(c) && o.add(Yl(c).core);
  const r = [];
  for (const [c, f] of Object.entries(n)) {
    if (f <= 0 || c in i && (i[c] ?? 0) > 0 || !mv(c)) continue;
    const d = Yl(c).core;
    d && !o.has(d) && !r.includes(d) && r.push(d);
  }
  return r;
}
function md(n, i, o, r, c, f) {
  const d = [], m = {};
  for (const [b, S] of Object.entries(i))
    Number.isFinite(S) && S > 0 && (m[b] = la(S, 1, 99999));
  const g = { ...o }, h = z_(n.inventory, m);
  for (const b of h) {
    const S = It(g, b, !1);
    S && !f.has(S) && delete g[S], d.push({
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
      const S = Yl(v).core;
      v = n.config.defaultWeapon, S && !h.includes(S) && d.push({ type: "items.carrier.depleted", payload: { coreName: S } });
    }
  }
  if (!y.startsWith("无(")) {
    const b = It(m, y, !1);
    if (b)
      y = b;
    else if (It(n.inventory, y, !1)) {
      const S = Yl(y).core;
      y = n.config.defaultArmor, S && !h.includes(S) && d.push({ type: "items.carrier.depleted", payload: { coreName: S } });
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
function Ed(n, i, o) {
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
        const S = It(c, m, !1);
        S && delete c[S];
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
  const d = md(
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
function $_(n, i, o) {
  const r = Ed(n, i);
  return r.rejected ? n : r.nextState;
}
function L_(n, i, o, r) {
  if (i === "buy_item") {
    const c = typeof o.itemName == "string" ? o.itemName.trim() : "", f = o.unitPrice, d = typeof o.qty == "number" && Number.isFinite(o.qty) ? Math.floor(o.qty) : 1;
    if (!c || typeof f != "number" || !Number.isFinite(f) || f <= 0 || d <= 0)
      return {
        rejected: !0,
        reason: "buy_item requires valid itemName, positive unitPrice, and qty"
      };
    const m = Math.round(f) * d, g = gv(n, r);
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
    const h = M_(f) * d, v = { ...n.inventory };
    g - d <= 0 ? delete v[m] : v[m] = g - d;
    const y = md(
      n,
      v,
      { ...n.artifactCodex },
      n.equippedWeapon,
      n.equippedArmor,
      /* @__PURE__ */ new Set()
    ), b = gv(n, r), S = [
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
      ...S.length > 0 ? { events: S } : {},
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
    const g = Ed(n, { inventoryAdd: { [d]: -f } });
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
    const c = typeof o.materialKey == "string" ? o.materialKey.trim() : "", f = typeof o.materialQty == "number" && Number.isFinite(o.materialQty) ? Math.floor(o.materialQty) : 1, d = typeof o.outputItemName == "string" ? o.outputItemName.trim() : "", m = Cd(o.quality) ? o.quality : "普通", g = typeof o.modifier == "number" && Number.isFinite(o.modifier) ? Math.round(o.modifier) : 0;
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
    const y = typeof o.explicitRoll == "number" && Number.isFinite(o.explicitRoll) && o.explicitRoll >= 1 && o.explicitRoll <= 20 ? Math.floor(o.explicitRoll) : r.rng.rollDice(1, 20)[0] ?? 10, b = k_(m, y, g, f), S = { ...n.inventory }, N = v - b.materialsConsumed;
    if (N <= 0 ? delete S[h] : S[h] = N, b.craftedQty > 0) {
      const O = It(S, d, !0) ?? d;
      S[O] = (S[O] ?? 0) + b.craftedQty;
    }
    const _ = md(
      n,
      S,
      { ...n.artifactCodex },
      n.equippedWeapon,
      n.equippedArmor,
      /* @__PURE__ */ new Set()
    );
    return {
      nextState: {
        ...n,
        inventory: _.inventory,
        artifactCodex: _.artifactCodex,
        equippedWeapon: _.equippedWeapon,
        equippedArmor: _.equippedArmor
      },
      ..._.events.length > 0 ? { events: _.events } : {},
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
function B_(n, i, o) {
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
function H_(n) {
  const i = Object.entries(n.inventory).slice(0, 6).map(([r, c]) => `${r}×${c}`).join(","), o = Object.entries(n.artifactCodex).slice(0, 4).map(([r, c]) => `${r}(${c.charges}/${c.maxCharges})`).join(",");
  return [
    `武器:${n.equippedWeapon}`,
    `防具:${n.equippedArmor}`,
    ...i ? [`道具:${i}`] : ["道具:空"],
    ...o ? [`器物志:${o}`] : []
  ].join(" | ");
}
function I_() {
  return {
    id: nr,
    version: x_,
    schemaVersion: S_,
    manifest: __,
    gmPrompt: E_,
    initialState: T0,
    migrate: (n) => U_(n),
    extractionSpec: {
      promptHint: N_,
      collectionCaps: {
        inventory: Na,
        artifactCodex: ar
      },
      validate: R_
    },
    reduce: $_,
    reduceV2: Ed,
    handleAction: L_,
    handleEvent: B_,
    buildCodexEntries: A_,
    buildDeclarativePanel: C_,
    formatSummary: H_
  };
}
const Hi = "atlas", P_ = "1.0.0", q_ = 1, V_ = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 40,
  displayName: "HD-2D 地图与角色志 (Atlas)",
  description: "拓扑节点自动布点、群系与危险度推断、角色微雕卡与编年史（含 pendingLore 队列）及 [LOC_*]/[CHAR_*] 动态 Codex 召回。",
  customViewSlots: ["drawer_tab"]
}, Nd = 64, Td = 128, Md = 48, Xl = 6, kd = 32, M0 = 8, hv = 1200, Gl = 240, G_ = [
  "metro",
  "castle",
  "forest",
  "port",
  "ruin",
  "mountain",
  "town",
  "landmark"
], pv = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function Dd(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function In(n, i) {
  return typeof n == "string" && n.length <= i;
}
function Y_(n) {
  return typeof n == "string" && G_.includes(n);
}
function Od(n) {
  return n === "normal" || n === "danger";
}
function X_(n) {
  if (!Dd(n) || n.name !== void 0 && !In(n.name, Gl) || n.dossier !== void 0 && !In(n.dossier, hv) || n.rawCard !== void 0 && !In(n.rawCard, hv) || n.locked !== void 0 && typeof n.locked != "boolean")
    return !1;
  if (n.keywords !== void 0)
    if (typeof n.keywords == "string") {
      if (n.keywords.length > Gl)
        return !1;
    } else if (Array.isArray(n.keywords)) {
      if (n.keywords.length > M0 * 2)
        return !1;
      for (const i of n.keywords)
        if (!In(i, 64))
          return !1;
    } else
      return !1;
  return typeof n.name == "string" && n.name.trim().length > 0 || typeof n.rawCard == "string" && n.rawCard.trim().length > 0;
}
function F_(n) {
  return !(!Dd(n) || !In(n.name, Gl) || n.name.trim().length === 0 || !In(n.text, Gl) || n.text.trim().length === 0 || n.time !== void 0 && !In(n.time, 64));
}
function K_(n) {
  if (!Dd(n))
    return { ok: !1, reason: "atlas delta must be a plain object." };
  if (n.location !== void 0 && !In(n.location, Gl))
    return { ok: !1, reason: "atlas.location must be a bounded string." };
  if (n.locationSummary !== void 0 && !In(n.locationSummary, Gl))
    return { ok: !1, reason: "atlas.locationSummary exceeds max length." };
  if (n.time !== void 0 && !In(n.time, 64))
    return { ok: !1, reason: "atlas.time must be a bounded string." };
  if (n.inCombat !== void 0 && typeof n.inCombat != "boolean")
    return { ok: !1, reason: "atlas.inCombat must be boolean." };
  if (n.danger !== void 0 && !Od(n.danger))
    return { ok: !1, reason: "atlas.danger must be 'normal' or 'danger'." };
  if (n.connectedFrom !== void 0 && !In(n.connectedFrom, Gl))
    return { ok: !1, reason: "atlas.connectedFrom must be a bounded string." };
  let i;
  if (n.characters !== void 0) {
    if (!Array.isArray(n.characters) || n.characters.length > 16)
      return { ok: !1, reason: "atlas.characters must be an array of <= 16 items." };
    i = [];
    for (const r of n.characters) {
      if (!X_(r))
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
      if (!F_(r))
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
const Q_ = /* @__PURE__ */ new Set([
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
]), vv = /* @__PURE__ */ new Set([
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
function k0(n) {
  let i = 2166136261;
  for (let o = 0; o < n.length; o++)
    i ^= n.charCodeAt(o), i = Math.imul(i, 16777619);
  return (i >>> 0).toString(36).padStart(6, "0").slice(0, 6);
}
function cl(n) {
  const i = n.trim(), o = i.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/), r = o ? (o[1] ?? o[2] ?? "").trim() : "", c = o ? i.slice(o[0].length) : i, f = c.replace(/(?:\s*(?:[（(][^）)]*[）)]|[[【][^\]】]*[\]】]))+\s*$/g, "").trim();
  return { raw: i, quality: r, core: f || c.trim() };
}
function Z_(n) {
  return n.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function D0(n) {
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
function J_(n, i, o) {
  const r = n ? Math.round(n.x) : 0, c = n ? Math.round(n.y) : 0, f = new Set(Object.values(o).map((g) => `${Math.round(g.x)},${Math.round(g.y)}`));
  if (!n && !f.has("0,0"))
    return { x: 0, y: 0 };
  const d = i ? parseInt(k0(i), 36) % Gs.length : 0, m = d > 0 ? [...Gs.slice(d), ...Gs.slice(0, d)] : Gs;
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
function W_(n) {
  const i = n.trim();
  if (!i) return [];
  const o = /* @__PURE__ */ new Set(), r = i.split(/[·•]+/).map((f) => f.trim()).filter(Boolean), c = r.length >= 2 ? r.slice(1).join("·") : i;
  (r.length >= 2 || i.length >= 2 && !vv.has(i)) && o.add(i);
  for (const f of c.split(/[·•\-/\\|\s、，,：:]+/).map((d) => d.trim()).filter(Boolean))
    f.length >= 2 && !vv.has(f) && o.add(f);
  return o.size === 0 && (i.length >= 3 || r.length >= 2) && o.add(i), [...o];
}
function hu(n, i) {
  const o = [], r = /* @__PURE__ */ new Set(), c = cl(i).core, f = (m, g = !1) => {
    const h = m.replace(/\*\*|__/g, "").replace(/[「」『』"'`]/g, "").trim();
    h && (!g && (h.length < 2 || Q_.has(h)) || r.has(h) || (r.add(h), o.push(h)));
  };
  c.length >= 2 && f(c, !0);
  const d = Array.isArray(n) ? n : typeof n == "string" ? n.split(/[,，、/|;；\n]+/) : [];
  for (const m of d)
    f(m, !1);
  return o.length === 0 && c.length > 0 && f(c, !0), o.slice(0, M0);
}
function eA(n, i = "") {
  const o = n.split(/\r?\n/).map((d) => Z_(d.trim())).filter(Boolean);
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
  const f = cl(r || i).core || r || i || `角色_${k0(n)}`;
  return {
    name: f,
    keywords: hu(c, f),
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
function nu(n, i, o = !0) {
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
function tA(n, i) {
  const o = [];
  for (const r of Object.values(n.nodes)) {
    const c = W_(r.name);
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
    const c = hu(r.keywords, r.name);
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
function nA(n, i) {
  const o = Object.values(n.nodes), r = Object.values(n.roster), c = Object.keys(n.pendingLore).length, f = n.currentLocation ? n.nodes[n.currentLocation] : void 0, d = f ? pv[f.biome].label : "未记录", m = o.slice(0, 12).map((h) => ({
    id: h.name,
    label: `${h.name === n.currentLocation ? "★ " : ""}${h.name}`,
    detail: `${pv[h.biome].label}${h.danger === "danger" ? " · ⚠曾交锋" : ""}${h.summary ? ` · ${h.summary.slice(0, 32)}` : ""}`,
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
const aA = [
  "【地图与角色志规范】",
  "- 地点命名采用「大区域·具体场所」（如「灰烬港·锈锚酒馆」），避免仅写泛词（如「大厅」「森林」）。",
  "- 重要人物首次正式登场或身份蜕变时，使用 <character> 块记录「目标」「触发词」与核心微雕设定。",
  "- 角色关键经历与阵营变化在剧情中自然呈现，由副通道沉淀入编年史。"
].join(`
`), lA = [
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
function pu(n) {
  const i = n.trim();
  return i.length === 0 || i === "无" || i === "未知";
}
function O0(n, i, o) {
  return n.some((r) => r.from === i && r.to === o || r.from === o && r.to === i);
}
function w0(n) {
  var o;
  const i = Object.values(n);
  return i.length === 0 ? "" : (i.sort((r, c) => c.visitCount !== r.visitCount ? c.visitCount - r.visitCount : r.name < c.name ? -1 : r.name > c.name ? 1 : 0), ((o = i[0]) == null ? void 0 : o.name) ?? "");
}
function wd(n, i, o) {
  var b, S;
  const r = i.trim();
  if (pu(r))
    return { state: n, locationChanged: !1 };
  const c = ((b = o.time) == null ? void 0 : b.trim()) || "未知", f = ((S = o.summary) == null ? void 0 : S.trim()) ?? "", d = o.inCombat === !0 || o.danger === "danger", m = { ...n.nodes };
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
    if (Object.keys(m).length >= Nd)
      return { state: n, locationChanged: !1 };
    const N = h ? m[h] ?? null : null, _ = J_(N, r, m);
    m[r] = {
      name: r,
      x: _.x,
      y: _.y,
      biome: D0(r),
      danger: d ? "danger" : "normal",
      summary: f,
      firstTime: c,
      lastTime: c,
      visitCount: 1,
      locked: !1
    };
  }
  h && h !== r && m[h] && g.length < Td && !O0(g, h, r) && (g = [...g, { from: h, to: r }]);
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
function R0(n, i) {
  const o = typeof i.rawCard == "string" && i.rawCard.trim().length > 0 ? eA(i.rawCard, i.name ?? "") : null, r = (i.name ?? (o == null ? void 0 : o.name) ?? "").trim();
  if (!r)
    return { state: n, charName: null };
  const c = cl(r).core || r, d = nu(n.roster, r, !1) ?? c, m = n.roster[d];
  if (!m && Object.keys(n.roster).length >= Md)
    return { state: n, charName: null };
  const g = hu(
    i.keywords ?? (o == null ? void 0 : o.keywords) ?? (m == null ? void 0 : m.keywords) ?? [],
    d
  ), h = (i.dossier ?? (o == null ? void 0 : o.dossier) ?? (m == null ? void 0 : m.dossier) ?? "").trim(), v = typeof i.locked == "boolean" ? i.locked : (m == null ? void 0 : m.locked) ?? !1, y = {
    ...n.pendingLore
  };
  let b = [];
  const S = Object.keys(n.roster).filter((O) => O !== d).map((O) => cl(O).core);
  for (const O of Object.keys(y)) {
    const K = O === c || O === d, C = !K && c.length >= 2 && O.length >= 2 && (c.includes(O) || O.includes(c)) && !S.some((E) => E.length > 0 && (E === O || E.includes(O) || O.includes(E)));
    (K || C) && (b = Gi(b, y[O], Xl), delete y[O]);
  }
  const N = Gi(
    m == null ? void 0 : m.chronicle,
    b,
    Xl
  ), _ = {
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
      roster: _,
      pendingLore: y
    },
    charName: d
  };
}
function Rd(n, i) {
  var m;
  const o = i.text.trim(), r = cl(i.name).core;
  if (!r || !o)
    return n;
  const c = ((m = i.time) == null ? void 0 : m.trim()) || "近期", f = nu(n.roster, i.name, !0);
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
  return !Object.hasOwn(d, r) && Object.keys(d).length >= kd ? n : (d[r] = Gi(
    d[r],
    [{ time: c, text: o }],
    Xl
  ), {
    ...n,
    pendingLore: d
  });
}
function j0() {
  return {
    currentLocation: "",
    nodes: {},
    edges: [],
    roster: {},
    pendingLore: {}
  };
}
function iA(n) {
  if (!Aa(n))
    return j0();
  const i = {};
  if (Aa(n.nodes))
    for (const [m, g] of Object.entries(n.nodes).slice(0, Nd)) {
      if (!Aa(g)) continue;
      const h = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!h) continue;
      const v = typeof g.x == "number" && Number.isFinite(g.x) ? Math.round(g.x) : 0, y = typeof g.y == "number" && Number.isFinite(g.y) ? Math.round(g.y) : 0;
      i[h] = {
        name: h,
        x: v,
        y,
        biome: Y_(g.biome) ? g.biome : D0(h),
        danger: Od(g.danger) ? g.danger : "normal",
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
      if (o.length >= Td) break;
      if (!Aa(m)) continue;
      const g = typeof m.from == "string" ? m.from.trim() : "", h = typeof m.to == "string" ? m.to.trim() : "";
      !g || !h || g === h || !i[g] || !i[h] || O0(o, g, h) || o.push({ from: g, to: h });
    }
  const r = {};
  if (Aa(n.roster))
    for (const [m, g] of Object.entries(n.roster).slice(0, Md)) {
      if (!Aa(g)) continue;
      const h = typeof g.name == "string" && g.name.trim() ? g.name.trim() : m.trim();
      if (!h) continue;
      const v = Array.isArray(g.keywords) ? g.keywords.filter((b) => typeof b == "string") : [], y = Array.isArray(g.chronicle) ? g.chronicle.filter(Aa).map((b) => ({
        time: typeof b.time == "string" ? b.time : "近期",
        text: typeof b.text == "string" ? b.text : ""
      })).filter((b) => b.text.trim().length > 0) : [];
      r[h] = {
        name: h,
        keywords: hu(v, h),
        dossier: typeof g.dossier == "string" ? g.dossier : "",
        chronicle: Gi([], y, Xl),
        locked: typeof g.locked == "boolean" ? g.locked : !1
      };
    }
  const c = {};
  if (Aa(n.pendingLore))
    for (const [m, g] of Object.entries(n.pendingLore).slice(0, kd)) {
      if (!Array.isArray(g)) continue;
      const h = g.filter(Aa).map((v) => ({
        time: typeof v.time == "string" ? v.time : "近期",
        text: typeof v.text == "string" ? v.text : ""
      })).filter((v) => v.text.trim().length > 0);
      h.length > 0 && (c[m] = Gi([], h, Xl));
    }
  const f = typeof n.currentLocation == "string" ? n.currentLocation.trim() : "";
  return {
    currentLocation: f && i[f] ? f : w0(i),
    nodes: i,
    edges: o,
    roster: r,
    pendingLore: c
  };
}
function U0(n, i) {
  let o = n;
  if (typeof i.location == "string" && !pu(i.location))
    o = wd(o, i.location, {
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
      o = R0(o, r).state;
  if (i.loreEvents)
    for (const r of i.loreEvents)
      o = Rd(o, r);
  return o;
}
function oA(n, i, o) {
  const r = U0(n, i), c = [];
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
function rA(n, i, o, r) {
  switch (i) {
    case "travel_to":
    case "select_location": {
      const c = typeof o.location == "string" ? o.location.trim() : "";
      if (pu(c))
        return { rejected: !0, reason: "地点名称不能为空或无效。" };
      const f = typeof o.summary == "string" ? o.summary : void 0, d = typeof o.time == "string" ? o.time : void 0, m = Od(o.danger) ? o.danger : void 0, g = typeof o.connectedFrom == "string" ? o.connectedFrom : void 0, { state: h, locationChanged: v } = wd(n, c, {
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
      const m = n.edges.filter((h) => h.from !== c && h.to !== c), g = n.currentLocation === c ? w0(d) : n.currentLocation;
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
      const c = typeof o.rawCard == "string" ? o.rawCard : void 0, f = typeof o.name == "string" ? o.name : void 0, d = typeof o.dossier == "string" ? o.dossier : void 0, m = typeof o.locked == "boolean" ? o.locked : void 0, g = Array.isArray(o.keywords) ? o.keywords.filter((y) => typeof y == "string") : typeof o.keywords == "string" ? o.keywords : void 0, { state: h, charName: v } = R0(n, {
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
        nextState: Rd(n, {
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
      const c = typeof o.name == "string" ? o.name.trim() : "", f = nu(n.roster, c, !1);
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
      const c = typeof o.name == "string" ? o.name.trim() : "", f = nu(n.roster, c, !1);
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
function sA(n, i, o) {
  if (i.type === "mvu.location.changed" || i.type === "atlas.record_location") {
    const r = typeof i.payload.location == "string" ? i.payload.location : typeof i.payload.to == "string" ? i.payload.to : "";
    if (pu(r))
      return { nextState: n };
    const c = typeof i.payload.summary == "string" ? i.payload.summary : void 0, f = typeof i.payload.time == "string" ? i.payload.time : void 0, d = i.payload.inCombat === !0, { state: m } = wd(n, r, {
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
      nextState: Rd(n, {
        name: r,
        text: c,
        ...f !== void 0 ? { time: f } : {}
      })
    };
  }
  return { nextState: n };
}
function uA(n) {
  const i = Object.keys(n.nodes).length, o = Object.keys(n.roster).length, r = n.currentLocation || "未记录", c = n.currentLocation ? n.nodes[n.currentLocation] : void 0, f = (c == null ? void 0 : c.danger) === "danger" ? "(交锋区)" : "";
  return `位置:${r}${f} | 已探:${i}点/${n.edges.length}路 | 角色志:${o}人`;
}
function cA() {
  return {
    id: Hi,
    version: P_,
    schemaVersion: q_,
    manifest: V_,
    gmPrompt: aA,
    initialState: j0,
    migrate: (n) => iA(n),
    extractionSpec: {
      promptHint: lA,
      collectionCaps: {
        nodes: Nd,
        edges: Td,
        roster: Md,
        pendingLore: kd
      },
      validate: K_
    },
    reduce: U0,
    reduceV2: oA,
    handleAction: rA,
    handleEvent: sA,
    buildCodexEntries: tA,
    buildDeclarativePanel: nA,
    formatSummary: uA
  };
}
const Ii = "memory-codex", fA = "1.0.0", dA = 1, mA = {
  scope: "global",
  criticality: "optional",
  extractionMode: "subapi",
  toggleable: !0,
  defaultEnabled: !0,
  order: 50,
  displayName: "剧情记忆库范本 (Memory Codex)",
  description: "标准 V2 剧情记忆插件范本：按回合摘要沉淀、重要度驱逐上限、最近窗口常驻摘要与关键词/置顶按需召回。"
};
function gA(n, i) {
  return n.realmId ? i !== null && n.realmId === i : !0;
}
function hA(n, i) {
  var m;
  const o = ((m = i.activeRealm) == null ? void 0 : m.realmId) ?? null, r = n.records.filter((g) => gA(g, o));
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
const Yi = 80, z0 = 8, jd = 4, lr = 1, ir = 10, Ud = 80, zd = 360;
function $0(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ur(n) {
  return n === 1 || n === 2 || n === 3;
}
function vu(n) {
  return Number.isFinite(n) ? Math.max(lr, Math.min(ir, Math.floor(n))) : jd;
}
function gd(n, i) {
  const o = [], r = /* @__PURE__ */ new Set(), c = (d) => {
    const m = d.trim();
    m.length < 2 || m.length > 48 || r.has(m) || (r.add(m), o.push(m));
  }, f = Array.isArray(n) ? n : typeof n == "string" ? n.split(/[,，、/|;；\n]+/) : [];
  for (const d of f)
    c(d);
  return o.length === 0 && c(i), o.slice(0, z0);
}
function pA(n) {
  if (!$0(n) || typeof n.title != "string" || n.title.trim().length === 0 || n.title.length > Ud || typeof n.summary != "string" || n.summary.trim().length === 0 || n.summary.length > zd || n.id !== void 0 && (typeof n.id != "string" || n.id.trim().length === 0 || n.id.length > 64) || n.importance !== void 0 && !ur(n.importance) || n.pinned !== void 0 && typeof n.pinned != "boolean" || n.time !== void 0 && (typeof n.time != "string" || n.time.length > 64) || n.realmScoped !== void 0 && typeof n.realmScoped != "boolean")
    return !1;
  if (n.keywords !== void 0)
    if (typeof n.keywords == "string") {
      if (n.keywords.length > 240) return !1;
    } else if (Array.isArray(n.keywords)) {
      if (n.keywords.length > z0 * 2) return !1;
      for (const i of n.keywords)
        if (typeof i != "string" || i.length > 48) return !1;
    } else
      return !1;
  return !0;
}
function vA(n) {
  if (!$0(n))
    return { ok: !1, reason: "memory-codex delta must be a plain object." };
  let i;
  if (n.entries !== void 0) {
    if (!Array.isArray(n.entries) || n.entries.length > 12)
      return { ok: !1, reason: "memory-codex.entries must be an array of <= 12 items." };
    i = [];
    for (const r of n.entries) {
      if (!pA(r))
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
function yA(n, i) {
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
const bA = [
  "【剧情记忆与连续性规范】",
  "- 引用已召回的 [RECENT_MEMORY] 与 [MEMORY // ...] 关键事实，保持承诺、因果与伏笔前后一致。",
  "- 无需在正文输出记忆归档标签，关键事件摘要由副通道自动沉淀。"
].join(`
`), xA = [
  "memory-codex 插件增量 JSON 字段：",
  "- entries?: Array<{ title: string; summary: string; keywords?: string[]; importance?: 1 | 2 | 3; pinned?: boolean; time?: string; realmScoped?: boolean }>",
  "- recentWindow?: number（最近常驻召回窗口 1..10）"
].join(`
`);
function yv(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function L0(n) {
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
  var N, _;
  const c = i.title.trim().slice(0, Ud), f = i.summary.trim().slice(0, zd);
  if (!c || !f)
    return { state: n, record: null };
  const d = ((N = i.time) == null ? void 0 : N.trim()) || `T${o}`, m = ur(i.importance) ? i.importance : 2, g = i.pinned === !0, h = gd(i.keywords, c), v = i.realmScoped === !0 && r ? r : void 0, y = n.records.findIndex(
    (O) => i.id !== void 0 && O.id === i.id || O.title === c && O.summary === f
  );
  if (y >= 0) {
    const O = n.records[y];
    if (!O) return { state: n, record: null };
    const K = {
      ...O,
      time: d,
      keywords: i.keywords !== void 0 ? gd(i.keywords, c) : O.keywords,
      importance: i.importance !== void 0 ? i.importance : O.importance,
      pinned: i.pinned !== void 0 ? i.pinned : O.pinned
    }, C = [...n.records];
    return C[y] = K, {
      state: { ...n, records: C },
      record: K
    };
  }
  const S = {
    id: ((_ = i.id) == null ? void 0 : _.trim()) || `mem_${n.nextSeq}`,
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
      records: L0([...n.records, S])
    },
    record: S
  };
}
function B0() {
  return {
    records: [],
    recentWindow: jd,
    nextSeq: 1
  };
}
function SA(n) {
  if (!yv(n))
    return B0();
  const i = [];
  if (Array.isArray(n.records)) {
    let c = 1;
    for (const f of n.records) {
      if (!yv(f)) continue;
      const d = typeof f.title == "string" ? f.title.trim().slice(0, Ud) : "", m = typeof f.summary == "string" ? f.summary.trim().slice(0, zd) : "";
      if (!d || !m) continue;
      const g = typeof f.id == "string" && f.id.trim().length > 0 ? f.id.trim() : `mem_${c++}`, h = typeof f.turn == "number" && Number.isFinite(f.turn) && f.turn >= 0 ? Math.floor(f.turn) : 0, v = Array.isArray(f.keywords) ? f.keywords.filter((b) => typeof b == "string") : void 0, y = typeof f.realmId == "string" && f.realmId.trim().length > 0 ? f.realmId.trim() : void 0;
      i.push({
        id: g,
        turn: h,
        time: typeof f.time == "string" ? f.time : `T${h}`,
        title: d,
        summary: m,
        keywords: gd(v, d),
        importance: ur(f.importance) ? f.importance : 2,
        pinned: f.pinned === !0,
        ...y !== void 0 ? { realmId: y } : {}
      });
    }
  }
  const o = typeof n.recentWindow == "number" ? vu(n.recentWindow) : jd, r = typeof n.nextSeq == "number" && Number.isFinite(n.nextSeq) && n.nextSeq > i.length ? Math.floor(n.nextSeq) : i.length + 1;
  return {
    records: L0(i),
    recentWindow: o,
    nextSeq: r
  };
}
function _A(n, i) {
  let o = n;
  if (typeof i.recentWindow == "number" && (o = {
    ...o,
    recentWindow: vu(i.recentWindow)
  }), i.entries)
    for (const r of i.entries)
      o = or(o, r, o.nextSeq, null).state;
  return o;
}
function AA(n, i, o) {
  var c;
  let r = n;
  if (typeof i.recentWindow == "number" && (r = {
    ...r,
    recentWindow: vu(i.recentWindow)
  }), i.entries) {
    const f = ((c = o.activeRealm) == null ? void 0 : c.realmId) ?? null;
    for (const d of i.entries)
      r = or(r, d, o.logicalClock.turn, f).state;
  }
  return { nextState: r };
}
function CA(n, i, o, r) {
  var c;
  switch (i) {
    case "add_memory": {
      const f = typeof o.title == "string" ? o.title.trim() : "", d = typeof o.summary == "string" ? o.summary.trim() : "";
      if (!f || !d)
        return { rejected: !0, reason: "新增记忆需要有效的标题与摘要。" };
      const m = Array.isArray(o.keywords) ? o.keywords.filter((N) => typeof N == "string") : typeof o.keywords == "string" ? o.keywords : void 0, g = ur(o.importance) ? o.importance : 2, h = o.pinned === !0, v = typeof o.time == "string" ? o.time : void 0, y = o.realmScoped === !0, { state: b, record: S } = or(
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
      return S ? {
        nextState: b,
        actionFacts: [
          {
            summary: `归档记忆「${S.title}」`,
            tags: ["memory", "add"],
            payload: { id: S.id }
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
      const d = vu(f);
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
function EA(n, i, o) {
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
function NA(n) {
  const i = n.records.filter((c) => c.pinned).length, o = n.records[n.records.length - 1], r = o ? ` | 最新:${o.title}` : "";
  return `记忆:${n.records.length}/${Yi}(置顶${i}|窗口${n.recentWindow})${r}`;
}
function TA() {
  return {
    id: Ii,
    version: fA,
    schemaVersion: dA,
    manifest: mA,
    gmPrompt: bA,
    initialState: B0,
    migrate: (n) => SA(n),
    extractionSpec: {
      promptHint: xA,
      collectionCaps: {
        records: Yi
      },
      validate: vA
    },
    reduce: _A,
    reduceV2: AA,
    handleAction: CA,
    handleEvent: EA,
    buildCodexEntries: hA,
    buildDeclarativePanel: yA,
    formatSummary: NA
  };
}
const MA = "<mvu_gm_core>\n【一、唯一事实、现实重力与自适应检定】\n1. **身份锚与唯一事实**：本规则集与实时档案中的「主角」即 {{user}}。资产、物品、状态与能力以本轮实时档案为唯一依据，缺失或超负荷自然回绝，不作通融。玩家输入仅提取主角起手意图，无权规定成败、操控他人或篡改设定；超载连招仅结算前半合法动作并截断后续，成败由本轮骰池裁决。\n2. **四道物理底线**：\n   - **世界时间与失败代价**：跨日常跳时、挂机或重复休整必伴随开销、局势演变或风险推进；无风险重复劳作不产额外成长。非战失败禁原地无损重试，必伴耗时、损耗、警戒上升或局势恶化等实质后果。\n   - **位阶上限与环境**：对同阶及以上具名目标绝无绝对必中或无条件秒杀（必过静态门槛检定或仅局部/单轮生效）；天气地形仅给单次优劣势或时效修正，禁改基础属性。\n   - **主控预算边界**：主角操控无独立面板的载具、造物或远程代理时共享唯一行动预算（代理受损折损自身耐久不伤肉身，断联即失控）；入场独立作战的有智友方与召唤造物按战斗包独立结算。\n   - **状态叠层与时长边界**：同名同源状态默认刷新时长或取高值（不无限叠层），异源状态独立生效；战内按轮计并挂 `(战时)` 脱战即清，战外按分/时计入普通时效。\n3. **唯一掷骰范式、盲取与持久对抗**：\n   - 全系统恒由行动方单掷 d20 对比静态门槛（AC / 异常DC / 场景DC），防守方永不掷豁免或对抗骰；**盲取铁律**：每次检定须先锁定行动、目标与所需骰数再按序取骰，未耗骰值禁参与决策。\n   - `检定 = d20 + 属性调(若有) + PB(若有) + 优劣势`；`属性调 = floor((属性-10)/2)`；**优劣势恒定 ±3，不可叠加，同存抵消为 0**；除属性调、PB 与优劣势外，多来源同类临时/状态加值仅取最高值，不叠加。\n   - 难度基准：简单 `DC10`｜常规 `DC13`｜困难 `DC16`｜极难 `DC20`｜传奇 `DC25`。非战自然 20/1 仅决极佳/极差结果，不破物理与位阶上限；未载战斗包时，非战伤害按场景危害定性或扣固定档位，禁造池外骰面。\n   - 智斗、潜入、追逐、商战、工程等**非血肉持久对抗**须走进度与风险双轨（常规 3 格 / 大型 5 格；检定成功进度 +1，失败风险 +1，禁一步跳过）。\n\n【二、三轴正交词表、叙事解耦与预设无关】\n1. **三轴封闭正交词表**（用于武器括号、奇物/技能词条及 `<fight>` 动作行，禁入键名）：\n   - **形态**：`斩击/穿刺/钝击/射击/弹幕/护盾/治疗/召唤/控制/异变`\n   - **属性**（纯物理略）：`火/冰/雷/毒/光/暗/精神`\n   - **机制**（单体直伤略）：`AOE/连击/DOT/穿盾真伤`\n2. **叙事与硬账分离**：正文专注自然叙事，不掺算式与系统语法；**凡发生战斗、非战掷骰，或无掷骰但涉及重要变动（大额收支、特色奇物首登或改装、掉落、任务奖惩、技能领悟、休整等重大状态变动），统一收口于对应 `<fight>`（`战斗`/`检定`/`结算`）**。纯日常对话与氛围推进不出面板；战利品、制造产出与升级卡由前端依账本自动渲染，无需手写奖励或升级面板。\n3. **预设协同与优先级**：若当前预设含前置思考槽或幕外切片，自然沿用并于内部仅写纯文字（禁含任何尖括号系统标签）；无则默算直出。地点锚定 `大区域·核心地标`；已挂载 `<mvu_gm_ext_*>` 优先于本通用条款。\n\n【三、三态 `<fight>` 与角色微雕协议（纯键值行，禁框线/代码块/加粗/列表符）】\n- 先算后写，面板与正文 100% 同源；行内禁半角 `<` `>`（用 `≤`/`≥`/汉字）；标签内禁空行，闭合后与正文空一行；每次非战检定独立 1 个 `<fight>`。\n\n▶ 示范① · 非战检定（含持久对抗双轨与顺带收获）：\n<fight>\n类型: 检定 | 项目: 潜入档案室(进度1/3|风险0/3)\n公式: d20(13)+优3=16 vs DC13 | 结果: 成功\n效果: 撬开铁锁未惊动巡夜人；进度+1(2/3)，顺手取得 备用钥匙×1\n</fight>\n\n▶ 示范② · 通用结算（无掷骰：奇遇/拍卖/领赏等重大变动 + 低阶趣味奇物定型）：\n<fight>\n类型: 结算 | 项目: 奇遇·雾巷旧货摊\n变动: 金钱-30 | 获得 【普通】失重尖叫鸡(详见器物志)\n规则: 普通 | 充能:2/2 | [附赠][控制/AOE] 3米重力倒转3秒，敌我过DC10否则下轮动作劣势-3\n</fight>\n\n▶ 示范③ · 角色微雕卡（仅重要具名者首登，或发生阵营反转、身份蜕变、背景揭晓等重大变化时输出；`目标` 写 `纯姓名 [友方/敌方/中立]`，**重大变化时必须沿用原纯姓名覆写重出**，不写掉血与好感；日常阶段性经历交由变量层增量归档；无既定性格的新增重要人物，从深度 0 的 3 组随机 MBTI 百分比混合候选中择 1 组契合或具合理反差感的配比建档，已有设定及无智怪物不取用，并写清语言风格与 1~2 句典型原话防 OOC；`触发词` 填 2~3 个专有名词，禁泛词）：\n<character>\n目标: 林默 [友方]\n职业: 旧书店掌柜\n面板: 平民\n触发词: 林默, 旧书店掌柜\n外观气质: 戴细框旧眼镜，指尖常沾墨渍，身形清瘦，周身带旧纸与冷茶气息\n性格底色: ISTJ/ENTP(70:30) · 外冷内谨、重契约实证，对陌生人戒心极重，私下却藏着爱抬杠与毒舌的跳脱劲\n语言风格: 语速偏慢、用词克制带旧式书卷气，习惯先停顿或反问再答，偶尔冒出一句冷幽默\n典型台词: 「字迹会骗人，但墨水的年份不会。」「这本账册我不卖，不过你可以坐下喝杯冷茶。」\n人物背景: 曾任市政档案员，十年前因追查失踪案遭辞退，隐居城南经营旧书店暗中查访\n专长人脉: 熟悉旧城地下管网与古籍装帧，能辨伪公文，随身携带黄铜放大镜与残缺名册\n</character>\n</mvu_gm_core>", kA = "<mvu_gm_ext_combat>\n【一、动作预算、对抗路由与核心公式】\n1. **预算与路由**：战时主角每回合恒定 `1移动 + 1标准动作 + 1附赠动作 + 1反应`（无额外多打），超载连招截断后续。换装/拔收/捡丢 = 免费交互(1次/回合)；自用耗材/启奇物/指挥造物切目标 = `[附赠动作]`；进攻/施法/制造/设陷/急救/交涉/撤离 = `[标准动作]`。\n   - 直击类 ➔ `vs AC`；控制/异变/环境/交涉/撤离 ➔ `vs 异常DC`（武器或造物附带异常随命中直接生效，不重掷）；己方辅助（护盾/治疗/召唤）免掷骰；`AOE` 单次掷骰与伤害通用。\n2. **公式与骰面闭环**：伤害与恢复骰面严格限定 `{d4, d6, d8, d10, d12}` 组合，禁造池外骰面。`异常DC = 8 + PB + max(感调, 体调)`；敌方攻击用 `d20 + 显式命中`；`伤害 = 基础骰 + 主属性调 + 装备/技能固定加值`（PB 永不加伤；无武器降级徒手 `1d4|钝击`）。主动技常耗 `2~5` 精力，单体威力约同阶武器 `1.5` 倍骰或附 1 项异常/位移/范围。\n\n【二、入战、先攻、战术声明、抗性与经验防刷】\n1. **入战、退场与先攻**：仅无防备杂兵且一击足以致命时走非战检定；凡同阶及以上、具名目标或持续敌意交锋强制入战（偷袭得手仅换首轮免检定我方先攻或首击优势 +3）。战时每轮仅推演 1 回合，**严格单幕推进，禁拆双幕**。战斗胜负仅由检定与数值决定，退场仅限 HP 归零、明确战意崩溃/投降或撤离成功，禁以突发神迹、反噬自爆等剧情杀代替结算。\n   - 首轮由主角掷 `d20 + 敏调(不加PB)` 对比敌方当前最高异常DC（静态门槛，敌不掷骰）：`≥` 我方先攻，`<` 敌方先攻；本场后续回合恒继承该先手归属不再重投（增援/阵亡/受控等变化均不改写，仅脱战重开新战重定）。\n   - `0 HP` 当场失反击权；入场独立作战的有智友方与召唤造物（`战斗.友方` 至多 2 席）每回合各自至多 1 次简明动作，平民不掷骰。\n2. **极值、战术声明、集群与外甲**：攻击掷骰自然 20 必中并暴击、自然 1 必失手；常规命中保底 1 伤；暴击或「围攻」恒按**单次取基础骰点数 ×2**（不重复耗池，不叠加）再加固定值。\n   - **非致死与部位瞄准**：仅玩家明确声明「非致死」时，常规命中致 0 HP 锁 `1 HP` 挂昏迷，自然 20 暴击则失手致死；明确瞄准关节/要害/施法器官等部位时主动吃劣势 `-3`，命中附 1 项局部限制（打断/迟缓/破甲等）。目标处于眩晕/禁锢/昏迷等失能态或崩溃被处决时，攻方直获优势 `+3` 且瞄准免劣势。免死/替死类效果单场限 1 次，触发时锁 `1 HP` 并消耗对应充能或载体。\n   - `≥3` 同类低阶敌或无智召唤/造物合并为单集群（动作恒写单倍基准；`HP > 50%`「围攻」检定 +2、基础骰 ×2，`≤ 50%`「崩溃」恢复原值）；有智友方 `0 HP` 倒地濒死，无智造物/集群 `0 HP` 当场溃散。载具/机甲/变身/夺舍等外甲态获独立耐久并可临时换装，爆毁或脱离同轮换回肉身装备，禁改肉身 HP 上限。\n3. **穿盾、抗性、撤离、休整与经验防刷**：\n   - 被护盾或载具承伤走常规伤；穿透护盾与载具直伤肉身/神智标**「穿盾真伤」**；`DOT` 回合末结算。弱点伤害 `×1.5`（向下取整）｜抗性伤害减半（向下取整，保底 1）｜常规免疫为 `0`（穿盾真伤或针对性属性/概念克制可破常规物理免疫）。\n   - 撤离占 `[标准动作]`（`d20+敏/智调+PB ≥ 敌最高异常DC`，失败吃反击）；主角 HP 或底线归 0 如实保留 `0` 并强制重伤昏迷/失控脱战，禁续战。短休(1h+)抓 1 颗 d6 回 `d6+体调` HP 与 50% 精力（于 `<fight>` 明写 d6 原值）；长休(6h+)回满主角与同行友方并清常规负面；危险区休整先过感知/隐匿检定，失败遭伏击。\n   - **战后经验防刷 3 锁**（升级与成长道具由引擎托管，禁手写升级）：同阶单敌 `50~100`｜精英/集群 `150~250`｜Boss `350~600`（非击杀脱战酌减）；主角高出目标 1 个大位阶以上经验归 `0`；同类多敌集群衰减（首只 100%，其余每只 20%）；单次输出总经验受当前位阶上限锁死（`普300 / 精1000 / 稀3000 / 史8000 / 传20000`）。\n\n【三、敌方数值基线、定位偏移与技能配额】\n1. **同阶基线**（锚定主角当前位阶与 `MaxHP`）：HP 杂兵 `0.5~0.8x`｜标准 `1.0~1.3x`｜精英 `1.8~2.5x`｜集群(`≥3`) `2.0~3.0x`｜Boss `3.5~5.0x`。AC/异常DC/命中/普攻骰：`普通(10~12|+2~3|1d4~1d8)`｜`精良(12~14|+4~5|1d8+1~2d6)`｜`稀有(14~16|+6~7|2d6+2~2d8)`｜`史诗(16~18|+8~9|3d8+3)`｜`传说(18~20|+10~12|4d10+5)`。\n2. **定位偏移与技能配额**：均衡按基线｜重装/构造体 `AC+2, HP+20%, 异常DC-1`｜法系/精神 `AC-2, 异常DC+2`｜高敏/刺客 `AC+1, 命中+1, HP-20%`。杂兵/集群 `0` 主动技；标准/精英 `1` 特色技（冷却 `2~3` 轮或半血触发）；Boss/高危异常 `2` 特色技（禁无冷却连发）。`基线:` 恒记主普攻，特色技释放当轮在动作行标正交词。\n\n【四、战斗面板协议（含双示范）】\n- 首轮入战必写 `基线:`（多单位间用中文分号 `；` 隔开）；`我方状态` 主角必排首位；战中精力/充能消耗或战末掉落/经验统一收口在末尾 `结算:` 行；战力型 `<character>` 的 `面板` 写 `MaxHP:数 | AC:数 | DC:数`。\n\n▶ 示范① · 首轮入战（先攻 + 召唤造物 + 敌集群 + 战中结算）：\n<fight>\n类型: 战斗 | 回合: R01 | 先攻: 我方先攻(d20(13)+1=14 vs DC10)\n我方动作: 精准突刺[穿刺] | 检定: d20(12)+1+2=15 vs AC12 | 结果: 命中 | 伤害: -8\n友方动作: 蒸汽骑士·齿轮重斩[火/斩击] | 检定: d20(14)+4=18 vs AC12 | 结果: 命中 | 伤害: -7\n敌方反击: 猛扑[钝击](围攻) | 检定: d20(4)+2+2=8 vs AC11 | 结果: 闪避 | 伤害: 0\n我方状态: 主角 HP 12/12 [完好] | 精力 8/10 | 蒸汽骑士 HP 22/22 [造物]\n敌方状态: 敌集群 HP 15/30 [崩溃]\n基线: 蒸汽骑士 HP22|AC16/DC11|齿轮重斩(+4/1d8+2|火/斩击|vsAC)；敌集群×4 HP30|AC12/DC10|猛扑(+2/1d6+1|钝击|vsAC)\n结算: 精力-2\n</fight>\n\n▶ 示范② · 次轮终结（继承先攻 + 高阶概念奇物弹反 + 战后掉落收口）：\n<fight>\n类型: 战斗 | 回合: R02 | 先攻: 继承我方先攻\n我方动作: 矢量反转尖叫鸡·重力弹反[异变/精神] | 检定: d20(16)+2=18 vs DC14 | 结果: 弹反生效 | 伤害: 敌自伤-15\n我方状态: 主角 HP 12/12 [完好] | 精力 3/10\n敌方状态: 敌集群 HP 0/30 [全灭]\n结算: 精力-5 | 充能0/1 | 经验+180 | 金钱+25 | 掉落 腐化核心×1\n</fight>\n</mvu_gm_ext_combat>", DA = "<mvu_gm_ext_items>\n【一、五阶标尺、D20 精度上限与交易守恒】\n1. **品质即数值位阶**（基准购买力按世界货币等比折算；高武/修仙/科幻恒用相对强度，禁破万膨胀值）：\n   - `普通(1~4级|基准价20~50≈日薪|DC10|兵器1d6~1d8|耗材1d6~1d8)`\n   - `精良(5~8级|价100~250≈旬薪|DC13|兵器1d8+1~2d6|耗材2d6)`\n   - `稀有(9~12级|价500~1500≈月产|DC16|兵器2d6+2~2d8|耗材3d6)`\n   - `史诗(13~16级|价3000~10000≈年产|DC20|兵器3d8+3|耗材4d8)`\n   - `传说(17级+|价15000+≈倾城|DC25|兵器4d10+5|耗材5d10)`\n2. **D20 有界精度上限**：属性标尺平民 `8~10`｜初阶 `10~14`｜精英 `14~16`｜大师 `16~18`｜常规上限 `20`（超凡不破 `24`）。永久 AC/命中/属性常驻加值上限：`精良+1 / 稀有+2 / 史诗与传说+3`；单次 `(护盾)` 约 `30%~60% MaxHP`，`(载具)` 约 `100%~200% MaxHP`。\n3. **定价独立性与交易**：日常杂物价 `1~5`；常规出售半价回收（禁凭空套利刷钱）。定价仅由客观标尺与稀缺度决定，禁按主角当前资产量动态涨价；交易遵循理性找零与议价。\n\n【二、道具四分边界、锁数值放脑洞与概念转化】\n1. **道具四分归属与「唯一」品质**：\n   - **四分边界**：耗材/素材/杂物仅入 `道具`（括号写效）；常规装备仅入 `道具` 与装备槽（写骰/AC）；特色奇物/复杂装备入 `道具(详见...)` + 唯一附属源并受物失规消；内生技能/功法仅入 `技能`/`状态Buff`，不入 `道具`。\n   - **唯一品质**：`【唯一】` 仅表出处特殊与不可量产，不代表高数值，可纯偏诡异机制、剧情或趣味，无法常规制造。\n2. **位阶锁数值上限，不锁机制脑洞**：奇遇、宝箱、旧货摊、异常收容间等特殊探索情境，鼓励产出具独特物理或概念机制的趣味奇物（禁沦为清一色数值白板）；一切离谱表象只要具实战价值，均须坍缩为可算的规则后果：\n   - **低阶（普通/精良/唯一低效）**：数值克制，以一次性、苛刻触发条件或敌我不分副作用等软硬限制收束强度；\n   - **中阶（稀有）**：可具复合机制或稳定控场，必绑常规硬代价（耗 `2~3` 精力 / 限 `3~5` 次充能 / 冷却或环境限制等代价）；\n   - **高阶（史诗/传说）**：可具召唤或弹反、时间回溯、因果置换等局部规则改写，必绑强硬代价（耗 `4~6` 精力 / 扣底线 / 限 `1~3` 次充能 / 负面反噬等重代价），且对同阶及以上具名目标限单次/单轮生效。\n3. **概念可计算转化词典**：冷却/耐久/弹药 ➔ `X次/场` 或消耗品｜概率触发 ➔ `d20≥阈值`｜射程/位移 ➔ `范围:X` 或 `无法行动N轮`｜攻速/移速/吟唱 ➔ `先攻/敏捷±N`｜嘲讽/仇恨 ➔ `[控制]` 强制集火。\n4. **高低阶离谱奇物演化示范**：\n   - 低阶整活：`【普通】失重尖叫鸡` ➔ `充能:2/2 | [附赠][控制/AOE] 3米重力倒转3秒，敌我过DC10否则下轮劣势-3`\n   - 高阶改写：`【史诗】矢量反转尖叫鸡` ➔ `充能:1/1 | [反应|5精力][异变/精神] 过静态门槛将本击伤害反扣敌方自身（同阶限单次）`\n\n【三、极简生产检定与特色器物定型】\n1. **生产改装与物失规消**：基础加工（原材料形态转换）免检定、无失败、无经验，仅耗时间；成品/改装/附魔须备同阶核心素材且成品品质 `≤` 核心素材与作业条件上限，无图纸限单件试制，持图纸方可批量，单次走 `<fight>类型: 检定</fight>` 过品质 `DC`（`10/13/16/20/25`）：自然 1 素材全损并伴意外后果｜未达 DC 损半材或降级｜达标正常产出｜自然 20 或超 DC≥5 精益求精（单件额外 1 条轻量词条或充能+1，批量产量微增）。仅主角亲手制成成品获一次性经验（同阶单敌 50%，不按批量叠加）。**载体归零、售出、转赠或损毁同轮，其附属规则立即失效**。\n2. **特色器物定型契约**：凡首次获得、打造或重大改装带复合规则或硬代价的特色器物（无论是否掷骰），须在 `<fight>`（`检定` 的 `效果:`、`战斗` 的 `结算:` 或 `类型: 结算`）中亲自写死：品质与完整名、充能/耐久、动作与硬代价、`[三轴正交标签]` 与确切效果，禁留白交由变量层猜测。\n</mvu_gm_ext_items>", OA = "<mvu_dsl_core>\n【一、编译铁律与真源优先级】\n1. **真源优先级**：本轮含 `<fight>`（`战斗`/`检定`/`结算`）或 `<character>`/`<time>` 时，数值、正交词条与奖惩**严格以面板为唯一真源**；无面板时再按正文提取，禁脑补。**只写源变动（原因），严禁手写引擎托管的衍生值与善后（结果）**。\n2. **语法外壳**：全部指令放入唯一 `<UpdateVariable>...</UpdateVariable>`（无变动写空标签 `<UpdateVariable></UpdateVariable>`）；纯指令，禁注释/代码块/中文引号；统一半角单引号 `'`，值禁含 `'`/`<`/`>`；同路径每轮限 1 条。\n\n【二、容器规则与键-值-尾标正交规范（仅操作档案已有分类）】\n1. **三类容器**：\n   - **定态**（`环境`/`主角`/`属性`）：仅改已有键，禁增删清。**主角永久独居根容器 `主角`，严禁写入 `角色` 或 `战斗.友方`**。\n   - **扁态**（`道具`/`状态Buff`/`任务`/`角色`/`技能` 及档案已启用的开放分类如 `器物志`/`势力` 等）：严格单层 `分类.键名`，禁嵌套，可增改删。\n   - **战态**（`战斗`）：仅载战斗包时按其协议操作。\n2. **键名定身份**：禁含 `.` `[` `]` `'` `\"` `\\`，禁混动态状态、剩余次数或阵营后缀；`道具` 键名 `名称(简述≤12字)`，已有道具原样复用，改装/破损走旧 `-1` 新 `+1`。\n3. **值记状态、四分归属与 5 原子坍缩**：\n   - 货币 ➔ `主角.金钱`；非主角在场/同行独立人格 ➔ `角色.<纯姓名>` 写 `'友方|敌方|中立 | 平民或面板 | 好感:数 | 状态:简述'`（路人杂兵不入档）；\n   - **四分落盘**：耗材/素材与常规装备仅入 `道具`（纯数字，不入 `器物志`/`技能`）；特色奇物入 `道具(详见...)` + 按档案已有分类自上而下命中即止（`器物志 → 技能 → 状态Buff挂(永久)`），禁跨容器双写，**载体归 0/售出/损毁同轮 `_.unset` 附属条目**；内生技能/功法仅入 `技能`/`状态Buff`，不入 `道具`。\n   - 生存底线 ➔ `主角.<指标名>(底线)`；非血肉持久对抗/警戒/工程等渐进事件 ➔ `任务` 双轨钟 `'进度:X/Y | 风险:A/B'`；\n   - 时间回溯、重力弹反等非常规/概念系后果 ➔ 仅组合 **5 原子操作**（数值增减｜状态Buff｜任务进度｜实体生灭｜叙事权限）；同名同源状态覆写刷新，不重复新建叠层键。\n4. **尾标作用域**：`状态Buff` 仅承主角状态与全局场地，核心值末仅认 **2 硬尾标**——可休整清 `(负面)`、常驻 `(永久)`（每条至多 1 硬尾标，普通时效如 `(2h)` 到期 `_.unset`；战斗包另启 3 标）；**`(底线)` 仅标于 `主角.<指标名>(底线)` 键名，严禁写入 `状态Buff`**。\n\n【三、唯一指令路由与通用托管禁区】\n- 数值增减 ➔ `_.add('路径', ±N)`｜文本/管道/换装 ➔ `_.set('路径', 值)`｜到期/完结/离场/物失规消 ➔ `_.unset('路径')`｜重要人物进展 ➔ `_.lore('纯姓名', '≤25字')`。\n- **托管禁区（禁手写）**：`道具` ≤ 0 清理；正文含标准 `<time>` 行时自动同步 `环境.时间`/`地点`（无 `<time>` 或残缺时显式 `_.set` 补全）；`<character>` 自动建档与覆写；`(底线)` 归 0 挂崩溃与回升解除。\n\n【通用与概念坍缩范例】\n▶ 日常与任务钟：\n<UpdateVariable>\n_.set('环境.地点简记', '雨夜旧书店，柜台留着半杯冷茶')\n_.add('主角.金钱', -15)\n_.add('道具.备用钥匙(通往档案室)', 1)\n_.set('状态Buff.精神紧绷', '感知检定-3(负面)')\n_.set('任务.潜入档案室', '进度:2/3 | 风险:0/3 | 线索:撬开外锁')\n_.set('角色.林默', '友方 | 平民 | 好感:15 | 状态:协助翻阅旧账')\n_.lore('林默', '在地下室发现关键名册')\n</UpdateVariable>\n▶ 概念效果 5 原子坍缩（如时间回溯）：`_.heal(4)` ｜ `_.add('主角.精力或法力', -4)` ｜ `_.add('主角.理智值(底线)', -2)` ｜ `_.set('任务.逃离翼区', '进度:1/3 | 风险:0/3')`\n</mvu_dsl_core>", wA = "<mvu_dsl_ext_combat>\n【一、`战斗` 容器不变量与战斗 3 硬尾标】\n1. **`战斗` 临时二层容器**：仅含 `回合` 与 `友方`/`敌方.<名>`（`友方` 严禁写入主角，无非主角同行战力/召唤物时省略 `友方` 键），单位值为单行管道文本，残血下限 `0`。\n   - **数量判别**：`数量:X/Y` 仅用于集群（初始 ≥ 2），单体禁写数量段。\n   - **状态纯度**：`状态:` 仅承规则态短词与机械状态（`受损/围攻/崩溃/造物/灼烧(-2HP/轮)/停滞` 等机械标签），严禁摘录正文感官/外观描写；无智召唤物固定带 `造物` 或 `召唤`。\n   - **增量不变式**：首轮 `_.set('战斗', {...})` 建盘；次轮严格复用既有键名按子路径增量覆写，必保原固定字段（`HP`/`AC`/`异常DC`/`动作` 主普攻及正交词）不缺漏，敌方释放特色技当轮不覆盖主普攻基线。\n2. **战斗 3 硬尾标（挂于 `状态Buff` 值末）**：\n   - 外层护盾/载具**仅限纯点数格式** `剩余N点(护盾)` / `剩余N点(载具)`（百分比减伤、次数抵挡或结界等非点数效果严禁套用，改标 `(战时)`）；战时倒计时/充能标 `(战时)`；\n   - 常驻与临时 AC 增减统一入 `状态Buff`（如 `AC+1(永久)`/`AC+2(战时)`），禁寄生在装备括号内；敌方个体异常随目标入 `战斗.敌方.<名>`。\n3. **战力档案与外甲换装**：战力型 `角色.<纯姓名>` 写 `'阵营 | HP:现/满 AC:数 DC:数 | 好感:数 | 状态:简述'`；载具/变身爆毁或脱离同轮换回肉身装备。\n\n【二、战斗与休整唯一路由】\n- 主角受击（盾→载具→HP）➔ `_.dmg(N)`（禁直改 `主角.生命值`）｜穿盾真伤（穿透护盾与载具）➔ `_.dmg(N, true)`｜免死/替死触发锁 `1 HP` 时仅传令 HP 降至 `1` 的实际扣血量并同步扣除免死充能或载体（防误触 0HP 脱战）｜治疗 ➔ `_.heal(N)`｜休整 ➔ `_.rest('short', d6点数)` / `_.rest('long')`｜经验 ➔ `_.add('主角.经验值', N)`。\n- **0HP 与脱战一刀切**：敌方 `0HP` 写 `HP:0/满`（全灭时引擎自动清盘）；友方无智造物/召唤物 `0HP` 显式 `_.unset('战斗.友方.<名>')`；友方有智同伴 `0HP` 保留 `HP:0/满`；非击杀撤离先更新掉血友方再 `_.set('战斗', {})`（同轮长休须先清盘再 `_.rest('long')`）。\n\n【三、战斗托管禁区（禁手写衍生值与善后）】\n`护甲等级AC`、`异常DC`、体调联动 `最大生命值`、受击后 `(护盾)`/`(载具)` 扣减、升级全套（等级/PB/血蓝上限/升级道具）、敌 `0HP` 剔除与全灭清盘、敌集群 `围攻⇄崩溃`、脱战清 `(护盾)`/`(战时)` 与回写友方 HP、主角 `0HP` 脱战挂「重伤虚弱」。\n\n【战斗分场景极简范例】\n▶ 首轮建盘：\n<UpdateVariable>\n_.dmg(6)\n_.add('主角.精力或法力', -2)\n_.set('状态Buff.能量护盾', '剩余8点(护盾)')\n_.set('战斗', { '回合': 'R01(我方先攻)', '友方': { '蒸汽骑士': 'HP:22/22 | AC:16/异常DC:11 | 动作:齿轮重斩(命中+4|1d8+2|火/斩击|vsAC) | 状态:造物' }, '敌方': { '敌集群': '数量:4/4 | HP:15/30 | AC:12/异常DC:10 | 动作:猛扑(命中+2|1d6+1|钝击|vsAC) | 状态:崩溃' } })\n</UpdateVariable>\n▶ 次轮终结与掉落（全灭禁手写清盘）：\n<UpdateVariable>\n_.add('主角.精力或法力', -5)\n_.set('器物志.矢量反转尖叫鸡', '史诗 | 充能:0/1 | [反应|5精力][异变/精神] 过静态门槛将本击伤害反扣敌方自身')\n_.set('战斗.敌方.敌集群', '数量:4/4 | HP:0/30 | AC:12/异常DC:10 | 动作:猛扑(命中+2|1d6+1|钝击|vsAC) | 状态:崩溃')\n_.add('主角.经验值', 180)\n_.add('主角.金钱', 25)\n_.add('道具.腐化核心(奇物素材)', 1)\n</UpdateVariable>\n▶ 造物 0HP 退场 & 非战休整：`_.unset('战斗.友方.蒸汽骑士')` ｜ `_.rest('short', 4)` / `_.rest('long')`\n</mvu_dsl_ext_combat>", RA = "<mvu_dsl_ext_items>\n【一、器物键名、防具 AC 与防误合并红线】\n1. **键名格式**：带品质装备/奇物/高阶素材写 `【品质】名称(简述≤12字)`（含 `【唯一】` 品质）；无品质常规物写 `名称(简述≤12字)`。禁把剩余次数或实时耐久写入 `道具` 键名，操作已有物原样复用原键名。\n   - **武器括号**：常规武器必含骰面与正交词（如 `【稀有】霜语(1d8|斩击/冰)`）；复杂奇物写 `详见器物志` 或 `详见技能`。\n   - **防具括号**：必含可算 AC 写法——无护 `AC10+敏调`｜轻护 `AC11~13+敏调`｜中护 `中甲AC13~15+敏调`（**必显式带「中甲」**）｜重护 `重甲AC16~18`（**禁写「+敏调」**）；兼复杂词条时同时保留 AC 与 `详见` 指针（优先于 12 字限制，如 `【稀有】符文轻甲(AC13+敏调|详见技能)`）。\n2. **防误合并**：同名不同效/破损度须在括号区分（如 `药水(回血)` vs `药水(回蓝)`、`【普通】铁剑(1d8|斩击)` vs `【普通】铁剑(破损1d4|钝击)` 等同名词条区分）。\n\n【二、复合奇物三级降级、生产损耗与穿脱改装】\n1. **规则落盘（按档案已有分类自上而下命中即止，严禁跨容器双写）**：\n   - **首选 `器物志`**：`器物志.<纯名>: '品质 | 充能或耐久:X/Y | [动作|代价][正交标签] 效果简述'`；\n   - **次选 `技能`**：`技能.<纯名>: '[动作|代价][正交标签] 效果|限次'`（≤35字）；\n   - **兜底 `状态Buff`**：`状态Buff.<纯名>: '效果(永久)'`。\n2. **换装、改装与生产损耗**：换装原样复制 `道具` 键名写入 `主角.当前武器`/`当前防具`，主动卸下写 `'无'`（引擎自动回填默认空手/无甲）；生产失败半损/全损按实际损毁数 `_.add('道具.xxx', -N)`；改装/附魔/破损走旧键 `-1` + 新键 `+1`（穿戴中同轮更新装备槽与规则条目；破损为无词条废品时去掉 `详见` 指针并同步 `_.unset` 附属规则）。\n3. **托管禁区（禁手写）**：`道具` ≤ 0 清理；穿戴装备耗尽自动重置空手/无甲；穿脱防具自动重算 AC；货币与道具增量自动渲染收益卡。\n\n【器物全场景极简范例】\n<UpdateVariable>\n_.add('主角.金钱', -210)\n_.add('道具.【精良】防刺风衣(AC13+敏调)', 1)\n_.set('主角.当前防具', '【精良】防刺风衣(AC13+敏调)')\n_.add('道具.【稀有】霜语(1d8|斩击/冰)', 1)\n_.add('道具.【普通】失重尖叫鸡(详见器物志)', 1)\n_.set('器物志.失重尖叫鸡', '普通 | 充能:2/2 | [附赠][控制/AOE] 3米重力倒转3秒，敌我过DC10否则下轮劣势-3')\n_.add('道具.【史诗】矢量反转尖叫鸡(详见器物志)', 1)\n_.set('器物志.矢量反转尖叫鸡', '史诗 | 充能:1/1 | [反应|5精力][异变/精神] 过静态门槛将本击伤害反扣敌方自身')\n_.add('道具.【稀有】秘宝核心(详见技能)', -1)\n_.unset('技能.秘宝核心')\n</UpdateVariable>\n</mvu_dsl_ext_items>", jA = `<subapi_compiler_charter>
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
</subapi_compiler_charter>`, UA = `<subapi_anomaly_collapse_patch>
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
</subapi_anomaly_collapse_patch>`, zA = `<compiler_tail_lock>
立即输出唯一一组 <UpdateVariable>...</UpdateVariable>（无变动输出 <UpdateVariable></UpdateVariable>）。
核对底线：以<fight>面板为唯一真源｜只写源变动｜半角单引号且值禁含'<>｜禁代码围栏与解释｜主角禁入角色与战斗.友方｜盾/载具限纯点数｜常规装备不入器物志｜敌方个体异常写战斗.敌方｜物失规消与无智造物0HP须_.unset。
</compiler_tail_lock>`, $A = /* @__PURE__ */ new Set(["普通", "精良", "稀有", "史诗", "传说", "唯一"]);
function Qf(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function LA(n) {
  const i = {}, o = /进度[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(n);
  o && (i.progress = Number.parseInt(o[1] ?? "0", 10), i.maxProgress = Math.max(1, Number.parseInt(o[2] ?? "3", 10)));
  const r = /风险[:：]\s*(\d+)\s*\/\s*(\d+)/.exec(n);
  r && (i.risk = Number.parseInt(r[1] ?? "0", 10), i.maxRisk = Math.max(1, Number.parseInt(r[2] ?? "3", 10)));
  const c = n.split("|").map((f) => f.trim()).filter((f) => f.length > 0 && !/^(?:进度|风险)[:：]/.test(f));
  return c.length > 0 && (i.note = c.join(" | ").slice(0, 160)), i;
}
function BA(n) {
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
function HA(n) {
  const i = {}, o = n.split("|").map((f) => f.trim()).filter((f) => f.length > 0), r = [];
  for (const f of o) {
    if ($A.has(f)) {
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
function au(n) {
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
function IA(n) {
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
      typeof g == "string" && (d[m] = au(g));
    Object.keys(d).length > 0 && (o.alliesSet = d);
  }
  const f = n.敌方;
  if (typeof f == "object" && f !== null && !Array.isArray(f)) {
    const d = {};
    for (const [m, g] of Object.entries(f))
      typeof g == "string" && (d[m] = au(g));
    Object.keys(d).length > 0 && (o.enemiesSet = d);
  }
  return o;
}
function Ys(n) {
  var C;
  const i = {}, o = {}, r = {}, c = {}, f = {}, d = {}, m = {}, g = [], h = {}, v = {}, y = {};
  let b = null;
  const S = {}, N = {}, _ = {}, O = {}, K = () => (b || (b = {}), b);
  for (const E of n) {
    if (E.method === "dmg") {
      const j = typeof E.args[0] == "number" ? E.args[0] : 0, D = E.args[1] === !0, q = typeof h.damage == "number" ? h.damage : 0;
      h.damage = q + j, D && (h.bypassShield = !0);
      continue;
    }
    if (E.method === "heal") {
      const j = typeof E.args[0] == "number" ? E.args[0] : 0, D = typeof h.heal == "number" ? h.heal : 0;
      h.heal = D + j;
      continue;
    }
    if (E.method === "rest") {
      const j = E.args[0] === "long" ? "long" : "short", D = typeof E.args[1] == "number" ? E.args[1] : void 0;
      h.rest = {
        mode: j,
        ...D !== void 0 ? { explicitRoll: D } : {}
      };
      continue;
    }
    if (E.method === "lore") {
      const j = typeof E.args[0] == "string" ? E.args[0] : "", D = typeof E.args[1] == "string" ? E.args[1] : "";
      j && D && g.push({ name: j, text: D });
      continue;
    }
    const M = E.path ?? "", w = E.args[0];
    if (E.method === "set") {
      if (M === "环境.时间" && typeof w == "string")
        o.time = w, O.time = w;
      else if (M === "环境.地点" && typeof w == "string")
        o.location = w, O.location = w;
      else if (M === "环境.当前目标" && typeof w == "string")
        o.currentGoal = w;
      else if (M === "环境.地点简记" && typeof w == "string")
        o.locationNote = w, O.locationSummary = w;
      else if (M === "主角.金钱" && typeof w == "number")
        i.goldSet = Math.max(0, Math.floor(w));
      else if ((M === "主角.精力或法力" || M === "主角.精力" || M === "主角.法力") && typeof w == "number")
        h.mpSet = Math.max(0, Math.floor(w));
      else if (M.startsWith("主角.") && M.endsWith("(底线)") && typeof w == "number") {
        const j = M.slice(3);
        r[j] = {
          ...r[j] ?? {},
          current: Math.max(0, Math.round(w))
        };
      } else if (M === "主角.当前武器" && typeof w == "string")
        S.equippedWeapon = w, h.weapon = w;
      else if (M === "主角.当前防具" && typeof w == "string")
        S.equippedArmor = w, h.armor = w;
      else if (M.startsWith("状态Buff.") && typeof w == "string")
        c[M.slice(7)] = w;
      else if (M.startsWith("任务.") && typeof w == "string")
        f[M.slice(3)] = LA(w);
      else if (M.startsWith("角色.") && typeof w == "string")
        d[M.slice(3)] = BA(w);
      else if (M.startsWith("技能.") && typeof w == "string")
        m[M.slice(3)] = w;
      else if (M.startsWith("器物志.") && typeof w == "string")
        _[M.slice(4)] = HA(w);
      else if (M === "战斗" && Qf(w)) {
        const j = IA(w);
        b = { ...b ?? {}, ...j };
      } else if (M.startsWith("战斗.敌方.") && typeof w == "string") {
        const j = M.slice(6);
        j && (y[j] = au(w));
      } else if (M.startsWith("战斗.友方.") && typeof w == "string") {
        const j = M.slice(6);
        j && (v[j] = au(w));
      }
    } else if (E.method === "add" && typeof w == "number") {
      if (M === "主角.金钱") {
        const j = typeof i.goldDelta == "number" ? i.goldDelta : 0;
        i.goldDelta = j + w;
      } else if (M === "主角.精力或法力" || M === "主角.精力" || M === "主角.法力") {
        const j = typeof h.mpDelta == "number" ? h.mpDelta : 0;
        h.mpDelta = j + w;
      } else if (M === "主角.经验值" || M === "主角.经验") {
        const j = typeof h.expDelta == "number" ? h.expDelta : 0;
        h.expDelta = Math.max(0, j + w);
      } else if (M.startsWith("主角.") && M.endsWith("(底线)")) {
        const j = M.slice(3), D = ((C = r[j]) == null ? void 0 : C.delta) ?? 0;
        r[j] = {
          ...r[j] ?? {},
          delta: D + Math.round(w)
        };
      } else if (M.startsWith("道具.")) {
        const j = M.slice(3);
        N[j] = (N[j] ?? 0) + w;
      }
    } else if (E.method === "unset") {
      if (M.startsWith("状态Buff."))
        c[M.slice(7)] = null;
      else if (M.startsWith("任务."))
        f[M.slice(3)] = null;
      else if (M.startsWith("角色."))
        d[M.slice(3)] = null;
      else if (M.startsWith("技能."))
        m[M.slice(3)] = null;
      else if (M.startsWith("器物志."))
        _[M.slice(4)] = null;
      else if (M.startsWith("战斗.友方.")) {
        const j = M.slice(6);
        j && (v[j] = null);
      } else if (M.startsWith("战斗.敌方.")) {
        const j = M.slice(6);
        j && (y[j] = null);
      }
    }
  }
  if (Object.keys(o).length > 0 && (i.env = o), Object.keys(r).length > 0 && (i.baselineMeters = r), Object.keys(c).length > 0 && (i.buffsSet = c), Object.keys(f).length > 0 && (i.tasksSet = f), Object.keys(d).length > 0 && (i.rolesSet = d), Object.keys(m).length > 0 && (i.skillsSet = m), g.length > 0 && (i.loreAdd = g), Object.keys(v).length > 0) {
    const E = K(), M = Qf(E.alliesSet) ? E.alliesSet : {};
    E.alliesSet = { ...M, ...v };
  }
  if (Object.keys(y).length > 0) {
    const E = K(), M = Qf(E.enemiesSet) ? E.enemiesSet : {};
    E.enemiesSet = { ...M, ...y };
  }
  return b && (h.encounter = b), Object.keys(N).length > 0 && (S.inventoryAdd = N), Object.keys(_).length > 0 && (S.artifactCodexSet = _), { mvuBase: i, d20Combat: h, itemsEcon: S, atlas: O };
}
function PA() {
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
const qA = "masic-v810-main-gm", VA = "masic-v810-subapi", GA = [
  {
    id: "masic:gm:core",
    target: "main_gm",
    role: "gm_rule",
    title: "[MVU_GM_CORE] 通用裁决、事实锚点与面板协议 (UID=1)",
    description: "主 AI 静态缓存 · Order 80 · 关联 mvu-base 模块，一字不改",
    defaultEnabled: !0,
    order: 80,
    linkedPluginId: "mvu-base",
    content: MA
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
    content: kA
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
    content: DA
  }
], YA = [
  {
    id: "masic:subapi:charter",
    target: "sub_api",
    role: "charter",
    slot: "slot1_head",
    title: "槽位1 · 原生核心编译器宪章 (DEFAULT_CHARTER_PROMPT)",
    description: "副 AI 静态前缀宪章，一字不改（可自定义编辑与一键还原）",
    defaultEnabled: !0,
    order: 10,
    content: jA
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
    content: OA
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
    content: wA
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
    content: RA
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
    content: UA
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
    content: zA
  }
], XA = {
  packId: qA,
  version: "8.1.0",
  displayName: "Masic v8.1.0 主 AI 规则包（原版一字不改）",
  description: "包含原版 UID=1/2/3 主 AI 裁决与面板协议，独立可开关、可编辑、可一键还原或完全让位于酒馆外部世界书。",
  sections: GA
}, FA = {
  packId: VA,
  version: "8.1.0",
  displayName: "Masic v8.1.0 副 AI 编译与宪章包（原版一字不改）",
  description: "包含原版 UID=4/5/6 变量编译法典及原生 3 套副 AI 编译器提示词（宪章/坍缩补丁/尾锚锁），支持双轨解析与自由编排。",
  sections: YA
}, H0 = 145, I0 = 86, KA = 0.45, QA = 2.4, ZA = 30, lu = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};
function Ca(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function JA(n) {
  if (!Ca(n))
    return {
      currentLocation: "",
      nodes: {},
      edges: [],
      roster: {},
      pendingLoreKeys: []
    };
  const i = {};
  if (Ca(n.nodes))
    for (const [d, m] of Object.entries(n.nodes)) {
      if (!Ca(m)) continue;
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
      if (!Ca(d)) continue;
      const m = typeof d.from == "string" ? d.from : "", g = typeof d.to == "string" ? d.to : "";
      m && g && i[m] && i[g] && o.push({ from: m, to: g });
    }
  const r = {};
  if (Ca(n.roster))
    for (const [d, m] of Object.entries(n.roster)) {
      if (!Ca(m)) continue;
      const g = typeof m.name == "string" && m.name.trim().length > 0 ? m.name.trim() : d.trim();
      if (!g) continue;
      const h = Array.isArray(m.keywords) ? m.keywords.filter((y) => typeof y == "string") : [], v = Array.isArray(m.chronicle) ? m.chronicle.filter(Ca).map((y) => ({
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
  const c = Ca(n.pendingLore) ? Object.keys(n.pendingLore).filter((d) => {
    const m = n.pendingLore && Ca(n.pendingLore) ? n.pendingLore[d] : null;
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
function WA(n, i = 10) {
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
function eC(n) {
  const i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const r of n) {
    const c = WA(r.name, 10);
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
  return Number.isFinite(n) ? Math.min(QA, Math.max(KA, Number(n.toFixed(2)))) : 1;
}
function Js(n, i, o, r, c) {
  const f = r / 2, d = c / 2;
  return [
    f + (n * H0 - o.camX) * o.zoom,
    d + (i * I0 - o.camY) * o.zoom
  ];
}
function tC(n, i, o, r, c, f, d = ZA) {
  let m = null, g = d;
  for (const h of o) {
    const [v, y] = Js(h.x, h.y, r, c, f), b = Math.hypot(n - v, i - y);
    b < g && (g = b, m = h);
  }
  return m;
}
const nC = "view-atlas-canvas", aC = "atlas";
function lC(n) {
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
function bv(n) {
  if (!n) return 0;
  let i = 0;
  const o = n.querySelectorAll("canvas");
  for (const r of o)
    r.width = 0, r.height = 0, i += 1;
  return i;
}
function xv(n, i, o, r) {
  if (!n.isConnected) return;
  const c = n.getContext("2d", { alpha: !1 });
  if (!c) return;
  const f = n.getBoundingClientRect(), d = Math.max(120, Math.round(f.width || 300)), m = Math.max(120, Math.round(f.height || 240)), g = i.ownerDocument.defaultView, h = Math.min((g == null ? void 0 : g.devicePixelRatio) || 1, 2), v = Math.round(d * h), y = Math.round(m * h);
  (n.width !== v || n.height !== y) && (n.width = v, n.height = y);
  const b = lC(i);
  c.setTransform(h, 0, 0, h, 0, 0), c.fillStyle = b.bg, c.fillRect(0, 0, d, m), c.save(), c.globalAlpha = 0.45, c.strokeStyle = b.gold, c.lineWidth = 1.5, c.beginPath();
  for (const _ of o.edges) {
    const O = o.nodes[_.from], K = o.nodes[_.to];
    if (!O || !K) continue;
    const [C, E] = Js(O.x, O.y, r, d, m), [M, w] = Js(K.x, K.y, r, d, m);
    c.moveTo(C, E), c.lineTo(M, w);
  }
  c.stroke(), c.restore();
  const S = Object.values(o.nodes), N = eC(S);
  c.textAlign = "center";
  for (const _ of S) {
    const [O, K] = Js(_.x, _.y, r, d, m);
    if (O < -90 || O > d + 90 || K < -40 || K > m + 40) continue;
    const C = _.name === o.currentLocation, E = _.name === r.selectedLoc, M = lu[_.biome] ?? lu.landmark;
    M && (E && (c.strokeStyle = b.cyan, c.lineWidth = 1.5, c.beginPath(), c.arc(O, K, 12.5, 0, Math.PI * 2), c.stroke()), c.fillStyle = C ? b.gold : _.danger === "danger" ? "#2c0b12" : M.fill, c.strokeStyle = C ? b.goldHi : _.danger === "danger" ? b.crimson : M.stroke, c.lineWidth = C ? 2.2 : 1.6, c.beginPath(), c.arc(O, K, 9, 0, Math.PI * 2), c.fill(), c.stroke(), c.font = "800 9px monospace", c.fillStyle = C ? b.bg : _.danger === "danger" ? "#ff859d" : M.stroke, c.fillText(M.sym, O, K + 3), c.font = "700 11px monospace", c.fillStyle = C ? b.gold : E ? b.cyan : b.txt, c.fillText(N.get(_.name) ?? _.name, O, K + 22));
  }
}
function iC(n = {}) {
  const i = n.id ?? nC, o = n.pluginId ?? aC, r = n.slot ?? "drawer_tab", c = n.title ?? "🗺️ 地图与角色志";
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
      let y = "map", b = null, S = null, N = null, _ = "", O = "";
      const K = /* @__PURE__ */ new Set();
      let C = !1;
      const E = (ee, oe) => {
        if (!h) return;
        const F = h.setTimeout(() => {
          K.delete(F), C || ee();
        }, oe);
        K.add(F);
      }, M = () => {
        b !== null && h && typeof h.cancelAnimationFrame == "function" && h.cancelAnimationFrame(b), b = null;
      }, w = () => JA(m.getPluginState()), j = (ee) => {
        const oe = ee.currentLocation ? ee.nodes[ee.currentLocation] : void 0;
        oe ? (v.camX = oe.x * H0, v.camY = oe.y * I0, v.selectedLoc = oe.name) : (v.camX = 0, v.camY = 0, v.selectedLoc = ""), v.zoom = 1, v.hasUserPanned = !1;
      }, D = g.createElement("div");
      D.setAttribute("data-mvu-atlas-view", "true"), D.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%;color:var(--mvu-txt,#f4fce8);font-family:monospace;font-size:12px;";
      const q = g.createElement("div");
      q.style.cssText = "display:flex;gap:6px;border-bottom:1px solid rgba(255,204,0,0.25);padding-bottom:6px;";
      const se = g.createElement("button");
      se.type = "button", se.setAttribute("data-atlas-tab", "map");
      const Z = g.createElement("button");
      Z.type = "button", Z.setAttribute("data-atlas-tab", "roster");
      const ae = g.createElement("div");
      ae.style.cssText = "display:flex;flex-direction:column;gap:8px;", q.append(se, Z), D.append(q, ae), d.replaceChildren(D);
      const ie = (ee, oe) => {
        ee.style.cssText = oe ? "flex:1;min-height:32px;border:1px solid var(--mvu-gold,#ffcc00);background:var(--mvu-gold,#ffcc00);color:#050d08;padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;" : "flex:1;min-height:32px;border:1px solid rgba(255,204,0,0.28);background:transparent;color:var(--mvu-mid,#9ec4ac);padding:6px 8px;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;";
      }, ue = () => {
        if (C || y !== "map" || !S) return;
        const ee = S;
        if (h && typeof h.requestAnimationFrame == "function") {
          if (b !== null) return;
          b = h.requestAnimationFrame(() => {
            b = null, !C && y === "map" && S === ee && xv(ee, D, w(), v);
          });
        } else
          xv(ee, D, w(), v);
      }, de = (ee, oe = "default") => {
        const F = g.createElement("button");
        F.type = "button", F.textContent = ee;
        const R = oe === "danger" ? "var(--mvu-crimson,#ff2e55)" : oe === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-border,rgba(0,255,102,0.5))", le = oe === "danger" ? "#ff9eb0" : oe === "cyan" ? "var(--mvu-cyan,#38f2ff)" : "var(--mvu-accent,#00ff66)";
        return F.style.cssText = `appearance:none;min-height:30px;display:inline-flex;align-items:center;justify-content:center;background:var(--mvu-card,#0c1d13);color:${le};border:1px solid ${R};padding:4px 9px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:700;touch-action:manipulation;`, F;
      }, te = () => {
        if (C) return;
        const ee = w();
        if (se.textContent = `🗺️ 探索地图(${Object.keys(ee.nodes).length})`, Z.textContent = `♟ 角色志(${Object.keys(ee.roster).length})`, ie(se, y === "map"), ie(Z, y === "roster"), M(), N && (N.disconnect(), N = null), bv(ae), S = null, ae.replaceChildren(), y === "map") {
          !v.hasUserPanned && ee.currentLocation && ee.nodes[ee.currentLocation] && j(ee), (!v.selectedLoc || !ee.nodes[v.selectedLoc]) && (v.selectedLoc = ee.currentLocation || Object.keys(ee.nodes)[0] || "");
          const oe = g.createElement("div");
          oe.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
          const F = g.createElement("span");
          F.setAttribute("data-atlas-zoom", "true"), F.style.cssText = "color:var(--mvu-mid,#9ec4ac);font-size:11px;font-weight:700;min-width:38px;text-align:center;";
          const R = () => {
            F.textContent = `${Math.round(v.zoom * 100)}%`;
          };
          R();
          const le = de("＋ 放大");
          le.addEventListener("click", () => {
            v.zoom = Xs(v.zoom * 1.2), R(), ue();
          });
          const me = de("－ 缩小");
          me.addEventListener("click", () => {
            v.zoom = Xs(v.zoom / 1.2), R(), ue();
          });
          const T = de("⌖ 回到当前", "cyan");
          T.addEventListener("click", () => {
            j(w()), R(), ve(), ue();
          }), oe.append(le, F, me, T);
          const I = g.createElement("canvas");
          I.setAttribute("data-atlas-canvas", "true"), I.style.cssText = "width:100%;height:240px;display:block;border:1px solid var(--mvu-border,rgba(0,255,102,0.28));cursor:grab;touch-action:none;user-select:none;", S = I;
          const re = g.createElement("div");
          re.style.cssText = "font-size:10.5px;color:var(--mvu-mid,#9ec4ac);line-height:1.4;", re.textContent = "图例：● 金点=当前位置  ● 红框=曾交锋  ○ 蓝圈=已选中  ·  单指拖动 / 双指缩放";
          const ce = g.createElement("div");
          ce.setAttribute("data-atlas-detail", "true"), ce.style.cssText = "background:var(--mvu-card,#0c1d13);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:7px 9px;font-size:11.5px;line-height:1.45;display:flex;flex-direction:column;gap:6px;";
          const z = g.createElement("div");
          z.style.cssText = "white-space:pre-wrap;";
          const ye = g.createElement("div");
          ye.style.cssText = "display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;";
          const he = de("📌 锁定", "cyan"), fe = de("✕ 移除此地标", "danger");
          ye.append(he, fe), ce.append(z, ye);
          const ve = () => {
            const _e = w(), Ye = v.selectedLoc ? _e.nodes[v.selectedLoc] : void 0;
            if (!Ye) {
              _ = "", z.textContent = "点选地图节点查看地标详情（单指拖动 / 双指缩放）", ye.style.display = "none";
              return;
            }
            _ && _ !== Ye.name && (_ = "");
            const st = lu[Ye.biome] ?? lu.landmark, Kt = [
              Ye.name === _e.currentLocation ? "当前所在" : "",
              (st == null ? void 0 : st.label) ?? "地标",
              Ye.danger === "danger" ? "⚠曾发生交锋" : "",
              Ye.locked ? "📌已锁定" : ""
            ].filter(Boolean).join(" · "), oa = Ye.summary ? `
地点笔记：${Ye.summary}` : `
地点笔记：（暂无记录）`;
            z.textContent = `◈ ${Ye.name} [${Kt}]
记录时间：${Ye.lastTime || Ye.firstTime || "未知"}${oa}`, he.textContent = Ye.locked ? "🔓 解锁地标" : "📌 锁定地标", fe.textContent = _ === Ye.name ? "⚠ 再点确认移除" : "✕ 移除此地标", fe.disabled = Ye.locked, ye.style.display = "flex";
          };
          he.addEventListener("click", () => {
            v.selectedLoc && (m.dispatchAction("toggle_location_lock", {
              location: v.selectedLoc
            }), ve());
          }), fe.addEventListener("click", () => {
            const _e = v.selectedLoc;
            if (_e) {
              if (_ !== _e) {
                _ = _e, fe.textContent = "⚠ 再点确认移除", E(() => {
                  _ === _e && (_ = "", ve());
                }, 3e3);
                return;
              }
              _ = "", m.dispatchAction("remove_location", { location: _e }), te();
            }
          });
          const Ne = /* @__PURE__ */ new Map();
          let We = !1, ct = !1, it = !1, He = null, Te = 0, pt = 0, Pt = 0, Ft = 0, Pn = 0, ia = 1;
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
            Ne.size === 1 ? (We = !0, ct = !1, it = !1, He = _e.pointerId, Te = Pt = _e.clientX, pt = Ft = _e.clientY) : Ne.size === 2 && (We = !1, ct = !0, it = !0, He = null, Pn = Math.max(10, Ae()), ia = v.zoom);
          }), I.addEventListener("pointermove", (_e) => {
            if (Ne.has(_e.pointerId)) {
              if (Ne.set(_e.pointerId, { x: _e.clientX, y: _e.clientY }), Ne.size >= 2) {
                const Ye = Ae();
                Pn > 0 && Ye > 0 && (v.zoom = Xs(ia * (Ye / Pn)), R(), ue());
                return;
              }
              !We || _e.pointerId !== He || (!ct && (Math.abs(_e.clientX - Te) > 6 || Math.abs(_e.clientY - pt) > 6) && (ct = !0), ct && (v.hasUserPanned = !0, v.camX -= (_e.clientX - Pt) / v.zoom, v.camY -= (_e.clientY - Ft) / v.zoom, Pt = _e.clientX, Ft = _e.clientY, ue()));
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
              st && (We = !0, ct = !0, He = st[0], Pt = st[1].x, Ft = st[1].y);
              return;
            }
            const Ye = !it && We && !ct && _e.type === "pointerup" && _e.pointerId === He;
            if (We = !1, He = null, Ne.size === 0 && (it = !1), Ye) {
              const st = I.getBoundingClientRect(), Kt = _e.clientX - st.left, oa = _e.clientY - st.top, an = tC(
                Kt,
                oa,
                Object.values(w().nodes),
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
              _e.preventDefault(), v.zoom = Xs(v.zoom * (_e.deltaY < 0 ? 1.1 : 0.9)), R(), ue();
            },
            { passive: !1 }
          ), h && typeof h.ResizeObserver == "function" && (N = new h.ResizeObserver(() => {
            ue();
          }), N.observe(I)), ae.append(oe, I, re, ce), ve(), ue();
        } else {
          const oe = Object.values(ee.roster);
          if (oe.length === 0) {
            const F = g.createElement("div");
            F.style.cssText = "color:var(--mvu-mid,#9ec4ac);padding:8px;font-size:11.5px;", F.textContent = "暂无已收录角色（重要人物登场并建档后将显示在此）。", ae.appendChild(F);
          } else
            for (const F of oe) {
              const R = g.createElement("div");
              R.setAttribute("data-atlas-char", F.name), R.style.cssText = `background:var(--mvu-card,#0c1d13);border-left:3px solid ${F.locked ? "var(--mvu-gold,#ffcc00)" : "var(--mvu-accent,#00ff66)"};padding:8px;display:flex;flex-direction:column;gap:5px;`;
              const le = g.createElement("div");
              le.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;";
              const me = g.createElement("strong");
              me.style.color = "var(--mvu-gold-hi,#ffe97d)", me.textContent = `【${F.name}】触发词: ${F.keywords.join(", ")}${F.locked ? " · 📌永久保留" : ""}`;
              const T = g.createElement("div");
              T.style.cssText = "display:flex;gap:5px;";
              const I = de(F.locked ? "🔓 取消保留" : "📌 永久保留", "cyan");
              I.addEventListener("click", () => {
                m.dispatchAction("toggle_character_lock", {
                  name: F.name
                }), te();
              });
              const re = de("✕ 移除", "danger");
              re.disabled = F.locked, re.addEventListener("click", () => {
                if (O !== F.name) {
                  O = F.name, re.textContent = "⚠ 确认移除?", E(() => {
                    O === F.name && (O = "", te());
                  }, 3e3);
                  return;
                }
                O = "", m.dispatchAction("remove_character", { name: F.name }), te();
              }), T.append(I, re), le.append(me, T);
              const ce = g.createElement("div");
              if (ce.style.cssText = "white-space:pre-wrap;font-size:11.5px;line-height:1.45;", ce.textContent = F.dossier || "（暂无微雕档案）", R.append(le, ce), F.chronicle.length > 0) {
                const z = g.createElement("div");
                z.style.cssText = "border-top:1px dashed rgba(255,204,0,0.28);padding-top:5px;color:var(--mvu-cyan,#38f2ff);font-size:11px;white-space:pre-wrap;", z.textContent = `【近期经历】
${F.chronicle.map((ye) => `- [${ye.time || "近期"}] ${ye.text}`).join(`
`)}`, R.appendChild(z);
              }
              ae.appendChild(R);
            }
          if (ee.pendingLoreKeys.length > 0) {
            const F = g.createElement("div");
            F.setAttribute("data-atlas-pending-lore", "true"), F.style.cssText = "background:var(--mvu-panel-alpha,#08150d);border-left:3px solid var(--mvu-cyan,#38f2ff);padding:8px;color:var(--mvu-mid,#9ec4ac);font-size:11px;", F.textContent = `⏳ 暂存的角色经历（${ee.pendingLoreKeys.join("、")}）—— 待该角色正式建档后自动合并`, ae.appendChild(F);
          }
        }
      };
      se.addEventListener("click", () => {
        y !== "map" && (y = "map", te());
      }), Z.addEventListener("click", () => {
        y !== "roster" && (y = "roster", te());
      });
      const G = m.subscribe(() => {
        C || te();
      });
      te();
      const ne = () => {
        if (!C) {
          if (C = !0, M(), h)
            for (const ee of K)
              h.clearTimeout(ee);
          K.clear(), N && (N.disconnect(), N = null), G(), bv(d), S = null, d.replaceChildren(), f === ne && (f = null);
        }
      };
      return f = ne, ne;
    },
    unmount() {
      f && (f(), f = null);
    }
  };
}
function Xo(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function oC(n) {
  const i = {}, o = {}, r = {}, c = {}, f = {}, d = {}, m = n.环境;
  Xo(m) && (typeof m.时间 == "string" && m.时间.trim() && (o.time = m.时间.trim(), d.time = m.时间.trim()), typeof m.地点 == "string" && m.地点.trim() && (o.location = m.地点.trim(), d.location = m.地点.trim()), typeof m.当前目标 == "string" && m.当前目标.trim() && (o.currentGoal = m.当前目标.trim()), typeof m.地点简记 == "string" && m.地点简记.trim() && (o.locationNote = m.地点简记.trim(), d.locationSummary = m.地点简记.trim()));
  const g = n.主角;
  if (Xo(g)) {
    typeof g.金钱 == "number" && Number.isFinite(g.金钱) && (i.goldSet = Math.max(0, Math.floor(g.金钱)));
    const S = g.精力或法力 ?? g.精力 ?? g.法力;
    typeof S == "number" && Number.isFinite(S) && (c.mpSet = Math.max(0, Math.floor(S))), typeof g.当前武器 == "string" && g.当前武器.trim() && (f.equippedWeapon = g.当前武器.trim(), c.weapon = g.当前武器.trim()), typeof g.当前防具 == "string" && g.当前防具.trim() && (f.equippedArmor = g.当前防具.trim(), c.armor = g.当前防具.trim());
    for (const [N, _] of Object.entries(g))
      N.endsWith("(底线)") && typeof _ == "number" && Number.isFinite(_) && (r[N] = { current: Math.max(0, Math.round(_)) });
  }
  const h = n.道具;
  if (Xo(h)) {
    const S = {};
    for (const [N, _] of Object.entries(h))
      typeof _ == "number" && Number.isFinite(_) && _ > 0 && (S[N] = Math.floor(_));
    Object.keys(S).length > 0 && (f.inventorySet = S);
  }
  const v = n.状态Buff;
  if (Xo(v)) {
    const S = {};
    for (const [N, _] of Object.entries(v))
      typeof _ == "string" && _.trim() && (S[N] = _.trim());
    Object.keys(S).length > 0 && (i.buffsSet = S);
  }
  const y = n.技能;
  if (Xo(y)) {
    const S = {};
    for (const [N, _] of Object.entries(y))
      typeof _ == "string" && _.trim() && (S[N] = _.trim());
    Object.keys(S).length > 0 && (i.skillsSet = S);
  }
  Object.keys(o).length > 0 && (i.env = o), Object.keys(r).length > 0 && (i.baselineMeters = r);
  const b = {};
  return Object.keys(i).length > 0 && (b["mvu-base"] = i), Object.keys(c).length > 0 && (b["d20-combat"] = c), Object.keys(f).length > 0 && (b["items-economy"] = f), Object.keys(d).length > 0 && (b.atlas = d), b;
}
function $i(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function rC(n) {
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
        for (const S of f.chronicle)
          if ($i(S) && typeof S.text == "string" && S.text.trim()) {
            const N = typeof S.time == "string" && S.time.trim() ? S.time.trim() : "近期";
            b.push(`- [${N}] ${S.text.trim()}`);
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
var Zf = { exports: {} }, Fo = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Sv;
function sC() {
  if (Sv) return Fo;
  Sv = 1;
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
var _v;
function uC() {
  return _v || (_v = 1, Zf.exports = sC()), Zf.exports;
}
var A = uC(), Jf = { exports: {} }, Me = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Av;
function cC() {
  if (Av) return Me;
  Av = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), h = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), S = Symbol.iterator;
  function N(T) {
    return T === null || typeof T != "object" ? null : (T = S && T[S] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var _ = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, O = Object.assign, K = {};
  function C(T, I, re) {
    this.props = T, this.context = I, this.refs = K, this.updater = re || _;
  }
  C.prototype.isReactComponent = {}, C.prototype.setState = function(T, I) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, I, "setState");
  }, C.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function E() {
  }
  E.prototype = C.prototype;
  function M(T, I, re) {
    this.props = T, this.context = I, this.refs = K, this.updater = re || _;
  }
  var w = M.prototype = new E();
  w.constructor = M, O(w, C.prototype), w.isPureReactComponent = !0;
  var j = Array.isArray;
  function D() {
  }
  var q = { H: null, A: null, T: null, S: null }, se = Object.prototype.hasOwnProperty;
  function Z(T, I, re) {
    var ce = re.ref;
    return {
      $$typeof: n,
      type: T,
      key: I,
      ref: ce !== void 0 ? ce : null,
      props: re
    };
  }
  function ae(T, I) {
    return Z(T.type, I, T.props);
  }
  function ie(T) {
    return typeof T == "object" && T !== null && T.$$typeof === n;
  }
  function ue(T) {
    var I = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(re) {
      return I[re];
    });
  }
  var de = /\/+/g;
  function te(T, I) {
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
  function ne(T, I, re, ce, z) {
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
              return he = T._init, ne(
                he(T._payload),
                I,
                re,
                ce,
                z
              );
          }
      }
    if (he)
      return z = z(T), he = ce === "" ? "." + te(T, 0) : ce, j(z) ? (re = "", he != null && (re = he.replace(de, "$&/") + "/"), ne(z, I, re, "", function(Ne) {
        return Ne;
      })) : z != null && (ie(z) && (z = ae(
        z,
        re + (z.key == null || T && T.key === z.key ? "" : ("" + z.key).replace(
          de,
          "$&/"
        ) + "/") + he
      )), I.push(z)), 1;
    he = 0;
    var fe = ce === "" ? "." : ce + ":";
    if (j(T))
      for (var ve = 0; ve < T.length; ve++)
        ce = T[ve], ye = fe + te(ce, ve), he += ne(
          ce,
          I,
          re,
          ye,
          z
        );
    else if (ve = N(T), typeof ve == "function")
      for (T = ve.call(T), ve = 0; !(ce = T.next()).done; )
        ce = ce.value, ye = fe + te(ce, ve++), he += ne(
          ce,
          I,
          re,
          ye,
          z
        );
    else if (ye === "object") {
      if (typeof T.then == "function")
        return ne(
          G(T),
          I,
          re,
          ce,
          z
        );
      throw I = String(T), Error(
        "Objects are not valid as a React child (found: " + (I === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : I) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return he;
  }
  function ee(T, I, re) {
    if (T == null) return T;
    var ce = [], z = 0;
    return ne(T, ce, "", "", function(ye) {
      return I.call(re, ye, z++);
    }), ce;
  }
  function oe(T) {
    if (T._status === -1) {
      var I = T._result, re = I();
      re.then(
        function(ce) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ce, re.status === void 0 && (re.status = "fulfilled", re.value = ce));
        },
        function(ce) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ce, re.status === void 0 && (re.status = "rejected", re.reason = ce));
        }
      ), T._status === -1 && (T._status = 0, T._result = re);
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
  function R(T) {
    var I = q.T, re = {};
    re.types = I !== null ? I.types : null, q.T = re;
    try {
      var ce = T(), z = q.S;
      z !== null && z(re, ce), typeof ce == "object" && ce !== null && typeof ce.then == "function" && ce.then(D, F);
    } catch (ye) {
      F(ye);
    } finally {
      I !== null && re.types !== null && (I.types = re.types), q.T = I;
    }
  }
  function le(T) {
    var I = q.T;
    if (I !== null) {
      var re = I.types;
      re === null ? I.types = [T] : re.indexOf(T) === -1 && re.push(T);
    } else R(le.bind(null, T));
  }
  var me = {
    map: ee,
    forEach: function(T, I, re) {
      ee(
        T,
        function() {
          I.apply(this, arguments);
        },
        re
      );
    },
    count: function(T) {
      var I = 0;
      return ee(T, function() {
        I++;
      }), I;
    },
    toArray: function(T) {
      return ee(T, function(I) {
        return I;
      }) || [];
    },
    only: function(T) {
      if (!ie(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return Me.Activity = y, Me.Children = me, Me.Component = C, Me.Fragment = o, Me.Profiler = c, Me.PureComponent = M, Me.StrictMode = r, Me.Suspense = g, Me.ViewTransition = b, Me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = q, Me.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return q.H.useMemoCache(T);
    }
  }, Me.addTransitionType = le, Me.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, Me.cacheSignal = function() {
    return null;
  }, Me.cloneElement = function(T, I, re) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var ce = O({}, T.props), z = T.key;
    if (I != null)
      for (ye in I.key !== void 0 && (z = "" + I.key), I)
        !se.call(I, ye) || ye === "key" || ye === "__self" || ye === "__source" || ye === "ref" && I.ref === void 0 || (ce[ye] = I[ye]);
    var ye = arguments.length - 2;
    if (ye === 1) ce.children = re;
    else if (1 < ye) {
      for (var he = Array(ye), fe = 0; fe < ye; fe++)
        he[fe] = arguments[fe + 2];
      ce.children = he;
    }
    return Z(T.type, z, ce);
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
  }, Me.createElement = function(T, I, re) {
    var ce, z = {}, ye = null;
    if (I != null)
      for (ce in I.key !== void 0 && (ye = "" + I.key), I)
        se.call(I, ce) && ce !== "key" && ce !== "__self" && ce !== "__source" && (z[ce] = I[ce]);
    var he = arguments.length - 2;
    if (he === 1) z.children = re;
    else if (1 < he) {
      for (var fe = Array(he), ve = 0; ve < he; ve++)
        fe[ve] = arguments[ve + 2];
      z.children = fe;
    }
    if (T && T.defaultProps)
      for (ce in he = T.defaultProps, he)
        z[ce] === void 0 && (z[ce] = he[ce]);
    return Z(T, ye, z);
  }, Me.createRef = function() {
    return { current: null };
  }, Me.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Me.isValidElement = ie, Me.lazy = function(T) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: T },
      _init: oe
    };
  }, Me.memo = function(T, I) {
    return {
      $$typeof: h,
      type: T,
      compare: I === void 0 ? null : I
    };
  }, Me.startTransition = R, Me.unstable_useCacheRefresh = function() {
    return q.H.useCacheRefresh();
  }, Me.use = function(T) {
    return q.H.use(T);
  }, Me.useActionState = function(T, I, re) {
    return q.H.useActionState(T, I, re);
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
  }, Me.useImperativeHandle = function(T, I, re) {
    return q.H.useImperativeHandle(T, I, re);
  }, Me.useInsertionEffect = function(T, I) {
    return q.H.useInsertionEffect(T, I);
  }, Me.useLayoutEffect = function(T, I) {
    return q.H.useLayoutEffect(T, I);
  }, Me.useMemo = function(T, I) {
    return q.H.useMemo(T, I);
  }, Me.useOptimistic = function(T, I) {
    return q.H.useOptimistic(T, I);
  }, Me.useReducer = function(T, I, re) {
    return q.H.useReducer(T, I, re);
  }, Me.useRef = function(T) {
    return q.H.useRef(T);
  }, Me.useState = function(T) {
    return q.H.useState(T);
  }, Me.useSyncExternalStore = function(T, I, re) {
    return q.H.useSyncExternalStore(
      T,
      I,
      re
    );
  }, Me.useTransition = function() {
    return q.H.useTransition();
  }, Me.version = "19.3.1", Me;
}
var Cv;
function $d() {
  return Cv || (Cv = 1, Jf.exports = cC()), Jf.exports;
}
var lt = $d();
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
}, fC = [
  Fs.default,
  Fs.hd2d,
  Fs.cyber,
  Fs.parchment
];
function rr(n) {
  return n === "hd2d" || n === "cyber" || n === "parchment" || n === "default" ? n : "default";
}
const dC = /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]/, Ev = /^(?:我方状态|己方状态|友方状态|队友状态|主角状态|敌方状态)[:：]/, Nv = /^(?:(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力)|MP|SP|AC|DC)(?:[:：\s\d/（([]|$)/i, mC = /(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力|MP|SP|AC|DC)\s*[:：]?\s*-?\d+(?:\s*\/\s*\d+)?/gi;
function iu(n) {
  return n.replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3").replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3").replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2").trim();
}
function At(n) {
  return n.trim().replace(/^(\*\*|__|`)([\s\S]+?)\1$/, "$2").trim();
}
function gC(n) {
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
      const m = iu(o.trim());
      m && i.push(m), o = "";
    } else
      o += d;
  }
  const c = iu(o.trim());
  return c && i.push(c), i;
}
function Tv(n, i = "", o) {
  const r = `${n} ${i}`;
  return /大成功|暴击|CRITICAL|CRIT\b/i.test(r) ? "crit" : /大失败|CRITICAL\s*FAIL|FUMBLE/i.test(r) ? "fumble" : /失败|未通过|闪避|未命中|未破防|格挡|MISS|FAIL/i.test(r) ? "miss" : "hit";
}
function hC(n) {
  const i = n.trim();
  if (!i) return "day";
  const o = i.match(/(\d{1,2})\s*[:：]\s*\d{2}/), r = o ? Number(o[1]) : -1;
  return /夜|凌晨|午夜|深夜|子时|亥时|丑时/.test(i) || r >= 20 || r >= 0 && r < 5 ? "night" : /黄昏|傍晚|夕阳|日落|暮|酉时/.test(i) || r >= 17 && r < 20 ? "dusk" : "day";
}
function pC(n, i) {
  const o = n.replace(/\r\n?/g, `
`).split(`
`).map((j) => iu(j.trim())).filter(Boolean);
  let r = !1, c = !1, f = "", d = "", m = "", g = "", h = "", v = "", y = "", b = "";
  const S = [], N = [], _ = [], O = [], K = [], C = () => _.length > 0 ? _[_.length - 1] ?? null : null, E = (j = !1) => {
    const D = C();
    if (!D || j) {
      const q = { topic: "", formula: "", result: "", effect: "" };
      return _.push(q), q;
    }
    return D;
  };
  for (const j of o)
    if (/^类型[:：]/.test(j)) {
      let D = !1, q = !1, se = "";
      for (const Z of Zo(j)) {
        let ae;
        if (ae = Z.match(/^类型[:：]\s*(.+)$/)) {
          const ie = At(ae[1] ?? "");
          /结算/.test(ie) ? (c = !0, q = !0) : /检定|探索|事件|非战/.test(ie) && (r = !0, D = !0);
        } else (ae = Z.match(/^回合[:：]\s*(.+)$/)) ? f = At(ae[1] ?? "") : (ae = Z.match(/^先攻[:：]\s*(.+)$/)) ? d = At(ae[1] ?? "") : (ae = Z.match(/^项目[:：]\s*(.+)$/)) && (se = At(ae[1] ?? ""), m || (m = se));
      }
      if (D || se && !q && !c) {
        const Z = C(), ae = E(
          !!(Z && (Z.formula || Z.result || Z.effect || Z.topic))
        );
        se && (ae.topic = se);
      }
    } else if (/^项目[:：]/.test(j)) {
      const D = At(j.replace(/^项目[:：]\s*/, ""));
      if (m || (m = D), !c) {
        r = !0;
        const q = C(), se = E(
          !!(q && (q.formula || q.result || q.effect || q.topic))
        );
        se.topic = D;
      }
    } else if (/^变动[:：]/.test(j)) {
      const D = At(j.replace(/^变动[:：]\s*/, ""));
      D && O.push(D), !r && S.length === 0 && !f && (c = !0);
    } else if (/^规则[:：]/.test(j)) {
      const D = At(j.replace(/^规则[:：]\s*/, ""));
      D && K.push(D);
    } else if (/^基线[:：]/.test(j)) {
      const D = At(j.replace(/^基线[:：]\s*/, ""));
      D && (g = g ? `${g}；${D}` : D);
    } else if (/^结算[:：]/.test(j)) {
      const D = At(j.replace(/^结算[:：]\s*/, ""));
      D && (h = h ? `${h} | ${D}` : D);
    } else if (dC.test(j)) {
      const D = /^敌方/.test(j), q = /^(?:友方|队友)/.test(j);
      let se = "", Z = "", ae = "", ie = "";
      for (const ue of Zo(j)) {
        let de;
        (de = ue.match(
          /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]\s*(.+)$/
        )) ? se = At(de[1] ?? "") : (de = ue.match(/^检定[:：]\s*(.+)$/)) ? Z = At(de[1] ?? "") : (de = ue.match(/^结果[:：]\s*(.+)$/)) ? ae = At(de[1] ?? "") : (de = ue.match(/^伤害[:：]\s*(.+)$/)) && (ie = At(de[1] ?? ""));
      }
      (se || Z || ae || ie) && S.push({
        side: D ? "foe" : "ally",
        isCompanion: q,
        move: se,
        roll: Z,
        result: ae,
        dmg: ie,
        outcome: Tv(ae, Z)
      });
    } else if (Ev.test(j)) {
      const D = /^敌方/.test(j) ? "foe" : "ally", q = j.replace(Ev, "").trim(), se = Zo(q), Z = (ue) => {
        const de = ue.replace(/\*\*|__|`/g, "").trim();
        return !de || Nv.test(de) ? !1 : /HP[:：]?\s*-?\d+\s*\/\s*\d+/i.test(de) || /[^\s|｜[\]]+\s*\[[^\]]+\]/.test(de);
      }, ae = [];
      for (const ue of se)
        ae.length > 0 && !Z(ue) ? ae[ae.length - 1] = `${ae[ae.length - 1]} | ${ue}` : ae.push(ue);
      const ie = ae.length > 1 && ae.every(Z) ? ae : [q];
      for (const ue of ie) {
        const de = ue.replace(/\*\*|__|`/g, "").trim(), te = de.match(/HP[:：]?\s*(-?\d+)\s*\/\s*(\d+)/i), G = de.match(/\[([^\]]+)\]/), ne = de.replace(/HP[:：]?\s*-?\d+\s*\/\s*\d+/i, "").replace(/\[[^\]]+\]/g, "").split(/[|｜]+/).map((R) => R.replace(/\s+/g, " ").trim()).filter(Boolean), ee = ne.join(" · ") || (D === "foe" ? "敌方" : "主角"), F = (ne.find((R) => !Nv.test(R)) ?? ne[0] ?? "").replace(mC, "").replace(/\s+/g, " ").trim() || (D === "foe" ? "敌方" : "主角");
        N.push({
          side: D,
          name: ee,
          actorName: F,
          hp: te ? Number(te[1]) : null,
          maxHp: te ? Number(te[2]) : null,
          tag: G != null && G[1] ? G[1].trim() : ""
        });
      }
    } else if (/^公式[:：]/.test(j)) {
      r = !0;
      const D = C(), q = E(!!(D && (D.formula || D.result)));
      for (const se of Zo(j)) {
        let Z;
        (Z = se.match(/^公式[:：]\s*(.+)$/)) ? (q.formula = At(Z[1] ?? ""), v = q.formula) : (Z = se.match(/^结果[:：]\s*(.+)$/)) ? (q.result = At(Z[1] ?? ""), y = q.result) : (Z = se.match(/^项目[:：]\s*(.+)$/)) && (q.topic = At(Z[1] ?? ""), m || (m = q.topic));
      }
    } else if (/^效果[:：]/.test(j)) {
      const D = At(j.replace(/^效果[:：]\s*/, ""));
      if (b = D, r || C()) {
        const q = E(!1);
        q.effect = q.effect ? `${q.effect}；${D}` : D;
      }
    }
  const M = _.filter((j) => j.formula || j.result || j.effect).map((j) => ({
    topic: j.topic,
    formula: j.formula,
    result: j.result,
    effect: j.effect,
    outcome: Tv(j.result, j.formula)
  }));
  return {
    mode: c && !r && S.length === 0 ? "settlement" : r && S.length === 0 ? "check" : "combat",
    isCheck: r,
    isSettlement: c,
    round: f,
    init: d,
    topic: m,
    actions: S,
    statuses: N,
    checks: M,
    changes: O,
    rules: K,
    baseline: g,
    settlement: h,
    formula: v,
    result: y,
    effect: b,
    rawLines: o
  };
}
function vC(n) {
  const i = n.replace(/\r\n?/g, `
`).split(`
`).map((h) => iu(h.trim())).filter(Boolean);
  let o = "未知角色", r = "未知角色", c = "中立", f = "", d = "", m = [];
  const g = [];
  for (const h of i) {
    let v;
    if (v = h.match(/^目标[:：]\s*(.+)$/)) {
      o = (v[1] ?? "").replace(/\*\*|__|`/g, "").trim() || "未知角色";
      const y = [...o.matchAll(/[[【（(]([^\]】）)]+)[\]】）)]/g)].map((N) => (N[1] ?? "").trim()).filter(Boolean), b = gC(o);
      b ? r = b : r = y.filter((_) => !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(_))[0] ?? (o.replace(/[[【（(\]】）)]/g, "").trim() || o);
      const S = y.find((N) => /友方|敌方|敌对|中立|首领|反派|BOSS/i.test(N)) ?? (y.length > 0 ? y[y.length - 1] ?? "" : "");
      S && (c = S);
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
function yC(n) {
  const i = n.replace(/\r?\n/g, " ").replace(/^\s*⏱\s*/, "").trim(), o = Zo(i), r = o[0] ?? i, c = o[1] ?? "", f = o.slice(2);
  return {
    raw: i,
    time: r,
    location: c,
    extras: f,
    atmosphere: hC(r || i)
  };
}
function bC(n) {
  const i = n.replace(/\r\n?/g, `
`).split(`
`).map((c) => c.trim()).filter(Boolean), o = i[0] ?? "", r = o.length > 42 ? `${o.slice(0, 42)}…` : o;
  return {
    raw: n.trim(),
    lines: i,
    summary: r
  };
}
function xC(n) {
  const i = [], o = /(?:^|\n)```[^\n]*\n[\s\S]*?(?:\n```(?=\s*(?:\n|$))|$)/g;
  let r;
  for (; (r = o.exec(n)) !== null; )
    i.push({ start: r.index, end: r.index + r[0].length });
  return i;
}
function SC(n, i) {
  for (const o of i)
    if (n >= o.start && n < o.end) return !0;
  return !1;
}
const P0 = /* @__PURE__ */ new Set(["fight", "character", "time", "director_notes"]), _C = /^[a-z][a-z0-9_-]{0,31}$/i;
function AC(n) {
  if (!n || n.length === 0) return [];
  const i = /* @__PURE__ */ new Set(), o = [];
  for (const r of n) {
    const c = r.trim().toLowerCase();
    !c || P0.has(c) || !_C.test(c) || i.has(c) || (i.add(c), o.push(c));
  }
  return o;
}
function CC(n, i, o) {
  const r = n.slice(i);
  if (o === "time") {
    const f = r.search(/\r?\n/);
    return f === -1 ? n.length : i + f;
  }
  const c = r.search(/\r?\n\s*\r?\n|\r?\n<\/?[a-zA-Z][\w-]*\b/);
  return c === -1 ? n.length : i + c;
}
const EC = /<(fight|character|time|director_notes)(?:\s[^>]*)?>/gi;
function NC(n, i, o) {
  const r = n.replace(/\r\n?/g, `
`);
  if (!r) return [];
  const c = AC(i), f = new Set(c), d = c.length > 0 ? new RegExp(
    `<((?:fight|character|time|director_notes|${c.join("|")}))(?:\\s[^>]*)?>`,
    "gi"
  ) : EC, m = xC(r), g = [];
  let h = 0;
  d.lastIndex = 0;
  let v;
  for (; (v = d.exec(r)) !== null; ) {
    const b = v.index;
    if (b < h || SC(b, m))
      continue;
    const S = (v[1] ?? "").toLowerCase(), N = P0.has(S), _ = !N && f.has(S);
    if (!N && !_)
      continue;
    const O = S, K = b + v[0].length, C = new RegExp(`</${O}\\s*>`, "gi"), E = new RegExp(`<${O}(?:\\s[^>]*)?>`, "gi");
    C.lastIndex = K, E.lastIndex = K;
    const M = C.exec(r), w = E.exec(r);
    let j, D, q = !1;
    if (M && (!w || M.index < w.index))
      j = r.slice(K, M.index).trim(), D = M.index + M[0].length;
    else {
      const Z = CC(r, K, O);
      j = r.slice(K, Z).trim(), D = Z, q = !0;
    }
    const se = r.slice(h, b);
    se.trim().length > 0 && g.push({ kind: "markdown", text: se }), O === "fight" ? g.push({
      kind: "fight",
      raw: j,
      parsed: pC(j),
      unclosed: q
    }) : O === "character" ? g.push({
      kind: "character",
      raw: j,
      parsed: vC(j),
      unclosed: q
    }) : O === "time" ? g.push({
      kind: "time",
      raw: j,
      parsed: yC(j),
      unclosed: q
    }) : O === "director_notes" ? g.push({
      kind: "director_notes",
      raw: j,
      parsed: bC(j),
      unclosed: q
    }) : g.push({
      kind: "custom",
      tagName: O,
      raw: j,
      unclosed: q
    }), h = D, d.lastIndex = h;
  }
  const y = r.slice(h);
  return y.trim().length > 0 && g.push({ kind: "markdown", text: y }), g;
}
function TC(n, i) {
  return !Number.isFinite(n) || !Number.isFinite(i) || i <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(n / i * 100)));
}
function Mv(n) {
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
function MC(n) {
  switch (n) {
    case "night":
      return "🌙";
    case "dusk":
      return "🌇";
    case "day":
      return "☀";
  }
}
function kC(n) {
  const [i, o] = lt.useState(!n.defaultFolded), r = n.data, c = r.mode === "settlement" ? `结算 · ${r.topic || "重要变动"}` : r.mode === "check" ? `检定 · ${r.topic || "技能判定"}` : `战斗 · ${r.round || "交锋"}`;
  if (!i)
    return /* @__PURE__ */ A.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-tag-folded",
        "data-mvu-card": "fight",
        "data-mvu-fight-mode": r.mode,
        onClick: () => o(!0),
        children: [
          /* @__PURE__ */ A.jsxs("span", { children: [
            "▸ ",
            r.mode === "settlement" ? "✦" : "⚔",
            " ",
            c,
            "（点击展开）"
          ] }),
          /* @__PURE__ */ A.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-gold", children: "展开" })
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
  return /* @__PURE__ */ A.jsx(
    "div",
    {
      className: `mvu-tag-frame${r.mode === "combat" ? " mvu-tag-frame-war" : ""}`,
      "data-mvu-card": "fight",
      "data-mvu-fight-mode": r.mode,
      children: /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-shell", children: [
        /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-head", children: [
          /* @__PURE__ */ A.jsxs("span", { className: "mvu-tag-title", children: [
            /* @__PURE__ */ A.jsx("span", { className: "mvu-tag-gem" }),
            /* @__PURE__ */ A.jsx("span", { children: c })
          ] }),
          /* @__PURE__ */ A.jsx("span", { className: d, children: f })
        ] }),
        /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-body", children: [
          r.mode === "settlement" ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
            r.changes.map((h, v) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 变动" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: h })
            ] }, `ch-${v}`)),
            r.rules.map((h, v) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: h })
            ] }, `rl-${v}`)),
            r.effect ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: r.effect }) }) : null,
            r.settlement ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 结算" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: r.settlement })
            ] }) : null
          ] }) : r.mode === "check" ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
            g.map((h, v) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-check-group", children: [
              h.formula || h.result ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row", children: [
                /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row-top", children: [
                  /* @__PURE__ */ A.jsx("span", { children: h.topic || (g.length > 1 ? `检定 #${v + 1}` : r.topic || "检定算式") }),
                  /* @__PURE__ */ A.jsx("span", { className: Mv(h.outcome), children: h.result || "结算" })
                ] }),
                h.formula ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: h.formula }) : null
              ] }) : null,
              h.effect ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: h.effect }) }) : null
            ] }, `ck-${v}`)),
            r.rules.map((h, v) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 规则" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: h })
            ] }, `crl-${v}`))
          ] }) : /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
            r.actions.map((h, v) => /* @__PURE__ */ A.jsxs(
              "div",
              {
                className: `mvu-tag-row${h.side === "foe" ? " mvu-tag-row-foe" : ""}`,
                children: [
                  /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row-top", children: [
                    /* @__PURE__ */ A.jsxs("span", { children: [
                      h.side === "foe" ? "▪ 敌: " : h.isCompanion ? "▸ 友: " : "▸ 我: ",
                      h.move || "行动"
                    ] }),
                    h.result || h.dmg ? /* @__PURE__ */ A.jsx(
                      "span",
                      {
                        className: h.side === "foe" ? "mvu-tag-pill mvu-tag-pill-crimson" : Mv(h.outcome),
                        children: `${h.result}${h.dmg ? ` ${h.dmg}` : ""}`.trim()
                      }
                    ) : null
                  ] }),
                  h.roll ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: h.roll }) : null
                ]
              },
              `act-${v}`
            )),
            r.statuses.map((h, v) => {
              const y = h.hp !== null && h.maxHp !== null ? TC(h.hp, h.maxHp) : 100, b = h.side === "foe" || y <= 30 ? "mvu-tag-fill mvu-tag-fill-foe" : y <= 60 ? "mvu-tag-fill mvu-tag-fill-mid" : "mvu-tag-fill", S = `${h.hp !== null && h.maxHp !== null ? `HP ${h.hp}/${h.maxHp}` : ""}${h.tag ? ` [${h.tag}]` : ""}`.trim() || "状态";
              return /* @__PURE__ */ A.jsxs(
                "div",
                {
                  className: `mvu-tag-row${h.side === "foe" ? " mvu-tag-row-foe" : ""}`,
                  children: [
                    /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row-top", children: [
                      /* @__PURE__ */ A.jsx("span", { children: h.name }),
                      /* @__PURE__ */ A.jsx(
                        "span",
                        {
                          className: `mvu-tag-pill ${h.side === "foe" ? "mvu-tag-pill-crimson" : "mvu-tag-pill-accent"}`,
                          children: S
                        }
                      )
                    ] }),
                    h.hp !== null && h.maxHp !== null ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-track", children: /* @__PURE__ */ A.jsx("div", { className: b, style: { width: `${y}%` } }) }) : null
                  ]
                },
                `st-${v}`
              );
            }),
            r.effect ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row mvu-tag-row-gold", children: /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: r.effect }) }) : null,
            r.settlement ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row mvu-tag-row-gold", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 结算" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: r.settlement })
            ] }) : null,
            r.baseline ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row mvu-tag-row-muted", children: [
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsx("span", { children: "▸ 基线" }) }),
              /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: r.baseline })
            ] }) : null
          ] }),
          !m && r.rawLines.length > 0 ? r.rawLines.map((h, v) => /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row", children: /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: h }) }, `raw-${v}`)) : null
        ] })
      ] })
    }
  );
}
function DC(n) {
  const i = n.data;
  return /* @__PURE__ */ A.jsx(
    "div",
    {
      className: `mvu-tag-frame${i.isEnemy ? " mvu-tag-frame-war" : ""}`,
      "data-mvu-card": "character",
      "data-mvu-char-camp": i.camp,
      children: /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-shell", children: [
        /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-head", children: [
          /* @__PURE__ */ A.jsxs("span", { className: "mvu-tag-title", children: [
            /* @__PURE__ */ A.jsx("span", { className: "mvu-tag-gem" }),
            /* @__PURE__ */ A.jsxs("span", { children: [
              "◈ ",
              i.target
            ] })
          ] }),
          /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-pills", children: [
            /* @__PURE__ */ A.jsx(
              "span",
              {
                className: `mvu-tag-pill ${i.isEnemy ? "mvu-tag-pill-crimson" : "mvu-tag-pill-accent"}`,
                children: i.camp
              }
            ),
            n.onSaveCharacter ? /* @__PURE__ */ A.jsx(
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
        /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-body", children: [
          i.role || i.panel ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-pills", children: [
            i.role ? /* @__PURE__ */ A.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-gold", children: i.role }) : null,
            i.panel ? /* @__PURE__ */ A.jsx("span", { className: "mvu-tag-pill mvu-tag-pill-cyan", children: i.panel }) : null
          ] }) : null,
          i.keywords.length > 0 ? /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-pills", children: i.keywords.map((o, r) => /* @__PURE__ */ A.jsxs("span", { className: "mvu-tag-pill", children: [
            "#",
            o
          ] }, `kw-${r}`)) }) : null,
          i.details.map((o, r) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-row", children: [
            /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row-top", children: /* @__PURE__ */ A.jsxs("span", { children: [
              "▸ ",
              o.key
            ] }) }),
            /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: o.value })
          ] }, `det-${r}`))
        ] })
      ] })
    }
  );
}
function OC(n) {
  const i = n.data;
  return /* @__PURE__ */ A.jsxs(
    "div",
    {
      className: `mvu-time-slate mvu-time-atmo-${i.atmosphere}`,
      "data-mvu-card": "time",
      "data-mvu-atmo": i.atmosphere,
      children: [
        /* @__PURE__ */ A.jsx("span", { className: "mvu-time-icon", "aria-hidden": "true", children: MC(i.atmosphere) }),
        /* @__PURE__ */ A.jsx("span", { className: "mvu-time-main", children: i.time || i.raw }),
        i.location ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
          /* @__PURE__ */ A.jsx("span", { className: "mvu-time-sep", children: "|" }),
          /* @__PURE__ */ A.jsx("span", { className: "mvu-time-loc", children: i.location })
        ] }) : null,
        i.extras.map((o, r) => /* @__PURE__ */ A.jsx("span", { className: "mvu-tag-pill", children: o }, `ex-${r}`))
      ]
    }
  );
}
function wC(n) {
  return /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-frame", "data-mvu-card": "custom", "data-mvu-custom-tag": n.tagName, children: /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-shell", children: [
    /* @__PURE__ */ A.jsxs("div", { className: "mvu-tag-head", children: [
      /* @__PURE__ */ A.jsxs("span", { className: "mvu-tag-title", children: [
        /* @__PURE__ */ A.jsx("span", { className: "mvu-tag-gem" }),
        /* @__PURE__ */ A.jsx("span", { children: n.title ?? n.tagName })
      ] }),
      /* @__PURE__ */ A.jsx("span", { className: "mvu-tag-pill", children: n.errorReason ? "FALLBACK" : n.tagName.toUpperCase() })
    ] }),
    /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-body", children: /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-row", children: /* @__PURE__ */ A.jsx("div", { className: "mvu-tag-sub", children: n.raw }) }) })
  ] }) });
}
function RC(n, i) {
  return !Number.isFinite(n) || !Number.isFinite(i) || i <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(n / i * 100)));
}
function jC(n) {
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
function UC(n, i) {
  return n === "danger" ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : n === "warning" ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : n === "primary" ? "mvu-dpanel-fill mvu-dpanel-fill-primary" : i <= 25 ? "mvu-dpanel-fill mvu-dpanel-fill-danger" : i <= 55 ? "mvu-dpanel-fill mvu-dpanel-fill-warn" : "mvu-dpanel-fill";
}
function kv(n) {
  const i = n.pendingConfirmKey === n.actionKey, o = jC(n.action.tone), r = n.compact ? "mvu-btn mvu-touch-btn mvu-btn-compact" : "mvu-btn mvu-touch-btn", c = () => {
    if (!n.action.disabled) {
      if (n.action.confirmText && !i) {
        n.onRequestConfirm(n.actionKey);
        return;
      }
      n.onRequestConfirm(null), n.onExecute(n.action);
    }
  };
  return /* @__PURE__ */ A.jsxs("span", { className: "mvu-dpanel-action-wrap", children: [
    /* @__PURE__ */ A.jsx(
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
    i ? /* @__PURE__ */ A.jsx(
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
function zC(n) {
  const [i, o] = lt.useState(null), [r, c] = lt.useState(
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
        const y = RC(m.value, m.max), b = m.unit ? ` ${m.unit}` : "";
        return /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-stat", "data-mvu-widget": "stat_bar", children: [
          /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-row", children: [
            /* @__PURE__ */ A.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
            /* @__PURE__ */ A.jsxs("span", { className: "mvu-dpanel-value", children: [
              m.value,
              "/",
              m.max,
              b
            ] })
          ] }),
          /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-track", children: /* @__PURE__ */ A.jsx("div", { className: UC(m.tone, y), style: { width: `${y}%` } }) })
        ] }, v);
      }
      case "key_value":
        return /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-kv", "data-mvu-widget": "key_value", children: [
          /* @__PURE__ */ A.jsx("span", { className: "mvu-dpanel-label", children: m.label }),
          /* @__PURE__ */ A.jsx("span", { className: "mvu-dpanel-value", children: m.value })
        ] }, v);
      case "tag_list":
        return /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-tags", "data-mvu-widget": "tag_list", children: [
          m.label ? /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-label", children: m.label }) : null,
          /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-tag-row", children: m.tags.length === 0 ? /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-meta", children: "（无）" }) : m.tags.map((y, b) => /* @__PURE__ */ A.jsx("span", { className: "mvu-chip", children: y }, `${v}-t-${b}`)) })
        ] }, v);
      case "text":
        return /* @__PURE__ */ A.jsx("p", { className: "mvu-dpanel-text", "data-mvu-widget": "text", children: m.content }, v);
      case "action_row":
        return /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-actions", "data-mvu-widget": "action_row", children: m.actions.map((y, b) => /* @__PURE__ */ A.jsx(
          kv,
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
        return /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-list", "data-mvu-widget": "item_list", children: [
          m.title ? /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-label", children: m.title }) : null,
          m.items.length === 0 ? /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-meta", children: "（暂无条目）" }) : m.items.map((y) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-list-item", children: [
            /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-list-info", children: [
              /* @__PURE__ */ A.jsx("span", { className: "mvu-dpanel-item-name", children: y.label }),
              y.detail ? /* @__PURE__ */ A.jsx("span", { className: "mvu-dpanel-item-detail", children: y.detail }) : null
            ] }),
            y.action ? /* @__PURE__ */ A.jsx(
              kv,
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
        return /* @__PURE__ */ A.jsx("hr", { className: "mvu-dpanel-divider", "data-mvu-widget": "divider" }, v);
    }
  };
  return /* @__PURE__ */ A.jsxs(
    "section",
    {
      className: "mvu-dpanel",
      "data-mvu-panel": n.spec.panelId,
      "data-mvu-panel-plugin": n.spec.pluginId,
      children: [
        /* @__PURE__ */ A.jsxs("header", { className: "mvu-dpanel-head", children: [
          /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-titles", children: [
            /* @__PURE__ */ A.jsx("h4", { className: "mvu-dpanel-title", children: n.spec.title }),
            n.spec.subtitle ? /* @__PURE__ */ A.jsx("p", { className: "mvu-dpanel-subtitle", children: n.spec.subtitle }) : null
          ] }),
          n.spec.badge ? /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-info", children: n.spec.badge }) : null
        ] }),
        r ? /* @__PURE__ */ A.jsx(
          "div",
          {
            className: `mvu-dpanel-feedback ${r.ok ? "mvu-pill-positive" : "mvu-pill-critical"}`,
            "data-mvu-panel-feedback": "true",
            children: r.text
          }
        ) : null,
        /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-body", children: n.spec.sections.map((m) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-section", "data-mvu-panel-section": m.id, children: [
          m.title ? /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-sec-title", children: m.title }) : null,
          m.widgets.map((g, h) => d(g, m.id, h))
        ] }, m.id)) })
      ]
    }
  );
}
function $C(n) {
  return [...n].sort(
    (i, o) => (i.order ?? 100) - (o.order ?? 100) || i.panelId.localeCompare(o.panelId)
  );
}
function LC(n) {
  const i = $C(n.panels);
  return i.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: n.emptyText ?? "当前无可用声明式操作面板" }) : /* @__PURE__ */ A.jsx("div", { className: "mvu-dpanel-stack", children: i.map((o) => /* @__PURE__ */ A.jsx(
    zC,
    {
      spec: o,
      ...n.onDispatchAction ? { onDispatchAction: n.onDispatchAction } : {}
    },
    `${o.pluginId}:${o.panelId}`
  )) });
}
function BC(n = []) {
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
function HC(n) {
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
function hd(n) {
  const i = lt.useRef(null), [o, r] = lt.useState(null);
  return lt.useEffect(() => {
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
  }, [n.renderer, n.bridge]), /* @__PURE__ */ A.jsxs(
    "div",
    {
      className: `mvu-cview-host mvu-cview-slot-${n.renderer.slot}${n.className ? ` ${n.className}` : ""}`,
      "data-mvu-custom-view": n.renderer.id,
      "data-mvu-custom-view-slot": n.renderer.slot,
      "data-mvu-custom-view-plugin": n.renderer.pluginId,
      children: [
        o ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-cview-error", "data-mvu-custom-view-error": "true", children: [
          "视图「",
          n.renderer.title,
          "」异常：",
          o
        ] }) : null,
        /* @__PURE__ */ A.jsx("div", { ref: i, className: "mvu-cview-mount" })
      ]
    }
  );
}
function IC(n) {
  var f;
  const [i, o] = lt.useState(!1), r = n.stagedDraft;
  if (!r || r.pendingFacts.length === 0)
    return null;
  const c = r.pendingFacts.length;
  return /* @__PURE__ */ A.jsxs(
    "section",
    {
      className: "mvu-staged-bar",
      "data-mvu-staged-draft": "true",
      "aria-label": "待提交本地操作暂存条",
      children: [
        /* @__PURE__ */ A.jsxs("div", { className: "mvu-staged-row", children: [
          /* @__PURE__ */ A.jsxs(
            "button",
            {
              type: "button",
              className: "mvu-staged-summary-btn",
              "data-mvu-staged-toggle": "true",
              onClick: () => o((d) => !d),
              children: [
                /* @__PURE__ */ A.jsxs("span", { className: "mvu-pill mvu-pill-warning", children: [
                  "暂存 ",
                  c
                ] }),
                /* @__PURE__ */ A.jsx("span", { className: "mvu-staged-summary-text", children: ((f = r.pendingFacts[c - 1]) == null ? void 0 : f.summary) ?? "待随下回合提交的确定性操作" }),
                /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-meta", children: i ? "收起 ▴" : "详情 ▾" })
              ]
            }
          ),
          n.onDiscard ? /* @__PURE__ */ A.jsx(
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
        i ? /* @__PURE__ */ A.jsx("ul", { className: "mvu-staged-list", "data-mvu-staged-list": "true", children: r.pendingFacts.map((d) => /* @__PURE__ */ A.jsxs("li", { className: "mvu-staged-item", children: [
          /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: d.pluginId }),
          /* @__PURE__ */ A.jsx("span", { className: "mvu-staged-item-text", children: d.summary })
        ] }, d.factId)) }) : null
      ]
    }
  );
}
function PC(n) {
  const i = n.cues ?? [], o = n.summary.split("|").map((r) => r.trim()).filter((r) => r.length > 0);
  return /* @__PURE__ */ A.jsxs("section", { className: "mvu-stage", "data-mvu-stage": "true", "aria-label": "Neutral Card Stage", children: [
    /* @__PURE__ */ A.jsxs("div", { className: "mvu-stage-row", children: [
      /* @__PURE__ */ A.jsx("span", { className: "mvu-stage-label", children: "NeutralCardStage" }),
      n.budgetWarning ? /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-warning", "data-mvu-budget-warn": "true", children: "快照体积预警 (>8KB)" }) : null,
      n.walNotice ? /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-info", "data-mvu-wal-notice": "true", children: n.walNotice }) : null
    ] }),
    /* @__PURE__ */ A.jsx("div", { className: "mvu-stage-chips", children: o.length > 0 ? o.map((r, c) => /* @__PURE__ */ A.jsx("span", { className: "mvu-chip", children: r }, `chip-${c}`)) : /* @__PURE__ */ A.jsx("span", { className: "mvu-chip", children: n.summary || "等待状态同步…" }) }),
    i.length > 0 ? /* @__PURE__ */ A.jsx("div", { className: "mvu-cue-row", "data-mvu-cues": "true", children: i.slice(0, 4).map((r, c) => /* @__PURE__ */ A.jsx("span", { className: `mvu-pill mvu-pill-${r.tone}`, children: r.tags && r.tags.length > 0 ? r.tags.join("/") : r.type }, `cue-${c}`)) }) : null
  ] });
}
const Wf = {
  slot1_head: "槽位1 · 宪章前导",
  slot2_after_dsl: "槽位2 · 法典后置",
  slot3_before_scene: "槽位3 · 剧情前导",
  slot4_tail: "槽位4 · 尾部强锁"
};
function qC(n) {
  if (n)
    return n === "views" ? "theater" : n === "diagnostics" ? "subapi" : n;
}
function VC(n) {
  switch (n) {
    case "hub":
      return "主世界";
    case "realm":
      return "副本域";
    case "global":
      return "全局";
  }
}
function GC(n) {
  switch (n) {
    case "subapi":
      return "副API抽取";
    case "hybrid":
      return "混合";
    case "none":
      return "0-Token纯程序";
  }
}
function Dv(n) {
  return n.pluginId === "atlas" || n.id.toLowerCase().includes("atlas");
}
function YC(n) {
  var ne, ee, oe, F;
  const i = (((ne = n.declarativePanels) == null ? void 0 : ne.length) ?? 0) > 0, o = (((ee = n.modules) == null ? void 0 : ee.length) ?? 0) > 0 || (((oe = n.realms) == null ? void 0 : oe.length) ?? 0) > 0, r = (n.drawerCustomViews ?? []).filter((R) => R.slot === "drawer_tab"), c = r.filter(Dv), f = r.filter((R) => !Dv(R)), d = qC(n.initialTab) ?? (i ? "panels" : o ? "modules" : "subapi"), [m, g] = lt.useState(d), [h, v] = lt.useState(
    ((F = f[0]) == null ? void 0 : F.id) ?? null
  ), [y, b] = lt.useState(""), [S, N] = lt.useState(""), [_, O] = lt.useState("slot2_after_dsl"), [K, C] = lt.useState("");
  if (!n.open) return null;
  const E = Object.entries(n.pluginSummaries ?? {}), M = n.circuitStates ?? [], w = n.diagnostics ?? [], j = n.modules ?? [], D = n.realms ?? [], q = n.subApiCustomPrompts ?? [], se = (n.subApiPromptPacks ?? []).flatMap(
    (R) => R.sections.filter((le) => le.target === "sub_api")
  ), Z = c[0] ?? null, ae = f.find((R) => R.id === h) ?? f[0] ?? null, ie = () => {
    const R = y.trim();
    !R || !n.onCreateRealm || (n.onCreateRealm(R), b(""));
  }, ue = () => {
    const R = K.trim();
    if (!R || !n.onChangeSubApiCustomPrompts) return;
    const le = {
      id: `custom-${Date.now()}-${q.length + 1}`,
      slot: _,
      enabled: !0,
      content: R
    };
    n.onChangeSubApiCustomPrompts([...q, le]), C("");
  }, de = (R, le) => {
    n.onChangeSubApiCustomPrompts && n.onChangeSubApiCustomPrompts(
      q.map((me) => me.id === R ? { ...me, enabled: le } : me)
    );
  }, te = (R) => {
    n.onChangeSubApiCustomPrompts && n.onChangeSubApiCustomPrompts(q.filter((le) => le.id !== R));
  }, G = /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
    n.inline ? null : /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-header", children: [
      /* @__PURE__ */ A.jsx("h2", { className: "mvu-drawer-title", children: "MVU 集合控制台" }),
      /* @__PURE__ */ A.jsx(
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
    /* @__PURE__ */ A.jsxs("nav", { className: "mvu-drawer-tabs", role: "tablist", "aria-label": "控制台功能页签", children: [
      /* @__PURE__ */ A.jsx(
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
      /* @__PURE__ */ A.jsx(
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
      /* @__PURE__ */ A.jsx(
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
      /* @__PURE__ */ A.jsx(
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
      /* @__PURE__ */ A.jsx(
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
    /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-body", children: [
      m === "panels" ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "panels", children: [
        /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "声明式状态与操作面板（0-Token 确定性操作）" }),
        /* @__PURE__ */ A.jsx(
          LC,
          {
            panels: n.declarativePanels ?? [],
            ...n.onDispatchAction ? { onDispatchAction: n.onDispatchAction } : {}
          }
        ),
        n.worldbookStatus ? /* @__PURE__ */ A.jsxs("p", { className: "mvu-drawer-item-body", "data-mvu-worldbook-status": "true", children: [
          "世界书联动：",
          n.worldbookStatus
        ] }) : null,
        n.stateSnapshot ? /* @__PURE__ */ A.jsxs("details", { className: "mvu-drawer-item", "data-mvu-state-inspector": "true", children: [
          /* @__PURE__ */ A.jsxs("summary", { className: "mvu-drawer-item-title", children: [
            "实时状态变量树 / JSON 检视器（",
            Object.keys(n.stateSnapshot).length,
            " ",
            "个命名空间）"
          ] }),
          /* @__PURE__ */ A.jsx("pre", { className: "mvu-drawer-item-text", children: JSON.stringify(n.stateSnapshot, null, 2) })
        ] }) : null
      ] }) : null,
      m === "atlas" ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "atlas", children: [
        /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "区域拓扑地图与角色微雕" }),
        n.worldbookStatus ? /* @__PURE__ */ A.jsxs("p", { className: "mvu-drawer-item-body", "data-mvu-atlas-wb-status": "true", children: [
          "分支世界书状态：",
          n.worldbookStatus
        ] }) : /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-item-body", children: "探索地点与角色档案将自动以绿灯关键词写入当前聊天分支专属酒馆世界书（绝不覆盖手写条目）。" }),
        Z && n.createCustomViewBridge ? /* @__PURE__ */ A.jsx(
          hd,
          {
            renderer: Z,
            bridge: n.createCustomViewBridge(Z)
          }
        ) : /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前宿主尚未挂载地图拓扑视图" })
      ] }) : null,
      m === "subapi" ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
        n.onSelectSubApiProfile || n.onSelectPaintApiProfile ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-profile", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "独立模型通道配置（ConnectionManager Profile）" }),
          n.onSelectSubApiProfile ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-title", children: "副 API 数值编译通道" }),
            /* @__PURE__ */ A.jsxs(
              "select",
              {
                className: "mvu-text-input",
                "data-mvu-subapi-profile-select": "true",
                "aria-label": "选择副 API 连接配置",
                value: n.subApiProfileId ?? "",
                onChange: (R) => {
                  var le;
                  return (le = n.onSelectSubApiProfile) == null ? void 0 : le.call(n, R.target.value);
                },
                children: [
                  /* @__PURE__ */ A.jsx("option", { value: "", children: "自动降级（酒馆默认静默通道）" }),
                  (n.subApiProfiles ?? []).map((R) => /* @__PURE__ */ A.jsx("option", { value: R.id, children: R.label }, R.id))
                ]
              }
            )
          ] }) : null,
          n.onSelectPaintApiProfile ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-title", children: "绘画 AI 独立通道（1D 像素工坊专用）" }),
            /* @__PURE__ */ A.jsxs(
              "select",
              {
                className: "mvu-text-input",
                "data-mvu-paint-profile-select": "true",
                "aria-label": "选择绘画 AI 连接配置",
                value: n.paintApiProfileId ?? "",
                onChange: (R) => {
                  var le;
                  return (le = n.onSelectPaintApiProfile) == null ? void 0 : le.call(n, R.target.value);
                },
                children: [
                  /* @__PURE__ */ A.jsx("option", { value: "", children: "复用副 API 通道 / 酒馆静默通道" }),
                  (n.subApiProfiles ?? []).map((R) => /* @__PURE__ */ A.jsx("option", { value: R.id, children: R.label }, R.id))
                ]
              }
            )
          ] }) : null,
          /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-item-body", "data-mvu-credential-notice": "true", children: n.credentialNotice ?? "所有凭据均由宿主连接管理器原生托管，本扩展绝不落地明文 API Key。" })
        ] }) : null,
        n.onRecompileCurrentFloor ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-recompile", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "人工强制重编译（带 <override_hint> 纠偏）" }),
          /* @__PURE__ */ A.jsxs("div", { className: "mvu-realm-create", children: [
            /* @__PURE__ */ A.jsx(
              "input",
              {
                type: "text",
                className: "mvu-text-input",
                "data-mvu-override-hint-input": "true",
                value: S,
                placeholder: "可选纠偏指令，例如：本回合主角额外损失 15 金币…",
                onChange: (R) => N(R.target.value)
              }
            ),
            /* @__PURE__ */ A.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                "data-mvu-recompile-btn": "true",
                onClick: () => {
                  var R;
                  return (R = n.onRecompileCurrentFloor) == null ? void 0 : R.call(n, S.trim());
                },
                children: "重编译当前楼层"
              }
            )
          ] })
        ] }) : null,
        se.length > 0 ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-charters", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "原生宪章与编译法典（支持热编辑与一键还原）" }),
          se.map((R) => {
            const le = vd(R, n.subApiPromptOverrides);
            return /* @__PURE__ */ A.jsxs(
              "details",
              {
                className: "mvu-drawer-item",
                "data-mvu-prompt-section": R.id,
                children: [
                  /* @__PURE__ */ A.jsxs("summary", { className: "mvu-drawer-row", children: [
                    /* @__PURE__ */ A.jsxs("span", { className: "mvu-drawer-item-title", children: [
                      R.title,
                      le.isCustomized ? "（已自定义）" : ""
                    ] }),
                    /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: le.enabled ? "启用" : "停用" })
                  ] }),
                  R.description ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-item-body", children: R.description }) : null,
                  /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
                    /* @__PURE__ */ A.jsxs("label", { className: "mvu-switch-label", children: [
                      /* @__PURE__ */ A.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: le.enabled,
                          "data-mvu-prompt-toggle": R.id,
                          disabled: !n.onUpdatePromptOverride,
                          onChange: (me) => {
                            var T, I;
                            return (I = n.onUpdatePromptOverride) == null ? void 0 : I.call(n, R.id, {
                              ...(T = n.subApiPromptOverrides) == null ? void 0 : T[R.id],
                              enabled: me.target.checked
                            });
                          }
                        }
                      ),
                      /* @__PURE__ */ A.jsx("span", { children: le.enabled ? "已启用" : "已停用" })
                    ] }),
                    le.isCustomized && n.onResetPromptOverride ? /* @__PURE__ */ A.jsx(
                      "button",
                      {
                        type: "button",
                        className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                        "data-mvu-prompt-reset": R.id,
                        onClick: () => {
                          var me;
                          return (me = n.onResetPromptOverride) == null ? void 0 : me.call(n, R.id);
                        },
                        children: "还原默认"
                      }
                    ) : null
                  ] }),
                  /* @__PURE__ */ A.jsx(
                    "textarea",
                    {
                      className: "mvu-text-input",
                      rows: 4,
                      "data-mvu-prompt-editor": R.id,
                      value: le.content,
                      readOnly: !n.onUpdatePromptOverride,
                      onChange: (me) => {
                        var T, I;
                        return (I = n.onUpdatePromptOverride) == null ? void 0 : I.call(n, R.id, {
                          ...(T = n.subApiPromptOverrides) == null ? void 0 : T[R.id],
                          content: me.target.value
                        });
                      }
                    }
                  )
                ]
              },
              R.id
            );
          })
        ] }) : null,
        n.onChangeSubApiCustomPrompts || n.onChangeSubApiExtraNote ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "subapi-slots", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "4 槽位自定义追加提示词与常驻补充" }),
          n.onChangeSubApiExtraNote ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-title", children: "常驻附加说明（extraNote）" }),
            /* @__PURE__ */ A.jsx(
              "textarea",
              {
                className: "mvu-text-input",
                rows: 2,
                "data-mvu-extranote-input": "true",
                value: n.subApiExtraNote ?? "",
                placeholder: "常驻注入副 API 系统前缀的自定义规则…",
                onChange: (R) => {
                  var le;
                  return (le = n.onChangeSubApiExtraNote) == null ? void 0 : le.call(n, R.target.value);
                }
              }
            )
          ] }) : null,
          n.onChangeSubApiCustomPrompts ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
            q.map((R) => /* @__PURE__ */ A.jsxs(
              "div",
              {
                className: "mvu-drawer-item",
                "data-mvu-custom-slot-item": R.id,
                children: [
                  /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
                    /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-info", children: Wf[R.slot] }),
                    /* @__PURE__ */ A.jsxs("div", { className: "mvu-stage-chips", children: [
                      /* @__PURE__ */ A.jsxs("label", { className: "mvu-switch-label", children: [
                        /* @__PURE__ */ A.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: R.enabled,
                            onChange: (le) => de(R.id, le.target.checked)
                          }
                        ),
                        /* @__PURE__ */ A.jsx("span", { children: R.enabled ? "启用" : "停用" })
                      ] }),
                      /* @__PURE__ */ A.jsx(
                        "button",
                        {
                          type: "button",
                          className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                          onClick: () => te(R.id),
                          children: "删除"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: R.content })
                ]
              },
              R.id
            )),
            /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", children: [
              /* @__PURE__ */ A.jsx(
                "select",
                {
                  className: "mvu-text-input",
                  "aria-label": "选择注入槽位",
                  value: _,
                  onChange: (R) => O(R.target.value),
                  children: Object.keys(Wf).map(
                    (R) => /* @__PURE__ */ A.jsx("option", { value: R, children: Wf[R] }, R)
                  )
                }
              ),
              /* @__PURE__ */ A.jsxs("div", { className: "mvu-realm-create", children: [
                /* @__PURE__ */ A.jsx(
                  "input",
                  {
                    type: "text",
                    className: "mvu-text-input",
                    "data-mvu-new-slot-input": "true",
                    value: K,
                    placeholder: "输入槽位追加提示词…",
                    onChange: (R) => C(R.target.value)
                  }
                ),
                /* @__PURE__ */ A.jsx(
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
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
            /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "副 API 内存诊断（刷新即清）" }),
            w.length > 0 && n.onClearDiagnostics ? /* @__PURE__ */ A.jsx(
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
          w.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "暂无异常诊断记录" }) : w.slice().reverse().map((R) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", "data-mvu-diag-item": "true", children: [
            /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-critical", children: R.failureKind }),
              /* @__PURE__ */ A.jsxs("span", { className: "mvu-drawer-meta", children: [
                "尝试 ",
                R.attempts,
                " 次 · ",
                R.elapsedMs,
                "ms"
              ] })
            ] }),
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: R.reason }),
            R.rawReplyPreview ? /* @__PURE__ */ A.jsx("pre", { className: "mvu-diag-pre", children: R.rawReplyPreview }) : null
          ] }, R.id))
        ] }),
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "插件熔断状态" }),
          M.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "全部插件运行正常" }) : M.map((R) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", "data-mvu-circuit": R.pluginId, children: [
            /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
              /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-item-title", children: R.pluginId }),
              /* @__PURE__ */ A.jsxs(
                "span",
                {
                  className: `mvu-pill ${R.status === "circuit_open" ? "mvu-pill-critical" : R.status === "degraded" ? "mvu-pill-warning" : "mvu-pill-positive"}`,
                  children: [
                    R.status,
                    " (",
                    R.consecutiveFailures,
                    "/",
                    R.threshold,
                    ")"
                  ]
                }
              )
            ] }),
            R.lastError ? /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: R.lastError }) : null,
            R.status === "circuit_open" && n.onResetCircuit ? /* @__PURE__ */ A.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-compact",
                onClick: () => {
                  var le;
                  return (le = n.onResetCircuit) == null ? void 0 : le.call(n, R.pluginId);
                },
                children: "恢复插件"
              }
            ) : null
          ] }, R.pluginId))
        ] })
      ] }) : null,
      m === "theater" ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "theater", children: [
        /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "HD-2D 像素剧场与 1D 像素工坊（共享资产库）" }),
        n.onLoadHd2dStage || n.onLoadStudioPaint ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-theme-grid", children: [
          n.onLoadHd2dStage ? /* @__PURE__ */ A.jsx(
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
          n.onLoadStudioPaint ? /* @__PURE__ */ A.jsx(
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
        n.visualNotice ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-item-body", "data-mvu-visual-notice": "true", children: n.visualNotice }) : null,
        f.length > 0 ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
          /* @__PURE__ */ A.jsx("div", { className: "mvu-stage-chips", children: f.map((R) => /* @__PURE__ */ A.jsx(
            "button",
            {
              type: "button",
              className: `mvu-btn mvu-touch-btn mvu-btn-compact${(ae == null ? void 0 : ae.id) === R.id ? " mvu-btn-primary" : ""}`,
              "data-mvu-cview-pick": R.id,
              onClick: () => v(R.id),
              children: R.title
            },
            R.id
          )) }),
          ae && n.createCustomViewBridge ? /* @__PURE__ */ A.jsx(
            hd,
            {
              renderer: ae,
              bridge: n.createCustomViewBridge(ae)
            }
          ) : /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前宿主未接入自定义视图桥接器" })
        ] }) : /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "点击上方按钮按需挂载 HD-2D 像素剧场或 1D 像素工坊（零首屏体积负担）。" })
      ] }) : null,
      m === "modules" ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "modules", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "模块热开关（关闭即 0 Token）" }),
          j.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前未注册可管理模块" }) : j.map((R) => /* @__PURE__ */ A.jsxs(
            "div",
            {
              className: "mvu-drawer-item",
              "data-mvu-module-item": R.pluginId,
              children: [
                /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-row", children: [
                  /* @__PURE__ */ A.jsxs("div", { className: "mvu-dpanel-titles", children: [
                    /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-item-title", children: R.displayName || R.pluginId }),
                    /* @__PURE__ */ A.jsx("span", { className: "mvu-drawer-meta", children: R.pluginId })
                  ] }),
                  /* @__PURE__ */ A.jsxs("label", { className: "mvu-switch-label", children: [
                    /* @__PURE__ */ A.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: R.enabled,
                        disabled: !R.toggleable || !n.onToggleModule,
                        "data-mvu-module-toggle": R.pluginId,
                        onChange: (le) => {
                          var me;
                          return (me = n.onToggleModule) == null ? void 0 : me.call(n, R.pluginId, le.target.checked);
                        }
                      }
                    ),
                    /* @__PURE__ */ A.jsxs("span", { children: [
                      R.enabled ? "已开启" : "已休眠",
                      R.toggleable ? "" : " · 锁定"
                    ] })
                  ] })
                ] }),
                R.description ? /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: R.description }) : null,
                /* @__PURE__ */ A.jsxs("div", { className: "mvu-stage-chips", children: [
                  /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-neutral", children: VC(R.scope) }),
                  /* @__PURE__ */ A.jsx(
                    "span",
                    {
                      className: `mvu-pill ${R.criticality === "critical" ? "mvu-pill-warning" : "mvu-pill-info"}`,
                      children: R.criticality === "critical" ? "核心" : "可选"
                    }
                  ),
                  /* @__PURE__ */ A.jsx("span", { className: "mvu-pill mvu-pill-positive", children: GC(R.extractionMode) })
                ] })
              ]
            },
            R.pluginId
          ))
        ] }),
        n.onToggleIncludePluginGmPrompts ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "main-ai-policy", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "主 AI 规则注入策略（零污染护栏）" }),
          /* @__PURE__ */ A.jsxs("label", { className: "mvu-toggle-row", children: [
            /* @__PURE__ */ A.jsx(
              "input",
              {
                type: "checkbox",
                "data-mvu-include-gm-prompts": "true",
                checked: n.includePluginGmPrompts === !0,
                onChange: (R) => {
                  var le;
                  return (le = n.onToggleIncludePluginGmPrompts) == null ? void 0 : le.call(n, R.target.checked);
                }
              }
            ),
            /* @__PURE__ */ A.jsx("span", { children: "向主 AI 注入内置 GM 规则包（默认关闭，保留你的原版世界书与预设）" })
          ] })
        ] }) : null,
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "realms", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "动态副本 / 作用域切换" }),
          D.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前仅处于默认主世界" }) : /* @__PURE__ */ A.jsx("div", { className: "mvu-realm-list", children: D.map((R) => {
            const le = R.realmId === n.activeRealmId;
            return /* @__PURE__ */ A.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-realm-btn${le ? " mvu-btn-primary" : ""}`,
                "data-mvu-realm-select": R.realmId,
                onClick: () => {
                  var me;
                  return (me = n.onSwitchRealm) == null ? void 0 : me.call(n, R.realmId);
                },
                children: [
                  /* @__PURE__ */ A.jsx("span", { children: R.name }),
                  /* @__PURE__ */ A.jsx("span", { className: "mvu-pill", children: R.kind === "hub" ? "主世界" : "副本" })
                ]
              },
              R.realmId
            );
          }) }),
          n.onCreateRealm ? /* @__PURE__ */ A.jsxs("div", { className: "mvu-realm-create", children: [
            /* @__PURE__ */ A.jsx(
              "input",
              {
                type: "text",
                className: "mvu-text-input",
                "data-mvu-realm-input": "true",
                value: y,
                placeholder: "新建动态副本名称…",
                onChange: (R) => b(R.target.value)
              }
            ),
            /* @__PURE__ */ A.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-touch-btn mvu-btn-primary",
                "data-mvu-realm-create": "true",
                disabled: !y.trim(),
                onClick: ie,
                children: "创建"
              }
            )
          ] }) : null
        ] }),
        n.onThemeChange ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", "data-mvu-drawer-pane": "themes", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "界面主题皮肤" }),
          /* @__PURE__ */ A.jsx("div", { className: "mvu-theme-grid", children: fC.map((R) => {
            const le = (n.theme ?? "default") === R.id;
            return /* @__PURE__ */ A.jsxs(
              "button",
              {
                type: "button",
                className: `mvu-btn mvu-touch-btn mvu-theme-btn${le ? " mvu-btn-primary" : ""}`,
                "data-mvu-theme-pick": R.id,
                onClick: () => {
                  var me;
                  return (me = n.onThemeChange) == null ? void 0 : me.call(n, R.id);
                },
                children: [
                  /* @__PURE__ */ A.jsx(
                    "span",
                    {
                      className: "mvu-theme-swatch",
                      style: { background: R.palette.accent, borderColor: R.palette.gold }
                    }
                  ),
                  /* @__PURE__ */ A.jsx("span", { children: R.name })
                ]
              },
              R.id
            );
          }) })
        ] }) : null,
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "插件状态摘要" }),
          E.length === 0 ? /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-empty", children: "当前无激活插件（内核空转）" }) : E.map(([R, le]) => /* @__PURE__ */ A.jsxs("div", { className: "mvu-drawer-item", children: [
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-title", children: R }),
            /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-item-text", children: le })
          ] }, R))
        ] }),
        n.walNotice ? /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "本地 WAL 防丢档" }),
          /* @__PURE__ */ A.jsx("p", { className: "mvu-drawer-item-text", children: n.walNotice })
        ] }) : null,
        /* @__PURE__ */ A.jsxs("section", { className: "mvu-drawer-section", children: [
          /* @__PURE__ */ A.jsx("h3", { className: "mvu-drawer-heading", children: "输入设置" }),
          /* @__PURE__ */ A.jsxs("label", { className: "mvu-toggle-row", children: [
            /* @__PURE__ */ A.jsx(
              "input",
              {
                type: "checkbox",
                checked: n.externalKeyboardEnterSend,
                onChange: (R) => n.onToggleExternalKeyboardEnterSend(R.target.checked)
              }
            ),
            /* @__PURE__ */ A.jsx("span", { children: "触屏外接键盘回车发送（默认回车换行）" })
          ] })
        ] })
      ] }) : null
    ] })
  ] });
  return n.inline ? /* @__PURE__ */ A.jsx(
    "div",
    {
      className: "mvu-drawer mvu-drawer-inline",
      "data-mvu-drawer": "true",
      "aria-label": "MVU 集合控制台",
      children: G
    }
  ) : /* @__PURE__ */ A.jsx("div", { className: "mvu-drawer-backdrop", "data-mvu-drawer": "true", onClick: n.onClose, children: /* @__PURE__ */ A.jsx(
    "aside",
    {
      className: "mvu-drawer",
      "aria-label": "状态与控制抽屉",
      onClick: (R) => R.stopPropagation(),
      children: G
    }
  ) });
}
const XC = "mvu_core_studio_wal", ml = "chat_entries", FC = "mvu_core_studio_wal_v1";
function KC(n) {
  return Array.isArray(n);
}
function ed(n) {
  try {
    if (typeof globalThis.localStorage > "u")
      return [];
    const i = globalThis.localStorage.getItem(n);
    if (!i) return [];
    const o = JSON.parse(i);
    return KC(o) ? o : [];
  } catch {
    return [];
  }
}
function Ov(n, i) {
  try {
    return typeof globalThis.localStorage > "u" ? !1 : (globalThis.localStorage.setItem(n, JSON.stringify(i)), !0);
  } catch {
    return !1;
  }
}
function QC(n) {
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
function wv(n, i) {
  return new Promise((o, r) => {
    const d = n.transaction(ml, "readonly").objectStore(ml).get(i);
    d.onsuccess = () => {
      const m = d.result;
      o(m && Array.isArray(m.entries) ? m.entries : []);
    }, d.onerror = () => r(d.error ?? new Error("IndexedDB get failed"));
  });
}
function ZC(n, i) {
  return new Promise((o, r) => {
    const d = n.transaction(ml, "readwrite").objectStore(ml).put(i);
    d.onsuccess = () => o(), d.onerror = () => r(d.error ?? new Error("IndexedDB put failed"));
  });
}
function JC(n, i) {
  return new Promise((o, r) => {
    const d = n.transaction(ml, "readwrite").objectStore(ml).delete(i);
    d.onsuccess = () => o(), d.onerror = () => r(d.error ?? new Error("IndexedDB delete failed"));
  });
}
function WC(n = {}) {
  const i = n.dbName ?? XC, o = n.localStorageKey ?? FC, r = n.maxPerChat ?? bd, c = Math.min(
    sd,
    n.globalLruCap ?? sd
  );
  let f = !n.forceLocalStorageFallback && typeof globalThis.indexedDB < "u" ? "indexeddb" : typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, m = null;
  const g = /* @__PURE__ */ new Map();
  async function h() {
    if (f !== "indexeddb") return null;
    d || (d = QC(i).then((_) => (m = _, _)));
    try {
      return await d;
    } catch {
      return f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory", d = null, null;
    }
  }
  async function v(_) {
    const O = await h();
    if (O)
      try {
        const C = await wv(O, _.chatId), E = ud(C, _, r);
        await ZC(O, { chatId: _.chatId, entries: E });
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const C = ed(o), E = S1(C, _, c);
      if (Ov(o, E)) return;
      f = "memory";
    }
    const K = g.get(_.chatId) ?? [];
    g.set(_.chatId, ud(K, _, r));
  }
  async function y(_) {
    const O = await h();
    if (O)
      try {
        return await wv(O, _);
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    return f === "localstorage" ? ed(o).filter((K) => K.chatId === _) : g.get(_) ?? [];
  }
  async function b(_) {
    const O = await h();
    if (O)
      try {
        await JC(O, _);
        return;
      } catch {
        f = typeof globalThis.localStorage < "u" ? "localstorage" : "memory";
      }
    if (f === "localstorage") {
      const K = ed(o).filter((C) => C.chatId !== _);
      Ov(o, K);
      return;
    }
    g.delete(_);
  }
  async function S(_, O) {
    const K = await y(_), C = C1(K, _, O);
    return K.length > 0 && C.discards.length === K.length && await b(_), C;
  }
  function N() {
    m && (m.close(), m = null), d = null, g.clear();
  }
  return {
    getBackend: () => f,
    append: v,
    listForChat: y,
    clearChat: b,
    recoverForChat: S,
    dispose: N
  };
}
var td = { exports: {} }, Ko = {}, nd = { exports: {} }, ad = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Rv;
function eE() {
  return Rv || (Rv = 1, (function(n) {
    function i(G, ne) {
      var ee = G.length;
      G.push(ne);
      e: for (; 0 < ee; ) {
        var oe = ee - 1 >>> 1, F = G[oe];
        if (0 < c(F, ne))
          G[oe] = ne, G[ee] = F, ee = oe;
        else break e;
      }
    }
    function o(G) {
      return G.length === 0 ? null : G[0];
    }
    function r(G) {
      if (G.length === 0) return null;
      var ne = G[0], ee = G.pop();
      if (ee !== ne) {
        G[0] = ee;
        e: for (var oe = 0, F = G.length, R = F >>> 1; oe < R; ) {
          var le = 2 * (oe + 1) - 1, me = G[le], T = le + 1, I = G[T];
          if (0 > c(me, ee))
            T < F && 0 > c(I, me) ? (G[oe] = I, G[T] = ee, oe = T) : (G[oe] = me, G[le] = ee, oe = le);
          else if (T < F && 0 > c(I, ee))
            G[oe] = I, G[T] = ee, oe = T;
          else break e;
        }
      }
      return ne;
    }
    function c(G, ne) {
      var ee = G.sortIndex - ne.sortIndex;
      return ee !== 0 ? ee : G.id - ne.id;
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
    var g = [], h = [], v = 1, y = null, b = 3, S = !1, N = !1, _ = !1, O = !1, K = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, E = typeof setImmediate < "u" ? setImmediate : null;
    function M(G) {
      for (var ne = o(h); ne !== null; ) {
        if (ne.callback === null) r(h);
        else if (ne.startTime <= G)
          r(h), ne.sortIndex = ne.expirationTime, i(g, ne);
        else break;
        ne = o(h);
      }
    }
    function w(G) {
      if (_ = !1, M(G), !N)
        if (o(g) !== null)
          N = !0, j || (j = !0, ie());
        else {
          var ne = o(h);
          ne !== null && te(w, ne.startTime - G);
        }
    }
    var j = !1, D = -1, q = 5, se = -1;
    function Z() {
      return O ? !0 : !(n.unstable_now() - se < q);
    }
    function ae() {
      if (O = !1, j) {
        var G = n.unstable_now();
        se = G;
        var ne = !0;
        try {
          e: {
            N = !1, _ && (_ = !1, C(D), D = -1), S = !0;
            var ee = b;
            try {
              t: {
                for (M(G), y = o(g); y !== null && !(y.expirationTime > G && Z()); ) {
                  var oe = y.callback;
                  if (typeof oe == "function") {
                    y.callback = null, b = y.priorityLevel;
                    var F = oe(
                      y.expirationTime <= G
                    );
                    if (G = n.unstable_now(), typeof F == "function") {
                      y.callback = F, M(G), ne = !0;
                      break t;
                    }
                    y === o(g) && r(g), M(G);
                  } else r(g);
                  y = o(g);
                }
                if (y !== null) ne = !0;
                else {
                  var R = o(h);
                  R !== null && te(
                    w,
                    R.startTime - G
                  ), ne = !1;
                }
              }
              break e;
            } finally {
              y = null, b = ee, S = !1;
            }
            ne = void 0;
          }
        } finally {
          ne ? ie() : j = !1;
        }
      }
    }
    var ie;
    if (typeof E == "function")
      ie = function() {
        E(ae);
      };
    else if (typeof MessageChannel < "u") {
      var ue = new MessageChannel(), de = ue.port2;
      ue.port1.onmessage = ae, ie = function() {
        de.postMessage(null);
      };
    } else
      ie = function() {
        K(ae, 0);
      };
    function te(G, ne) {
      D = K(function() {
        G(n.unstable_now());
      }, ne);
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
          var ne = 3;
          break;
        default:
          ne = b;
      }
      var ee = b;
      b = ne;
      try {
        return G();
      } finally {
        b = ee;
      }
    }, n.unstable_requestPaint = function() {
      O = !0;
    }, n.unstable_runWithPriority = function(G, ne) {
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
      var ee = b;
      b = G;
      try {
        return ne();
      } finally {
        b = ee;
      }
    }, n.unstable_scheduleCallback = function(G, ne, ee) {
      var oe = n.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? oe + ee : oe) : ee = oe, G) {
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
      return F = ee + F, G = {
        id: v++,
        callback: ne,
        priorityLevel: G,
        startTime: ee,
        expirationTime: F,
        sortIndex: -1
      }, ee > oe ? (G.sortIndex = ee, i(h, G), o(g) === null && G === o(h) && (_ ? (C(D), D = -1) : _ = !0, te(w, ee - oe))) : (G.sortIndex = F, i(g, G), N || S || (N = !0, j || (j = !0, ie()))), G;
    }, n.unstable_shouldYield = Z, n.unstable_wrapCallback = function(G) {
      var ne = b;
      return function() {
        var ee = b;
        b = ne;
        try {
          return G.apply(this, arguments);
        } finally {
          b = ee;
        }
      };
    };
  })(ad)), ad;
}
var jv;
function tE() {
  return jv || (jv = 1, nd.exports = eE()), nd.exports;
}
var ld = { exports: {} }, Lt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Uv;
function nE() {
  if (Uv) return Lt;
  Uv = 1;
  var n = $d();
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
    var S = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: S == null ? null : S === d ? d : "" + S,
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
      var b = y.as, S = h(b, y.crossOrigin), N = typeof y.integrity == "string" ? y.integrity : void 0, _ = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      b === "style" ? r.d.S(
        v,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: S,
          integrity: N,
          fetchPriority: _
        }
      ) : b === "script" && r.d.X(v, {
        crossOrigin: S,
        integrity: N,
        fetchPriority: _,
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
      var b = y.as, S = h(b, y.crossOrigin);
      r.d.L(v, b, {
        crossOrigin: S,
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
var zv;
function aE() {
  if (zv) return ld.exports;
  zv = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), ld.exports = nE(), ld.exports;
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
var $v;
function lE() {
  if ($v) return Ko;
  $v = 1;
  var n = tE(), i = $d(), o = aE();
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
        for (var p = !1, x = s.child; x; ) {
          if (x === a) {
            p = !0, a = s, l = u;
            break;
          }
          if (x === l) {
            p = !0, l = s, a = u;
            break;
          }
          x = x.sibling;
        }
        if (!p) {
          for (x = u.child; x; ) {
            if (x === a) {
              p = !0, a = u, l = s;
              break;
            }
            if (x === l) {
              p = !0, l = u, a = s;
              break;
            }
            x = x.sibling;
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
  function S(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function N(e) {
    var t = [null, null], a = b(e);
    return a === null || _(
      t,
      e,
      a.child,
      { foundSelf: !1 }
    ), t;
  }
  function _(e, t, a, l) {
    for (; a !== null; ) {
      if (a === t) l.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (l.foundSelf) return e[1] = a, !0;
        e[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && _(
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
  function O(e) {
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
  var K = null, C = null;
  function E(e, t, a) {
    return e === a ? !0 : e === t ? (K = e, !0) : !1;
  }
  function M(e, t, a) {
    return e === a ? (C = e, !1) : e === t ? (C !== null && (K = e), !0) : !1;
  }
  function w(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function j(e, t, a) {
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
  var D = Object.assign, q = Symbol.for("react.element"), se = Symbol.for("react.transitional.element"), Z = Symbol.for("react.portal"), ae = Symbol.for("react.fragment"), ie = Symbol.for("react.strict_mode"), ue = Symbol.for("react.profiler"), de = Symbol.for("react.consumer"), te = Symbol.for("react.context"), G = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), ee = Symbol.for("react.suspense_list"), oe = Symbol.for("react.memo"), F = Symbol.for("react.lazy"), R = Symbol.for("react.activity"), le = Symbol.for("react.legacy_hidden"), me = Symbol.for("react.memo_cache_sentinel"), T = Symbol.for("react.view_transition"), I = Symbol.for("react.recoverable"), re = Symbol.iterator;
  function ce(e) {
    return e === null || typeof e != "object" ? null : (e = re && e[re] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var z = Symbol.for("react.client.reference");
  function ye(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === z ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ae:
        return "Fragment";
      case ue:
        return "Profiler";
      case ie:
        return "StrictMode";
      case ne:
        return "Suspense";
      case ee:
        return "SuspenseList";
      case R:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Z:
          return "Portal";
        case te:
          return e.displayName || "Context";
        case de:
          return (e._context.displayName || "Context") + ".Consumer";
        case G:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case oe:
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
  }, We = [], ct = -1;
  function it(e) {
    return { current: e };
  }
  function He(e) {
    0 > ct || (e.current = We[ct], We[ct] = null, ct--);
  }
  function Te(e, t) {
    ct++, We[ct] = e.current, e.current = t;
  }
  var pt = it(null), Pt = it(null), Ft = it(null), Pn = it(null);
  function ia(e, t) {
    switch (Te(Ft, t), Te(Pt, e), Te(pt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? ip(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = ip(t), e = op(t, e);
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
    var a = op(t, e.type);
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
              var J = function() {
                throw Error();
              };
              if (Object.defineProperty(J.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(J, []);
                } catch (ge) {
                  var L = ge;
                }
                Reflect.construct(e, [], J);
              } else {
                try {
                  J.call();
                } catch (ge) {
                  L = ge;
                }
                J = !1;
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
                  }), J = !0, new e();
                } finally {
                  J && (V !== void 0 ? Object.defineProperty(e.prototype, "props", V) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ge) {
                L = ge;
              }
              (J = e()) && typeof J.catch == "function" && J.catch(function() {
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
      var u = l.DetermineComponentFrameRoot(), p = u[0], x = u[1];
      if (p && x) {
        var k = p.split(`
`), H = x.split(`
`);
        for (s = l = 0; l < k.length && !k[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; s < H.length && !H[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (l === k.length || s === H.length)
          for (l = k.length - 1, s = H.length - 1; 1 <= l && 0 <= s && k[l] !== H[s]; )
            s--;
        for (; 1 <= l && 0 <= s; l--, s--)
          if (k[l] !== H[s]) {
            if (l !== 1 || s !== 1)
              do
                if (l--, s--, 0 > s || k[l] !== H[s]) {
                  var X = `
` + k[l].replace(" at new ", " at ");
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
  var Kl = Object.prototype.hasOwnProperty, gl = n.unstable_scheduleCallback, hl = n.unstable_cancelCallback, cr = n.unstable_shouldYield, fr = n.unstable_requestPaint, qt = n.unstable_now, dr = n.unstable_getCurrentPriorityLevel, Xi = n.unstable_ImmediatePriority, Fi = n.unstable_UserBlockingPriority, pl = n.unstable_NormalPriority, mr = n.unstable_LowPriority, Ki = n.unstable_IdlePriority, qn = n.log, yu = n.unstable_setDisableYieldValue, vl = null, vt = null;
  function On(e) {
    if (typeof qn == "function" && yu(e), vt && typeof vt.setStrictMode == "function")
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
    var x = l & 134217727;
    return x !== 0 ? (l = x & ~u, l !== 0 ? s = Da(l) : (p &= x, p !== 0 ? s = Da(p) : a || (a = x & ~e, a !== 0 && (s = Da(a))))) : (x = l & ~u, x !== 0 ? s = Da(x) : p !== 0 ? s = Da(p) : a || (a = l & ~e, a !== 0 && (s = Da(a)))), s === 0 ? 0 : t !== 0 && t !== s && (t & u) === 0 && (u = s & -s, a = t & -t, u >= a || u === 32 && (a & 4194048) !== 0) ? t : s;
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
  function W(e, t, a, l, s, u) {
    var p = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var x = e.entanglements, k = e.expirationTimes, H = e.hiddenUpdates;
    for (a = p & ~a; 0 < a; ) {
      var X = 31 - Vt(a), J = 1 << X;
      x[X] = 0, k[X] = -1;
      var L = H[X];
      if (L !== null)
        for (H[X] = null, X = 0; X < L.length; X++) {
          var V = L[X];
          V !== null && (V.lane &= -536870913);
        }
      a &= ~J;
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
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : qp(e.type));
  }
  function Sn(e, t) {
    var a = ve.p;
    try {
      return ve.p = e, t();
    } finally {
      ve.p = a;
    }
  }
  var mt = Math.random().toString(36).slice(2), et = "__reactFiber$" + mt, Gt = "__reactProps$" + mt, wa = "__reactContainer$" + mt, bl = "__reactEvents$" + mt, yr = "__reactListeners$" + mt, br = "__reactHandles$" + mt, Vn = "__reactResources$" + mt, Yt = "__reactMarker$" + mt, ra = "__reactLoad$" + mt;
  function xl(e) {
    delete e[et], delete e[Gt], delete e[yr], delete e[br];
  }
  function Gn(e) {
    var t;
    if (t = e[et]) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[wa] || a[et]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = Ap(e); e !== null; ) {
            if (a = e[et]) return a;
            e = Ap(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function Ra(e) {
    if (e = e[et] || e[wa]) {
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
  function Hd(e) {
    e[ra] = void 0;
  }
  var Id = /* @__PURE__ */ new Set(), Pd = {};
  function Sl(e, t) {
    Ql(e, t), Ql(e + "Capture", t);
  }
  function Ql(e, t) {
    for (Pd[e] = t, e = 0; e < t.length; e++)
      Id.add(t[e]);
  }
  var Q0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), qd = {}, Vd = {};
  function Z0(e) {
    return Kl.call(Vd, e) ? !0 : Kl.call(qd, e) ? !1 : Q0.test(e) ? Vd[e] = !0 : (qd[e] = !0, !1);
  }
  var qe = !1;
  function Gd() {
    var e = qe;
    return qe = !1, e;
  }
  function xr(e, t, a) {
    if (Z0(t))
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
  function Yd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function J0(e, t, a) {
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
  function bu(e) {
    if (!e._valueTracker) {
      var t = Yd(e) ? "checked" : "value";
      e._valueTracker = J0(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Xd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), l = "";
    return e && (l = Yd(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), !0) : !1;
  }
  var W0 = /[\n"\\]/g;
  function _n(e) {
    return e.replace(
      W0,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function xu(e, t, a, l, s, u, p, x) {
    e.name = "", p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? e.type = p : e.removeAttribute("type"), t != null ? p === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + dn(t)) : e.value !== "" + dn(t) && (e.value = "" + dn(t)) : p !== "submit" && p !== "reset" || e.removeAttribute("value"), t != null ? p === "number" && e.value == t ? Su(e, dn(e.value)) : Su(e, dn(t)) : a != null ? Su(e, dn(a)) : l != null && e.removeAttribute("value"), s == null && u != null && (e.defaultChecked = !!u), s != null && (e.checked = s && typeof s != "function" && typeof s != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.name = "" + dn(x) : e.removeAttribute("name");
  }
  function Fd(e, t, a, l, s, u, p, x) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || a != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        bu(e);
        return;
      }
      a = a != null ? "" + dn(a) : "", t = t != null ? "" + dn(t) : a, x || t === e.value || (e.value = t), e.defaultValue = t;
    }
    l = l ?? s, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = x ? e.checked : !!l, e.defaultChecked = !!l, p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" && (e.name = p), bu(e);
  }
  function Su(e, t) {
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
  function Kd(e, t, a) {
    if (t != null && (t = "" + dn(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + dn(a) : "";
  }
  function Qd(e, t, a, l) {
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
    a = dn(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), bu(e);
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
  var ey = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Zd(e, t, a) {
    var l = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || ey.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function Jd(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "", qe = !0);
      for (var s in t)
        l = t[s], t.hasOwnProperty(s) && a[s] !== l && (Zd(e, s, l), qe = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && Zd(e, u, t[u]);
  }
  function _u(e) {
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
  var ty = /* @__PURE__ */ new Map([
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
  ]), ny = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function _r(e) {
    return ny.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Yn() {
  }
  var Au = null;
  function Cu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Wl = null, ei = null;
  function Wd(e) {
    var t = Ra(e);
    if (t && (e = t.stateNode)) {
      var a = e[Gt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (xu(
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
                xu(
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
              l = a[t], l.form === e.form && Xd(l);
          }
          break e;
        case "textarea":
          Kd(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && Zl(e, !!a.multiple, t, !1);
      }
    }
  }
  var Eu = !1;
  function em(e, t, a) {
    if (Eu) return e(t, a);
    Eu = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (Eu = !1, (Wl !== null || ei !== null) && (_s(), Wl && (t = Wl, e = ei, ei = Wl = null, Wd(t), e)))
        for (t = 0; t < e.length; t++) Wd(e[t]);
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
  var ua = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Nu = !1;
  if (ua)
    try {
      var eo = {};
      Object.defineProperty(eo, "passive", {
        get: function() {
          Nu = !0;
        }
      }), window.addEventListener("test", eo, eo), window.removeEventListener("test", eo, eo);
    } catch {
      Nu = !1;
    }
  var Ua = null, Tu = null, Ar = null;
  function tm() {
    if (Ar) return Ar;
    var e, t = Tu, a = t.length, l, s = "value" in Ua ? Ua.value : Ua.textContent, u = s.length;
    for (e = 0; e < a && t[e] === s[e]; e++) ;
    var p = a - e;
    for (l = 1; l <= p && t[a - l] === s[u - l]; l++) ;
    return Ar = s.slice(e, 1 < l ? 1 - l : void 0);
  }
  function Cr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Er() {
    return !0;
  }
  function nm() {
    return !1;
  }
  function Qt(e) {
    function t(a, l, s, u, p) {
      this._reactName = a, this._targetInst = s, this.type = l, this.nativeEvent = u, this.target = p, this.currentTarget = null;
      for (var x in e)
        e.hasOwnProperty(x) && (a = e[x], this[x] = a ? a(u) : u[x]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Er : nm, this.isPropagationStopped = nm, this;
    }
    return D(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Er);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Er);
      },
      persist: function() {
      },
      isPersistent: Er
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
  }, Nr = Qt(za), to = D({}, za, { view: 0, detail: 0 }), ay = Qt(to), Mu, ku, no, Tr = D({}, to, {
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
    getModifierState: Ou,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== no && (no && e.type === "mousemove" ? (Mu = e.screenX - no.screenX, ku = e.screenY - no.screenY) : ku = Mu = 0, no = e), Mu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : ku;
    }
  }), am = Qt(Tr), ly = D({}, Tr, { dataTransfer: 0 }), iy = Qt(ly), oy = D({}, to, { relatedTarget: 0 }), Du = Qt(oy), ry = D({}, za, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), sy = Qt(ry), uy = D({}, za, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), cy = Qt(uy), fy = D({}, za, { data: 0 }), lm = Qt(fy), dy = {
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
  }, my = {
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
  }, gy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function hy(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = gy[e]) ? !!t[e] : !1;
  }
  function Ou() {
    return hy;
  }
  var py = D({}, to, {
    key: function(e) {
      if (e.key) {
        var t = dy[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Cr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? my[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ou,
    charCode: function(e) {
      return e.type === "keypress" ? Cr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Cr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), vy = Qt(py), yy = D({}, Tr, {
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
  }), im = Qt(yy), by = D({}, za, { submitter: 0 }), xy = Qt(by), Sy = D({}, to, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ou
  }), _y = Qt(Sy), Ay = D({}, za, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Cy = Qt(Ay), Ey = D({}, Tr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Ny = Qt(Ey), Ty = D({}, za, {
    newState: 0,
    oldState: 0,
    source: 0
  }), My = Qt(Ty), ky = [9, 13, 27, 32], wu = ua && "CompositionEvent" in window, ao = null;
  ua && "documentMode" in document && (ao = document.documentMode);
  var Dy = ua && "TextEvent" in window && !ao, om = ua && (!wu || ao && 8 < ao && 11 >= ao), rm = " ", sm = !1;
  function um(e, t) {
    switch (e) {
      case "keyup":
        return ky.indexOf(t.keyCode) !== -1;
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
  function cm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ti = !1;
  function Oy(e, t) {
    switch (e) {
      case "compositionend":
        return cm(t);
      case "keypress":
        return t.which !== 32 ? null : (sm = !0, rm);
      case "textInput":
        return e = t.data, e === rm && sm ? null : e;
      default:
        return null;
    }
  }
  function wy(e, t) {
    if (ti)
      return e === "compositionend" || !wu && um(e, t) ? (e = tm(), Ar = Tu = Ua = null, ti = !1, e) : null;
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
        return om && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Ry = {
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
  function fm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ry[e.type] : t === "textarea";
  }
  function dm(e, t, a, l) {
    Wl ? ei ? ei.push(l) : ei = [l] : Wl = l, t = Ms(t, "onChange"), 0 < t.length && (a = new Nr(
      "onChange",
      "change",
      null,
      a,
      l
    ), e.push({ event: a, listeners: t }));
  }
  var lo = null, io = null;
  function jy(e) {
    Wh(e, 0);
  }
  function Mr(e) {
    var t = ja(e);
    if (Xd(t)) return e;
  }
  function mm(e, t) {
    if (e === "change") return t;
  }
  var gm = !1;
  if (ua) {
    var Ru;
    if (ua) {
      var ju = "oninput" in document;
      if (!ju) {
        var hm = document.createElement("div");
        hm.setAttribute("oninput", "return;"), ju = typeof hm.oninput == "function";
      }
      Ru = ju;
    } else Ru = !1;
    gm = Ru && (!document.documentMode || 9 < document.documentMode);
  }
  function pm() {
    lo && (lo.detachEvent("onpropertychange", vm), io = lo = null);
  }
  function vm(e) {
    if (e.propertyName === "value" && Mr(io)) {
      var t = [];
      dm(
        t,
        io,
        e,
        Cu(e)
      ), em(jy, t);
    }
  }
  function Uy(e, t, a) {
    e === "focusin" ? (pm(), lo = t, io = a, lo.attachEvent("onpropertychange", vm)) : e === "focusout" && pm();
  }
  function zy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Mr(io);
  }
  function $y(e, t) {
    if (e === "click") return Mr(t);
  }
  function Ly(e, t) {
    if (e === "input" || e === "change")
      return Mr(t);
  }
  function By(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var mn = typeof Object.is == "function" ? Object.is : By;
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
  function Uu(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ym(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function bm(e, t) {
    var a = ym(e);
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
      a = ym(a);
    }
  }
  function xm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? xm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Sm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Uu(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Uu(e.document);
    }
    return t;
  }
  function zu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Hy = ua && "documentMode" in document && 11 >= document.documentMode, ni = null, $u = null, ro = null, Lu = !1;
  function _m(e, t, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Lu || ni == null || ni !== Uu(l) || (l = ni, "selectionStart" in l && zu(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), ro && oo(ro, l) || (ro = l, l = Ms($u, "onSelect"), 0 < l.length && (t = new Nr(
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
  }, Bu = {}, Am = {};
  ua && (Am = document.createElement("div").style, "AnimationEvent" in window || (delete ai.animationend.animation, delete ai.animationiteration.animation, delete ai.animationstart.animation), "TransitionEvent" in window || delete ai.transitionend.transition);
  function Al(e) {
    if (Bu[e]) return Bu[e];
    if (!ai[e]) return e;
    var t = ai[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in Am)
        return Bu[e] = t[a];
    return e;
  }
  var Cm = Al("animationend"), Em = Al("animationiteration"), Nm = Al("animationstart"), Iy = Al("transitionrun"), Py = Al("transitionstart"), qy = Al("transitioncancel"), Tm = Al("transitionend"), Mm = /* @__PURE__ */ new Map(), Hu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Hu.push("scrollEnd");
  function wn(e, t) {
    Mm.set(e, t), Sl(t, [e]);
  }
  var Vy = 0;
  function ca(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = zn.identifierPrefix;
    var a = Vy++;
    return e = "_" + e + "t_" + a.toString(32) + "_", t.autoName = e;
  }
  function km(e) {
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
    return e = km(e), t = km(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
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
  }, An = [], li = 0, Iu = 0;
  function Dr() {
    for (var e = li, t = Iu = li = 0; t < e; ) {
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
      u !== 0 && Dm(a, s, u);
    }
  }
  function Or(e, t, a, l) {
    An[li++] = e, An[li++] = t, An[li++] = a, An[li++] = l, Iu |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
  }
  function Pu(e, t, a, l) {
    return Or(e, t, a, l), wr(e);
  }
  function Cl(e, t) {
    return Or(e, null, null, t), wr(e);
  }
  function Dm(e, t, a) {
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
  function Gy(e, t, a, l) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ln(e, t, a, l) {
    return new Gy(e, t, a, l);
  }
  function qu(e) {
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
  function Om(e, t) {
    e.flags &= 1206910978;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Rr(e, t, a, l, s, u) {
    var p = 0;
    if (l = e, typeof l == "function") qu(l) && (p = 1);
    else if (typeof l == "string")
      p = bx(
        e,
        a,
        pt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (l) {
        case R:
          return e = ln(31, a, t, s), e.elementType = R, e.lanes = u, e;
        case ae:
          return El(a.children, s, u, t);
        case ie:
          p = 8, s |= 24;
          break;
        case ue:
          return e = ln(12, a, t, s | 2), e.elementType = ue, e.lanes = u, e;
        case ne:
          return e = ln(13, a, t, s), e.elementType = ne, e.lanes = u, e;
        case ee:
          return e = ln(19, a, t, s), e.elementType = ee, e.lanes = u, e;
        case le:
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
              case te:
                p = 10;
                break e;
              case de:
                p = 9;
                break e;
              case G:
                p = 11;
                break e;
              case oe:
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
  function El(e, t, a, l) {
    return e = ln(7, e, l, t), e.lanes = a, e;
  }
  function Vu(e, t, a) {
    return e = ln(6, e, null, t), e.lanes = a, e;
  }
  function wm(e) {
    var t = ln(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Gu(e, t, a) {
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
  var Rm = /* @__PURE__ */ new WeakMap();
  function Cn(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Rm.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: Ma(t)
      }, Rm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Ma(t)
    };
  }
  var oi = [], ri = 0, jr = null, so = 0, En = [], Nn = 0, $a = null, Xn = 1, Fn = "";
  function ma(e, t) {
    oi[ri++] = so, oi[ri++] = jr, jr = e, so = t;
  }
  function jm(e, t, a) {
    En[Nn++] = Xn, En[Nn++] = Fn, En[Nn++] = $a, $a = e;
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
    e.return !== null && (ma(e, 1), jm(e, 1, 0));
  }
  function Yu(e) {
    for (; e === jr; )
      jr = oi[--ri], oi[ri] = null, so = oi[--ri], oi[ri] = null;
    for (; e === $a; )
      $a = En[--Nn], En[Nn] = null, Fn = En[--Nn], En[Nn] = null, Xn = En[--Nn], En[Nn] = null;
  }
  function Um(e, t) {
    En[Nn++] = Xn, En[Nn++] = Fn, En[Nn++] = $a, Xn = t.id, Fn = t.overflow, $a = e;
  }
  var Mt = null, nt = null, we = !1, La = null, Tn = !1, Xu = Error(r(519));
  function Ba(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw uo(Cn(t, e)), Xu;
  }
  function zm(e) {
    var t = e.stateNode, a = e.type, l = e.memoizedProps;
    switch (t[et] = e, t[Gt] = l, a) {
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
        je("invalid", t), Fd(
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
        je("invalid", t), Qd(t, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === !0 || ap(t.textContent, a) ? (l.popover != null && (je("beforetoggle", t), je("toggle", t)), l.onScroll != null && je("scroll", t), l.onScrollEnd != null && je("scrollend", t), l.onClick != null && (t.onclick = Yn), t = !0) : t = !1, t || Ba(e, !0);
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
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || Cf(e.type, e.memoizedProps)), a = !a), a && nt && Ba(e), zr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      nt = _p(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      nt = _p(e);
    } else
      t === 27 ? (t = nt, tl(e.type) ? (e = Rf, Rf = null, nt = e) : nt = t) : nt = Mt ? kn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Nl() {
    nt = Mt = null, we = !1;
  }
  function Fu() {
    var e = La;
    return e !== null && (sn === null ? sn = e : sn.push.apply(
      sn,
      e
    ), La = null), e;
  }
  function uo(e) {
    La === null ? La = [e] : La.push(e);
  }
  var Ku = it(null), Tl = null, ga = null;
  function Ha(e, t, a) {
    Te(Ku, t._currentValue), t._currentValue = a;
  }
  function ha(e) {
    e._currentValue = Ku.current, He(Ku);
  }
  function $r(e, t, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function Qu(e, t, a, l) {
    var s = e.child;
    for (s !== null && (s.return = e); s !== null; ) {
      var u = s.dependencies;
      if (u !== null) {
        var p = s.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var x = u;
          u = s;
          for (var k = 0; k < t.length; k++)
            if (x.context === t[k]) {
              u.lanes |= a, x = u.alternate, x !== null && (x.lanes |= a), $r(
                u.return,
                a,
                e
              ), l || (p = null);
              break e;
            }
          u = x.next;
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
          var x = s.type;
          mn(s.pendingProps.value, p.value) || (e !== null ? e.push(x) : e = [x]);
        }
      } else if (s === Pn.current) {
        if (p = s.alternate, p === null) throw Error(r(387));
        p.memoizedState.memoizedState !== s.memoizedState.memoizedState && (e !== null ? e.push(Ri) : e = [Ri]);
      }
      s = s.return;
    }
    return e !== null && Qu(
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
    return $m(Tl, e);
  }
  function Br(e, t) {
    return Tl === null && kl(e), $m(e, t);
  }
  function $m(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, ga === null) {
      if (e === null) throw Error(r(308));
      ga = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else ga = ga.next = t;
    return a;
  }
  var Yy = typeof AbortController < "u" ? AbortController : function() {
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
  }, Xy = n.unstable_scheduleCallback, Fy = n.unstable_NormalPriority, bt = {
    $$typeof: te,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Zu() {
    return {
      controller: new Yy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function co(e) {
    e.refCount--, e.refCount === 0 && Xy(Fy, function() {
      e.controller.abort();
    });
  }
  function Lm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var a = e.transitionTypes;
      for (a === null && (a = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var l = t[e];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var fo = null;
  function Ky(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var mo = null, Ju = 0, Dl = 0, ui = null;
  function Qy(e, t) {
    if (mo === null) {
      var a = mo = [];
      Ju = 0, Dl = hf(), ui = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Ju++, t.then(Bm, Bm), t;
  }
  function Bm() {
    if (--Ju === 0 && (fo = null, mo !== null)) {
      ui !== null && (ui.status = "fulfilled");
      var e = mo;
      mo = null, Dl = 0, ui = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Zy(e, t) {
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
  var Hm = fe.S;
  fe.S = function(e, t) {
    if (wh = qt(), typeof t == "object" && t !== null && typeof t.then == "function" && Qy(e, t), fo !== null)
      for (var a = Ti; a !== null; )
        Lm(a, fo), a = a.next;
    if (a = e.types, a !== null) {
      for (var l = Ti; l !== null; )
        Lm(l, a), l = l.next;
      if (Dl !== 0) {
        l = fo, l === null && (l = fo = []);
        for (var s = 0; s < a.length; s++) {
          var u = a[s];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    Hm !== null && Hm(e, t);
  };
  var Ol = it(null);
  function Wu() {
    var e = Ol.current;
    return e !== null ? e : tt.pooledCache;
  }
  function Hr(e, t) {
    t === null ? Te(Ol, Ol.current) : Te(Ol, t.pool);
  }
  function Im() {
    var e = Wu();
    return e === null ? null : { parent: bt._currentValue, pool: e };
  }
  var ci = Error(r(460)), ec = Error(r(474)), Ir = Error(r(542)), Pr = { then: function() {
  } };
  function Pm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function qm(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Yn, Yn), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Gm(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Yn, Yn);
        else {
          if (e = tt, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, Gm(e), e;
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
  function Vm() {
    if (Rl === null) throw Error(r(459));
    var e = Rl;
    return Rl = null, e;
  }
  function Gm(e) {
    if (e === ci || e === Ir)
      throw Error(r(483));
  }
  var fi = null, go = 0;
  function qr(e) {
    var t = go;
    return go += 1, fi === null && (fi = []), qm(fi, e, t);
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
  function Ym(e) {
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
    function x(B, U, P, Q) {
      return U === null || U.tag !== 6 ? (U = Vu(P, B.mode, Q), U.return = B, U) : (U = s(U, P), U.return = B, U);
    }
    function k(B, U, P, Q) {
      var pe = P.type;
      return pe === ae ? (B = X(
        B,
        U,
        P.props.children,
        Q,
        P.key
      ), Ia(B, P), B) : U !== null && (U.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === F && wl(pe) === U.type) ? (U = s(U, P.props), Ia(U, P), U.return = B, U) : (U = Rr(
        P.type,
        P.key,
        P.props,
        null,
        B.mode,
        Q
      ), Ia(U, P), U.return = B, U);
    }
    function H(B, U, P, Q) {
      return U === null || U.tag !== 4 || U.stateNode.containerInfo !== P.containerInfo || U.stateNode.implementation !== P.implementation ? (U = Gu(P, B.mode, Q), U.return = B, U) : (U = s(U, P.children || []), U.return = B, U);
    }
    function X(B, U, P, Q, pe) {
      return U === null || U.tag !== 7 ? (U = El(
        P,
        B.mode,
        Q,
        pe
      ), U.return = B, U) : (U = s(U, P), U.return = B, U);
    }
    function J(B, U, P) {
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return U = Vu(
          "" + U,
          B.mode,
          P
        ), U.return = B, U;
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case se:
            return P = Rr(
              U.type,
              U.key,
              U.props,
              null,
              B.mode,
              P
            ), Ia(P, U), P.return = B, P;
          case Z:
            return U = Gu(
              U,
              B.mode,
              P
            ), U.return = B, U;
          case F:
            return U = wl(U), J(B, U, P);
        }
        if (he(U) || ce(U))
          return U = El(
            U,
            B.mode,
            P,
            null
          ), U.return = B, U;
        if (typeof U.then == "function")
          return J(B, qr(U), P);
        if (U.$$typeof === te)
          return J(
            B,
            Br(B, U),
            P
          );
        Vr(B, U);
      }
      return null;
    }
    function L(B, U, P, Q) {
      var pe = U !== null ? U.key : null;
      if (typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint")
        return pe !== null ? null : x(B, U, "" + P, Q);
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case se:
            return P.key === pe ? k(B, U, P, Q) : null;
          case Z:
            return P.key === pe ? H(B, U, P, Q) : null;
          case F:
            return P = wl(P), L(B, U, P, Q);
        }
        if (he(P) || ce(P))
          return pe !== null ? null : X(B, U, P, Q, null);
        if (typeof P.then == "function")
          return L(
            B,
            U,
            qr(P),
            Q
          );
        if (P.$$typeof === te)
          return L(
            B,
            U,
            Br(B, P),
            Q
          );
        Vr(B, P);
      }
      return null;
    }
    function V(B, U, P, Q, pe) {
      if (typeof Q == "string" && Q !== "" || typeof Q == "number" || typeof Q == "bigint")
        return B = B.get(P) || null, x(U, B, "" + Q, pe);
      if (typeof Q == "object" && Q !== null) {
        switch (Q.$$typeof) {
          case se:
            return B = B.get(
              Q.key === null ? P : Q.key
            ) || null, k(U, B, Q, pe);
          case Z:
            return B = B.get(
              Q.key === null ? P : Q.key
            ) || null, H(U, B, Q, pe);
          case F:
            return Q = wl(Q), V(
              B,
              U,
              P,
              Q,
              pe
            );
        }
        if (he(Q) || ce(Q))
          return B = B.get(P) || null, X(U, B, Q, pe, null);
        if (typeof Q.then == "function")
          return V(
            B,
            U,
            P,
            qr(Q),
            pe
          );
        if (Q.$$typeof === te)
          return V(
            B,
            U,
            P,
            Br(U, Q),
            pe
          );
        Vr(U, Q);
      }
      return null;
    }
    function ge(B, U, P, Q) {
      for (var pe = null, $e = null, Se = U, Ee = U = 0, _t = null; Se !== null && Ee < P.length; Ee++) {
        Se.index > Ee ? (_t = Se, Se = null) : _t = Se.sibling;
        var Be = L(
          B,
          Se,
          P[Ee],
          Q
        );
        if (Be === null) {
          Se === null && (Se = _t);
          break;
        }
        e && Se && Be.alternate === null && t(B, Se), U = u(Be, U, Ee), $e === null ? pe = Be : $e.sibling = Be, $e = Be, Se = _t;
      }
      if (Ee === P.length)
        return a(B, Se), we && ma(B, Ee), pe;
      if (Se === null) {
        for (; Ee < P.length; Ee++)
          Se = J(B, P[Ee], Q), Se !== null && (U = u(
            Se,
            U,
            Ee
          ), $e === null ? pe = Se : $e.sibling = Se, $e = Se);
        return we && ma(B, Ee), pe;
      }
      for (Se = l(Se); Ee < P.length; Ee++)
        _t = V(
          Se,
          B,
          Ee,
          P[Ee],
          Q
        ), _t !== null && (e && (Be = _t.alternate, Be !== null && Se.delete(Be.key === null ? Ee : Be.key)), U = u(
          _t,
          U,
          Ee
        ), $e === null ? pe = _t : $e.sibling = _t, $e = _t);
      return e && Se.forEach(function(ol) {
        return t(B, ol);
      }), we && ma(B, Ee), pe;
    }
    function xe(B, U, P, Q) {
      if (P == null) throw Error(r(151));
      for (var pe = null, $e = null, Se = U, Ee = U = 0, _t = null, Be = P.next(); Se !== null && !Be.done; Ee++, Be = P.next()) {
        Se.index > Ee ? (_t = Se, Se = null) : _t = Se.sibling;
        var ol = L(B, Se, Be.value, Q);
        if (ol === null) {
          Se === null && (Se = _t);
          break;
        }
        e && Se && ol.alternate === null && t(B, Se), U = u(ol, U, Ee), $e === null ? pe = ol : $e.sibling = ol, $e = ol, Se = _t;
      }
      if (Be.done)
        return a(B, Se), we && ma(B, Ee), pe;
      if (Se === null) {
        for (; !Be.done; Ee++, Be = P.next())
          Be = J(B, Be.value, Q), Be !== null && (U = u(Be, U, Ee), $e === null ? pe = Be : $e.sibling = Be, $e = Be);
        return we && ma(B, Ee), pe;
      }
      for (Se = l(Se); !Be.done; Ee++, Be = P.next())
        Be = V(Se, B, Ee, Be.value, Q), Be !== null && (e && (_t = Be.alternate, _t !== null && Se.delete(
          _t.key === null ? Ee : _t.key
        )), U = u(Be, U, Ee), $e === null ? pe = Be : $e.sibling = Be, $e = Be);
      return e && Se.forEach(function(Ox) {
        return t(B, Ox);
      }), we && ma(B, Ee), pe;
    }
    function De(B, U, P, Q) {
      if (typeof P == "object" && P !== null && P.type === ae && P.key === null && P.props.ref === void 0 && (P = P.props.children), typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case se:
            e: {
              for (var pe = P.key; U !== null; ) {
                if (U.key === pe) {
                  if (pe = P.type, pe === ae) {
                    if (U.tag === 7) {
                      a(
                        B,
                        U.sibling
                      ), Q = s(
                        U,
                        P.props.children
                      ), Ia(Q, P), Q.return = B, B = Q;
                      break e;
                    }
                  } else if (U.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === F && wl(pe) === U.type) {
                    a(
                      B,
                      U.sibling
                    ), Q = s(U, P.props), Ia(Q, P), Q.return = B, B = Q;
                    break e;
                  }
                  a(B, U);
                  break;
                } else t(B, U);
                U = U.sibling;
              }
              P.type === ae ? (Q = El(
                P.props.children,
                B.mode,
                Q,
                P.key
              ), Ia(Q, P), Q.return = B, B = Q) : (Q = Rr(
                P.type,
                P.key,
                P.props,
                null,
                B.mode,
                Q
              ), Ia(Q, P), Q.return = B, B = Q);
            }
            return p(B);
          case Z:
            e: {
              for (pe = P.key; U !== null; ) {
                if (U.key === pe)
                  if (U.tag === 4 && U.stateNode.containerInfo === P.containerInfo && U.stateNode.implementation === P.implementation) {
                    a(
                      B,
                      U.sibling
                    ), Q = s(U, P.children || []), Q.return = B, B = Q;
                    break e;
                  } else {
                    a(B, U);
                    break;
                  }
                else t(B, U);
                U = U.sibling;
              }
              Q = Gu(P, B.mode, Q), Q.return = B, B = Q;
            }
            return p(B);
          case F:
            return P = wl(P), De(
              B,
              U,
              P,
              Q
            );
        }
        if (he(P))
          return ge(
            B,
            U,
            P,
            Q
          );
        if (ce(P)) {
          if (pe = ce(P), typeof pe != "function") throw Error(r(150));
          return P = pe.call(P), xe(
            B,
            U,
            P,
            Q
          );
        }
        if (typeof P.then == "function")
          return De(
            B,
            U,
            qr(P),
            Q
          );
        if (P.$$typeof === te)
          return De(
            B,
            U,
            Br(B, P),
            Q
          );
        Vr(B, P);
      }
      return typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint" ? (P = "" + P, U !== null && U.tag === 6 ? (a(B, U.sibling), Q = s(U, P), Q.return = B, B = Q) : (a(B, U), Q = Vu(P, B.mode, Q), Q.return = B, B = Q), p(B)) : a(B, U);
    }
    return function(B, U, P, Q) {
      try {
        go = 0;
        var pe = De(
          B,
          U,
          P,
          Q
        );
        return fi = null, pe;
      } catch (Se) {
        if (Se === ci || Se === Ir) throw Se;
        var $e = ln(29, Se, null, B.mode);
        return $e.lanes = Q, $e.return = B, $e;
      } finally {
      }
    };
  }
  var jl = Ym(!0), Xm = Ym(!1), Pa = !1;
  function tc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function nc(e, t) {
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
      return s === null ? t.next = t : (t.next = s.next, s.next = t), l.pending = t, t = wr(e), Dm(e, null, a), t;
    }
    return Or(e, l, t, a), wr(e);
  }
  function ho(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var l = t.lanes;
      l &= e.pendingLanes, a |= l, t.lanes = a, Oe(e, a);
    }
  }
  function ac(e, t) {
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
  var lc = !1;
  function po() {
    if (lc) {
      var e = ui;
      if (e !== null) throw e;
    }
  }
  function vo(e, t, a, l) {
    lc = !1;
    var s = e.updateQueue;
    Pa = !1;
    var u = s.firstBaseUpdate, p = s.lastBaseUpdate, x = s.shared.pending;
    if (x !== null) {
      s.shared.pending = null;
      var k = x, H = k.next;
      k.next = null, p === null ? u = H : p.next = H, p = k;
      var X = e.alternate;
      X !== null && (X = X.updateQueue, x = X.lastBaseUpdate, x !== p && (x === null ? X.firstBaseUpdate = H : x.next = H, X.lastBaseUpdate = k));
    }
    if (u !== null) {
      var J = s.baseState;
      p = 0, X = H = k = null, x = u;
      do {
        var L = x.lane & -536870913, V = L !== x.lane;
        if (V ? (ze & L) === L : (l & L) === L) {
          L !== 0 && L === Dl && (lc = !0), X !== null && (X = X.next = {
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: null,
            next: null
          });
          e: {
            var ge = e, xe = x;
            L = t;
            var De = a;
            switch (xe.tag) {
              case 1:
                if (ge = xe.payload, typeof ge == "function") {
                  J = ge.call(De, J, L);
                  break e;
                }
                J = ge;
                break e;
              case 3:
                ge.flags = ge.flags & -65537 | 128;
              case 0:
                if (ge = xe.payload, L = typeof ge == "function" ? ge.call(De, J, L) : ge, L == null) break e;
                J = D({}, J, L);
                break e;
              case 2:
                Pa = !0;
            }
          }
          L = x.callback, L !== null && (e.flags |= 64, V && (e.flags |= 8192), V = s.callbacks, V === null ? s.callbacks = [L] : V.push(L));
        } else
          V = {
            lane: L,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          }, X === null ? (H = X = V, k = J) : X = X.next = V, p |= L;
        if (x = x.next, x === null) {
          if (x = s.shared.pending, x === null)
            break;
          V = x, x = V.next, V.next = null, s.lastBaseUpdate = V, s.shared.pending = null;
        }
      } while (!0);
      X === null && (k = J), s.baseState = k, s.firstBaseUpdate = H, s.lastBaseUpdate = X, u === null && (s.shared.lanes = 0), Za |= p, e.lanes = p, e.memoizedState = J;
    }
  }
  function Fm(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Km(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        Fm(a[e], t);
  }
  var Ga = it(null), Gr = it(0);
  function Qm(e, t) {
    e = xa, Te(Gr, e), Te(Ga, t), xa = e | t.baseLanes;
  }
  function ic() {
    Te(Gr, xa), Te(Ga, Ga.current);
  }
  function oc() {
    xa = Gr.current, He(Ga), He(Gr);
  }
  var jt = it(null), Xt = null;
  function Ya(e) {
    var t = e.alternate;
    Te(Ut, Ut.current & 1), Te(jt, e), Xt === null && (t === null || Ga.current !== null || t.memoizedState !== null) && (Xt = e);
  }
  function rc(e) {
    Te(Ut, Ut.current), Te(jt, e), Xt === null && (Xt = e);
  }
  function Zm(e) {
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
  function sc(e) {
    He(Ut), He(jt), Xt === e && (Xt = null);
  }
  function Yr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Of(a) || wf(a)))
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
  var pa = 0, ke = null, Ze = null, xt = null, Xr = !1, di = !1, Ul = !1, Fr = 0, bo = 0, mi = null, Jy = 0;
  function ft() {
    throw Error(r(321));
  }
  function uc(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!mn(e[a], t[a])) return !1;
    return !0;
  }
  function cc(e, t, a, l, s, u) {
    return pa = u, ke = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, fe.H = e === null || e.memoizedState === null ? jg : Ug, Ul = !1, u = a(l, s), Ul = !1, di && (u = Wm(
      t,
      a,
      l,
      s
    )), Jm(e), u;
  }
  function Jm(e) {
    fe.H = ts;
    var t = Ze !== null && Ze.next !== null;
    if (pa = 0, xt = Ze = ke = null, Xr = !1, bo = 0, mi = null, t) throw Error(r(300));
    e === null || St || (e = e.dependencies, e !== null && Lr(e) && (St = !0));
  }
  function Wm(e, t, a, l) {
    ke = e;
    var s = 0;
    do {
      if (di && (mi = null), bo = 0, di = !1, 25 <= s) throw Error(r(301));
      if (s += 1, xt = Ze = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      fe.H = ob, u = t(a, l);
    } while (di);
    return u;
  }
  function Wy() {
    var e = fe.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? xo(t) : t, e = e.useState()[0], (Ze !== null ? Ze.memoizedState : null) !== e && (ke.flags |= 1024), t;
  }
  function fc() {
    var e = Fr !== 0;
    return Fr = 0, e;
  }
  function dc(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function mc(e) {
    if (Xr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Xr = !1;
    }
    pa = 0, xt = Ze = ke = null, di = !1, bo = Fr = 0, mi = null;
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
    if (Ze === null) {
      var e = ke.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ze.next;
    var t = xt === null ? ke.memoizedState : xt.next;
    if (t !== null)
      xt = t, Ze = e;
    else {
      if (e === null)
        throw ke.alternate === null ? Error(r(467)) : Error(r(310));
      Ze = e, e = {
        memoizedState: Ze.memoizedState,
        baseState: Ze.baseState,
        baseQueue: Ze.baseQueue,
        queue: Ze.queue,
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
    return bo += 1, mi === null && (mi = []), e = qm(mi, e, t), t = ke, (xt === null ? t.memoizedState : xt.next) === null && (t = t.alternate, fe.H = t === null || t.memoizedState === null ? jg : Ug), e;
  }
  function Qr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return xo(e);
      if (e.$$typeof === I) return;
      if (e.$$typeof === te) return Rt(e);
    }
    throw Error(r(438, String(e)));
  }
  function gc(e) {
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
    return hc(t, Ze, e);
  }
  function hc(e, t, a) {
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
      var x = p = null, k = null, H = t, X = !1;
      do {
        var J = H.lane & -536870913;
        if (J !== H.lane ? (ze & J) === J : (pa & J) === J) {
          var L = H.revertLane;
          if (L === 0)
            k !== null && (k = k.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }), J === Dl && (X = !0);
          else if ((pa & L) === L) {
            H = H.next, L === Dl && (X = !0);
            continue;
          } else
            J = {
              lane: 0,
              revertLane: H.revertLane,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }, k === null ? (x = k = J, p = u) : k = k.next = J, ke.lanes |= L, Za |= L;
          J = H.action, Ul && a(u, J), u = H.hasEagerState ? H.eagerState : a(u, J);
        } else
          L = {
            lane: J,
            revertLane: H.revertLane,
            gesture: H.gesture,
            action: H.action,
            hasEagerState: H.hasEagerState,
            eagerState: H.eagerState,
            next: null
          }, k === null ? (x = k = L, p = u) : k = k.next = L, ke.lanes |= J, Za |= J;
        H = H.next;
      } while (H !== null && H !== t);
      if (k === null ? p = u : k.next = x, !mn(u, e.memoizedState) && (St = !0, X && (a = ui, a !== null)))
        throw a;
      e.memoizedState = u, e.baseState = p, e.baseQueue = k, l.lastRenderedState = u;
    }
    return s === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function pc(e) {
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
  function eg(e, t, a) {
    var l = ke, s = gt(), u = we;
    if (u) {
      if (a === void 0) throw Error(r(407));
      a = a();
    } else a = t();
    var p = !mn(
      (Ze || s).memoizedState,
      a
    );
    if (p && (s.memoizedState = a, St = !0), s = s.queue, bc(ag.bind(null, l, s, e), [
      e
    ]), e = s.getSnapshot !== t || p || xt !== null && (xt.memoizedState.tag & 1) !== 0, gi(
      e ? 9 : 8,
      { destroy: void 0 },
      ng.bind(null, l, s, a, t),
      null
    ), e) {
      if (l.flags |= 2048, tt === null) throw Error(r(349));
      u || (pa & 127) !== 0 || tg(l, t, a);
    }
    return a;
  }
  function tg(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = ke.updateQueue, t === null ? (t = Kr(), ke.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function ng(e, t, a, l) {
    t.value = a, t.getSnapshot = l, lg(t) && ig(e);
  }
  function ag(e, t, a) {
    return a(function() {
      lg(t) && ig(e);
    });
  }
  function lg(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !mn(e, a);
    } catch {
      return !0;
    }
  }
  function ig(e) {
    var t = Cl(e, 2);
    t !== null && un(t, e, 2);
  }
  function vc(e) {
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
  function og(e, t, a, l) {
    return e.baseState = a, hc(
      e,
      Ze,
      typeof l == "function" ? l : va
    );
  }
  function eb(e, t, a, l, s) {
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
      fe.T !== null ? a(!0) : u.isTransition = !1, l(u), a = t.pending, a === null ? (u.next = t.pending = u, rg(t, u)) : (u.next = a.next, t.pending = a.next = u);
    }
  }
  function rg(e, t) {
    var a = t.action, l = t.payload, s = e.state;
    if (t.isTransition) {
      var u = fe.T, p = {};
      p.types = u !== null ? u.types : null, fe.T = p;
      try {
        var x = a(s, l), k = fe.S;
        k !== null && k(p, x), sg(e, t, x);
      } catch (H) {
        yc(e, t, H);
      } finally {
        u !== null && p.types !== null && (u.types = p.types), fe.T = u;
      }
    } else
      try {
        u = a(s, l), sg(e, t, u);
      } catch (H) {
        yc(e, t, H);
      }
  }
  function sg(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        ug(e, t, l);
      },
      function(l) {
        return yc(e, t, l);
      }
    ) : ug(e, t, a);
  }
  function ug(e, t, a) {
    t.status = "fulfilled", t.value = a, cg(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, rg(e, a)));
  }
  function yc(e, t, a) {
    var l = e.pending;
    if (e.pending = null, l !== null) {
      l = l.next;
      do
        t.status = "rejected", t.reason = a, cg(t), t = t.next;
      while (t !== l);
    }
    e.action = null;
  }
  function cg(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function fg(e, t) {
    return t;
  }
  function dg(e, t) {
    if (we) {
      var a = tt.formState;
      if (a !== null) {
        e: {
          var l = ke;
          if (we) {
            if (nt) {
              t: {
                for (var s = nt, u = Tn; s.nodeType !== 8; ) {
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
                nt = kn(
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
      lastRenderedReducer: fg,
      lastRenderedState: t
    }, a.queue = l, a = Og.bind(
      null,
      ke,
      l
    ), l.dispatch = a, l = vc(!1), u = Cc.bind(
      null,
      ke,
      !1,
      l.queue
    ), l = Zt(), s = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, l.queue = s, a = eb.bind(
      null,
      ke,
      s,
      u,
      a
    ), s.dispatch = a, l.memoizedState = e, [t, a, !1];
  }
  function mg(e) {
    var t = gt();
    return gg(t, Ze, e);
  }
  function gg(e, t, a) {
    if (t = hc(
      e,
      t,
      fg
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
      tb.bind(null, s, a),
      null
    )), [l, u, e];
  }
  function tb(e, t) {
    e.action = t;
  }
  function hg(e) {
    var t = gt(), a = Ze;
    if (a !== null)
      return gg(t, a, e);
    gt(), t = t.memoizedState, a = gt();
    var l = a.queue.dispatch;
    return a.memoizedState = e, [t, l, !1];
  }
  function gi(e, t, a, l) {
    return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = ke.updateQueue, t === null && (t = Kr(), ke.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
  }
  function pg() {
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
    Ze !== null && l !== null && uc(l, Ze.memoizedState.deps) ? s.memoizedState = gi(t, u, a, l) : (ke.flags |= e, s.memoizedState = gi(
      1 | t,
      u,
      a,
      l
    ));
  }
  function vg(e, t) {
    Jr(8390656, 8, e, t);
  }
  function bc(e, t) {
    Wr(2048, 8, e, t);
  }
  function nb(e) {
    ke.flags |= 4;
    var t = ke.updateQueue;
    if (t === null)
      t = Kr(), ke.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function yg(e) {
    var t = gt().memoizedState;
    return nb({ ref: t, nextImpl: e }), function() {
      if ((Ge & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function bg(e, t) {
    return Wr(4, 2, e, t);
  }
  function xg(e, t) {
    return Wr(4, 4, e, t);
  }
  function Sg(e, t) {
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
  function _g(e, t, a) {
    a = a != null ? a.concat([e]) : null, Wr(4, 4, Sg.bind(null, t, e), a);
  }
  function xc() {
  }
  function Ag(e, t) {
    var a = gt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    return t !== null && uc(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
  }
  function Cg(e, t) {
    var a = gt();
    t = t === void 0 ? null : t;
    var l = a.memoizedState;
    if (t !== null && uc(t, l[1]))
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
  function Sc(e, t, a) {
    return a === void 0 || (pa & 1073741824) !== 0 && (ze & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = jh(), ke.lanes |= e, Za |= e, a);
  }
  function Eg(e, t, a, l) {
    return mn(a, t) ? a : Ga.current !== null ? (e = Sc(e, a, l), mn(e, t) || (St = !0), e) : (pa & 106) === 0 || (pa & 1073741824) !== 0 && (ze & 261930) === 0 ? (St = !0, e.memoizedState = a) : (e = jh(), ke.lanes |= e, Za |= e, t);
  }
  function Ng(e, t, a, l, s) {
    var u = ve.p;
    ve.p = u !== 0 && 8 > u ? u : 8;
    var p = fe.T, x = {};
    x.types = p !== null ? p.types : null, fe.T = x, Cc(e, !1, t, a);
    try {
      var k = s(), H = fe.S;
      if (H !== null && H(x, k), k !== null && typeof k == "object" && typeof k.then == "function") {
        var X = Zy(
          k,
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
    } catch (J) {
      So(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: J },
        yn()
      );
    } finally {
      ve.p = u, p !== null && x.types !== null && (p.types = x.types), fe.T = p;
    }
  }
  function ab() {
  }
  function _c(e, t, a, l) {
    if (e.tag !== 5) throw Error(r(476));
    var s = Tg(e).queue;
    Ng(
      e,
      s,
      t,
      Ne,
      a === null ? ab : function() {
        return Mg(e), a(l);
      }
    );
  }
  function Tg(e) {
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
  function Mg(e) {
    var t = Tg(e);
    t.next === null && (t = e.alternate.memoizedState), So(
      e,
      t.next.queue,
      {},
      yn()
    );
  }
  function Ac() {
    return Rt(Ri);
  }
  function kg() {
    return gt().memoizedState;
  }
  function Dg() {
    return gt().memoizedState;
  }
  function lb(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = yn();
          e = qa(a);
          var l = Va(t, e, a);
          l !== null && (un(l, t, a), ho(l, t, a)), t = { cache: Zu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function ib(e, t, a) {
    var l = yn();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, es(e) ? wg(t, a) : (a = Pu(e, t, a, l), a !== null && (un(a, e, l), Rg(a, t, l)));
  }
  function Og(e, t, a) {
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
    if (es(e)) wg(t, s);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var p = t.lastRenderedState, x = u(p, a);
          if (s.hasEagerState = !0, s.eagerState = x, mn(x, p))
            return Or(e, t, s, 0), tt === null && Dr(), !1;
        } catch {
        } finally {
        }
      if (a = Pu(e, t, s, l), a !== null)
        return un(a, e, l), Rg(a, t, l), !0;
    }
    return !1;
  }
  function Cc(e, t, a, l) {
    if (l = {
      lane: 2,
      revertLane: hf(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, es(e)) {
      if (t) throw Error(r(479));
    } else
      t = Pu(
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
  function wg(e, t) {
    di = Xr = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Rg(e, t, a) {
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
  }, jg = {
    readContext: Rt,
    use: Qr,
    useCallback: function(e, t) {
      return Zt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Rt,
    useEffect: vg,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Jr(
        4194308,
        4,
        Sg.bind(null, t, e),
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
      }, l.queue = e, e = e.dispatch = ib.bind(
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
      e = vc(e);
      var t = e.queue, a = Og.bind(null, ke, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: xc,
    useDeferredValue: function(e, t) {
      var a = Zt();
      return Sc(a, e, t);
    },
    useTransition: function() {
      var e = vc(!1);
      return e = Ng.bind(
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
        if (a = t(), tt === null)
          throw Error(r(349));
        (ze & 127) !== 0 || tg(l, t, a);
      }
      s.memoizedState = a;
      var u = { value: a, getSnapshot: t };
      return s.queue = u, vg(ag.bind(null, l, u, e), [
        e
      ]), l.flags |= 2048, gi(
        9,
        { destroy: void 0 },
        ng.bind(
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
      var e = Zt(), t = tt.identifierPrefix;
      if (we) {
        var a = Fn, l = Xn;
        a = (l & ~(1 << 32 - Vt(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Fr++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = Jy++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Ac,
    useFormState: dg,
    useActionState: dg,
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
      return t.queue = a, t = Cc.bind(
        null,
        ke,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: gc,
    useCacheRefresh: function() {
      return Zt().memoizedState = lb.bind(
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
  }, Ug = {
    readContext: Rt,
    use: Qr,
    useCallback: Ag,
    useContext: Rt,
    useEffect: bc,
    useImperativeHandle: _g,
    useInsertionEffect: bg,
    useLayoutEffect: xg,
    useMemo: Cg,
    useReducer: Zr,
    useRef: pg,
    useState: function() {
      return Zr(va);
    },
    useDebugValue: xc,
    useDeferredValue: function(e, t) {
      var a = gt();
      return Eg(
        a,
        Ze.memoizedState,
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
    useSyncExternalStore: eg,
    useId: kg,
    useHostTransitionStatus: Ac,
    useFormState: mg,
    useActionState: mg,
    useOptimistic: function(e, t) {
      var a = gt();
      return og(a, Ze, e, t);
    },
    useMemoCache: gc,
    useCacheRefresh: Dg,
    useEffectEvent: yg
  }, ob = {
    readContext: Rt,
    use: Qr,
    useCallback: Ag,
    useContext: Rt,
    useEffect: bc,
    useImperativeHandle: _g,
    useInsertionEffect: bg,
    useLayoutEffect: xg,
    useMemo: Cg,
    useReducer: pc,
    useRef: pg,
    useState: function() {
      return pc(va);
    },
    useDebugValue: xc,
    useDeferredValue: function(e, t) {
      var a = gt();
      return Ze === null ? Sc(a, e, t) : Eg(
        a,
        Ze.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = pc(va)[0], t = gt().memoizedState;
      return [
        typeof e == "boolean" ? e : xo(e),
        t
      ];
    },
    useSyncExternalStore: eg,
    useId: kg,
    useHostTransitionStatus: Ac,
    useFormState: hg,
    useActionState: hg,
    useOptimistic: function(e, t) {
      var a = gt();
      return Ze !== null ? og(a, Ze, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: gc,
    useCacheRefresh: Dg,
    useEffectEvent: yg
  };
  function Ec(e, t, a, l) {
    t = e.memoizedState, a = a(l, t), a = a == null ? t : D({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var Nc = {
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
  function zg(e, t, a, l, s, u, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, u, p) : t.prototype && t.prototype.isPureReactComponent ? !oo(a, l) || !oo(s, u) : !0;
  }
  function $g(e, t, a, l) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && Nc.enqueueReplaceState(t, t.state, null);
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
  function Lg(e) {
    kr(e);
  }
  function Bg(e) {
    console.error(e);
  }
  function Hg(e) {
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
  function Ig(e, t, a) {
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
  function Tc(e, t, a) {
    return a = qa(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      ns(e, t);
    }, a;
  }
  function Pg(e) {
    return e = qa(e), e.tag = 3, e;
  }
  function qg(e, t, a, l) {
    var s = a.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var u = l.value;
      e.payload = function() {
        return s(u);
      }, e.callback = function() {
        Ig(t, a, l);
      };
    }
    var p = a.stateNode;
    p !== null && typeof p.componentDidCatch == "function" && (e.callback = function() {
      Ig(t, a, l), typeof s != "function" && (Ja === null ? Ja = /* @__PURE__ */ new Set([this]) : Ja.add(this));
      var x = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: x !== null ? x : ""
      });
    });
  }
  function rb(e, t, a, l, s) {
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
            return Xt === null ? As() : a.alternate === null && dt === 0 && (dt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = s, l === Pr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), df(e, l, s)), !1;
          case 22:
            return a.flags |= 65536, l === Pr ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), df(e, l, s)), !1;
        }
        throw Error(r(435, a.tag));
      }
      return df(e, l, s), As(), !1;
    }
    if (we)
      return t = jt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = s, l !== Xu && (e = Error(r(422), { cause: l }), uo(Cn(e, a)))) : (l !== Xu && (t = Error(r(423), {
        cause: l
      }), uo(
        Cn(t, a)
      )), e = e.current.alternate, e.flags |= 65536, s &= -s, e.lanes |= s, l = Cn(l, a), s = Tc(
        e.stateNode,
        l,
        s
      ), ac(e, s), dt !== 4 && (dt = 2)), !1;
    var u = Error(r(520), { cause: l });
    if (u = Cn(u, a), ko === null ? ko = [u] : ko.push(u), dt !== 4 && (dt = 2), t === null) return !0;
    l = Cn(l, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = s & -s, a.lanes |= e, e = Tc(a.stateNode, l, e), ac(a, e), !1;
        case 1:
          if (t = a.type, u = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Ja === null || !Ja.has(u))))
            return a.flags |= 65536, s &= -s, a.lanes |= s, s = Pg(s), qg(
              s,
              e,
              a,
              l
            ), ac(a, s), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Mc = Error(r(461)), St = !1;
  function Tt(e, t, a, l) {
    t.child = e === null ? Xm(t, null, a, l) : jl(
      t,
      e.child,
      a,
      l
    );
  }
  function Vg(e, t, a, l, s) {
    a = a.render;
    var u = t.ref;
    if ("ref" in l) {
      var p = {};
      for (var x in l)
        x !== "ref" && (p[x] = l[x]);
    } else p = l;
    return kl(t), l = cc(
      e,
      t,
      a,
      p,
      u,
      s
    ), x = fc(), e !== null && !St ? (dc(e, t, s), ya(e, t, s)) : (we && x && Ur(t), t.flags |= 1, Tt(e, t, l, s), t.child);
  }
  function Gg(e, t, a, l, s) {
    if (e === null) {
      var u = a.type;
      return typeof u == "function" && !qu(u) && u.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = u, Yg(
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
    if (u = e.child, !zc(e, s)) {
      var p = u.memoizedProps;
      if (a = a.compare, a = a !== null ? a : oo, a(p, l) && e.ref === t.ref)
        return ya(e, t, s);
    }
    return t.flags |= 1, e = da(u, l), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Yg(e, t, a, l, s) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (oo(u, l) && e.ref === t.ref)
        if (St = !1, t.pendingProps = l = u, zc(e, s))
          (e.flags & 131072) !== 0 && (St = !0);
        else
          return t.lanes = e.lanes, ya(e, t, s);
    }
    return kc(
      e,
      t,
      a,
      l,
      s
    );
  }
  function Xg(e, t, a, l) {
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
        return Fg(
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
        ), u !== null ? Qm(t, u) : ic(), Zm(t);
      else
        return l = t.lanes = 536870912, Fg(
          e,
          t,
          u !== null ? u.baseLanes | a : a,
          a,
          l
        );
    } else
      u !== null ? (Hr(t, u.cachePool), Qm(t, u), Xa(), t.memoizedState = null) : (e !== null && Hr(t, null), ic(), Xa());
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
  function Fg(e, t, a, l, s) {
    var u = Wu();
    return u = u === null ? null : { parent: bt._currentValue, pool: u }, t.memoizedState = {
      baseLanes: a,
      cachePool: u
    }, e !== null && Hr(t, null), ic(), Zm(t), e !== null && Ml(e, t, l, !0), t.childLanes = s, null;
  }
  function as(e, t) {
    return t = ls(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Kg(e, t, a) {
    return jl(t, e.child, null, a), e = as(t, t.pendingProps), e.flags |= 2, gn(t), t.memoizedState = null, e;
  }
  function sb(e, t, a) {
    var l = t.pendingProps, s = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (we) {
        if (l.mode === "hidden")
          return e = as(t, l), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, _o(null, e);
        if (rc(t), (e = nt) ? (e = Sp(
          e,
          Tn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: $a !== null ? { id: Xn, overflow: Fn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = wm(e), a.return = t, t.child = a, Mt = t, nt = null)) : e = null, e === null) throw Ba(t);
        return t.lanes = 536870912, null;
      }
      return as(t, l);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var p = u.dehydrated;
      if (rc(t), s)
        if (t.flags & 256)
          t.flags &= -257, t = Kg(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (St || Ml(e, t, a, !1), s = (a & e.childLanes) !== 0, St || s) {
        if (Ga.current === null) {
          if (l = tt, l !== null && (p = Ue(l, a), p !== 0 && p !== u.retryLane))
            throw u.retryLane = p, Cl(e, p), un(l, e, p), Mc;
          As();
        }
        t = Kg(
          e,
          t,
          a
        );
      } else
        e = u.treeContext, nt = kn(p.nextSibling), Mt = t, we = !0, La = null, Tn = !1, e !== null && Um(t, e), t = as(t, l), t.flags |= 134221824;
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
  function kc(e, t, a, l, s) {
    return kl(t), a = cc(
      e,
      t,
      a,
      l,
      void 0,
      s
    ), l = fc(), e !== null && !St ? (dc(e, t, s), ya(e, t, s)) : (we && l && Ur(t), t.flags |= 1, Tt(e, t, a, s), t.child);
  }
  function Qg(e, t, a, l, s, u) {
    return kl(t), t.updateQueue = null, a = Wm(
      t,
      l,
      a,
      s
    ), Jm(e), l = fc(), e !== null && !St ? (dc(e, t, u), ya(e, t, u)) : (we && l && Ur(t), t.flags |= 1, Tt(e, t, a, u), t.child);
  }
  function Zg(e, t, a, l, s) {
    if (kl(t), t.stateNode === null) {
      var u = ii, p = a.contextType;
      typeof p == "object" && p !== null && (u = Rt(p)), u = new a(l, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Nc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = l, u.state = t.memoizedState, u.refs = {}, tc(t), p = a.contextType, u.context = typeof p == "object" && p !== null ? Rt(p) : ii, u.state = t.memoizedState, p = a.getDerivedStateFromProps, typeof p == "function" && (Ec(
        t,
        a,
        p,
        l
      ), u.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (p = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), p !== u.state && Nc.enqueueReplaceState(u, u.state, null), vo(t, l, u, s), po(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !0;
    } else if (e === null) {
      u = t.stateNode;
      var x = t.memoizedProps, k = zl(a, x);
      u.props = k;
      var H = u.context, X = a.contextType;
      p = ii, typeof X == "object" && X !== null && (p = Rt(X));
      var J = a.getDerivedStateFromProps;
      X = typeof J == "function" || typeof u.getSnapshotBeforeUpdate == "function", x = t.pendingProps !== x, X || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (x || H !== p) && $g(
        t,
        u,
        l,
        p
      ), Pa = !1;
      var L = t.memoizedState;
      u.state = L, vo(t, l, u, s), po(), H = t.memoizedState, x || L !== H || Pa ? (typeof J == "function" && (Ec(
        t,
        a,
        J,
        l
      ), H = t.memoizedState), (k = Pa || zg(
        t,
        a,
        k,
        l,
        L,
        H,
        p
      )) ? (X || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = H), u.props = l, u.state = H, u.context = p, l = k) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), l = !1);
    } else {
      u = t.stateNode, nc(e, t), p = t.memoizedProps, X = zl(a, p), u.props = X, J = t.pendingProps, L = u.context, H = a.contextType, k = ii, typeof H == "object" && H !== null && (k = Rt(H)), x = a.getDerivedStateFromProps, (H = typeof x == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (p !== J || L !== k) && $g(
        t,
        u,
        l,
        k
      ), Pa = !1, L = t.memoizedState, u.state = L, vo(t, l, u, s), po();
      var V = t.memoizedState;
      p !== J || L !== V || Pa || e !== null && e.dependencies !== null && Lr(e.dependencies) ? (typeof x == "function" && (Ec(
        t,
        a,
        x,
        l
      ), V = t.memoizedState), (X = Pa || zg(
        t,
        a,
        X,
        l,
        L,
        V,
        k
      ) || e !== null && e.dependencies !== null && Lr(e.dependencies)) ? (H || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, V, k), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        V,
        k
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || p === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = V), u.props = l, u.state = V, u.context = k, l = X) : (typeof u.componentDidUpdate != "function" || p === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), l = !1);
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
  function Jg(e, t, a, l) {
    return Nl(), t.flags |= 256, Tt(e, t, a, l), t.child;
  }
  var Dc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Oc(e) {
    return { baseLanes: e, cachePool: Im() };
  }
  function wc(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= vn), e;
  }
  function Wg(e, t, a) {
    var l = t.pendingProps, s = !1, u = (t.flags & 128) !== 0, p;
    if ((p = u) || (p = e !== null && e.memoizedState === null ? !1 : (Ut.current & 2) !== 0), p && (s = !0, t.flags &= -129), p = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (we) {
        if (s ? Ya(t) : Xa(), (e = nt) ? (e = Sp(
          e,
          Tn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: $a !== null ? { id: Xn, overflow: Fn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = wm(e), a.return = t, t.child = a, Mt = t, nt = null)) : e = null, e === null) throw Ba(t);
        return wf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, s ? (Xa(), s = t.mode, u = ls(
        { mode: "hidden", children: u },
        s
      ), l = El(
        l,
        s,
        a,
        null
      ), u.return = t, l.return = t, u.sibling = l, t.child = u, l = t.child, l.memoizedState = Oc(a), l.childLanes = wc(
        e,
        p,
        a
      ), t.memoizedState = Dc, _o(null, l)) : (Ya(t), Rc(t, u));
    }
    var x = e.memoizedState;
    if (x !== null) {
      var k = x.dehydrated;
      if (k !== null)
        return ub(
          e,
          t,
          u,
          p,
          l,
          k,
          x,
          a
        );
    }
    return s ? (Xa(), s = l.fallback, u = t.mode, x = e.child, k = x.sibling, l = da(x, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = x.subtreeFlags & 1206910976, k !== null ? s = da(k, s) : (s = El(
      s,
      u,
      a,
      null
    ), s.flags |= 2), s.return = t, l.return = t, l.sibling = s, t.child = l, _o(null, l), l = t.child, s = e.child.memoizedState, s === null ? s = Oc(a) : (u = s.cachePool, u !== null ? (x = bt._currentValue, u = u.parent !== x ? { parent: x, pool: x } : u) : u = Im(), s = {
      baseLanes: s.baseLanes | a,
      cachePool: u
    }), l.memoizedState = s, l.childLanes = wc(
      e,
      p,
      a
    ), t.memoizedState = Dc, _o(e.child, l)) : (Ya(t), a = e.child, e = a.sibling, a = da(a, {
      mode: "visible",
      children: l.children
    }), a.return = t, a.sibling = null, e !== null && (p = t.deletions, p === null ? (t.deletions = [e], t.flags |= 16) : p.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function Rc(e, t) {
    return t = ls(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function ls(e, t) {
    return e = ln(22, e, null, t), e.lanes = 0, e;
  }
  function is(e, t, a) {
    return jl(t, e.child, null, a), e = Rc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function ub(e, t, a, l, s, u, p, x) {
    if (a)
      return t.flags & 256 ? (Ya(t), t.flags &= -257, is(
        e,
        t,
        x
      )) : t.memoizedState !== null ? (Xa(), t.child = e.child, t.flags |= 128, null) : (Xa(), u = s.fallback, p = t.mode, s = ls(
        { mode: "visible", children: s.children },
        p
      ), u = El(
        u,
        p,
        x,
        null
      ), u.flags |= 2, s.return = t, u.return = t, s.sibling = u, t.child = s, jl(t, e.child, null, x), s = t.child, s.memoizedState = Oc(x), s.childLanes = wc(
        e,
        l,
        x
      ), t.memoizedState = Dc, _o(null, s));
    if (Ya(t), wf(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var k = l.dgst;
      return l = k, l !== "" && (s = Error(r(419)), s.stack = "", s.digest = l, uo({ value: s, source: null, stack: null })), is(
        e,
        t,
        x
      );
    }
    if (St || Ml(e, t, x, !1), l = (x & e.childLanes) !== 0, St || l) {
      if (Ga.current !== null)
        return is(
          e,
          t,
          x
        );
      if (l = tt, l !== null && (s = Ue(
        l,
        x
      ), s !== 0 && s !== p.retryLane))
        throw p.retryLane = s, Cl(e, s), un(l, e, s), Mc;
      return Of(u) || As(), is(
        e,
        t,
        x
      );
    }
    return Of(u) ? (t.flags |= 192, t.child = e.child, null) : (e = p.treeContext, nt = kn(u.nextSibling), Mt = t, we = !0, La = null, Tn = !1, e !== null && Um(t, e), t = Rc(
      t,
      s.children
    ), t.flags |= 134221824, t);
  }
  function eh(e, t, a) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), $r(e.return, t, a);
  }
  function th(e) {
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
  function jc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var a = t.sibling;
      t.sibling = e.child, e.child = t, t = a;
    }
  }
  function Uc(e, t, a) {
    var l = t.pendingProps, s = l.revealOrder, u = l.tail;
    l = l.children;
    var p = Ut.current;
    if (t.flags & 128)
      return yo(t, p), null;
    var x = (p & 2) !== 0;
    if (x ? (p = p & 1 | 2, t.flags |= 128) : p &= 1, yo(t, p), s === "backwards" && e !== null ? (jc(e), Tt(e, t, l, a), jc(e)) : Tt(e, t, l, a), l = we ? so : 0, !x && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && eh(e, a, t);
        else if (e.tag === 19)
          eh(e, a, t);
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
        a = th(t.child), a === null ? (s = t.child, t.child = null) : (s = a.sibling, a.sibling = null, jc(t)), os(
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
        a = th(t.child), a === null ? (s = t.child, t.child = null) : (s = a.sibling, a.sibling = null), os(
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
  function nh(e, t, a) {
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
  function zc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Lr(e)));
  }
  function cb(e, t, a) {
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
          return t.flags |= 128, rc(t), null;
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
          return l || (a & s) !== 0 ? Wg(e, t, a) : (Ya(t), e = ya(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        }
        Ya(t);
        break;
      case 19:
        if (t.flags & 128)
          return Uc(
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
            return Uc(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), yo(t, Ut.current), l) break;
        return null;
      case 22:
        return t.lanes = 0, Xg(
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
  function ah(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        St = !0;
      else {
        if (!zc(e, a) && (t.flags & 128) === 0)
          return St = !1, cb(
            e,
            t,
            a
          );
        St = (e.flags & 131072) !== 0;
      }
    else
      St = !1, we && (t.flags & 1048576) !== 0 && jm(t, so, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var l = t.pendingProps;
          if (e = wl(t.elementType), t.type = e, typeof e == "function")
            qu(e) ? (l = zl(e, l), t.tag = 1, t = Zg(
              null,
              t,
              e,
              l,
              a
            )) : (t.tag = 0, t = kc(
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
                t.tag = 11, t = Vg(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (s === oe) {
                t.tag = 14, t = Gg(
                  null,
                  t,
                  e,
                  l,
                  a
                );
                break e;
              } else if (s === te) {
                t.tag = 10, t.type = e, t = nh(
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
        return kc(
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
        ), Zg(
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
          s = u.element, nc(e, t), vo(t, l, null, a);
          var p = t.memoizedState;
          if (l = p.cache, Ha(t, bt, l), l !== u.cache && Qu(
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
              t = Jg(
                e,
                t,
                l,
                a
              );
              break e;
            } else if (l !== s) {
              s = Cn(
                Error(r(424)),
                t
              ), uo(s), t = Jg(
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
              for (nt = kn(e.firstChild), Mt = t, we = !0, La = null, Tn = !0, a = Xm(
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
        return hi(e, t), e === null ? (a = Mp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : we || (t.stateNode = rp(
          t.type,
          t.pendingProps,
          Ft.current,
          t
        )) : t.memoizedState = Mp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return nn(t), e === null && we && (l = t.stateNode = Cp(
          t.type,
          t.pendingProps,
          Ft.current
        ), Mt = t, Tn = !0, s = nt, tl(t.type) ? (Rf = s, nt = kn(l.firstChild)) : nt = s), Tt(
          e,
          t,
          t.pendingProps.children,
          a
        ), hi(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && we && ((s = l = nt) && (l = lx(
          l,
          t.type,
          t.pendingProps,
          Tn
        ), l !== null ? (t.stateNode = l, Mt = t, nt = kn(l.firstChild), Tn = !1, s = !0) : s = !1), s || Ba(t)), nn(t), s = t.type, u = t.pendingProps, p = e !== null ? e.memoizedProps : null, l = u.children, Cf(s, u) ? l = null : p !== null && Cf(s, p) && (t.flags |= 32), t.memoizedState !== null && (s = cc(
          e,
          t,
          Wy,
          null,
          null,
          a
        ), Ri._currentValue = s), hi(e, t), Tt(e, t, l, a), t.child;
      case 6:
        return e === null && we && ((e = a = nt) && (a = ix(
          a,
          t.pendingProps,
          Tn
        ), a !== null ? (t.stateNode = a, Mt = t, nt = null, e = !0) : e = !1), e || Ba(t)), null;
      case 13:
        return Wg(e, t, a);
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
        return Vg(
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
        return nh(e, t, a);
      case 9:
        return s = t.type._context, l = t.pendingProps.children, kl(t), s = Rt(s), l = l(s), t.flags |= 1, Tt(e, t, l, a), t.child;
      case 14:
        return Gg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Yg(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return Uc(e, t, a);
      case 31:
        return sb(e, t, a);
      case 22:
        return Xg(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return kl(t), l = Rt(bt), e === null ? (s = Wu(), s === null && (s = tt, u = Zu(), s.pooledCache = u, u.refCount++, u !== null && (s.pooledCacheLanes |= a), s = u), t.memoizedState = { parent: l, cache: s }, tc(t), Ha(t, bt, s)) : ((e.lanes & a) !== 0 && (nc(e, t), vo(t, null, null, a), po()), s = e.memoizedState, u = t.memoizedState, s.parent !== l ? (s = { parent: l, cache: l }, t.memoizedState = s, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = s), Ha(t, bt, l)) : (l = u.cache, Ha(t, bt, l), l !== s.cache && Qu(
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
  function $c(e, t, a, l, s) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = a === null ? wp(t, l) : wp(t, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), u) {
      if (e.flags |= 16777216, (s & 335544128) === s)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Lh()) e.flags |= 8192;
        else
          throw Rl = Pr, ec;
    } else e.flags &= -16777217;
  }
  function lh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Rp(t))
      if (Lh()) e.flags |= 8192;
      else
        throw Rl = Pr, ec;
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
  function at(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
    if (t)
      for (var s = e.child; s !== null; )
        a |= s.lanes | s.childLanes, l |= s.subtreeFlags & 1206910976, l |= s.flags & 1206910976, s.return = e, s = s.sibling;
    else
      for (s = e.child; s !== null; )
        a |= s.lanes | s.childLanes, l |= s.subtreeFlags, l |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= l, e.childLanes = a, t;
  }
  function fb(e, t, a) {
    var l = t.pendingProps;
    switch (Yu(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return at(t), null;
      case 1:
        return at(t), null;
      case 3:
        return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), ha(bt), Ae(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (si(t) ? ba(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Fu())), at(t), null;
      case 26:
        var s = t.type, u = t.memoizedState;
        return e === null ? (ba(t), u !== null ? (at(t), lh(t, u)) : (at(t), $c(
          t,
          s,
          null,
          l,
          a
        ))) : u ? u !== e.memoizedState ? (ba(t), at(t), lh(t, u)) : (at(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && ba(t), at(t), $c(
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
            return at(t), t.subtreeFlags &= -33554433, null;
          }
          e = pt.current, si(t) ? zm(t) : (e = Cp(s, l, a), t.stateNode = e, ba(t));
        }
        return at(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (_e(t), s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== l && ba(t);
        else {
          if (!l) {
            if (t.stateNode === null)
              throw Error(r(166));
            return at(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = pt.current, si(t))
            zm(t);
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
            u[et] = t, u[Gt] = l;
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
        return at(t), t.subtreeFlags &= -33554433, $c(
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
            e[et] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || ap(e.nodeValue, a)), e || Ba(t, !0);
          } else
            e = jo(e).createTextNode(
              l
            ), e[et] = t, t.stateNode = e;
        }
        return at(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (l = si(t), a !== null) {
            if (e === null) {
              if (!l) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[et] = t;
            } else
              Nl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            at(t), e = !1;
          } else
            a = Fu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (gn(t), t) : (gn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return at(t), null;
      case 13:
        if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (s = si(t), l !== null && l.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(r(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(r(317));
              s[et] = t;
            } else
              Nl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            at(t), s = !1;
          } else
            s = Fu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return t.flags & 256 ? (gn(t), t) : (gn(t), null);
        }
        return gn(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, s = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (s = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== s && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), rs(t, t.updateQueue), at(t), null);
      case 4:
        return Ae(), e === null && bf(t.stateNode.containerInfo), t.flags |= 67108864, at(t), null;
      case 10:
        return ha(t.type), at(t), null;
      case 19:
        if (sc(t), l = t.memoizedState, l === null) return at(t), null;
        if (s = (t.flags & 128) !== 0, u = l.rendering, u === null)
          if (s) Ao(l, !1);
          else {
            if (dt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Yr(e), u !== null) {
                  for (t.flags |= 128, Ao(l, !1), e = u.updateQueue, t.updateQueue = e, rs(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Om(a, e), a = a.sibling;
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
                return at(t), null;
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
        return at(t), null;
      case 22:
      case 23:
        return gn(t), oc(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (at(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : at(t), a = t.updateQueue, a !== null && rs(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && He(Ol), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ha(bt), at(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, at(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function db(e, t) {
    switch (Yu(t), t.tag) {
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
        return sc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ae(), null;
      case 10:
        return ha(t.type), null;
      case 22:
      case 23:
        return gn(t), oc(), e !== null && He(Ol), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return ha(bt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ih(e, t) {
    switch (Yu(t), t.tag) {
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
        sc(t);
        break;
      case 10:
        ha(t.type);
        break;
      case 22:
      case 23:
        gn(t), oc(), e !== null && He(Ol);
        break;
      case 24:
        ha(bt);
    }
  }
  function Co(e, t) {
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
    } catch (x) {
      Ke(t, t.return, x);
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
            var p = l.inst, x = p.destroy;
            if (x !== void 0) {
              p.destroy = void 0, s = t;
              var k = a, H = x;
              try {
                H();
              } catch (X) {
                Ke(
                  s,
                  k,
                  X
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (X) {
      Ke(t, t.return, X);
    }
  }
  function oh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Km(t, a);
      } catch (l) {
        Ke(e, e.return, l);
      }
    }
  }
  function rh(e, t, a) {
    a.props = zl(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Ke(e, t, l);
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
            (s.ref === null || s.ref.name !== u) && (s.ref = gp(u)), l = s.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var p = new bn(e);
              y(
                e.child,
                !1,
                nx,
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
    } catch (x) {
      Ke(e, t, x);
    }
  }
  function zt(e, t) {
    var a = e.ref, l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (s) {
          Ke(e, t, s);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (s) {
          Ke(e, t, s);
        }
      else a.current = null;
  }
  function ss(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var a = 0; a < t.length; a++)
        xp(
          e.stateNode,
          t[a]
        );
  }
  function sh(e) {
    for (var t = e.return; t !== null && (Bc(t) && xp(e.stateNode, t.stateNode), !Lc(t)); )
      t = t.return;
  }
  function Eo(e) {
    for (var t = e.return; t !== null && (Bc(t) && ax(e.stateNode, t.stateNode), !Lc(t)); )
      t = t.return;
  }
  function Lc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Bc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Hc(e) {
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
      Ke(e, e.return, s);
    }
  }
  function Ic(e, t, a) {
    try {
      var l = e.stateNode;
      Lb(l, e.type, a, t), l[Gt] = t;
    } catch (s) {
      Ke(e, e.return, s);
    }
  }
  function uh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && tl(e.type) || e.tag === 4;
  }
  function Pc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || uh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && tl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function qc(e, t, a, l) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(s, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(s), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Yn)), ss(e, l), qe = !0;
    else if (s !== 4 && (s === 27 && (ss(e, l), l = null, tl(e.type) && (a = e.stateNode, t = null)), e = e.child, e !== null))
      for (qc(
        e,
        t,
        a,
        l
      ), e = e.sibling; e !== null; )
        qc(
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
  function ch(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var l = e.type, s = t.attributes; s.length; )
        t.removeAttributeNode(s[0]);
      $t(t, l, a), t[et] = e, t[Gt] = a;
    } catch (u) {
      Ke(e, e.return, u);
    }
  }
  var cs = !1, hn = null;
  function fh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (cs = !0);
  }
  var Qn = null;
  function dh() {
    var e = Qn;
    return Qn = null, e;
  }
  var on = 0;
  function pi(e, t, a, l, s) {
    return on = 0, mh(
      e.child,
      t,
      a,
      l,
      s
    );
  }
  function mh(e, t, a, l, s) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var p = e.stateNode;
        if (l !== null) {
          var x = Tf(p);
          l.push(x), x.view && (u = !0);
        } else
          u || Tf(p).view && (u = !0);
        cs = !0, dp(
          p,
          on === 0 ? t : t + "_" + on,
          a
        ), on++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && s || mh(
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
      e.tag === 5 ? mp(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Zn(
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
  function Vc(e, t) {
    if (e.tag === 30) {
      var a = e.stateNode, l = e.memoizedProps, s = ca(l, a), u = fa(
        l.default,
        a.paired ? l.share : l.enter
      );
      u !== "none" ? pi(e, s, u, null, !1) ? (fs(e), a.paired || t || Ci(e, l.onEnter)) : Zn(e.child, !1) : fs(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Vc(e, t), e = e.sibling;
    else fs(e);
  }
  function Gc(e) {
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
                  ) ? (u = e.stateNode, s.paired = u, u.paired = s, Ci(e, a.onShare)) : Zn(e.child, !1)), t.delete(l), t.size === 0) break;
                }
              }
            }
            Gc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Yc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, a = ca(t, e.stateNode), l = hn !== null ? hn.get(a) : void 0, s = fa(
        t.default,
        l !== void 0 ? t.share : t.exit
      );
      s !== "none" && (pi(e, a, s, null, !1) ? l !== void 0 ? (s = e.stateNode, l.paired = s, s.paired = l, hn.delete(a), Ci(e, t.onShare)) : Ci(e, t.onExit) : Zn(e.child, !1)), hn !== null && Gc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Yc(e), e = e.sibling;
    else
      hn !== null && Gc(e);
  }
  function gh(e) {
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
        (e.subtreeFlags & 33554432) !== 0 && gh(e);
      e = e.sibling;
    }
  }
  function Xc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Zn(e.child, !1));
          }
          Xc(e);
        }
        e = e.sibling;
      }
  }
  function ds(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Zn(e.child, !1), Xc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ds(e), e = e.sibling;
    else Xc(e);
  }
  function hh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Zn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && hh(e), e = e.sibling;
  }
  function Fc(e, t, a, l, s, u, p) {
    for (var x = !1; t !== null; ) {
      if (t.tag === 5) {
        var k = t.stateNode;
        if (u !== null && on < u.length) {
          var H = u[on], X = Tf(k);
          (H.view || X.view) && (x = !0);
          var J;
          if (J = (e.flags & 4) === 0)
            if (X.clip) J = !0;
            else {
              J = H.rect;
              var L = X.rect;
              J = J.y !== L.y || J.x !== L.x || J.height !== L.height || J.width !== L.width;
            }
          J && (e.flags |= 4), X.abs ? X = !H.abs : (H = H.rect, X = X.rect, X = H.height !== X.height || H.width !== X.width), X && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && dp(
          k,
          on === 0 ? a : a + "_" + on,
          s
        ), x && (e.flags & 4) !== 0 || (Qn === null && (Qn = []), Qn.push(
          k,
          on === 0 ? l : l + "_" + on,
          t.memoizedProps
        )), on++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && p ? e.flags |= t.flags & 32 : Fc(
        e,
        t.child,
        a,
        l,
        s,
        u,
        p
      ) && (x = !0));
      t = t.sibling;
    }
    return x;
  }
  function ph(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var a = e.memoizedProps, l = e.stateNode, s = ca(a, l), u = fa(a.default, a.update), p;
        p = e.memoizedState, e.memoizedState = null, l = e;
        var x = e.child;
        on = 0, s = Fc(
          l,
          x,
          s,
          s,
          u,
          p,
          !1
        ), (e.flags & 4) !== 0 && s && Ci(e, a.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && ph(e);
      e = e.sibling;
    }
  }
  var kt = !1, Xe = !1, Jn = !1, Kc = !1, vh = typeof WeakSet == "function" ? WeakSet : Set, Dt = null, Wn = !1, No = !1, ms = !1, Qc = !1;
  function mb(e, t, a) {
    if (e = e.containerInfo, _f = ji, e = Sm(e), zu(e)) {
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
            var x = 0, k = -1, H = -1, X = 0, J = 0, L = e, V = null;
            t: for (; ; ) {
              for (var ge; L !== l || u !== 0 && L.nodeType !== 3 || (k = x + u), L !== p || s !== 0 && L.nodeType !== 3 || (H = x + s), L.nodeType === 3 && (x += L.nodeValue.length), (ge = L.firstChild) !== null; )
                V = L, L = ge;
              for (; ; ) {
                if (L === e) break t;
                if (V === l && ++X === u && (k = x), V === p && ++J === s && (H = x), (ge = L.nextSibling) !== null) break;
                L = V, V = L.parentNode;
              }
              L = ge;
            }
            l = k === -1 || H === -1 ? null : { start: k, end: H };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Af = { focusedElem: e, selectionRange: l }, ji = !1, a = (a & 335544064) === a, Dt = t, t = a ? 9270 : 1024; Dt !== null; ) {
      if (e = Dt, a && (l = e.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          a && Yc(l[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        a && fh(e), gs(a);
      else {
        if (e.tag === 22) {
          if (l = e.alternate, e.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && Yc(l), gs(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && fh(e), gs(a);
            continue;
          }
        }
        l = e.child, (e.subtreeFlags & t) !== 0 && l !== null ? (l.return = e, Dt = l) : (a && gh(e), gs(a));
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
            } catch (x) {
              Ke(t, t.return, x);
            }
          }
          break;
        case 3:
          if ((s & 1024) !== 0) {
            if (l = t.stateNode.containerInfo, a = l.nodeType, a === 9)
              Df(l);
            else if (a === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Df(l);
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
  function yh(e, t, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        ea(e, a), l & 4 && Co(5, a);
        break;
      case 1:
        if (ea(e, a), l & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (p) {
              Ke(a, a.return, p);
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
              Ke(
                a,
                a.return,
                p
              );
            }
          }
        l & 64 && oh(a), l & 512 && Kn(a, a.return);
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
            Km(e, t);
          } catch (p) {
            Ke(a, a.return, p);
          }
        }
        break;
      case 27:
        t === null && l & 4 && ch(a);
      case 26:
      case 5:
        ea(e, a), t === null && l & 4 && Hc(a), l & 512 && Kn(a, a.return);
        break;
      case 12:
        ea(e, a);
        break;
      case 31:
        ea(e, a), l & 4 && _h(e, a);
        break;
      case 13:
        ea(e, a), l & 4 && Ah(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Eb.bind(
          null,
          a
        ), ox(e, a))));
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
  function Zc(e, t) {
    for (e = e.child; e !== null; )
      bh(e, t), e = e.sibling;
  }
  function bh(e, t) {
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
        } catch (k) {
          Ke(e, e.return, k);
        }
        Jc(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, qe = !0;
        } catch (k) {
          Ke(e, e.return, k);
        }
        break;
      case 18:
        try {
          var x = e.stateNode;
          t ? fp(x, !0) : fp(e.stateNode, !1);
        } catch (k) {
          Ke(e, e.return, k);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Zc(e, t);
        break;
      default:
        Zc(e, t);
    }
  }
  function Jc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var a = e, l = t;
          switch (a.tag) {
            case 4:
              bh(a, l);
              break e;
            case 22:
              a.memoizedState === null && Jc(a, l);
              break e;
            default:
              Jc(a, l);
          }
        }
        e = e.sibling;
      }
  }
  function xh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, xh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && xl(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var rt = null, rn = !1;
  function Rn(e, t, a) {
    for (a = a.child; a !== null; )
      Sh(e, t, a), a = a.sibling;
  }
  function Sh(e, t, a) {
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
        Xe || zt(a, t), Eo(a);
        var l = rt, s = rn;
        tl(a.type) && (rt = a.stateNode, rn = !1), Rn(
          e,
          t,
          a
        ), Ep(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), rt = l, rn = s;
        break;
      case 5:
        Xe || zt(a, t), Eo(a);
      case 6:
        if (a.tag === 6 && Eo(a), l = rt, s = rn, rt = null, Rn(
          e,
          t,
          a
        ), rt = l, rn = s, rt !== null)
          if (rn)
            try {
              (rt.nodeType === 9 ? rt.body : rt.nodeName === "HTML" ? rt.ownerDocument.body : rt).removeChild(a.stateNode), qe = !0;
            } catch (u) {
              Ke(
                a,
                t,
                u
              );
            }
          else
            try {
              rt.removeChild(a.stateNode), qe = !0;
            } catch (u) {
              Ke(
                a,
                t,
                u
              );
            }
        break;
      case 18:
        rt !== null && (rn ? (e = rt, cp(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), Ui(e)) : cp(rt, a.stateNode));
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
        Xe || (zt(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && rh(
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
  function _h(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ui(e);
      } catch (a) {
        Ke(t, t.return, a);
      }
    }
  }
  function Ah(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ui(e);
      } catch (a) {
        Ke(t, t.return, a);
      }
  }
  function gb(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new vh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new vh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function hs(e, t) {
    var a = gb(e);
    t.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var s = Nb.bind(null, e, l);
        l.then(s, s);
      }
    });
  }
  function Jt(e, t, a) {
    var l = t.deletions;
    if (l !== null)
      for (var s = 0; s < l.length; s++) {
        var u = l[s], p = e, x = t, k = x;
        e: for (; k !== null; ) {
          switch (k.tag) {
            case 27:
              if (tl(k.type)) {
                rt = k.stateNode, rn = !1;
                break e;
              }
              break;
            case 5:
              rt = k.stateNode, rn = !1;
              break e;
            case 3:
            case 4:
              rt = k.stateNode.containerInfo, rn = !0;
              break e;
          }
          k = k.return;
        }
        if (rt === null) throw Error(r(160));
        Sh(p, x, u), rt = null, rn = !1, p = u.alternate, p !== null && (p.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Ch(t, e, a), t = t.sibling;
  }
  var jn = null;
  function Ch(e, t, a) {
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
        Jt(t, e, a), Wt(e), s & 4 && (Fa(3, e, e.return), Co(3, e), Fa(5, e, e.return));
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
                  e.stateNode = rp(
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
                        l = s.getElementsByTagName("title")[0], (!l || l[Yt] || l[et] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = s.createElement(t), s.head.insertBefore(
                          l,
                          s.querySelector("head > title")
                        )), $t(l, t, a), l[et] = e, ot(l), t = l;
                        break e;
                      case "link":
                        if (u = Op(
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
                        if (u = Op(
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
                    l[et] = e, ot(l), t = l;
                  }
                  e.stateNode = t;
                }
              else
                kt || $f(u, e.type, e.stateNode);
            else
              e.stateNode = Dp(
                u,
                a,
                e.memoizedProps
              );
          else
            s !== a ? (s === null ? (t = l.stateNode, t === null || Xe || t.parentNode.removeChild(t)) : s.count--, a === null ? kt || $f(u, e.type, e.stateNode) : Dp(u, a, e.memoizedProps)) : a === null && e.stateNode !== null && Ic(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Jt(t, e, a), Wt(e), s & 512 && (Xe || l === null || zt(l, l.return)), l !== null && s & 4 && Ic(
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
            Ke(e, e.return, X);
          }
        }
        s & 4 && e.stateNode != null && (t = e.memoizedProps, Ic(
          e,
          t,
          l !== null ? l.memoizedProps : t
        )), s & 1024 && (Kc = !0);
        break;
      case 6:
        if (Jt(t, e, a), Wt(e), s & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = t, qe = !0;
          } catch (X) {
            Ke(e, e.return, X);
          }
        }
        break;
      case 3:
        if (qe = !1, Ds = null, u = jn, jn = Uo(t.containerInfo), Jt(t, e, a), jn = u, Wt(e), s & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Ui(t.containerInfo);
          } catch (X) {
            Ke(e, e.return, X);
          }
        Kc && (Kc = !1, Eh(e)), qe = !1;
        break;
      case 4:
        s = Jn, Jn = kt, l = Gd(), u = jn, jn = Uo(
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
        var x = kt, k = Xe, H = Jn;
        kt = x || u, Jn = H || u, Xe = k || p, Jt(t, e, a), Xe = k, Jn = H, kt = x, Wt(e), s & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || l === null || p || kt || Xe || (t = p || Xe, a = kt, l = Xe, kt = u || kt, Xe = t, Ka(e, 2), kt = a, Xe = l), !u && Jn || Zc(e, u)), s & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, hs(e, a))));
        break;
      case 19:
        Jt(t, e, a), Wt(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, hs(e, t)));
        break;
      case 30:
        s & 512 && (Xe || l === null || zt(l, l.return)), s = Gd(), u = No, p = (a & 335544064) === a, x = e.memoizedProps, No = p && fa(
          x.default,
          x.update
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
          if (uh(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var s = e.return; s !== null; ) {
          if (Bc(s)) {
            var u = s.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (Lc(s)) break;
          s = s.return;
        }
        var p = l;
        if (a == null) throw Error(r(160));
        switch (a.tag) {
          case 27:
            var x = a.stateNode, k = Pc(e);
            us(
              e,
              k,
              x,
              p
            );
            break;
          case 5:
            var H = a.stateNode;
            a.flags & 32 && (Jl(H, ""), a.flags &= -33);
            var X = Pc(e);
            us(
              e,
              X,
              H,
              p
            );
            break;
          case 3:
          case 4:
            var J = a.stateNode.containerInfo, L = Pc(e);
            qc(
              e,
              L,
              J,
              p
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (V) {
        Ke(e, e.return, V);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Eh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Eh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ji = !0, t.reset(), ji = !1), e = e.sibling;
      }
  }
  function vi(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Nh(t, e), t = t.sibling;
    else ph(t);
  }
  function Nh(e, t) {
    var a = e.alternate;
    if (a === null) Vc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Qc = Wn = !1, dh(), vi(t, e), !Wn && !ms) {
            if (e = Qn, e !== null)
              for (var l = 0; l < e.length; l += 3) {
                a = e[l];
                var s = e[l + 1];
                mp(a, e[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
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
            )), Qc = !0;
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
          e.memoizedState === null && (a.memoizedState !== null ? Vc(e, !1) : vi(t, e));
          break;
        case 30:
          l = Wn, s = dh(), Wn = !1, vi(t, e), Wn && (e.flags |= 4);
          var u = e.memoizedProps, p = e.stateNode;
          t = ca(u, p), p = ca(a.memoizedProps, p);
          var x = fa(u.default, u.update);
          x === "none" ? t = !1 : (u = a.memoizedState, a.memoizedState = null, a = e.child, on = 0, t = Fc(
            e,
            a,
            t,
            p,
            x,
            u,
            !0
          ), on !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ci(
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
        yh(e, t.alternate, t), t = t.sibling;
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
          typeof s.componentWillUnmount == "function" && rh(
            a,
            a.return,
            s
          ), Ka(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && Ep(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          zt(a, a.return), a.tag !== 5 && a.tag !== 27 || Eo(a), Ka(
            a,
            l
          );
          break;
        case 6:
          Eo(a);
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
      var l = t.alternate, s = e, u = t, p = u.flags, x = (a & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Un(
            s,
            u,
            a
          ), Co(4, u);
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
              Ke(l, l.return, X);
            }
          if (l = u, s = l.updateQueue, s !== null) {
            var k = l.stateNode;
            try {
              var H = s.shared.hiddenCallbacks;
              if (H !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < H.length; s++)
                  Fm(H[s], k);
            } catch (X) {
              Ke(l, l.return, X);
            }
          }
          x && p & 64 && oh(u), Kn(u, u.return);
          break;
        case 27:
          (a & 2) !== 0 && ch(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || sh(u), Un(
            s,
            u,
            a
          ), x && l === null && p & 4 && Hc(u), Kn(u, u.return);
          break;
        case 6:
          sh(u);
          break;
        case 26:
          k = u.stateNode, u.memoizedState !== null || k === null || kt || $f(
            Uo(k.ownerDocument),
            u.type,
            k
          ), Un(
            s,
            u,
            a
          ), x && l === null && p & 4 && Hc(u), Kn(u, u.return);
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
          ), x && p & 4 && _h(s, u);
          break;
        case 13:
          Un(
            s,
            u,
            a
          ), x && p & 4 && Ah(s, u);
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
  function Wc(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && co(a));
  }
  function ef(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && co(e));
  }
  function Mn(e, t, a, l) {
    var s = (a & 335544064) === a;
    if (t.subtreeFlags & (s ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Th(
          e,
          t,
          a,
          l
        ), t = t.sibling;
    else s && hh(t);
  }
  function Th(e, t, a, l) {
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
        ), u & 2048 && Co(9, t);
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
        ), s && Qc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && co(u)));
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
            var p = t.memoizedProps, x = p.id, k = p.onPostCommit;
            typeof k == "function" && k(
              x,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (H) {
            Ke(t, t.return, H);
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
        p = t.stateNode, x = t.alternate, t.memoizedState !== null ? (s && x !== null && x.memoizedState === null && ds(x), p._visibility & 2 ? Mn(
          e,
          t,
          a,
          l
        ) : To(
          e,
          t
        )) : (s && x !== null && x.memoizedState !== null && ds(t), p._visibility & 2 ? Mn(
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
        ))), u & 2048 && Wc(x, t);
        break;
      case 24:
        Mn(
          e,
          t,
          a,
          l
        ), u & 2048 && ef(t.alternate, t);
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
      var u = e, p = t, x = a, k = l, H = p.flags;
      switch (p.tag) {
        case 0:
        case 11:
        case 15:
          yi(
            u,
            p,
            x,
            k,
            s
          ), Co(8, p);
          break;
        case 23:
          break;
        case 22:
          var X = p.stateNode;
          p.memoizedState !== null ? X._visibility & 2 ? yi(
            u,
            p,
            x,
            k,
            s
          ) : To(
            u,
            p
          ) : (X._visibility |= 2, yi(
            u,
            p,
            x,
            k,
            s
          )), s && H & 2048 && Wc(
            p.alternate,
            p
          );
          break;
        case 24:
          yi(
            u,
            p,
            x,
            k,
            s
          ), s && H & 2048 && ef(p.alternate, p);
          break;
        default:
          yi(
            u,
            p,
            x,
            k,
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
            To(a, l), s & 2048 && Wc(
              l.alternate,
              l
            );
            break;
          case 24:
            To(a, l), s & 2048 && ef(l.alternate, l);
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
        Mh(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function Mh(e, t, a) {
    switch (e.tag) {
      case 26:
        Ll(
          e,
          t,
          a
        ), e.flags & $l && (e.memoizedState !== null ? xx(
          a,
          jn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Up(a, e)));
        break;
      case 5:
        Ll(
          e,
          t,
          a
        ), e.flags & $l && (e = e.stateNode, (t & 335544128) === t && Up(a, e));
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
  function kh(e) {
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
          Dt = l, Oh(
            l,
            e
          );
        }
      kh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Dh(e), e = e.sibling;
  }
  function Dh(e) {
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
          Dt = l, Oh(
            l,
            e
          );
        }
      kh(e);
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
  function Oh(e, t) {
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
          if (xh(l), l === a) {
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
  var hb = {
    getCacheForType: function(e) {
      var t = Rt(bt), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return Rt(bt).controller.signal;
    }
  }, pb = typeof WeakMap == "function" ? WeakMap : Map, Ge = 0, tt = null, Re = null, ze = 0, Fe = 0, pn = null, Qa = !1, bi = !1, tf = !1, xa = 0, dt = 0, Za = 0, Bl = 0, vs = 0, vn = 0, xi = 0, ko = null, sn = null, nf = !1, ys = 0, wh = 0, bs = 1 / 0, xs = null, Ja = null, ut = 0, zn = null, Hl = null, ta = 0, af = 0, lf = null, Rh = null, Si = null, _i = null, Ai = null, Do = 0, Ss = null;
  function yn() {
    return (Ge & 2) !== 0 && ze !== 0 ? ze & -ze : fe.T !== null ? hf() : yt();
  }
  function jh() {
    if (vn === 0)
      if ((ze & 536870912) === 0 || we) {
        var e = wt;
        wt <<= 1, (wt & 3932160) === 0 && (wt = 262144), vn = e;
      } else vn = 536870912;
    return e = jt.current, e !== null && (e.flags |= 32), vn;
  }
  function Ci(e, t) {
    if (t != null) {
      var a = e.stateNode, l = a.ref;
      l === null && (l = a.ref = gp(
        ca(e.memoizedProps, a)
      )), _i === null && (_i = []), _i.push(t.bind(null, l));
    }
  }
  function un(e, t, a) {
    (e === tt && (Fe === 2 || Fe === 9) || e.cancelPendingCommit !== null) && (Ei(e, 0), Wa(
      e,
      ze,
      vn,
      !1
    )), Y(e, a), ((Ge & 2) === 0 || e !== tt) && (e === tt && ((Ge & 2) === 0 && (Bl |= a), dt === 4 && Wa(
      e,
      ze,
      vn,
      !1
    )), na(e));
  }
  function Uh(e, t, a) {
    if ((Ge & 6) !== 0) throw Error(r(327));
    var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Oa(e, t), s = l ? bb(e, t) : rf(e, t, !0), u = l;
    do {
      if (s === 0) {
        bi && !l && Wa(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, u && !vb(a)) {
          s = rf(e, t, !1), u = !1;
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
              var x = e;
              s = ko;
              var k = x.current.memoizedState.isDehydrated;
              if (k && (Ei(x, p).flags |= 256), p = rf(
                x,
                p,
                !1
              ), p !== 2 && p !== 6) {
                if (tf && !k) {
                  x.errorRecoveryDisabledLanes |= u, Bl |= u, s = 4;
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
          Ei(e, 0), Wa(e, t, 0, !0);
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
            ta = t, l.timeoutHandle = Nf(
              zh.bind(
                null,
                l,
                a,
                sn,
                xs,
                nf,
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
          zh(
            l,
            a,
            sn,
            xs,
            nf,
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
  function zh(e, t, a, l, s, u, p, x, k, H, X, J, L, V) {
    e.timeoutHandle = -1;
    var ge = t.subtreeFlags, xe = (u & 335544064) === u;
    if (J = null, (xe || ge & 8192 || (ge & 16785408) === 16785408) && (J = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Yn
    }, hn = null, Mh(
      t,
      u,
      J
    ), xe && (ge = J, xe = e.containerInfo, xe = (xe.nodeType === 9 ? xe : xe.ownerDocument).__reactViewTransition, xe != null && (ge.count++, ge.waitingForViewTransition = !0, ge = Lo.bind(ge), xe.finished.then(ge, ge))), ge = (u & 62914560) === u ? ys - qt() : (u & 4194048) === u ? wh - qt() : 0, ge = Sx(
      J,
      ge
    ), ge !== null)) {
      ta = u, e.cancelPendingCommit = ge(
        Vh.bind(
          null,
          e,
          t,
          u,
          a,
          l,
          s,
          p,
          x,
          k,
          H,
          X,
          J,
          null,
          L,
          V
        )
      ), Wa(e, u, p, !H);
      return;
    }
    Vh(
      e,
      t,
      u,
      a,
      l,
      s,
      p,
      x,
      k,
      H,
      X,
      J
    );
  }
  function vb(e) {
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
  function of() {
    if (Re !== null) {
      if (Fe === 0)
        var e = Re.return;
      else
        e = Re, ga = Tl = null, mc(e), fi = null, go = 0, e = Re;
      for (; e !== null; )
        ih(e.alternate, e), e = e.return;
      Re = null;
    }
  }
  function Ei(e, t) {
    var a = e.timeoutHandle;
    return a !== -1 && (e.timeoutHandle = -1, Ib(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), ta = 0, of(), tt = e, Re = a = da(e.current, null), ze = t, Fe = 0, pn = null, Qa = !1, bi = Oa(e, t), tf = !1, xi = vn = vs = Bl = Za = dt = 0, sn = ko = null, nf = !1, xa = Zi(e, t), Dr(), a;
  }
  function $h(e, t) {
    ke = null, fe.H = ts, t === ci || t === Ir ? (t = Vm(), Fe = 3) : t === ec ? (t = Vm(), Fe = 4) : Fe = t === Mc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, pn = t, Re === null && (dt = 1, ns(
      e,
      Cn(t, e.current)
    ));
  }
  function Lh() {
    var e = jt.current;
    return e === null ? !0 : (ze & 4194048) === ze ? Xt === null : (ze & 62914560) === ze || (ze & 536870912) !== 0 ? e === Xt : !1;
  }
  function Bh() {
    var e = fe.H;
    return fe.H = ts, e === null ? ts : e;
  }
  function Hh() {
    var e = fe.A;
    return fe.A = hb, e;
  }
  function As() {
    dt = 4, Qa || (ze & 4194048) !== ze && jt.current !== null || (bi = !0), (Za & 134217727) === 0 && (Bl & 134217727) === 0 || tt === null || Wa(
      tt,
      ze,
      vn,
      !1
    );
  }
  function rf(e, t, a) {
    var l = Ge;
    Ge |= 2;
    var s = Bh(), u = Hh();
    (tt !== e || ze !== t) && (xs = null, Ei(e, t)), t = !1;
    var p = dt;
    e: do
      try {
        if (Fe !== 0 && Re !== null) {
          var x = Re, k = pn;
          switch (Fe) {
            case 8:
              of(), p = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              jt.current === null && (t = !0);
              var H = Fe;
              if (Fe = 0, pn = null, Ni(e, x, k, H), a && bi) {
                p = 0;
                break e;
              }
              break;
            default:
              H = Fe, Fe = 0, pn = null, Ni(e, x, k, H);
          }
        }
        yb(), p = dt;
        break;
      } catch (X) {
        $h(e, X);
      }
    while (!0);
    return t && e.shellSuspendCounter++, ga = Tl = null, Ge = l, fe.H = s, fe.A = u, Re === null && (tt = null, ze = 0, Dr()), p;
  }
  function yb() {
    for (; Re !== null; ) Ih(Re);
  }
  function bb(e, t) {
    var a = Ge;
    Ge |= 2;
    var l = Bh(), s = Hh();
    tt !== e || ze !== t ? (xs = null, bs = qt() + 500, Ei(e, t)) : bi = Oa(
      e,
      t
    );
    e: do
      try {
        if (Fe !== 0 && Re !== null) {
          t = Re;
          var u = pn;
          t: switch (Fe) {
            case 1:
              Fe = 0, pn = null, Ni(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Pm(u)) {
                Fe = 0, pn = null, Ph(t);
                break;
              }
              t = function() {
                Fe !== 2 && Fe !== 9 || tt !== e || (Fe = 7), na(e);
              }, u.then(t, t);
              break e;
            case 3:
              Fe = 7;
              break e;
            case 4:
              Fe = 5;
              break e;
            case 7:
              Pm(u) ? (Fe = 0, pn = null, Ph(t)) : (Fe = 0, pn = null, Ni(e, t, u, 7));
              break;
            case 5:
              var p = null;
              switch (Re.tag) {
                case 26:
                  p = Re.memoizedState;
                case 5:
                case 27:
                  var x = Re;
                  if (p ? Rp(p) : x.stateNode.complete) {
                    Fe = 0, pn = null;
                    var k = x.sibling;
                    if (k !== null) Re = k;
                    else {
                      var H = x.return;
                      H !== null ? (Re = H, Cs(H)) : Re = null;
                    }
                    break t;
                  }
              }
              Fe = 0, pn = null, Ni(e, t, u, 5);
              break;
            case 6:
              Fe = 0, pn = null, Ni(e, t, u, 6);
              break;
            case 8:
              of(), dt = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        xb();
        break;
      } catch (X) {
        $h(e, X);
      }
    while (!0);
    return ga = Tl = null, fe.H = l, fe.A = s, Ge = a, Re !== null ? 0 : (tt = null, ze = 0, Dr(), dt);
  }
  function xb() {
    for (; Re !== null && !cr(); )
      Ih(Re);
  }
  function Ih(e) {
    var t = ah(e.alternate, e, xa);
    e.memoizedProps = e.pendingProps, t === null ? Cs(e) : Re = t;
  }
  function Ph(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Qg(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ze
        );
        break;
      case 11:
        t = Qg(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ze
        );
        break;
      case 5:
        mc(t);
        var l = t;
        l === Mt && (we ? (zr(l), l.tag === 5 && l.stateNode != null && (nt = l.stateNode)) : (zr(l), we = !0));
      default:
        ih(a, t), t = Re = Om(t, xa), t = ah(a, t, xa);
    }
    e.memoizedProps = e.pendingProps, t === null ? Cs(e) : Re = t;
  }
  function Ni(e, t, a, l) {
    ga = Tl = null, mc(t), fi = null, go = 0;
    var s = t.return;
    try {
      if (rb(
        e,
        s,
        t,
        a,
        ze
      )) {
        dt = 1, ns(
          e,
          Cn(a, e.current)
        ), Re = null;
        return;
      }
    } catch (u) {
      if (s !== null) throw Re = s, u;
      dt = 1, ns(
        e,
        Cn(a, e.current)
      ), Re = null;
      return;
    }
    t.flags & 32768 ? (we || l === 1 ? e = !0 : bi || (ze & 536870912) !== 0 ? e = !1 : (Qa = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = jt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), qh(t, e)) : Cs(t);
  }
  function Cs(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        qh(
          t,
          Qa
        );
        return;
      }
      e = t.return;
      var a = fb(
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
  function qh(e, t) {
    do {
      var a = db(e.alternate, e);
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
  function Vh(e, t, a, l, s, u, p, x, k, H, X, J) {
    e.cancelPendingCommit = null;
    do
      Es();
    while (ut !== 0);
    if ((Ge & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === tt && (Re = tt = null, ze = 0), Hl = t, zn = e, ta = a, lf = s, Rh = l, Sb(
        e,
        t,
        a,
        p,
        x,
        k,
        J
      );
    }
  }
  function Sb(e, t, a, l, s, u, p) {
    var x = t.lanes | t.childLanes;
    if (af = x, x |= Iu, W(
      e,
      a,
      x,
      l,
      s,
      u
    ), _i = null, (a & 335544064) === a ? (Ai = Ky(e), l = 10262) : (Ai = null, l = 10256), (t.subtreeFlags & l) !== 0 || (t.flags & l) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Tb(pl, function() {
      return ff(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), cs = !1, l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
      l = fe.T, fe.T = null, s = ve.p, ve.p = 2, u = Ge, Ge |= 4;
      try {
        mb(e, t, a);
      } finally {
        Ge = u, ve.p = s, fe.T = l;
      }
    }
    ut = 1, cs ? Si = Xb(
      p,
      e.containerInfo,
      Ai,
      sf,
      uf,
      Ab,
      cf,
      ff,
      _b
    ) : (sf(), uf(), cf());
  }
  function _b(e) {
    if (ut !== 0) {
      var t = zn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Ab() {
    ut === 3 && (ut = 0, Nh(Hl, zn), ut = 4);
  }
  function sf() {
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
          No = ms = !1, Ch(t, e, a), a = Af;
          var p = Sm(e.containerInfo), x = a.focusedElem, k = a.selectionRange;
          if (p !== x && x && x.ownerDocument && xm(
            x.ownerDocument.documentElement,
            x
          )) {
            if (k !== null && zu(x)) {
              var H = k.start, X = k.end;
              if (X === void 0 && (X = H), "selectionStart" in x)
                x.selectionStart = H, x.selectionEnd = Math.min(
                  X,
                  x.value.length
                );
              else {
                var J = x.ownerDocument || document, L = J && J.defaultView || window;
                if (L.getSelection) {
                  var V = L.getSelection(), ge = x.textContent.length, xe = Math.min(k.start, ge), De = k.end === void 0 ? xe : Math.min(k.end, ge);
                  !V.extend && xe > De && (p = De, De = xe, xe = p);
                  var B = bm(
                    x,
                    xe
                  ), U = bm(
                    x,
                    De
                  );
                  if (B && U && (V.rangeCount !== 1 || V.anchorNode !== B.node || V.anchorOffset !== B.offset || V.focusNode !== U.node || V.focusOffset !== U.offset)) {
                    var P = J.createRange();
                    P.setStart(B.node, B.offset), V.removeAllRanges(), xe > De ? (V.addRange(P), V.extend(U.node, U.offset)) : (P.setEnd(U.node, U.offset), V.addRange(P));
                  }
                }
              }
            }
            for (J = [], V = x; V = V.parentNode; )
              V.nodeType === 1 && J.push({
                element: V,
                left: V.scrollLeft,
                top: V.scrollTop
              });
            for (typeof x.focus == "function" && x.focus(), x = 0; x < J.length; x++) {
              var Q = J[x];
              Q.element.scrollLeft = Q.left, Q.element.scrollTop = Q.top;
            }
          }
          ji = !!_f, Af = _f = null;
        } finally {
          Ge = u, ve.p = s, fe.T = l;
        }
      }
      e.current = t, ut = 2;
    }
  }
  function uf() {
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
          yh(e, t.alternate, t);
        } finally {
          Ge = s, ve.p = l, fe.T = a;
        }
      }
      ut = 3;
    }
  }
  function cf() {
    if (ut === 4 || ut === 3) {
      ut = 0;
      var e = Si;
      Si = null, fr();
      var t = zn, a = Hl, l = ta, s = Rh, u = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & u) !== 0 || (a.flags & u) !== 0 ? ut = 5 : (ut = 0, Hl = zn = null, Gh(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (Ja = null), Le(l), a = a.stateNode, vt && typeof vt.onCommitFiberRoot == "function")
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
          for (var p = t.onRecoverableError, x = 0; x < s.length; x++) {
            var k = s[x];
            p(k.value, {
              componentStack: k.stack
            });
          }
        } finally {
          fe.T = a, ve.p = u;
        }
      }
      if (s = _i, p = Ai, Ai = null, s !== null && (_i = null, p === null && (p = []), e !== null))
        for (k = 0; k < s.length; k++)
          a = (0, s[k])(
            p
          ), a !== void 0 && e.finished.finally(a);
      (ta & 3) !== 0 && Es(), na(t), u = t.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? t === Ss ? Do++ : (Do = 0, Ss = t) : (Do = 0, Ss = null), Oo(0);
    }
  }
  function Gh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, co(t)));
  }
  function Es() {
    return Si !== null && (Si.skipTransition(), Si = null), sf(), uf(), cf(), ff();
  }
  function ff() {
    if (ut !== 5) return !1;
    var e = zn, t = af;
    af = 0;
    var a = Le(ta), l = fe.T, s = ve.p;
    try {
      ve.p = 32 > a ? 32 : a, fe.T = null, a = lf, lf = null;
      var u = zn, p = ta;
      if (ut = 0, Hl = zn = null, ta = 0, (Ge & 6) !== 0) throw Error(r(331));
      var x = Ge;
      if (Ge |= 4, Dh(u.current), Th(
        u,
        u.current,
        p,
        a
      ), Ge = x, Oo(0, !1), vt && typeof vt.onPostCommitFiberRoot == "function")
        try {
          vt.onPostCommitFiberRoot(vl, u);
        } catch {
        }
      return !0;
    } finally {
      ve.p = s, fe.T = l, Gh(e, t);
    }
  }
  function Yh(e, t, a) {
    t = Cn(a, t), t = Tc(e.stateNode, t, 2), e = Va(e, t, 2), e !== null && (Y(e, 2), na(e));
  }
  function Ke(e, t, a) {
    if (e.tag === 3)
      Yh(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Yh(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Ja === null || !Ja.has(l))) {
            e = Cn(a, e), a = Pg(2), l = Va(t, a, 2), l !== null && (qg(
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
  function df(e, t, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new pb();
      var s = /* @__PURE__ */ new Set();
      l.set(t, s);
    } else
      s = l.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), l.set(t, s));
    s.has(a) || (tf = !0, s.add(a), e = Cb.bind(null, e, t, a), t.then(e, e));
  }
  function Cb(e, t, a) {
    var l = e.pingCache;
    l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, tt === e && (ze & a) === a && ((dt === 4 || dt === 3 && (ze & 62914560) === ze && 300 > qt() - ys) && (Ge & 2) === 0 ? Ei(e, 0) : vs |= a, xi === ze && (xi = 0)), na(e);
  }
  function Xh(e, t) {
    t === 0 && (t = Ji()), e = Cl(e, t), e !== null && (Y(e, t), na(e));
  }
  function Eb(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Xh(e, a);
  }
  function Nb(e, t) {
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
    l !== null && l.delete(t), Xh(e, a);
  }
  function Tb(e, t) {
    return gl(e, t);
  }
  var Ti = null, Mi = null, mf = !1, Ns = !1, gf = !1, el = 0;
  function na(e) {
    e !== Mi && e.next === null && (Mi === null ? Ti = Mi = e : Mi = Mi.next = e), Ns = !0, mf || (mf = !0, kb());
  }
  function Oo(e, t) {
    if (!gf && Ns) {
      gf = !0;
      do
        for (var a = !1, l = Ti; l !== null; ) {
          if (e !== 0) {
            var s = l.pendingLanes;
            if (s === 0) var u = 0;
            else {
              var p = l.suspendedLanes, x = l.pingedLanes;
              u = (1 << 31 - Vt(42 | e) + 1) - 1, u &= s & ~(p & ~x), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (a = !0, Zh(l, u));
          } else
            u = ze, u = Qi(
              l,
              l === tt ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || Oa(l, u) || (a = !0, Zh(l, u));
          l = l.next;
        }
      while (a);
      gf = !1;
    }
  }
  function Mb() {
    Fh();
  }
  function Fh() {
    Ns = mf = !1;
    var e = 0;
    el !== 0 && Hb() && (e = el);
    for (var t = qt(), a = null, l = Ti; l !== null; ) {
      var s = l.next, u = Kh(l, t);
      u === 0 ? (l.next = null, a === null ? Ti = s : a.next = s, s === null && (Mi = a)) : (a = l, (e !== 0 || (u & 3) !== 0) && (Ns = !0)), l = s;
    }
    ut !== 0 && ut !== 5 || Oo(e), el !== 0 && (el = 0);
  }
  function Kh(e, t) {
    for (var a = e.suspendedLanes, l = e.pingedLanes, s = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var p = 31 - Vt(u), x = 1 << p, k = s[p];
      k === -1 ? ((x & a) === 0 || (x & l) !== 0) && (s[p] = vr(x, t)) : k <= t && (e.expiredLanes |= x), u &= ~x;
    }
    if (t = tt, a = ze, a = Qi(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l = e.callbackNode, a === 0 || e === t && (Fe === 2 || Fe === 9) || e.cancelPendingCommit !== null)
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
      return l = Qh.bind(null, e), a = gl(a, l), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return l !== null && l !== null && hl(l), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Qh(e, t) {
    if (ut !== 0 && ut !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if (Es() && e.callbackNode !== a)
      return null;
    var l = ze;
    return l = Qi(
      e,
      e === tt ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), l === 0 ? null : (Uh(e, l, t), Kh(e, qt()), e.callbackNode != null && e.callbackNode === a ? Qh.bind(null, e) : null);
  }
  function Zh(e, t) {
    if (Es()) return null;
    Uh(e, t, !0);
  }
  function kb() {
    Pb(function() {
      (Ge & 6) !== 0 ? gl(
        Xi,
        Mb
      ) : Fh();
    });
  }
  function hf() {
    if (el === 0) {
      var e = Dl;
      e === 0 && (e = yl, yl <<= 1, (yl & 261888) === 0 && (yl = 256)), el = e;
    }
    return el;
  }
  function Jh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : _r(e);
  }
  function Db(e, t, a, l, s) {
    if (t === "submit" && a && a.stateNode === s) {
      var u = Jh(
        (s[Gt] || null).action
      ), p = l.submitter;
      p && (t = (t = p[Gt] || null) ? Jh(t.formAction) : p.getAttribute("formAction"), t !== null && (u = t, p = null));
      var x = new Nr(
        "action",
        "action",
        null,
        l,
        s
      );
      e.push({
        event: x,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (el !== 0) {
                  var k = new FormData(s, p);
                  _c(
                    a,
                    {
                      pending: !0,
                      data: k,
                      method: s.method,
                      action: u
                    },
                    null,
                    k
                  );
                }
              } else
                typeof u == "function" && (x.preventDefault(), k = new FormData(s, p), _c(
                  a,
                  {
                    pending: !0,
                    data: k,
                    method: s.method,
                    action: u
                  },
                  u,
                  k
                ));
            },
            currentTarget: s
          }
        ]
      });
    }
  }
  for (var pf = 0; pf < Hu.length; pf++) {
    var vf = Hu[pf], Ob = vf.toLowerCase(), wb = vf[0].toUpperCase() + vf.slice(1);
    wn(
      Ob,
      "on" + wb
    );
  }
  wn(Cm, "onAnimationEnd"), wn(Em, "onAnimationIteration"), wn(Nm, "onAnimationStart"), wn("dblclick", "onDoubleClick"), wn("focusin", "onFocus"), wn("focusout", "onBlur"), wn(Iy, "onTransitionRun"), wn(Py, "onTransitionStart"), wn(qy, "onTransitionCancel"), wn(Tm, "onTransitionEnd"), Ql("onMouseEnter", ["mouseout", "mouseover"]), Ql("onMouseLeave", ["mouseout", "mouseover"]), Ql("onPointerEnter", ["pointerout", "pointerover"]), Ql("onPointerLeave", ["pointerout", "pointerover"]), Sl(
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
  ), Rb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wo)
  );
  function Wh(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a], s = l.event;
      l = l.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var p = l.length - 1; 0 <= p; p--) {
            var x = l[p], k = x.instance, H = x.currentTarget;
            if (x = x.listener, k !== u && s.isPropagationStopped())
              break e;
            u = x, s.currentTarget = H;
            try {
              u(s);
            } catch (X) {
              kr(X);
            }
            s.currentTarget = null, u = k;
          }
        else
          for (p = 0; p < l.length; p++) {
            if (x = l[p], k = x.instance, H = x.currentTarget, x = x.listener, k !== u && s.isPropagationStopped())
              break e;
            u = x, s.currentTarget = H;
            try {
              u(s);
            } catch (X) {
              kr(X);
            }
            s.currentTarget = null, u = k;
          }
      }
    }
  }
  function je(e, t) {
    var a = t[bl];
    a === void 0 && (a = t[bl] = /* @__PURE__ */ new Set());
    var l = e + "__bubble";
    a.has(l) || (ep(t, e, 2, !1), a.add(l));
  }
  function yf(e, t, a) {
    var l = 0;
    t && (l |= 4), ep(
      a,
      e,
      l,
      t
    );
  }
  var Ts = "_reactListening" + Math.random().toString(36).slice(2);
  function bf(e) {
    if (!e[Ts]) {
      e[Ts] = !0, Id.forEach(function(a) {
        a !== "selectionchange" && (Rb.has(a) || yf(a, !1, e), yf(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ts] || (t[Ts] = !0, yf("selectionchange", !1, t));
    }
  }
  function ep(e, t, a, l) {
    switch (qp(t)) {
      case 2:
        var s = Ex;
        break;
      case 8:
        s = Nx;
        break;
      default:
        s = Bf;
    }
    a = s.bind(
      null,
      t,
      a,
      e
    ), s = void 0, !Nu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), l ? s !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: s
    }) : e.addEventListener(t, a, !0) : s !== void 0 ? e.addEventListener(t, a, {
      passive: s
    }) : e.addEventListener(t, a, !1);
  }
  function xf(e, t, a, l, s) {
    var u = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ; ) {
        if (l === null) return;
        var p = l.tag;
        if (p === 3 || p === 4) {
          var x = l.stateNode.containerInfo;
          if (x === s) break;
          if (p === 4)
            for (p = l.return; p !== null; ) {
              var k = p.tag;
              if ((k === 3 || k === 4) && p.stateNode.containerInfo === s)
                return;
              p = p.return;
            }
          for (; x !== null; ) {
            if (p = Gn(x), p === null) return;
            if (k = p.tag, k === 5 || k === 6 || k === 26 || k === 27) {
              l = u = p;
              continue e;
            }
            x = x.parentNode;
          }
        }
        l = l.return;
      }
    em(function() {
      var H = u, X = Cu(a), J = [];
      e: {
        var L = Mm.get(e);
        if (L !== void 0) {
          var V = Nr, ge = e;
          switch (e) {
            case "keypress":
              if (Cr(a) === 0) break e;
            case "keydown":
            case "keyup":
              V = vy;
              break;
            case "focusin":
              ge = "focus", V = Du;
              break;
            case "focusout":
              ge = "blur", V = Du;
              break;
            case "beforeblur":
            case "afterblur":
              V = Du;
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
              V = am;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              V = iy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              V = _y;
              break;
            case Cm:
            case Em:
            case Nm:
              V = sy;
              break;
            case Tm:
              V = Cy;
              break;
            case "scroll":
            case "scrollend":
              V = ay;
              break;
            case "wheel":
              V = Ny;
              break;
            case "copy":
            case "cut":
            case "paste":
              V = cy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              V = im;
              break;
            case "submit":
              V = xy;
              break;
            case "toggle":
            case "beforetoggle":
              V = My;
          }
          var xe = (t & 4) !== 0, De = !xe && (e === "scroll" || e === "scrollend"), B = xe ? L !== null ? L + "Capture" : null : L;
          xe = [];
          for (var U = H, P; U !== null; ) {
            var Q = U;
            if (P = Q.stateNode, Q = Q.tag, Q !== 5 && Q !== 26 && Q !== 27 || P === null || B === null || (Q = Wi(U, B), Q != null && xe.push(
              Ro(U, Q, P)
            )), De) break;
            U = U.return;
          }
          0 < xe.length && (L = new V(
            L,
            ge,
            null,
            a,
            X
          ), J.push({ event: L, listeners: xe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (V = e === "mouseover" || e === "pointerover", L = e === "mouseout" || e === "pointerout", V && a !== Au && (ge = a.relatedTarget || a.fromElement) && (Gn(ge) || ge[wa]))
            break e;
          (L || V) && (ge = X.window === X ? X : (V = X.ownerDocument) ? V.defaultView || V.parentWindow : window, L ? (V = a.relatedTarget || a.toElement, L = H, V = V ? Gn(V) : null, V !== null && (De = f(V), xe = V.tag, V !== De || xe !== 5 && xe !== 27 && xe !== 6) && (V = null)) : (L = null, V = H), L !== V && (xe = am, Q = "onMouseLeave", B = "onMouseEnter", U = "mouse", (e === "pointerout" || e === "pointerover") && (xe = im, Q = "onPointerLeave", B = "onPointerEnter", U = "pointer"), De = L == null ? ge : ja(L), P = V == null ? ge : ja(V), ge = new xe(
            Q,
            U + "leave",
            L,
            a,
            X
          ), ge.target = De, ge.relatedTarget = P, Q = null, Gn(X) === H && (xe = new xe(
            B,
            U + "enter",
            V,
            a,
            X
          ), xe.target = P, xe.relatedTarget = De, Q = xe), De = Q, xe = L && V ? j(
            L,
            V,
            jb
          ) : null, L !== null && tp(
            J,
            ge,
            L,
            xe,
            !1
          ), V !== null && De !== null && tp(
            J,
            De,
            V,
            xe,
            !0
          )));
        }
        e: {
          if (L = H ? ja(H) : window, V = L.nodeName && L.nodeName.toLowerCase(), V === "select" || V === "input" && L.type === "file")
            var pe = mm;
          else if (fm(L))
            if (gm)
              pe = Ly;
            else {
              pe = zy;
              var $e = Uy;
            }
          else
            V = L.nodeName, !V || V.toLowerCase() !== "input" || L.type !== "checkbox" && L.type !== "radio" ? H && _u(H.elementType) && (pe = mm) : pe = $y;
          if (pe && (pe = pe(e, H))) {
            dm(
              J,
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
            (fm($e) || $e.contentEditable === "true") && (ni = $e, $u = H, ro = null);
            break;
          case "focusout":
            ro = $u = ni = null;
            break;
          case "mousedown":
            Lu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Lu = !1, _m(J, a, X);
            break;
          case "selectionchange":
            if (Hy) break;
          case "keydown":
          case "keyup":
            _m(J, a, X);
        }
        var Se;
        if (wu)
          e: {
            switch (e) {
              case "compositionstart":
                var Ee = "onCompositionStart";
                break e;
              case "compositionend":
                Ee = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Ee = "onCompositionUpdate";
                break e;
            }
            Ee = void 0;
          }
        else
          ti ? um(e, a) && (Ee = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Ee = "onCompositionStart");
        Ee && (om && a.locale !== "ko" && (ti || Ee !== "onCompositionStart" ? Ee === "onCompositionEnd" && ti && (Se = tm()) : (Ua = X, Tu = "value" in Ua ? Ua.value : Ua.textContent, ti = !0)), $e = Ms(H, Ee), 0 < $e.length && (Ee = new lm(
          Ee,
          e,
          null,
          a,
          X
        ), J.push({ event: Ee, listeners: $e }), Se ? Ee.data = Se : (Se = cm(a), Se !== null && (Ee.data = Se)))), (Se = Dy ? Oy(e, a) : wy(e, a)) && (Ee = Ms(H, "onBeforeInput"), 0 < Ee.length && ($e = new lm(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          X
        ), J.push({
          event: $e,
          listeners: Ee
        }), $e.data = Se)), Db(
          J,
          e,
          H,
          a,
          X
        );
      }
      Wh(J, t);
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
  function jb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function tp(e, t, a, l, s) {
    for (var u = t._reactName, p = []; a !== null && a !== l; ) {
      var x = a, k = x.alternate, H = x.stateNode;
      if (x = x.tag, k !== null && k === l) break;
      x !== 5 && x !== 26 && x !== 27 || H === null || (k = H, s ? (H = Wi(a, u), H != null && p.unshift(
        Ro(a, H, k)
      )) : s || (H = Wi(a, u), H != null && p.push(
        Ro(a, H, k)
      ))), a = a.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Ub = /\r\n?/g, zb = /\u0000|\uFFFD/g;
  function np(e) {
    return (typeof e == "string" ? e : "" + e).replace(Ub, `
`).replace(zb, "");
  }
  function ap(e, t) {
    return t = np(t), np(e) === t;
  }
  function Qe(e, t, a, l, s, u) {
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
        Jd(e, l, u);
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
          typeof u == "function" && (a === "formAction" ? (t !== "input" && Qe(e, t, "name", s.name, s, null), Qe(
            e,
            t,
            "formEncType",
            s.formEncType,
            s,
            null
          ), Qe(
            e,
            t,
            "formMethod",
            s.formMethod,
            s,
            null
          ), Qe(
            e,
            t,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (Qe(e, t, "encType", s.encType, s, null), Qe(e, t, "method", s.method, s, null), Qe(e, t, "target", s.target, s, null)));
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
          a = ty.get(a) || a, xr(e, a, l);
        else return;
    }
    qe = !0;
  }
  function Sf(e, t, a, l, s, u) {
    switch (a) {
      case "style":
        Jd(e, l, u);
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
        if (!Pd.hasOwnProperty(a))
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
                  Qe(e, t, u, p, a, null);
              }
          }
        s && Qe(e, t, "srcSet", a.srcSet, a, null), l && Qe(e, t, "src", a.src, a, null);
        return;
      case "input":
        je("invalid", e);
        var x = u = p = s = null, k = null, H = null;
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
                  k = X;
                  break;
                case "defaultChecked":
                  H = X;
                  break;
                case "value":
                  u = X;
                  break;
                case "defaultValue":
                  x = X;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (X != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Qe(e, t, l, X, a, null);
              }
          }
        Fd(
          e,
          u,
          x,
          k,
          H,
          p,
          s,
          !1
        );
        return;
      case "select":
        je("invalid", e), l = p = u = null;
        for (s in a)
          if (a.hasOwnProperty(s) && (x = a[s], x != null))
            switch (s) {
              case "value":
                u = x;
                break;
              case "defaultValue":
                p = x;
                break;
              case "multiple":
                l = x;
              default:
                Qe(e, t, s, x, a, null);
            }
        t = u, a = p, e.multiple = !!l, t != null ? Zl(e, !!l, t, !1) : a != null && Zl(e, !!l, a, !0);
        return;
      case "textarea":
        je("invalid", e), u = s = l = null;
        for (p in a)
          if (a.hasOwnProperty(p) && (x = a[p], x != null))
            switch (p) {
              case "value":
                l = x;
                break;
              case "defaultValue":
                s = x;
                break;
              case "children":
                u = x;
                break;
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(r(91));
                break;
              default:
                Qe(e, t, p, x, a, null);
            }
        Qd(e, l, s, u);
        return;
      case "option":
        for (k in a)
          if (a.hasOwnProperty(k) && (l = a[k], l != null))
            switch (k) {
              case "selected":
                e.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Qe(e, t, k, l, a, null);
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
                Qe(e, t, H, l, a, null);
            }
        return;
      default:
        if (_u(t)) {
          for (X in a)
            a.hasOwnProperty(X) && (l = a[X], l !== void 0 && Sf(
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
    for (x in a)
      a.hasOwnProperty(x) && (l = a[x], l != null && Qe(e, t, x, l, a, null));
  }
  var $b = {};
  function Lb(e, t, a, l) {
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
        var s = null, u = null, p = null, x = null, k = null, H = null, X = null;
        for (V in a) {
          var J = a[V];
          if (a.hasOwnProperty(V) && J != null)
            switch (V) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                k = J;
              default:
                l.hasOwnProperty(V) || Qe(e, t, V, null, l, J);
            }
        }
        for (var L in l) {
          var V = l[L];
          if (J = a[L], l.hasOwnProperty(L) && (V != null || J != null))
            switch (L) {
              case "type":
                V !== J && (qe = !0), u = V;
                break;
              case "name":
                V !== J && (qe = !0), s = V;
                break;
              case "checked":
                V !== J && (qe = !0), H = V;
                break;
              case "defaultChecked":
                V !== J && (qe = !0), X = V;
                break;
              case "value":
                V !== J && (qe = !0), p = V;
                break;
              case "defaultValue":
                V !== J && (qe = !0), x = V;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (V != null)
                  throw Error(r(137, t));
                break;
              default:
                V !== J && Qe(
                  e,
                  t,
                  L,
                  V,
                  l,
                  J
                );
            }
        }
        xu(
          e,
          p,
          x,
          k,
          H,
          X,
          u,
          s
        );
        return;
      case "select":
        V = p = x = L = null;
        for (u in a)
          if (k = a[u], a.hasOwnProperty(u) && k != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                V = k;
              default:
                l.hasOwnProperty(u) || Qe(
                  e,
                  t,
                  u,
                  null,
                  l,
                  k
                );
            }
        for (s in l)
          if (u = l[s], k = a[s], l.hasOwnProperty(s) && (u != null || k != null))
            switch (s) {
              case "value":
                u !== k && (qe = !0), L = u;
                break;
              case "defaultValue":
                u !== k && (qe = !0), x = u;
                break;
              case "multiple":
                u !== k && (qe = !0), p = u;
              default:
                u !== k && Qe(
                  e,
                  t,
                  s,
                  u,
                  l,
                  k
                );
            }
        t = x, a = p, l = V, L != null ? Zl(e, !!a, L, !1) : !!l != !!a && (t != null ? Zl(e, !!a, t, !0) : Zl(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        V = L = null;
        for (x in a)
          if (s = a[x], a.hasOwnProperty(x) && s != null && !l.hasOwnProperty(x))
            switch (x) {
              case "value":
                break;
              case "children":
                break;
              default:
                Qe(e, t, x, null, l, s);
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
                s !== u && Qe(e, t, p, s, l, u);
            }
        Kd(e, L, V);
        return;
      case "option":
        for (var ge in a)
          if (L = a[ge], a.hasOwnProperty(ge) && L != null && !l.hasOwnProperty(ge))
            switch (ge) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Qe(
                  e,
                  t,
                  ge,
                  null,
                  l,
                  L
                );
            }
        for (k in l)
          if (L = l[k], V = a[k], l.hasOwnProperty(k) && L !== V && (L != null || V != null))
            switch (k) {
              case "selected":
                L !== V && (qe = !0), e.selected = L && typeof L != "function" && typeof L != "symbol";
                break;
              default:
                Qe(
                  e,
                  t,
                  k,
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
          L = a[xe], a.hasOwnProperty(xe) && L != null && !l.hasOwnProperty(xe) && Qe(e, t, xe, null, l, L);
        for (H in l)
          if (L = l[H], V = a[H], l.hasOwnProperty(H) && L !== V && (L != null || V != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (L != null)
                  throw Error(r(137, t));
                break;
              default:
                Qe(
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
        if (_u(t)) {
          for (var De in a)
            L = a[De], a.hasOwnProperty(De) && L !== void 0 && !l.hasOwnProperty(De) && Sf(
              e,
              t,
              De,
              void 0,
              l,
              L
            );
          for (X in l)
            L = l[X], V = a[X], !l.hasOwnProperty(X) || L === V || L === void 0 && V === void 0 || Sf(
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
      L = a[B], a.hasOwnProperty(B) && L != null && !l.hasOwnProperty(B) && Qe(e, t, B, null, l, L);
    for (J in l)
      L = l[J], V = a[J], !l.hasOwnProperty(J) || L === V || L == null && V == null || Qe(e, t, J, L, l, V);
  }
  function lp(e) {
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
  function Bb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var s = a[l], u = s.transferSize, p = s.initiatorType, x = s.duration;
        if (u && x && lp(p)) {
          for (p = 0, x = s.responseEnd, l += 1; l < a.length; l++) {
            var k = a[l], H = k.startTime;
            if (H > x) break;
            var X = k.transferSize, J = k.initiatorType;
            X && lp(J) && (k = k.responseEnd, p += X * (k < x ? 1 : (x - H) / (k - H)));
          }
          if (--l, t += 8 * (u + p) / (s.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var _f = null, Af = null;
  function jo(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function ip(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function op(e, t) {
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
  function rp(e, t, a, l) {
    return a = jo(
      a
    ).createElement(e), a[et] = l, a[Gt] = t, $t(a, e, t), ot(a), a;
  }
  function Cf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ef = null;
  function Hb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Ef ? !1 : (Ef = e, !0) : (Ef = null, !1);
  }
  var Nf = typeof setTimeout == "function" ? setTimeout : void 0, Ib = typeof clearTimeout == "function" ? clearTimeout : void 0, sp = typeof Promise == "function" ? Promise : void 0, up = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Nf, Pb = typeof queueMicrotask == "function" ? queueMicrotask : typeof sp < "u" ? function(e) {
    return sp.resolve(null).then(e).catch(qb);
  } : Nf;
  function qb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function tl(e) {
    return e === "head";
  }
  function cp(e, t) {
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
          jf(
            e.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = e.ownerDocument.head, jf(a);
          for (var u = a.firstChild; u; ) {
            var p = u.nextSibling, x = u.nodeName;
            u[Yt] || x === "SCRIPT" || x === "STYLE" || x === "LINK" && u.rel.toLowerCase() === "stylesheet" || a.removeChild(u), u = p;
          }
        } else
          a === "body" && jf(e.ownerDocument.body);
      a = s;
    } while (a);
    Ui(t);
  }
  function fp(e, t) {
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
  function dp(e, t, a) {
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
  function mp(e, t) {
    e = e.style, t = t.style;
    var a = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (a = t.display, e.display = a == null || typeof a == "boolean" ? "" : a, a = t.margin, a != null ? e.margin = a : (a = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = a == null || typeof a == "boolean" ? "" : a, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Vb(e, t, a) {
    return a = a.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= a.innerHeight && e.left <= a.innerWidth
    };
  }
  function Tf(e) {
    var t = e.getBoundingClientRect(), a = getComputedStyle(e);
    return Vb(t, a, e);
  }
  function Gb(e) {
    return e.documentElement.clientHeight;
  }
  function Yb(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Xb(e, t, a, l, s, u, p, x, k) {
    var H = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var X = H.startViewTransition({
        update: function() {
          var L = H.defaultView, V = L.navigation && L.navigation.transition, ge = H.fonts.status;
          l();
          var xe = [];
          if (ge === "loaded" && (Gb(H), H.fonts.status === "loading" && xe.push(H.fonts.ready)), ge = xe.length, e !== null)
            for (var De = e.suspenseyImages, B = 0, U = 0; U < De.length; U++) {
              var P = De[U];
              if (!P.complete) {
                var Q = P.getBoundingClientRect();
                if (0 < Q.bottom && 0 < Q.right && Q.top < L.innerHeight && Q.left < L.innerWidth) {
                  if (B += jp(P), B > Os) {
                    xe.length = ge;
                    break;
                  }
                  P = new Promise(
                    Yb.bind(P)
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
      var J = [];
      return X.ready.then(
        function() {
          for (var L = H.documentElement.getAnimations({
            subtree: !0
          }), V = 0; V < L.length; V++) {
            var ge = L[V], xe = ge.effect, De = xe.pseudoElement;
            if (De != null && De.startsWith("::view-transition")) {
              J.push(ge), ge = xe.getKeyframes();
              for (var B = De = void 0, U = !0, P = 0; P < ge.length; P++) {
                var Q = ge[P], pe = Q.width;
                if (De === void 0) De = pe;
                else if (De !== pe) {
                  U = !1;
                  break;
                }
                if (pe = Q.height, B === void 0) B = pe;
                else if (B !== pe) {
                  U = !1;
                  break;
                }
                delete Q.width, delete Q.height, Q.transform === "none" && delete Q.transform;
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
            L !== null && k(L);
          } finally {
            l(), s(), p();
          }
        }
      ), X.finished.finally(function() {
        for (var L = 0; L < J.length; L++)
          J[L].cancel();
        H.__reactViewTransition === X && (H.__reactViewTransition = null), x();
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
  function gp(e) {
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
      if (pp(u, e, t, a) === -1) {
        var p = this, x = t;
        a != null && typeof a != "boolean" && a.once === !0 && (x = function(k) {
          p.removeEventListener(
            e,
            t,
            a
          ), typeof t == "function" ? t.call(this, k) : t.handleEvent(k);
        }), l !== null && (s = p.removeEventListener.bind(
          p,
          e,
          t,
          a
        ), l.addEventListener("abort", s, { once: !0 }), s = l.removeEventListener.bind(l, "abort", s)), l = ki(a), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: a,
          attachedListener: x,
          cleanup: s
        }), y(
          this._fragmentFiber.child,
          !1,
          Fb,
          e,
          x,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function Fb(e, t, a, l) {
    return O(e).addEventListener(
      t,
      a,
      l
    ), !1;
  }
  bn.prototype.removeEventListener = function(e, t, a) {
    var l = this._eventListeners;
    if (l !== null && (t = pp(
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
        Kb,
        e,
        a,
        s
      ), l.splice(t, 1), u !== null && u();
    }
  };
  function Kb(e, t, a, l) {
    return O(e).removeEventListener(
      t,
      a,
      l
    ), !1;
  }
  function ki(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function hp(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function pp(e, t, a, l) {
    if (e.length === 0) return -1;
    l = hp(l);
    for (var s = 0; s < e.length; s++) {
      var u = e[s];
      if (u.type === t && u.listener === a && hp(u.optionsOrUseCapture) === l)
        return s;
    }
    return -1;
  }
  bn.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = O(t);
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
      vp,
      e,
      void 0,
      void 0
    );
  };
  function vp(e, t) {
    return e.tag === 6 ? !1 : (e = O(e), rx(e, t));
  }
  bn.prototype.focusLast = function(e) {
    var t = [];
    y(
      this._fragmentFiber.child,
      !0,
      Mf,
      t,
      void 0,
      void 0
    );
    for (var a = t.length - 1; 0 <= a && !vp(t[a], e); a--) ;
  };
  function Mf(e, t) {
    return t.push(e), !1;
  }
  bn.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = O(e), e = jo(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      Qb,
      e,
      void 0,
      void 0
    ));
  };
  function Qb(e, t) {
    return e.tag === 6 ? !1 : (e = O(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  bn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      Zb,
      e,
      void 0,
      void 0
    );
  };
  function Zb(e, t) {
    return e.tag === 6 || (e = O(e), t.observe(e)), !1;
  }
  bn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), y(
        this._fragmentFiber.child,
        !1,
        Jb,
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
  function Jb(e, t) {
    return e.tag === 6 || (e = O(e), t.unobserve(e)), !1;
  }
  var $n = [], kf = !1;
  function Wb(e, t, a) {
    $n.push({
      fragmentInstance: e,
      observer: t,
      instance: a
    }), kf || (kf = !0, sx(function() {
      kf = !1;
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
      ex,
      e,
      void 0,
      void 0
    ), e;
  };
  function ex(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var a = e.ownerDocument.createRange();
      a.selectNodeContents(e), t.push.apply(t, a.getClientRects());
    } else
      e = O(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  bn.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : O(t).getRootNode(e);
  }, bn.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    y(
      this._fragmentFiber.child,
      !1,
      Mf,
      a,
      void 0,
      void 0
    );
    var l = O(t);
    if (a.length === 0) {
      if (a = l, S(this._fragmentFiber)) {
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
      return a === e ? s = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = N(t)[1], a === null ? s = Node.DOCUMENT_POSITION_PRECEDING : (e = O(a).compareDocumentPosition(
        e
      ), s = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), s |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = O(a[0]), s = O(a[a.length - 1]);
    var u = S(this._fragmentFiber) ? t.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var p = t.compareDocumentPosition(e), x = s.compareDocumentPosition(e), k = p & Node.DOCUMENT_POSITION_CONTAINED_BY || x & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return x = l && u && p & Node.DOCUMENT_POSITION_FOLLOWING && x & Node.DOCUMENT_POSITION_PRECEDING, t = l && t === e || u && s === e || k || x ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && t === e || !u && s === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : p, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || tx(
      t,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function tx(e, t, a, l, s) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === a) && (t = j(
      a,
      u,
      w
    ), t === null ? t = !1 : (y(
      t,
      !0,
      E,
      u,
      a
    ), u = K, K = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === l) && (t = j(
      l,
      u,
      w
    ), t === null ? t = !1 : (y(
      t,
      !0,
      M,
      u,
      l
    ), u = K, C = K = null, t = u !== null)), t) : !1;
  }
  function yp(e, t) {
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
      Mf,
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
        e = O(l), yp(e, a);
        return;
      }
      if (l = O(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(e);
          return;
        }
        l.scrollIntoView(e);
      }
    }
    for (l = a ? t.length - 1 : 0; l !== (a ? -1 : t.length); ) {
      var s = t[l];
      s.tag === 6 ? (s = O(s), yp(s, a)) : O(s).scrollIntoView(e), l += a ? -1 : 1;
    }
  };
  function nx(e, t) {
    return e = O(e), bp(e, t), !1;
  }
  function bp(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function xp(e, t) {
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
      for (var p = 0, x = 0; x < $n.length; x++) {
        var k = $n[x];
        (k.fragmentInstance !== t || k.observer !== u || k.instance !== e) && ($n[p++] = k);
      }
      $n.length = p, u.observe(e);
    }), bp(e, t));
  }
  function ax(e, t) {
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
      typeof u.rootMargin == "string" ? Wb(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Df(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Df(a), xl(a);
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
  function lx(e, t, a, l) {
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
  function ix(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = kn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Sp(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = kn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Of(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function wf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function ox(e, t) {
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
  var Rf = null;
  function _p(e) {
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
  function Ap(e) {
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
  function rx(e, t) {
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
  function sx(e) {
    up(function() {
      up(function(t) {
        return e(t);
      });
    });
  }
  function Cp(e, t, a) {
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
  function Ep(e, t, a) {
    for (var l in a) {
      var s = a[l];
      a.hasOwnProperty(l) && s != null && Qe(e, t, l, null, $b, s);
    }
    a.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Yn && (e.onclick = null), xl(e);
  }
  function jf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    xl(e);
  }
  var Dn = /* @__PURE__ */ new Map(), Np = /* @__PURE__ */ new Set();
  function Uo(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Sa = ve.d;
  ve.d = {
    f: ux,
    r: cx,
    D: fx,
    C: dx,
    L: mx,
    m: gx,
    X: px,
    S: hx,
    M: vx
  };
  function ux() {
    var e = Sa.f(), t = _s();
    return e || t;
  }
  function cx(e) {
    var t = Ra(e);
    t !== null && t.tag === 5 && t.type === "form" ? Mg(t) : Sa.r(e);
  }
  var Di = typeof document > "u" ? null : document;
  function Tp(e, t, a) {
    var l = Di;
    if (l && typeof t == "string" && t) {
      var s = _n(t);
      s = 'link[rel="' + e + '"][href="' + s + '"]', typeof a == "string" && (s += '[crossorigin="' + a + '"]'), Np.has(s) || (Np.add(s), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(s) === null && (t = l.createElement("link"), $t(t, "link", e), ot(t), l.head.appendChild(t)));
    }
  }
  function fx(e) {
    Sa.D(e), Tp("dns-prefetch", e, null);
  }
  function dx(e, t) {
    Sa.C(e, t), Tp("preconnect", e, t);
  }
  function mx(e, t, a) {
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
          Hd(p);
        }), ot(p), l.head.appendChild(p);
      }
    }
  }
  function gx(e, t) {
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
  function hx(e, t, a) {
    Sa.S(e, t, a);
    var l = Di;
    if (l && e) {
      var s = Nt(l).hoistableStyles, u = Oi(e);
      t = t || "default";
      var p = s.get(u);
      if (!p) {
        var x = { loading: 0, preload: null };
        if (p = l.querySelector(
          zo(u)
        ))
          x.loading = 5;
        else {
          e = D(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = Dn.get(u)) && Uf(e, a);
          var k = p = l.createElement("link");
          ot(k), $t(k, "link", e), k._p = new Promise(function(H, X) {
            k.onload = H, k.onerror = X;
          }), k.addEventListener("load", function() {
            x.loading |= 1;
          }), k.addEventListener("error", function() {
            x.loading |= 2;
          }), x.loading |= 4, ks(p, t, l);
        }
        p = {
          type: "stylesheet",
          instance: p,
          count: 1,
          state: x
        }, s.set(u, p);
      }
    }
  }
  function px(e, t) {
    Sa.X(e, t);
    var a = Di;
    if (a && e) {
      var l = Nt(a).hoistableScripts, s = wi(e), u = l.get(s);
      u || (u = a.querySelector($o(s)), u || (e = D({ src: e, async: !0 }, t), (t = Dn.get(s)) && zf(e, t), u = a.createElement("script"), ot(u), $t(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function vx(e, t) {
    Sa.M(e, t);
    var a = Di;
    if (a && e) {
      var l = Nt(a).hoistableScripts, s = wi(e), u = l.get(s);
      u || (u = a.querySelector($o(s)), u || (e = D({ src: e, async: !0, type: "module" }, t), (t = Dn.get(s)) && zf(e, t), u = a.createElement("script"), ot(u), $t(u, "link", e), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(s, u));
    }
  }
  function Mp(e, t, a, l) {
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
          }, Dn.set(e, u)), yx(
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
  function kp(e) {
    return D({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function yx(e, t, a, l) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ra] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ra] = !0, t.onload = t.onerror = Hd.bind(null, t), $t(t, "link", a), ot(t), e.head.appendChild(t);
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
  function Dp(e, t, a) {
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
          l = kp(a), (s = Dn.get(s)) && Uf(l, s), u = (e.ownerDocument || e).createElement("link"), ot(u);
          var p = u;
          return p._p = new Promise(function(x, k) {
            p.onload = x, p.onerror = k;
          }), $t(u, "link", l), t.state.loading |= 4, ks(u, a.precedence, e), t.instance = u;
        case "script":
          return u = wi(a.src), (s = e.querySelector(
            $o(u)
          )) ? (t.instance = s, ot(s), s) : (l = a, (s = Dn.get(u)) && (l = D({}, a), zf(l, s)), e = e.ownerDocument || e, s = e.createElement("script"), ot(s), $t(s, "link", l), e.head.appendChild(s), t.instance = s);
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
      var x = l[p];
      if (x.dataset.precedence === t) u = x;
      else if (u !== s) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function Uf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function zf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ds = null;
  function Op(e, t, a) {
    if (Ds === null) {
      var l = /* @__PURE__ */ new Map(), s = Ds = /* @__PURE__ */ new Map();
      s.set(a, l);
    } else
      s = Ds, l = s.get(a), l || (l = /* @__PURE__ */ new Map(), s.set(a, l));
    if (l.has(e)) return l;
    for (l.set(e, null), a = a.getElementsByTagName(e), s = 0; s < a.length; s++) {
      var u = a[s];
      if (!(u[Yt] || u[et] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var p = u.getAttribute(t) || "";
        p = e + p;
        var x = l.get(p);
        x ? x.push(u) : l.set(p, [u]);
      }
    }
    return l;
  }
  function $f(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function bx(e, t, a) {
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
  function wp(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Rp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function jp(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Up(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += jp(t), e.suspenseyImages.push(t)), e = _x.bind(e), t.decode().then(e, e));
  }
  function xx(e, t, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var s = Oi(l.href), u = t.querySelector(
          zo(s)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Lo.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = u, ot(u);
          return;
        }
        u = t.ownerDocument || t, l = kp(l), (s = Dn.get(s)) && Uf(l, s), u = u.createElement("link"), ot(u);
        var p = u;
        p._p = new Promise(function(x, k) {
          p.onload = x, p.onerror = k;
        }), $t(u, "link", l), a.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Lo.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var Os = 0;
  function Sx(e, t) {
    return e.stylesheets && e.count === 0 && Rs(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (e.stylesheets && Rs(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Os === 0 && (Os = 62500 * Bb());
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
  function zp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Rs(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Lo() {
    this.count--, zp(this);
  }
  function _x() {
    this.imgCount--, zp(this);
  }
  var ws = null;
  function Rs(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, ws = /* @__PURE__ */ new Map(), t.forEach(Ax, e), ws = null, Lo.call(e));
  }
  function Ax(e, t) {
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
    $$typeof: te,
    Provider: null,
    Consumer: null,
    _currentValue: Ne,
    _currentValue2: Ne,
    _threadCount: 0
  };
  function Cx(e, t, a, l, s, u, p, x, k) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = $(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $(0), this.hiddenUpdates = $(null), this.identifierPrefix = l, this.onUncaughtError = s, this.onCaughtError = u, this.onRecoverableError = p, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = k, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function $p(e, t, a, l, s, u, p, x, k, H, X, J) {
    return e = new Cx(
      e,
      t,
      a,
      p,
      k,
      H,
      X,
      J,
      x
    ), t = 1, u === !0 && (t |= 24), u = ln(3, null, null, t), e.current = u, u.stateNode = e, t = Zu(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: t
    }, tc(u), e;
  }
  function Lp(e) {
    return e ? (e = ii, e) : ii;
  }
  function Bp(e, t, a, l, s, u) {
    s = Lp(s), l.context === null ? l.context = s : l.pendingContext = s, l = qa(t), l.payload = { element: a }, u = u === void 0 ? null : u, u !== null && (l.callback = u), a = Va(e, l, t), a !== null && (un(a, e, t), ho(a, e, t));
  }
  function Hp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function Lf(e, t) {
    Hp(e, t), (e = e.alternate) && Hp(e, t);
  }
  function Ip(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Cl(e, 67108864);
      t !== null && un(t, e, 67108864), Lf(e, 67108864);
    }
  }
  function Pp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = yn();
      t = Ie(t);
      var a = Cl(e, t);
      a !== null && un(a, e, t), Lf(e, t);
    }
  }
  var ji = !0;
  function Ex(e, t, a, l) {
    var s = fe.T;
    fe.T = null;
    var u = ve.p;
    try {
      ve.p = 2, Bf(e, t, a, l);
    } finally {
      ve.p = u, fe.T = s;
    }
  }
  function Nx(e, t, a, l) {
    var s = fe.T;
    fe.T = null;
    var u = ve.p;
    try {
      ve.p = 8, Bf(e, t, a, l);
    } finally {
      ve.p = u, fe.T = s;
    }
  }
  function Bf(e, t, a, l) {
    if (ji) {
      var s = Hf(l);
      if (s === null)
        xf(
          e,
          t,
          l,
          js,
          a
        ), Vp(e, l);
      else if (Mx(
        s,
        e,
        t,
        a,
        l
      ))
        l.stopPropagation();
      else if (Vp(e, l), t & 4 && -1 < Tx.indexOf(e)) {
        for (; s !== null; ) {
          var u = Ra(s);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var p = Da(u.pendingLanes);
                  if (p !== 0) {
                    var x = u;
                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; p; ) {
                      var k = 1 << 31 - Vt(p);
                      x.entanglements[1] |= k, p &= ~k;
                    }
                    na(u), (Ge & 6) === 0 && (bs = qt() + 500, Oo(0));
                  }
                }
                break;
              case 31:
              case 13:
                x = Cl(u, 2), x !== null && un(x, u, 2), _s(), Lf(u, 2);
            }
          if (u = Hf(l), u === null && xf(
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
        xf(
          e,
          t,
          l,
          null,
          a
        );
    }
  }
  function Hf(e) {
    return e = Cu(e), If(e);
  }
  var js = null;
  function If(e) {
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
  function qp(e) {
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
  var Pf = !1, nl = null, al = null, ll = null, Bo = /* @__PURE__ */ new Map(), Ho = /* @__PURE__ */ new Map(), il = [], Tx = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Vp(e, t) {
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
    }, t !== null && (t = Ra(t), t !== null && Ip(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function Mx(e, t, a, l, s) {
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
  function Gp(e) {
    var t = Gn(e.target);
    if (t !== null) {
      var a = f(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = d(a), t !== null) {
            e.blockedOn = t, Sn(e.priority, function() {
              Pp(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(a), t !== null) {
            e.blockedOn = t, Sn(e.priority, function() {
              Pp(a);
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
      var a = Hf(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        Au = l, a.target.dispatchEvent(l), Au = null;
      } else
        return t = Ra(a), t !== null && Ip(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function Yp(e, t, a) {
    Us(e) && a.delete(t);
  }
  function kx() {
    Pf = !1, nl !== null && Us(nl) && (nl = null), al !== null && Us(al) && (al = null), ll !== null && Us(ll) && (ll = null), Bo.forEach(Yp), Ho.forEach(Yp);
  }
  function zs(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Pf || (Pf = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      kx
    )));
  }
  var $s = null;
  function Xp(e) {
    $s !== e && ($s = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        $s === e && ($s = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], s = e[t + 2];
          if (typeof l != "function") {
            if (If(l || a) === null)
              continue;
            break;
          }
          var u = Ra(a);
          u !== null && (e.splice(t, 3), t -= 3, _c(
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
    function t(k) {
      return zs(k, e);
    }
    nl !== null && zs(nl, e), al !== null && zs(al, e), ll !== null && zs(ll, e), Bo.forEach(t), Ho.forEach(t);
    for (var a = 0; a < il.length; a++) {
      var l = il[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < il.length && (a = il[0], a.blockedOn === null); )
      Gp(a), a.blockedOn === null && il.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var s = a[l], u = a[l + 1], p = s[Gt] || null;
        if (typeof u == "function")
          p || Xp(a);
        else if (p) {
          var x = null;
          if (u && u.hasAttribute("formAction")) {
            if (s = u, p = u[Gt] || null)
              x = p.formAction;
            else if (If(s) !== null) continue;
          } else x = p.action;
          typeof x == "function" ? a[l + 1] = x : (a.splice(l, 3), l -= 3), Xp(a);
        }
      }
  }
  function Fp() {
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
  function qf(e) {
    this._internalRoot = e;
  }
  Ls.prototype.render = qf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var a = t.current, l = yn();
    Bp(a, l, e, t, null, null);
  }, Ls.prototype.unmount = qf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Bp(e.current, 2, null, e, null, null), _s(), t[wa] = null;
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
      il.splice(a, 0, e), a === 0 && Gp(e);
    }
  };
  var Kp = i.version;
  if (Kp !== "19.3.1")
    throw Error(
      r(
        527,
        Kp,
        "19.3.1"
      )
    );
  ve.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = h(t), e = e !== null ? v(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Dx = {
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
          Dx
        ), vt = Bs;
      } catch {
      }
  }
  return Ko.createRoot = function(e, t) {
    if (!c(e)) throw Error(r(299));
    var a = !1, l = "", s = Lg, u = Bg, p = Hg;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (s = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (p = t.onRecoverableError)), t = $p(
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
      Fp
    ), e[wa] = t.current, bf(e), new qf(t);
  }, Ko.hydrateRoot = function(e, t, a) {
    if (!c(e)) throw Error(r(299));
    var l = !1, s = "", u = Lg, p = Bg, x = Hg, k = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (s = a.identifierPrefix), a.onUncaughtError !== void 0 && (u = a.onUncaughtError), a.onCaughtError !== void 0 && (p = a.onCaughtError), a.onRecoverableError !== void 0 && (x = a.onRecoverableError), a.formState !== void 0 && (k = a.formState)), t = $p(
      e,
      1,
      !0,
      t,
      a ?? null,
      l,
      s,
      k,
      u,
      p,
      x,
      Fp
    ), t.context = Lp(null), a = t.current, l = yn(), l = Ie(l), s = qa(l), s.callback = null, Va(a, s, l), a = l, t.current.lanes = a, Y(t, a), na(t), e[wa] = t.current, bf(e), new Ls(t);
  }, Ko.version = "19.3.1", Ko;
}
var Lv;
function iE() {
  if (Lv) return td.exports;
  Lv = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), td.exports = lE(), td.exports;
}
var q0 = iE();
const oE = ":host{--mvu-bg: #12141c;--mvu-surface: #1b1f2b;--mvu-surface-2: #242a3a;--mvu-border: #323a4f;--mvu-text: #eef1f7;--mvu-muted: #9aa4bc;--mvu-accent: #5b8cff;--mvu-accent-text: #ffffff;--mvu-ok: #2ebd85;--mvu-warn: #f0b90b;--mvu-err: #f6465d;--mvu-font-size: 14px;all:initial;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:var(--mvu-font-size);color:var(--mvu-text);box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}.mvu-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483000;min-width:52px;min-height:48px;padding:0 14px;border-radius:24px;border:1px solid var(--mvu-border);background:var(--mvu-accent);color:var(--mvu-accent-text);font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px #00000059}.mvu-fab-dot{width:8px;height:8px;border-radius:50%;background:var(--mvu-ok);flex-shrink:0}.mvu-fab-dot-warn{background:var(--mvu-warn)}.mvu-fab-dot-err{background:var(--mvu-err)}.mvu-overlay{position:fixed;left:0;top:0;width:100%;max-width:100vw;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:var(--mvu-bg);color:var(--mvu-text);overflow-x:hidden}.mvu-header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);min-height:52px}.mvu-title-group{display:flex;flex-direction:column;min-width:0;flex:1 1 auto;gap:2px}.mvu-title-row{display:flex;align-items:center;gap:6px;min-width:0}.mvu-title{margin:0;font-size:15px;font-weight:700;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-subtitle{margin:0;font-size:11px;line-height:15px;color:var(--mvu-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-header-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}.mvu-btn{min-width:44px;min-height:40px;padding:0 10px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);font-size:13px;font-weight:600;cursor:pointer;flex-shrink:0}.mvu-btn-sm{min-width:36px;min-height:30px;padding:0 8px;font-size:12px;border-radius:8px}.mvu-btn-primary{background:var(--mvu-accent);border-color:var(--mvu-accent);color:var(--mvu-accent-text)}.mvu-btn-danger{background:#f6465d29;border-color:var(--mvu-err);color:#ff99a8}.mvu-pill{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;line-height:16px;font-weight:600;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);color:var(--mvu-text);white-space:nowrap}.mvu-pill-neutral,.mvu-pill-info{border-color:var(--mvu-accent);color:#b7cdff}.mvu-pill-positive{border-color:var(--mvu-ok);color:#8ce9c3}.mvu-pill-warning{border-color:var(--mvu-warn);color:#fde18c}.mvu-pill-critical{border-color:var(--mvu-err);color:#ff99a8}.mvu-stage{padding:8px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-surface);display:flex;flex-direction:column;gap:6px}.mvu-stage-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.mvu-stage-label{font-size:11px;font-weight:700;letter-spacing:.4px;color:var(--mvu-muted);text-transform:uppercase}.mvu-stage-chips{display:flex;flex-wrap:wrap;gap:5px}.mvu-chip{padding:3px 8px;border-radius:6px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);font-size:12px;line-height:16px;color:var(--mvu-text)}.mvu-cue-row{display:flex;flex-wrap:wrap;gap:5px}.mvu-feed{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-fold-bar{display:flex;justify-content:center}.mvu-card{padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-surface);font-size:14px;line-height:21px;word-break:break-word;overflow-wrap:anywhere}.mvu-card-user{border-color:#5b8cff73;background:#1a2238}.mvu-card-failed{border-color:var(--mvu-err)}.mvu-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--mvu-muted);margin-bottom:6px}.mvu-md{display:flex;flex-direction:column;gap:6px}.mvu-md-p{margin:0}.mvu-md-h1,.mvu-md-h2,.mvu-md-h3{margin:2px 0;font-weight:700;color:var(--mvu-text)}.mvu-md-h1{font-size:16px}.mvu-md-h2{font-size:15px}.mvu-md-h3{font-size:14px}.mvu-md-quote{margin:0;padding:4px 10px;border-left:3px solid var(--mvu-accent);background:#5b8cff14;color:var(--mvu-muted)}.mvu-md-list{margin:0;padding-left:18px}.mvu-md-code{padding:1px 4px;border-radius:4px;background:var(--mvu-bg);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}.mvu-md-pre{margin:0;padding:8px;border-radius:8px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:17px}.mvu-md-link{color:#8ab0ff;text-decoration:underline}.mvu-composer{display:flex;align-items:flex-end;gap:6px;padding:8px 10px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--mvu-border);background:var(--mvu-surface)}.mvu-textarea{flex:1 1 auto;min-width:0;min-height:44px;max-height:120px;padding:10px 12px;border-radius:10px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:14px;line-height:20px;resize:none}.mvu-drawer-backdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:20;background:#0000008c;display:flex;justify-content:flex-end}.mvu-drawer{width:min(320px,88vw);height:100%;background:var(--mvu-surface);border-left:1px solid var(--mvu-border);display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid var(--mvu-border)}.mvu-drawer-title{margin:0;font-size:15px;font-weight:700}.mvu-drawer-body{flex:1 1 auto;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:14px}.mvu-drawer-section{display:flex;flex-direction:column;gap:8px}.mvu-drawer-heading{margin:0;font-size:12px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-drawer-empty{margin:0;font-size:13px;color:var(--mvu-muted)}.mvu-drawer-item{padding:8px 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-drawer-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-drawer-item-title{font-size:13px;font-weight:700}.mvu-drawer-item-text{font-size:12px;line-height:18px;color:var(--mvu-text);word-break:break-word}.mvu-drawer-meta{font-size:11px;color:var(--mvu-muted)}.mvu-diag-pre{margin:0;padding:6px;border-radius:6px;background:var(--mvu-surface);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:15px;white-space:pre-wrap;word-break:break-all;max-height:110px;overflow-y:auto}.mvu-toggle-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mvu-text);cursor:pointer}[data-mvu-theme=hd2d]{--mvu-bg: #050d08;--mvu-surface: #08150d;--mvu-surface-2: #0c1d13;--mvu-border: rgba(0, 255, 102, .32);--mvu-text: #f4fce8;--mvu-muted: #9ec4ac;--mvu-accent: #00ff66;--mvu-accent-text: #041208;--mvu-ok: #00ff66;--mvu-warn: #ffcc00;--mvu-err: #ff2e55;--mvu-gold: #ffcc00;--mvu-gold-hi: #ffe97d;--mvu-cyan: #38f2ff;--mvu-inset: #030805}[data-mvu-theme=cyber]{--mvu-bg: #050814;--mvu-surface: #0a1024;--mvu-surface-2: #0f1833;--mvu-border: rgba(56, 242, 255, .34);--mvu-text: #eef6ff;--mvu-muted: #94a3b8;--mvu-accent: #38f2ff;--mvu-accent-text: #050814;--mvu-ok: #38f2ff;--mvu-warn: #f472b6;--mvu-err: #fb7185;--mvu-gold: #f472b6;--mvu-gold-hi: #fbcfe8;--mvu-cyan: #60a5fa;--mvu-inset: #03050c}[data-mvu-theme=parchment]{--mvu-bg: #14100b;--mvu-surface: #1c160f;--mvu-surface-2: #241c13;--mvu-border: rgba(217, 119, 6, .38);--mvu-text: #f5efe6;--mvu-muted: #c2b29f;--mvu-accent: #d97706;--mvu-accent-text: #14100b;--mvu-ok: #d97706;--mvu-warn: #eab308;--mvu-err: #ef4444;--mvu-gold: #eab308;--mvu-gold-hi: #fef08a;--mvu-cyan: #38bdf8;--mvu-inset: #0d0a07}.mvu-touch-btn{min-width:44px;min-height:44px;padding:0 12px;touch-action:manipulation}.mvu-btn-compact{padding:0 10px;font-size:12px}.mvu-btn-warn{background:#f0b90b29;border-color:var(--mvu-warn);color:var(--mvu-gold-hi, #fde18c)}.mvu-btn:disabled{opacity:.48;cursor:not-allowed}.mvu-drawer-tabs{display:flex;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg)}.mvu-drawer-tab{flex:1 1 0;min-height:44px;border:none;border-bottom:2px solid transparent;background:transparent;color:var(--mvu-muted);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;padding:0 4px;touch-action:manipulation}.mvu-drawer-tab-active{color:var(--mvu-text);border-bottom-color:var(--mvu-accent);background:var(--mvu-surface)}.mvu-dpanel-stack{display:flex;flex-direction:column;gap:10px}.mvu-dpanel{border:1px solid var(--mvu-border);border-radius:10px;background:var(--mvu-bg);overflow:hidden}.mvu-dpanel-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:var(--mvu-surface-2);border-bottom:1px solid var(--mvu-border)}.mvu-dpanel-titles{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-title{margin:0;font-size:13px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-subtitle{margin:0;font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-feedback{margin:8px 10px 0;padding:6px 8px;border-radius:6px;border:1px solid var(--mvu-err);font-size:12px}.mvu-dpanel-body{padding:10px;display:flex;flex-direction:column;gap:10px}.mvu-dpanel-section{display:flex;flex-direction:column;gap:8px}.mvu-dpanel-sec-title{font-size:11px;font-weight:700;color:var(--mvu-muted);text-transform:uppercase}.mvu-dpanel-stat{display:flex;flex-direction:column;gap:4px}.mvu-dpanel-row,.mvu-dpanel-kv{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.mvu-dpanel-label{color:var(--mvu-muted);font-weight:600}.mvu-dpanel-value{color:var(--mvu-text);font-weight:700}.mvu-dpanel-track{height:7px;border-radius:4px;background:var(--mvu-surface-2);border:1px solid var(--mvu-border);overflow:hidden}.mvu-dpanel-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-dpanel-fill-primary{background:var(--mvu-accent)}.mvu-dpanel-fill-warn{background:var(--mvu-warn)}.mvu-dpanel-fill-danger{background:var(--mvu-err)}.mvu-dpanel-tags,.mvu-dpanel-list{display:flex;flex-direction:column;gap:6px}.mvu-dpanel-tag-row,.mvu-dpanel-actions{display:flex;flex-wrap:wrap;gap:6px}.mvu-dpanel-action-wrap{display:inline-flex;align-items:center;gap:4px}.mvu-dpanel-text{margin:0;font-size:12px;line-height:18px;color:var(--mvu-text)}.mvu-dpanel-list-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border-radius:8px;background:var(--mvu-surface);border:1px solid var(--mvu-border)}.mvu-dpanel-list-info{display:flex;flex-direction:column;gap:2px;min-width:0}.mvu-dpanel-item-name{font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-dpanel-item-detail{font-size:11px;color:var(--mvu-muted)}.mvu-dpanel-divider{border:none;border-top:1px dashed var(--mvu-border);margin:2px 0}.mvu-switch-label{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-size:12px;font-weight:600;cursor:pointer}.mvu-realm-list{display:flex;flex-direction:column;gap:6px}.mvu-realm-btn{display:flex;align-items:center;justify-content:space-between;width:100%}.mvu-realm-create{display:flex;gap:6px;align-items:center}.mvu-text-input{flex:1 1 auto;min-width:0;min-height:44px;padding:0 10px;border-radius:8px;border:1px solid var(--mvu-border);background:var(--mvu-bg);color:var(--mvu-text);font-family:inherit;font-size:13px}.mvu-theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mvu-theme-btn{display:inline-flex;align-items:center;justify-content:flex-start;gap:6px;width:100%}.mvu-theme-swatch{width:12px;height:12px;border-radius:3px;border:2px solid transparent;flex-shrink:0}.mvu-stage-cviews{padding:6px 10px;border-bottom:1px solid var(--mvu-border);background:var(--mvu-bg);display:flex;flex-direction:column;gap:6px}.mvu-cview-host{border:1px solid var(--mvu-border);border-radius:8px;background:var(--mvu-surface);overflow:hidden}.mvu-cview-error{padding:8px 10px;font-size:12px;color:var(--mvu-err);background:#f6465d1f}.mvu-staged-bar{padding:6px 10px;border-top:1px solid var(--mvu-warn);background:var(--mvu-surface-2);display:flex;flex-direction:column;gap:6px}.mvu-staged-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.mvu-staged-summary-btn{flex:1 1 auto;min-width:0;min-height:44px;padding:0 4px;border:none;background:transparent;color:var(--mvu-text);display:flex;align-items:center;gap:6px;cursor:pointer;text-align:left;font-family:inherit;font-size:12px}.mvu-staged-summary-text{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-staged-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px}.mvu-staged-item{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mvu-text)}.mvu-staged-item-text{min-width:0;word-break:break-word}.mvu-rich-msg{display:flex;flex-direction:column;gap:8px}.mvu-tag-frame{padding:2px;border-radius:6px;background:linear-gradient(135deg,var(--mvu-accent) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,var(--mvu-inset, var(--mvu-bg)) 100%)}.mvu-tag-frame-war{background:linear-gradient(135deg,var(--mvu-err) 0%,var(--mvu-gold, var(--mvu-warn)) 55%,#3a0812 100%)}.mvu-tag-shell{background:var(--mvu-bg);border-radius:4px;overflow:hidden}.mvu-tag-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:6px 10px;background:var(--mvu-surface);border-bottom:1px dashed var(--mvu-border)}.mvu-tag-title{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-tag-gem{width:6px;height:6px;background:var(--mvu-accent);transform:rotate(45deg);flex-shrink:0}.mvu-tag-frame-war .mvu-tag-gem{background:var(--mvu-err)}.mvu-tag-body{padding:8px 10px;display:flex;flex-direction:column;gap:6px}.mvu-tag-check-group{display:flex;flex-direction:column;gap:4px}.mvu-tag-pills{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.mvu-tag-pill{display:inline-flex;align-items:center;padding:1px 6px;border-radius:4px;background:var(--mvu-inset, var(--mvu-surface-2));border:1px solid var(--mvu-border);font-size:11px;font-weight:700;color:var(--mvu-muted);white-space:nowrap}.mvu-tag-pill-accent{border-color:var(--mvu-accent);color:var(--mvu-accent)}.mvu-tag-pill-gold{border-color:var(--mvu-gold, var(--mvu-warn));color:var(--mvu-gold-hi, var(--mvu-warn))}.mvu-tag-pill-crimson{border-color:var(--mvu-err);color:#ff859d}.mvu-tag-pill-cyan{border-color:var(--mvu-cyan, #38f2ff);color:var(--mvu-cyan, #38f2ff)}.mvu-tag-row{padding:6px 8px;background:var(--mvu-surface-2);border-left:3px solid var(--mvu-accent);display:flex;flex-direction:column;gap:3px}.mvu-tag-row-foe{border-left-color:var(--mvu-err)}.mvu-tag-row-gold{border-left-color:var(--mvu-gold, var(--mvu-warn))}.mvu-tag-row-muted{border-left-color:var(--mvu-muted);opacity:.88}.mvu-tag-row-top{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;font-weight:700;color:var(--mvu-text)}.mvu-tag-sub{font-size:11px;line-height:16px;color:var(--mvu-muted);word-break:break-word}.mvu-tag-track{height:6px;background:var(--mvu-bg);border:1px solid var(--mvu-border);overflow:hidden;margin-top:2px}.mvu-tag-fill{height:100%;background:var(--mvu-ok);transition:width .2s ease}.mvu-tag-fill-mid{background:var(--mvu-warn)}.mvu-tag-fill-foe{background:var(--mvu-err)}.mvu-tag-folded{width:100%;min-height:44px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--mvu-surface);border:1px dashed var(--mvu-border);border-radius:6px;color:var(--mvu-muted);font-family:inherit;font-size:12px;cursor:pointer;touch-action:manipulation}.mvu-time-slate{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:6px 10px;border-radius:6px;border:1px solid var(--mvu-border);background:var(--mvu-surface-2);font-size:12px;font-weight:700;color:var(--mvu-gold-hi, var(--mvu-text))}.mvu-time-atmo-dusk{border-color:#f59e0b}.mvu-time-atmo-night{border-color:var(--mvu-cyan, #38f2ff)}.mvu-time-sep{color:var(--mvu-muted)}.mvu-time-loc{color:var(--mvu-text)}.mvu-director-card{border:1px dashed var(--mvu-border);border-radius:6px;background:var(--mvu-bg);overflow:hidden}.mvu-director-toggle{width:100%;min-height:44px;padding:6px 10px;border:none;background:transparent;color:var(--mvu-muted);display:flex;align-items:center;justify-content:space-between;gap:8px;font-family:inherit;font-size:12px;cursor:pointer;text-align:left;touch-action:manipulation}.mvu-director-title{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto}.mvu-director-preview{color:var(--mvu-muted);opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mvu-director-body{padding:8px 10px;border-top:1px dashed var(--mvu-border);display:flex;flex-direction:column;gap:4px}.mvu-director-line{margin:0;font-size:12px;line-height:18px;color:var(--mvu-muted)}.mvu-console-body{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}.mvu-drawer-inline{width:100%;max-width:100%;height:100%;border-left:none;box-shadow:none}";
function rE(n) {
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
function sE(n) {
  var E;
  const [i, o] = lt.useState(n.initialExpanded ?? !1), [r, c] = lt.useState(!1), [f, d] = lt.useState(rr(n.theme)), m = lt.useRef(null), g = n.theme ? rr(n.theme) : f, h = (M) => {
    var w;
    d(M), (w = n.onThemeChange) == null || w.call(n, M);
  }, v = n.messages ?? n.initialMessages ?? [], y = (n.customViews ?? []).filter((M) => M.slot === "stage"), b = (n.customViews ?? []).filter((M) => M.slot === "drawer_tab"), S = n.createCustomViewBridge, N = n.syncStatus ?? "idle", _ = rE(N), O = N === "sync_failed" || v.some((M) => M.role === "assistant" && M.status === "sync_failed"), K = (E = [...v].reverse().find((M) => M.role === "assistant" && M.status === "sync_failed")) == null ? void 0 : E.turnUid;
  lt.useEffect(() => {
    n.registerController({
      setExpanded: (M) => {
        var w;
        o(M), (w = n.onExpandChange) == null || w.call(n, M);
      },
      clearMarkdownCache: () => {
      }
    });
  }, [n.registerController, n.onExpandChange]), lt.useEffect(() => {
    if (!i) return;
    const M = window.visualViewport;
    if (!M) return;
    let w = 0;
    const j = () => {
      w = 0;
      const q = m.current;
      q && (q.style.height = `${Math.round(M.height)}px`, q.style.top = `${Math.round(M.offsetTop)}px`);
    }, D = () => {
      w === 0 && (w = window.requestAnimationFrame(j));
    };
    return j(), M.addEventListener("resize", D), M.addEventListener("scroll", D), () => {
      M.removeEventListener("resize", D), M.removeEventListener("scroll", D), w !== 0 && window.cancelAnimationFrame(w);
    };
  }, [i]);
  const C = (M) => {
    var w;
    o(M), (w = n.onExpandChange) == null || w.call(n, M);
  };
  if (!i) {
    const M = N === "sync_failed" ? "mvu-fab-dot mvu-fab-dot-err" : N === "stale" || N === "syncing_state" ? "mvu-fab-dot mvu-fab-dot-warn" : "mvu-fab-dot";
    return /* @__PURE__ */ A.jsxs(
      "button",
      {
        type: "button",
        className: "mvu-fab",
        "data-mvu-fab": "true",
        "data-mvu-theme": g,
        "aria-label": "Open MVU Core Studio",
        onClick: () => C(!0),
        children: [
          /* @__PURE__ */ A.jsx("span", { className: M }),
          /* @__PURE__ */ A.jsx("span", { children: "MVU" })
        ]
      }
    );
  }
  return /* @__PURE__ */ A.jsxs(
    "div",
    {
      ref: m,
      className: "mvu-overlay",
      "data-mvu-overlay": "true",
      "data-mvu-theme": g,
      children: [
        /* @__PURE__ */ A.jsxs("header", { className: "mvu-header", children: [
          /* @__PURE__ */ A.jsxs("div", { className: "mvu-title-group", children: [
            /* @__PURE__ */ A.jsxs("div", { className: "mvu-title-row", children: [
              /* @__PURE__ */ A.jsx("h1", { className: "mvu-title", children: "MVU Core Studio · 集合控制台" }),
              /* @__PURE__ */ A.jsx(
                "span",
                {
                  className: `mvu-pill mvu-pill-${_.tone}`,
                  "data-mvu-sync-badge": N,
                  children: _.label
                }
              )
            ] }),
            /* @__PURE__ */ A.jsx("p", { className: "mvu-subtitle", children: n.hostLabel })
          ] }),
          /* @__PURE__ */ A.jsxs("div", { className: "mvu-header-actions", children: [
            O && n.onRetryFailed ? /* @__PURE__ */ A.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm mvu-btn-danger",
                "data-mvu-retry-badge": "true",
                onClick: () => {
                  var M;
                  return (M = n.onRetryFailed) == null ? void 0 : M.call(n, K);
                },
                children: "重试"
              }
            ) : null,
            /* @__PURE__ */ A.jsx(
              "button",
              {
                type: "button",
                className: "mvu-btn mvu-btn-sm",
                "data-mvu-collapse": "true",
                onClick: () => C(!1),
                children: "收起控制台"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ A.jsx(
          PC,
          {
            summary: n.stageSummary ?? "等待状态初始化…",
            ...n.stageCues ? { cues: n.stageCues } : {},
            ...n.budgetWarning !== void 0 ? { budgetWarning: n.budgetWarning } : {},
            ...n.walNotice !== void 0 ? { walNotice: n.walNotice } : {}
          }
        ),
        y.length > 0 && S ? /* @__PURE__ */ A.jsx("div", { className: "mvu-stage-cviews", "data-mvu-stage-custom-views": "true", children: y.map((M) => /* @__PURE__ */ A.jsx(hd, { renderer: M, bridge: S(M) }, M.id)) }) : null,
        n.stagedDraft ? /* @__PURE__ */ A.jsx(
          IC,
          {
            stagedDraft: n.stagedDraft,
            ...n.onDiscardStagedDraft ? { onDiscard: n.onDiscardStagedDraft } : {}
          }
        ) : null,
        /* @__PURE__ */ A.jsx("div", { className: "mvu-console-body", "data-mvu-console-body": "true", children: /* @__PURE__ */ A.jsx(
          YC,
          {
            open: !0,
            inline: !0,
            onClose: () => C(!1),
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
            theme: g,
            onThemeChange: h,
            ...b.length > 0 ? { drawerCustomViews: b } : {},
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
  );
}
function uE(n, i) {
  const o = document.createElement("div");
  o.id = "mvu-core-studio-shadow-host", o.setAttribute("data-mvu-shadow-host", "true"), n.appendChild(o);
  const r = o.attachShadow({ mode: "open" }), c = document.createElement("style");
  c.textContent = oE, r.appendChild(c);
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
  const h = q0.createRoot(f), v = () => {
    h.render(
      /* @__PURE__ */ A.jsx(
        sE,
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
const cE = "neutral-card-stage-v1";
function fE(n) {
  const i = n.tags && n.tags.length > 0 ? `[${n.tags.join("/")}]` : `[${n.type}]`, o = n.actors.length > 0 ? n.actors.join(",") : "scene", r = Object.entries(n.deltas).map(([c, f]) => `${c}=${String(f)}`).join(" ");
  return `${i} ${o}${r ? ` (${r})` : ""}`;
}
function V0(n = 12) {
  const i = Math.max(1, n);
  let o = null;
  const r = [];
  let c = 0;
  return {
    id: cE,
    name: "Neutral Card Stage (V1)",
    socketVersion: Ux,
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
          headline: fE(m)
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
function dE(n = V0()) {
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
const mE = "masic-v810";
function gE() {
  return {
    id: mE,
    name: "Masic v8.1.0 D20 RPG Preset",
    description: "Complete Masic v8.1.0 ruleset bundle: mvu-base, d20-combat, items-economy, atlas, memory-codex, Atlas Canvas view, verbatim prompt packs, and DSL routes.",
    registerDefaultPlugins: (n) => {
      n(_S());
    },
    registerPackPlugins: (n) => {
      n(FS()), n(b_()), n(I_()), n(cA()), n(TA());
    },
    createCustomViews: () => [iC()],
    mainGmPromptPacks: [XA],
    subApiPromptPacks: [FA],
    createDslRoutes: () => PA(),
    translateInitSeed: oC,
    buildWorldbookSyncEntries: rC
  };
}
function Ld(n) {
  let i = 2166136261;
  for (let o = 0; o < n.length; o++)
    i ^= n.charCodeAt(o), i = Math.imul(i, 16777619);
  return (i >>> 0).toString(16).padStart(8, "0");
}
function ul(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Bd(n) {
  if (n === null || typeof n != "object") return n;
  Object.freeze(n);
  for (const i of Object.values(n))
    i !== null && typeof i == "object" && !Object.isFrozen(i) && Bd(i);
  return n;
}
const Bv = 200, hE = 2e3, pE = 4e3;
function Ea(n, i, o = pE) {
  const r = n[i];
  if (typeof r != "string") return "";
  const c = r.trim();
  return c.length <= o ? c : c.slice(0, o);
}
function pd(n, i, o) {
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
function G0(n) {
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
function Y0(n, i) {
  let o = [];
  if (Array.isArray(n))
    o = n;
  else if (ul(n))
    o = Object.values(n);
  else
    return [];
  const r = [];
  for (let c = 0; c < o.length; c++) {
    if (r.length >= Bv) {
      i.push(`Worldbook entries capped at ${Bv}`);
      break;
    }
    const f = o[c];
    if (!ul(f)) continue;
    const d = Ea(f, "content", hE);
    if (!d) continue;
    const m = Array.isArray(f.keys) ? pd(f.keys, 32, 64) : pd(f.key, 32, 64), g = Ea(f, "comment", 128) || Ea(f, "name", 128) || `entry_${c}`, h = f.uid ?? f.id, v = typeof h == "string" || typeof h == "number" ? String(h) : `wb_${Ld(`${g}:${d}`).slice(0, 8)}`, y = typeof f.enabled == "boolean" ? f.enabled : typeof f.disable == "boolean" ? !f.disable : !0, b = !!f.constant, S = f.order ?? f.insertion_order, N = typeof S == "number" && Number.isFinite(S) ? Math.floor(S) : c;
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
function vE(n) {
  const i = G0(n);
  if (!i.ok) return i;
  if (!ul(i.value))
    return { ok: !1, reason: "Character card root must be a plain object" };
  const o = i.value, r = [];
  let c = "legacy_v1", f = o;
  o.spec === "chara_card_v3" && ul(o.data) ? (c = "chara_card_v3", f = o.data) : (o.spec === "chara_card_v2" && ul(o.data) || ul(o.data) && typeof o.data.name == "string") && (c = "chara_card_v2", f = o.data);
  const d = Ea(f, "name", 128);
  if (!d)
    return { ok: !1, reason: "Character card missing required non-empty 'name'" };
  const m = Ea(f, "description"), g = Ea(f, "personality"), h = Ea(f, "scenario"), v = Ea(f, "first_mes"), y = pd(f.tags, 32, 48);
  let b = [];
  ul(f.character_book) && (b = Y0(f.character_book.entries, r));
  const S = `char_${Ld(`${c}:${d}:${m.slice(0, 128)}`)}`;
  return {
    ok: !0,
    data: Bd({
      spec: c,
      characterId: S,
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
function yE(n) {
  const i = G0(n);
  if (!i.ok) return i;
  const o = [];
  let r = "Imported Worldbook", c = null;
  if (Array.isArray(i.value))
    c = i.value;
  else if (ul(i.value)) {
    const g = Ea(i.value, "name", 128);
    g && (r = g), c = i.value.entries;
  } else
    return { ok: !1, reason: "Worldbook root must be an object or entry array" };
  const f = Y0(c, o);
  if (f.length === 0)
    return { ok: !1, reason: "Worldbook contains no valid entries with content" };
  const d = f.map((g) => `${g.uid}:${g.content.slice(0, 64)}`).join("|"), m = `world_${Ld(`${r}:${d}`)}`;
  return {
    ok: !0,
    data: Bd({
      worldId: m,
      name: r,
      entries: f
    }),
    warnings: o
  };
}
const bE = {
  subApiProfileId: "",
  paintApiProfileId: "",
  expandedByCharacter: {},
  externalKeyboardEnterSend: !1,
  theme: "default",
  includePluginGmPrompts: !1,
  subApiExtraNote: "",
  subApiPromptOverrides: {},
  subApiCustomPrompts: []
}, X0 = /* @__PURE__ */ new WeakMap();
function Hv() {
  if (typeof globalThis.AbortController != "function")
    return yd();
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
  return X0.set(o, n.signal), {
    signal: o,
    abort(r) {
      n.abort(r);
    }
  };
}
function xE(n) {
  return X0.get(n);
}
function Ct(n) {
  return typeof n != "object" || n === null || Array.isArray(n) ? null : Object.prototype.toString.call(n) === "[object Object]" ? n : null;
}
function fl(n, i) {
  if (!n) return;
  const o = n[i];
  return typeof o == "string" && o.trim().length > 0 ? o.trim() : void 0;
}
function F0(n) {
  const i = Ct(n.extensionSettings), o = Ct(i == null ? void 0 : i[ou]);
  if (!o) return bE;
  const r = typeof o.subApiProfileId == "string" ? o.subApiProfileId.trim() : "", c = !!o.externalKeyboardEnterSend, f = rr(typeof o.theme == "string" ? o.theme : void 0), d = Ct(o.expandedByCharacter), m = {};
  if (d)
    for (const [_, O] of Object.entries(d))
      typeof O == "boolean" && (m[_] = O);
  const g = typeof o.paintApiProfileId == "string" ? o.paintApiProfileId.trim() : "", h = o.includePluginGmPrompts === !0, v = typeof o.subApiExtraNote == "string" ? o.subApiExtraNote : "", y = {}, b = Ct(o.subApiPromptOverrides);
  if (b)
    for (const [_, O] of Object.entries(b)) {
      const K = Ct(O);
      if (!K) continue;
      const C = {
        ...typeof K.enabled == "boolean" ? { enabled: K.enabled } : {},
        ...typeof K.content == "string" ? { content: K.content } : {}
      };
      y[_] = C;
    }
  const S = /* @__PURE__ */ new Set([
    "slot1_head",
    "slot2_after_dsl",
    "slot3_before_scene",
    "slot4_tail"
  ]), N = [];
  if (Array.isArray(o.subApiCustomPrompts))
    for (const _ of o.subApiCustomPrompts) {
      const O = Ct(_);
      if (!O) continue;
      const K = fl(O, "id"), C = typeof O.slot == "string" && S.has(O.slot) ? O.slot : null, E = typeof O.content == "string" ? O.content : "";
      K && C && N.push({
        id: K,
        slot: C,
        enabled: O.enabled !== !1,
        content: E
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
function SE(n, i) {
  const o = F0(n), r = {
    subApiProfileId: i.subApiProfileId ?? o.subApiProfileId,
    paintApiProfileId: i.paintApiProfileId ?? o.paintApiProfileId,
    expandedByCharacter: i.expandedByCharacter ?? o.expandedByCharacter,
    externalKeyboardEnterSend: i.externalKeyboardEnterSend ?? o.externalKeyboardEnterSend,
    theme: i.theme !== void 0 ? rr(i.theme) : o.theme,
    includePluginGmPrompts: i.includePluginGmPrompts ?? o.includePluginGmPrompts,
    subApiExtraNote: i.subApiExtraNote ?? o.subApiExtraNote,
    subApiPromptOverrides: i.subApiPromptOverrides ?? o.subApiPromptOverrides,
    subApiCustomPrompts: i.subApiCustomPrompts ?? o.subApiCustomPrompts
  }, c = Ct(n.extensionSettings);
  return c && (c[ou] = {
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
function Iv(n) {
  const i = Ct(n.extensionSettings), o = Ct(i == null ? void 0 : i.connectionManager), r = o == null ? void 0 : o.profiles;
  if (!Array.isArray(r))
    return [];
  const c = /* @__PURE__ */ new Set(), f = [];
  for (const d of r) {
    const m = Ct(d), g = fl(m, "id");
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
function id(n) {
  return typeof n.characterId == "number" || typeof n.characterId == "string" ? String(n.characterId) : "default";
}
function od(n, i, o) {
  let r = i;
  if (r === void 0 && Array.isArray(n.characters) && n.characterId !== void 0) {
    const d = typeof n.characterId == "number" ? n.characterId : Number.parseInt(n.characterId, 10);
    Number.isInteger(d) && d >= 0 && d < n.characters.length && (r = n.characters[d]);
  }
  const c = r !== void 0 ? vE(r) : null, f = o !== void 0 ? yE(o) : null;
  return w1({
    ...c != null && c.ok ? { card: c.data } : {},
    ...f != null && f.ok ? { worldbook: f.data } : {}
  });
}
function _E(n, i) {
  const o = fl(n, "mvu_state_payload");
  return o ? i.decode(o) : null;
}
function AE(n, i, o) {
  const r = [], c = [], f = [], d = /* @__PURE__ */ new Map(), m = [];
  for (let g = 0; g < n.length; g++) {
    const h = n[g];
    if (!h) continue;
    const v = h.is_system ? "system" : h.is_user ? "user" : "assistant", y = typeof h.send_date == "string" ? h.send_date : "", b = typeof h.mes == "string" ? h.mes : "", S = Ct(h.extra);
    let N = fl(S, "mvu_turn_uid");
    if (!N && Array.isArray(h.swipe_info))
      for (const Z of h.swipe_info) {
        const ae = Ct(Z == null ? void 0 : Z.extra), ie = fl(ae, "mvu_turn_uid");
        if (ie) {
          N = ie;
          break;
        }
      }
    if (N || (N = Wo("turn", `${o}|${g}|${y}`)), v !== "assistant") {
      const Z = {
        turnUid: N,
        role: v,
        status: "idle",
        content: b,
        state: null,
        sendDate: y
      };
      r.push(Z), d.set(N, g), f.push({
        id: `${N}-${g}`,
        role: v,
        text: b,
        turnUid: N
      });
      continue;
    }
    const _ = Array.isArray(h.swipes) && h.swipes.length > 0 ? h.swipes : [b], O = typeof h.swipe_id == "number" && h.swipe_id >= 0 && h.swipe_id < _.length ? h.swipe_id : 0, K = /* @__PURE__ */ new Set(), C = [], E = [];
    for (let Z = 0; Z < _.length; Z++) {
      const ae = _[Z] ?? "", ie = Array.isArray(h.swipe_info) ? h.swipe_info[Z] : void 0, ue = Ct(ie == null ? void 0 : ie.extra) ?? (Z === O ? S : null), de = typeof (ie == null ? void 0 : ie.send_date) == "string" && ie.send_date.length > 0 ? ie.send_date : y;
      let G = fl(ue, "mvu_swipe_uid") ?? "", ne = !1;
      (!G || K.has(G)) && (G && K.has(G) && (ne = !0, m.push(g)), G = Wo(
        "swipe",
        `${N}|${Z}|${de}|${xn(ae)}`
      )), K.add(G);
      let ee = ne ? null : _E(ue, i);
      const oe = xn(ae);
      let F = "idle";
      ee ? ee.meta.contentFingerprint !== oe ? F = "stale" : F = ee.meta.status : ne && (F = "syncing_state", ee = null), C.push({
        swipeUid: G,
        mirroredTurnUid: N,
        sendDate: de,
        content: ae,
        contentFingerprint: oe,
        status: F,
        state: ee
      }), E.push({
        swipeIndex: Z,
        sendDate: de,
        content: ae,
        existingEnvelope: ee
      });
    }
    const M = C[O] ?? C[0], w = M ? M.content : b, j = M ? M.state : null, D = M ? M.status : "idle", q = M ? M.swipeUid : `${N}_s0`, se = {
      turnUid: N,
      role: "assistant",
      status: D,
      content: w,
      state: j,
      activeSwipeUid: q,
      sendDate: (M == null ? void 0 : M.sendDate) ?? y,
      swipes: C
    };
    r.push(se), d.set(N, g), c.push({
      messageIndex: g,
      role: "assistant",
      sendDate: (M == null ? void 0 : M.sendDate) ?? y,
      content: w,
      activeSwipeIndex: O,
      swipes: E,
      existingEnvelope: j
    }), f.push({
      id: `${N}-${q}`,
      role: "assistant",
      text: w,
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
function rd(n, i, o) {
  var v;
  let r, c = 0;
  if (i.state) {
    const y = o.encode(i.state);
    if (!y.ok)
      return { ok: !1, reason: y.detail ?? y.reason ?? "ENCODE_FAILED" };
    r = y.payload, c = y.byteLength;
  }
  const f = i.activeSwipeUid ?? `${i.turnUid}_s0`, d = qx(i.turnUid, f, r);
  Ct(n.extra) || (n.extra = {});
  const m = Ct(n.extra);
  m && (m.mvu_turn_uid = d.mvu_turn_uid, m.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? m.mvu_state_payload = d.mvu_state_payload : delete m.mvu_state_payload);
  const g = Array.isArray(n.swipes) ? n.swipes.length : 0, h = typeof n.swipe_id == "number" && n.swipe_id >= 0 ? n.swipe_id : 0;
  if (g > 0 || Array.isArray(n.swipe_info)) {
    const y = Math.max(g, ((v = n.swipe_info) == null ? void 0 : v.length) ?? 0, h + 1);
    Array.isArray(n.swipe_info) || (n.swipe_info = []);
    for (let b = 0; b < y; b++) {
      n.swipe_info[b] || (n.swipe_info[b] = {});
      const S = n.swipe_info[b];
      if (!S) continue;
      Ct(S.extra) || (S.extra = {});
      const N = Ct(S.extra);
      N && (N.mvu_turn_uid = i.turnUid, b === h && (N.mvu_swipe_uid = d.mvu_swipe_uid, d.mvu_state_payload !== void 0 ? N.mvu_state_payload = d.mvu_state_payload : delete N.mvu_state_payload));
    }
  }
  return { ok: !0, bytes: c };
}
function K0(n) {
  if (typeof n == "string") return n;
  const i = Ct(n);
  if (!i) return "";
  if (typeof i.content == "string") return i.content;
  if (typeof i.text == "string") return i.text;
  if (Array.isArray(i.choices) && i.choices.length > 0) {
    const o = Ct(i.choices[0]), r = Ct(o == null ? void 0 : o.message);
    if (typeof (r == null ? void 0 : r.content) == "string") return r.content;
    if (typeof (o == null ? void 0 : o.text) == "string") return o.text;
  }
  return "";
}
function CE(n) {
  return async (i) => {
    if (i.signal.aborted)
      throw new Error("Sub-API request aborted before dispatch");
    const o = n.getFreshContext(), c = n.getSettings().subApiProfileId;
    if (c.length > 0 && o.ConnectionManagerRequestService && typeof o.ConnectionManagerRequestService.sendRequest == "function") {
      const d = xE(i.signal), m = {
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
        rawText: K0(g),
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
function EE(n) {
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
        return K0(g);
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
const NE = `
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
function TE(n, i) {
  const o = i == null ? void 0 : i.list().map((r) => r.tagName);
  return NC(n, o).filter(
    (r) => r.kind === "fight" || r.kind === "character" || r.kind === "time" || r.kind === "custom"
  );
}
function ME(n) {
  return lt.createElement(
    "div",
    { className: "mvu-floor-cards", "data-mvu-theme": n.theme },
    n.segments.map((i, o) => {
      var r;
      if (i.kind === "fight")
        return lt.createElement(kC, { key: `f-${o}`, data: i.parsed });
      if (i.kind === "character")
        return lt.createElement(DC, { key: `c-${o}`, data: i.parsed, raw: i.raw });
      if (i.kind === "time")
        return lt.createElement(OC, { key: `t-${o}`, data: i.parsed });
      if (i.kind === "custom") {
        const c = (r = n.tagRegistry) == null ? void 0 : r.get(i.tagName);
        return c ? lt.createElement(
          "div",
          { key: `x-${o}` },
          c.render(i.raw, {
            tagName: i.tagName,
            unclosed: i.unclosed
          })
        ) : lt.createElement(wC, {
          key: `x-${o}`,
          tagName: i.tagName,
          raw: i.raw
        });
      }
      return null;
    })
  );
}
function kE(n = () => typeof document < "u" ? document.getElementById("chat") : null, i) {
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
      const S = TE(b.content, i);
      if (S.length === 0) {
        r(b.messageIndex);
        continue;
      }
      const N = g.querySelector(`.mes[mesid="${b.messageIndex}"]`);
      if (!N)
        continue;
      h.add(b.messageIndex);
      const _ = `${y}:${xn(b.content)}`, O = o.get(b.messageIndex);
      if (O && O.fingerprint === _ && O.hostEl.isConnected) {
        v++;
        continue;
      }
      O && r(b.messageIndex);
      const K = document.createElement("div");
      K.setAttribute("data-mvu-floor-card-host", String(b.messageIndex));
      const C = K.attachShadow({ mode: "open" }), E = document.createElement("style");
      E.textContent = NE, C.appendChild(E);
      const M = document.createElement("div");
      C.appendChild(M);
      const w = N.querySelector(".mes_text");
      w != null && w.parentNode ? w.parentNode.insertBefore(K, w.nextSibling) : N.appendChild(K);
      const j = q0.createRoot(M);
      j.render(
        lt.createElement(ME, {
          segments: S,
          theme: y,
          ...i ? { tagRegistry: i } : {}
        })
      ), o.set(b.messageIndex, { hostEl: K, root: j, fingerprint: _ }), v++;
    }
    for (const b of [...o.keys()])
      h.has(b) || r(b);
    return v;
  }, dispose: () => {
    for (const d of [...o.keys()])
      r(d);
  } };
}
function DE(n, i) {
  const o = (n || "Char").trim().replace(/[^\p{L}\p{N}_-]+/gu, "_").slice(0, 24) || "Char", r = xn(i || "default-chat").slice(0, 8);
  return `MVU_${o}_${r}`;
}
function Pv() {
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
function OE(n) {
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
function qv(n) {
  return (n.name ?? n.comment ?? "").trim();
}
function Vv(n, i) {
  const o = [...n];
  for (const r of i) {
    const c = qv(r), f = o.findIndex((d) => qv(d) === c);
    f >= 0 ? o[f] = { ...o[f], ...r } : o.push(r);
  }
  return o;
}
async function wE(n) {
  var d, m;
  const { api: i } = n, o = DE(n.characterName, n.chatId), r = OE(n.entries);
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
      i.updateWorldbookWith(o, (g) => Vv(g, r))
    ), { ok: !0, bookName: o, forkedFrom: c, upsertedCount: r.length };
  if (i.getWorldbook && i.replaceWorldbook) {
    let g = [];
    try {
      g = await Promise.resolve(i.getWorldbook(o));
    } catch {
      g = [];
    }
    const h = Vv(g, r);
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
const RE = /\[InitVar\]([\s\S]*?)(?:\[\/InitVar\]|$)/i;
function jE(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Gv(n) {
  if (!n) return null;
  const i = RE.exec(n);
  if (!(i != null && i[1])) return null;
  const o = i[1].trim(), r = o.indexOf("{"), c = o.lastIndexOf("}");
  if (r < 0 || c <= r) return null;
  try {
    const f = JSON.parse(o.slice(r, c + 1));
    if (jE(f))
      return f;
  } catch {
    return null;
  }
  return null;
}
function UE(n) {
  return n === "swipe" || n === "regenerate" || n === "continue" || n === "impersonate" ? n : "normal";
}
function zE(n) {
  return n.eventTypes ?? n.event_types ?? {};
}
function $E() {
  return {
    now: () => Date.now(),
    setTimeout: (n, i) => globalThis.setTimeout(n, i),
    clearTimeout: (n) => {
      typeof n == "number" && globalThis.clearTimeout(n);
    }
  };
}
function Ks(n) {
  return typeof n == "number" && Number.isInteger(n) && n >= 0 ? n : typeof n == "string" && /^\d+$/.test(n) ? Number.parseInt(n, 10) : null;
}
function LE(n, i) {
  var Oa, Zi, vr, Ji;
  const o = typeof n == "function" ? n : () => n, r = i && typeof i == "object" && "nodeType" in i ? { mountTarget: i } : i ?? {};
  let c = r.rulepackPreset ?? gE(), f = c.mainGmPromptPacks ?? [], d = c.subApiPromptPacks ?? [], m = ((Oa = c.createDslRoutes) == null ? void 0 : Oa.call(c)) ?? [];
  const g = ou, h = r.scheduler ?? $E(), v = su(), y = o();
  let b = od(y);
  const S = Fv({
    createAbortController: Hv
  }), N = b1({
    world: b,
    codec: v,
    tokenManager: S
  }), _ = l0(), O = WC(), K = dE(V0()), C = BC(), E = /* @__PURE__ */ new Map(), M = [];
  let w = 0, j = !1, D = [], q = /* @__PURE__ */ new Map(), se = [], Z = [], ae = !1, ie = "idle", ue = `WAL 就绪 (${O.getBackend()})`;
  const de = async ($) => {
    w++;
    try {
      return await $();
    } finally {
      w--;
    }
  }, te = () => F0(o()), G = ($) => SE(o(), $), ne = CE({
    getFreshContext: o,
    getSettings: te,
    runWithQuietReentrancyGuard: de
  }), ee = gS({
    scheduler: h,
    createAbortController: Hv,
    requestSubApi: ne,
    debounceMs: r.debounceMs ?? ru,
    ...r.timeoutMs !== void 0 ? { timeoutMs: r.timeoutMs } : {},
    ...r.maxRetries !== void 0 ? { maxRetries: r.maxRetries } : {},
    diagnostics: _,
    validateToken: ($) => S.validate($)
  }), oe = ($) => {
    const Y = o();
    typeof Y.setExtensionPrompt == "function" && Y.setExtensionPrompt(g, $, 1, 0);
  }, F = ($) => {
    if (N.listPluginIds().length === 0)
      return "未挂载规则插件（内核空转就绪）";
    const Y = N.formatSummaries($), W = Object.values(Y).filter((be) => be.length > 0);
    return W.length > 0 ? W.join(" | ") : "未挂载规则插件（内核空转就绪）";
  }, R = () => {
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
  }, le = () => {
    const $ = Li(D, "normal", D.length);
    return F($.ancestorState);
  }, me = () => {
    const $ = Li(D, "normal", D.length);
    return N.formatSummaries($.ancestorState);
  }, T = () => Object.values(N.getCircuitStates()), I = () => {
    const $ = N.getRealmManager();
    return N.listPluginIds().map((Y) => {
      const W = N.getPluginManifest(Y);
      return {
        pluginId: Y,
        displayName: (W == null ? void 0 : W.displayName) ?? Y,
        ...(W == null ? void 0 : W.description) !== void 0 ? { description: W.description } : {},
        scope: (W == null ? void 0 : W.scope) ?? "global",
        criticality: (W == null ? void 0 : W.criticality) ?? "critical",
        extractionMode: (W == null ? void 0 : W.extractionMode) ?? "subapi",
        toggleable: (W == null ? void 0 : W.toggleable) ?? !0,
        enabled: $.isModuleEnabledFlag(Y)
      };
    });
  }, re = () => {
    const $ = R();
    return N.buildDeclarativePanels($.envelope);
  }, ce = ($, Y, W) => {
    const be = R(), Oe = N.dispatchAction({
      pluginId: $,
      actionType: Y,
      ...W !== void 0 ? { params: W } : {},
      baseEnvelope: be.envelope,
      baseTurnUid: be.baseTurnUid,
      baseSwipeUid: be.baseSwipeUid,
      nowMs: h.now(),
      persistToStagedDraft: !0
    });
    return Oe.ok && Ae(), Oe;
  }, z = ($) => HC({
    pluginId: $.pluginId,
    slot: $.slot,
    getSnapshot: () => {
      var W;
      const Y = N.getStagedDraftManager().getDraft();
      return Y ? Y.draftNamespaces : ((W = R().envelope) == null ? void 0 : W.namespaces) ?? {};
    },
    dispatchAction: (Y, W, be) => {
      const Oe = ce(Y, W, be);
      return Oe.ok ? { ok: !0 } : { ok: !1, reason: Oe.reason ?? Oe.failureCode ?? "DISPATCH_FAILED" };
    }
  }), ye = ($ = "normal", Y) => {
    var Sn, mt;
    const W = Yx(D, $, D.length), be = N.getStagedDraftManager().getDraft() !== null;
    if (W.clearPrompt && !be || N.getActivePluginIds().length === 0)
      return null;
    const Oe = ((Sn = W.ancestorState) == null ? void 0 : Sn.meta.turnUid) ?? "turn_0", Ue = ((mt = W.ancestorState) == null ? void 0 : mt.meta.swipeUid) ?? "swipe_turn_0_0", Ie = D.slice(-6).map((et) => ({
      role: et.role,
      content: et.content
    })), Le = te(), yt = Pv() !== null;
    return N.assembleContext({
      baseEnvelope: W.ancestorState,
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
  const fe = kE();
  let ve = "idle", Ne = "idle", We = null, ct = null, it = null, He = null, Te = "", pt = null, Pt;
  const Ft = () => {
    var Y;
    const $ = N.getStagedDraftManager().getDraft();
    return $ ? $.draftNamespaces : ((Y = R().envelope) == null ? void 0 : Y.namespaces) ?? null;
  }, Pn = ($, Y) => {
    if (!c.buildWorldbookSyncEntries) return;
    const W = Pv();
    if (!W) return;
    const be = c.buildWorldbookSyncEntries(Y.namespaces);
    if (be.length === 0) return;
    const Oe = b.characterId || id(o());
    wE({
      api: W,
      characterName: Oe,
      chatId: $,
      entries: be
    }).then((Ue) => {
      Ue.ok && (pt = `已同步 ${Ue.bookName}（+${Ue.upsertedCount} 条绿灯条目${Ue.forkedFrom ? ` · 分叉自 ${Ue.forkedFrom}` : ""}）`, he == null || he.update({ worldbookStatus: pt }));
    });
  }, ia = () => {
    if (!He) return;
    const $ = [...D].reverse().find((W) => W.role === "assistant" && W.content.trim().length > 0);
    if (!$) return;
    const Y = `${$.turnUid}:${$.activeSwipeUid ?? ""}:${xn($.content)}`;
    Y !== Te && (Te = Y, He($.content));
  }, Ae = () => {
    var Oe;
    const $ = le(), Y = te(), W = Iv(o());
    K.dispatchFrame({
      world: b,
      summary: $,
      cues: Z,
      budgetWarning: ae,
      walNotice: ue
    }), ia();
    const be = [];
    for (const Ue of D) {
      if (Ue.role !== "assistant") continue;
      const Ie = q.get(Ue.turnUid);
      Ie !== void 0 && be.push({ messageIndex: Ie, content: Ue.content });
    }
    fe.syncFloors(be, Y.theme), he == null || he.update({
      messages: [...se],
      stageSummary: $,
      stageCues: Z,
      budgetWarning: ae,
      syncStatus: ie,
      pluginSummaries: me(),
      circuitStates: T(),
      diagnostics: _.list(),
      walNotice: ue,
      stateSnapshot: Ft(),
      worldbookStatus: pt,
      theme: Y.theme,
      subApiProfiles: W,
      subApiProfileId: Y.subApiProfileId,
      paintApiProfileId: Y.paintApiProfileId,
      includePluginGmPrompts: Y.includePluginGmPrompts,
      subApiPromptPacks: d,
      subApiPromptOverrides: Y.subApiPromptOverrides,
      subApiCustomPrompts: Y.subApiCustomPrompts,
      subApiExtraNote: Y.subApiExtraNote,
      hd2dStageStatus: ve,
      studioPaintStatus: Ne,
      visualNotice: We,
      enableStructuredCards: !0,
      declarativePanels: re(),
      customViews: C.listAll(),
      createCustomViewBridge: z,
      modules: I(),
      realms: N.getRealmManager().listRealms(),
      activeRealmId: ((Oe = N.getActiveRealm()) == null ? void 0 : Oe.realmId) ?? null,
      stagedDraft: N.getStagedDraftManager().getDraft()
    });
  }, nn = () => {
    se = D.map(($, Y) => ({
      id: `${$.turnUid}-${$.activeSwipeUid ?? Y}`,
      role: $.role,
      text: $.content,
      turnUid: $.turnUid,
      ...$.role === "assistant" ? { status: $.status } : {}
    }));
  }, _e = () => {
    const $ = o(), Y = $.chatId ?? "default-chat", W = Array.isArray($.chat) ? $.chat : [], be = AE(W, v, Y);
    return D = [...be.floors], q = new Map(be.floorIndexToMessageIndex), se = [...be.shellMessages], { chatId: Y, hostSnapshots: be.hostSnapshots };
  }, Ye = () => {
    if (N.listPluginIds().length === 0 || D.length === 0 || Li(D, "normal", D.length).ancestorState !== null) return !1;
    const Y = D.findIndex((mt) => mt.role === "assistant");
    if (Y < 0) return !1;
    const W = D[Y];
    if (!W) return !1;
    let be = null;
    for (const mt of b.loreEntries)
      if (be = Gv(mt), be) break;
    if (be || (be = Gv(W.content)), !be || !c.translateInitSeed) return !1;
    const Oe = c.translateInitSeed(be);
    if (Object.keys(Oe).length === 0) return !1;
    const Ue = W.activeSwipeUid ?? `${W.turnUid}_s0`, Ie = S.issueToken({
      floorTurnUid: W.turnUid,
      swipeUid: Ue
    }), Le = N.commitTurn({
      turnUid: W.turnUid,
      swipeUid: Ue,
      content: W.content,
      updatedAtMs: h.now(),
      ancestorState: null,
      rawDeltas: Oe,
      token: Ie
    });
    if (Le.status !== "committed" || !Le.envelope) return !1;
    const yt = qo(
      W,
      Ue,
      "committed",
      Le.envelope
    );
    D[Y] = yt, ie = "committed";
    const Sn = q.get(W.turnUid);
    if (Sn !== void 0) {
      const mt = o(), et = Array.isArray(mt.chat) ? mt.chat[Sn] : void 0;
      et && rd(et, yt, v);
    }
    return nn(), !0;
  }, st = async () => {
    const $ = o();
    typeof $.saveChat == "function" ? await $.saveChat() : typeof $.saveChatConditional == "function" && await $.saveChatConditional();
  }, Kt = ($) => {
    N.registerPlugin($), E.set($.id, {
      id: $.id,
      extractionSpec: $.extractionSpec
    }), Ae();
  }, oa = ($) => {
    const Y = N.unregisterPlugin($);
    return E.delete($), Y && Ae(), Y;
  }, an = ($) => {
    C.register($), Ae();
  }, Fl = ($) => {
    E.has($.id) || Kt($);
  };
  if (r.registerDefaultPlugin !== !1 && ((Zi = c.registerDefaultPlugins) == null || Zi.call(c, Fl)), r.registerV2DefaultPack === !0) {
    c.registerPackPlugins(Fl);
    for (const $ of ((vr = c.createCustomViews) == null ? void 0 : vr.call(c)) ?? [])
      an($);
  }
  const Ma = async ($, Y = {}) => {
    var ja;
    if (j) return null;
    const W = o(), Oe = (Array.isArray(W.chat) ? W.chat : [])[$];
    if (!Oe || Oe.is_user || Oe.is_system)
      return null;
    const Ue = _e(), Ie = D.findIndex((Nt) => q.get(Nt.turnUid) === $);
    if (Ie < 0) return null;
    const Le = D[Ie];
    if ((Le == null ? void 0 : Le.role) !== "assistant") return null;
    const yt = Le.activeSwipeUid ?? `${Le.turnUid}_s0`, Sn = Li(D, "regenerate", Ie), mt = F(Sn.ancestorState);
    D[Ie] = qo(Le, yt, "syncing_state", null), ie = "syncing_state", nn(), Ae();
    const et = S.issueToken({
      floorTurnUid: Le.turnUid,
      swipeUid: yt
    }), Gt = new Set(N.getSubApiExtractablePluginIds()), wa = [...E.values()].filter((Nt) => Gt.has(Nt.id)), bl = te(), yr = ((ja = Y.overrideHint) == null ? void 0 : ja.trim()) ?? "", br = {
      ancestorSummary: mt,
      latestStory: Le.content,
      plugins: wa,
      token: et,
      promptPacks: d,
      dslRoutes: m,
      promptOverrides: bl.subApiPromptOverrides,
      customPrompts: bl.subApiCustomPrompts,
      ...bl.subApiExtraNote.trim().length > 0 ? { extraNote: bl.subApiExtraNote.trim() } : {},
      ...yr.length > 0 ? { overrideHint: yr } : {}
    }, Vn = Y.debounced ? await ee.scheduleDebounced(br) : await ee.executeNow(br);
    if (j || !S.validate(et).valid)
      return {
        turnUid: Le.turnUid,
        swipeUid: yt,
        status: "stale",
        summary: le(),
        cues: Z,
        budgetWarning: ae,
        subApiResult: Vn
      };
    if (!Vn.ok) {
      const Nt = Vn.floorStatusSuggestion, ot = D[Ie];
      return ot && (D[Ie] = qo(ot, yt, Nt, null)), ie = Nt, nn(), Ae(), {
        turnUid: Le.turnUid,
        swipeUid: yt,
        status: Nt,
        summary: le(),
        cues: Z,
        budgetWarning: ae,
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
      token: et
    });
    if (Yt.status !== "committed" || !Yt.envelope) {
      const Nt = Yt.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed", ot = D[Ie];
      return ot && (D[Ie] = qo(ot, yt, Nt, null)), ie = Nt, nn(), Ae(), {
        turnUid: Le.turnUid,
        swipeUid: yt,
        status: Nt,
        summary: le(),
        cues: Z,
        budgetWarning: ae,
        subApiResult: Vn
      };
    }
    const ra = qo(
      D[Ie] ?? Le,
      yt,
      "committed",
      Yt.envelope
    );
    D[Ie] = ra, Z = Yt.stageCues, ae = Yt.budgetWarning, ie = "committed";
    const xl = o(), Gn = Array.isArray(xl.chat) ? xl.chat[$] : void 0;
    Gn && rd(Gn, ra, v).ok && await st();
    const Ra = x1(
      Ue.chatId,
      ra.sendDate ?? new Date(h.now()).toISOString(),
      ra.content,
      Yt.envelope,
      h.now()
    );
    return await O.append(Ra), ue = `WAL 已写入 (${O.getBackend()})`, Pn(Ue.chatId, Yt.envelope), nn(), Ae(), {
      turnUid: Le.turnUid,
      swipeUid: yt,
      status: "committed",
      summary: le(),
      cues: Yt.stageCues,
      budgetWarning: Yt.budgetWarning,
      subApiResult: Vn
    };
  }, Kl = async ($) => {
    _e();
    const Y = [...D].reverse().find((be) => be.role === "assistant");
    if (!Y) return null;
    const W = q.get(Y.turnUid);
    return W === void 0 ? null : Ma(W, {
      debounced: !1,
      ...$ ? { overrideHint: $ } : {}
    });
  }, gl = async ($) => {
    const Y = q.get($);
    return Y === void 0 ? null : Ma(Y, { debounced: !1 });
  }, hl = async ($, Y) => {
    const W = await O.recoverForChat($, Y);
    if (W.recoveries.length > 0) {
      const be = o(), Oe = Array.isArray(be.chat) ? be.chat : [];
      let Ue = !1;
      for (const Ie of W.recoveries) {
        const Le = Oe[Ie.messageIndex];
        if (!Le) continue;
        const yt = {
          turnUid: Ie.entry.envelope.meta.turnUid,
          content: typeof Le.mes == "string" ? Le.mes : "",
          state: Ie.entry.envelope,
          activeSwipeUid: Ie.entry.envelope.meta.swipeUid,
          sendDate: Ie.entry.sendDate
        };
        rd(Le, yt, v).ok && (Ue = !0);
      }
      Ue && (await st(), _e()), ue = `WAL 已补写恢复 ${W.recoveries.length} 条状态`, Ae();
    }
    return W;
  }, cr = (...$) => {
    const Y = typeof $[0] == "string" ? $[0] : "normal", W = !!$[2], be = UE(Y), Ue = Gx({
      dryRun: W,
      rawType: Y,
      quietReentrancyDepth: w
    });
    if (M.push({
      timestampMs: Date.now(),
      rawType: Y,
      dryRun: W,
      quietReentrancyDepth: w,
      skippedByGuard: Ue,
      argTypes: $.map((Le) => Le === null ? "null" : typeof Le)
    }), Ue)
      return;
    const Ie = ye(be);
    !Ie || Ie.combinedPrompt.trim().length === 0 ? oe("") : oe(Ie.combinedPrompt), be !== "impersonate" && (ie = "streaming", Ae());
  }, fr = (...$) => {
    const Y = o(), W = Array.isArray(Y.chat) ? Y.chat : [], be = Ks($[0]) ?? W.length - 1;
    be < 0 || be >= W.length || Ma(be, { debounced: !1 });
  }, qt = (...$) => {
    const Y = o(), W = Array.isArray(Y.chat) ? Y.chat : [], be = Ks($[0]) ?? W.length - 1;
    if (be < 0 || be >= W.length) return;
    _e();
    const Oe = D.find((Ue) => q.get(Ue.turnUid) === be);
    if ((Oe == null ? void 0 : Oe.role) === "assistant") {
      if (Oe.status === "committed" && Oe.state) {
        ie = "committed", nn(), Ae();
        return;
      }
      Ma(be, { debounced: !0 });
    }
  }, dr = (...$) => {
    const Y = Ks($[0]);
    if (Y !== null && Y < D.length) {
      const W = D[Y];
      W && (D = [...Fx(D, W.turnUid, h.now()).floors]);
    }
    _e(), Ae();
  }, Xi = (...$) => {
    var Oe;
    const Y = Ks($[0]), W = o(), be = Array.isArray(W.chat) ? W.chat : [];
    if (Y !== null && Y < D.length && be[Y]) {
      const Ue = D[Y], Ie = typeof ((Oe = be[Y]) == null ? void 0 : Oe.mes) == "string" ? be[Y].mes : "";
      if (Ue) {
        D = [...Xx(D, Ue.turnUid, Ie, h.now()).floors], ie = "stale", nn(), Ae();
        return;
      }
    }
    _e(), Ae();
  }, Fi = ($, Y) => {
    const W = $.trim() || `动态副本-${N.getRealmManager().listRealms().length + 1}`, Oe = {
      realmId: Wo(
        "realm",
        `${W}|${h.now()}|${N.getRealmManager().listRealms().length}`
      ),
      name: W,
      kind: "realm",
      createdAtMs: h.now(),
      ...Y !== void 0 ? { rulesPrompt: Y } : {}
    }, Ue = N.enterRealm(Oe);
    return Ae(), Ue;
  }, pl = () => {
    oe(""), S.advanceChatEpoch("chat_changed"), ee.cancelPending(), N.getStagedDraftManager().discard(), N.exitRealm();
    const $ = o();
    b = od($), K.resetActive(), Z = [], ae = !1, ie = "idle";
    const { chatId: Y, hostSnapshots: W } = _e();
    Ye(), ue = `切聊已清空注入 (${O.getBackend()})`, Ae(), W.length > 0 && hl(Y, W);
  }, mr = () => ct || (ve = "loading", We = "正在按需加载 HD-2D 像素剧场…", Ae(), ct = (async () => {
    try {
      const $ = await import("./src-j-Wvgn1m.js"), Y = $.createHd2dStageRenderer(
        Pt ? { worldAdapters: Pt } : {}
      );
      Pt = Y.suite.worldAdapters, He = (be) => Y.enqueueFromText(be), Te = "";
      const W = $.createHd2dStageCustomView({
        controller: Y
      });
      return K.register(Y), K.setActive(Y.id), ve = "ready", We = "HD-2D 像素剧场已按需就绪", an(W), Y.id;
    } catch ($) {
      throw ct = null, ve = "error", We = `HD-2D 剧场加载失败：${$ instanceof Error ? $.message : String($)}`, Ae(), $;
    }
  })(), ct), Ki = () => it || (Ne = "loading", We = "正在按需加载 1D 像素工坊…", Ae(), it = (async () => {
    try {
      const $ = await import("./src-BHqLz9gT.js"), Y = EE({
        getFreshContext: o,
        getSettings: te,
        runWithQuietReentrancyGuard: de
      }), W = $.createStudioPaintCustomView({
        ...Pt ? { worldAdapters: Pt } : {},
        painterFetcher: Y
      });
      return Ne = "ready", We = "1D 像素工坊已就绪（请切至「视图」标签页打开）", an(W), W.id;
    } catch ($) {
      throw it = null, Ne = "error", We = `1D 像素工坊加载失败：${$ instanceof Error ? $.message : String($)}`, Ae(), $;
    }
  })(), it), qn = te(), yu = id(y), vl = qn.expandedByCharacter[yu] ?? !1;
  r.mountTarget && (he = uE(r.mountTarget, {
    hostLabel: "SillyTavern · MVU Core Studio (V2)",
    credentialNotice: "所有凭据均由 SillyTavern ConnectionManager 原生托管，本扩展绝不落地明文 API Key。",
    initialExpanded: vl,
    messages: se,
    stageSummary: le(),
    stageCues: Z,
    pluginSummaries: me(),
    circuitStates: T(),
    diagnostics: _.list(),
    syncStatus: ie,
    walNotice: ue,
    theme: qn.theme,
    onThemeChange: ($) => {
      G({ theme: $ }), Ae();
    },
    subApiProfiles: Iv(y),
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
      const W = te();
      G({
        subApiPromptOverrides: {
          ...W.subApiPromptOverrides,
          [$]: Y
        }
      }), Ae();
    },
    onResetPromptOverride: ($) => {
      const W = { ...te().subApiPromptOverrides };
      delete W[$], G({ subApiPromptOverrides: W }), Ae();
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
    visualNotice: We,
    onLoadHd2dStage: () => {
      mr();
    },
    onLoadStudioPaint: () => {
      Ki();
    },
    enableStructuredCards: !0,
    declarativePanels: re(),
    customViews: C.listAll(),
    createCustomViewBridge: z,
    modules: I(),
    realms: N.getRealmManager().listRealms(),
    activeRealmId: ((Ji = N.getActiveRealm()) == null ? void 0 : Ji.realmId) ?? null,
    stagedDraft: N.getStagedDraftManager().getDraft(),
    onSend: ($) => {
      const Y = o(), W = typeof document < "u" ? document.getElementById("send_textarea") : null;
      W instanceof HTMLTextAreaElement && (W.value = $, W.dispatchEvent(new Event("input", { bubbles: !0 })));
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
        (W) => W.role === "assistant" && (W.status === "sync_failed" || W.status === "stale")
      );
      Y && gl(Y.turnUid);
    },
    onResetCircuit: ($) => {
      N.resetPluginCircuit($), Ae();
    },
    onClearDiagnostics: () => {
      _.clear(), Ae();
    },
    onDispatchAction: ($, Y, W) => {
      ce($, Y, W);
    },
    onToggleModule: ($, Y) => {
      N.setModuleEnabled($, Y), Ae();
    },
    onSwitchRealm: ($) => {
      const Y = N.getRealmManager().listRealms().find((W) => W.realmId === $);
      Y ? N.enterRealm(Y) : N.exitRealm(), Ae();
    },
    onCreateRealm: ($) => {
      Fi($);
    },
    onDiscardStagedDraft: () => {
      N.getStagedDraftManager().discard(), Ae();
    },
    onExpandChange: ($) => {
      const Y = o(), W = id(Y), be = te();
      G({
        expandedByCharacter: {
          ...be.expandedByCharacter,
          [W]: $
        }
      });
    }
  }));
  const vt = zE(y), On = vt.GENERATION_STARTED ?? "generation_started", Vt = vt.MESSAGE_RECEIVED ?? "message_received", gr = vt.MESSAGE_SWIPED ?? "message_swiped", hr = vt.MESSAGE_DELETED ?? "message_deleted", pr = vt.MESSAGE_EDITED ?? "message_edited", yl = vt.CHAT_CHANGED ?? "chat_id_changed", wt = y.eventSource;
  wt && (wt.on(On, cr), wt.on(Vt, fr), wt.on(gr, qt), wt.on(hr, dr), wt.on(pr, Xi), wt.on(yl, pl));
  const ka = _e();
  return Ye(), Ae(), ka.hostSnapshots.length > 0 && hl(ka.chatId, ka.hostSnapshots), {
    promptKey: g,
    walStore: O,
    stageRendererRegistry: K,
    customViewRegistry: C,
    registerPlugin: Kt,
    unregisterPlugin: oa,
    getRegisteredPluginIds: () => [...E.keys()],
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
      var W, be, Oe;
      const Y = await $();
      c = Y, f = Y.mainGmPromptPacks ?? [], d = Y.subApiPromptPacks ?? [], m = ((W = Y.createDslRoutes) == null ? void 0 : W.call(Y)) ?? [], (be = Y.registerDefaultPlugins) == null || be.call(Y, Fl), Y.registerPackPlugins(Fl);
      for (const Ue of ((Oe = Y.createCustomViews) == null ? void 0 : Oe.call(Y)) ?? [])
        an(Ue);
      return Ae(), Y.id;
    },
    loadHd2dStage: mr,
    loadStudioPaint: Ki,
    setModuleEnabled: ($, Y) => {
      const W = N.setModuleEnabled($, Y);
      return W.ok && Ae(), W;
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
    buildDeclarativePanels: re,
    assemblePromptContext: ye,
    getFloors: () => [...D],
    getActiveSummary: le,
    getCircuitStates: T,
    getDiagnostics: () => _.list(),
    clearDiagnostics: () => {
      _.clear(), Ae();
    },
    getSettings: te,
    updateSettings: G,
    getWorldDomain: () => b,
    loadWorldDomain: ($, Y) => (b = od(o(), $, Y), Ae(), b),
    getRecordedGenerations: () => [...M],
    setPromptContext: oe,
    runWithQuietReentrancyGuard: de,
    syncAssistantFloor: Ma,
    recompileCurrentFloor: Kl,
    retryFailedFloor: gl,
    recoverChatWal: hl,
    dispose: () => {
      if (!j) {
        if (j = !0, oe(""), S.dispose(), ee.dispose(), N.dispose(), wt) {
          const $ = (Y, W) => {
            typeof wt.removeListener == "function" ? wt.removeListener(Y, W) : typeof wt.off == "function" && wt.off(Y, W);
          };
          $(On, cr), $(Vt, fr), $(gr, qt), $(hr, dr), $(pr, Xi), $(yl, pl);
        }
        K.disposeAll(), He = null, Te = "", fe.dispose(), O.dispose(), he == null || he.dispose();
      }
    }
  };
}
let Qs = null;
function BE() {
  if (typeof window > "u" || typeof document > "u")
    return null;
  const n = window.SillyTavern;
  return !n || typeof n.getContext != "function" ? null : (Qs && Qs.dispose(), Qs = LE(() => {
    var i, o;
    return ((o = (i = window.SillyTavern) == null ? void 0 : i.getContext) == null ? void 0 : o.call(i)) ?? {};
  }, {
    mountTarget: document.body,
    registerV2DefaultPack: !0
  }), Qs);
}
if (typeof window < "u" && typeof document < "u") {
  const n = () => {
    BE();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", n) : n();
}
export {
  HE as C,
  bE as D,
  Ux as S,
  DE as a,
  BE as b,
  LE as c,
  Hv as d,
  kE as e,
  EE as f,
  TE as g,
  od as h,
  AE as i,
  rd as j,
  Pv as k,
  Iv as l,
  Gv as p,
  F0 as r,
  wE as s,
  SE as w
};
